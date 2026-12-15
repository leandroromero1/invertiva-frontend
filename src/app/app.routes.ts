import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Home, title: 'Invertiva | Ranking' },
  { path: 'login', component: Login, title: 'Invertiva | Ingresar' },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    title: 'Invertiva | Mis carteras',
  },
  { path: '**', redirectTo: '' },
];