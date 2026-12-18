const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const readline = require('readline');
const acorn = require('acorn');
const beautify = require('js-beautify');
const { createTwoFilesPatch, diffArrays } = require('diff');
const OpenAI = require('openai');

// === КОНФИГУРАЦИЯ API ===
const API_BASE_URL = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
const API_KEY = process.env.OPENAI_API_KEY || 'ваш-api-ключ';
const MODEL_NAME = process.env.OPENAI_MODEL || 'gpt-4o';

const openai = new OpenAI({
    baseURL: API_BASE_URL,
    apiKey: API_KEY,
});

const MAX_FILE_CHARS = 5000000; // предел на содержимое одного нового файла или JSON
const CHUNK_FILE_CHARS = 120000;
const BUNDLE_DIFF_CHARS = 100000;
const LLM_REQUEST_CHARS = 220000;
const SECTION_CHAR_LIMITS = {
    assets: 100000,
    window: 1000000,
    tab: 800000,
    scene: 800000,
    pop: 500000,
    landing: 60000,
    site: 100000,
    other: 300900,
    chunk: 800090,
};
const CODE_FILE_REGEX = /\.(js|css|html)$/i;

// Поддерживаемые семантические префиксы бандлов (esbuild / Bun)
const BUNDLE_PREFIXES = ['window', 'tab', 'scene', 'pop', 'landing', 'site', 'chunk'];
const PREFIX_REGEX = new RegExp(`^(${BUNDLE_PREFIXES.join('|')})-[A-Z0-9]{6,12}\\.(js|css)$`, 'i');
const INLINE_HASH_REGEX = /\b([A-Za-z][A-Za-z0-9_-]*?)-[A-Z0-9]{6,12}\.(js|css)\b/gi;

// === СИСТЕМНЫЙ ПРОМПТ С УЧЕТОМ СТРУКТУРЫ МОДУЛЕЙ ===
const SYSTEM_PROMPT = `
Ты — ведущий технический аналитик и геймдизайнер веб-игры «Поход Легиона» (Legion Quest, https://legiongame.gg/).
Клиентская часть игры разделена на семантические бандлы:
- window-*.js — игровые окна и модальные диалоги (магазин, инвентарь, настройки, профиль и др.)
- tab-*.js — вкладки основного интерфейса
- scene-*.js — игровые сцены и локации
- pop-*.js — всплывающие уведомления и тултипы
- landing-*.js — стартовая страница / лендинг
- site-*.js / site-*.css — ядро приложения и таблица стилей
- chunk-*.js — общие модули и библиотеки

Твоя задача: проанализировать Unified Diff между старой и новой версией клиентского кода и составить точный Changelog на русском языке.

Правила анализа:
1. Обращай внимание на заголовки блоков в diff (например, [WINDOW], [SCENE], [TAB], [POP]): если появился новый файл с пометкой [NEW FILE], это прямое указание на новый модуль, окно или сцену!
2. ИГНОРИРУЙ технический шум: переименование однобуквенных локальных переменных (a, b, t, e), замену хэшей на -HASH, косметическое переформатирование.
3. Выделяй конкретику: названия новых окон/вкладок, новые текстовые строки (русские/английские), изменения формул, таймеров, цен, шансов, API-эндпоинтов и правки CSS-верстки.
4. Не выдумывай то, чего нет в коде.
5. Блок [ASSETS] — список добавленных, измененных и удаленных файлов, не являющихся кодом (картинки, шрифты, JSON и др.). Об их содержимом делай выводы только по именам.
6. Блоки [JSON] — изменения содержимого файлов данных игры (каталог вещей и др.). Описывай конкретные изменения значений.

Формат вывода (строго в Markdown):

## 🚀 Основные изменения
(Новые окна [window], сцены [scene], вкладки [tab], новые игровые механики, изменения баланса или API. Если нет — напиши «Крупных функциональных изменений не обнаружено».)

## 🐛 Багфиксы
(Исправления ошибок в игровой логике, расчетах, обработке состояний, утечек или багов верстки в site.css.)

## 🔧 Незначительные изменения
(Мелкие правки текстов, косметические изменения отступов/цветов, внутренний рефакторинг общих чанков.)
`.trim();

// === УТИЛИТЫ ===

function collectFiles(dir) {
    const results = [];
    function walk(currentDir) {
        if (!fs.existsSync(currentDir)) return;
        for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
            const fullPath = path.join(currentDir, entry.name);
            if (entry.isDirectory()) {
                walk(fullPath);
            } else if (CODE_FILE_REGEX.test(entry.name)) {
                results.push(fullPath);
            }
        }
    }
    walk(dir);
    return results;
}

function countAnalyzedFiles(rootDir) {
    let count = 0;
    function walk(dir) {
        if (!fs.existsSync(dir)) return;
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                walk(fullPath);
            } else if (CODE_FILE_REGEX.test(entry.name) || !entry.name.startsWith('.')) {
                count++;
            }
        }
    }
    walk(rootDir);
    return count;
}

// Слова, которые минификатор не переименовывает (всё остальное вне свойств — локальные имена)
const STABLE_NAMES = new Set(['let', 'static', 'async', 'await', 'yield', 'of', 'get', 'set',
    'undefined', ...Object.getOwnPropertyNames(globalThis)]);
const SHINGLE_SIZE = 4;

