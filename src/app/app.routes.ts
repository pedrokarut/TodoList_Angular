import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => {
            return import('../app/home/home').then((m) => m.Home)
        },
    },
    {
        path: 'todo',
        loadComponent: () => {
            return import('./todo/todo').then((m) => m.Todo)
        },
    },
];
