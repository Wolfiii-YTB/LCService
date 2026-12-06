/* Petit serveur local sans dépendance — pour tester l'envoi du formulaire. */
const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 8000;
const root = __dirname;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, `http://localhost:${port}`).pathname);
  const file = path.resolve(root, '.' + (urlPath === '/' ? '/index.html' : urlPath));

  if (!file.startsWith(root)) {
    res.writeHead(403).end('Accès refusé');
    return;
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Page introuvable');
      return;
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(port, () => {
  console.log(`Site disponible sur http://localhost:${port}/index.html`);
  console.log('Appuyez sur Ctrl+C pour arrêter le serveur.');
});
