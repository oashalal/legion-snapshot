const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const TARGET_URL = 'https://legiongame.gg/';
const TARGET_ORIGIN = 'https://legiongame.gg';
const OUTPUT_DIR = path.join(__dirname, 'legiongame.gg');
const AUTH_STATE_FILE = path.join(__dirname, 'auth.json');

// Множество для отслеживания уже сохраненных URL
const savedUrls = new Set();

// Функция сохранения ответа на диск
function saveAsset(urlStr, buffer) {
  try {
    const url = new URL(urlStr);
    if (url.origin !== TARGET_ORIGIN) return;

    let pathname = url.pathname;
    if (pathname.endsWith('/')) {
      pathname += 'index.html';
    }

    const fullPath = path.join(OUTPUT_DIR, pathname);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, buffer);
    savedUrls.add(url.pathname);
    console.log(`[OK] ${pathname} (${buffer.length} bytes)`);
  } catch (err) {
    console.error(`[ERR] Ошибка сохранения ${urlStr}:`, err.message);
  }
}

// Поиск скрытых чанков и шрифтов внутри уже скачанных JS и CSS файлов
async function crawlHiddenAssets(page) {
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
        let match;
        while ((match = assetRegex.exec(content)) !== null) {
          discoveredPaths.add(match[1]);
        }
      }
    }
  }

  scanDir(OUTPUT_DIR);

  for (const relPath of discoveredPaths) {
    if (!savedUrls.has(relPath)) {
      const fullUrl = TARGET_ORIGIN + relPath;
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

(async () => {
  // Если передан флаг --login, запускаем браузер с окном для ручной авторизации
  const isLoginMode = process.argv.includes('--login');

  const browser = await chromium.launch({ headless: !isLoginMode });
  const contextOptions = fs.existsSync(AUTH_STATE_FILE) && !isLoginMode
    ? { storageState: AUTH_STATE_FILE }
    : {};

  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();

  if (isLoginMode) {
    console.log('Откроется окно браузера. Авторизуйтесь на сайте, затем нажмите Enter в терминале...');
    await page.goto(TARGET_URL);
    await new Promise((resolve) => process.stdin.once('data', resolve));
    await context.storageState({ path: AUTH_STATE_FILE });
    console.log(`Сессия сохранена в ${AUTH_STATE_FILE}`);
    await browser.close();
    return;
  }

  // Перехватываем все сетевые ответы
  page.on('response', async (response) => {
    const url = response.url();
    if (url.startsWith(TARGET_ORIGIN) && response.status() === 200) {
      try {
        const buffer = await response.body();
        saveAsset(url, buffer);
      } catch (e) {
        // Игнорируем ответы без тела (preflight/redirects)
      }
    }
  });

  console.log(`Загрузка ${TARGET_URL}...`);
  await page.goto(TARGET_URL, { waitUntil: 'networkidle', timeout: 60000 });

  // Небольшая пауза для инициализации WebGL/Canvas и отложенных скриптов
  await page.waitForTimeout(3000);

  // Докачиваем чанки и шрифты, упоминаемые в коде, но не загруженные при старте
  await crawlHiddenAssets(page);

  await browser.close();
  console.log(`\nГотово! Всего сохранено файлов: ${savedUrls.size}`);
})();
