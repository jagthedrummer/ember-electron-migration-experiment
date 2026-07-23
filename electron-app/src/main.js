import { app, BrowserWindow } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import handleAppUrls, {
  registerAppSchemeAsPrivileged,
} from './handle-app-urls';
import { getWebappLoadOrigin, getWebappServeDirectory } from './webapp';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

// Register our custom `app://` scheme as privileged. Must be called before the
// app's ready event.
registerAppSchemeAsPrivileged();

const createWindow = () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1600,
    height: 1200,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      // Our preload script uses Node APIs (e.g. `node:os`), which requires
      // the renderer sandbox to be disabled
      sandbox: false,
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  // Open the DevTools.
  mainWindow.webContents.openDevTools();

  // Load the Ember app. All of the Ember app's routes live under `/webapp`
  // (see `routerRootURL` in the Ember app), so to load an Ember route other
  // than `/`, append its path, e.g. `${getWebappLoadOrigin()}/webapp/login`.
  mainWindow.loadURL(`${getWebappLoadOrigin()}/webapp`);

};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on('ready', () => {
  // Set up the `app://` protocol handler that serves the Ember app from the
  // filesystem (unless we're loading it from a dev server)
  handleAppUrls(getWebappServeDirectory());

  createWindow();
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
