import { Routes } from '@angular/router';
import { ShortenPage } from './features/shorten/shorten-page/shorten-page';
import { ShortenForm } from './features/shorten/shorten-form/shorten-form';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: ShortenForm
    }
];
