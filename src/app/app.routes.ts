import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/shorten/shorten-page/shorten-page').then(({ ShortenPage }) => ShortenPage),
  },
  {
    path: 'stats',
    loadComponent: () =>
      import('./features/stats/stats-lookup/stats-lookup').then(({ StatsLookup }) => StatsLookup),
  },
  {
    path: 'stats/:shortCode',
    loadComponent: () =>
      import('./features/stats/stats-page/stats-page').then(({ StatsPage }) => StatsPage),
  }
];