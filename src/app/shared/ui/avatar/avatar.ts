import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-avatar',
  template: `
    @if (src() && !errored()) {
      <img
        [src]="src()"
        [alt]="alt() ?? ''"
        (error)="errored.set(true)"
        (load)="errored.set(false)"
      />
    } @else {
      <span class="fallback" aria-hidden="true">{{ fallback() }}</span>
    }
  `,
  styleUrl: './avatar.scss',
  host: {
    '[style.--avatar-size]': 'size() + "px"',
    '[attr.data-shape]': 'shape()',
    class: 'app-avatar',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Avatar {
  readonly src = input<string | null>(null);
  readonly alt = input<string | null>(null);
  readonly fallback = input<string>('');
  readonly size = input<number>(32);
  readonly shape = input<'circle' | 'square'>('circle');

  protected readonly errored = signal(false);
}
