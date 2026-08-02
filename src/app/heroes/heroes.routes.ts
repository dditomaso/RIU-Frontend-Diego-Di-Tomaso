import { Routes } from '@angular/router';

export const HEROES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./heroes-list/heroes-list').then(m => m.HeroesList)
  }
];
