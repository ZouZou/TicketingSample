import {
  ConnectedPosition,
  Overlay,
  OverlayPositionBuilder,
  OverlayRef,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import {
  Directive,
  ElementRef,
  HostListener,
  OnDestroy,
  inject,
  input,
} from '@angular/core';

import { TooltipContainer } from './tooltip-container';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

const POSITIONS: Record<TooltipPlacement, ConnectedPosition> = {
  top: {
    originX: 'center',
    originY: 'top',
    overlayX: 'center',
    overlayY: 'bottom',
    offsetY: -6,
  },
  bottom: {
    originX: 'center',
    originY: 'bottom',
    overlayX: 'center',
    overlayY: 'top',
    offsetY: 6,
  },
  left: {
    originX: 'start',
    originY: 'center',
    overlayX: 'end',
    overlayY: 'center',
    offsetX: -6,
  },
  right: {
    originX: 'end',
    originY: 'center',
    overlayX: 'start',
    overlayY: 'center',
    offsetX: 6,
  },
};

@Directive({
  selector: '[appTooltip]',
})
export class TooltipDirective implements OnDestroy {
  readonly text = input.required<string>({ alias: 'appTooltip' });
  readonly placement = input<TooltipPlacement>('top');
  readonly delay = input<number>(200);

  private readonly overlay = inject(Overlay);
  private readonly positionBuilder = inject(OverlayPositionBuilder);
  private readonly host = inject(ElementRef<HTMLElement>);

  private overlayRef: OverlayRef | null = null;
  private showTimer: ReturnType<typeof setTimeout> | null = null;

  @HostListener('mouseenter')
  @HostListener('focus')
  onEnter(): void {
    this.clearTimer();
    this.showTimer = setTimeout(() => this.show(), this.delay());
  }

  @HostListener('mouseleave')
  @HostListener('blur')
  onLeave(): void {
    this.clearTimer();
    this.hide();
  }

  private show(): void {
    if (!this.text()) return;
    if (!this.overlayRef) {
      const positionStrategy = this.positionBuilder
        .flexibleConnectedTo(this.host)
        .withPositions([POSITIONS[this.placement()]]);
      this.overlayRef = this.overlay.create({
        positionStrategy,
        scrollStrategy: this.overlay.scrollStrategies.reposition(),
      });
    }
    if (this.overlayRef.hasAttached()) return;
    const portal = new ComponentPortal(TooltipContainer);
    const ref = this.overlayRef.attach(portal);
    ref.setInput('text', this.text());
  }

  private hide(): void {
    this.overlayRef?.detach();
  }

  private clearTimer(): void {
    if (this.showTimer) {
      clearTimeout(this.showTimer);
      this.showTimer = null;
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
    this.overlayRef?.dispose();
  }
}
