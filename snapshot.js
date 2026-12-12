const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const TARGET_URL = 'https://legiongame.gg/';
const TARGET_ORIGIN = 'https://legiongame.gg';
const DEFAULT_OUTPUT_DIR = path.join(__dirname, 'legiongame.gg');
const DEFAULT_AUTH_STATE_FILE = path.join(__dirname, 'auth.json');

// Поиск скрытых чанков и шрифтов внутри уже скачанных JS и CSS файлов
async function crawlHiddenAssets(page, { outputDir, targetOrigin, savedUrls, saveAsset }) {
  console.log('\n--- Поиск невызванных чанков и шрифтов в коде ---');
  const assetRegex = /["'(`](\/next\/a\/[a-zA-Z0-9_.-]+\.(?:js|css|woff2|png|jpg|webp|svg|json))["')`]/g;
  const discoveredPaths = new Set();

  function scanDir(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanDir(fullPath);
      } else if (entry.name.endsWith('.js') || entry.name.endsWith('.css')) {
        const content = fs.readFileSync(fullPath, 'utf8');
        assetRegex.lastIndex = 0;
        let match;
        while ((match = assetRegex.exec(content)) !== null) {
          discoveredPaths.add(match[1]);
        }
      }
    }
  }

  scanDir(outputDir);

  for (const relPath of discoveredPaths) {
    if (!savedUrls.has(relPath)) {
      const fullUrl = targetOrigin + relPath;
      console.log(`[FOUND] Докачиваем скрытый ассет: ${relPath}`);
      try {
        // Запрашиваем файл через контекст браузера (с сохранением кук и заголовков)
        const response = await page.request.get(fullUrl);
        if (response.ok()) {
          const buffer = await response.body();
          saveAsset(fullUrl, buffer);
        }
      } catch (e) {
        console.log(`[SKIP] Не удалось скачать ${relPath}`);
      }
    }
  }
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
} = {}) {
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
    await crawlHiddenAssets(page, { outputDir, targetOrigin, savedUrls, saveAsset });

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

    await takeSnapshot({ outputDir });
  })().catch((err) => {
    console.error('[FATAL]', err);
    process.exit(1);
  });
}
