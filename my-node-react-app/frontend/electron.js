const { app, BrowserWindow } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');
const { fork } = require('child_process');

let backendProcess;

/**
 * Starts the backend Node.js process.
 */
function startBackend() {
  const backendPath = path.join(__dirname, '../backend/src/index.js');
  console.log(`Starting backend from: ${backendPath}`);
  backendProcess = fork(backendPath);

  backendProcess.on('message', (msg) => {
    console.log('Message from backend:', msg);
  });

  backendProcess.on('error', (err) => {
    console.error('Failed to start backend process.', err);
  });

  backendProcess.on('exit', (code) => {
    console.log(`Backend process exited with code ${code}`);
  });
}

function createWindow() {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      // Note: These settings are less secure. For a production app,
      // it's recommended to use a preload script with contextIsolation enabled.
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  // Load the React app.
  // In development, it loads from the dev server.
  // In production, it loads the built HTML file.
  mainWindow.loadURL(
    isDev
      ? 'http://localhost:3000'
      : `file://${path.join(__dirname, 'build/index.html')}`
  );

  // Open the DevTools automatically in development.
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }
}

app.on('ready', () => {
  startBackend();
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('will-quit', () => {
  // Ensure the backend process is terminated when the app quits.
  if (backendProcess) {
    console.log('Killing backend process...');
    backendProcess.kill();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});