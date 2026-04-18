import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';

import { Avatar } from '../../../../shared/ui/avatar/avatar';
import { Badge } from '../../../../shared/ui/badge/badge';
import {
  ColumnDef,
  DataGrid,
  DataGridCellTemplate,
} from '../../../../shared/ui/data-grid';
import { Icon, IconName } from '../../../../shared/ui/icon/icon';
import type { Ticket, TicketChannel } from '../../data/types';
import { initialsFromName } from '../../data/helpers';
import { TicketPriorityIndicator } from '../ticket-priority-indicator/ticket-priority-indicator';
import { TicketTag } from '../ticket-tag/ticket-tag';
import { TicketsStore } from '../../tickets.store';

const CHANNEL_ICON: Record<TicketChannel, IconName> = {
  email: 'mail',
  slack: 'slack',
  chat: 'message',
};

@Component({
  selector: 'app-ticket-table',
  imports: [
    Avatar,
    Badge,
    DataGrid,
    DataGridCellTemplate,
    Icon,
    TicketPriorityIndicator,
    TicketTag,
  ],
  templateUrl: './ticket-table.html',
  styleUrl: './ticket-table.scss',
  host: { class: 'ticket-table' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketTable {
  protected readonly store = inject(TicketsStore);
  protected readonly selectedIds = signal<ReadonlySet<string>>(new Set<string>());

  protected readonly columns: readonly ColumnDef<Ticket>[] = [
    { key: 'priority', header: '', width: '48px', align: 'center' },
    { key: 'ticketNumber', header: 'Number', sortable: true, width: '112px' },
    {
      key: 'subject',
      header: 'Subject',
      sortable: true,
      valueGetter: (r) => r.subject,
    },
    {
      key: 'queueStatus',
      header: 'Status',
      sortable: true,
      width: '128px',
      valueGetter: (r) => r.queueStatus,
    },
    {
      key: 'channel',
      header: 'Channel',
      sortable: true,
      width: '128px',
      valueGetter: (r) => r.channel,
    },
    {
      key: 'health',
      header: 'Health',
      sortable: true,
      width: '128px',
      valueGetter: (r) => r.health,
    },
    {
      key: 'assignee',
      header: 'Assignee',
      sortable: true,
      width: '180px',
      valueGetter: (r) => r.assignee?.name ?? '',
    },
  ];

  protected channelIconFor(channel: TicketChannel): IconName {
    return CHANNEL_ICON[channel];
  }

  protected initialsFor(name: string): string {
    return initialsFromName(name);
  }

  protected onRowClick(ticket: Ticket): void {
    // In phase 9 polish, open a side sheet with ticket details via SheetService.
    // For now, a no-op placeholder — selection is already handled by checkboxes.
    void ticket;
  }
}