// Токены кода, устойчивые к переименованию локальных переменных минификатором
function tokenize(code, ext) {
    const fallback = () => ({
        tokens: code.match(/[\p{L}\p{N}_-]+|[^\s\p{L}\p{N}_-]/gu) || [],
        literals: new Set([...code.matchAll(/["']([^"'\n]{2,200})["']/g)].map((m) => m[1])),
    });
    if (ext !== '.js') return fallback();

    const tokens = [];
    const literals = new Set();
    try {
        let prev = '';
        let prevValue;
        for (const t of acorn.tokenizer(code, { ecmaVersion: 'latest', sourceType: 'module' })) {
            const label = t.type.label;
            let text = t.type.keyword || label;
            if (label === 'name') {
                text = prev === '.' || prev === '?.' || STABLE_NAMES.has(t.value) ? t.value : '$id';
            } else if (label === 'string' || label === 'template' || label === 'num') {
                // В структуру идет только тип литерала, значения сравниваются отдельно
                const value = String(t.value);
                if (value.length > 1) literals.add(value);
            }
            // Ключ объекта ({price: 1}) — тоже стабильное имя
            if (label === ':' && tokens[tokens.length - 1] === '$id') {
                const before = tokens[tokens.length - 2];
                if (before === '{' || before === ',') tokens[tokens.length - 1] = prevValue;
            }
            tokens.push(text);
            prev = label;
            prevValue = t.value;
        }
    } catch {
        return fallback();
    }
    return { tokens, literals };
}

function buildShingles(tokens) {
    const shingles = new Set();
    for (let i = 0; i <= Math.max(0, tokens.length - SHINGLE_SIZE); i++) {
        shingles.add(tokens.slice(i, i + SHINGLE_SIZE).join(' '));
    }
    return shingles;
}

// Коэффициент сходства (Жаккара) двух наборов строк (от 0 до 1)
function calcSimilarity(setA, setB) {
    if (setA.size === 0 && setB.size === 0) return 1;
    if (setA.size === 0 || setB.size === 0) return 0;
    let intersection = 0;
    for (const item of setA) {
        if (setB.has(item)) intersection++;
    }
    return intersection / (setA.size + setB.size - intersection);
}

// Сходство содержимого: структура кода и литералы (тексты, числа).
// Чем меньше в модулях литералов, тем меньше их вес: одна правка строки не должна разрывать пару.
function contentSimilarity(a, b) {
    const structure = calcSimilarity(a.shingles, b.shingles);
    const count = new Set([...a.literals, ...b.literals]).size;
    const weight = Math.min(0.5, count / (count + 4));
    return structure * (1 - weight) + calcSimilarity(a.literals, b.literals) * weight;
}

// Форматирование и очистка хэшей внутри кода
function formatAndNormalize(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (!content.trim()) return '';

    // Сборочный хэш может стоять после любого имени бандла, а не только известных префиксов.
    content = content.replace(INLINE_HASH_REGEX, (_, name, ext) => `${name}-HASH.${ext.toLowerCase()}`);

    const ext = path.extname(filePath).toLowerCase();
    const opts = { indent_size: 2, preserve_newlines: false };

    if (ext === '.js') return beautify.js(content, opts);
    if (ext === '.css') return beautify.css(content, opts);
    if (ext === '.html') return beautify.html(content, opts);
    return content;
}

