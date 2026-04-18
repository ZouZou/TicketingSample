import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-page-stub',
  templateUrl: './page-stub.html',
  styleUrl: './page-stub.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageStub {
  readonly title = input.required<string>();
  readonly description = input<string>('');
}
