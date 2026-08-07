'use strict';

if (typeof module !== 'undefined') {
  module.exports = {
    // When we run under testem, we build into dist-tests (see the test script in
    // package.json), so set testem's cwd to dist-tests so its dev server will
    // serve files from there
    cwd: 'dist-tests',
    test_page: 'tests/index.html?hidepassed',
    disable_watching: true,
    launch_in_ci: ['Chrome'],
    launch_in_dev: ['Chrome'],
    browser_start_timeout: 120,
    middleware: [
      require("testem-code-coverage").middleware({
        reporters: ["text", "html", "json-summary"],
        distDir: "dist-tests",
        /* optional config here */
      }),
    ],
    browser_args: {
      Chrome: {
        ci: [
          // --no-sandbox is needed when running Chrome inside a container
          process.env.CI ? '--no-sandbox' : null,
          '--headless',
          '--disable-dev-shm-usage',
          '--disable-software-rasterizer',
          '--mute-audio',
          //'--remote-debugging-port=0',
          '--remote-debugging-port=9222',
          '--window-size=1440,900',
        ].filter(Boolean),
      },
    },
  };
}
