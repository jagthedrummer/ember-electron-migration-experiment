# ember-electron-migration-experiment

This README outlines the details of collaborating on this Ember application.
A short introduction of this app could easily go here.

```
cd eletrcon-app
npm install
cd ..
npm install
npm run test
```

You should see an electron window pop open but it will be blank.

In `coverage/errors.log` you should see something like this:


```
[2026-08-06T20:20:09.496Z] connectChromeDevTools: Error: connect ECONNREFUSED 127.0.0.1:9222
    at TCPConnectWrap.afterConnect [as oncomplete] (node:net:1706:16)
[2026-08-06T20:20:10.000Z] connectChromeDevTools: Error: connect ECONNREFUSED 127.0.0.1:9222
    at TCPConnectWrap.afterConnect [as oncomplete] (node:net:1706:16)
[2026-08-06T20:20:10.504Z] connectChromeDevTools: Error: connect ECONNREFUSED 127.0.0.1:9222
    at TCPConnectWrap.afterConnect [as oncomplete] (node:net:1706:16)
[2026-08-06T20:20:11.021Z] INFO connectChromeDevTools: browser-level connection established
[2026-08-06T20:20:11.023Z] INFO attachedToTarget: page target 8B8EBCA9F5F1584F65EBE1182FFB37F9, sessionId=4B4D9DDB13E769A6A5D0DBDCA5488AA5, waitingForDebugger=false
[2026-08-06T20:20:11.023Z] INFO connectChromeDevTools: setAutoAttach configured
[2026-08-06T20:20:11.029Z] INFO attachedToTarget: coverage started on session 4B4D9DDB13E769A6A5D0DBDCA5488AA5
[2026-08-06T20:20:11.072Z] INFO attachedToTarget: browser HTTP cache cleared via first-tab session
[2026-08-06T20:20:11.074Z] attachedToTarget handler: Error: Not supported
    at /Users/jgreen/projects/ember-electron-migration-experiment/node_modules/chrome-remote-interface/lib/chrome.js:82:35
    at Chrome._handleMessage (/Users/jgreen/projects/ember-electron-migration-experiment/node_modules/chrome-remote-interface/lib/chrome.js:260:17)
    at WebSocket.<anonymous> (/Users/jgreen/projects/ember-electron-migration-experiment/node_modules/chrome-remote-interface/lib/chrome.js:228:22)
    at WebSocket.emit (node:events:509:28)
    at Receiver.receiverOnMessage (/Users/jgreen/projects/ember-electron-migration-experiment/node_modules/chrome-remote-interface/node_modules/ws/lib/websocket.js:1088:20)
    at Receiver.emit (node:events:509:28)
    at Receiver.dataMessage (/Users/jgreen/projects/ember-electron-migration-experiment/node_modules/chrome-remote-interface/node_modules/ws/lib/receiver.js:558:14)
    at Receiver.getData (/Users/jgreen/projects/ember-electron-migration-experiment/node_modules/chrome-remote-interface/node_modules/ws/lib/receiver.js:475:17)
    at Receiver.startLoop (/Users/jgreen/projects/ember-electron-migration-experiment/node_modules/chrome-remote-interface/node_modules/ws/lib/receiver.js:172:22)
    at Receiver._write (/Users/jgreen/projects/ember-electron-migration-experiment/node_modules/chrome-remote-interface/node_modules/ws/lib/receiver.js:107:10)
[2026-08-06T20:20:13.472Z] INFO detachedFromTarget: session 4B4D9DDB13E769A6A5D0DBDCA5488AA5 detached — cdpClient → null
[2026-08-06T20:20:13.515Z] INFO browser: browser-level connection closed
```

If you comment out the lines in `testem.js` that activate the `testem-code-coverage` middleware then
running `npm run test` should pop open an electron window, run the tests, then exit.

```
npm run test

# snip

ok 2 Chrome 150.0 - [43 ms] - Integration | Component | baz: it renders
ok 3 Chrome 150.0 - [42 ms] - Integration | Component | foo: it renders
ok 4 Chrome 150.0 - [0 ms] - ember-qunit: Ember.onerror validation: Ember.onerror is functioning properly

1..4
# tests 4
# pass  4
# skip  0
# todo  0
# fail  0

# ok
```

When the middleware is enabled you can run tests via chorome that will wor and generate coverage:

```
npm run test:chrome
```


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
