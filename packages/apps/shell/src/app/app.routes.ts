import { NxWelcome } from './nx-welcome';
import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'remote',
  },
  {
    path: 'remote',
    loadChildren: () =>
      import('remote/Routes').then((m) => m.remoteRoutes),
  }
];
