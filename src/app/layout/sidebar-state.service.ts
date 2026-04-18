import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SidebarStateService {
  readonly collapsed = signal(false);

  toggle(): void {
    this.collapsed.update((c) => !c);
  }

  setCollapsed(value: boolean): void {
    this.collapsed.set(value);
  }
}
