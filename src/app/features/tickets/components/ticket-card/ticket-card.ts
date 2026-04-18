import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { Avatar } from '../../../../shared/ui/avatar/avatar';
import { Icon, IconName } from '../../../../shared/ui/icon/icon';
import type { Ticket, TicketChannel } from '../../data/types';
import { initialsFromName } from '../../data/helpers';
import { TicketPriorityIndicator } from '../ticket-priority-indicator/ticket-priority-indicator';
import { TicketTag } from '../ticket-tag/ticket-tag';

const CHANNEL_ICON: Record<TicketChannel, IconName> = {
  email: 'mail',
  slack: 'slack',
  chat: 'message',
};

@Component({
  selector: 'app-ticket-card',
  imports: [Avatar, Icon, TicketPriorityIndicator, TicketTag],
  templateUrl: './ticket-card.html',
  styleUrl: './ticket-card.scss',
  host: {
    class: 'ticket-card',
    '[attr.data-dragging]': 'dragging()',
    '[attr.data-recently-moved]': 'recentlyMoved()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketCard {
  readonly ticket = input.required<Ticket>();
  readonly dragging = input<boolean>(false);
  readonly recentlyMoved = input<boolean>(false);

  protected readonly initials = computed(() =>
    this.ticket().assignee ? initialsFromName(this.ticket().assignee!.name) : '--',
  );

  protected readonly channelIcon = computed(
    () => CHANNEL_ICON[this.ticket().channel],
  );
}
