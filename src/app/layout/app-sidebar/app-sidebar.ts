import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { csmRoutes } from '../../core/csm-routes';
import { Icon } from '../../shared/ui/icon/icon';
import { SidebarStateService } from '../sidebar-state.service';

@Component({
  selector: 'app-sidebar',
  imports: [Icon, RouterLink, RouterLinkActive],
  templateUrl: './app-sidebar.html',
  styleUrl: './app-sidebar.scss',
  host: {
    '[attr.data-collapsed]': 'state.collapsed()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppSidebar {
  protected readonly state = inject(SidebarStateService);
  protected readonly routes = csmRoutes;
}
