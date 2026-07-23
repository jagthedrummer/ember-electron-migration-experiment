import { app } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * The origin that our webapp will be loaded from in the renderer windows when
 * running against an in-filesystem version of the Ember app. This is handled
 * via a custom protocol handler set up in `handle-app-urls.ts`.
 */
const filesystemWebappLoadOrigin = 'app://renderer';

/**
 * The filesystem path to the Ember app when running in a packaged app (see the
 * `packageAfterCopy` hook in `forge.config.ts`, which puts it there). Note
 * that because the main process code is bundled into `.vite/build`,
 * `__dirname` resolves to `.vite/build` (inside `app.asar` when packaged), so
 * `../../ember-dist` is the `ember-dist` folder next to `.vite`.
 */
const packagedWebappServeDirectory = path.join(
  __dirname,
  '../../ember-dist',
);

/**
 * Get the load origin and serve directory when running in development mode.
 */
function getDevModeWebappInfo() {
  const webappLocation = process.env.ELECTRON_WEBAPP_LOCATION;

  if (!webappLocation) {
    throw new Error('ELECTRON_WEBAPP_LOCATION must be set in development');
  }

  if (new URL(webappLocation).protocol === 'file:') {
    // The webapp location is a file URL, so set the load origin to the
    // filesystem origin (so it goes through the custom protocol handler) and
    // set the serve directory to the path pointed to by the file URL (so the
    // custom protocol handler can find the files to serve).
    return {
      loadOrigin: filesystemWebappLoadOrigin,
      serveDirectory: fileURLToPath(webappLocation),
    };
  } else {
    // It's not a file URL, so presumably an HTTP URL. Point the webapp load
    // origin to that URL, and set the serve directory to null since we'll be
    // loading it via a web server rather than from the filesystem.
    return {
      loadOrigin: webappLocation,
      serveDirectory: null,
    };
  }
}

/**
 * Get info about the webapp -- the origin that the renderer windows will load
 * it from, and the filesystem directory we're serving it from (if any). We
 * have two scenarios:
 *
 * 1. Loading the Ember app from the filesystem, in which case it's loaded via
 *    our custom `app://renderer` protocol that serves files from the
 *    filesystem.
 * 2. Loading the Ember app from a web server, in which case it's loaded
 *    directly via the URL of that web server.
 *
 * In production, we only allow (1) for security reasons, but in development we
 * allow both. We require that the `ELECTRON_WEBAPP_LOCATION` environment
 * variable is set in development, and it can either be set to a file URL
 * pointing to the Ember app's location in the filesystem, or to the URL of a
 * web server serving the Ember app.
 */
function getWebappInfo() {
  return app.isPackaged
    ? {
        loadOrigin: filesystemWebappLoadOrigin,
        serveDirectory: packagedWebappServeDirectory,
      }
    : getDevModeWebappInfo();
}

/**
 * The origin from which we have the renderer windows load the Ember app. This
 * will be `app://renderer` in production, but in development it can be either
 * `app://renderer` or a custom URL of a web server depending on the
 * `ELECTRON_WEBAPP_LOCATION` environment variable.
 */
export function getWebappLoadOrigin() {
  return getWebappInfo().loadOrigin;
}

/**
 * The filesystem directory we're serving the Ember app from, or null if we're
 * serving it from a web server. This will be the path to the Ember app bundle
 * embedded in the application in production, but in development it can be a
 * path to an Ember app bundle, or null if we're loading the Ember app from a
 * web server.
 */
export function getWebappServeDirectory() {
  return getWebappInfo().serveDirectory;
}
