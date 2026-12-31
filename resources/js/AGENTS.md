# Front end (resources/js)

## Overview

The Vue 3 and Inertia front end. It follows the Laravel Vue starter kit layout, with PayHub's look laid on top (spec 0003). The app is light only.

## Key files

| File | Owns |
|---|---|
| `../css/app.css` | All design tokens (colours, radius, status colours, focus ring). The only place colour values are written |
| `lib/formatMoney.ts` | The only place cents become display text. Whole cents in, 2 decimals, grouping, no symbol, `—` for a bad value |
| `lib/formatPercent.ts` | The only place a share becomes "74%" (one decimal under 10%, "–" for no links) |
| `lib/cardWarnings.ts` | The warning limits for a deployment card (3 links, 5% failed, 25% expired) and the one function that applies them |
| `lib/formatRelative.ts` | The only place times become "5 min ago" and the exact time text |
| `lib/deploymentStatus.ts` | The badge map and status notes, shared by the Home card and the Deployment page so they never disagree (spec 0009) |
| `lib/formatWindowRange.ts` | The only place a window's `from` and `to` become "1 Oct to 31 Oct" (spec 0009). Also `formatDayRange` (a picked range, both days included) and `todayInputValue` (the `max` of the date inputs) |
| `pages/deployments/Show.vue` | The Deployment page, Focus view: period switch, three summary cards, link outcomes, an all periods table, then a collapsible Recent pulls table (closed by default, from the lazy `pulls` prop, spec 0010). The breadcrumb is set with `setLayoutProps` so a rename shows after a poll (spec 0009) |
| `pages/deployments/Index.vue`, `Create.vue`, `Edit.vue`, `components/RemoveDeploymentDialog.vue` | The Deployments list (status, an Active/Inactive switch, Edit and Remove per row), the add form, the edit form and the remove dialog (specs 0011, 0012) |
| `components/customers/CustomersCard.vue`, `CustomerHistorySheet.vue` | The Customers card on the Deployment page (open by default, so it asks PayHub when the page opens, and again when the new / existing chip is clicked) and the history drawer. It takes the page's `range` prop and adds a Custom window button (`useCustomerList` sends `from` and `to` instead of `window`). Logic lives in `composables/useCustomerRequest.ts`, `useCustomerList.ts`, `useCustomerHistory.ts` and `lib/customerApi.ts` (one call to our server, 429 waits `retryAfter` then retries once), so it is unit tested without a DOM. Labels in `lib/customerLabels.ts` |
| `pages/brands/Index.vue`, `Create.vue`, `Edit.vue`, `components/BrandForm.vue`, `ArchiveBrandDialog.vue` | Brands (spec 0014). The list shows 15 brands a page with a name search, and hides the Website column below `md` so Edit and Archive stay visible at 375 px. Archive asks first, Restore does not. `BrandForm` is shared by add and edit (colors as text plus a swatch, optional logo) and has a Preview button |
| `components/BrandPaymentPreview.vue`, `PaymentLayout.vue` | A trimmed copy of PayHub's client payment page, built from the unsaved form values (the chosen logo is a browser object URL, revoked on change). The amount comes from `formatMoney(9999, 'usd')`. A half typed color falls back to slate |
| `lib/flashToast.ts` | Turns the server's `Inertia::flash('toast', ...)` into a `vue-sonner` toast. The place to change toast behaviour |
| `pages/staff/Index.vue`, `Create.vue`, `Edit.vue`, `components/RemoveStaffDialog.vue` | Staff logins (spec 0013). Your own row shows a "You" badge and no actions. Edit has two forms (details, and set new password) and sets its breadcrumb with `setLayoutProps` |
| `composables/useNow.ts` | One shared clock (30 second tick) for every relative time |
| `components/DateRangePicker.vue` | The From / To bar on Home and the Deployment page. Apply visits the same page with `?from=&to=`, so the range lives in the URL. A picked range adds a Custom tab and selects it; Clear removes it. The Customers card also gets a Custom window then (`from` and `to` sent instead of `window`, and a reply that is not `window.name` `custom` shows as unavailable). Custom numbers are live, and a deployment with none shows "No live numbers for this range" and is left out of the Home totals |
| `components/MoneyByCurrency.vue` | One row per currency. Never adds across currencies |
| `components/DeploymentCard.vue` | The Dashboard card (Sunrise look). The whole card is one link to the deployment page (stretched title link), with an arrow button. Gets one period from the page, so switching makes no request |
| `components/PageHeader.vue`, `EmptyState.vue`, `StatCard.vue`, `RelativeTime.vue`, `SchedulerBanner.vue` | The shared parts every page uses |
| `layouts/app/AppSidebarLayout.vue` | The shell: skip link, sidebar, top bar, scheduler banner, `<main id="main-content">` |

