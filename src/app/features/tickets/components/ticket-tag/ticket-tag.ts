import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import type { TicketHealth } from '../../data/types';

@Component({
  selector: 'app-ticket-tag',
  template: `
    <span class="dot" aria-hidden="true"></span>
    <span>{{ label() }}</span>
  `,
  styleUrl: './ticket-tag.scss',
  host: {
    class: 'ticket-tag',
    '[attr.data-tone]': 'tone()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketTag {
  readonly tone = input.required<TicketHealth>();

  protected readonly label = computed(() => {
    const tone = this.tone();
    return tone === 'warning' ? 'Warning' : tone === 'breached' ? 'Breached' : 'On Track';
  });
}
