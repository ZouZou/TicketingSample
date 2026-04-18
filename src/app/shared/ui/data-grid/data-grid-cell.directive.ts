import { Directive, TemplateRef, inject, input } from '@angular/core';

/**
 * Marks an <ng-template> as the cell renderer for a specific column key.
 *
 * Usage:
 *   <ng-template [appDataGridCell]="'subject'" let-row>
 *     <strong>{{ row.subject }}</strong>
 *   </ng-template>
 */
@Directive({
  selector: 'ng-template[appDataGridCell]',
})
export class DataGridCellTemplate<T = unknown> {
  readonly columnKey = input.required<string>({ alias: 'appDataGridCell' });
  readonly template = inject(TemplateRef<{ $implicit: T }>);
}
