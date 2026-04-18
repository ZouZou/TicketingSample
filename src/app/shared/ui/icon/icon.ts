import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'inbox'
  | 'ticket'
  | 'user'
  | 'users'
  | 'notebook'
  | 'book'
  | 'message'
  | 'automation'
  | 'lock'
  | 'command'
  | 'search'
  | 'bell'
  | 'chat'
  | 'sun'
  | 'moon'
  | 'chevron-down'
  | 'chevron-right'
  | 'chevron-up-down'
  | 'plus'
  | 'x'
  | 'check'
  | 'filter'
  | 'sort-asc'
  | 'sort-desc'
  | 'drag'
  | 'more'
  | 'eye-off'
  | 'arrow-right'
  | 'arrow-up'
  | 'arrow-down'
  | 'arrow-up-right'
  | 'arrow-down-right'
  | 'mail'
  | 'slack'
  | 'alert-circle'
  | 'clock'
  | 'minus'
  | 'circle-dashed'
  | 'brush';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
  styleUrl: './icon.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input<number>(16);
}