## Commands

```bash
npm run check        # lint and format (vp check)
npm run types:check  # vue-tsc
npm test             # vp test, front end unit tests
npm run build        # also regenerates the Wayfinder routes
```

## Conventions

- Use tokens only. No hard coded colours in components. Green, amber and red mean status and nothing else, and always come with a word or icon. Orange (`--brand`, and the gradient `from-brand-from to-brand-to`) is the favicon colour: the default `Button`, the active nav link, the selected period tab, the "You" badge, hover edges, the focus ring (`--ring`) and the loading bar. It is never used as text colour (use `--primary` for orange text). Blue (`--info`) is for neutral counts such as Links, never for status.
- Light only. Nothing sets a `dark` class. Do not add `dark:` styling or a theme switch.
- Format money and time with the helpers above, never inline. Never add amounts across currencies.
- Every page has exactly one `h1`, through `PageHeader`. Exceptions: auth pages (the auth layout's title), settings pages (an `sr-only` h1) and the Deployment page (`pages/deployments/Show.vue`, its own header with the title, badge, domain link and period switch). Pages use `p-4 md:p-6` padding and `max-w-7xl`.
- Icons come from `@lucide/vue` (not `lucide-vue-next`).
- Money in the browser is whole cents. No float maths.
- The shell (`AppShell`) gives every page the blue and peach `page-glow` background, and the sidebar is the `floating` variant, so page content sits directly on the glow. Cards and tiles are the white objects.
- The Dashboard page also shows a summary row: paid money per currency (never added across currencies) and a payments count, worked out in `pages/Dashboard.vue` from the cards for the chosen period.
- The Home page cards are sorted in `pages/Dashboard.vue` by links total for the chosen period, most first. Cards with no numbers for the period go last, and ties keep the server's name order.
- The Home page period switch (Today, This month, Last 30 days) lives in `pages/Dashboard.vue` state, not the URL, and `usePoll` reloads only `deployments` so the choice survives a poll. A picked date range is the exception: it lives in the URL (`?from=&to=`) and selects the Custom tab. Its numbers sit in `card.custom`, and on the Deployment page in the `deployment` prop (`range` and `custom`), so the poll keeps them. The Deployment page keeps its own four option period switch in `Show.vue` state, and its `usePoll` reloads only `deployment`.

## Gotchas

- `/favicon.svg` is also the logo image in the sidebar (`AppLogo.vue`) and on the login page, so replacing the favicon file changes both.
- `components/ui/*` is the shadcn-vue kit. It is excluded from lint and format. Edit it only to match the design tokens, and expect merge care when updating it.
- `routes/`, `actions/` and `wayfinder/` are generated by Wayfinder and are gitignored. Run `npm run build` to refresh them after changing Laravel routes.
- `vue-tsc` loses the `v-slot` scope after a literal `//` inside a template attribute (for example `placeholder="https://x.com"`), which gives false "Cannot find name" errors. Put such text in a script constant and bind it.
- The Inertia `Form` keeps page state after a PATCH or PUT, so `setLayoutProps` breadcrumbs from the old page stay (a stale name). Pass `:options="{ preserveState: 'errors' }"` to the form; `Form` has no `preserve-state` prop, and an unknown attribute falls through to the HTML `<form>`.
- Customer data is never kept: it lives in refs only, history opens by POST with the email in the body, and the Customers card paths come from the page's `customersHref` (Wayfinder routes are not used, so no build is needed). On `unavailable` or `rate_limited` the last good data stays and shows a stale bar. `formatDateTime` in `lib/formatRelative.ts` is the compact time for tables.
- `lib/formatRelative.ts` also holds `formatDate` (the "Date added" text). Use it, not an inline `Intl.DateTimeFormat`.
- `PaymentLayout.vue` and `BrandPaymentPreview.vue` keep PayHub's slate and white colours on purpose: they show what a client sees, so the "no hard coded colours" rule does not apply to them. Everywhere else it still does.
- The kit's own focus rings are full strength orange. Do not weaken them back to `ring-ring/50`.

## Related specs

- [0003 Design system and UI foundation](../../docs/specs/0003-design-system-ui-foundation.md)
- [0007 Home page](../../docs/specs/0007-home-page/index.md)
- [0009 Deployment page](../../docs/specs/0009-deployment-page/index.md)
- [0010 Recent pull history](../../docs/specs/0010-recent-pull-history.md)
- [0013 Manage staff logins](../../docs/specs/0013-manage-staff-logins.md)
- [0014 Central owned brands](../../docs/specs/0014-central-owned-brands/index.md)

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._
