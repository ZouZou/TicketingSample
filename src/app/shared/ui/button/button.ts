import { Directive, computed, input } from '@angular/core';

export type ButtonVariant =
  | 'default'
  | 'primary'
  | 'outline'
  | 'ghost'
  | 'secondary'
  | 'destructive';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm';

@Directive({
  selector: 'button[appButton], a[appButton]',
  host: {
    '[class]': 'classes()',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
  },
})
export class ButtonDirective {
  readonly variant = input<ButtonVariant>('default');
  readonly size = input<ButtonSize>('md');

  protected readonly classes = computed(
    () => `app-btn app-btn--${this.variant()} app-btn--${this.size()}`,
  );
}
