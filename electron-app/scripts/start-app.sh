#!/usr/bin/env bash

#
# Starts the Electron app in development mode. By default it loads the Ember
# app from the local vite dev server, which should be running out of
# `ember-app` via `yarn start` before this script is run.
#
# The dev server defaults to port 4200, but this script accepts a single
# argument to load the Ember app from somewhere else:
#
#   ./scripts/start-app.sh 4201                # dev server on another port
#   ./scripts/start-app.sh http://localhost:4201    # same
#   ./scripts/start-app.sh dist                # ../ember-app/dist, served from
#                                              # the filesystem by the main
#                                              # process (run `yarn build` in
#                                              # ember-app first)
#   ./scripts/start-app.sh file:///some/path   # any other built Ember app,
#                                              # served from the filesystem
#

ARG=${1:-4200}

case "$ARG" in
  dist)
    LOCATION="file://$(cd "$(dirname "$0")/../../dist" && pwd)"
    ;;
  http*|file*)
    LOCATION="$ARG"
    ;;
  *)
    LOCATION="http://localhost:${ARG}"
    ;;
esac

ELECTRON_WEBAPP_LOCATION="$LOCATION" npx electron-forge start
