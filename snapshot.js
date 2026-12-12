const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const TARGET_URL = 'https://legiongame.gg/';
const TARGET_ORIGIN = 'https://legiongame.gg';
const DEFAULT_OUTPUT_DIR = path.join(__dirname, 'legiongame.gg');
const DEFAULT_AUTH_STATE_FILE = path.join(__dirname, 'auth.json');

// Защита рекурсивного обхода от циклов и неограниченной докачки
const CRAWL_LIMITS = { maxAssets: 5000, maxTotalBytes: 500 * 1024 * 1024 };
const ASSET_REGEX = /["'(`](\/next\/a\/[a-zA-Z0-9_.-]+\.(?:js|css|woff2|png|jpg|webp|svg|json))["')`]/g;
// Имя файла с хэшем сборки без пути ("icon-53Q8AD8O.webp"): игра дописывает /next/a/ во время работы
const BARE_ASSET_REGEX = /["'`]([a-zA-Z0-9_-]+-[A-Z0-9]{8}\.(?:js|css|woff2|png|jpg|webp|svg|json))["'`]/g;
const BARE_ASSET_BASE = '/next/a/';
const DEFAULT_CONCURRENCY = 8;
const MAX_CONCURRENCY = 64;
const SCANNABLE_REGEX = /\.(?:js|css|html|json)$/i;

function findAssetPaths(content) {
  return [
    ...[...content.matchAll(ASSET_REGEX)].map((m) => m[1]),
    ...[...content.matchAll(BARE_ASSET_REGEX)].map((m) => BARE_ASSET_BASE + m[1]),
  ];
}

// Число одновременных загрузок: значение опции, иначе DOWNLOAD_CONCURRENCY, иначе по умолчанию
function parseConcurrency(value = process.env.DOWNLOAD_CONCURRENCY || DEFAULT_CONCURRENCY) {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1 || n > MAX_CONCURRENCY) {
    throw new Error(`Число одновременных загрузок должно быть целым от 1 до ${MAX_CONCURRENCY}, получено: ${value}`);
  }
  return n;
}

// Поиск скрытых чанков и шрифтов: в ширину по ссылкам из всех скачанных JS, CSS и HTML, включая докачанные (и JSON)
async function crawlHiddenAssets(page, { outputDir, targetOrigin, savedUrls, saveAsset, limits = CRAWL_LIMITS, concurrency }) {
  const maxActive = parseConcurrency(concurrency);
  console.log(`\n--- Поиск невызванных чанков и шрифтов в коде (потоков: ${maxActive}) ---`);
  const seen = new Set(savedUrls);
  const pending = [];
  const active = new Set();
  const failed = [];
  let requested = 0;
  let totalBytes = 0;
  let limitReached = false;

  // Добавляет в очередь еще не встречавшиеся ссылки из сохраненного файла
  function scan(urlPath) {
    const pathname = urlPath.endsWith('/') ? `${urlPath}index.html` : urlPath;
    if (!SCANNABLE_REGEX.test(pathname)) return;

    let content;
    try {
      content = fs.readFileSync(path.join(outputDir, pathname), 'utf8');
    } catch {
      return;
    }

    for (const relPath of findAssetPaths(content)) {
      if (seen.has(relPath)) continue;
      seen.add(relPath);
      pending.push(relPath);
    }
  }

  async function download(relPath) {
    console.log(`[FOUND] Докачиваем скрытый ассет: ${relPath}`);
    try {
      // Запрашиваем файл через контекст браузера (с сохранением кук и заголовков)
      const fullUrl = targetOrigin + relPath;
      const response = await page.request.get(fullUrl);
      if (!response.ok()) {
        failed.push(`${relPath} (HTTP ${response.status()})`);
        return;
      }
      const buffer = await response.body();
      totalBytes += buffer.length;
      saveAsset(fullUrl, buffer);
      if (savedUrls.has(relPath)) scan(relPath);
      else failed.push(`${relPath} (не сохранён)`);
    } catch (e) {
      failed.push(`${relPath} (${e.message})`);
    }
  }

  // Начинаем с файлов текущего запуска: остатки прошлых снапшотов в outputDir не сканируются
  for (const urlPath of [...savedUrls]) scan(urlPath);

  // Пул загрузок: очередь пополняется по мере скачивания новых файлов
  let next = 0;
  for (;;) {
    while (next < pending.length && active.size < maxActive) {
      if (requested >= limits.maxAssets || totalBytes >= limits.maxTotalBytes) {
        limitReached = true;
        break;
      }
      requested++;
      const task = download(pending[next++]).finally(() => active.delete(task));
      active.add(task);
    }
    if (active.size === 0) break;
    await Promise.race(active);
  }

  if (failed.length) {
    console.warn(`[WARN] Не скачано ассетов: ${failed.length}\n  ${failed.join('\n  ')}`);
  }
  if (limitReached) {
    console.warn('[WARN] Достигнут лимит обхода, снапшот может быть неполным');
  }
  return { failed, limitReached };
}

async function runLoginMode({
  targetUrl = TARGET_URL,
  authStateFile = DEFAULT_AUTH_STATE_FILE,
} = {}) {
  const browser = await chromium.launch({ headless: false });
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    console.log('Откроется окно браузера. Авторизуйтесь на сайте, затем нажмите Enter в терминале...');
    await page.goto(targetUrl);
    await new Promise((resolve) => process.stdin.once('data', resolve));
    await context.storageState({ path: authStateFile });
    console.log(`Сессия сохранена в ${authStateFile}`);
  } finally {
    await browser.close();
  }
}

