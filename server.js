// Small local server for the slides. Uses only modules built into Node.js.
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer, get } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = '127.0.0.1'; // Only this computer can connect.
const PORT = 5180;
const ROOT = fileURLToPath(new URL('.', import.meta.url));

const PAGES = new Set(['index.html', 'presenter.html', 'styles.css', 'presenter.css', 'deck.js', 'presenter.js', 'notes.js']);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};
const LOGOS = [
  ['assets/college-logo.png', 'BGS College of Engineering and Technology logo'],
  ['assets/vtu-logo.png', 'Visvesvaraya Technological University logo'],
];

/** Is the real NyayaSetu website running? Used by the live demo slide. */
const siteIsRunning = () =>
  new Promise((resolve) => {
    const request = get('http://localhost:5173/api/health', { timeout: 1500 }, (reply) => {
      reply.resume();
      resolve(reply.statusCode === 200);
    });
    request.on('timeout', () => request.destroy());
    request.on('error', () => resolve(false));
  });

const server = createServer(async (request, response) => {
  const send = (status, type, body) => {
    response.writeHead(status, {
      'Content-Type': type,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'self'; img-src 'self' data:",
    });
    response.end(request.method === 'HEAD' ? undefined : body);
  };
  const missing = () => send(404, 'text/plain; charset=utf-8', 'Not found');
  if (request.method !== 'GET' && request.method !== 'HEAD') return send(405, 'text/plain; charset=utf-8', 'Not allowed');

  let path;
  try {
    path = decodeURIComponent(new URL(request.url, `http://${HOST}`).pathname).slice(1) || 'index.html';
  } catch {
    return missing();
  }
  if (path === 'deck-info') {
    const logos = LOGOS.filter(([file]) => existsSync(join(ROOT, file))).map(([src, alt]) => ({ src, alt }));
    return send(200, 'application/json', JSON.stringify({ logos, siteRunning: await siteIsRunning() }));
  }
  // Only the slide files and the assets folder can be opened.
  const file = normalize(path);
  const type = TYPES[extname(file)];
  if (!type || !(PAGES.has(file) || /^assets[\\/]/.test(file))) return missing();
  try {
    send(200, type, await readFile(join(ROOT, file)));
  } catch {
    missing();
  }
});

server.on('error', (error) => {
  console.error(error.code === 'EADDRINUSE' ? `Port ${PORT} is already in use. The slides may already be running at http://localhost:${PORT}` : error);
  process.exit(1);
});
server.listen(PORT, HOST, () => console.log(`Slides ready: http://localhost:${PORT}   (press Ctrl+C to stop)`));
