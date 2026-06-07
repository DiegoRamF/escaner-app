import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    title: 'Scan Page',
    path: 'Scan-Page',
    loadComponent: () => import('./pages/scan-page/scan-page'),
  },
  {
    path: '**',
    redirectTo: 'Scan-Page',
  },
];
