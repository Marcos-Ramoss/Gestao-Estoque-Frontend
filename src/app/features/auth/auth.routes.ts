import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then(m => m.LoginComponent),
    title: 'Login - Controle de Estoque'
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];
