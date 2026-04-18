import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageStub } from '../../shared/ui/page-stub/page-stub';

@Component({
  selector: 'app-settings-page',
  imports: [PageStub],
  template: `<app-page-stub
    title="Settings"
    description="Workspace policies, SLA, and platform configuration."
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsPage {}
