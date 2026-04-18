import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  template: '',
  styleUrl: './skeleton.scss',
  host: {
    class: 'app-skeleton',
    '[style.--skeleton-width]': 'width()',
    '[style.--skeleton-height]': 'height()',
    '[style.--skeleton-radius]': 'radius()',
    role: 'status',
    'aria-busy': 'true',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skeleton {
  readonly width = input<string>('100%');
  readonly height = input<string>('1rem');
  readonly radius = input<string>('var(--radius-sm)');
}
