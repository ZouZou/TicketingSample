import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'tickets',
  },
  {
    path: 'tickets',
    loadComponent: () =>
      import('./features/tickets/tickets-page').then((m) => m.TicketsPage),
  },
  {
    path: '**',
    redirectTo: 'tickets',
  },
];