// Сводим локальные имена к v1, v2… в порядке появления, сохраняя свойства и глобальные имена.
function normalizeIdentifiers(code, ext) {
    if (ext !== '.js') return code;

    const replacements = [];
    const names = new Map();
    try {
        const protectedRanges = new Set();
        const localNames = new Set();
        const exportedNames = new Set();
        const specialRanges = new Map();
        const mark = (identifier) => protectedRanges.add(`${identifier.start}:${identifier.end}`);
        const addPatternNames = (pattern, target) => {
            if (!pattern) return;
            if (pattern.type === 'Identifier') target.add(pattern.name);
            else if (pattern.type === 'RestElement') addPatternNames(pattern.argument, target);
            else if (pattern.type === 'AssignmentPattern') addPatternNames(pattern.left, target);
            else if (pattern.type === 'ArrayPattern') pattern.elements.forEach((item) => addPatternNames(item, target));
            else if (pattern.type === 'ObjectPattern') {
                for (const property of pattern.properties) {
                    addPatternNames(property.type === 'RestElement' ? property.argument : property.value, target);
                }
            }
        };
        const special = (identifier, kind, value) => specialRanges.set(
            `${identifier.start}:${identifier.end}`,
            { kind, value }
        );
        const ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module' });
        const visit = (node, parent) => {
            if (!node || typeof node !== 'object') return;
            if (node.type === 'VariableDeclarator') addPatternNames(node.id, localNames);
                if (node.type === 'FunctionDeclaration' || node.type === 'FunctionExpression') {
                    if (node.id) localNames.add(node.id.name);
                    node.params.forEach((param) => addPatternNames(param, localNames));
                }
                if (node.type === 'ArrowFunctionExpression') {
                    node.params.forEach((param) => addPatternNames(param, localNames));
                }
                if (node.type === 'MethodDefinition' && node.value) {
                    node.value.params.forEach((param) => addPatternNames(param, localNames));
                }
                if (node.type === 'Property' && node.method && node.value) {
                    node.value.params.forEach((param) => addPatternNames(param, localNames));
                }
            if (node.type === 'ClassDeclaration' || node.type === 'ClassExpression') {
                if (node.id) localNames.add(node.id.name);
            }
            if (node.type === 'CatchClause') addPatternNames(node.param, localNames);
            if (node.type === 'ImportDefaultSpecifier' || node.type === 'ImportNamespaceSpecifier'
                || node.type === 'ImportSpecifier') localNames.add(node.local.name);
            if (node.type === 'AssignmentPattern') addPatternNames(node.left, localNames);
            if (node.type === 'RestElement') addPatternNames(node.argument, localNames);
            if (node.type === 'Identifier' && parent) {
                if ((parent.type === 'MemberExpression' && parent.property === node && !parent.computed)
                    || (parent.type === 'Property' && parent.key === node && !parent.computed && !parent.shorthand)
                    || (parent.type === 'MethodDefinition' && parent.key === node && !parent.computed)
                    || (parent.type === 'LabeledStatement' && parent.label === node)
                    || ((parent.type === 'BreakStatement' || parent.type === 'ContinueStatement') && parent.label === node)
                    || (parent.type === 'MetaProperty')
                    || (parent.type === 'ImportSpecifier' && parent.imported === node)
                    || (parent.type === 'ExportSpecifier' && parent.exported === node)) {
                    mark(node);
                }
                if (parent.type === 'Property' && parent.shorthand && parent.value === node) {
                    special(node, 'property', node.name);
                } else if (parent.type === 'ImportSpecifier' && parent.local === node) {
                    special(node, 'import', parent.imported.name);
                } else if (parent.type === 'ExportSpecifier' && parent.local === node
                    && parent.exported.name === node.name) {
                    special(node, 'export', parent.exported.name);
                }
            }
            for (const [key, value] of Object.entries(node)) {
                if (key === 'parent' || key === 'start' || key === 'end' || key === 'loc') continue;
                if (Array.isArray(value)) {
                    for (const child of value) visit(child, node);
                } else if (value && typeof value === 'object') {
                    visit(value, node);
                }
            }
        };
        visit(ast, null);
        for (const statement of ast.body) {
            if (statement.type !== 'ExportNamedDeclaration' || !statement.declaration) continue;
            const declaration = statement.declaration;
            if (declaration.id) exportedNames.add(declaration.id.name);
            if (declaration.type === 'VariableDeclaration') {
                for (const declarator of declaration.declarations) addPatternNames(declarator.id, exportedNames);
            }
        }

        const tokens = [...acorn.tokenizer(code, { ecmaVersion: 'latest', sourceType: 'module' })];
        for (let i = 0; i < tokens.length; i++) {
            const token = tokens[i];
            if (token.type.label !== 'name') continue;

            const range = `${token.start}:${token.end}`;
            const specialRange = specialRanges.get(range);
            if (!specialRange && (protectedRanges.has(range) || !localNames.has(token.value)
                || exportedNames.has(token.value))) continue;
            if (!names.has(token.value)) names.set(token.value, `v${names.size + 1}`);
            const normalized = names.get(token.value);
            const value = specialRange
                ? specialRange.kind === 'property'
                    ? `${specialRange.value}: ${normalized}`
                    : specialRange.kind === 'import'
                        ? `${specialRange.value} as ${normalized}`
                        : `${normalized} as ${specialRange.value}`
                : normalized;
            replacements.push({ start: token.start, end: token.end, value });
        }
    } catch {
        return code;
    }

    let result = '';
    let offset = 0;
    for (const replacement of replacements) {
        result += code.slice(offset, replacement.start) + replacement.value;
        offset = replacement.end;
    }
    return result + code.slice(offset);
}

function createAlphaNormalizedPatch(oldFile, newFile) {
    const oldLines = oldFile.formatted.split('\n');
    const newLines = newFile.formatted.split('\n');
    const ext = path.extname(newFile.baseName).toLowerCase();
    const oldComparable = normalizeIdentifiers(oldFile.formatted, ext).split('\n');
    const newComparable = normalizeIdentifiers(newFile.formatted, ext).split('\n');
    const changes = diffArrays(oldComparable, newComparable);
    if (!changes.some((part) => part.added || part.removed)) return '';

    const rows = [];
    let oldIndex = 0;
    let newIndex = 0;
    for (const part of changes) {
        const count = part.value.length;
        if (part.added) {
            for (const line of newLines.slice(newIndex, newIndex + count)) {
                rows.push({ type: '+', line, newLine: newIndex + 1 });
                newIndex++;
            }
        } else if (part.removed) {
            for (const line of oldLines.slice(oldIndex, oldIndex + count)) {
                rows.push({ type: '-', line, oldLine: oldIndex + 1 });
                oldIndex++;
            }
        } else {
            for (let i = 0; i < count; i++) {
                rows.push({ type: ' ', line: newLines[newIndex], oldLine: oldIndex + 1, newLine: newIndex + 1 });
                oldIndex++;
                newIndex++;
            }
        }
    }

    const context = 3;
    const changedRows = rows.flatMap((row, index) => row.type === ' ' ? [] : [index]);
    const hunks = [];
    for (const index of changedRows) {
        const start = Math.max(0, index - context);
        const end = Math.min(rows.length, index + context + 1);
        const previous = hunks[hunks.length - 1];
        if (previous && start <= previous.end) previous.end = end;
        else hunks.push({ start, end });
    }

    const output = [`--- old/${oldFile.baseName}`, `+++ new/${newFile.baseName}`];
    for (const hunk of hunks) {
        const selected = rows.slice(hunk.start, hunk.end);
        const oldCount = selected.filter((row) => row.type !== '+').length;
        const newCount = selected.filter((row) => row.type !== '-').length;
        const firstOld = selected.find((row) => row.oldLine !== undefined)?.oldLine;
        const firstNew = selected.find((row) => row.newLine !== undefined)?.newLine;
        const oldStart = firstOld ?? 0;
        const newStart = firstNew ?? 0;
        output.push(`@@ -${oldStart},${oldCount} +${newStart},${newCount} @@`);
        for (const row of selected) output.push(`${row.type}${row.line}`);
    }
    return output.join('\n');
}

