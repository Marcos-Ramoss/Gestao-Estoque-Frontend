import { Routes } from '@angular/router';

export const appRoutes: Routes = [
    {
        path: '',
        redirectTo: '/auth/login',
        pathMatch: 'full'
    },
    {
        path: 'auth',
        loadChildren: () => import('./app/features/auth/auth.routes').then(m => m.authRoutes)
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./app/features/dashboard/dashboard.component').then(m => m.DashboardComponent),
        title: 'Dashboard - Controle de Estoque'
    },
    {
        path: '**',
        redirectTo: '/auth/login'
    }
];
