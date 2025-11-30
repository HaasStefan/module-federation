import { NxWelcome } from './nx-welcome';
import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    component: NxWelcome,
  },
  {
    path: 'remote',
    loadChildren: () =>
      import('remote/Routes').then((m) => m.remoteRoutes),
  }
];
