import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { createRequire } from 'node:module';
import { brotliCompress, gzip } from 'node:zlib';
import { promisify } from 'node:util';

const dist = resolve('dist');
const require = createRequire(import.meta.url);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.pdf': 'application/pdf',
};
const qa = process.env.PORTFOLIO_QA === '1';
const isFile = path => stat(path).then(info => info.isFile()).catch(() => false);
const portFlag = process.argv.indexOf('--port');
const port = Number(portFlag === -1 ? 4173 : process.argv[portFlag + 1]);

createServer(async (request, response) => {
  try {
    const target = new URL(request.url, 'http://127.0.0.1');
    const pathname = decodeURIComponent(target.pathname);
    const path = resolve(dist, '.' + pathname);
    if (!(path.startsWith(dist + sep) || path === dist)) {
      response.writeHead(400).end();
      return;
    }
    let file = path;
    let status = 200;
    if (qa && pathname === '/__qa/axe.js') {
      file = require.resolve('axe-core/axe.min.js');
    } else if (qa && pathname === '/__qa/audit.js') {
      file = resolve('scripts/browser-audit.local.js');
    } else if (!await isFile(file)) {
      const index = resolve(file, 'index.html');
      if (await isFile(index)) file = index;
      else if (!extname(pathname)) {
        file = resolve(dist, pathname.startsWith('/en/') ? 'en/404/index.html' : '404.html');
        status = 404;
      } else {
        response.writeHead(404).end();
        return;
      }
    }
    const extension = extname(file);
    let body = await readFile(file);
    const headers = { 'Content-Type': types[extension] ?? 'application/octet-stream', 'X-Robots-Tag': 'noindex' };
    if (qa && target.searchParams.has('axe') && extension === '.html') {
      const axeScript = target.searchParams.get('mode') === 'metrics' ? '' : '<script defer src="/__qa/axe.js"></script>';
      body = Buffer.from(body.toString().replace('</body>', axeScript + '<script defer src="/__qa/audit.js"></script></body>'));
    }
    const accept = request.headers['accept-encoding'] ?? '';
    if (['.html','.js','.css','.xml','.svg','.txt'].includes(extension)) {
      headers.Vary = 'Accept-Encoding';
      if (/\bbr\b/.test(accept)) {
        body = await promisify(brotliCompress)(body);
        headers['Content-Encoding'] = 'br';
      } else if (/\bgzip\b/.test(accept)) {
        body = await promisify(gzip)(body);
        headers['Content-Encoding'] = 'gzip';
      }
    }
    headers['Content-Length'] = body.length;
    response.writeHead(status, headers).end(request.method === 'HEAD' ? undefined : body);
  } catch {
    response.writeHead(500).end('Preview error');
  }
}).listen(port, '127.0.0.1', () => console.log('Índice Vivo · http://localhost:' + port));
