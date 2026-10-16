import { Routes } from '@angular/router';
import { AuthGuard } from './shared/guards';

export const routes: Routes = [
  {
    path: 'auth',
    loadComponent: () => import('./features/auth/auth.page').then( m => m.AuthPage)
  },
  {
    path: '',
    canActivate: [ AuthGuard ],
    children: [
      {
        path: 'home',
        loadComponent: () => import('./features/home/home.page').then( m => m.HomePage),
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      },
      {
        path: 'form-asset',
        loadComponent: () => import('./features/form-asset/form-asset.page').then( m => m.FormAssetPage)
      },
      {
        path: 'detail-asset/:id',
        loadComponent: () => import('./features/detail-asset/detail-asset.page').then( m => m.DetailAssetPage)
      },
    ]
  },
];
