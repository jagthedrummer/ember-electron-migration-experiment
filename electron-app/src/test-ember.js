import { app, BrowserWindow } from 'electron';
import path from 'node:path';
import handleAppUrls, {
  registerAppSchemeAsPrivileged,
} from './handle-app-urls';
import { getWebappServeDirectory } from './webapp';


app.commandLine.appendSwitch('remote-debugging-port', '9222');
app.commandLine.appendSwitch('remote-debugging-address', '127.0.0.1');

// In test mode, we have the webapp location passed as a command-line argument
// since that makes testem integration much easier, and unlike in dev mode, we
// don't need to handle any other command-line arguments.
const webappLocation = new URL(process.argv[2]);

// Parse out the origin. Note that this won't work for `app:` URLs, but we
// never expect to use `app:` URLs when testing -- we either load from a
// running dev server, or from the testem server, both of which are HTTP URLs.
process.env['ELECTRON_WEBAPP_LOCATION'] = webappLocation.origin;

// Register our custom `app://` scheme as privileged. Must be called before the
// app's ready event.
registerAppSchemeAsPrivileged();

app.on('ready', () => {
  handleAppUrls(getWebappServeDirectory());

  const window = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      // Our preload script uses Node APIs (e.g. `node:os`), which requires
      // the renderer sandbox to be disabled
      sandbox: false,
      // Background throttling exists mainly for performance reasons so
      // invisible tabs don't consume a bunch of unnecessary resources. But we
      // want our tests to run at full speed even when the window isn't
      // visible, so we disable it.
      backgroundThrottling: false,
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  void window.loadURL(webappLocation.toString());
});

app.on('window-all-closed', () => {
  app.quit();
});
