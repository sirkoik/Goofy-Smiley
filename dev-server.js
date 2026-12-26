// Local preview server. No dependencies.
//   node dev-server.js          -> http://localhost:3000
//   node dev-server.js 8080     -> http://localhost:8080
// Only this computer can reach it. Files are never cached, so a refresh
// always shows the latest edit.

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = Number(process.argv[2] || process.env.PORT || 3000);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  const fail = (code, message) => {
    res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(message);
  };

  let urlPath;
  try {
    urlPath = decodeURIComponent(req.url.split('?')[0]);
  } catch {
    return fail(400, 'Bad request');
  }
  if (urlPath.endsWith('/')) urlPath += 'index.html';

  // Stay inside this folder, and skip hidden files such as .git.
  const file = path.join(ROOT, urlPath);
  const relative = path.relative(ROOT, file);
  const hidden = relative.split(path.sep).some((part) => part.startsWith('.'));
  if (hidden || path.isAbsolute(relative)) return fail(404, 'Not found');

  fs.readFile(file, (err, data) => {
    if (err) return fail(404, 'Not found');
    res.writeHead(200, {
      'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(data);
  });
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Try: node dev-server.js ${PORT + 1}`);
  } else {
    console.error(err.message);
  }
  process.exit(1);
});

server.listen(PORT, 'localhost', () => {
  console.log(`Goofy Smiley is running at http://localhost:${PORT}  (Ctrl+C to stop)`);
});
