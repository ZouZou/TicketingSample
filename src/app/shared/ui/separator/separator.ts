import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-separator',
  template: '',
  styleUrl: './separator.scss',
  host: {
    class: 'app-separator',
    '[attr.data-orientation]': 'orientation()',
    '[attr.aria-orientation]': 'orientation()',
    role: 'separator',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Separator {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
}
