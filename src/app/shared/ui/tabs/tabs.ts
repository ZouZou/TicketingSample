import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  effect,
  input,
  model,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-tab',
  template: `
    @if (active()) {
      <ng-content />
    }
  `,
  host: {
    class: 'app-tab',
    role: 'tabpanel',
    '[attr.aria-labelledby]': '"tab-" + value()',
    '[attr.hidden]': 'active() ? null : true',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tab {
  readonly value = input.required<string>();
  readonly label = input.required<string>();
  readonly active = signal(false);
}

@Component({
  selector: 'app-tabs',
  imports: [],
  template: `
    <div class="app-tabs__list" role="tablist">
      @for (tab of tabs(); track tab.value()) {
        <button
          type="button"
          role="tab"
          class="app-tabs__trigger"
          [id]="'tab-' + tab.value()"
          [attr.aria-selected]="value() === tab.value()"
          [attr.data-active]="value() === tab.value()"
          [attr.tabindex]="value() === tab.value() ? 0 : -1"
          (click)="select(tab.value())"
        >
          {{ tab.label() }}
        </button>
      }
    </div>
    <div class="app-tabs__panels">
      <ng-content />
    </div>
  `,
  styleUrl: './tabs.scss',
  host: { class: 'app-tabs' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tabs {
  readonly value = model.required<string>();
  readonly tabs = contentChildren(Tab);
  protected readonly activeTab = computed(() =>
    this.tabs().find((t) => t.value() === this.value()),
  );

  constructor() {
    effect(() => {
      const current = this.value();
      for (const tab of this.tabs()) {
        tab.active.set(tab.value() === current);
      }
    });
  }

  select(value: string): void {
    this.value.set(value);
  }
}
