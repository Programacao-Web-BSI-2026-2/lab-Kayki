import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

const PORT = 3000;
const PUBLIC_DIR = path.resolve(import.meta.dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer(async (req, res) => {
  try {
    const pathname = req.url.split('?')[0];

    const requestedPath = pathname === '/' ? '/index.html' : pathname;

    const filePath = path.resolve(PUBLIC_DIR, `.${requestedPath}`); 

    if(!filePath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403, {'Content-Type': 'text/plain; charset=utf-8'})
      return res.end('Acesso negado.')
    }

    if(req.method !== 'GET') { //1 extra que fiz.
      res.writeHead(405, {'Content-Type': 'text/plain; charset=utf-8'})
      return res.end('Método não permitido.')
    }

    const extension = path.extname(filePath)
    const contentType = MIME_TYPES[extension] || 'application/octet-stream'; 

    const content = await fs.readFile(filePath)
    res.writeHead(200, {'Content-Type': contentType})
    return res.end(content)

  } catch (err) {
    if (err.code === 'ENOENT') {
      try {
        const page404 = await fs.readFile(path.join(PUBLIC_DIR, '404.html'))
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(page404);
      } catch {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('Página não encontrada.');
      }
    }

    console.error('Erro no servidor:', err);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('500 - Erro interno no servidor.');
  }
});

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
