import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'api-data',
    loadComponent: () =>
      import('./pages/api-data/api-data').then(m => m.ApiDataComponent)
  },
  {
    path: 'feedback',
    loadComponent: () =>
      import('./pages/feedback/feedback').then(m => m.FeedbackComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