const DIFF_SECTION_ORDER = ['assets', 'window', 'tab', 'scene', 'pop', 'landing', 'site', 'other', 'chunk'];
const GENERIC_HASHED_FILE_REGEX = /^(.+)-[A-Z0-9]{6,12}\.(js|css)$/i;

function splitText(text, maxChars, splitLines = true) {
    if (!splitLines) {
        const chunks = [];
        for (let offset = 0; offset < text.length; offset += maxChars) {
            chunks.push(text.slice(offset, offset + maxChars));
        }
        return chunks;
    }

    const chunks = [];
    let current = [];
    let length = 0;
    for (const line of text.split('\n')) {
        if (current.length && length + line.length + 1 > maxChars) {
            chunks.push(current.join('\n'));
            current = [];
            length = 0;
        }
        if (line.length > maxChars) {
            const marker = '\n... [строка сокращена] ...';
            current.push(`${line.slice(0, maxChars - marker.length)}${marker}`);
            chunks.push(current.join('\n'));
            current = [];
            length = 0;
            continue;
        }
        current.push(line);
        length += line.length + 1;
    }
    if (current.length) chunks.push(current.join('\n'));
    return chunks;
}

function createProgressBar(label, initialTotal) {
    const output = process.stdout;
    const interactive = output.isTTY;
    let completed = 0;
    let total = initialTotal;
    let lastReportedStep = -1;
    let lastReportedCompleted = -1;
    let finished = false;

    const formatBar = () => {
        const width = 24;
        const ratio = total ? Math.min(completed / total, 1) : 1;
        const filled = Math.floor(ratio * width);
        const bar = `${'█'.repeat(filled)}${'░'.repeat(width - filled)}`;
        return `${label.padEnd(20)} [${bar}] ${completed}/${total}`;
    };

    const render = (force = false) => {
        if (finished) return;
        if (interactive) {
            readline.clearLine(output, 0);
            output.write(`\r${formatBar()}`);
            return;
        }

        const step = total ? Math.floor((completed / total) * 10) : 10;
        if (step > lastReportedStep || (force && completed !== lastReportedCompleted)) {
            console.log(formatBar());
            lastReportedStep = step;
            lastReportedCompleted = completed;
        }
    };

    render();
    return {
        addTotal(count) {
            total += count;
            render();
        },
        increment() {
            completed++;
            render();
        },
        finish() {
            render(true);
            finished = true;
            if (interactive) output.write('\n');
        },
    };
}

function groupDiffUnits(units, section, maxChars) {
    const groups = [];
    let current = [];
    let currentText = '';

    for (const unit of units) {
        const separator = current.length ? '\n\n' : '';
        if (current.length && currentText.length + separator.length + unit.text.length > maxChars) {
            groups.push({ units: current, text: currentText });
            current = [];
            currentText = '';
        }

        current.push(unit);
        currentText += `${current.length > 1 ? '\n\n' : ''}${unit.text}`;
    }

    if (current.length) groups.push({ units: current, text: currentText });

    return groups.map(({ units: groupedUnits, text }) => ({
        label: groupedUnits.length === 1
            ? groupedUnits[0].label
            : `${section} (${groupedUnits.length} файлов)`,
        text,
    }));
}

