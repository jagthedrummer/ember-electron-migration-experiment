# ember-electron-migration-experiment

A demo app showing a migration path from `ember-electron` to `electron-forge` and
`vite`.

[The sequential PRs on this project show the evolution.](https://github.com/jagthedrummer/ember-electron-migration-experiment/pulls?q=is%3Apr+is%3Aopen+sort%3Acreated-asc)

0. I generated a new Ember 6.8 app with the classic build by doing this:
    `npx ember-cli@6.8 new ember-electron-migration-experiment -b @ember-tooling/classic-build-app-blueprint@6.8`
1. [Installed and configured `ember-electron`.](https://github.com/jagthedrummer/ember-electron-migration-experiment/pull/1)
2. [Added some functionality to the ember app to use `require` to access node modules and configure `nodeIntegration` for electron.](https://github.com/jagthedrummer/ember-electron-migration-experiment/pull/2)
3. [Switched the electron app to build with vite.](https://github.com/jagthedrummer/ember-electron-migration-experiment/pull/3)
4. [Remove `ember-electron`](https://github.com/jagthedrummer/ember-electron-migration-experiment/pull/4)
5. [Use the `ember-vite-codemod` to start building the ember app with vite.](https://github.com/jagthedrummer/ember-electron-migration-experiment/pull/5)
6. [Add a hook to get packaging to work correctly.](https://github.com/jagthedrummer/ember-electron-migration-experiment/pull/6)
7. [Get testing working properly](https://github.com/jagthedrummer/ember-electron-migration-experiment/pull/7)

After completing step 3 the `require` functionality introduced in step 2 will be broken. After completing step 5 it works again. 🎉

## Prerequisites

You will need the following things properly installed on your computer.

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) (with npm)
- [Ember CLI](https://cli.emberjs.com/release/)
- [Google Chrome](https://google.com/chrome/)

## Installation

- `git clone <repository-url>` this repository
- `cd ember-electron-migration-experiment`
- `npm install`

## Running / Development

- `npm run start`
- Visit your app at [http://localhost:4200](http://localhost:4200).
- Visit your tests at [http://localhost:4200/tests](http://localhost:4200/tests).

### Code Generators

Make use of the many generators for code, try `ember help generate` for more details

### Running Tests

- `npm run test`
- `npm run test:ember -- --server`

### Linting

- `npm run lint`
- `npm run lint:fix`

### Building

- `npm exec ember build` (development)
- `npm run build` (production)

### Deploying

Specify what it takes to deploy your app.

## Further Reading / Useful Links

- [ember.js](https://emberjs.com/)
- [ember-cli](https://cli.emberjs.com/release/)
- Development Browser Extensions
  - [ember inspector for chrome](https://chrome.google.com/webstore/detail/ember-inspector/bmdblncegkenkacieihfhpjfppoconhi)
  - [ember inspector for firefox](https://addons.mozilla.org/en-US/firefox/addon/ember-inspector/)
