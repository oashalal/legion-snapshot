const fs = require('fs');
const path = require('path');
const {
  TARGET_URL,
  DEFAULT_OUTPUT_DIR,
  DEFAULT_AUTH_STATE_FILE,
  takeSnapshot,
  parseConcurrency,
} = require('./snapshot');

const SNAPSHOTS_DIR = path.join(__dirname, 'snapshots');
const STATE_FILE = path.join(SNAPSHOTS_DIR, '.version-state.json');
const DEFAULT_INTERVAL_MINUTES = 5;

function log(message) {
  const ts = new Date().toLocaleString('sv-SE').replace(' ', 'T');
  console.log(`[${ts}] ${message}`);
}

function logError(message, err) {
  const ts = new Date().toLocaleString('sv-SE').replace(' ', 'T');
  console.error(`[${ts}] [ERR] ${message}`, err ? err.message || err : '');
}

function printHelp() {
  console.log(`Использование: node watch.js [опции] [минуты]

Опции:
  -i, --interval <n>   Интервал проверки версии в минутах (по умолчанию: ${DEFAULT_INTERVAL_MINUTES}, или переменная CHECK_INTERVAL_MINUTES)
  --init               Скачать начальный снапшот при первом запуске (если ещё нет сохранённого состояния)
  -c, --concurrency <n>  Число одновременных загрузок (по умолчанию: 8, или переменная DOWNLOAD_CONCURRENCY)
  --once               Выполнить одну проверку и выйти
  -h, --help           Показать эту справку

Примеры:
  node watch.js --interval 5
  node watch.js 10
  CHECK_INTERVAL_MINUTES=2 node watch.js --init`);
}

function parseArgs(argv) {
  let intervalMinutes = null;
  let init = false;
  let once = false;
  let help = false;
  let concurrency;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      help = true;
    } else if (arg === '--init') {
      init = true;
    } else if (arg === '--once') {
      once = true;
    } else if (arg === '-i' || arg === '--interval') {
      const next = argv[++i];
      if (next === undefined) {
        throw new Error(`Флаг ${arg} требует числового значения`);
      }
      intervalMinutes = Number(next);
    } else if (arg === '-c' || arg === '--concurrency') {
      const next = argv[++i];
      if (next === undefined) {
        throw new Error(`Флаг ${arg} требует числового значения`);
      }
      concurrency = next;
    } else if (arg.startsWith('--concurrency=')) {
      concurrency = arg.slice('--concurrency='.length);
    } else if (arg.startsWith('--interval=')) {
      intervalMinutes = Number(arg.slice('--interval='.length));
    } else if (!arg.startsWith('-') && intervalMinutes === null) {
      intervalMinutes = Number(arg);
    } else {
      throw new Error(`Неизвестный аргумент: ${arg}`);
    }
  }

  if (intervalMinutes === null) {
    if (process.env.CHECK_INTERVAL_MINUTES !== undefined && process.env.CHECK_INTERVAL_MINUTES !== '') {
      intervalMinutes = Number(process.env.CHECK_INTERVAL_MINUTES);
    } else {
      intervalMinutes = DEFAULT_INTERVAL_MINUTES;
    }
  }

  if (!Number.isFinite(intervalMinutes) || intervalMinutes <= 0) {
    throw new Error(`Интервал должен быть положительным числом минут, получено: ${intervalMinutes}`);
  }

  return { intervalMinutes, init, once, help, concurrency: parseConcurrency(concurrency) };
}

function extractLegionVersion(html) {
  const metaTags = html.match(/<meta\b[^>]*>/gi);
  if (!metaTags) return null;

  for (const tag of metaTags) {
    const nameMatch = tag.match(/\bname\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const name = nameMatch ? (nameMatch[1] ?? nameMatch[2] ?? nameMatch[3]) : null;
    if (name && name.toLowerCase() === 'legion-version') {
      const contentMatch = tag.match(/\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const content = contentMatch ? (contentMatch[1] ?? contentMatch[2] ?? contentMatch[3]) : null;
      if (content) return content.trim();
    }
  }

  return null;
}

function getCookieHeaderFromAuthState(authStateFile, targetUrl) {
  if (!fs.existsSync(authStateFile)) return null;
  try {
    const state = JSON.parse(fs.readFileSync(authStateFile, 'utf8'));
    if (!Array.isArray(state.cookies)) return null;
    const hostname = new URL(targetUrl).hostname;
    const nowSec = Date.now() / 1000;
    const matching = state.cookies.filter((c) => {
      if (!c.name || c.value === undefined) return false;
      if (c.expires && c.expires > 0 && c.expires < nowSec) return false;
      const domain = (c.domain || '').replace(/^\./, '');
      return hostname === domain || hostname.endsWith('.' + domain);
    });
    if (matching.length === 0) return null;
    return matching.map((c) => `${c.name}=${c.value}`).join('; ');
  } catch {
    return null;
  }
}

async function fetchCurrentVersion() {
  const headers = {
    'Cache-Control': 'no-cache, no-store',
    Pragma: 'no-cache',
  };
  const cookieHeader = getCookieHeaderFromAuthState(DEFAULT_AUTH_STATE_FILE, TARGET_URL);
  if (cookieHeader) {
    headers.Cookie = cookieHeader;
  }

  const res = await fetch(TARGET_URL, {
    headers,
    cache: 'no-store',
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}`);
  }

  const html = await res.text();
  const version = extractLegionVersion(html);
  if (!version) {
    throw new Error('Мета-тег <meta name="legion-version"> не найден на странице');
  }

  return version;
}

function loadState() {
  if (fs.existsSync(STATE_FILE)) {
    const data = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    if (data && typeof data.version === 'string') {
      return data;
    }
  }

  const existingIndex = path.join(DEFAULT_OUTPUT_DIR, 'index.html');
  if (fs.existsSync(existingIndex)) {
    const html = fs.readFileSync(existingIndex, 'utf8');
    const version = extractLegionVersion(html);
    if (version) {
      return {
        version,
        updatedAt: new Date().toISOString(),
        seededFrom: 'legiongame.gg/index.html',
        history: [],
      };
    }
  }

  return null;
}

function saveState(state) {
  fs.mkdirSync(SNAPSHOTS_DIR, { recursive: true });
  const tmpFile = `${STATE_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2) + '\n', 'utf8');
  fs.renameSync(tmpFile, STATE_FILE);
}

function formatFolderTimestamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
  ].join('-') + '_' + [
    pad(date.getHours()),
    pad(date.getMinutes()),
    pad(date.getSeconds()),
  ].join('-');
}

