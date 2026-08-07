import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-electron-migration-experiment/tests/helpers';
import { render } from '@ember/test-helpers';
import Baz from 'ember-electron-migration-experiment/components/baz';

module('Integration | Component | baz', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Updating values is achieved using autotracking, just like in app code. For example:
    // class State { @tracked myProperty = 0; }; const state = new State();
    // and update using state.myProperty = 1; await rerender();
    // Handle any actions with function myAction(val) { ... };

    await render(<template><Baz /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(<template>
      <Baz>
        template block text
      </Baz>
    </template>);

    assert.dom().hasText('template block text');
  });
});
