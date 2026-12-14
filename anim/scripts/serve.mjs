// Minimal static server for the anim/ folder (viewer + dist + output).
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname, join, normalize} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const types = {'.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.css': 'text/css', '.mp4': 'video/mp4', '.woff2': 'font/woff2'};

export function serve(port = Number(process.env.PORT ?? 5180)) {
  const server = http.createServer(async (req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p === '/') return res.writeHead(302, {location: '/viewer/index.html'}).end();
    const file = normalize(join(root, p));
    if (!file.startsWith(root) || file.includes('node_modules')) return res.writeHead(403).end();
    try {
      const body = await readFile(file);
      res.writeHead(200, {'content-type': types[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store'});
      res.end(body);
    } catch {
      res.writeHead(404).end('not found');
    }
  });
  return new Promise((r, j) => {
    server.once('error', e =>
      j(e.code === 'EADDRINUSE' ? new Error(`port ${port} is in use; try PORT=${port + 2} npm run serve`) : e),
    );
    server.listen(port, '127.0.0.1', () => r(server));
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    await serve();
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
  console.log(`http://127.0.0.1:${process.env.PORT ?? 5180}/viewer/index.html`);
}
