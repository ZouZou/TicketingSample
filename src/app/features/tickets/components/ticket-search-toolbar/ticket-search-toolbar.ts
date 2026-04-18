import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ButtonDirective } from '../../../../shared/ui/button/button';
import { Icon } from '../../../../shared/ui/icon/icon';
import { InputDirective } from '../../../../shared/ui/input/input';
import type { TicketLayoutMode } from '../../data/types';
import { TicketsStore } from '../../tickets.store';

@Component({
  selector: 'app-ticket-search-toolbar',
  imports: [ButtonDirective, Icon, InputDirective],
  templateUrl: './ticket-search-toolbar.html',
  styleUrl: './ticket-search-toolbar.scss',
  host: { class: 'ticket-toolbar' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketSearchToolbar {
  protected readonly store = inject(TicketsStore);

  protected onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.store.setSearch(value);
  }

  protected setLayout(layout: TicketLayoutMode): void {
    this.store.setLayout(layout);
  }
}
