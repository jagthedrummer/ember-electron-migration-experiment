import EmberRouter from '@ember/routing/router';
import config from 'ember-electron-migration-experiment/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  // Note that this is `routerRootURL`, not `rootURL` -- assets are resolved
  // relative to `rootURL` (`/`), while all of our routes live under
  // `/webapp/`, which lets the Electron main process' protocol handler
  // distinguish page-load URLs from asset URLs.
  rootURL = config.routerRootURL;
}

Router.map(function () {});
