import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'players',
    loadComponent: () =>
      import('./features/players/players-list.component').then((m) => m.PlayersListComponent),
  },
  { path: '', pathMatch: 'full', redirectTo: 'players' },
];
