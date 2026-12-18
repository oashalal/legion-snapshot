const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { generateSmartDiff, parseVersion, matchModules, diffAssets, buildDiffPlan } = require('../generate-changelog');
const { crawlHiddenAssets, parseConcurrency } = require('../snapshot');

const EXAMPLE = path.join(__dirname, '..', 'snapshot-example');

function tree(t, files) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'legion-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    for (const [name, content] of Object.entries(files)) {
        fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
        fs.writeFileSync(path.join(dir, name), content);
    }
    return dir;
}

// Соответствие "старое имя -> новое имя" по результату сопоставления
function pairNames(oldDir, newDir) {
    return Object.fromEntries([...matchModules(parseVersion(oldDir), parseVersion(newDir))]
        .map(([o, n]) => [o.baseName, n.baseName]));
}

async function crawl(t, site, limits) {
    const outputDir = tree(t, { 'index.html': site['/'] });
    const savedUrls = new Set(['/']);
    const requests = [];
    const page = { request: { get: async (url) => {
        const p = new URL(url).pathname;
        requests.push(p);
        return { ok: () => p in site, status: () => 404, body: async () => Buffer.from(site[p]) };
    } } };
    const saveAsset = (url, buffer) => {
        const p = new URL(url).pathname;
        fs.mkdirSync(path.dirname(path.join(outputDir, p)), { recursive: true });
        fs.writeFileSync(path.join(outputDir, p), buffer);
        savedUrls.add(p);
    };
    const result = await crawlHiddenAssets(page, { outputDir, targetOrigin: 'https://x.test', savedUrls, saveAsset, limits });
    return { requests, result };
}

const SITE = {
    '/': '<script src="/next/a/a.js"></script>',
    '/next/a/a.js': 'import"/next/a/b.js";',
    '/next/a/b.js': 'import"/next/a/a.js";import"/next/a/c.css";import"/next/a/gone.js";',
    '/next/a/c.css': 'x{src:url(/next/a/f.woff2)}',
    '/next/a/f.woff2': 'font',
};

test('файлы по одному имени берутся из /next/a/, в том числе перечисленные в JSON', async (t) => {
    const { requests, result } = await crawl(t, {
        '/': '<script src="/next/a/a.js"></script>',
        '/next/a/a.js': 'var i={x:"icon-AAAAAAA1.webp"},f="items-AAAAAAA2.json",no="town-${r}.json",p="logo.png";',
        '/next/a/icon-AAAAAAA1.webp': 'img',
        '/next/a/items-AAAAAAA2.json': '{"art":"item-AAAAAAA3.webp"}',
        '/next/a/item-AAAAAAA3.webp': 'img',
    });
    assert.deepStrictEqual(requests.sort(), ['/next/a/a.js', '/next/a/icon-AAAAAAA1.webp',
        '/next/a/item-AAAAAAA3.webp', '/next/a/items-AAAAAAA2.json']);
    assert.deepStrictEqual(result.failed, []);
});

test('JSON: в diff попадают измененные значения, но не порядок ключей', (t) => {
    const a = tree(t, { 'items-AAAAAAAA.json': '{"sword":{"atk":5,"price":100}}', 'cfg-AAAAAAAA.json': '{"a":1,"b":2}' });
    const b = tree(t, { 'items-BBBBBBBB.json': '{"sword":{"price":150,"atk":5}}', 'cfg-BBBBBBBB.json': '{ "b": 2, "a": 1 }' });
    const diff = diffAssets(a, b);
    assert.match(diff, /-    "price": 100\n\+    "price": 150/);
    assert.strictEqual(diff.match(/=== \[JSON\]/g).length, 1);
});

test('обход рекурсивный, без повторов при циклах и ошибках', async (t) => {
    const { requests, result } = await crawl(t, SITE);
    assert.deepStrictEqual(requests.sort(), ['/next/a/a.js', '/next/a/b.js', '/next/a/c.css', '/next/a/f.woff2', '/next/a/gone.js']);
    assert.deepStrictEqual(result.failed, ['/next/a/gone.js (HTTP 404)']);
    assert.strictEqual(result.limitReached, false);
});

