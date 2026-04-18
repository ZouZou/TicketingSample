export type TicketQueueStatus = 'open' | 'pending' | 'resolved' | 'closed';

export type TicketHealth = 'warning' | 'breached' | 'on-track';

export type TicketChannel = 'email' | 'chat' | 'slack';

export type TicketTrend = 'up' | 'down' | 'flat';

export type TicketPriority = 'urgent' | 'high' | 'medium' | 'low' | 'todo';

export type TicketViewKey =
  | 'all'
  | 'mine'
  | 'unassigned'
  | 'past-due'
  | 'escalated';

export type TicketLayoutMode = 'board' | 'table';

export type TicketCategoryKey =
  | 'billing'
  | 'technical'
  | 'account-login'
  | 'subscription'
  | 'other';

export interface TicketAssignee {
  readonly name: string;
  readonly avatarUrl?: string;
}

export interface Ticket {
  readonly id: string;
  readonly ticketNumber: string;
  subject: string;
  queueStatus: TicketQueueStatus;
  boardOrder: number;
  health: TicketHealth;
  readonly channel: TicketChannel;
  readonly trend: TicketTrend;
  assignee?: TicketAssignee;
  category: TicketCategoryKey;
  priority: TicketPriority;
  readonly mine: boolean;
  readonly escalated: boolean;
  readonly pastDue: boolean;
}

export interface TicketStat {
  readonly key: 'total' | 'open' | 'pending' | 'resolved';
  readonly label: string;
  readonly value: number;
  readonly previousValue: number;
  readonly delta: number;
  readonly deltaPercent: number;
  readonly trend: TicketTrend;
  readonly comparison: string;
}

export interface TicketBoardColumn {
  readonly key: TicketQueueStatus;
  readonly label: string;
}

export interface TicketSidebarItem {
  readonly key: string;
  readonly label: string;
  readonly count: number;
}

export interface TicketSidebarGroup {
  readonly key: 'views' | 'categories' | 'priority';
  readonly label: string;
  readonly items: readonly TicketSidebarItem[];
}
