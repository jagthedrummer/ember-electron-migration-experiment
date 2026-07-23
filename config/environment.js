'use strict';

module.exports = function (environment) {
  const ENV = {
    modulePrefix: 'ember-electron-migration-experiment',
    environment,
    rootURL: '/',
    // The `app://renderer` protocol handler in the Electron main process
    // handles two kinds of URLs, page-load URLs (i.e. URLs that correspond to
    // routes in `router.ts`), and asset URLs, e.g. images, fonts, etc. The
    // page-load URLs must return our `index.html`, so to make it easy for the
    // main process to distinguish, we make all of our routes start with
    // `/webapp` (see `app/router.ts`, which uses this as the router's
    // `rootURL`).
    routerRootURL: '/webapp/',
    locationType: 'history',
    EmberENV: {
      EXTEND_PROTOTYPES: false,
      FEATURES: {
        // Here you can enable experimental features on an ember canary build
        // e.g. EMBER_NATIVE_DECORATOR_SUPPORT: true
      },
    },

    APP: {
      // Here you can pass flags/options to your application instance
      // when it is created
    },
  };

  if (environment === 'development') {
    // ENV.APP.LOG_RESOLVER = true;
    // ENV.APP.LOG_ACTIVE_GENERATION = true;
    // ENV.APP.LOG_TRANSITIONS = true;
    // ENV.APP.LOG_TRANSITIONS_INTERNAL = true;
    // ENV.APP.LOG_VIEW_LOOKUPS = true;
  }

  if (environment === 'test') {
    // Testem prefers this...
    ENV.locationType = 'none';

    // keep test console output quieter
    ENV.APP.LOG_ACTIVE_GENERATION = false;
    ENV.APP.LOG_VIEW_LOOKUPS = false;

    ENV.APP.rootElement = '#ember-testing';
    ENV.APP.autoboot = false;
  }

  if (environment === 'production') {
    // here you can enable a production-specific feature
  }

  return ENV;
};