test('загрузки идут параллельно, но не больше заданного числа', async (t) => {
    const names = Array.from({ length: 20 }, (_, i) => `/next/a/f${i}.woff2`);
    const outputDir = tree(t, { 'index.html': names.map((n) => `"${n}"`).join(' ') });
    let active = 0;
    let peak = 0;
    let done = 0;
    const page = { request: { get: async () => {
        peak = Math.max(peak, ++active);
        await new Promise((resolve) => setTimeout(resolve, 5));
        active--;
        return { ok: () => true, status: () => 200, body: async () => Buffer.from('x') };
    } } };
    const savedUrls = new Set(['/']);
    const saveAsset = (url) => { done++; savedUrls.add(new URL(url).pathname); };
    await crawlHiddenAssets(page, { outputDir, targetOrigin: 'https://x.test', savedUrls, saveAsset, concurrency: 4 });
    assert.strictEqual(peak, 4);
    assert.strictEqual(done, 20);
});

test('число загрузок проверяется', () => {
    assert.strictEqual(parseConcurrency('16'), 16);
    for (const bad of ['0', '65', '2.5', 'abc']) assert.throws(() => parseConcurrency(bad));
});

test('обход останавливается по лимиту', async (t) => {
    const { requests, result } = await crawl(t, SITE, { maxAssets: 2, maxTotalBytes: 1e6 });
    assert.strictEqual(requests.length, 2);
    assert.strictEqual(result.limitReached, true);
});

test('ассеты: добавлен, изменен, удален; смена только хэша имени не считается', (t) => {
    const a = tree(t, { 'a/pic-AAAAAAAA.webp': '1', 'a/same-AAAAAAAA.woff2': 'f', 'a/old.json': '{}' });
    const b = tree(t, { 'a/pic-BBBBBBBB.webp': '2', 'a/same-BBBBBBBB.woff2': 'f', 'a/new.json': '[]' });
    assert.strictEqual(diffAssets(a, b).split('\n\n')[0], [
        '=== [ASSETS] Остальные файлы ===',
        '+ добавлен: a/new.json',
        '* изменен: a/pic-AAAAAAAA.webp -> a/pic-BBBBBBBB.webp',
        '- удален: a/old.json',
    ].join('\n'));
});

test('маленький чанк с измененной строкой и переименованными переменными остается той же парой', (t) => {
    const a = tree(t, { 'chunk-AAAAAAAA.js': 'var a=e=>e.title+"Награда";export{a as x};' });
    const b = tree(t, { 'chunk-BBBBBBBB.js': 'var q=n=>n.title+"Приз";export{q as x};' });
    assert.deepStrictEqual(pairNames(a, b), { 'chunk-AAAAAAAA.js': 'chunk-BBBBBBBB.js' });
});

test('альфа-нормализация убирает diff только из-за переименования локальных идентификаторов', (t) => {
    const a = tree(t, { 'chunk-AAAAAAAA.js': 'const a=e=>e.title;console.log(a);' });
    const b = tree(t, { 'chunk-BBBBBBBB.js': 'const result=item=>item.title;console.log(result);' });
    assert.strictEqual(generateSmartDiff(a, b), '');
});

test('экспортируемые имена и имена свойств остаются частью diff', (t) => {
    const a = tree(t, { 'site-AAAAAAAA.js': 'export const value=1;const a=e=>e.title;console.log(a);' });
    const b = tree(t, { 'site-BBBBBBBB.js': 'export const result=1;const q=n=>n.label;console.log(q);' });
    const diff = generateSmartDiff(a, b);
    assert.match(diff, /value/);
    assert.match(diff, /result/);
    assert.match(diff, /title/);
    assert.match(diff, /label/);
});

test('альфа-нормализованный diff сохраняет реальные изменения свойств и исходные строки', (t) => {
    const a = tree(t, { 'window-AAAAAAAA.js': 'const a=e=>e.title;console.log(a);' });
    const b = tree(t, { 'window-BBBBBBBB.js': 'const result=item=>item.label;console.log(result);' });
    const diff = generateSmartDiff(a, b);
    assert.match(diff, /e\.title/);
    assert.match(diff, /item\.label/);
    assert.doesNotMatch(diff, /\$id|v1/);
});

test('в контексте diff печатаются строки новой версии, а unified patch применим', (t) => {
    const a = tree(t, { 'window-AAAAAAAA.js': 'const a=1;console.log(a);' });
    const b = tree(t, { 'window-BBBBBBBB.js': 'const result=2;console.log(result);' });
    const diff = generateSmartDiff(a, b);
    assert.match(diff, /console\.log\(result\)/);
    assert.doesNotMatch(diff, /console\.log\(a\)/);
});

test('альфа-нормализация сохраняет исходные ключи shorthand-объекта', (t) => {
    const a = tree(t, { 'tab-AAAAAAAA.js': 'const a=e=>({a});console.log(a);' });
    const b = tree(t, { 'tab-BBBBBBBB.js': 'const result=item=>({result});console.log(result);' });
    const diff = generateSmartDiff(a, b);
    assert.match(diff, /-  a/);
    assert.match(diff, /\+  result/);
});

