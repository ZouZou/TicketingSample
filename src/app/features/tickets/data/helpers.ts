import type {
  Ticket,
  TicketCategoryKey,
  TicketPriority,
  TicketSidebarGroup,
  TicketStat,
  TicketViewKey,
} from './types';

export function buildSidebarGroups(tickets: readonly Ticket[]): TicketSidebarGroup[] {
  const categoryCounts: Record<TicketCategoryKey, number> = {
    billing: 0,
    technical: 0,
    'account-login': 0,
    subscription: 0,
    other: 0,
  };

  const priorityCounts: Record<TicketPriority, number> = {
    urgent: 0,
    high: 0,
    medium: 0,
    low: 0,
    todo: 0,
  };

  let mine = 0;
  let unassigned = 0;
  let pastDue = 0;
  let escalated = 0;

  for (const ticket of tickets) {
    categoryCounts[ticket.category] += 1;
    priorityCounts[ticket.priority] += 1;
    if (ticket.mine) mine += 1;
    if (!ticket.assignee) unassigned += 1;
    if (ticket.pastDue) pastDue += 1;
    if (ticket.escalated) escalated += 1;
  }

  return [
    {
      key: 'views',
      label: 'Views',
      items: [
        { key: 'all', label: 'All Tickets', count: tickets.length },
        { key: 'mine', label: 'My Tickets', count: mine },
        { key: 'unassigned', label: 'Unassigned', count: unassigned },
        { key: 'past-due', label: 'Past Due', count: pastDue },
        { key: 'escalated', label: 'Escalated', count: escalated },
      ],
    },
    {
      key: 'categories',
      label: 'Categories',
      items: [
        { key: 'billing', label: 'Billing', count: categoryCounts.billing },
        { key: 'technical', label: 'Technical Issue', count: categoryCounts.technical },
        { key: 'account-login', label: 'Account & Login', count: categoryCounts['account-login'] },
        { key: 'subscription', label: 'Subscription', count: categoryCounts.subscription },
        { key: 'other', label: 'Other', count: categoryCounts.other },
      ],
    },
    {
      key: 'priority',
      label: 'Priority',
      items: [
        { key: 'urgent', label: 'Urgent', count: priorityCounts.urgent },
        { key: 'high', label: 'High', count: priorityCounts.high },
        { key: 'medium', label: 'Medium', count: priorityCounts.medium },
        { key: 'low', label: 'Low', count: priorityCounts.low },
        { key: 'todo', label: 'Todo', count: priorityCounts.todo },
      ],
    },
  ];
}

export function buildStats(tickets: readonly Ticket[]): TicketStat[] {
  return [
    {
      key: 'total',
      label: 'Total Tickets',
      value: tickets.length,
      previousValue: Math.max(tickets.length - 4, 0),
      delta: 4,
      deltaPercent: 25,
      trend: 'up',
      comparison: 'vs last week',
    },
    {
      key: 'open',
      label: 'Open',
      value: tickets.filter((t) => t.queueStatus === 'open').length,
      previousValue: 10,
      delta: -3,
      deltaPercent: -30,
      trend: 'down',
      comparison: 'vs last week',
    },
    {
      key: 'pending',
      label: 'Pending',
      value: tickets.filter((t) => t.queueStatus === 'pending').length,
      previousValue: 6,
      delta: -2,
      deltaPercent: -33.3,
      trend: 'down',
      comparison: 'vs last week',
    },
    {
      key: 'resolved',
      label: 'Resolved',
      value: tickets.filter((t) => t.queueStatus === 'resolved').length,
      previousValue: 3,
      delta: 1,
      deltaPercent: 33.3,
      trend: 'up',
      comparison: 'vs last week',
    },
  ];
}

export function filterByView(
  tickets: readonly Ticket[],
  view: TicketViewKey,
): readonly Ticket[] {
  switch (view) {
    case 'mine':
      return tickets.filter((t) => t.mine);
    case 'unassigned':
      return tickets.filter((t) => !t.assignee);
    case 'past-due':
      return tickets.filter((t) => t.pastDue);
    case 'escalated':
      return tickets.filter((t) => t.escalated);
    case 'all':
    default:
      return tickets;
  }
}

export function initialsFromName(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
