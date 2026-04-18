import { Dialog, DialogRef } from '@angular/cdk/dialog';
import { ComponentType } from '@angular/cdk/portal';
import { Injectable, inject } from '@angular/core';

export type SheetSide = 'right' | 'left';

export interface SheetConfig<D = unknown> {
  data?: D;
  side?: SheetSide;
  width?: string;
  ariaLabel?: string;
}

/**
 * Opens a side-sheet using CDK Dialog with custom pane class.
 * Animation + positioning handled by CSS (.app-sheet__pane).
 */
@Injectable({ providedIn: 'root' })
export class SheetService {
  private readonly dialog = inject(Dialog);

  open<C>(component: ComponentType<C>, config: SheetConfig = {}): DialogRef<unknown, C> {
    const side: SheetSide = config.side ?? 'right';
    return this.dialog.open<unknown, unknown, C>(component, {
      data: config.data,
      panelClass: ['app-sheet__pane', `app-sheet__pane--${side}`],
      backdropClass: 'app-sheet__backdrop',
      hasBackdrop: true,
      ariaLabel: config.ariaLabel,
      width: config.width ?? '420px',
      maxWidth: '100vw',
    });
  }
}
