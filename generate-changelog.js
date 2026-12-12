const fs = require('fs');
const path = require('path');
const beautify = require('js-beautify');
const { createTwoFilesPatch } = require('diff');
const OpenAI = require('openai');

// === КОНФИГУРАЦИЯ API ===
const API_BASE_URL = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
const API_KEY = process.env.OPENAI_API_KEY || 'ваш-api-ключ';
const MODEL_NAME = process.env.OPENAI_MODEL || 'gpt-4o';

const openai = new OpenAI({
    baseURL: API_BASE_URL,
    apiKey: API_KEY,
});

// Поддерживаемые семантические префиксы бандлов (esbuild / Bun)
const BUNDLE_PREFIXES = ['window', 'tab', 'scene', 'pop', 'landing', 'site', 'chunk'];
const PREFIX_REGEX = new RegExp(`^(${BUNDLE_PREFIXES.join('|')})-[A-Z0-9]{6,12}\\.(js|css)$`, 'i');
const INLINE_HASH_REGEX = new RegExp(`\\b(${BUNDLE_PREFIXES.join('|')})-[A-Z0-9]{6,12}\\.(js|css)\\b`, 'gi');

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
            } else if (/\.(js|css|html)$/i.test(entry.name)) {
                results.push(fullPath);
            }
        }
    }
    walk(dir);
    return results;
}

