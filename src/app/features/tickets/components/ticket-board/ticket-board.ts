import { CdkDragDrop, CdkDropListGroup } from '@angular/cdk/drag-drop';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';

import type { Ticket, TicketQueueStatus } from '../../data/types';
import { TicketsStore } from '../../tickets.store';
import { TicketColumn } from '../ticket-column/ticket-column';

@Component({
  selector: 'app-ticket-board',
  imports: [CdkDropListGroup, TicketColumn],
  templateUrl: './ticket-board.html',
  styleUrl: './ticket-board.scss',
  host: { class: 'ticket-board' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketBoard {
  protected readonly store = inject(TicketsStore);
  protected readonly recentlyMovedId = signal<string | null>(null);

  private recentlyMovedTimer: ReturnType<typeof setTimeout> | null = null;

  onTicketDropped(
    event: CdkDragDrop<readonly Ticket[]>,
    targetColumn: TicketQueueStatus,
  ): void {
    const ticket = event.item.data as Ticket;
    this.store.moveTicket(ticket.id, targetColumn, event.currentIndex);
    this.recentlyMovedId.set(ticket.id);
    if (this.recentlyMovedTimer) clearTimeout(this.recentlyMovedTimer);
    this.recentlyMovedTimer = setTimeout(() => {
      this.recentlyMovedId.set(null);
      this.recentlyMovedTimer = null;
    }, 1200);
  }
}
