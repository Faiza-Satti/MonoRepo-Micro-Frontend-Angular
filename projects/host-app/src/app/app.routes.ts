import { loadRemoteModule } from '@angular-architects/module-federation';

export const routes = [
  {
    path: 'tracking',
    loadComponent: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4400/remoteEntry.js',
        exposedModule: './Component',
      }).then(m => m.AppComponent),
  },
];