function sanitizeVersion(version) {
  return version.replace(/[^a-zA-Z0-9._-]/g, '_');
}

function getUniqueSnapshotDir(version) {
  const baseName = `${formatFolderTimestamp()}_${sanitizeVersion(version)}`;
  let candidate = path.join(SNAPSHOTS_DIR, baseName);
  let suffix = 1;
  while (fs.existsSync(candidate)) {
    candidate = path.join(SNAPSHOTS_DIR, `${baseName}_${suffix++}`);
  }
  return candidate;
}

async function downloadSnapshotForVersion(version, concurrency) {
  fs.mkdirSync(SNAPSHOTS_DIR, { recursive: true });
  const tempDir = path.join(SNAPSHOTS_DIR, `.tmp-${Date.now()}-${process.pid}`);
  const finalDir = getUniqueSnapshotDir(version);

  try {
    const result = await takeSnapshot({ outputDir: tempDir, concurrency });
    fs.renameSync(tempDir, finalDir);
    log(`Снапшот версии ${version} сохранён в ${path.relative(__dirname, finalDir)} (файлов: ${result.savedCount})`);
    return {
      snapshotDir: path.relative(__dirname, finalDir),
      savedCount: result.savedCount,
    };
  } catch (err) {
    if (fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
    throw err;
  }
}

async function main() {
  const { intervalMinutes, init, once, help, concurrency } = parseArgs(process.argv.slice(2));
  if (help) {
    printHelp();
    return;
  }

  fs.mkdirSync(SNAPSHOTS_DIR, { recursive: true });

  let state = loadState();
  let isChecking = false;
  let shouldStop = false;
  let timer = null;

  if (state) {
    log(`Отслеживание запущено. Текущая известная версия: ${state.version}. Интервал: ${intervalMinutes} мин.`);
  } else {
    log(`Отслеживание запущено. Базовая версия ещё не зафиксирована. Интервал: ${intervalMinutes} мин.`);
  }

  async function checkOnce() {
    if (isChecking || shouldStop) return;
    isChecking = true;

    try {
      const currentVersion = await fetchCurrentVersion();

      if (!state) {
        log(`Зафиксирована начальная версия сайта: ${currentVersion}`);
        const newState = {
          version: currentVersion,
          updatedAt: new Date().toISOString(),
          history: [],
        };

        if (init) {
          log(`Флаг --init: скачиваем начальный снапшот (${currentVersion})...`);
          const { snapshotDir, savedCount } = await downloadSnapshotForVersion(currentVersion, concurrency);
          newState.lastSnapshotDir = snapshotDir;
          newState.history.push({
            previousVersion: null,
            version: currentVersion,
            downloadedAt: newState.updatedAt,
            snapshotDir,
            savedCount,
          });
        } else {
          log('Ожидаем изменения версии (используйте --init, чтобы скачать и начальную версию).');
        }

        state = newState;
        saveState(state);
        return;
      }

      if (currentVersion !== state.version || (init && state.seededFrom && (!state.history || state.history.length === 0))) {
        const isInitialSeededDownload = currentVersion === state.version;
        const previousVersion = isInitialSeededDownload ? null : state.version;
        if (isInitialSeededDownload) {
          log(`Флаг --init: скачиваем начальный снапшот (${currentVersion})...`);
        } else {
          log(`Обнаружено изменение версии: ${previousVersion} -> ${currentVersion}. Начинаем скачивание снапшота...`);
        }

        const { snapshotDir, savedCount } = await downloadSnapshotForVersion(currentVersion, concurrency);
        const nowIso = new Date().toISOString();

        const history = Array.isArray(state.history) ? state.history : [];
        history.push({
          previousVersion,
          version: currentVersion,
          downloadedAt: nowIso,
          snapshotDir,
          savedCount,
        });

        state = {
          version: currentVersion,
          updatedAt: nowIso,
          lastSnapshotDir: snapshotDir,
          history,
        };
        saveState(state);
      } else {
        log(`Версия без изменений: ${currentVersion}`);
      }
    } catch (err) {
      logError('Ошибка при проверке/скачивании снапшота:', err);
    } finally {
      isChecking = false;
    }
  }

  await checkOnce();
  if (once) return;

  const intervalMs = Math.round(intervalMinutes * 60 * 1000);
  timer = setInterval(checkOnce, intervalMs);

  function shutdown(signal) {
    if (shouldStop) return;
    shouldStop = true;
    log(`Получен сигнал ${signal}, завершаем работу...`);
    if (timer) clearInterval(timer);
    if (!isChecking) {
      process.exit(0);
    }
    const waitExit = setInterval(() => {
      if (!isChecking) {
        clearInterval(waitExit);
        process.exit(0);
      }
    }, 200);
  }

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

module.exports = {
  extractLegionVersion,
  fetchCurrentVersion,
};

if (require.main === module) {
  main().catch((err) => {
    logError('Критическая ошибка:', err);
    process.exit(1);
  });
}