function buildDiffPlan(oldDir, newDir, onAnalysisFile, onDiffPair) {
    const oldCats = parseVersion(oldDir, onAnalysisFile);
    const newCats = parseVersion(newDir, onAnalysisFile);
    const parts = [];

    const assetList = diffAssets(oldDir, newDir, onAnalysisFile);
    if (assetList) {
        const assetParts = assetList.split('\n\n');
        for (const text of assetParts) {
            const jsonFile = text.match(/^=== \[JSON\] .*?([^/ ]+\.json) ===/m)?.[1];
            const chunks = splitText(text, BUNDLE_DIFF_CHARS);
            chunks.forEach((chunk, index) => parts.push({
                section: 'assets',
                label: jsonFile || (chunks.length > 1 ? `Ассеты ${index + 1}/${chunks.length}` : 'Ассеты'),
                text: chunk,
            }));
        }
    }

    const matched = matchModules(oldCats, newCats);
    const matchedNew = new Set(matched.values());
    const categories = new Set([...oldCats.keys(), ...newCats.keys()]);
    const categoryOrder = [...categories].sort((a, b) => {
        const sectionA = a.split('_')[0].toLowerCase();
        const sectionB = b.split('_')[0].toLowerCase();
        const rankA = DIFF_SECTION_ORDER.indexOf(sectionA);
        const rankB = DIFF_SECTION_ORDER.indexOf(sectionB);
        return (rankA < 0 ? DIFF_SECTION_ORDER.indexOf('other') : rankA)
            - (rankB < 0 ? DIFF_SECTION_ORDER.indexOf('other') : rankB) || a.localeCompare(b);
    });

    const diffPairTotal = categoryOrder.reduce((total, cat) => {
        const oldList = oldCats.get(cat) || [];
        const newList = newCats.get(cat) || [];
        return total + oldList.length + newList.filter((file) => !matchedNew.has(file)).length;
    }, 0);
    onDiffPair?.(0, diffPairTotal);

    for (const cat of categoryOrder) {
        const oldList = [...(oldCats.get(cat) || [])].sort((a, b) => a.relPath.localeCompare(b.relPath));
        const newList = [...(newCats.get(cat) || [])].sort((a, b) => a.relPath.localeCompare(b.relPath));
        const sectionName = cat.split('_')[0].toLowerCase();
        const section = DIFF_SECTION_ORDER.includes(sectionName) ? sectionName : 'other';
        const tag = section === 'other' ? 'STATIC' : section.toUpperCase();
        const pairs = [
            ...oldList.map((oldFile) => ({ oldFile, newFile: matched.get(oldFile) || null })),
            ...newList.filter((newFile) => !matchedNew.has(newFile)).map((newFile) => ({ oldFile: null, newFile })),
        ];

        for (const { oldFile, newFile } of pairs) {
            onDiffPair?.(1, diffPairTotal);
            let text;
            if (oldFile && newFile) {
                const patch = createAlphaNormalizedPatch(oldFile, newFile);
                if (!patch) continue;
                text = `=== [${tag}] ${oldFile.baseName} -> ${newFile.baseName} ===\n${patch}`;
            } else if (!oldFile && newFile) {
                const fileLimit = section === 'chunk' ? CHUNK_FILE_CHARS : MAX_FILE_CHARS;
                const preview = newFile.formatted.slice(0, fileLimit);
                const omitted = newFile.formatted.length > preview.length
                    ? `\n... [файл сокращен: ${newFile.formatted.length - preview.length} символов] ...`
                    : '';
                text = `=== [${tag}] [NEW FILE] ${newFile.baseName} (${newFile.formatted.length} chars) ===\n`
                    + `+++ new/${newFile.baseName}\n`
                    + preview.split('\n').map((line) => `+ ${line}`).join('\n')
                    + omitted;
            } else if (oldFile && !newFile) {
                text = `=== [${tag}] [DELETED FILE] ${oldFile.baseName} ===\n--- old/${oldFile.baseName} (удален из сборки)`;
            }

            const fileLimit = section === 'chunk' ? CHUNK_FILE_CHARS : BUNDLE_DIFF_CHARS;
            if (text.length > fileLimit) {
                const marker = `\n... [${section} сокращен до ${fileLimit} символов на файл] ...`;
                text = `${text.slice(0, Math.max(0, fileLimit - marker.length)).trimEnd()}${marker}`;
            }
            parts.push({ section, label: newFile?.baseName || oldFile.baseName, text });
        }
    }

    const grouped = new Map();
    for (const part of parts) {
        if (!grouped.has(part.section)) grouped.set(part.section, []);
        grouped.get(part.section).push(part);
    }

    const sections = [];
    for (const section of DIFF_SECTION_ORDER) {
        const sectionParts = grouped.get(section);
        if (!sectionParts?.length) continue;
        const limit = SECTION_CHAR_LIMITS[section] || SECTION_CHAR_LIMITS.other;
        const units = [];
        let used = 0;
        let truncated = false;
        for (const part of sectionParts) {
            const separator = units.length ? '\n\n' : '';
            const remaining = limit - used - separator.length;
            if (remaining <= 128) {
                truncated = true;
                break;
            }
            if (part.text.length <= remaining) {
                units.push(part);
                used += separator.length + part.text.length;
                continue;
            }

            const marker = `\n... [секция ${section} сокращена; остальные файлы опущены] ...`;
            units.push({ ...part, text: `${part.text.slice(0, remaining - marker.length).trimEnd()}${marker}` });
            truncated = true;
            break;
        }
        if (truncated && units.length && !units[units.length - 1].text.includes(`[секция ${section} сокращена`)) {
            const marker = `... [опущено ${sectionParts.length - units.length} файлов секции ${section}] ...`;
            const last = units[units.length - 1];
            const markerWithNewline = `\n${marker}`;
            if (limit - used >= markerWithNewline.length) last.text += markerWithNewline;
        }
        const text = units.map((part) => part.text).join('\n\n');
        sections.push({
            section,
            text,
            // Один map-запрос обрабатывает несколько файлов одной секции.
            units: groupDiffUnits(sectionParts, section, LLM_REQUEST_CHARS),
        });
    }
    return sections;
}

function assertDiffPlanInvariants(sections) {
    const ranks = sections.map(({ section }) => DIFF_SECTION_ORDER.indexOf(section));
    if (ranks.some((rank, index) => index > 0 && rank < ranks[index - 1])) {
        throw new Error('Внутренняя ошибка: секции diff отсортированы неверно.');
    }
    for (const { section, text } of sections) {
        const limit = SECTION_CHAR_LIMITS[section] || SECTION_CHAR_LIMITS.other;
        if (text.length > limit) {
            throw new Error(`Внутренняя ошибка: diff секции ${section} превышает лимит ${limit}.`);
        }
    }
}

// Разбор структуры файлов версии по категориям (window, tab, scene, pop, landing, site, chunk, other)
function parseVersion(rootDir, onFileProcessed) {
    const files = collectFiles(rootDir);
    const categories = new Map();

    for (const absPath of files) {
        const relPath = path.relative(rootDir, absPath).replace(/\\/g, '/');
        const baseName = path.basename(relPath);
        const formatted = formatAndNormalize(absPath);
        const raw = fs.readFileSync(absPath, 'utf8');

        // Пропускаем пустые заглушки вроде chunk-YDJT2IIA.js (0 байт)
        if (!formatted) {
            onFileProcessed?.();
            continue;
        }

        let category = 'other';
        const match = baseName.match(PREFIX_REGEX);
        if (match) {
            category = `${match[1].toLowerCase()}_${match[2].toLowerCase()}`; // например: window_js, site_css
        } else {
            const hashedFile = baseName.match(GENERIC_HASHED_FILE_REGEX);
            category = hashedFile
                ? `static_hash_${path.posix.join(path.posix.dirname(relPath), `${hashedFile[1]}.${hashedFile[2]}`).toLowerCase()}`
                : `static_${relPath}`; // например: static_index.html
        }

        if (!categories.has(category)) {
            categories.set(category, []);
        }

        const { tokens, literals } = tokenize(formatted, path.extname(baseName).toLowerCase());

        categories.get(category).push({
            baseName,
            relPath,
            formatted,
            shingles: buildShingles(tokens),
            literals,
            // Имена бандлов, на которые ссылается файл (до замены хэшей)
            refs: new Set([...raw.matchAll(INLINE_HASH_REGEX)].map((m) => m[0]).filter((n) => n !== baseName)),
        });
        onFileProcessed?.();
    }

    return categories;
}

