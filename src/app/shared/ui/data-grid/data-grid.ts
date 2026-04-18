import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  input,
  model,
  output,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import { Checkbox } from '../checkbox/checkbox';
import { Icon } from '../icon/icon';
import { DataGridCellTemplate } from './data-grid-cell.directive';
import type { ColumnDef, SortDirection, SortState } from './types';

@Component({
  selector: 'app-data-grid',
  imports: [Checkbox, Icon, NgTemplateOutlet],
  templateUrl: './data-grid.html',
  styleUrl: './data-grid.scss',
  host: { class: 'data-grid' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGrid<T extends { id: string }> {
  readonly rows = input.required<readonly T[]>();
  readonly columns = input.required<readonly ColumnDef<T>[]>();
  readonly sort = model<SortState | null>(null);
  readonly selectedIds = model<ReadonlySet<string>>(new Set<string>());
  readonly selectable = input<boolean>(true);

  readonly rowClick = output<T>();

  protected readonly cellTemplates = contentChildren(DataGridCellTemplate, {
    descendants: true,
  });

  protected readonly sortedRows = computed<readonly T[]>(() => {
    const rows = this.rows();
    const s = this.sort();
    if (!s) return rows;
    const column = this.columns().find((c) => c.key === s.key);
    if (!column) return rows;
    const getter: (row: T) => unknown =
      column.valueGetter ?? ((row) => (row as Record<string, unknown>)[s.key]);
    const factor = s.direction === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => compare(getter(a), getter(b)) * factor);
  });

  protected readonly allSelected = computed(() => {
    const ids = this.selectedIds();
    const rows = this.sortedRows();
    return rows.length > 0 && rows.every((r) => ids.has(r.id));
  });

  protected readonly someSelected = computed(() => {
    const ids = this.selectedIds();
    return this.sortedRows().some((r) => ids.has(r.id));
  });

  protected onHeaderClick(column: ColumnDef<T>): void {
    if (!column.sortable) return;
    const current = this.sort();
    if (!current || current.key !== column.key) {
      this.sort.set({ key: column.key, direction: 'asc' });
      return;
    }
    const next: SortDirection | null =
      current.direction === 'asc' ? 'desc' : null;
    this.sort.set(next ? { key: column.key, direction: next } : null);
  }

  protected getCellTemplate(key: string) {
    return this.cellTemplates().find((t) => t.columnKey() === key)?.template ?? null;
  }

  protected getCellValue(row: T, column: ColumnDef<T>): unknown {
    if (column.valueGetter) return column.valueGetter(row);
    return (row as Record<string, unknown>)[column.key];
  }

  protected toggleRow(rowId: string, checked: boolean): void {
    this.selectedIds.update((ids) => {
      const next = new Set(ids);
      if (checked) next.add(rowId);
      else next.delete(rowId);
      return next;
    });
  }

  protected toggleAll(checked: boolean): void {
    this.selectedIds.update((ids) => {
      const next = new Set(ids);
      if (checked) {
        for (const row of this.sortedRows()) next.add(row.id);
      } else {
        for (const row of this.sortedRows()) next.delete(row.id);
      }
      return next;
    });
  }

  protected isRowSelected(rowId: string): boolean {
    return this.selectedIds().has(rowId);
  }

  protected sortDirectionFor(key: string): SortDirection | null {
    const s = this.sort();
    return s?.key === key ? s.direction : null;
  }

  protected onRowClick(row: T): void {
    this.rowClick.emit(row);
  }
}

function compare(a: unknown, b: unknown): number {
  if (a === b) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b));
}
