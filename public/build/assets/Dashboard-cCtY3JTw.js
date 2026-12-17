import {
    Pn as e,
    _ as t,
    ar as n,
    at as r,
    dt as i,
    f as a,
    gt as o,
    hr as s,
    it as c,
    mt as l,
    ot as u,
    p as d,
    pt as f,
    q as p,
    r as m,
    rt as h,
    sn as g,
    st as _,
    tn as v,
    vr as y,
    xr as b,
} from './wayfinder-CkT5m4Ms.js';
import { n as x, r as S, t as C } from './formatPercent-Y0xgPrcm.js';
import { t as w } from './createLucideIcon-CkBIJ9Jv.js';
import { t as T } from './inbox-BRE-Yt-e.js';
import { d as E, s as D, w as ee } from './app-D4csGDHm.js';
import { a as O } from './formatRelative-D5ZqLc5-.js';
import {
    a as k,
    i as A,
    n as j,
    o as M,
    r as N,
    s as P,
    t as F,
} from './TableRow-BmD8ouLp.js';
import { t as I } from './Card-De7WUv9d.js';
import { n as L, t as R } from './deploymentStatus-DAZueO0e.js';
import { t as z } from './EmptyState-BnSisYvS.js';
import { t as B } from './PageHeader-CjPYCPzI.js';
var V = w({
    name: `arrow-right`,
    size: 24,
    node: [
        [`path`, { d: `M5 12h14`, key: `1ays0h` }],
        [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }],
    ],
});
function H({ links: e }) {
    let t = [];
    return (
        e.failed >= 3 &&
            e.failed >= e.total * 0.05 &&
            t.push(`${C(e.failed, e.total)} of links failed`),
        e.expired >= 3 &&
            e.expired >= e.pending * 0.25 &&
            t.push(`${e.expired} of ${e.pending} pending links expired`),
        t
    );
}
var U = { class: `flex items-center gap-3` },
    W = { class: `min-w-0 flex-1` },
    G = { class: `text-lg font-semibold tracking-tight break-words` },
    K = {
        class: `grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-brand group-hover:text-white`,
        'aria-hidden': `true`,
    },
    q = {
        key: 0,
        class: `rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground`,
    },
    J = { class: `grid grid-cols-2 gap-2 xl:grid-cols-4` },
    Y = {
        class: `text-2xl leading-tight font-bold tracking-tight tabular-nums`,
    },
    X = {
        class: `text-[11px] font-semibold tracking-widest uppercase opacity-85`,
    },
    te = { key: 0, class: `text-xs opacity-85` },
    Z = {
        key: 1,
        class: `rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground`,
    },
    Q = { key: 2, class: `overflow-hidden rounded-xl border border-border` },
    ne = {
        class: `rounded-md bg-muted px-2 py-0.5 text-xs font-bold tracking-wider`,
    },
    re = { key: 2, class: `space-y-2 text-xs text-muted-foreground` },
    ie = {
        key: 0,
        class: `flex flex-wrap items-center justify-between gap-x-4`,
    },
    ae = { key: 1, class: `flex flex-wrap gap-2` },
    oe = o({
        __name: `DeploymentCard`,
        props: { card: {}, period: {}, periodLabel: {}, emptyLine: {} },
        setup(t) {
            let n = t,
                i = h(() => R(n.card.state)),
                a = h(() => n.card.periods?.[n.period] ?? null),
                o = h(() => (a.value ? H(a.value) : [])),
                m = h(() =>
                    a.value
                        ? [
                              ...new Set([
                                  ...Object.keys(a.value.completed),
                                  ...Object.keys(a.value.pending),
                              ]),
                          ]
                              .map((e) => ({
                                  paidCents: a.value?.completed[e] ?? 0,
                                  pendingCents: a.value?.pending[e] ?? 0,
                                  code: e,
                              }))
                              .filter(
                                  (e) => e.paidCents > 0 || e.pendingCents > 0,
                              )
                              .map((e) => ({
                                  code: e.code,
                                  paid: O(e.paidCents, e.code),
                                  pending: O(e.pendingCents, e.code),
                              }))
                              .sort((e, t) =>
                                  e.paid.code.localeCompare(t.paid.code),
                              )
                        : [],
                ),
                w = h(() => {
                    if (!a.value) return [];
                    let { links: e } = a.value;
                    return [
                        {
                            label: `Links`,
                            value: e.total,
                            hint: ``,
                            tone: `bg-info-soft text-info`,
                        },
                        {
                            label: `Completed`,
                            value: e.completed,
                            hint: `${C(e.completed, e.total)} of links`,
                            tone: `bg-success-soft text-success`,
                        },
                        {
                            label: `Pending`,
                            value: e.pending,
                            hint:
                                e.expired > 0
                                    ? `${e.expired} expired`
                                    : `none expired`,
                            tone: `bg-warning-soft text-warning`,
                        },
                        {
                            label: `Failed`,
                            value: e.failed,
                            hint: `${C(e.failed, e.total)} of links`,
                            tone: `bg-danger-soft text-danger`,
                        },
                    ];
                }),
                T = h(() => {
                    let e = a.value?.paidCount ?? 0;
                    return `${e} ${e === 1 ? `payment` : `payments`}`;
                }),
                E = h(() => L(n.card.state, n.card.reason, a.value !== null));
            return (n, h) => (
                v(),
                r(
                    s(I),
                    {
                        class: `group relative gap-3.5 rounded-2xl border-border/70 p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0`,
                    },
                    {
                        default: e(() => [
                            c(`div`, U, [
                                c(`div`, W, [
                                    c(`h2`, G, [
                                        l(
                                            s(d),
                                            {
                                                href: t.card.href,
                                                class: `rounded-sm after:absolute after:inset-0 after:z-10 after:rounded-2xl after:content-[''] focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none`,
                                            },
                                            {
                                                default: e(() => [
                                                    f(b(t.card.name), 1),
                                                ]),
                                                _: 1,
                                            },
                                            8,
                                            [`href`],
                                        ),
                                    ]),
                                    (h[0] ||= c(
                                        `p`,
                                        {
                                            class: `text-xs text-muted-foreground`,
                                        },
                                        ` View deployment details `,
                                        -1,
                                    )),
                                ]),
                                i.value
                                    ? (v(),
                                      r(
                                          s(P),
                                          { key: 0, variant: i.value.variant },
                                          {
                                              default: e(() => [
                                                  f(b(i.value.label), 1),
                                              ]),
                                              _: 1,
                                          },
                                          8,
                                          [`variant`],
                                      ))
                                    : u(``, !0),
                                c(`span`, K, [
                                    l(s(V), {
                                        class: `size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none`,
                                    }),
                                ]),
                            ]),
                            a.value
                                ? (v(),
                                  _(
                                      p,
                                      { key: 1 },
                                      [
                                          c(`dl`, J, [
                                              (v(!0),
                                              _(
                                                  p,
                                                  null,
                                                  g(
                                                      w.value,
                                                      (e) => (
                                                          v(),
                                                          _(
                                                              `div`,
                                                              {
                                                                  key: e.label,
                                                                  class: y([
                                                                      `rounded-xl px-3 py-2.5`,
                                                                      e.tone,
                                                                  ]),
                                                              },
                                                              [
                                                                  c(
                                                                      `dd`,
                                                                      Y,
                                                                      b(
                                                                          e.value,
                                                                      ),
                                                                      1,
                                                                  ),
                                                                  c(
                                                                      `dt`,
                                                                      X,
                                                                      b(
                                                                          e.label,
                                                                      ),
                                                                      1,
                                                                  ),
                                                                  e.hint
                                                                      ? (v(),
                                                                        _(
                                                                            `p`,
                                                                            te,
                                                                            b(
                                                                                e.hint,
                                                                            ),
                                                                            1,
                                                                        ))
                                                                      : u(
                                                                            ``,
                                                                            !0,
                                                                        ),
                                                              ],
                                                              2,
                                                          )
                                                      ),
                                                  ),
                                                  128,
                                              )),
                                          ]),
                                          a.value.customers
                                              ? (v(),
                                                r(
                                                    S,
                                                    {
                                                        key: 0,
                                                        customers:
                                                            a.value.customers,
                                                    },
                                                    null,
                                                    8,
                                                    [`customers`],
                                                ))
                                              : u(``, !0),
                                          m.value.length === 0
                                              ? (v(),
                                                _(`p`, Z, b(t.emptyLine), 1))
                                              : (v(),
                                                _(`div`, Q, [
                                                    l(s(M), null, {
                                                        default: e(() => [
                                                            l(s(j), null, {
                                                                default: e(
                                                                    () => [
                                                                        l(
                                                                            s(
                                                                                F,
                                                                            ),
                                                                            null,
                                                                            {
                                                                                default:
                                                                                    e(
                                                                                        () => [
                                                                                            l(
                                                                                                s(
                                                                                                    N,
                                                                                                ),
                                                                                                {
                                                                                                    class: `pl-4`,
                                                                                                },
                                                                                                {
                                                                                                    default:
                                                                                                        e(
                                                                                                            () => [
                                                                                                                f(
                                                                                                                    b(
                                                                                                                        t.periodLabel,
                                                                                                                    ),
                                                                                                                    1,
                                                                                                                ),
                                                                                                            ],
                                                                                                        ),
                                                                                                    _: 1,
                                                                                                },
                                                                                            ),
                                                                                            l(
                                                                                                s(
                                                                                                    N,
                                                                                                ),
                                                                                                {
                                                                                                    class: `text-right`,
                                                                                                },
                                                                                                {
                                                                                                    default:
                                                                                                        e(
                                                                                                            () => [
                                                                                                                ...(h[1] ||=
                                                                                                                    [
                                                                                                                        f(
                                                                                                                            `Paid`,
                                                                                                                            -1,
                                                                                                                        ),
                                                                                                                    ]),
                                                                                                            ],
                                                                                                        ),
                                                                                                    _: 1,
                                                                                                },
                                                                                            ),
                                                                                            l(
                                                                                                s(
                                                                                                    N,
                                                                                                ),
                                                                                                {
                                                                                                    class: `pr-4 text-right`,
                                                                                                },
                                                                                                {
                                                                                                    default:
                                                                                                        e(
                                                                                                            () => [
                                                                                                                ...(h[2] ||=
                                                                                                                    [
                                                                                                                        f(
                                                                                                                            ` Pending `,
                                                                                                                            -1,
                                                                                                                        ),
                                                                                                                    ]),
                                                                                                            ],
                                                                                                        ),
                                                                                                    _: 1,
                                                                                                },
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                _: 1,
                                                                            },
                                                                        ),
                                                                    ],
                                                                ),
                                                                _: 1,
                                                            }),
                                                            l(s(k), null, {
                                                                default: e(
                                                                    () => [
                                                                        (v(!0),
                                                                        _(
                                                                            p,
                                                                            null,
                                                                            g(
                                                                                m.value,
                                                                                (
                                                                                    t,
                                                                                ) => (
                                                                                    v(),
                                                                                    r(
                                                                                        s(
                                                                                            F,
                                                                                        ),
                                                                                        {
                                                                                            key: t.code,
                                                                                        },
                                                                                        {
                                                                                            default:
                                                                                                e(
                                                                                                    () => [
                                                                                                        l(
                                                                                                            s(
                                                                                                                A,
                                                                                                            ),
                                                                                                            {
                                                                                                                class: `pl-4`,
                                                                                                            },
                                                                                                            {
                                                                                                                default:
                                                                                                                    e(
                                                                                                                        () => [
                                                                                                                            c(
                                                                                                                                `span`,
                                                                                                                                ne,
                                                                                                                                b(
                                                                                                                                    t
                                                                                                                                        .paid
                                                                                                                                        .code,
                                                                                                                                ),
                                                                                                                                1,
                                                                                                                            ),
                                                                                                                        ],
                                                                                                                    ),
                                                                                                                _: 2,
                                                                                                            },
                                                                                                            1024,
                                                                                                        ),
                                                                                                        l(
                                                                                                            s(
                                                                                                                A,
                                                                                                            ),
                                                                                                            {
                                                                                                                class: `text-right text-sm font-medium tabular-nums`,
                                                                                                            },
                                                                                                            {
                                                                                                                default:
                                                                                                                    e(
                                                                                                                        () => [
                                                                                                                            f(
                                                                                                                                b(
                                                                                                                                    t
                                                                                                                                        .paid
                                                                                                                                        .amount,
                                                                                                                                ),
                                                                                                                                1,
                                                                                                                            ),
                                                                                                                        ],
                                                                                                                    ),
                                                                                                                _: 2,
                                                                                                            },
                                                                                                            1024,
                                                                                                        ),
                                                                                                        l(
                                                                                                            s(
                                                                                                                A,
                                                                                                            ),
                                                                                                            {
                                                                                                                class: `pr-4 text-right text-sm tabular-nums`,
                                                                                                            },
                                                                                                            {
                                                                                                                default:
                                                                                                                    e(
                                                                                                                        () => [
                                                                                                                            f(
                                                                                                                                b(
                                                                                                                                    t
                                                                                                                                        .pending
                                                                                                                                        .amount,
                                                                                                                                ),
                                                                                                                                1,
                                                                                                                            ),
                                                                                                                        ],
                                                                                                                    ),
                                                                                                                _: 2,
                                                                                                            },
                                                                                                            1024,
                                                                                                        ),
                                                                                                    ],
                                                                                                ),
                                                                                            _: 2,
                                                                                        },
                                                                                        1024,
                                                                                    )
                                                                                ),
                                                                            ),
                                                                            128,
                                                                        )),
                                                                    ],
                                                                ),
                                                                _: 1,
                                                            }),
                                                        ]),
                                                        _: 1,
                                                    }),
                                                ])),
                                      ],
                                      64,
                                  ))
                                : (v(), _(`p`, q, ` No data yet `)),
                            t.card.updatedAt || o.value.length || E.value.length
                                ? (v(),
                                  _(`div`, re, [
                                      t.card.updatedAt
                                          ? (v(),
                                            _(`div`, ie, [
                                                c(`p`, null, [
                                                    (h[3] ||= f(
                                                        ` Last updated `,
                                                        -1,
                                                    )),
                                                    l(
                                                        x,
                                                        {
                                                            at: t.card
                                                                .updatedAt,
                                                            timezone:
                                                                t.card.timezone,
                                                        },
                                                        null,
                                                        8,
                                                        [`at`, `timezone`],
                                                    ),
                                                ]),
                                                c(`p`, null, b(T.value), 1),
                                            ]))
                                          : u(``, !0),
                                      o.value.length
                                          ? (v(),
                                            _(`ul`, ae, [
                                                (v(!0),
                                                _(
                                                    p,
                                                    null,
                                                    g(
                                                        o.value,
                                                        (e) => (
                                                            v(),
                                                            _(
                                                                `li`,
                                                                {
                                                                    key: e,
                                                                    class: `inline-flex items-center gap-1 rounded-full bg-warning-soft px-2 py-0.5 font-medium text-warning ring-1 ring-warning-border ring-inset`,
                                                                },
                                                                [
                                                                    l(s(ee), {
                                                                        class: `size-3`,
                                                                        'aria-hidden': `true`,
                                                                    }),
                                                                    f(
                                                                        ` ` +
                                                                            b(
                                                                                e,
                                                                            ),
                                                                        1,
                                                                    ),
                                                                ],
                                                            )
                                                        ),
                                                    ),
                                                    128,
                                                )),
                                            ]))
                                          : u(``, !0),
                                      (v(!0),
                                      _(
                                          p,
                                          null,
                                          g(
                                              E.value,
                                              (e) => (
                                                  v(),
                                                  _(`p`, { key: e }, b(e), 1)
                                              ),
                                          ),
                                          128,
                                      )),
                                  ]))
                                : u(``, !0),
                        ]),
                        _: 1,
                    },
                )
            );
        },
    }),
    se = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    ce = {
        role: `group`,
        'aria-label': `Period`,
        class: `inline-flex w-full gap-0.5 rounded-xl border border-border bg-card p-1 shadow-sm sm:w-auto`,
    },
    le = [`aria-pressed`, `onClick`],
    ue = {
        class: `grid grid-cols-1 gap-3.5 sm:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]`,
    },
    de = {
        class: `grid size-10 shrink-0 place-items-center rounded-xl bg-info-soft text-xs font-bold text-info`,
    },
    fe = { class: `min-w-0` },
    pe = {
        class: `text-2xl leading-tight font-bold tracking-tight tabular-nums`,
    },
    $ = {
        class: `flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-sm`,
    },
    me = { class: `min-w-0` },
    he = {
        class: `text-2xl leading-tight font-bold tracking-tight tabular-nums`,
    },
    ge = { class: `grid grid-cols-1 gap-4 lg:grid-cols-2` },
    _e = o({
        layout: { breadcrumbs: [{ title: `Dashboard`, href: E() }] },
        __name: `Dashboard`,
        props: { deployments: {} },
        setup(o) {
            let u = o,
                y = [
                    {
                        key: `today`,
                        label: `Today`,
                        empty: `No payments today`,
                    },
                    {
                        key: `thisMonth`,
                        label: `This month`,
                        empty: `No payments this month`,
                    },
                    {
                        key: `last30Days`,
                        label: `Last 30 days`,
                        empty: `No payments in the last 30 days`,
                    },
                ],
                x = n(`today`),
                S = h(() => y.find((e) => e.key === x.value) ?? y[0]),
                C = h(() => {
                    let e = {},
                        t = 0;
                    for (let n of u.deployments) {
                        let r = n.periods?.[x.value];
                        if (r) {
                            t += r.paidCount;
                            for (let [t, n] of Object.entries(r.completed))
                                e[t] = (e[t] ?? 0) + n;
                        }
                    }
                    return {
                        payments: t,
                        paid: Object.entries(e)
                            .map(([e, t]) => O(t, e))
                            .sort((e, t) => e.code.localeCompare(t.code)),
                    };
                });
            return (
                t(6e4, { only: [`deployments`] }),
                (t, n) => (
                    v(),
                    _(
                        p,
                        null,
                        [
                            l(s(a), { title: `Dashboard` }),
                            c(`div`, se, [
                                l(
                                    B,
                                    { title: `Dashboard` },
                                    i({ _: 2 }, [
                                        o.deployments.length > 0
                                            ? {
                                                  name: `actions`,
                                                  fn: e(() => [
                                                      c(`div`, ce, [
                                                          (v(),
                                                          _(
                                                              p,
                                                              null,
                                                              g(y, (e) =>
                                                                  c(
                                                                      `button`,
                                                                      {
                                                                          key: e.key,
                                                                          type: `button`,
                                                                          'aria-pressed':
                                                                              x.value ===
                                                                              e.key,
                                                                          class: `flex-1 rounded-lg px-4 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-linear-to-br aria-pressed:from-brand-from aria-pressed:to-brand-to aria-pressed:text-white aria-pressed:shadow-sm sm:flex-none`,
                                                                          onClick:
                                                                              (
                                                                                  t,
                                                                              ) =>
                                                                                  (x.value =
                                                                                      e.key),
                                                                      },
                                                                      b(
                                                                          e.label,
                                                                      ),
                                                                      9,
                                                                      le,
                                                                  ),
                                                              ),
                                                              64,
                                                          )),
                                                      ]),
                                                  ]),
                                                  key: `0`,
                                              }
                                            : void 0,
                                    ]),
                                    1024,
                                ),
                                o.deployments.length === 0
                                    ? (v(),
                                      r(
                                          z,
                                          {
                                              key: 0,
                                              icon: s(T),
                                              title: `No deployments yet`,
                                              description: `Once a PayHub deployment is added, its payment numbers will show up here.`,
                                          },
                                          {
                                              actions: e(() => [
                                                  l(
                                                      s(m),
                                                      { 'as-child': `` },
                                                      {
                                                          default: e(() => [
                                                              l(
                                                                  s(d),
                                                                  {
                                                                      href: s(
                                                                          D,
                                                                      )(),
                                                                  },
                                                                  {
                                                                      default:
                                                                          e(
                                                                              () => [
                                                                                  ...(n[0] ||=
                                                                                      [
                                                                                          f(
                                                                                              `Add deployment`,
                                                                                              -1,
                                                                                          ),
                                                                                      ]),
                                                                              ],
                                                                          ),
                                                                      _: 1,
                                                                  },
                                                                  8,
                                                                  [`href`],
                                                              ),
                                                          ]),
                                                          _: 1,
                                                      },
                                                  ),
                                              ]),
                                              _: 1,
                                          },
                                          8,
                                          [`icon`],
                                      ))
                                    : (v(),
                                      _(
                                          p,
                                          { key: 1 },
                                          [
                                              c(`div`, ue, [
                                                  (v(!0),
                                                  _(
                                                      p,
                                                      null,
                                                      g(
                                                          C.value.paid,
                                                          (e) => (
                                                              v(),
                                                              _(
                                                                  `div`,
                                                                  {
                                                                      key: e.code,
                                                                      class: `flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-sm`,
                                                                  },
                                                                  [
                                                                      c(
                                                                          `span`,
                                                                          de,
                                                                          b(
                                                                              e.code,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      c(
                                                                          `div`,
                                                                          fe,
                                                                          [
                                                                              (n[1] ||=
                                                                                  c(
                                                                                      `p`,
                                                                                      {
                                                                                          class: `text-xs text-muted-foreground`,
                                                                                      },
                                                                                      ` Paid, all deployments `,
                                                                                      -1,
                                                                                  )),
                                                                              c(
                                                                                  `p`,
                                                                                  pe,
                                                                                  b(
                                                                                      e.amount,
                                                                                  ),
                                                                                  1,
                                                                              ),
                                                                          ],
                                                                      ),
                                                                  ],
                                                              )
                                                          ),
                                                      ),
                                                      128,
                                                  )),
                                                  c(`div`, $, [
                                                      (n[3] ||= c(
                                                          `span`,
                                                          {
                                                              class: `grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-xs font-bold text-primary`,
                                                          },
                                                          ` # `,
                                                          -1,
                                                      )),
                                                      c(`div`, me, [
                                                          (n[2] ||= c(
                                                              `p`,
                                                              {
                                                                  class: `text-xs text-muted-foreground`,
                                                              },
                                                              `Payments`,
                                                              -1,
                                                          )),
                                                          c(
                                                              `p`,
                                                              he,
                                                              b(
                                                                  C.value
                                                                      .payments,
                                                              ),
                                                              1,
                                                          ),
                                                      ]),
                                                  ]),
                                              ]),
                                              c(`div`, ge, [
                                                  (v(!0),
                                                  _(
                                                      p,
                                                      null,
                                                      g(
                                                          o.deployments,
                                                          (e) => (
                                                              v(),
                                                              r(
                                                                  oe,
                                                                  {
                                                                      key: e.id,
                                                                      card: e,
                                                                      period: x.value,
                                                                      'period-label':
                                                                          S
                                                                              .value
                                                                              .label,
                                                                      'empty-line':
                                                                          S
                                                                              .value
                                                                              .empty,
                                                                  },
                                                                  null,
                                                                  8,
                                                                  [
                                                                      `card`,
                                                                      `period`,
                                                                      `period-label`,
                                                                      `empty-line`,
                                                                  ],
                                                              )
                                                          ),
                                                      ),
                                                      128,
                                                  )),
                                              ]),
                                              (n[4] ||= c(
                                                  `p`,
                                                  {
                                                      class: `text-xs text-muted-foreground`,
                                                  },
                                                  ` Links are counted by the date they were created. Money is counted by the date it was paid. Each currency is shown on its own. `,
                                                  -1,
                                              )),
                                          ],
                                          64,
                                      )),
                            ]),
                        ],
                        64,
                    )
                )
            );
        },
    });
export { _e as default };
