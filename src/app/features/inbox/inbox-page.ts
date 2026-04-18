import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageStub } from '../../shared/ui/page-stub/page-stub';

@Component({
  selector: 'app-inbox-page',
  imports: [PageStub],
  template: `<app-page-stub
    title="Inbox"
    description="Unified channels and thread triage for inbound conversations."
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxPage {}
