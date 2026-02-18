import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./home/home').then(m => m.Home) },
  { path: 'sub1', loadComponent: () => import('./sub1/sub1').then(m => m.Sub1) },
  { path: 'sub2', loadComponent: () => import('./sub2/sub2').then(m => m.Sub2) },
  { path: 'sub2/:id', loadComponent: () => import('./sub2/sub2').then(m => m.Sub2) },

];
