# Gray CSM UI — Angular

An Angular 21 port of [gray-ui-csm](https://github.com/Jason-uxui/gray-ui-csm) — a Customer Success workspace UI originally built with Next.js, React, Tailwind, and shadcn/ui.

This port keeps the same visual design and interaction model but replaces the React stack with Angular idioms: standalone components, signals, the new control flow (`@if` / `@for` / `@switch`), and zoneless change detection. Primitives are built from scratch on top of Angular CDK — no Tailwind, no Angular Material.

## Scope

Current focus is the **Tickets** workspace:

- Stats overview (4 KPI cards with trend deltas)
- Search + view chips (All / Mine / Unassigned / Past Due / Escalated)
- Layout toggle between Board and Table
- Board view with CDK drag-drop between status columns
- Table view on a reusable, generic data grid with sort + row selection

Other CSM routes (Inbox, Customers, Accounts, Internal Notes, Knowledge Base, Macros, Automation Rules, Settings) are lazy-loaded stubs.

## Stack

- **Angular 21** (standalone components, signals, new control flow, zoneless CD)
- **Angular CDK** for overlays, menus, dialogs, drag-drop
- **SCSS** with CSS custom properties as design tokens — `src/styles/_tokens.scss`
- No Tailwind, no Material

## Getting started

```bash
npm install
npm start          # ng serve on http://localhost:4200
npm run build      # production build
```

## Architecture

```
src/
├─ app/
│  ├─ core/                  singletons: routes, current user, theme
│  ├─ shared/ui/             primitives + data grid
│  │  ├─ button, input, label, badge, card, avatar,
│  │  ├─ checkbox, switch, separator, skeleton, tabs,
│  │  ├─ icon (SVG registry), page-stub,
│  │  ├─ dropdown-menu, tooltip, sheet, collapsible  (CDK-backed)
│  │  └─ data-grid/          generic grid: ColumnDef, sort, selection, cell templates
│  ├─ features/tickets/      the live feature
│  │  ├─ data/               types, seed, helpers
│  │  ├─ components/         card, tag, priority, stats, board, column,
│  │  │                      table, search-toolbar, view-filters
│  │  ├─ tickets.store.ts    signal-backed store + derived state
│  │  └─ tickets-page.ts
│  ├─ features/{inbox,...}/  stub routes
│  └─ layout/                app-shell, app-sidebar, nav-user, sidebar-state.service
└─ styles/
   ├─ _tokens.scss           light + dark CSS variables (oklch palette)
   ├─ _reset.scss
   ├─ _primitives.scss       global styles for button/input/label directives
   ├─ _overlays.scss         global styles for CDK-mounted portals
   └─ _mixins.scss
```

## Design tokens

Tokens live in `src/styles/_tokens.scss` as CSS custom properties. Light values are declared on `:root`; dark values under `[data-theme='dark']`. The theme toggle in the header flips `document.documentElement.dataset.theme` and persists to `localStorage`. Components reference tokens (`var(--color-fg)`, `var(--radius-md)`, `var(--space-4)`) — no component hardcodes a hex value.

## Primitive strategy

Directives for style-only wrappers on native elements (`button[appButton]`, `input[appInput]`, `label[appLabel]`). Components for primitives with internal structure or projected content (`<app-card>`, `<app-badge>`, `<app-checkbox>`, etc.). Overlay primitives (dropdown, tooltip, sheet) build on Angular CDK so keyboard nav, focus management, and positioning are handled correctly.

## Source

Original React project: [gray-ui-csm](https://github.com/Jason-uxui/gray-ui-csm).
