const { app, BrowserWindow, protocol } = require('electron');
const path = require('path');
const fs = require('fs');

// Register a custom protocol to handle absolute paths correctly
const PROTOCOL_NAME = 'app';

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    icon: path.join(__dirname, 'public/4noit-wbacu-001.ico'),
  });

  const isDev = !app.isPackaged;
  
  if (isDev) {
    win.loadURL('http://localhost:3000');
    win.webContents.openDevTools();
  } else {
    // Load using our custom protocol
    win.loadURL(`${PROTOCOL_NAME}://./index.html`);
  }
}

// Need to register protocol before app is ready in some Electron versions, 
// but in v25+ we use protocol.handle which should be in whenReady or before.
// Actually, registerSchemesAsPrivileged should be called before ready.
protocol.registerSchemesAsPrivileged([
  { scheme: PROTOCOL_NAME, privileges: { standard: true, secure: true, supportFetchAPI: true } }
]);

app.whenReady().then(() => {
  // Handle the custom protocol
  protocol.handle(PROTOCOL_NAME, (request) => {
    const url = request.url.slice(PROTOCOL_NAME.length + 3); // Remove 'app://'
    let filePath = path.join(__dirname, 'out', url);

    // Basic protection against directory traversal
    const resolvedPath = path.resolve(filePath);
    const outPath = path.resolve(path.join(__dirname, 'out'));
    if (!resolvedPath.startsWith(outPath)) {
      return new Response('Forbidden', { status: 403 });
    }

    // If it's a directory or missing .html, try to resolve it
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      if (fs.existsSync(filePath + '.html')) {
        filePath += '.html';
      } else if (fs.existsSync(path.join(filePath, 'index.html'))) {
        filePath = path.join(filePath, 'index.html');
      }
    }

    try {
      const data = fs.readFileSync(filePath);
      const extension = path.extname(filePath).toLowerCase();
      const mimeTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.svg': 'image/svg+xml',
        '.ico': 'image/x-icon',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
      };
      return new Response(data, {
        headers: { 'content-type': mimeTypes[extension] || 'application/octet-stream' }
      });
    } catch (e) {
      return new Response('Not Found', { status: 404 });
    }
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
