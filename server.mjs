// Statische server voor dist/ (Railway: npm run start). Zelfde als `serve dist`, plus één ding:
// `/` stuurt door naar de taal van de bezoeker. Eerst een eerder gekozen taal (cookie `lang`, gezet door de
// taalwissel in src/glass/lang.ts), anders de eerste van nl/en in Accept-Language, anders Engels.
import { createServer } from 'node:http';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import handler from 'serve-handler';
import compression from 'compression';

const LANGS = ['nl', 'en'];
const FALLBACK = 'en';
const PUBLIC = fileURLToPath(new URL('./dist', import.meta.url));
const compress = promisify(compression());

function pick(req) {
  const cookie = /(?:^|;\s*)lang=(nl|en)\b/.exec(req.headers.cookie ?? '');
  if (cookie) return cookie[1];
  const prefs = (req.headers['accept-language'] ?? '')
    .split(',')
    .map((part, i) => {
      const [tag, ...params] = part.trim().toLowerCase().split(';');
      const q = params.map((p) => /^\s*q=([\d.]+)/.exec(p)).find(Boolean);
      return { lang: tag.split('-')[0], q: q ? Number(q[1]) : 1, i };
    })
    .filter((p) => p.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  return prefs.find((p) => LANGS.includes(p.lang))?.lang ?? FALLBACK;
}

createServer(async (req, res) => {
  try {
    const path = (req.url ?? '/').split('?')[0];
    if (path === '/' || path === '/index.html') {
      const query = (req.url ?? '').slice(path.length);
      res.writeHead(302, { Location: `/${pick(req)}/${query}`, Vary: 'Accept-Language, Cookie', 'Cache-Control': 'private, no-cache' });
      res.end();
      return;
    }
    await compress(req, res);
    await handler(req, res, { public: PUBLIC, etag: true });
  } catch (err) {
    console.error(err);
    if (!res.headersSent) res.writeHead(500);
    res.end();
  }
}).listen(Number(process.env.PORT) || 8080, '0.0.0.0', () => console.log(`dist op poort ${Number(process.env.PORT) || 8080}`));
