import {
  CdkDrag,
  CdkDragPlaceholder,
  CdkDragDrop,
  CdkDropList,
} from '@angular/cdk/drag-drop';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';

import { Icon, IconName } from '../../../../shared/ui/icon/icon';
import type { Ticket, TicketQueueStatus } from '../../data/types';
import { TicketCard } from '../ticket-card/ticket-card';

const COLUMN_ICON: Record<TicketQueueStatus, IconName> = {
  open: 'alert-circle',
  pending: 'clock',
  resolved: 'check',
  closed: 'lock',
};

@Component({
  selector: 'app-ticket-column',
  imports: [CdkDrag, CdkDragPlaceholder, CdkDropList, Icon, TicketCard],
  templateUrl: './ticket-column.html',
  styleUrl: './ticket-column.scss',
  host: {
    class: 'ticket-column',
    '[attr.data-column]': 'columnKey()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketColumn {
  readonly columnKey = input.required<TicketQueueStatus>();
  readonly title = input.required<string>();
  readonly tickets = input.required<readonly Ticket[]>();
  readonly recentlyMovedTicketId = input<string | null>(null);

  readonly ticketDropped = output<CdkDragDrop<readonly Ticket[]>>();

  protected readonly icon = computed(() => COLUMN_ICON[this.columnKey()]);

  onDrop(event: CdkDragDrop<readonly Ticket[]>): void {
    this.ticketDropped.emit(event);
  }
}