// Пороги сопоставления
const ANCHOR_SCORE = 0.5;       // уверенное совпадение по содержимому
const ANCHOR_MARGIN = 0.05;     // ...и заметный отрыв от других кандидатов
const MIN_SCORE = 0.3;          // итоговый порог с учетом связей
const MIN_CONTENT = 0.15;       // одних связей без общего содержимого недостаточно
const NEIGHBOR_WEIGHT = 0.4;

// Сопоставление модулей двух версий: точные совпадения, затем похожие по коду, затем по связям импортов.
// Пары образуются только внутри одной категории. Возвращает Map(старый файл -> новый файл).
function matchModules(oldCats, newCats) {
    const pairs = new Map();
    const usedNew = new Set();
    const link = (o, n) => {
        pairs.set(o, n);
        usedNew.add(n);
    };

    const candidates = [];
    for (const [cat, oldList] of oldCats) {
        const newList = newCats.get(cat) || [];
        for (const o of oldList) {
            const exact = newList.find((n) => !usedNew.has(n) && (n.baseName === o.baseName || n.formatted === o.formatted));
            if (exact) link(o, exact);
        }
        for (const o of oldList) {
            if (pairs.has(o)) continue;
            for (const n of newList) {
                if (!usedNew.has(n)) candidates.push({ o, n, content: contentSimilarity(o, n) });
            }
        }
    }

    candidates.sort((a, b) => b.content - a.content);
    for (const c of candidates) {
        if (c.content < ANCHOR_SCORE || pairs.has(c.o) || usedNew.has(c.n)) continue;
        const ambiguous = candidates.some((x) => x !== c && (x.o === c.o || x.n === c.n)
            && x.content > c.content - ANCHOR_MARGIN);
        if (!ambiguous) link(c.o, c.n);
    }

    // Связи: кого импортирует модуль и кто импортирует его
    const buildGraph = (cats) => {
        const byName = new Map([...cats.values()].flat().map((f) => [f.baseName, f]));
        const graph = new Map([...byName.values()].map((f) => [f, { out: new Set(), in: new Set() }]));
        for (const f of byName.values()) {
            for (const name of f.refs) {
                const target = byName.get(name);
                if (!target) continue;
                graph.get(f).out.add(target);
                graph.get(target).in.add(f);
            }
        }
        return graph;
    };
    const oldGraph = buildGraph(oldCats);
    const newGraph = buildGraph(newCats);

    // Доля уже сопоставленных соседей, совпадающих у кандидатов
    const neighborScore = (o, n) => {
        let common = 0;
        let total = 0;
        for (const dir of ['out', 'in']) {
            const a = new Set([...(oldGraph.get(o)?.[dir] || [])].map((f) => pairs.get(f)).filter(Boolean));
            const b = new Set([...(newGraph.get(n)?.[dir] || [])].filter((f) => usedNew.has(f)));
            for (const item of a) if (b.has(item)) common++;
            total += new Set([...a, ...b]).size;
        }
        return total ? common / total : null;
    };

    // По одной лучшей паре за проход: каждая новая пара уточняет оценки соседей
    for (;;) {
        let best = null;
        for (const c of candidates) {
            if (pairs.has(c.o) || usedNew.has(c.n) || c.content < MIN_CONTENT) continue;
            const neighbors = neighborScore(c.o, c.n);
            const score = neighbors === null
                ? c.content
                : c.content * (1 - NEIGHBOR_WEIGHT) + neighbors * NEIGHBOR_WEIGHT;
            if (score >= MIN_SCORE && (!best || score > best.score)) best = { ...c, score };
        }
        if (!best) break;
        link(best.o, best.n);
    }

    return pairs;
}

// Все файлы, не попадающие в diff кода: относительный путь и хэш содержимого
function collectAssets(rootDir, onAssetProcessed) {
    const assets = [];
    function walk(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                walk(fullPath);
            } else if (!CODE_FILE_REGEX.test(entry.name) && !entry.name.startsWith('.')) {
                const relPath = path.relative(rootDir, fullPath).replace(/\\/g, '/');
                assets.push({
                    relPath,
                    // Имя без хэша сборки: crowd-TND3XJXQ.webp -> crowd.webp
                    key: relPath.replace(/-[A-Z0-9]{6,12}(?=\.[A-Za-z0-9]+$)/i, ''),
                    hash: crypto.createHash('sha256').update(fs.readFileSync(fullPath)).digest('hex'),
                });
                onAssetProcessed?.();
            }
        }
    }
    walk(rootDir);
    return assets.sort((a, b) => a.relPath.localeCompare(b.relPath));
}

// JSON в стабильном виде: порядок ключей и форматирование не должны давать изменений
function normalizeJson(filePath) {
    const text = fs.readFileSync(filePath, 'utf8');
    const sortKeys = (_, value) => (value && typeof value === 'object' && !Array.isArray(value)
        ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => (a < b ? -1 : 1)))
        : value);
    try {
        return `${JSON.stringify(JSON.parse(text), sortKeys, 2)}\n`;
    } catch {
        return text;
    }
}

