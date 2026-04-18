import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type BadgeVariant = 'default' | 'outline' | 'secondary' | 'destructive';

@Component({
  selector: 'app-badge',
  template: `<ng-content />`,
  styleUrl: './badge.scss',
  host: {
    '[attr.data-variant]': 'variant()',
    class: 'app-badge',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Badge {
  readonly variant = input<BadgeVariant>('default');
}
