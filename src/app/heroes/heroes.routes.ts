import { Routes } from '@angular/router';

export const HEROES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./heroes-list/heroes-list').then(m => m.HeroesList)
  },
  {
    path: 'nuevo',
    loadComponent: () => import('./heroes-form/heroes-form').then(m => m.HeroesForm)
  },
  {
    path: 'editar/:id',
    loadComponent: () => import('./heroes-form/heroes-form').then(m => m.HeroesForm)
  }
];