test('хэшированные ассеты группируются вместо передачи сотен строк по одному файлу', (t) => {
    const before = Object.fromEntries(Array.from({ length: 12 }, (_, index) => [`icon-${String(index).padStart(8, '0')}.webp`, 'old']));
    const after = Object.fromEntries(Array.from({ length: 12 }, (_, index) => [`icon-${String(index + 20).padStart(8, '0')}.webp`, 'new']));
    const a = tree(t, before);
    const b = tree(t, after);
    const diff = diffAssets(a, b);
    assert.match(diff, /изменено 12 файлов группы icon-\*/);
    assert.match(diff, /например: icon-00000000\.webp/);
    assert.doesNotMatch(diff, /\n\* изменен: icon-00000000/);
});

test('секции diff имеют стабильный приоритет, а чанки идут последними', (t) => {
    const a = tree(t, {});
    const b = tree(t, {
        'chunk-AAAAAAAA.js': 'export const changed=true;',
        'site-AAAAAAAA.js': 'export const changed=true;',
        'tab-AAAAAAAA.js': 'export const changed=true;',
        'window-AAAAAAAA.js': 'export const changed=true;',
    });
    const sections = buildDiffPlan(a, b).map((section) => section.section);
    assert.deepStrictEqual(sections, ['window', 'tab', 'site', 'chunk']);
});

test('несколько небольших файлов одной секции упаковываются в один LLM-запрос', (t) => {
    const oldFiles = {};
    const newFiles = {};
    for (let index = 0; index < 12; index++) {
        const hash = String(index).padStart(8, '0');
        oldFiles[`window-${hash}.js`] = `export const feature${index}="old${index}";`;
        newFiles[`window-${hash}.js`] = `export const feature${index}="new${index}";`;
    }

    const section = buildDiffPlan(tree(t, oldFiles), tree(t, newFiles))
        .find((candidate) => candidate.section === 'window');

    assert.strictEqual(section.units.length, 1);
    for (let index = 0; index < 12; index++) {
        assert.match(section.units[0].text, new RegExp(`window-${String(index).padStart(8, '0')}\\.js`));
    }
});

test('хэшированные файлы с произвольными префиксами нормализуются при сравнении', (t) => {
    const a = tree(t, { 'custom-AAAAAAAA.js': 'const a=e=>e.title;console.log(a);' });
    const b = tree(t, { 'custom-BBBBBBBB.js': 'const result=item=>item.title;console.log(result);' });
    assert.strictEqual(generateSmartDiff(a, b), '');
});

test('совпадение пропертей и локальной переменной не скрывает изменение свойства', (t) => {
    const a = tree(t, { 'scene-AAAAAAAA.js': 'const e={e:1};console.log(e.e);' });
    const b = tree(t, { 'scene-BBBBBBBB.js': 'const n={n:2};console.log(n.n);' });
    const diff = generateSmartDiff(a, b);
    assert.match(diff, /-  e: 1/);
    assert.match(diff, /\+  n: 2/);
});

test('одинаковые по коду чанки различаются по тому, кто их импортирует', (t) => {
    const chunk = (s) => `export const v="${s}";`;
    const owner = (kind, c) => `import{v}from"./${c}";export function ${kind}(){return document.querySelector(".${kind}").append(v)}`;
    const a = tree(t, {
        'chunk-AAAAAAA1.js': chunk('one'), 'chunk-AAAAAAA2.js': chunk('two'),
        'tab-AAAAAAAA.js': owner('tab', 'chunk-AAAAAAA1.js'), 'pop-AAAAAAAA.js': owner('pop', 'chunk-AAAAAAA2.js'),
    });
    const b = tree(t, {
        'chunk-BBBBBBB1.js': chunk('uno'), 'chunk-BBBBBBB2.js': chunk('dos'),
        'tab-BBBBBBBB.js': owner('tab', 'chunk-BBBBBBB2.js'), 'pop-BBBBBBBB.js': owner('pop', 'chunk-BBBBBBB1.js'),
    });
    const pairs = pairNames(a, b);
    assert.strictEqual(pairs['chunk-AAAAAAA1.js'], 'chunk-BBBBBBB2.js');
    assert.strictEqual(pairs['chunk-AAAAAAA2.js'], 'chunk-BBBBBBB1.js');
});

test('снапшот, сравненный сам с собой, дает пустой diff', () => {
    assert.strictEqual(generateSmartDiff(EXAMPLE, EXAMPLE), '');
});
