// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { platform } from 'node:os';
//import { contextBridge } from 'electron';

/**
 * Our implementation of {@link ElectronAPI}, the API we expose to the Ember
 * app. Note that because this preload script is bundled by vite, it can be
 * organized into multiple files/modules, and can import dependencies from
 * `node_modules`, and it will still meet Electron's requirement that the
 * preload script be a single file.
 *
 * Note that the Ember application makes a copy of this object and uses that
 * copy so that it is stubbable in tests (see `ember-app/app/electron-api.ts`),
 * because objects exposed over the context bridge are immutable.
 */
const electronAPI = {
  platform,
};

window.electronAPI = electronAPI;
//contextBridge.exposeInMainWorld('electronAPI', electronAPI);
