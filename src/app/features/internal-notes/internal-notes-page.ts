import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageStub } from '../../shared/ui/page-stub/page-stub';

@Component({
  selector: 'app-internal-notes-page',
  imports: [PageStub],
  template: `<app-page-stub
    title="Internal Notes"
    description="Private collaboration and internal handoff context."
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InternalNotesPage {}
