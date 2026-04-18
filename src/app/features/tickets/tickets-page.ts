import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { TicketBoard } from './components/ticket-board/ticket-board';
import { TicketStats } from './components/ticket-stats/ticket-stats';
import { TicketsStore } from './tickets.store';

@Component({
  selector: 'app-tickets-page',
  imports: [TicketBoard, TicketStats],
  templateUrl: './tickets-page.html',
  styleUrl: './tickets-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketsPage {
  protected readonly store = inject(TicketsStore);
}
