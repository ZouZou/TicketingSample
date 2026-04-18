export type CsmRouteIcon =
  | 'inbox'
  | 'ticket'
  | 'user'
  | 'users'
  | 'notebook'
  | 'book'
  | 'message'
  | 'automation'
  | 'lock'
  | 'command';

export interface CsmRoute {
  readonly title: string;
  readonly path: string;
  readonly description: string;
  readonly icon: CsmRouteIcon;
}

export const csmRoutes: readonly CsmRoute[] = [
  {
    title: 'Inbox',
    path: '/inbox',
    description: 'Unified channels and thread triage for inbound conversations.',
    icon: 'inbox',
  },
  {
    title: 'Tickets',
    path: '/tickets',
    description: 'Track ownership, priorities, SLA, and escalations.',
    icon: 'ticket',
  },
  {
    title: 'Customer Profiles',
    path: '/customers',
    description: 'Customer 360 with lifecycle context and support history.',
    icon: 'user',
  },
  {
    title: 'Accounts',
    path: '/accounts',
    description: 'B2B account-level health and ownership visibility.',
    icon: 'users',
  },
  {
    title: 'Internal Notes',
    path: '/internal-notes',
    description: 'Private collaboration and internal handoff context.',
    icon: 'notebook',
  },
  {
    title: 'Knowledge Base',
    path: '/knowledge-base',
    description: 'Article operations and deflection effectiveness tracking.',
    icon: 'book',
  },
  {
    title: 'Macros',
    path: '/macros',
    description: 'Reusable responses for consistent agent operations.',
    icon: 'message',
  },
  {
    title: 'Automation Rules',
    path: '/automation',
    description: 'Rule-based routing, tagging, and workflow automation.',
    icon: 'automation',
  },
  {
    title: 'Settings',
    path: '/settings',
    description: 'Workspace policies, SLA, and platform configuration.',
    icon: 'lock',
  },
];

export function getRouteByPath(path: string): CsmRoute | null {
  const normalized = path.replace(/\/$/, '') || '/';
  return (
    csmRoutes.find(
      (r) =>
        r.path === normalized ||
        (r.path !== '/' && normalized.startsWith(`${r.path}/`)),
    ) ?? null
  );
}
