import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Sendas · Tarija',
    loadComponent: () => import('./foundation/foundation-page').then(({ FoundationPage }) => FoundationPage),
  },
  { path: '**', redirectTo: '' },
];
