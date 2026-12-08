// Windows desktop shell: serves www/ on http://127.0.0.1:5173 so Spotify's loopback redirect URI works.
const { app, BrowserWindow } = require('electron');
const http = require('http'), fs = require('fs'), path = require('path');
const TYPES = { '.html': 'text/html', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.js': 'text/javascript', '.css': 'text/css' };
const ROOT = path.join(__dirname, 'www');
let win = null;
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/__wake') { if (win && !win.isDestroyed()) { if (win.isMinimized()) win.restore(); win.show(); if (!win.isFullScreen()) win.setFullScreen(true); win.setAlwaysOnTop(true, 'screen-saver'); win.moveTop(); win.focus(); setTimeout(() => { if (win && !win.isDestroyed()) win.setAlwaysOnTop(false); }, 300); } res.writeHead(204); return res.end(); }
  if (p === '/__min') { if (win && !win.isDestroyed()) { if (win.isFullScreen()) win.setFullScreen(false); win.minimize(); } res.writeHead(204); return res.end(); }
  if (p === '/' || p === '') p = '/index.html';
  const f = path.join(ROOT, path.normalize(p));
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, d) => { res.writeHead(e ? 404 : 200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(d); });
}).listen(5173, '127.0.0.1');
app.whenReady().then(() => {
  win = new BrowserWindow({ width: 1280, height: 720, backgroundColor: '#000', frame: false, autoHideMenuBar: true, icon: path.join(__dirname, 'www/assets/icon.png') });
  win.loadURL('http://127.0.0.1:5173');
});
app.on('window-all-closed', () => app.quit());
