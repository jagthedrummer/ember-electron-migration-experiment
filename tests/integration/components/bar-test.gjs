import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-electron-migration-experiment/tests/helpers';
import { render } from '@ember/test-helpers';
import Bar from 'ember-electron-migration-experiment/components/bar';

module('Integration | Component | bar', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Updating values is achieved using autotracking, just like in app code. For example:
    // class State { @tracked myProperty = 0; }; const state = new State();
    // and update using state.myProperty = 1; await rerender();
    // Handle any actions with function myAction(val) { ... };

    await render(<template><Bar /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(<template>
      <Bar>
        template block text
      </Bar>
    </template>);

    assert.dom().hasText('template block text');
  });
});
