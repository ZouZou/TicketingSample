import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { TicketBoard } from './components/ticket-board/ticket-board';
import { TicketSearchToolbar } from './components/ticket-search-toolbar/ticket-search-toolbar';
import { TicketStats } from './components/ticket-stats/ticket-stats';
import { TicketTable } from './components/ticket-table/ticket-table';
import { TicketViewFilters } from './components/ticket-view-filters/ticket-view-filters';
import { TicketsStore } from './tickets.store';

@Component({
  selector: 'app-tickets-page',
  imports: [
    TicketBoard,
    TicketSearchToolbar,
    TicketStats,
    TicketTable,
    TicketViewFilters,
  ],
  templateUrl: './tickets-page.html',
  styleUrl: './tickets-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketsPage {
  protected readonly store = inject(TicketsStore);
}
