import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterOutlet,
} from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';

import { getRouteByPath } from '../../core/csm-routes';
import { ThemeService } from '../../core/theme.service';
import { Icon } from '../../shared/ui/icon/icon';
import { AppSidebar } from '../app-sidebar/app-sidebar';
import { NavUser } from '../nav-user/nav-user';
import { SidebarStateService } from '../sidebar-state.service';

@Component({
  selector: 'app-shell',
  imports: [AppSidebar, NavUser, Icon, RouterOutlet],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppShell {
  private readonly router = inject(Router);
  protected readonly sidebar = inject(SidebarStateService);
  protected readonly theme = inject(ThemeService);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  protected readonly activeRoute = computed(() =>
    getRouteByPath(this.currentUrl()),
  );
}
