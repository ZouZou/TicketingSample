import { Routes } from '@angular/router';

import { AppShell } from './layout/app-shell/app-shell';

export const routes: Routes = [
  {
    path: '',
    component: AppShell,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'tickets' },
      {
        path: 'tickets',
        loadComponent: () =>
          import('./features/tickets/tickets-page').then((m) => m.TicketsPage),
      },
      {
        path: 'inbox',
        loadComponent: () =>
          import('./features/inbox/inbox-page').then((m) => m.InboxPage),
      },
      {
        path: 'customers',
        loadComponent: () =>
          import('./features/customers/customers-page').then(
            (m) => m.CustomersPage,
          ),
      },
      {
        path: 'accounts',
        loadComponent: () =>
          import('./features/accounts/accounts-page').then(
            (m) => m.AccountsPage,
          ),
      },
      {
        path: 'internal-notes',
        loadComponent: () =>
          import('./features/internal-notes/internal-notes-page').then(
            (m) => m.InternalNotesPage,
          ),
      },
      {
        path: 'knowledge-base',
        loadComponent: () =>
          import('./features/knowledge-base/knowledge-base-page').then(
            (m) => m.KnowledgeBasePage,
          ),
      },
      {
        path: 'macros',
        loadComponent: () =>
          import('./features/macros/macros-page').then((m) => m.MacrosPage),
      },
      {
        path: 'automation',
        loadComponent: () =>
          import('./features/automation/automation-page').then(
            (m) => m.AutomationPage,
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/settings/settings-page').then(
            (m) => m.SettingsPage,
          ),
      },
      { path: '**', redirectTo: 'tickets' },
    ],
  },
];
