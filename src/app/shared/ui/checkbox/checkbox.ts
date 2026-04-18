import {
  ChangeDetectionStrategy,
  Component,
  forwardRef,
  input,
  output,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { Icon } from '../icon/icon';

@Component({
  selector: 'app-checkbox',
  imports: [Icon],
  template: `
    <input
      type="checkbox"
      [id]="inputId()"
      [checked]="checked()"
      [disabled]="disabled()"
      (change)="onChange($event)"
      (blur)="onBlur()"
    />
    <span class="box" aria-hidden="true">
      @if (checked()) {
        <app-icon name="check" [size]="12" />
      }
    </span>
  `,
  styleUrl: './checkbox.scss',
  host: {
    class: 'app-checkbox',
    '[attr.data-checked]': 'checked()',
    '[attr.data-disabled]': 'disabled()',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Checkbox),
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Checkbox implements ControlValueAccessor {
  readonly inputId = input<string | null>(null);
  readonly disabled = input<boolean>(false);

  readonly checkedChange = output<boolean>();

  protected readonly checked = signal(false);

  private onChangeFn: (value: boolean) => void = () => {};
  private onTouchedFn: () => void = () => {};

  onChange(event: Event): void {
    const value = (event.target as HTMLInputElement).checked;
    this.checked.set(value);
    this.onChangeFn(value);
    this.checkedChange.emit(value);
  }

  onBlur(): void {
    this.onTouchedFn();
  }

  writeValue(value: boolean): void {
    this.checked.set(!!value);
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }

  setDisabledState(): void {
    // disabled input is reactive via input signal
  }
}
