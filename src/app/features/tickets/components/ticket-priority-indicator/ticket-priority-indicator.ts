import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { Icon, IconName } from '../../../../shared/ui/icon/icon';
import type { TicketPriority } from '../../data/types';

interface PriorityVisual {
  readonly label: string;
  readonly icon: IconName;
  readonly tone: 'urgent' | 'high' | 'medium' | 'low' | 'todo';
}

const VISUAL: Record<TicketPriority, PriorityVisual> = {
  urgent: { label: 'Urgent', icon: 'arrow-up', tone: 'urgent' },
  high: { label: 'High', icon: 'arrow-up', tone: 'high' },
  medium: { label: 'Normal', icon: 'minus', tone: 'medium' },
  low: { label: 'Low', icon: 'arrow-down', tone: 'low' },
  todo: { label: 'Todo', icon: 'circle-dashed', tone: 'todo' },
};

@Component({
  selector: 'app-ticket-priority-indicator',
  imports: [Icon],
  template: `<app-icon [name]="visual().icon" [size]="14" />`,
  styleUrl: './ticket-priority-indicator.scss',
  host: {
    class: 'ticket-priority',
    '[attr.data-tone]': 'visual().tone',
    '[attr.title]': 'visual().label + " priority"',
    '[attr.aria-label]': 'visual().label + " priority"',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketPriorityIndicator {
  readonly priority = input.required<TicketPriority>();
  protected readonly visual = computed(() => VISUAL[this.priority()]);
}
