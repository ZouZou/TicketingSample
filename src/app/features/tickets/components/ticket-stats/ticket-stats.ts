import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { Icon, IconName } from '../../../../shared/ui/icon/icon';
import type { TicketStat, TicketTrend } from '../../data/types';

const LEAD_ICON: Record<TicketStat['key'], IconName> = {
  total: 'ticket',
  open: 'alert-circle',
  pending: 'clock',
  resolved: 'check',
};

const TREND_ICON: Record<TicketTrend, IconName> = {
  up: 'arrow-up-right',
  down: 'arrow-down-right',
  flat: 'minus',
};

const PREFERRED_TREND: Record<TicketStat['key'], TicketTrend> = {
  total: 'down',
  open: 'down',
  pending: 'down',
  resolved: 'up',
};

function abs(v: number): string {
  return `${Math.abs(v)}`;
}

function absPercent(v: number): string {
  const a = Math.abs(v);
  const rounded = Number.isInteger(a) ? a : Number(a.toFixed(1));
  return `${rounded}%`;
}

interface StatViewModel {
  readonly stat: TicketStat;
  readonly leadIcon: IconName;
  readonly trendIcon: IconName;
  readonly trendTone: 'improved' | 'worsened' | 'flat';
  readonly deltaLabel: string;
}

@Component({
  selector: 'app-ticket-stats',
  imports: [Icon],
  templateUrl: './ticket-stats.html',
  styleUrl: './ticket-stats.scss',
  host: { class: 'ticket-stats' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketStats {
  readonly stats = input.required<readonly TicketStat[]>();

  protected readonly viewModels = computed<readonly StatViewModel[]>(() =>
    this.stats().map((stat) => {
      const isFlat = stat.trend === 'flat';
      const isImproved = PREFERRED_TREND[stat.key] === stat.trend;
      const trendTone: StatViewModel['trendTone'] = isFlat
        ? 'flat'
        : isImproved
          ? 'improved'
          : 'worsened';
      return {
        stat,
        leadIcon: LEAD_ICON[stat.key],
        trendIcon: TREND_ICON[stat.trend],
        trendTone,
        deltaLabel: `${abs(stat.delta)} (${absPercent(stat.deltaPercent)})`,
      };
    }),
  );
}
