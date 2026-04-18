import { Injectable, computed, signal } from '@angular/core';

import { initialTickets, ticketBoardColumns } from './data/seed';
import {
  buildSidebarGroups,
  buildStats,
  filterByView,
} from './data/helpers';
import type {
  Ticket,
  TicketLayoutMode,
  TicketQueueStatus,
  TicketViewKey,
} from './data/types';

@Injectable({ providedIn: 'root' })
export class TicketsStore {
  private readonly _tickets = signal<readonly Ticket[]>(initialTickets);

  readonly tickets = this._tickets.asReadonly();
  readonly boardColumns = ticketBoardColumns;

  readonly view = signal<TicketViewKey>('all');
  readonly searchQuery = signal('');
  readonly layout = signal<TicketLayoutMode>('board');

  readonly sidebarGroups = computed(() => buildSidebarGroups(this._tickets()));
  readonly stats = computed(() => buildStats(this._tickets()));

  readonly filteredTickets = computed<readonly Ticket[]>(() => {
    const filtered = filterByView(this._tickets(), this.view());
    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return filtered;
    return filtered.filter(
      (t) =>
        t.subject.toLowerCase().includes(q) ||
        t.ticketNumber.toLowerCase().includes(q),
    );
  });

  readonly ticketsByStatus = computed<Record<TicketQueueStatus, Ticket[]>>(() => {
    const buckets: Record<TicketQueueStatus, Ticket[]> = {
      open: [],
      pending: [],
      resolved: [],
      closed: [],
    };
    for (const ticket of this.filteredTickets()) {
      buckets[ticket.queueStatus].push(ticket);
    }
    for (const status of Object.keys(buckets) as TicketQueueStatus[]) {
      buckets[status].sort((a, b) => a.boardOrder - b.boardOrder);
    }
    return buckets;
  });

  setView(view: TicketViewKey): void {
    this.view.set(view);
  }

  setSearch(query: string): void {
    this.searchQuery.set(query);
  }

  setLayout(layout: TicketLayoutMode): void {
    this.layout.set(layout);
  }

  moveTicket(ticketId: string, targetStatus: TicketQueueStatus, targetIndex: number): void {
    this._tickets.update((tickets) => {
      const ticket = tickets.find((t) => t.id === ticketId);
      if (!ticket) return tickets;
      const withoutTicket = tickets.filter((t) => t.id !== ticketId);
      const inTarget = withoutTicket
        .filter((t) => t.queueStatus === targetStatus)
        .sort((a, b) => a.boardOrder - b.boardOrder);

      const clamped = Math.max(0, Math.min(targetIndex, inTarget.length));
      const movedTicket: Ticket = {
        ...ticket,
        queueStatus: targetStatus,
        boardOrder: clamped,
      };

      inTarget.splice(clamped, 0, movedTicket);
      const renumberedTarget = inTarget.map((t, i) => ({ ...t, boardOrder: i }));

      const untouched = withoutTicket.filter((t) => t.queueStatus !== targetStatus);
      return [...untouched, ...renumberedTarget];
    });
  }

  updateTicket(ticketId: string, patch: Partial<Ticket>): void {
    this._tickets.update((tickets) =>
      tickets.map((t) => (t.id === ticketId ? { ...t, ...patch } : t)),
    );
  }
}
