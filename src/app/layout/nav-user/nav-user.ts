import { ChangeDetectionStrategy, Component } from '@angular/core';

import { currentUser } from '../../core/current-user';

@Component({
  selector: 'app-nav-user',
  templateUrl: './nav-user.html',
  styleUrl: './nav-user.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavUser {
  protected readonly user = currentUser;
}
