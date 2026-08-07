import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import { fn } from '@ember/helper';

function nonClassFunc() {
  let myVar = 'this thing';
  return myVar;
}

export default class FooComponent extends Component {
  @tracked count = 0;

  change = (amount) => {
    this.count = this.count + amount;
  };

  otherfunc = () => {
    this. count = 0;
  }

  <template>
    <p>The count = {{this.count}}</p>
    <button type="button" {{on "click" (fn this.change 1)}} data-test-inc>+1</button>
    <button type="button" {{on "click" (fn this.change -1)}} data-test-dec>-1</button>
  </template>
}