// Извлекаем уникальные строковые токены (длиной >= 5 символов) для точного сопоставления файлов между сборками
function extractStringSignature(code) {
    const tokens = new Set();
    const strRegex = /["'`]([^"'`\\\n]{5,60})["'`]/g;
    let match;
    while ((match = strRegex.exec(code)) !== null) {
        const val = match[1].trim();
        // Игнорируем стандартные JS/DOM слова, оставляем бизнес-логику, классы и тексты
        if (!/^(function|object|string|number|boolean|undefined|div|span|button|input|className)$/.test(val)) {
            tokens.add(val);
        }
    }
    return tokens;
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

// Форматирование и очистка хэшей внутри кода
function formatAndNormalize(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (!content.trim()) return '';

    // Заменяем все упоминания хэшированных файлов (window-XXXX.js -> window-HASH.js и т.д.)
    content = content.replace(INLINE_HASH_REGEX, (_, prefix, ext) => `${prefix.toLowerCase()}-HASH.${ext.toLowerCase()}`);

    const ext = path.extname(filePath).toLowerCase();
    const opts = { indent_size: 2, preserve_newlines: false };

    if (ext === '.js') return beautify.js(content, opts);
    if (ext === '.css') return beautify.css(content, opts);
    if (ext === '.html') return beautify.html(content, opts);
    return content;
}

// Разбор структуры файлов версии по категориям (window, tab, scene, pop, landing, site, chunk, other)
function parseVersion(rootDir) {
    const files = collectFiles(rootDir);
    const categories = new Map();

    for (const absPath of files) {
        const relPath = path.relative(rootDir, absPath).replace(/\\/g, '/');
        const baseName = path.basename(relPath);
        const formatted = formatAndNormalize(absPath);

        // Пропускаем пустые заглушки вроде chunk-YDJT2IIA.js (0 байт)
        if (!formatted) continue;

        let category = 'other';
        const match = baseName.match(PREFIX_REGEX);
        if (match) {
            category = `${match[1].toLowerCase()}_${match[2].toLowerCase()}`; // например: window_js, site_css
        } else {
            category = `static_${relPath}`; // например: static_index.html
        }

        if (!categories.has(category)) {
            categories.set(category, []);
        }

        categories.get(category).push({
            baseName,
            relPath,
            formatted,
                signature: extractStringSignature(formatted),
        });
    }

    return categories;
}

// Сопоставление файлов внутри одной категории (например, 6 старых window-*.js с новыми window-*.js)
function matchFilesInCategory(oldList, newList) {
    const pairs = [];
    const unmatchedOld = [...oldList];
    const unmatchedNew = [...newList];

    // 1. Сначала ищем точные совпадения по имени или 100% совпадению контента
    for (let i = unmatchedOld.length - 1; i >= 0; i--) {
        const o = unmatchedOld[i];
        const exactIdx = unmatchedNew.findIndex((n) => n.baseName === o.baseName || n.formatted === o.formatted);
        if (exactIdx !== -1) {
            pairs.push({ oldFile: o, newFile: unmatchedNew[exactIdx] });
            unmatchedOld.splice(i, 1);
            unmatchedNew.splice(exactIdx, 1);
        }
    }

    // 2. Оставшиеся измененные файлы сопоставляем по максимальному сходству строковых сигнатур
    while (unmatchedOld.length > 0 && unmatchedNew.length > 0) {
        let bestScore = -1;
        let bestOldIdx = 0;
        let bestNewIdx = 0;

        for (let i = 0; i < unmatchedOld.length; i++) {
            for (let j = 0; j < unmatchedNew.length; j++) {
                const score = calcSimilarity(unmatchedOld[i].signature, unmatchedNew[j].signature);
                if (score > bestScore) {
                    bestScore = score;
                    bestOldIdx = i;
                    bestNewIdx = j;
                }
            }
        }

        // Если сходство выше 25% — это один и тот же модуль после обновления
        if (bestScore >= 0.25) {
            pairs.push({
                oldFile: unmatchedOld[bestOldIdx],
                newFile: unmatchedNew[bestNewIdx],
            });
            unmatchedOld.splice(bestOldIdx, 1);
            unmatchedNew.splice(bestNewIdx, 1);
        } else {
            break; // Остались только полностью удаленные или полностью новые модули
        }
    }

    // 3. Добавляем полностью удаленные и полностью новые модули
    for (const o of unmatchedOld) {
        pairs.push({ oldFile: o, newFile: null });
    }
    for (const n of unmatchedNew) {
        pairs.push({ oldFile: null, newFile: n });
    }

    return pairs;
}

// Генерация полного Diff по всем категориям
function generateSmartDiff(oldDir, newDir) {
    const oldCats = parseVersion(oldDir);
    const newCats = parseVersion(newDir);
    const allCategories = new Set([...oldCats.keys(), ...newCats.keys()]);

    const patches = [];

    for (const cat of allCategories) {
        const oldList = oldCats.get(cat) || [];
        const newList = newCats.get(cat) || [];
        const tag = cat.split('_')[0].toUpperCase(); // [WINDOW], [TAB], [SCENE], [POP], [SITE], [CHUNK]

        const pairs = matchFilesInCategory(oldList, newList);

        for (const { oldFile, newFile } of pairs) {
            // Случай 1: Модуль не изменился
            if (oldFile && newFile && oldFile.formatted === newFile.formatted) {
                continue;
            }

            // Случай 2: Появилось совершенно новое окно / сцена / вкладка
            if (!oldFile && newFile) {
                const preview = newFile.formatted.slice(0, 500000); // Ограничиваем размер нового файла
                patches.push(
                    `=== [${tag}] [NEW FILE] ${newFile.baseName} (${newFile.formatted.length} chars) ===\n` +
                    `+++ new/${newFile.baseName}\n` +
                    preview.split('\n').map((line) => `+ ${line}`).join('\n')
                );
                continue;
            }

            // Случай 3: Модуль был полностью удален
            if (oldFile && !newFile) {
                patches.push(`=== [${tag}] [DELETED FILE] ${oldFile.baseName} ===\n--- old/${oldFile.baseName} (удален из сборки)`);
                continue;
            }

            // Случай 4: Модуль обновился — строим Unified Diff с контекстом
            const patch = createTwoFilesPatch(
                `old/${oldFile.baseName}`,
                `new/${newFile.baseName}`,
                oldFile.formatted,
                newFile.formatted,
                '',
                '',
                { context: 3 }
            );

            if (patch.includes('@@')) {
                patches.push(`=== [${tag}] ${oldFile.baseName} -> ${newFile.baseName} ===\n${patch}`);
            }
        }
    }

    return patches.join('\n\n');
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

    console.log('1. Анализ модулей (window, tab, scene, pop, landing, site, chunk)...');
    const diffText = generateSmartDiff(oldDir, newDir);

    if (!diffText.trim()) {
        console.log('Смысловых изменений между версиями не обнаружено.');
        return;
    }

    fs.writeFileSync('last_debug.diff', diffText, 'utf8');
    console.log(`2. Умный Diff готов (${diffText.length} символов). Сохранен в last_debug.diff.`);

    const MAX_CHARS = 1500000;
    const payloadDiff = diffText.length > MAX_CHARS
    ? diffText.slice(0, MAX_CHARS) + '\n\n... [DIFF ОБРЕЗАН ПО ЛИМИТУ КОНТЕКСТА] ...'
    : diffText;

    console.log(`3. Генерация Changelog через ${MODEL_NAME}...`);

    const response = await openai.chat.completions.create({
        model: MODEL_NAME,
        temperature: 0.2,
        messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            {
                role: 'user',
                content: `Проанализируй этот Diff клиентской сборки игры и составь Changelog:\n\n\`\`\`diff\n${payloadDiff}\n\`\`\``,
            },
        ],
    });

    const changelog = response.choices[0]?.message?.content || 'Ошибка получения ответа от LLM.';

    console.log('\n==================== CHANGELOG ====================\n');
    console.log(changelog);
    console.log('\n===================================================\n');

    if (outputFile) {
        fs.writeFileSync(outputFile, changelog, 'utf8');
        console.log(`Сохранено в ${outputFile}`);
    }
}

main().catch((err) => {
    console.error('Ошибка выполнения:', err);
    process.exit(1);
});
