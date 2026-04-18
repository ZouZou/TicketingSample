import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-tooltip-container',
  template: `<span class="tooltip">{{ text() }}</span>`,
  styles: [
    `:host {
      display: block;
      pointer-events: none;
    }
    .tooltip {
      display: inline-block;
      padding: var(--space-1-5) var(--space-2-5);
      background: var(--foreground);
      color: var(--background);
      border-radius: var(--radius-sm);
      font-size: var(--text-xs);
      font-weight: var(--weight-medium);
      box-shadow: var(--shadow-sm);
      white-space: nowrap;
    }`,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TooltipContainer {
  readonly text = input.required<string>();
}
