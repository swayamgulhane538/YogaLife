const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const distCandidate = path.join(__dirname, 'dist');
const DIST_DIR = fs.existsSync(path.join(distCandidate, 'index.html'))
  ? distCandidate
  : __dirname;

const PORTS = [8082, 8083, 8084, 5000, 3000, 0];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json'
};

const server = http.createServer((req, res) => {
  let reqPath = '/';
  try {
    reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
  } catch {
    reqPath = '/';
  }
  if (reqPath === '/' || !path.extname(reqPath)) {
    reqPath = '/index.html';
  }

  let filePath = path.normalize(path.join(DIST_DIR, reqPath));
  if (!filePath.startsWith(DIST_DIR)) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  fs.stat(filePath, (statErr, stats) => {
    const targetPath = (!statErr && stats.isFile())
      ? filePath
      : path.join(DIST_DIR, 'index.html');

    fs.readFile(targetPath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found: ' + targetPath);
        return;
      }
      const ext = path.extname(targetPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      res.end(data);
    });
  });
});

let portIndex = 0;

function tryListen() {
  const port = PORTS[portIndex];
  server.listen(port, '0.0.0.0');
}

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE' && portIndex < PORTS.length - 1) {
    portIndex++;
    tryListen();
  } else {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
});

server.on('listening', () => {
  const address = server.address();
  const actualPort = typeof address === 'object' && address ? address.port : PORTS[portIndex];
  const url = `http://localhost:${actualPort}`;
  console.log('\n========================================');
  console.log(' YogaLife App running locally at:');
  console.log(` ${url}`);
  console.log(' Serving from: ' + DIST_DIR);
  console.log(' Press Ctrl+C to stop.');
  console.log('========================================\n');

  if (!process.argv.includes('--no-open')) {
    const cmd = process.platform === 'win32'
      ? `start "" "${url}"`
      : process.platform === 'darwin'
        ? `open "${url}"`
        : `xdg-open "${url}"`;
    exec(cmd, () => {});
  }
});

tryListen();
