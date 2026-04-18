import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-tickets-page',
  templateUrl: './tickets-page.html',
  styleUrl: './tickets-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketsPage {}
