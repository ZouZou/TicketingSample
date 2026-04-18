import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-card',
  template: `<ng-content />`,
  styleUrl: './card.scss',
  host: { class: 'app-card' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Card {}

@Component({
  selector: 'app-card-header',
  template: `<ng-content />`,
  styles: [
    `:host {
      display: flex;
      flex-direction: column;
      gap: var(--space-1-5);
      padding: var(--space-5) var(--space-5) 0;
    }`,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardHeader {}

@Component({
  selector: 'app-card-title',
  template: `<ng-content />`,
  styles: [
    `:host {
      display: block;
      font-size: var(--text-base);
      font-weight: var(--weight-semibold);
      line-height: var(--leading-tight);
    }`,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardTitle {}

@Component({
  selector: 'app-card-description',
  template: `<ng-content />`,
  styles: [
    `:host {
      display: block;
      color: var(--muted-foreground);
      font-size: var(--text-sm);
    }`,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardDescription {}

@Component({
  selector: 'app-card-content',
  template: `<ng-content />`,
  styles: [
    `:host {
      display: block;
      padding: var(--space-5);
    }`,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardContent {}

@Component({
  selector: 'app-card-footer',
  template: `<ng-content />`,
  styles: [
    `:host {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      padding: 0 var(--space-5) var(--space-5);
    }`,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardFooter {}
