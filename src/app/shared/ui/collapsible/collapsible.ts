import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
} from '@angular/core';

@Component({
  selector: 'app-collapsible',
  template: `
    <button
      type="button"
      class="app-collapsible__trigger"
      [attr.aria-expanded]="open()"
      (click)="toggle()"
    >
      <ng-content select="[slot=trigger]" />
    </button>
    @if (open()) {
      <div class="app-collapsible__content" role="region">
        <ng-content />
      </div>
    }
  `,
  styleUrl: './collapsible.scss',
  host: {
    class: 'app-collapsible',
    '[attr.data-open]': 'open()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Collapsible {
  readonly open = model<boolean>(false);
  readonly disabled = input<boolean>(false);

  toggle(): void {
    if (this.disabled()) return;
    this.open.update((o) => !o);
  }
}
