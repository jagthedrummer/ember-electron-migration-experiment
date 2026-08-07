import pageTitle from 'ember-page-title/helpers/page-title';
import WelcomePage from 'ember-welcome-page/components/welcome-page';
import Foo from '../components/foo';

//console.log('require = ', require)
console.log('window.require = ', window.require)
console.log('window.requireNode = ', window.requireNode)

try{

  const fs = window.require('fs');
  console.log('fs = ', fs)
  const files = fs.readdirSync('.');
  console.log('files = ', files);

  const electron = window.require('electron')
  console.log('electron = ', electron);
  //console.log('require = ', require)
  //
  const crypto = window.require('crypto')
  console.log('crypto = ', crypto);

  const path = window.require('path')
  console.log('path = ', path);

}catch(err){
  console.error('we were not able to require all the things', err);
}

<template>
  {{pageTitle "EmberElectronMigrationExperiment"}}

  {{outlet}}

  <Foo/>

  {{! The following component displays Ember's default welcome message. }}
  <WelcomePage />
  {{! Feel free to remove this! }}
</template>
