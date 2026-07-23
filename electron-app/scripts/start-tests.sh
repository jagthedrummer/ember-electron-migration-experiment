#!/usr/bin/env bash

#
# Starts the Electron app in testing mode, loading the Ember tests from the
# local dev server. The server should be running out of `ember-app` via `pnpm
# start` before this script is run.
#
# The dev server defaults to port 4200, but if that port is in use, it will
# choose a different port. In that case, this script can be run with a single
# argument specifying the port that the dev server is running on, e.g.
# `./start-tests.sh 4201`.
#

PORT=${1:-4200}
# TODO: For some reason this line isn't working:
# yarn electron-forge start --app-path .vite/build/test-ember.js -- "http://localhost:${PORT}/tests"
# But the line below does work. Theoretically test-ember.js should be setting the ELECTRON_WEBAPP_LOCATION
# env var, but that doesn't seem to be happening. Something isn't wired up quite right?
ELECTRON_WEBAPP_LOCATION="http://localhost:${PORT}/tests" yarn electron-forge start --app-path .vite/build/test-ember.js -- "http://localhost:${PORT}/tests"
