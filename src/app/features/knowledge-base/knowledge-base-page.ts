import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageStub } from '../../shared/ui/page-stub/page-stub';

@Component({
  selector: 'app-knowledge-base-page',
  imports: [PageStub],
  template: `<app-page-stub
    title="Knowledge Base"
    description="Article operations and deflection effectiveness tracking."
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KnowledgeBasePage {}
