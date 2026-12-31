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
    kn as l,
    mt as u,
    ot as d,
    p as f,
    pt as p,
    q as m,
    r as h,
    rt as g,
    sn as _,
    st as v,
    tn as y,
    vr as b,
    xr as x,
} from './wayfinder-CkT5m4Ms.js';
import {
    a as S,
    i as C,
    n as w,
    r as T,
    t as E,
} from './DateRangePicker-CuGymn8W.js';
import { t as D } from './createLucideIcon-CkBIJ9Jv.js';
import { t as O } from './inbox-BRE-Yt-e.js';
import { c as k, h as A, k as j } from './app-QQDliPhS.js';
import { t as M } from './formatMoney-CEozDkdg.js';
import {
    a as N,
    i as P,
    n as ee,
    o as te,
    r as F,
    s as I,
    t as L,
} from './TableRow-BmD8ouLp.js';
import { t as R } from './Card-De7WUv9d.js';
import { n as z, t as B } from './deploymentStatus-BbhVOOJu.js';
import { t as V } from './EmptyState-BnSisYvS.js';
import { t as H } from './PageHeader-CjPYCPzI.js';
var U = D({
    name: `arrow-right`,
    size: 24,
    node: [
        [`path`, { d: `M5 12h14`, key: `1ays0h` }],
        [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }],
    ],
});
function W({ links: e }) {
    let t = [];
    return (
        e.failed >= 3 &&
            e.failed >= e.total * 0.05 &&
            t.push(`${T(e.failed, e.total)} of links failed`),
        e.expired >= 3 &&
            e.expired >= e.pending * 0.25 &&
            t.push(`${e.expired} of ${e.pending} pending links expired`),
        t
    );
}
var G = { class: `flex items-center gap-3` },
    K = { class: `min-w-0 flex-1` },
    q = { class: `text-lg font-semibold tracking-tight break-words` },
    J = {
        class: `grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-brand group-hover:text-white`,
        'aria-hidden': `true`,
    },
    Y = {
        key: 0,
        class: `rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground`,
    },
    X = { class: `grid grid-cols-2 gap-2 xl:grid-cols-4` },
    Z = {
        class: `text-2xl leading-tight font-bold tracking-tight tabular-nums`,
    },
    Q = {
        class: `text-[11px] font-semibold tracking-widest uppercase opacity-85`,
    },
    ne = { key: 0, class: `text-xs opacity-85` },
    re = {
        key: 1,
        class: `rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground`,
    },
    ie = { key: 2, class: `overflow-hidden rounded-xl border border-border` },
    ae = {
        class: `rounded-md bg-muted px-2 py-0.5 text-xs font-bold tracking-wider`,
    },
    oe = { key: 2, class: `space-y-2 text-xs text-muted-foreground` },
    se = {
        key: 0,
        class: `flex flex-wrap items-center justify-between gap-x-4`,
    },
    ce = { key: 1, class: `flex flex-wrap gap-2` },
    le = o({
        __name: `DeploymentCard`,
        props: { card: {}, period: {}, periodLabel: {}, emptyLine: {} },
        setup(t) {
            let n = t,
                i = g(() => B(n.card.state)),
                a = g(() =>
                    n.period === `custom`
                        ? n.card.custom
                        : (n.card.periods?.[n.period] ?? null),
                ),
                o = g(() => (a.value ? W(a.value) : [])),
                l = g(() =>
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
                                  paid: M(e.paidCents, e.code),
                                  pending: M(e.pendingCents, e.code),
                              }))
                              .sort((e, t) =>
                                  e.paid.code.localeCompare(t.paid.code),
                              )
                        : [],
                ),
                h = g(() => {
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
                            hint: `${T(e.completed, e.total)} of links`,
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
                            hint: `${T(e.failed, e.total)} of links`,
                            tone: `bg-danger-soft text-danger`,
                        },
                    ];
                }),
                w = g(() => {
                    let e = a.value?.paidCount ?? 0;
                    return `${e} ${e === 1 ? `payment` : `payments`}`;
                }),
                E = g(() => z(n.card.state, n.card.reason, a.value !== null));
            return (n, g) => (
                y(),
                r(
                    s(R),
                    {
                        class: `group relative gap-3.5 rounded-2xl border-border/70 p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0`,
                    },
                    {
                        default: e(() => [
                            c(`div`, G, [
                                c(`div`, K, [
                                    c(`h2`, q, [
                                        u(
                                            s(f),
                                            {
                                                href: t.card.href,
                                                class: `rounded-sm after:absolute after:inset-0 after:z-10 after:rounded-2xl after:content-[''] focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none`,
                                            },
                                            {
                                                default: e(() => [
                                                    p(x(t.card.name), 1),
                                                ]),
                                                _: 1,
                                            },
                                            8,
                                            [`href`],
                                        ),
                                    ]),
                                    (g[0] ||= c(
                                        `p`,
                                        {
                                            class: `text-xs text-muted-foreground`,
                                        },
                                        ` View deployment details `,
                                        -1,
                                    )),
                                ]),
                                i.value
                                    ? (y(),
                                      r(
                                          s(I),
                                          { key: 0, variant: i.value.variant },
                                          {
                                              default: e(() => [
                                                  p(x(i.value.label), 1),
                                              ]),
                                              _: 1,
                                          },
                                          8,
                                          [`variant`],
                                      ))
                                    : d(``, !0),
                                c(`span`, J, [
                                    u(s(U), {
                                        class: `size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none`,
                                    }),
                                ]),
                            ]),
                            a.value
                                ? (y(),
                                  v(
                                      m,
                                      { key: 1 },
                                      [
                                          c(`dl`, X, [
                                              (y(!0),
                                              v(
                                                  m,
                                                  null,
                                                  _(
                                                      h.value,
                                                      (e) => (
                                                          y(),
                                                          v(
                                                              `div`,
                                                              {
                                                                  key: e.label,
                                                                  class: b([
                                                                      `rounded-xl px-3 py-2.5`,
                                                                      e.tone,
                                                                  ]),
                                                              },
                                                              [
                                                                  c(
                                                                      `dd`,
                                                                      Z,
                                                                      x(
                                                                          e.value,
                                                                      ),
                                                                      1,
                                                                  ),
                                                                  c(
                                                                      `dt`,
                                                                      Q,
                                                                      x(
                                                                          e.label,
                                                                      ),
                                                                      1,
                                                                  ),
                                                                  e.hint
                                                                      ? (y(),
                                                                        v(
                                                                            `p`,
                                                                            ne,
                                                                            x(
                                                                                e.hint,
                                                                            ),
                                                                            1,
                                                                        ))
                                                                      : d(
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
                                              ? (y(),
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
                                              : d(``, !0),
                                          l.value.length === 0
                                              ? (y(),
                                                v(`p`, re, x(t.emptyLine), 1))
                                              : (y(),
                                                v(`div`, ie, [
                                                    u(s(te), null, {
                                                        default: e(() => [
                                                            u(s(ee), null, {
                                                                default: e(
                                                                    () => [
                                                                        u(
                                                                            s(
                                                                                L,
                                                                            ),
                                                                            null,
                                                                            {
                                                                                default:
                                                                                    e(
                                                                                        () => [
                                                                                            u(
                                                                                                s(
                                                                                                    F,
                                                                                                ),
                                                                                                {
                                                                                                    class: `pl-4`,
                                                                                                },
                                                                                                {
                                                                                                    default:
                                                                                                        e(
                                                                                                            () => [
                                                                                                                p(
                                                                                                                    x(
                                                                                                                        t.periodLabel,
                                                                                                                    ),
                                                                                                                    1,
                                                                                                                ),
                                                                                                            ],
                                                                                                        ),
                                                                                                    _: 1,
                                                                                                },
                                                                                            ),
                                                                                            u(
                                                                                                s(
                                                                                                    F,
                                                                                                ),
                                                                                                {
                                                                                                    class: `text-right`,
                                                                                                },
                                                                                                {
                                                                                                    default:
                                                                                                        e(
                                                                                                            () => [
                                                                                                                ...(g[1] ||=
                                                                                                                    [
                                                                                                                        p(
                                                                                                                            `Paid`,
                                                                                                                            -1,
                                                                                                                        ),
                                                                                                                    ]),
                                                                                                            ],
                                                                                                        ),
                                                                                                    _: 1,
                                                                                                },
                                                                                            ),
                                                                                            u(
                                                                                                s(
                                                                                                    F,
                                                                                                ),
                                                                                                {
                                                                                                    class: `pr-4 text-right`,
                                                                                                },
                                                                                                {
                                                                                                    default:
                                                                                                        e(
                                                                                                            () => [
                                                                                                                ...(g[2] ||=
                                                                                                                    [
                                                                                                                        p(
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
                                                            u(s(N), null, {
                                                                default: e(
                                                                    () => [
                                                                        (y(!0),
                                                                        v(
                                                                            m,
                                                                            null,
                                                                            _(
                                                                                l.value,
                                                                                (
                                                                                    t,
                                                                                ) => (
                                                                                    y(),
                                                                                    r(
                                                                                        s(
                                                                                            L,
                                                                                        ),
                                                                                        {
                                                                                            key: t.code,
                                                                                        },
                                                                                        {
                                                                                            default:
                                                                                                e(
                                                                                                    () => [
                                                                                                        u(
                                                                                                            s(
                                                                                                                P,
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
                                                                                                                                ae,
                                                                                                                                x(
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
                                                                                                        u(
                                                                                                            s(
                                                                                                                P,
                                                                                                            ),
                                                                                                            {
                                                                                                                class: `text-right text-sm font-medium tabular-nums`,
                                                                                                            },
                                                                                                            {
                                                                                                                default:
                                                                                                                    e(
                                                                                                                        () => [
                                                                                                                            p(
                                                                                                                                x(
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
                                                                                                        u(
                                                                                                            s(
                                                                                                                P,
                                                                                                            ),
                                                                                                            {
                                                                                                                class: `pr-4 text-right text-sm tabular-nums`,
                                                                                                            },
                                                                                                            {
                                                                                                                default:
                                                                                                                    e(
                                                                                                                        () => [
                                                                                                                            p(
                                                                                                                                x(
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
                                : (y(),
                                  v(
                                      `p`,
                                      Y,
                                      x(
                                          t.period === `custom`
                                              ? `No live numbers for this range`
                                              : `No data yet`,
                                      ),
                                      1,
                                  )),
                            t.card.updatedAt || o.value.length || E.value.length
                                ? (y(),
                                  v(`div`, oe, [
                                      t.card.updatedAt
                                          ? (y(),
                                            v(`div`, se, [
                                                c(`p`, null, [
                                                    (g[3] ||= p(
                                                        ` Last updated `,
                                                        -1,
                                                    )),
                                                    u(
                                                        C,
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
                                                c(`p`, null, x(w.value), 1),
                                            ]))
                                          : d(``, !0),
                                      o.value.length
                                          ? (y(),
                                            v(`ul`, ce, [
                                                (y(!0),
                                                v(
                                                    m,
                                                    null,
                                                    _(
                                                        o.value,
                                                        (e) => (
                                                            y(),
                                                            v(
                                                                `li`,
                                                                {
                                                                    key: e,
                                                                    class: `inline-flex items-center gap-1 rounded-full bg-warning-soft px-2 py-0.5 font-medium text-warning ring-1 ring-warning-border ring-inset`,
                                                                },
                                                                [
                                                                    u(s(j), {
                                                                        class: `size-3`,
                                                                        'aria-hidden': `true`,
                                                                    }),
                                                                    p(
                                                                        ` ` +
                                                                            x(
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
                                          : d(``, !0),
                                      (y(!0),
                                      v(
                                          m,
                                          null,
                                          _(
                                              E.value,
                                              (e) => (
                                                  y(),
                                                  v(`p`, { key: e }, x(e), 1)
                                              ),
                                          ),
                                          128,
                                      )),
                                  ]))
                                : d(``, !0),
                        ]),
                        _: 1,
                    },
                )
            );
        },
    }),
    ue = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    de = {
        role: `group`,
        'aria-label': `Period`,
        class: `inline-flex w-full gap-0.5 rounded-xl border border-border bg-card p-1 shadow-sm sm:w-auto`,
    },
    fe = [`aria-pressed`, `onClick`],
    pe = {
        class: `grid grid-cols-1 gap-3.5 sm:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]`,
    },
    $ = {
        class: `grid size-10 shrink-0 place-items-center rounded-xl bg-info-soft text-xs font-bold text-info`,
    },
    me = { class: `min-w-0` },
    he = {
        class: `text-2xl leading-tight font-bold tracking-tight tabular-nums`,
    },
    ge = {
        class: `flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-sm`,
    },
    _e = { class: `min-w-0` },
    ve = {
        class: `text-2xl leading-tight font-bold tracking-tight tabular-nums`,
    },
    ye = {
        key: 0,
        class: `rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground`,
        role: `status`,
    },
    be = { class: `grid grid-cols-1 gap-4 lg:grid-cols-2` },
    xe = o({
        layout: { breadcrumbs: [{ title: `Dashboard`, href: A() }] },
        __name: `Dashboard`,
        props: { deployments: {}, range: {} },
        setup(o) {
            let b = o,
                S = [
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
                C = g(() =>
                    b.range
                        ? [
                              ...S,
                              {
                                  key: `custom`,
                                  label:
                                      w(b.range.from, b.range.to) ?? `Custom`,
                                  empty: `No payments in this range`,
                              },
                          ]
                        : S,
                ),
                T = n(b.range ? `custom` : `today`);
            l(
                () => b.range,
                (e) => {
                    T.value = e ? `custom` : `today`;
                },
            );
            let D = g(
                () => C.value.find((e) => e.key === T.value) ?? C.value[0],
            );
            function A(e, t) {
                return t === `custom` ? e.custom : (e.periods?.[t] ?? null);
            }
            let j = g(() =>
                    [...b.deployments].sort((e, t) => {
                        let n = A(e, T.value)?.links.total ?? null,
                            r = A(t, T.value)?.links.total ?? null;
                        return n === null || r === null
                            ? (n === null) - +(r === null)
                            : r - n;
                    }),
                ),
                N = g(() =>
                    T.value === `custom`
                        ? b.deployments.filter((e) => e.custom === null).length
                        : 0,
                ),
                P = g(() => {
                    let e = {},
                        t = 0;
                    for (let n of b.deployments) {
                        let r = A(n, T.value);
                        if (r) {
                            t += r.paidCount;
                            for (let [t, n] of Object.entries(r.completed))
                                e[t] = (e[t] ?? 0) + n;
                        }
                    }
                    return {
                        payments: t,
                        paid: Object.entries(e)
                            .map(([e, t]) => M(t, e))
                            .sort((e, t) => e.code.localeCompare(t.code)),
                    };
                });
            return (
                t(6e4, { only: [`deployments`] }),
                (t, n) => (
                    y(),
                    v(
                        m,
                        null,
                        [
                            u(s(a), { title: `Dashboard` }),
                            c(`div`, ue, [
                                u(
                                    H,
                                    { title: `Dashboard` },
                                    i({ _: 2 }, [
                                        o.deployments.length > 0
                                            ? {
                                                  name: `actions`,
                                                  fn: e(() => [
                                                      c(`div`, de, [
                                                          (y(!0),
                                                          v(
                                                              m,
                                                              null,
                                                              _(
                                                                  C.value,
                                                                  (e) => (
                                                                      y(),
                                                                      v(
                                                                          `button`,
                                                                          {
                                                                              key: e.key,
                                                                              type: `button`,
                                                                              'aria-pressed':
                                                                                  T.value ===
                                                                                  e.key,
                                                                              class: `flex-1 rounded-lg px-4 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-linear-to-br aria-pressed:from-brand-from aria-pressed:to-brand-to aria-pressed:text-white aria-pressed:shadow-sm sm:flex-none`,
                                                                              onClick:
                                                                                  (
                                                                                      t,
                                                                                  ) =>
                                                                                      (T.value =
                                                                                          e.key),
                                                                          },
                                                                          x(
                                                                              e.label,
                                                                          ),
                                                                          9,
                                                                          fe,
                                                                      )
                                                                  ),
                                                              ),
                                                              128,
                                                          )),
                                                      ]),
                                                  ]),
                                                  key: `0`,
                                              }
                                            : void 0,
                                    ]),
                                    1024,
                                ),
                                o.deployments.length > 0
                                    ? (y(),
                                      r(
                                          E,
                                          { key: 0, range: o.range },
                                          null,
                                          8,
                                          [`range`],
                                      ))
                                    : d(``, !0),
                                o.deployments.length === 0
                                    ? (y(),
                                      r(
                                          V,
                                          {
                                              key: 1,
                                              icon: s(O),
                                              title: `No active deployments`,
                                              description: `Add a PayHub deployment, or switch one to active, to see its payment numbers here.`,
                                          },
                                          {
                                              actions: e(() => [
                                                  u(
                                                      s(h),
                                                      { 'as-child': `` },
                                                      {
                                                          default: e(() => [
                                                              u(
                                                                  s(f),
                                                                  {
                                                                      href: s(
                                                                          k,
                                                                      )(),
                                                                  },
                                                                  {
                                                                      default:
                                                                          e(
                                                                              () => [
                                                                                  ...(n[0] ||=
                                                                                      [
                                                                                          p(
                                                                                              `Manage deployments`,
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
                                    : (y(),
                                      v(
                                          m,
                                          { key: 2 },
                                          [
                                              c(`div`, pe, [
                                                  (y(!0),
                                                  v(
                                                      m,
                                                      null,
                                                      _(
                                                          P.value.paid,
                                                          (e) => (
                                                              y(),
                                                              v(
                                                                  `div`,
                                                                  {
                                                                      key: e.code,
                                                                      class: `flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-sm`,
                                                                  },
                                                                  [
                                                                      c(
                                                                          `span`,
                                                                          $,
                                                                          x(
                                                                              e.code,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      c(
                                                                          `div`,
                                                                          me,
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
                                                                                  he,
                                                                                  x(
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
                                                  c(`div`, ge, [
                                                      (n[3] ||= c(
                                                          `span`,
                                                          {
                                                              class: `grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-xs font-bold text-primary`,
                                                          },
                                                          ` # `,
                                                          -1,
                                                      )),
                                                      c(`div`, _e, [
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
                                                              ve,
                                                              x(
                                                                  P.value
                                                                      .payments,
                                                              ),
                                                              1,
                                                          ),
                                                      ]),
                                                  ]),
                                              ]),
                                              N.value > 0
                                                  ? (y(),
                                                    v(
                                                        `p`,
                                                        ye,
                                                        x(N.value) +
                                                            ` ` +
                                                            x(
                                                                N.value === 1
                                                                    ? `deployment has`
                                                                    : `deployments have`,
                                                            ) +
                                                            ` no live numbers for this range (not answering). The totals above leave ` +
                                                            x(
                                                                N.value === 1
                                                                    ? `it`
                                                                    : `them`,
                                                            ) +
                                                            ` out. `,
                                                        1,
                                                    ))
                                                  : d(``, !0),
                                              c(`div`, be, [
                                                  (y(!0),
                                                  v(
                                                      m,
                                                      null,
                                                      _(
                                                          j.value,
                                                          (e) => (
                                                              y(),
                                                              r(
                                                                  le,
                                                                  {
                                                                      key: e.id,
                                                                      card: e,
                                                                      period: T.value,
                                                                      'period-label':
                                                                          D
                                                                              .value
                                                                              .label,
                                                                      'empty-line':
                                                                          D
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
export { xe as default };
