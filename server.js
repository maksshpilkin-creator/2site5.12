const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const base = __dirname;
const files = { '/styles.css': ['styles.css', 'text/css; charset=utf-8'], '/app.js': ['app.js', 'text/javascript; charset=utf-8'], '/': ['index.html', 'text/html; charset=utf-8'] };
for (const name of ['home.js', 'home-data.js', 'home.css']) {
  files['/' + name] = [name, name.endsWith('.css') ? 'text/css; charset=utf-8' : 'text/javascript; charset=utf-8'];
}
for (const name of ['rider', 'product-enduro', 'product-pitbike', 'product-atv', 'showroom']) {
  files['/media/' + name + '.jpg'] = ['media/' + name + '.jpg', 'image/jpeg'];
}
http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  const file = files[pathname] || (!path.extname(pathname) ? files['/'] : null);
  if (!file) { res.writeHead(404); res.end('Not found'); return; }
  fs.readFile(path.join(base, file[0]), (err, body) => {
    if (err) { res.writeHead(500); res.end('Server error'); return; }
    res.writeHead(200, { 'Content-Type': file[1], 'X-Content-Type-Options': 'nosniff' }); res.end(body);
  });
}).listen(process.env.PORT || 3000, '127.0.0.1', () => console.log(`http://127.0.0.1:${process.env.PORT || 3000}`));