async function takeSnapshot({
  outputDir = DEFAULT_OUTPUT_DIR,
  targetUrl = TARGET_URL,
  targetOrigin = TARGET_ORIGIN,
  authStateFile = DEFAULT_AUTH_STATE_FILE,
  waitAfterLoadMs = 3000,
  concurrency,
} = {}) {
  // Проверяем до запуска браузера
  const maxActive = parseConcurrency(concurrency);
  const savedUrls = new Set();
  const pendingSaves = new Set();

  function saveAsset(urlStr, buffer) {
    try {
      const url = new URL(urlStr);
      if (url.origin !== targetOrigin) return;

      let pathname = url.pathname;
      if (pathname.endsWith('/')) {
        pathname += 'index.html';
      }

      const fullPath = path.join(outputDir, pathname);
      fs.mkdirSync(path.dirname(fullPath), { recursive: true });
      fs.writeFileSync(fullPath, buffer);
      savedUrls.add(url.pathname);
      console.log(`[OK] ${pathname} (${buffer.length} bytes)`);
    } catch (err) {
      console.error(`[ERR] Ошибка сохранения ${urlStr}:`, err.message);
    }
  }

  const browser = await chromium.launch({ headless: true });
  try {
    const contextOptions = fs.existsSync(authStateFile)
      ? { storageState: authStateFile }
      : {};

    const context = await browser.newContext(contextOptions);
    const page = await context.newPage();

    // Перехватываем все сетевые ответы
    page.on('response', (response) => {
      const url = response.url();
      if (url.startsWith(targetOrigin) && response.status() === 200) {
        const task = (async () => {
          try {
            const buffer = await response.body();
            saveAsset(url, buffer);
          } catch (e) {
            // Игнорируем ответы без тела (preflight/redirects)
          }
        })();
        pendingSaves.add(task);
        task.finally(() => pendingSaves.delete(task));
      }
    });

    console.log(`Загрузка ${targetUrl}...`);
    const mainResponse = await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 60000 });
    if (!mainResponse || !mainResponse.ok()) {
      throw new Error(`Не удалось загрузить ${targetUrl}: HTTP ${mainResponse ? mainResponse.status() : 'no response'}`);
    }

    // Небольшая пауза для инициализации WebGL/Canvas и отложенных скриптов
    await page.waitForTimeout(waitAfterLoadMs);

    await Promise.allSettled([...pendingSaves]);

    // Докачиваем чанки и шрифты, упоминаемые в коде, но не загруженные при старте
    await crawlHiddenAssets(page, { outputDir, targetOrigin, savedUrls, saveAsset, concurrency: maxActive });

    if (savedUrls.size === 0) {
      throw new Error('Не сохранено ни одного файла снапшота');
    }

    console.log(`\nГотово! Всего сохранено файлов: ${savedUrls.size}`);
    return { savedCount: savedUrls.size, outputDir };
  } finally {
    await browser.close();
  }
}

module.exports = {
  TARGET_URL,
  TARGET_ORIGIN,
  DEFAULT_OUTPUT_DIR,
  DEFAULT_AUTH_STATE_FILE,
  takeSnapshot,
  runLoginMode,
  crawlHiddenAssets,
  parseConcurrency,
};

if (require.main === module) {
  (async () => {
    const args = process.argv.slice(2);
    if (args.includes('--login')) {
      await runLoginMode();
      return;
    }

    const outIdx = args.indexOf('--out');
    const outputDir = outIdx !== -1 && args[outIdx + 1]
      ? path.resolve(args[outIdx + 1])
      : DEFAULT_OUTPUT_DIR;

    const cIdx = args.findIndex((a) => a === '-c' || a === '--concurrency');
    if (cIdx !== -1 && args[cIdx + 1] === undefined) {
      throw new Error(`Флаг ${args[cIdx]} требует числового значения`);
    }

    await takeSnapshot({ outputDir, concurrency: cIdx !== -1 ? args[cIdx + 1] : undefined });
  })().catch((err) => {
    console.error('[FATAL]', err);
    process.exit(1);
  });
}
