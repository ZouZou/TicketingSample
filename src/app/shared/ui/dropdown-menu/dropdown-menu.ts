import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger,
} from '@angular/cdk/menu';
import { ChangeDetectionStrategy, Component, Directive } from '@angular/core';

/**
 * Thin wrappers around Angular CDK Menu primitives that add styling +
 * semantic selectors for the design system. Keyboard nav, focus management,
 * and positioning are provided by CDK.
 */

@Directive({
  selector: '[appDropdownTrigger]',
  hostDirectives: [
    {
      directive: CdkMenuTrigger,
      inputs: ['cdkMenuTriggerFor: appDropdownTrigger'],
    },
  ],
})
export class DropdownTrigger {}

@Component({
  selector: 'app-dropdown-menu',
  template: `<ng-content />`,
  styleUrl: './dropdown-menu.scss',
  host: {
    class: 'app-dropdown-menu',
    role: 'menu',
  },
  hostDirectives: [CdkMenu],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropdownMenu {}

@Directive({
  selector: '[appDropdownItem]',
  host: {
    class: 'app-dropdown-menu__item',
  },
  hostDirectives: [CdkMenuItem],
})
export class DropdownItem {}

@Component({
  selector: 'app-dropdown-separator',
  template: '',
  host: { class: 'app-dropdown-menu__separator', role: 'separator' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropdownSeparator {}

@Component({
  selector: 'app-dropdown-label',
  template: `<ng-content />`,
  host: { class: 'app-dropdown-menu__label' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropdownLabel {}