// Diff содержимого измененного или нового JSON (oldPath === null)
function jsonPatch(oldPath, newPath, oldName, newName) {
    const before = oldPath ? normalizeJson(oldPath) : '';
    const after = normalizeJson(newPath);
    if (before === after) return '';
    const patch = createTwoFilesPatch(oldName, newName, before, after, '', '', { context: 3 });
    const limit = 12000;
    const marker = `\n... [JSON diff сокращен до ${limit} символов] ...`;
    const limitedPatch = patch.length > limit
        ? `${patch.slice(0, limit - marker.length).trimEnd()}${marker}`
        : patch;
    return `=== [JSON] ${oldPath ? `${oldName} -> ` : '[NEW FILE] '}${newName} ===\n${limitedPatch}`;
}

function summarizeAssetLines(lines) {
    const groups = new Map();
    const groupPrefix = (file) => {
        const baseName = path.posix.basename(file.split(' -> ')[0]);
        const match = baseName.match(/-(?:[A-Z0-9]{6,12})(\.[A-Za-z0-9]+)$/i);
        return match ? baseName.slice(0, match.index) : baseName;
    };
    for (const line of lines) {
        const match = line.match(/^([+*-]) (?:добавлен|удален|изменен): (.+)$/);
        if (!match) continue;
        const [, operation, file] = match;
        const prefix = groupPrefix(file);
        if (prefix === path.posix.basename(file.split(' -> ')[0])) continue;
        const key = `${operation}:${prefix.toLowerCase()}`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push({ line, file, operation, prefix });
    }

    const summarized = new Set();
    const summaries = new Map();
    for (const [key, entries] of groups) {
        if (entries.length < 10) continue;
        const { operation, prefix } = entries[0];
        const verb = operation === '+' ? 'добавлено' : operation === '-' ? 'удалено' : 'изменено';
        const examples = entries.slice(0, 3).map((entry) => entry.file).join(', ');
        summaries.set(key, `${operation} ${verb} ${entries.length} файлов группы ${prefix}-* (например: ${examples})`);
        for (const entry of entries) summarized.add(entry.line);
    }

    const result = [];
    const emitted = new Set();
    for (const line of lines) {
        if (!summarized.has(line)) {
            result.push(line);
            continue;
        }
        const match = line.match(/^([+*-]) (?:добавлен|удален|изменен): (.+)$/);
        const prefix = groupPrefix(match[2]);
        if (prefix === path.posix.basename(match[2].split(' -> ')[0])) {
            result.push(line);
            continue;
        }
        const key = `${match[1]}:${prefix.toLowerCase()}`;
        if (!emitted.has(key)) {
            result.push(summaries.get(key));
            emitted.add(key);
        }
    }
    return result;
}

// Список добавленных, измененных и удаленных ассетов
function diffAssets(oldDir, newDir, onAssetProcessed) {
    let oldLeft = collectAssets(oldDir, onAssetProcessed);
    let newLeft = collectAssets(newDir, onAssetProcessed);
    const take = (same, onPair) => {
        oldLeft = oldLeft.filter((o) => {
            const i = newLeft.findIndex((n) => same(o, n));
            if (i === -1) return true;
            onPair(o, newLeft.splice(i, 1)[0]);
            return false;
        });
    };
    const changed = [];
    // Сначала тот же путь, затем то же содержимое под новым хэшем в имени, затем то же логическое имя
    take((o, n) => o.relPath === n.relPath && o.hash === n.hash, () => {});
    take((o, n) => o.key === n.key && o.hash === n.hash, () => {});
    const jsonPatches = [];
    const isJson = (a) => /\.json$/i.test(a.relPath);
    take((o, n) => o.key === n.key, (o, n) => {
        changed.push(o.relPath === n.relPath ? o.relPath : `${o.relPath} -> ${n.relPath}`);
        if (isJson(n)) {
            jsonPatches.push(jsonPatch(path.join(oldDir, o.relPath), path.join(newDir, n.relPath), o.relPath, n.relPath));
        }
    });
    for (const a of newLeft.filter(isJson)) {
        jsonPatches.push(jsonPatch(null, path.join(newDir, a.relPath), '/dev/null', a.relPath));
    }

    const lines = [
        ...newLeft.map((a) => `+ добавлен: ${a.relPath}`),
        ...changed.map((c) => `* изменен: ${c}`),
        ...oldLeft.map((a) => `- удален: ${a.relPath}`),
    ];
    if (!lines.length) return '';
    return [`=== [ASSETS] Остальные файлы ===\n${summarizeAssetLines(lines).join('\n')}`, ...jsonPatches.filter(Boolean)].join('\n\n');
}

// Генерация diff строит ограниченные секции в стабильном порядке.
function generateSmartDiff(oldDir, newDir) {
    return buildDiffPlan(oldDir, newDir).map((section) => section.text).filter(Boolean).join('\n\n');
}

async function completeChangelog(diffText, section, progress) {
    const chunks = splitText(diffText, LLM_REQUEST_CHARS, false);
    const responses = [];
    for (let index = 0; index < chunks.length; index++) {
        let response;
        try {
            response = await openai.chat.completions.create({
                model: MODEL_NAME,
                temperature: 0.2,
                messages: [
                    { role: 'system', content: SYSTEM_PROMPT },
                    {
                        role: 'user',
                        content: `Проанализируй diff бандла «${section}»${chunks.length > 1 ? ` (часть ${index + 1}/${chunks.length})` : ''} клиентской сборки игры. Составь только подтвержденные diff пункты changelog на русском. Не повторяй технические детали без пользовательского эффекта.\n\n\`\`\`diff\n${chunks[index]}\n\`\`\``,
                    },
                ],
            });
        } finally {
            progress.increment();
        }
        const text = response.choices[0]?.message?.content;
        if (text?.trim()) responses.push({ section, text });
    }
    return responses.length === 1 ? responses[0].text : await reduceChangelogs(responses, progress);
}

