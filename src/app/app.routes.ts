import { Routes } from '@angular/router';
import { RegisterPage } from './features/auth/register-page/register-page';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/shorten/shorten-page/shorten-page').then(({ ShortenPage }) => ShortenPage),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register-page/register-page').then(({ RegisterPage}) => RegisterPage),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login-page/login-page').then(({ LoginPage}) => LoginPage),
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
  },
  {
    path: 'not-found',
    loadComponent: () =>
      import('./features/not-found/not-found').then(({ NotFound }) => NotFound),
  }
];