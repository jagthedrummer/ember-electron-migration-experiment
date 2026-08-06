'use strict';

module.exports = {
  // When we run under testem, we build into dist-tests (see the test script in
  // package.json), so set testem's cwd to dist-tests so its dev server will
  // serve files from there
  cwd: 'dist-tests',
  test_page: 'tests/index.html?hidepassed',
  disable_watching: true,
  launch_in_ci: ['Electron'],
  launch_in_dev: ['Electron'],
  browser_start_timeout: 120,
  middleware: [
    require("testem-code-coverage").middleware({
      reporters: ["text", "html", "json-summary"],
      distDir: "dist-tests",
      /* optional config here */
    }),
  ],
  // Configure a custom Electron launcher to launch our Electron app
  launchers: {
    Electron: {
      // Run from the `electron-app` directory
      cwd: './electron-app',
      // Ideally we would just spawn `electron-forge` directly, but it doesn't
      // do proper signal handling, so when testem kills it when the tests
      // complete, it doesn't kill the Electron app, which causes problems for
      // CI. So instead we launch this file as a script (see below) in place of
      // `electron-forge` so it can set up the proper signal handling to
      // terminate `electron-forge` *and* the Electron app when testem signals
      // that the tests are done.
      //
      // All the arguments after `__filename` are forwarded to `electron-forge`.
      exe: process.execPath,
      args: [
        __filename,
        'start',
        // `electron-forge` will build the test main process code, but since
        // `package.json`'s `main` entry points to the actual main process
        // entrypoint, we need to specify the app path so it runs the test main
        // process entrypoint.
        '--app-path',
        '.vite/build/test-ember.js',
        // This tells `electron-forge` to pass the remaining arguments through
        // to the Electron app. Testem will pass the URL at the end of all the
        // arguments, so this will cause it to be passed to the Electron app so
        // our test entrypoint (`test-ember.ts`) can use it to load the test
        // webapp via the testem server.
        '--',
        '--remote-debugging-port=9222',
      ],
      protocol: 'browser',
    },
  },
  
};

// As mentioned above, `electron-forge` doesn't do proper signal handling, so we
// tell testem to launch this file as the Electron launcher so we can set up the
// proper signal handling.
if (require.main === module) {
  const { spawn } = require('child_process');

  const child = spawn(
    // As configured above, our current working directory will be the
    // `electron-app` folder
    'node_modules/.bin/electron-forge',
    // Forward all the command-line arguments configured above
    process.argv.slice(2),
    {
      // Make `electron-forge` the leader of a new process group so we can kill
      // the entire group at once below
      detached: true,
      stdio: 'inherit',
    },
  );

  // When testem sends us a SIGTERM, kill the entire process group to ensure
  // both `electron-forge` and the Electron app are terminated

  // Capture termination signals to trigger a clean exit to ensure that when
  // testem terminates us, or when we receive a SIGINT e.g. from a ctrl-c, we
  // also clean up the Electron process.
  /* eslint-disable n/no-process-exit */
  process.on('SIGINT', () => process.exit());
  process.on('SIGTERM', () => process.exit());
  /* eslint-enable n/no-process-exit */

  process.on('exit', () => {
    console.log('got exit')
    process.kill(-child.pid, 'SIGTERM');
  });
}
