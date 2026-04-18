import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageStub } from '../../shared/ui/page-stub/page-stub';

@Component({
  selector: 'app-accounts-page',
  imports: [PageStub],
  template: `<app-page-stub
    title="Accounts"
    description="B2B account-level health and ownership visibility."
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountsPage {}
