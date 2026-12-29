import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/landing-page/landing-page').then(({ LandingPage }) => LandingPage),
  },
  {
    path: 'shorten',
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
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/stats/stats-lookup/stats-lookup').then(({ StatsLookup }) => StatsLookup),
  },
  {
    path: 'stats/:shortCode',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/stats/stats-page/stats-page').then(({ StatsPage }) => StatsPage),
  },
  {
    path: 'my-urls',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/my-urls/my-urls').then(({ MyUrls}) => MyUrls),
  },
  {
    path: 'not-found',
    loadComponent: () =>
      import('./features/not-found/not-found').then(({ NotFound }) => NotFound),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found').then(({ NotFound }) => NotFound),
  },
];