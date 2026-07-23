const { FusesPlugin } = require('@electron-forge/plugin-fuses');
const { FuseV1Options, FuseVersion } = require('@electron/fuses');

module.exports = {
  packagerConfig: {
    asar: true,
    // All of our main process dependencies are bundled into the vite build
    // output, so the only things we need to copy into the package are
    // `package.json` and the vite build output -- notably *not*
    // `node_modules`, which `@electron/packager` couldn't handle anyway
    // because it doesn't understand pnpm's `node_modules` layout.
    ignore: (path) => {
      if (path === '') {
        // For some reason we get passed the empty string to see if the entire
        // folder should be included...
        return false;
      }

      /**
       * The files we should copy into the package.
       */
      const rootFiles = ['package.json'];
      /**
       * The folders we should copy into the package.
       */
      const rootFolders = [
        // main process and preload script vite build output
        '.vite',
      ];

      // Filter down to only files in `rootFiles` and folders in `rootFolders`
      if (
        !rootFiles.some((f) => path === `/${f}`) &&
        !rootFolders.some((f) => path === `/${f}` || path.startsWith(`/${f}/`))
      ) {
        return true;
      }

      // Ignore map files
      if (path.endsWith('.map')) {
        return true;
      }

      // Ignore the test main process entrypoint
      if (path === '/.vite/build/test-ember.js') {
        return true;
      }

      return false;
    },
  },
  rebuildConfig: {},
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {},
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['darwin'],
    },
    {
      name: '@electron-forge/maker-deb',
      config: {},
    },
    {
      name: '@electron-forge/maker-rpm',
      config: {},
    },
  ],
  plugins: [
    {
      name: '@electron-forge/plugin-vite',
      config: {
        // `build` can specify multiple entry builds, which can be Main process, Preload scripts, Worker process, etc.
        // If you are familiar with Vite configuration, it will look really familiar.
        build: [
          {
            // `entry` is just an alias for `build.lib.entry` in the corresponding file of `config`.
            entry: 'src/main.js',
            config: 'vite.main.config.mjs',
            target: 'main',
          },
          {
            entry: 'src/preload.js',
            config: 'vite.preload.config.mjs',
            target: 'preload',
          },
          {
            // The main process code when running the Ember app's tests
            entry: 'src/test-ember.js',
            config: 'vite.main.config.mjs',
            target: 'main',
          },
        ],
        // We don't build the renderer here -- the Ember app is built by its own
        // (vite) tooling, and is either loaded from a dev server or served from
        // the filesystem via our custom protocol handler.
        renderer: [],
      },
    },
    // Fuses are used to enable/disable various Electron functionality
    // at package time, before code signing the application
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};