async function reduceChangelogs(changelogs, progress) {
    if (changelogs.length <= 1) return changelogs[0]?.text || '';

    const reduceBatch = async (batch) => {
        let response;
        try {
            response = await openai.chat.completions.create({
                model: MODEL_NAME,
                temperature: 0.2,
                messages: [
                    { role: 'system', content: SYSTEM_PROMPT },
                    {
                        role: 'user',
                        content: `Сведи промежуточные changelog отдельных бандлов в единый changelog. Объедини повторяющиеся изменения, сохрани конкретику и строго заданный формат системного промпта. Не добавляй фактов сверх источников.\n\n${batch.map(({ section, text }) => `### ${section}\n${text}`).join('\n\n')}`,
                    },
                ],
            });
        } finally {
            progress.increment();
        }
        return response.choices[0]?.message?.content || 'Ошибка получения ответа от LLM.';
    };

    let pending = changelogs;
    while (pending.length > 1) {
        const batches = [];
        let batch = [];
        let batchChars = 0;
        for (const item of pending) {
            const itemChars = item.text.length + item.section.length + 8;
            if (batch.length && batchChars + itemChars > 100000) {
                batches.push(batch);
                batch = [];
                batchChars = 0;
            }
            if (itemChars > 100000) {
                if (batch.length) {
                    batches.push(batch);
                    batch = [];
                    batchChars = 0;
                }
                const parts = item.text.match(/[\s\S]{1,90000}/g) || [];
                batches.push(parts.map((text, index) => ({ section: `${item.section} (${index + 1}/${parts.length})`, text })));
                continue;
            }
            batch.push(item);
            batchChars += itemChars;
        }
        if (batch.length) batches.push(batch);

        progress.addTotal(batches.length);
        pending = await Promise.all(batches.map(async (items) => ({
            section: items.map((item) => item.section).join(', '),
            text: await reduceBatch(items),
        })));
    }
    return pending[0].text;
}

// === ЗАПУСК ===
async function main() {
    const [oldDir, newDir, outputFile] = process.argv.slice(2);

    if (!oldDir || !newDir) {
        console.error('Использование: node generate-changelog.js <старая_папка> <новая_папка> [выходной_файл.md]');
        process.exit(1);
    }

    if (!fs.existsSync(oldDir) || !fs.existsSync(newDir)) {
        console.error('Ошибка: одна из указанных директорий не найдена.');
        process.exit(1);
    }

    const analysisTotal = countAnalyzedFiles(oldDir) + countAnalyzedFiles(newDir);
    console.log(`1. Анализ модулей и ассетов (${analysisTotal} файлов)...`);
    const analysisProgress = createProgressBar('Анализ файлов', analysisTotal);
    const diffProgress = createProgressBar('Построение diff', 0);
    const sections = buildDiffPlan(
        oldDir,
        newDir,
        () => analysisProgress.increment(),
        (increment, total) => {
            if (increment === 0) diffProgress.addTotal(total);
            else diffProgress.increment();
        },
    );
    analysisProgress.finish();
    diffProgress.finish();
    assertDiffPlanInvariants(sections);
    const diffText = sections.map((section) => section.text).filter(Boolean).join('\n\n');

    if (!diffText.trim()) {
        console.log('Смысловых изменений между версиями не обнаружено.');
        return;
    }

    fs.writeFileSync('last_debug.diff', diffText, 'utf8');
    console.log(`2. Умный Diff готов (${diffText.length} символов). Сохранен в last_debug.diff.`);

    console.log(`3. Запросы к ${MODEL_NAME} по ${sections.length} секциям...`);
    const partialChangelogs = [];
    const unitsBySection = sections.map((section) => ({
        section,
        units: (section.units || [{ label: section.section, text: section.text }])
            .filter((unit) => unit.text.trim()),
    }));
    const generationTotal = unitsBySection.reduce((total, item) => total + item.units.length, 0);
    const requestTotal = unitsBySection.reduce((total, item) => total + item.units.reduce(
        (count, unit) => count + splitText(unit.text, LLM_REQUEST_CHARS, false).length,
        0,
    ), 0);
    const progress = createProgressBar('Запросы к LLM', requestTotal);

    for (const { section, units } of unitsBySection) {
        const results = new Array(units.length);
        let nextUnit = 0;
        const workerCount = Math.min(4, units.length);
        await Promise.all(Array.from({ length: workerCount }, async () => {
            while (nextUnit < units.length) {
                const index = nextUnit++;
                const unit = units[index];
                const label = unit.label || section.section;
                const changelog = await completeChangelog(unit.text, label, progress);
                if (changelog.trim()) results[index] = { section: label, text: changelog };
            }
        }));
        partialChangelogs.push(...results.filter(Boolean));
    }
    const changelog = partialChangelogs.length
        ? await reduceChangelogs(partialChangelogs, progress)
        : 'Крупных функциональных изменений не обнаружено.';
    progress.finish();

    console.log('\n==================== CHANGELOG ====================\n');
    console.log(changelog);
    console.log('\n===================================================\n');

    if (outputFile) {
        fs.writeFileSync(outputFile, changelog, 'utf8');
        console.log(`Сохранено в ${outputFile}`);
    }
}

if (require.main === module) {
    main().catch((err) => {
        console.error('Ошибка выполнения:', err);
        process.exit(1);
    });
}

module.exports = { generateSmartDiff, parseVersion, matchModules, diffAssets, normalizeIdentifiers, buildDiffPlan };
