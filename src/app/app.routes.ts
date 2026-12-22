import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/shorten/shorten-page/shorten-page').then(({ ShortenPage }) => ShortenPage),
  },
];
