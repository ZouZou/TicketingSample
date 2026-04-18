import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageStub } from '../../shared/ui/page-stub/page-stub';

@Component({
  selector: 'app-customers-page',
  imports: [PageStub],
  template: `<app-page-stub
    title="Customer Profiles"
    description="Customer 360 with lifecycle context and support history."
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomersPage {}
