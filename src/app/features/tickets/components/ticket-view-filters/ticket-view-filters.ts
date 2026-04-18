import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import type { TicketViewKey } from '../../data/types';
import { TicketsStore } from '../../tickets.store';

interface ViewChip {
  readonly key: TicketViewKey;
  readonly label: string;
}

const VIEW_CHIPS: readonly ViewChip[] = [
  { key: 'all', label: 'All' },
  { key: 'mine', label: 'Mine' },
  { key: 'unassigned', label: 'Unassigned' },
  { key: 'past-due', label: 'Past Due' },
  { key: 'escalated', label: 'Escalated' },
];

@Component({
  selector: 'app-ticket-view-filters',
  templateUrl: './ticket-view-filters.html',
  styleUrl: './ticket-view-filters.scss',
  host: { class: 'ticket-view-filters' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketViewFilters {
  protected readonly store = inject(TicketsStore);
  protected readonly chips = VIEW_CHIPS;

  protected countFor(key: TicketViewKey): number {
    const views = this.store.sidebarGroups().find((g) => g.key === 'views');
    return views?.items.find((i) => i.key === key)?.count ?? 0;
  }

  protected setView(key: TicketViewKey): void {
    this.store.setView(key);
  }
}
