import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageStub } from '../../shared/ui/page-stub/page-stub';

@Component({
  selector: 'app-macros-page',
  imports: [PageStub],
  template: `<app-page-stub
    title="Macros"
    description="Reusable responses for consistent agent operations."
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MacrosPage {}
