export type SortDirection = 'asc' | 'desc';

export interface SortState {
  readonly key: string;
  readonly direction: SortDirection;
}

export interface ColumnDef<T> {
  readonly key: string;
  readonly header: string;
  readonly sortable?: boolean;
  readonly editable?: boolean;
  readonly width?: string;
  readonly align?: 'start' | 'center' | 'end';
  readonly valueGetter?: (row: T) => unknown;
}
