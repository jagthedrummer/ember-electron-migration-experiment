import EmberRouter from '@ember/routing/router';
import config from 'ember-electron-migration-experiment/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function () {});
