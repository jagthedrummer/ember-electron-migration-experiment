import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-electron-migration-experiment/tests/helpers';
import { render, click, pauseTest } from '@ember/test-helpers';
import Foo from 'ember-electron-migration-experiment/components/foo';

module('Integration | Component | foo', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Updating values is achieved using autotracking, just like in app code. For example:
    // class State { @tracked myProperty = 0; }; const state = new State();
    // and update using state.myProperty = 1; await rerender();
    // Handle any actions with function myAction(val) { ... };

    await render(<template><Foo /></template>);

    assert.dom().includesText('The count = 0');
    await click('[data-test-inc]')
    assert.dom().includesText('The count = 1');
    //await pauseTest()
  });
});
