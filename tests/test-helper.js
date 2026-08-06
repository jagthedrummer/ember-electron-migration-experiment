import Application from 'ember-electron-migration-experiment/app';
import config from 'ember-electron-migration-experiment/config/environment';
import * as QUnit from 'qunit';
import { setApplication } from '@ember/test-helpers';
import { setup } from 'qunit-dom';
import { start as qunitStart, setupEmberOnerrorValidation } from 'ember-qunit';
import { setupCoverage } from "testem-code-coverage/runtime";

export function start() {
  setApplication(Application.create(config.APP));

  setup(QUnit.assert);
  setupEmberOnerrorValidation();

  setupCoverage();
  qunitStart();
}
