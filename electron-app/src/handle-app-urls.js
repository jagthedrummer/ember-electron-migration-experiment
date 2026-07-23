import { net, protocol } from 'electron';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * Register our `app://` scheme as privileged. This makes URLs on the scheme
 * behave like regular web URLs ("standard"), treats them as secure origins,
 * and allows the renderer to use the fetch API with them.
 *
 * Must be called before the app's ready event.
 */
export function registerAppSchemeAsPrivileged() {
  protocol.registerSchemesAsPrivileged([
    {
      scheme: 'app',
      privileges: {
        standard: true,
        secure: true,
        supportFetchAPI: true,
      },
    },
  ]);
}

/**
 * Given an absolute path and the path to a root folder, make sure the absolute
 * path points inside the root folder.
 */
function isInside(absPath, rootPath) {
  const relPath = path.relative(rootPath, absPath);
  return (
    // It doesn't point to the root (not sure if this really matters, but it's
    // in the Electron sample code)
    relPath &&
    // It doesn't point to a parent directory
    !relPath.startsWith('..') &&
    // It doesn't resolve to an absolute path
    !path.isAbsolute(relPath)
  );
}

/**
 * Handle a request that points into the webapp bundle folder in the
 * filesystem. This function ensures that the path doesn't point outside the
 * folder, and then fetches the file from the filesystem.
 *
 * Since the web application running in the renderer is a single-page
 * application, we make all paths that start with `webapp` point "into" the
 * Ember web application (they are handled by the Ember router -- see
 * `routerRootURL` in the Ember app), and serve the `index.html` file for them.
 * All other paths are treated as asset paths and served from the filesystem.
 */
async function handleFilesystemRequest(rootPath, requestURL) {
  // Strip off the leading `/` and decode it in case it contains URL-encoded
  // characters like spaces
  const requestPath = decodeURI(requestURL.pathname.substring(1));

  // Webapp path handler
  if (requestPath === 'webapp' || requestPath.startsWith('webapp/')) {
    return await net.fetch(
      pathToFileURL(path.join(rootPath, 'index.html')).toString(),
    );
  }

  // Otherwise treat it as a filesystem path
  const absPath = path.resolve(rootPath, requestPath);
  if (isInside(absPath, rootPath)) {
    try {
      return await net.fetch(pathToFileURL(absPath).toString());
    } catch {
      // It could be other reasons that the file doesn't exist, but we don't
      // really care about the distinction right now
      return new Response('Not found', {
        status: 404,
        headers: { 'content-type': 'text/html' },
      });
    }
  } else {
    console.log('rootPath = ', rootPath);
    console.log('requestURL = ', requestURL);
    return new Response('bad path:' + requestPath, {
      status: 400,
      headers: { 'content-type': 'text/html' },
    });
  }
}

/**
 * Register a protocol handler for our `app` protocol. This is how the packaged
 * app (and, optionally, the development app) serves the Ember app to the
 * renderer: `app://renderer/<path>` URLs are served from the webapp bundle in
 * the filesystem, as a web server would.
 *
 * @param webappServeDirectory The filesystem path to the folder from which we
 * are serving the webapp, or null if we're serving it from a web server (only
 * happens in development mode).
 */
export default function handleAppUrls(webappServeDirectory) {
  protocol.handle('app', async (req) => {
    const url = new URL(req.url);

    if (url.host === 'renderer' && webappServeDirectory !== null) {
      return await handleFilesystemRequest(webappServeDirectory, url);
    }

    return new Response('Host not found', {
      status: 400,
      headers: { 'content-type': 'text/html' },
    });
  });
}
