import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: '',
    redirectTo: 'heroes',
    pathMatch: 'full'
  },
  {
    path: 'heroes',
    loadChildren: () => import('./heroes/heroes.routes').then(m => m.HEROES_ROUTES)
  },
  {
    path: '**',
    redirectTo: 'heroes'
  }
];
