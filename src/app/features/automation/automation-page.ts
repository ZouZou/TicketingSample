import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageStub } from '../../shared/ui/page-stub/page-stub';

@Component({
  selector: 'app-automation-page',
  imports: [PageStub],
  template: `<app-page-stub
    title="Automation Rules"
    description="Rule-based routing, tagging, and workflow automation."
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutomationPage {}
