import { a as e, n as t, t as n } from './Presence-bpsgShXE.js';
import {
    An as r,
    Cr as i,
    Et as a,
    Gt as o,
    Ht as s,
    Pn as c,
    V as l,
    Vt as u,
    Yt as d,
    _ as f,
    ar as p,
    at as m,
    br as h,
    cn as g,
    cr as _,
    f as v,
    fr as y,
    g as b,
    gt as x,
    hr as S,
    i as C,
    it as w,
    kn as T,
    m as ee,
    mt as E,
    ot as D,
    pt as O,
    q as k,
    r as A,
    rt as j,
    s as te,
    sn as M,
    st as N,
    tn as P,
    vr as F,
    xr as I,
    yr as ne,
} from './wayfinder-CkT5m4Ms.js';
import { a as re, s as ie, t as L } from './useForwardExpose-BRQ1xbkl.js';
import { t as ae } from './useForwardPropsEmits-DkjsKK2s.js';
import { n as oe, r as se, t as R } from './formatPercent-D_c-DSJv.js';
import { t as z } from './createLucideIcon-CkBIJ9Jv.js';
import { t as ce } from './Input-DnCJ7SEi.js';
import {
    D as le,
    E as ue,
    c as de,
    d as fe,
    g as pe,
    h as me,
    m as he,
    p as ge,
} from './app-BTKoyaxh.js';
import { a as B, n as V } from './formatRelative-D5ZqLc5-.js';
import {
    a as H,
    i as U,
    n as W,
    o as G,
    r as K,
    s as q,
    t as J,
} from './TableRow-BmD8ouLp.js';
import { t as Y } from './TableCaption-DB8rAnfK.js';
import { n as _e, t as ve } from './deploymentStatus-DAZueO0e.js';
var [ye, be] = e(`CollapsibleRoot`),
    xe = x({
        __name: `CollapsibleRoot`,
        props: {
            defaultOpen: { type: Boolean, required: !1, default: !1 },
            open: { type: Boolean, required: !1, default: void 0 },
            disabled: { type: Boolean, required: !1 },
            unmountOnHide: { type: Boolean, required: !1, default: !0 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [`update:open`],
        setup(e, { expose: t, emit: n }) {
            let r = e,
                i = ie(r, `open`, n, {
                    defaultValue: r.defaultOpen,
                    passive: r.open === void 0,
                }),
                { disabled: a, unmountOnHide: o } = y(r);
            return (
                be({
                    contentId: ``,
                    disabled: a,
                    open: i,
                    unmountOnHide: o,
                    onOpenToggle: () => {
                        a.value || (i.value = !i.value);
                    },
                }),
                t({ open: i }),
                L(),
                (t, n) => (
                    P(),
                    m(
                        S(C),
                        {
                            as: e.as,
                            'as-child': r.asChild,
                            'data-state': S(i) ? `open` : `closed`,
                            'data-disabled': S(a) ? `` : void 0,
                        },
                        {
                            default: c(() => [
                                g(t.$slots, `default`, { open: S(i) }),
                            ]),
                            _: 3,
                        },
                        8,
                        [`as`, `as-child`, `data-state`, `data-disabled`],
                    )
                )
            );
        },
    }),
    Se = x({
        inheritAttrs: !1,
        __name: `CollapsibleContent`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        emits: [`contentFound`],
        setup(e, { emit: r }) {
            let i = e,
                a = r,
                o = ye();
            o.contentId ||= t(void 0, `reka-collapsible-content`);
            let l = p(),
                { forwardRef: f, currentElement: h } = L(),
                _ = p(0),
                v = p(0),
                y = j(() => o.open.value),
                b = p(y.value),
                x = p();
            T(
                () => [y.value, l.value?.present],
                async () => {
                    await s();
                    let e = h.value;
                    if (!e) return;
                    ((x.value = x.value || {
                        transitionDuration: e.style.transitionDuration,
                        animationName: e.style.animationName,
                    }),
                        (e.style.transitionDuration = `0s`),
                        (e.style.animationName = `none`));
                    let t = e.getBoundingClientRect();
                    ((v.value = t.height),
                        (_.value = t.width),
                        b.value ||
                            ((e.style.transitionDuration =
                                x.value.transitionDuration),
                            (e.style.animationName = x.value.animationName)));
                },
                { immediate: !0 },
            );
            let w = j(() => b.value && o.open.value);
            return (
                d(() => {
                    requestAnimationFrame(() => {
                        b.value = !1;
                    });
                }),
                re(h, `beforematch`, (e) => {
                    requestAnimationFrame(() => {
                        (o.onOpenToggle(), a(`contentFound`));
                    });
                }),
                (t, r) => (
                    P(),
                    m(
                        S(n),
                        {
                            ref_key: `presentRef`,
                            ref: l,
                            present: e.forceMount || S(o).open.value,
                            'force-mount': !0,
                        },
                        {
                            default: c(({ present: n }) => [
                                E(
                                    S(C),
                                    u(t.$attrs, {
                                        id: S(o).contentId,
                                        ref: S(f),
                                        'as-child': i.asChild,
                                        as: e.as,
                                        hidden: n
                                            ? void 0
                                            : S(o).unmountOnHide.value
                                              ? ``
                                              : `until-found`,
                                        'data-state': w.value
                                            ? void 0
                                            : S(o).open.value
                                              ? `open`
                                              : `closed`,
                                        'data-disabled': S(o).disabled?.value
                                            ? ``
                                            : void 0,
                                        style: {
                                            '--reka-collapsible-content-height': `${v.value}px`,
                                            '--reka-collapsible-content-width': `${_.value}px`,
                                        },
                                    }),
                                    {
                                        default: c(() => [
                                            !S(o).unmountOnHide.value || n
                                                ? g(
                                                      t.$slots,
                                                      `default`,
                                                      {},
                                                      void 0,
                                                      void 0,
                                                      0,
                                                  )
                                                : D(`v-if`, !0),
                                        ]),
                                        _: 2,
                                    },
                                    1040,
                                    [
                                        `id`,
                                        `as-child`,
                                        `as`,
                                        `hidden`,
                                        `data-state`,
                                        `data-disabled`,
                                        `style`,
                                    ],
                                ),
                            ]),
                            _: 3,
                        },
                        8,
                        [`present`],
                    )
                )
            );
        },
    }),
    Ce = x({
        __name: `CollapsibleTrigger`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let t = e;
            L();
            let n = ye();
            return (r, i) => (
                P(),
                m(
                    S(C),
                    {
                        type: e.as === `button` ? `button` : void 0,
                        as: e.as,
                        'as-child': t.asChild,
                        'aria-controls': S(n).contentId,
                        'aria-expanded': S(n).open.value,
                        'data-state': S(n).open.value ? `open` : `closed`,
                        'data-disabled': S(n).disabled?.value ? `` : void 0,
                        disabled: S(n).disabled?.value,
                        onClick: S(n).onOpenToggle,
                    },
                    { default: c(() => [g(r.$slots, `default`)]), _: 3 },
                    8,
                    [
                        `type`,
                        `as`,
                        `as-child`,
                        `aria-controls`,
                        `aria-expanded`,
                        `data-state`,
                        `data-disabled`,
                        `disabled`,
                        `onClick`,
                    ],
                )
            );
        },
    }),
    we = z({
        name: `chevron-down`,
        size: 24,
        node: [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]],
    }),
    Te = z({
        name: `external-link`,
        size: 24,
        node: [
            [`path`, { d: `M15 3h6v6`, key: `1q9fwt` }],
            [`path`, { d: `M10 14 21 3`, key: `gplh6r` }],
            [
                `path`,
                {
                    d: `M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,
                    key: `a6xqqp`,
                },
            ],
        ],
    }),
    Ee = z({
        name: `search`,
        size: 24,
        node: [
            [`path`, { d: `m21 21-4.34-4.34`, key: `14j7rj` }],
            [`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }],
        ],
    }),
    De = x({
        __name: `Skeleton`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                P(),
                N(
                    `div`,
                    {
                        'data-slot': `skeleton`,
                        class: F(
                            S(te)(
                                `animate-pulse rounded-md bg-muted motion-reduce:animate-none`,
                                t.class,
                            ),
                        ),
                    },
                    null,
                    2,
                )
            );
        },
    }),
    Oe = { key: 0, class: `text-sm text-muted-foreground` },
    ke = { key: 1, class: `space-y-1` },
    Ae = {
        class: `text-[10px] font-semibold tracking-wider text-muted-foreground uppercase`,
    },
    je = { class: `text-xl font-semibold tracking-tight tabular-nums` },
    Me = x({
        __name: `MoneyByCurrency`,
        props: { amounts: {} },
        setup(e) {
            let t = e,
                n = j(() =>
                    Object.entries(t.amounts)
                        .map(([e, t]) => ({ key: e, ...B(t, e) }))
                        .sort((e, t) => e.code.localeCompare(t.code)),
                );
            return (e, t) =>
                n.value.length === 0
                    ? (P(), N(`p`, Oe, ` No payments `))
                    : (P(),
                      N(`dl`, ke, [
                          (P(!0),
                          N(
                              k,
                              null,
                              M(
                                  n.value,
                                  (e) => (
                                      P(),
                                      N(
                                          `div`,
                                          {
                                              key: e.key,
                                              class: `flex items-baseline justify-between gap-4`,
                                          },
                                          [
                                              w(`dt`, Ae, I(e.code), 1),
                                              w(`dd`, je, I(e.amount), 1),
                                          ],
                                      )
                                  ),
                              ),
                              128,
                          )),
                      ]));
        },
    }),
    Ne = x({
        __name: `Collapsible`,
        props: {
            defaultOpen: { type: Boolean },
            open: { type: Boolean },
            disabled: { type: Boolean },
            unmountOnHide: { type: Boolean },
            asChild: { type: Boolean },
            as: {},
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = ae(e, t);
            return (e, t) => (
                P(),
                m(
                    S(xe),
                    u({ 'data-slot': `collapsible` }, S(n)),
                    {
                        default: c((t) => [g(e.$slots, `default`, ne(a(t)))]),
                        _: 3,
                    },
                    16,
                )
            );
        },
    }),
    Pe = x({
        __name: `CollapsibleContent`,
        props: {
            forceMount: { type: Boolean },
            asChild: { type: Boolean },
            as: {},
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                P(),
                m(
                    S(Se),
                    u({ 'data-slot': `collapsible-content` }, t),
                    { default: c(() => [g(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Fe = x({
        __name: `CollapsibleTrigger`,
        props: { asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                P(),
                m(
                    S(Ce),
                    u({ 'data-slot': `collapsible-trigger` }, t),
                    { default: c(() => [g(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Ie = [`unavailable`, `rate_limited`];
function Le(e) {
    let t = _(null),
        n = p(null),
        r = p(!1),
        i = p(!1),
        a = p(0),
        o = null,
        s = 0;
    async function c() {
        (o?.abort(), (o = new AbortController()));
        let c = ++s;
        ((r.value = !0), (a.value = 0));
        let l = await e(o.signal, (e) => {
            c === s && (a.value = e);
        });
        l !== null &&
            c === s &&
            ((r.value = !1),
            (a.value = 0),
            l.ok
                ? ((t.value = l.data), (n.value = null), (i.value = !1))
                : ((n.value = l.error),
                  Ie.includes(l.error) && t.value !== null
                      ? (i.value = !0)
                      : ((t.value = null), (i.value = !1))));
    }
    function l() {
        (o?.abort(),
            s++,
            (t.value = null),
            (n.value = null),
            (r.value = !1),
            (i.value = !1),
            (a.value = 0));
    }
    return {
        data: t,
        error: n,
        loading: r,
        stale: i,
        waiting: a,
        load: c,
        reset: l,
    };
}
var Re = 60,
    ze = [`not_enabled`, `not_found`, `rate_limited`, `unavailable`, `invalid`];
function Be(e, t) {
    return new Promise((n) => {
        let r = setTimeout(n, e);
        t?.addEventListener(`abort`, () => {
            (clearTimeout(r), n());
        });
    });
}
function Ve() {
    let e = /(?:^|;\s*)XSRF-TOKEN=([^;]+)/.exec(document.cookie);
    return e ? decodeURIComponent(e[1]) : null;
}
var He = { fetch: (...e) => fetch(...e), sleep: Be, xsrf: Ve };
async function Ue(e, t, n = He) {
    let r = () => We(e, t, n),
        i = await r();
    if (i === null || i.ok || i.error !== `rate_limited`) return i;
    let a = Math.min(Math.max(1, i.retryAfter ?? 30), Re);
    return (
        t.onWait?.(a),
        await n.sleep(a * 1e3, t.signal),
        t.signal?.aborted ? null : (t.onWait?.(0), (i = await r()), i)
    );
}
async function We(e, t, n) {
    let r = {
            Accept: `application/json`,
            'X-Requested-With': `XMLHttpRequest`,
        },
        i = n.xsrf();
    (i && (r[`X-XSRF-TOKEN`] = i),
        t.body !== void 0 && (r[`Content-Type`] = `application/json`));
    try {
        let i = await n.fetch(e, {
                method: t.body === void 0 ? `GET` : `POST`,
                headers: r,
                body: t.body === void 0 ? void 0 : JSON.stringify(t.body),
                signal: t.signal,
                cache: `no-store`,
                credentials: `same-origin`,
            }),
            a = await i.json();
        return i.ok
            ? { ok: !0, data: a }
            : {
                  ok: !1,
                  error: ze.find((e) => e === a.error) ?? `unavailable`,
                  retryAfter:
                      typeof a.retryAfter == `number` ? a.retryAfter : void 0,
              };
    } catch {
        return t.signal?.aborted ? null : { ok: !1, error: `unavailable` };
    }
}
function Ge(e, t) {
    let n = p(null),
        r = Le((r, i) =>
            Ue(e, { body: { email: n.value }, signal: r, onWait: i }, t),
        );
    function i(e) {
        (r.reset(), (n.value = e), r.load());
    }
    function a() {
        (r.reset(), (n.value = null));
    }
    function o() {
        n.value !== null && r.load();
    }
    return { email: n, ...r, open: i, close: a, retry: o };
}
var Ke = [
        { key: `today`, label: `Today` },
        { key: `this_month`, label: `This month` },
        { key: `last_30_days`, label: `Last 30 days` },
        { key: `all_time`, label: `All time` },
    ],
    qe = [
        { key: `all`, label: `All` },
        { key: `new`, label: `New` },
        { key: `existing`, label: `Existing` },
    ],
    Je = {
        completed: { label: `Completed`, variant: `success` },
        pending: { label: `Pending`, variant: `warning` },
        failed: { label: `Failed`, variant: `danger` },
        cancelled: { label: `Cancelled`, variant: `neutral` },
    },
    Ye = {
        succeeded: { label: `Succeeded`, variant: `success` },
        failed: { label: `Failed`, variant: `danger` },
        pending: { label: `Pending`, variant: `warning` },
        unclear: { label: `Unclear`, variant: `neutral` },
        cancelled: { label: `Cancelled`, variant: `neutral` },
    };
function Xe(e) {
    return Je[e] ?? { label: e, variant: `neutral` };
}
function Ze(e) {
    return Ye[e] ?? { label: e, variant: `neutral` };
}
function Qe(e) {
    return Object.entries(e)
        .filter(([, e]) => e > 0)
        .sort(([e], [t]) => e.localeCompare(t));
}
function $e(e, t) {
    let n = [
            ...new Set(
                [1, t, e - 2, e - 1, e, e + 1, e + 2].filter(
                    (e) => e >= 1 && e <= t,
                ),
            ),
        ].sort((e, t) => e - t),
        r = [];
    return (
        n.forEach((e, t) => {
            (t > 0 && e - n[t - 1] > 1 && r.push(null), r.push(e));
        }),
        r
    );
}
var et = { class: `space-y-5 p-4` },
    tt = { key: 0, class: `space-y-3`, 'aria-busy': `true` },
    nt = {
        key: 0,
        role: `status`,
        class: `flex flex-wrap items-center gap-3 rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning ring-1 ring-warning-border ring-inset`,
    },
    rt = { class: `space-y-3`, 'aria-labelledby': `lifetime-title` },
    it = { class: `text-sm text-muted-foreground tabular-nums` },
    at = { class: `font-semibold text-foreground` },
    ot = { class: `grid grid-cols-2 gap-3 text-sm` },
    st = { class: `font-medium tabular-nums` },
    ct = { class: `font-medium tabular-nums` },
    lt = { class: `text-xs text-muted-foreground` },
    ut = { class: `space-y-3`, 'aria-labelledby': `payments-title` },
    dt = { key: 0, class: `text-sm text-muted-foreground tabular-nums` },
    ft = { class: `space-y-2` },
    pt = {
        type: `button`,
        class: `group flex w-full items-start justify-between gap-3 p-3 text-left outline-none hover:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset`,
    },
    mt = { class: `min-w-0 space-y-1` },
    ht = { class: `flex flex-wrap items-center gap-2` },
    gt = { class: `font-semibold tabular-nums` },
    _t = { class: `block text-sm text-muted-foreground` },
    vt = { class: `block text-xs text-muted-foreground tabular-nums` },
    yt = { key: 0, class: `block text-sm font-medium text-danger` },
    bt = { class: `flex shrink-0 items-center gap-2` },
    xt = { class: `text-right` },
    St = {
        class: `block text-xs font-semibold tracking-wider text-muted-foreground uppercase`,
    },
    Ct = { class: `block font-semibold tabular-nums` },
    wt = { class: `space-y-2 border-t border-border/60 p-3` },
    Tt = { key: 0, class: `text-sm text-muted-foreground` },
    Et = { key: 0, class: `text-sm text-muted-foreground tabular-nums` },
    Dt = { class: `space-y-2 border-l border-border pl-4` },
    Ot = { class: `flex flex-wrap items-center gap-2` },
    kt = { class: `text-xs text-muted-foreground tabular-nums` },
    At = { class: `text-sm` },
    jt = `text-[11px] font-semibold tracking-widest text-muted-foreground uppercase`,
    Mt = `rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground`,
    Nt = x({
        __name: `CustomerHistorySheet`,
        props: { url: {}, email: {}, timezone: {} },
        emits: [`close`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = Ge(n.url);
            (T(
                () => n.email,
                (e) => {
                    e === null ? i.close() : i.open(e);
                },
                { immediate: !0 },
            ),
                o(() => i.close()));
            let a = j(() => i.data.value?.timezone ?? n.timezone),
                s = j(() => i.data.value?.customer ?? null),
                l = j(() => Object.fromEntries(Qe(s.value?.paid ?? {}))),
                u = j(() => i.loading.value && i.data.value === null);
            function d(e) {
                return e.status !== `failed` && e.status !== `cancelled`
                    ? null
                    : (e.attempts[0]?.reason ?? null);
            }
            return (t, n) => (
                P(),
                m(
                    S(le),
                    {
                        open: e.email !== null,
                        'onUpdate:open': (n[2] ||= (e) => !e && r(`close`)),
                    },
                    {
                        default: c(() => [
                            E(
                                S(pe),
                                {
                                    side: `right`,
                                    class: `w-full gap-0 overflow-y-auto sm:max-w-xl`,
                                },
                                {
                                    default: c(() => [
                                        E(
                                            S(he),
                                            {
                                                class: `border-b border-border/60`,
                                            },
                                            {
                                                default: c(() => [
                                                    E(
                                                        S(ge),
                                                        {
                                                            class: `break-words`,
                                                        },
                                                        {
                                                            default: c(() => [
                                                                O(
                                                                    I(
                                                                        s.value
                                                                            ?.name ??
                                                                            e.email ??
                                                                            `Customer`,
                                                                    ),
                                                                    1,
                                                                ),
                                                            ]),
                                                            _: 1,
                                                        },
                                                    ),
                                                    E(
                                                        S(me),
                                                        { class: `break-all` },
                                                        {
                                                            default: c(() => [
                                                                O(
                                                                    I(e.email),
                                                                    1,
                                                                ),
                                                            ]),
                                                            _: 1,
                                                        },
                                                    ),
                                                ]),
                                                _: 1,
                                            },
                                        ),
                                        w(`div`, et, [
                                            u.value
                                                ? (P(),
                                                  N(`div`, tt, [
                                                      (n[3] ||= w(
                                                          `span`,
                                                          { class: `sr-only` },
                                                          `Loading history`,
                                                          -1,
                                                      )),
                                                      E(S(De), {
                                                          class: `h-16 w-full`,
                                                      }),
                                                      (P(),
                                                      N(
                                                          k,
                                                          null,
                                                          M(4, (e) =>
                                                              E(S(De), {
                                                                  key: e,
                                                                  class: `h-14 w-full`,
                                                              }),
                                                          ),
                                                          64,
                                                      )),
                                                  ]))
                                                : S(i).error.value ===
                                                    `not_enabled`
                                                  ? (P(),
                                                    N(
                                                        `p`,
                                                        {
                                                            key: 1,
                                                            class: F(Mt),
                                                        },
                                                        ` Customer details are not enabled on this deployment `,
                                                    ))
                                                  : S(i).error.value ===
                                                      `not_found`
                                                    ? (P(),
                                                      N(
                                                          `p`,
                                                          {
                                                              key: 2,
                                                              class: F(Mt),
                                                          },
                                                          ` No payments were found for this customer. `,
                                                      ))
                                                    : S(i).data.value
                                                      ? s.value
                                                          ? (P(),
                                                            N(
                                                                k,
                                                                { key: 4 },
                                                                [
                                                                    S(i).stale
                                                                        .value
                                                                        ? (P(),
                                                                          N(
                                                                              `p`,
                                                                              nt,
                                                                              [
                                                                                  (n[6] ||=
                                                                                      w(
                                                                                          `span`,
                                                                                          null,
                                                                                          `PayHub is not answering. Showing older data.`,
                                                                                          -1,
                                                                                      )),
                                                                                  E(
                                                                                      S(
                                                                                          A,
                                                                                      ),
                                                                                      {
                                                                                          size: `sm`,
                                                                                          variant: `outline`,
                                                                                          onClick:
                                                                                              (n[1] ||=
                                                                                                  (
                                                                                                      e,
                                                                                                  ) =>
                                                                                                      S(
                                                                                                          i,
                                                                                                      ).retry()),
                                                                                      },
                                                                                      {
                                                                                          default:
                                                                                              c(
                                                                                                  () => [
                                                                                                      ...(n[5] ||=
                                                                                                          [
                                                                                                              O(
                                                                                                                  ` Try again `,
                                                                                                                  -1,
                                                                                                              ),
                                                                                                          ]),
                                                                                                  ],
                                                                                              ),
                                                                                          _: 1,
                                                                                      },
                                                                                  ),
                                                                              ],
                                                                          ))
                                                                        : D(
                                                                              ``,
                                                                              !0,
                                                                          ),
                                                                    w(
                                                                        `section`,
                                                                        rt,
                                                                        [
                                                                            w(
                                                                                `h3`,
                                                                                {
                                                                                    id: `lifetime-title`,
                                                                                    class: F(
                                                                                        jt,
                                                                                    ),
                                                                                },
                                                                                ` Paid, all time `,
                                                                            ),
                                                                            E(
                                                                                Me,
                                                                                {
                                                                                    amounts:
                                                                                        l.value,
                                                                                },
                                                                                null,
                                                                                8,
                                                                                [
                                                                                    `amounts`,
                                                                                ],
                                                                            ),
                                                                            w(
                                                                                `p`,
                                                                                it,
                                                                                [
                                                                                    w(
                                                                                        `span`,
                                                                                        at,
                                                                                        I(
                                                                                            s
                                                                                                .value
                                                                                                .paymentsCount,
                                                                                        ),
                                                                                        1,
                                                                                    ),
                                                                                    O(
                                                                                        ` completed ` +
                                                                                            I(
                                                                                                s
                                                                                                    .value
                                                                                                    .paymentsCount ===
                                                                                                    1
                                                                                                    ? `payment`
                                                                                                    : `payments`,
                                                                                            ) +
                                                                                            `, all time `,
                                                                                        1,
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                            w(
                                                                                `dl`,
                                                                                ot,
                                                                                [
                                                                                    w(
                                                                                        `div`,
                                                                                        null,
                                                                                        [
                                                                                            (n[7] ||=
                                                                                                w(
                                                                                                    `dt`,
                                                                                                    {
                                                                                                        class: `text-muted-foreground`,
                                                                                                    },
                                                                                                    ` First paid `,
                                                                                                    -1,
                                                                                                )),
                                                                                            w(
                                                                                                `dd`,
                                                                                                st,
                                                                                                I(
                                                                                                    S(
                                                                                                        V,
                                                                                                    )(
                                                                                                        s
                                                                                                            .value
                                                                                                            .firstPaidAt,
                                                                                                        a.value,
                                                                                                    ),
                                                                                                ),
                                                                                                1,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                    w(
                                                                                        `div`,
                                                                                        null,
                                                                                        [
                                                                                            (n[8] ||=
                                                                                                w(
                                                                                                    `dt`,
                                                                                                    {
                                                                                                        class: `text-muted-foreground`,
                                                                                                    },
                                                                                                    `Last paid`,
                                                                                                    -1,
                                                                                                )),
                                                                                            w(
                                                                                                `dd`,
                                                                                                ct,
                                                                                                I(
                                                                                                    S(
                                                                                                        V,
                                                                                                    )(
                                                                                                        s
                                                                                                            .value
                                                                                                            .lastPaidAt,
                                                                                                        a.value,
                                                                                                    ),
                                                                                                ),
                                                                                                1,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ],
                                                                            ),
                                                                            w(
                                                                                `p`,
                                                                                lt,
                                                                                ` Times are in ` +
                                                                                    I(
                                                                                        a.value ??
                                                                                            `UTC`,
                                                                                    ) +
                                                                                    `. `,
                                                                                1,
                                                                            ),
                                                                        ],
                                                                    ),
                                                                    w(
                                                                        `section`,
                                                                        ut,
                                                                        [
                                                                            w(
                                                                                `h3`,
                                                                                {
                                                                                    id: `payments-title`,
                                                                                    class: F(
                                                                                        jt,
                                                                                    ),
                                                                                },
                                                                                ` Payments, all time, all statuses `,
                                                                            ),
                                                                            S(i)
                                                                                .data
                                                                                .value
                                                                                .paymentsTotal >
                                                                            S(i)
                                                                                .data
                                                                                .value
                                                                                .payments
                                                                                .length
                                                                                ? (P(),
                                                                                  N(
                                                                                      `p`,
                                                                                      dt,
                                                                                      ` Showing ` +
                                                                                          I(
                                                                                              S(
                                                                                                  i,
                                                                                              )
                                                                                                  .data
                                                                                                  .value
                                                                                                  .payments
                                                                                                  .length,
                                                                                          ) +
                                                                                          ` of ` +
                                                                                          I(
                                                                                              S(
                                                                                                  i,
                                                                                              )
                                                                                                  .data
                                                                                                  .value
                                                                                                  .paymentsTotal,
                                                                                          ),
                                                                                      1,
                                                                                  ))
                                                                                : D(
                                                                                      ``,
                                                                                      !0,
                                                                                  ),
                                                                            w(
                                                                                `ul`,
                                                                                ft,
                                                                                [
                                                                                    (P(
                                                                                        !0,
                                                                                    ),
                                                                                    N(
                                                                                        k,
                                                                                        null,
                                                                                        M(
                                                                                            S(
                                                                                                i,
                                                                                            )
                                                                                                .data
                                                                                                .value
                                                                                                .payments,
                                                                                            (
                                                                                                e,
                                                                                            ) => (
                                                                                                P(),
                                                                                                N(
                                                                                                    `li`,
                                                                                                    {
                                                                                                        key: e.reference,
                                                                                                        class: `rounded-lg border border-border/60`,
                                                                                                    },
                                                                                                    [
                                                                                                        E(
                                                                                                            S(
                                                                                                                Ne,
                                                                                                            ),
                                                                                                            null,
                                                                                                            {
                                                                                                                default:
                                                                                                                    c(
                                                                                                                        () => [
                                                                                                                            E(
                                                                                                                                S(
                                                                                                                                    Fe,
                                                                                                                                ),
                                                                                                                                {
                                                                                                                                    'as-child': ``,
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    default:
                                                                                                                                        c(
                                                                                                                                            () => [
                                                                                                                                                w(
                                                                                                                                                    `button`,
                                                                                                                                                    pt,
                                                                                                                                                    [
                                                                                                                                                        w(
                                                                                                                                                            `span`,
                                                                                                                                                            mt,
                                                                                                                                                            [
                                                                                                                                                                w(
                                                                                                                                                                    `span`,
                                                                                                                                                                    ht,
                                                                                                                                                                    [
                                                                                                                                                                        w(
                                                                                                                                                                            `span`,
                                                                                                                                                                            gt,
                                                                                                                                                                            I(
                                                                                                                                                                                e.reference,
                                                                                                                                                                            ),
                                                                                                                                                                            1,
                                                                                                                                                                        ),
                                                                                                                                                                        E(
                                                                                                                                                                            S(
                                                                                                                                                                                q,
                                                                                                                                                                            ),
                                                                                                                                                                            {
                                                                                                                                                                                variant:
                                                                                                                                                                                    S(
                                                                                                                                                                                        Xe,
                                                                                                                                                                                    )(
                                                                                                                                                                                        e.status,
                                                                                                                                                                                    )
                                                                                                                                                                                        .variant,
                                                                                                                                                                            },
                                                                                                                                                                            {
                                                                                                                                                                                default:
                                                                                                                                                                                    c(
                                                                                                                                                                                        () => [
                                                                                                                                                                                            O(
                                                                                                                                                                                                I(
                                                                                                                                                                                                    S(
                                                                                                                                                                                                        Xe,
                                                                                                                                                                                                    )(
                                                                                                                                                                                                        e.status,
                                                                                                                                                                                                    )
                                                                                                                                                                                                        .label,
                                                                                                                                                                                                ),
                                                                                                                                                                                                1,
                                                                                                                                                                                            ),
                                                                                                                                                                                        ],
                                                                                                                                                                                    ),
                                                                                                                                                                                _: 2,
                                                                                                                                                                            },
                                                                                                                                                                            1032,
                                                                                                                                                                            [
                                                                                                                                                                                `variant`,
                                                                                                                                                                            ],
                                                                                                                                                                        ),
                                                                                                                                                                        e.expired
                                                                                                                                                                            ? (P(),
                                                                                                                                                                              m(
                                                                                                                                                                                  S(
                                                                                                                                                                                      q,
                                                                                                                                                                                  ),
                                                                                                                                                                                  {
                                                                                                                                                                                      key: 0,
                                                                                                                                                                                      variant: `neutral`,
                                                                                                                                                                                  },
                                                                                                                                                                                  {
                                                                                                                                                                                      default:
                                                                                                                                                                                          c(
                                                                                                                                                                                              () => [
                                                                                                                                                                                                  ...(n[9] ||=
                                                                                                                                                                                                      [
                                                                                                                                                                                                          O(
                                                                                                                                                                                                              ` Expired `,
                                                                                                                                                                                                              -1,
                                                                                                                                                                                                          ),
                                                                                                                                                                                                      ]),
                                                                                                                                                                                              ],
                                                                                                                                                                                          ),
                                                                                                                                                                                      _: 1,
                                                                                                                                                                                  },
                                                                                                                                                                              ))
                                                                                                                                                                            : D(
                                                                                                                                                                                  ``,
                                                                                                                                                                                  !0,
                                                                                                                                                                              ),
                                                                                                                                                                    ],
                                                                                                                                                                ),
                                                                                                                                                                w(
                                                                                                                                                                    `span`,
                                                                                                                                                                    _t,
                                                                                                                                                                    I(
                                                                                                                                                                        [
                                                                                                                                                                            e.brand,
                                                                                                                                                                            e.provider,
                                                                                                                                                                        ]
                                                                                                                                                                            .filter(
                                                                                                                                                                                Boolean,
                                                                                                                                                                            )
                                                                                                                                                                            .join(
                                                                                                                                                                                ` · `,
                                                                                                                                                                            ) ||
                                                                                                                                                                            `—`,
                                                                                                                                                                    ),
                                                                                                                                                                    1,
                                                                                                                                                                ),
                                                                                                                                                                w(
                                                                                                                                                                    `span`,
                                                                                                                                                                    vt,
                                                                                                                                                                    [
                                                                                                                                                                        O(
                                                                                                                                                                            ` Created ` +
                                                                                                                                                                                I(
                                                                                                                                                                                    S(
                                                                                                                                                                                        V,
                                                                                                                                                                                    )(
                                                                                                                                                                                        e.createdAt,
                                                                                                                                                                                        a.value,
                                                                                                                                                                                    ),
                                                                                                                                                                                ) +
                                                                                                                                                                                ` `,
                                                                                                                                                                            1,
                                                                                                                                                                        ),
                                                                                                                                                                        e.paidAt
                                                                                                                                                                            ? (P(),
                                                                                                                                                                              N(
                                                                                                                                                                                  k,
                                                                                                                                                                                  {
                                                                                                                                                                                      key: 0,
                                                                                                                                                                                  },
                                                                                                                                                                                  [
                                                                                                                                                                                      O(
                                                                                                                                                                                          ` · Paid ` +
                                                                                                                                                                                              I(
                                                                                                                                                                                                  S(
                                                                                                                                                                                                      V,
                                                                                                                                                                                                  )(
                                                                                                                                                                                                      e.paidAt,
                                                                                                                                                                                                      a.value,
                                                                                                                                                                                                  ),
                                                                                                                                                                                              ),
                                                                                                                                                                                          1,
                                                                                                                                                                                      ),
                                                                                                                                                                                  ],
                                                                                                                                                                                  64,
                                                                                                                                                                              ))
                                                                                                                                                                            : D(
                                                                                                                                                                                  ``,
                                                                                                                                                                                  !0,
                                                                                                                                                                              ),
                                                                                                                                                                    ],
                                                                                                                                                                ),
                                                                                                                                                                d(
                                                                                                                                                                    e,
                                                                                                                                                                )
                                                                                                                                                                    ? (P(),
                                                                                                                                                                      N(
                                                                                                                                                                          `span`,
                                                                                                                                                                          yt,
                                                                                                                                                                          ` Why: ` +
                                                                                                                                                                              I(
                                                                                                                                                                                  d(
                                                                                                                                                                                      e,
                                                                                                                                                                                  ),
                                                                                                                                                                              ),
                                                                                                                                                                          1,
                                                                                                                                                                      ))
                                                                                                                                                                    : D(
                                                                                                                                                                          ``,
                                                                                                                                                                          !0,
                                                                                                                                                                      ),
                                                                                                                                                            ],
                                                                                                                                                        ),
                                                                                                                                                        w(
                                                                                                                                                            `span`,
                                                                                                                                                            bt,
                                                                                                                                                            [
                                                                                                                                                                w(
                                                                                                                                                                    `span`,
                                                                                                                                                                    xt,
                                                                                                                                                                    [
                                                                                                                                                                        w(
                                                                                                                                                                            `span`,
                                                                                                                                                                            St,
                                                                                                                                                                            I(
                                                                                                                                                                                e.currency,
                                                                                                                                                                            ),
                                                                                                                                                                            1,
                                                                                                                                                                        ),
                                                                                                                                                                        w(
                                                                                                                                                                            `span`,
                                                                                                                                                                            Ct,
                                                                                                                                                                            I(
                                                                                                                                                                                S(
                                                                                                                                                                                    B,
                                                                                                                                                                                )(
                                                                                                                                                                                    e.amount,
                                                                                                                                                                                    e.currency,
                                                                                                                                                                                )
                                                                                                                                                                                    .amount,
                                                                                                                                                                            ),
                                                                                                                                                                            1,
                                                                                                                                                                        ),
                                                                                                                                                                    ],
                                                                                                                                                                ),
                                                                                                                                                                E(
                                                                                                                                                                    S(
                                                                                                                                                                        we,
                                                                                                                                                                    ),
                                                                                                                                                                    {
                                                                                                                                                                        class: `size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180`,
                                                                                                                                                                        'aria-hidden': `true`,
                                                                                                                                                                    },
                                                                                                                                                                ),
                                                                                                                                                            ],
                                                                                                                                                        ),
                                                                                                                                                    ],
                                                                                                                                                ),
                                                                                                                                            ],
                                                                                                                                        ),
                                                                                                                                    _: 2,
                                                                                                                                },
                                                                                                                                1024,
                                                                                                                            ),
                                                                                                                            E(
                                                                                                                                S(
                                                                                                                                    Pe,
                                                                                                                                ),
                                                                                                                                null,
                                                                                                                                {
                                                                                                                                    default:
                                                                                                                                        c(
                                                                                                                                            () => [
                                                                                                                                                w(
                                                                                                                                                    `div`,
                                                                                                                                                    wt,
                                                                                                                                                    [
                                                                                                                                                        e
                                                                                                                                                            .attempts
                                                                                                                                                            .length ===
                                                                                                                                                        0
                                                                                                                                                            ? (P(),
                                                                                                                                                              N(
                                                                                                                                                                  `p`,
                                                                                                                                                                  Tt,
                                                                                                                                                                  ` No attempts recorded. `,
                                                                                                                                                              ))
                                                                                                                                                            : (P(),
                                                                                                                                                              N(
                                                                                                                                                                  k,
                                                                                                                                                                  {
                                                                                                                                                                      key: 1,
                                                                                                                                                                  },
                                                                                                                                                                  [
                                                                                                                                                                      e.attemptsTotal >
                                                                                                                                                                      e
                                                                                                                                                                          .attempts
                                                                                                                                                                          .length
                                                                                                                                                                          ? (P(),
                                                                                                                                                                            N(
                                                                                                                                                                                `p`,
                                                                                                                                                                                Et,
                                                                                                                                                                                ` Showing ` +
                                                                                                                                                                                    I(
                                                                                                                                                                                        e
                                                                                                                                                                                            .attempts
                                                                                                                                                                                            .length,
                                                                                                                                                                                    ) +
                                                                                                                                                                                    ` of ` +
                                                                                                                                                                                    I(
                                                                                                                                                                                        e.attemptsTotal,
                                                                                                                                                                                    ),
                                                                                                                                                                                1,
                                                                                                                                                                            ))
                                                                                                                                                                          : D(
                                                                                                                                                                                ``,
                                                                                                                                                                                !0,
                                                                                                                                                                            ),
                                                                                                                                                                      w(
                                                                                                                                                                          `ol`,
                                                                                                                                                                          Dt,
                                                                                                                                                                          [
                                                                                                                                                                              (P(
                                                                                                                                                                                  !0,
                                                                                                                                                                              ),
                                                                                                                                                                              N(
                                                                                                                                                                                  k,
                                                                                                                                                                                  null,
                                                                                                                                                                                  M(
                                                                                                                                                                                      e.attempts,
                                                                                                                                                                                      (
                                                                                                                                                                                          e,
                                                                                                                                                                                          t,
                                                                                                                                                                                      ) => (
                                                                                                                                                                                          P(),
                                                                                                                                                                                          N(
                                                                                                                                                                                              `li`,
                                                                                                                                                                                              {
                                                                                                                                                                                                  key: `${e.at}-${t}`,
                                                                                                                                                                                                  class: `space-y-0.5`,
                                                                                                                                                                                              },
                                                                                                                                                                                              [
                                                                                                                                                                                                  w(
                                                                                                                                                                                                      `p`,
                                                                                                                                                                                                      Ot,
                                                                                                                                                                                                      [
                                                                                                                                                                                                          E(
                                                                                                                                                                                                              S(
                                                                                                                                                                                                                  q,
                                                                                                                                                                                                              ),
                                                                                                                                                                                                              {
                                                                                                                                                                                                                  variant:
                                                                                                                                                                                                                      S(
                                                                                                                                                                                                                          Ze,
                                                                                                                                                                                                                      )(
                                                                                                                                                                                                                          e.status,
                                                                                                                                                                                                                      )
                                                                                                                                                                                                                          .variant,
                                                                                                                                                                                                              },
                                                                                                                                                                                                              {
                                                                                                                                                                                                                  default:
                                                                                                                                                                                                                      c(
                                                                                                                                                                                                                          () => [
                                                                                                                                                                                                                              O(
                                                                                                                                                                                                                                  I(
                                                                                                                                                                                                                                      S(
                                                                                                                                                                                                                                          Ze,
                                                                                                                                                                                                                                      )(
                                                                                                                                                                                                                                          e.status,
                                                                                                                                                                                                                                      )
                                                                                                                                                                                                                                          .label,
                                                                                                                                                                                                                                  ),
                                                                                                                                                                                                                                  1,
                                                                                                                                                                                                                              ),
                                                                                                                                                                                                                          ],
                                                                                                                                                                                                                      ),
                                                                                                                                                                                                                  _: 2,
                                                                                                                                                                                                              },
                                                                                                                                                                                                              1032,
                                                                                                                                                                                                              [
                                                                                                                                                                                                                  `variant`,
                                                                                                                                                                                                              ],
                                                                                                                                                                                                          ),
                                                                                                                                                                                                          w(
                                                                                                                                                                                                              `span`,
                                                                                                                                                                                                              kt,
                                                                                                                                                                                                              I(
                                                                                                                                                                                                                  S(
                                                                                                                                                                                                                      V,
                                                                                                                                                                                                                  )(
                                                                                                                                                                                                                      e.at,
                                                                                                                                                                                                                      a.value,
                                                                                                                                                                                                                  ),
                                                                                                                                                                                                              ),
                                                                                                                                                                                                              1,
                                                                                                                                                                                                          ),
                                                                                                                                                                                                      ],
                                                                                                                                                                                                  ),
                                                                                                                                                                                                  w(
                                                                                                                                                                                                      `p`,
                                                                                                                                                                                                      At,
                                                                                                                                                                                                      I(
                                                                                                                                                                                                          e.reason,
                                                                                                                                                                                                      ),
                                                                                                                                                                                                      1,
                                                                                                                                                                                                  ),
                                                                                                                                                                                              ],
                                                                                                                                                                                          )
                                                                                                                                                                                      ),
                                                                                                                                                                                  ),
                                                                                                                                                                                  128,
                                                                                                                                                                              )),
                                                                                                                                                                          ],
                                                                                                                                                                      ),
                                                                                                                                                                  ],
                                                                                                                                                                  64,
                                                                                                                                                              )),
                                                                                                                                                    ],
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
                                                                                                        ),
                                                                                                    ],
                                                                                                )
                                                                                            ),
                                                                                        ),
                                                                                        128,
                                                                                    )),
                                                                                ],
                                                                            ),
                                                                        ],
                                                                    ),
                                                                ],
                                                                64,
                                                            ))
                                                          : D(``, !0)
                                                      : (P(),
                                                        N(
                                                            `div`,
                                                            {
                                                                key: 3,
                                                                class: F([
                                                                    Mt,
                                                                    `space-y-3`,
                                                                ]),
                                                            },
                                                            [
                                                                w(
                                                                    `p`,
                                                                    null,
                                                                    I(
                                                                        S(i)
                                                                            .waiting
                                                                            .value >
                                                                            0
                                                                            ? `Too many requests. Trying again in ${S(i).waiting.value} seconds.`
                                                                            : `The history could not be loaded. PayHub is not answering.`,
                                                                    ),
                                                                    1,
                                                                ),
                                                                S(i).waiting
                                                                    .value ===
                                                                    0 &&
                                                                S(i).error.value
                                                                    ? (P(),
                                                                      m(
                                                                          S(A),
                                                                          {
                                                                              key: 0,
                                                                              size: `sm`,
                                                                              variant: `outline`,
                                                                              onClick:
                                                                                  (n[0] ||=
                                                                                      (
                                                                                          e,
                                                                                      ) =>
                                                                                          S(
                                                                                              i,
                                                                                          ).retry()),
                                                                          },
                                                                          {
                                                                              default:
                                                                                  c(
                                                                                      () => [
                                                                                          ...(n[4] ||=
                                                                                              [
                                                                                                  O(
                                                                                                      ` Try again `,
                                                                                                      -1,
                                                                                                  ),
                                                                                              ]),
                                                                                      ],
                                                                                  ),
                                                                              _: 1,
                                                                          },
                                                                      ))
                                                                    : D(``, !0),
                                                            ],
                                                            2,
                                                        )),
                                        ]),
                                    ]),
                                    _: 1,
                                },
                            ),
                        ]),
                        _: 1,
                    },
                    8,
                    [`open`],
                )
            );
        },
    }),
    Pt = 25;
function Ft(e, t) {
    let n = p(`today`),
        r = p(`all`),
        i = p(``),
        a = p(1),
        o = p(!1),
        s = Le((o, s) => {
            let c = new URLSearchParams({
                    window: n.value,
                    type: r.value,
                    page: String(a.value),
                    per_page: String(Pt),
                }),
                l = i.value.trim();
            return (
                l !== `` && c.set(`search`, l.slice(0, 100)),
                Ue(`${e}?${c.toString()}`, { signal: o, onWait: s }, t)
            );
        }),
        c;
    function l() {
        o.value && s.load();
    }
    function u() {
        o.value || ((o.value = !0), l());
    }
    function d(e, t) {
        ((n.value = e), (r.value = t), (a.value = 1), o.value ? l() : u());
    }
    function f(e) {
        ((n.value = e), (a.value = 1), l());
    }
    function m(e) {
        ((r.value = e), (a.value = 1), l());
    }
    function h(e) {
        ((i.value = e),
            clearTimeout(c),
            (c = setTimeout(() => {
                ((a.value = 1), l());
            }, 400)));
    }
    function g(e) {
        ((a.value = e), l());
    }
    function _() {
        (clearTimeout(c), s.reset());
    }
    return {
        window: n,
        type: r,
        search: i,
        page: a,
        opened: o,
        ...s,
        open: u,
        apply: d,
        setWindow: f,
        setType: m,
        setSearch: h,
        setPage: g,
        retry: l,
        dispose: _,
    };
}
var It = { id: `customers-title`, class: `m-0` },
    Lt = {
        type: `button`,
        class: `group flex w-full items-center justify-between gap-4 px-4 py-3 text-left outline-none hover:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset`,
    },
    Rt = { class: `space-y-0.5` },
    zt = { key: 0, class: `block text-sm font-normal text-muted-foreground` },
    Bt = { class: `space-y-4 border-t border-border/60 p-4` },
    Vt = { class: `flex flex-wrap items-center gap-3` },
    Ht = [`aria-pressed`, `onClick`],
    Ut = [`aria-pressed`, `onClick`],
    Wt = { class: `relative min-w-52 flex-1 sm:max-w-xs` },
    Gt = { key: 1, role: `status`, class: `text-sm text-muted-foreground` },
    Kt = { key: 2, class: `space-y-2`, 'aria-busy': `true` },
    qt = [`aria-busy`],
    Jt = { class: `text-sm text-muted-foreground tabular-nums` },
    Yt = { class: `font-semibold text-foreground` },
    Xt = { class: `overflow-x-auto rounded-lg border border-border/60` },
    Zt = [`aria-label`, `onClick`],
    Qt = { key: 0, class: `text-muted-foreground` },
    $t = {
        class: `mr-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase`,
    },
    en = {
        key: 0,
        'aria-label': `Customer pages`,
        class: `flex flex-wrap items-center justify-between gap-2`,
    },
    tn = { class: `text-sm text-muted-foreground tabular-nums` },
    nn = { class: `flex flex-wrap items-center gap-1` },
    rn = { key: 0, class: `px-1 text-muted-foreground`, 'aria-hidden': `true` },
    an = `text-[11px] font-semibold tracking-widest text-muted-foreground uppercase`,
    on = `rounded-lg px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-linear-to-br aria-pressed:from-brand-from aria-pressed:to-brand-to aria-pressed:text-white aria-pressed:shadow-sm`,
    sn = `inline-flex max-w-full gap-0.5 overflow-x-auto rounded-xl border border-border bg-card p-1 shadow-sm`,
    cn = `rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground`,
    ln = `flex flex-wrap items-center gap-3 rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning ring-1 ring-warning-border ring-inset`,
    un = x({
        __name: `CustomersCard`,
        props: { url: {} },
        setup(e, { expose: t }) {
            let n = Ft(e.url),
                r = p(!0),
                i = p(null),
                a = j(() => n.data.value?.meta ?? null),
                s = j(() => n.data.value?.timezone ?? null),
                u = j(() =>
                    a.value ? $e(a.value.page, a.value.lastPage) : [],
                ),
                f = j(() => n.loading.value && !n.data.value);
            function h(e) {
                ((r.value = e), e && n.open());
            }
            function g(e, t) {
                ((r.value = !0), n.apply(e, t));
            }
            return (
                t({ show: g }),
                d(() => n.open()),
                o(() => n.dispose()),
                (t, o) => (
                    P(),
                    m(
                        S(Ne),
                        {
                            as: `section`,
                            open: r.value,
                            class: `overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm`,
                            'aria-labelledby': `customers-title`,
                            'onUpdate:open': h,
                        },
                        {
                            default: c(() => [
                                w(`h2`, It, [
                                    E(
                                        S(Fe),
                                        { 'as-child': `` },
                                        {
                                            default: c(() => [
                                                w(`button`, Lt, [
                                                    w(`span`, Rt, [
                                                        w(
                                                            `span`,
                                                            {
                                                                class: F([
                                                                    an,
                                                                    `block`,
                                                                ]),
                                                            },
                                                            `Customers`,
                                                            2,
                                                        ),
                                                        r.value
                                                            ? D(``, !0)
                                                            : (P(),
                                                              N(
                                                                  `span`,
                                                                  zt,
                                                                  ` Open to see who paid, and each customer's history. `,
                                                              )),
                                                    ]),
                                                    E(S(we), {
                                                        class: `size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180`,
                                                        'aria-hidden': `true`,
                                                    }),
                                                ]),
                                            ]),
                                            _: 1,
                                        },
                                    ),
                                ]),
                                E(S(Pe), null, {
                                    default: c(() => [
                                        w(`div`, Bt, [
                                            w(`div`, Vt, [
                                                w(
                                                    `div`,
                                                    {
                                                        role: `group`,
                                                        'aria-label': `Window`,
                                                        class: F(sn),
                                                    },
                                                    [
                                                        (P(!0),
                                                        N(
                                                            k,
                                                            null,
                                                            M(
                                                                S(Ke),
                                                                (e) => (
                                                                    P(),
                                                                    N(
                                                                        `button`,
                                                                        {
                                                                            key: e.key,
                                                                            type: `button`,
                                                                            'aria-pressed':
                                                                                S(
                                                                                    n,
                                                                                )
                                                                                    .window
                                                                                    .value ===
                                                                                e.key,
                                                                            class: F(
                                                                                on,
                                                                            ),
                                                                            onClick:
                                                                                (
                                                                                    t,
                                                                                ) =>
                                                                                    S(
                                                                                        n,
                                                                                    ).setWindow(
                                                                                        e.key,
                                                                                    ),
                                                                        },
                                                                        I(
                                                                            e.label,
                                                                        ),
                                                                        9,
                                                                        Ht,
                                                                    )
                                                                ),
                                                            ),
                                                            128,
                                                        )),
                                                    ],
                                                ),
                                                w(
                                                    `div`,
                                                    {
                                                        role: `group`,
                                                        'aria-label': `Customer type`,
                                                        class: F(sn),
                                                    },
                                                    [
                                                        (P(!0),
                                                        N(
                                                            k,
                                                            null,
                                                            M(
                                                                S(qe),
                                                                (e) => (
                                                                    P(),
                                                                    N(
                                                                        `button`,
                                                                        {
                                                                            key: e.key,
                                                                            type: `button`,
                                                                            'aria-pressed':
                                                                                S(
                                                                                    n,
                                                                                )
                                                                                    .type
                                                                                    .value ===
                                                                                e.key,
                                                                            class: F(
                                                                                on,
                                                                            ),
                                                                            onClick:
                                                                                (
                                                                                    t,
                                                                                ) =>
                                                                                    S(
                                                                                        n,
                                                                                    ).setType(
                                                                                        e.key,
                                                                                    ),
                                                                        },
                                                                        I(
                                                                            e.label,
                                                                        ),
                                                                        9,
                                                                        Ut,
                                                                    )
                                                                ),
                                                            ),
                                                            128,
                                                        )),
                                                    ],
                                                ),
                                                w(`div`, Wt, [
                                                    E(S(Ee), {
                                                        class: `pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground`,
                                                        'aria-hidden': `true`,
                                                    }),
                                                    E(
                                                        S(ce),
                                                        {
                                                            'model-value':
                                                                S(n).search
                                                                    .value,
                                                            type: `search`,
                                                            maxlength: `100`,
                                                            placeholder: `Search email or name`,
                                                            'aria-label': `Search customers by email or name`,
                                                            class: `pl-9`,
                                                            'onUpdate:modelValue':
                                                                (o[0] ||= (e) =>
                                                                    S(
                                                                        n,
                                                                    ).setSearch(
                                                                        String(
                                                                            e,
                                                                        ),
                                                                    )),
                                                        },
                                                        null,
                                                        8,
                                                        [`model-value`],
                                                    ),
                                                ]),
                                            ]),
                                            S(n).stale.value
                                                ? (P(),
                                                  N(
                                                      `p`,
                                                      {
                                                          key: 0,
                                                          role: `status`,
                                                          class: F(ln),
                                                      },
                                                      [
                                                          w(
                                                              `span`,
                                                              null,
                                                              I(
                                                                  S(n).error
                                                                      .value ===
                                                                      `rate_limited`
                                                                      ? `PayHub asked us to slow down.`
                                                                      : `PayHub is not answering.`,
                                                              ) +
                                                                  ` Showing older data. `,
                                                              1,
                                                          ),
                                                          E(
                                                              S(A),
                                                              {
                                                                  size: `sm`,
                                                                  variant: `outline`,
                                                                  onClick:
                                                                      (o[1] ||=
                                                                          (e) =>
                                                                              S(
                                                                                  n,
                                                                              ).retry()),
                                                              },
                                                              {
                                                                  default: c(
                                                                      () => [
                                                                          ...(o[6] ||=
                                                                              [
                                                                                  O(
                                                                                      ` Try again `,
                                                                                      -1,
                                                                                  ),
                                                                              ]),
                                                                      ],
                                                                  ),
                                                                  _: 1,
                                                              },
                                                          ),
                                                      ],
                                                  ))
                                                : D(``, !0),
                                            S(n).waiting.value > 0
                                                ? (P(),
                                                  N(
                                                      `p`,
                                                      Gt,
                                                      ` Too many requests. Trying again in ` +
                                                          I(
                                                              S(n).waiting
                                                                  .value,
                                                          ) +
                                                          ` ` +
                                                          I(
                                                              S(n).waiting
                                                                  .value === 1
                                                                  ? `second`
                                                                  : `seconds`,
                                                          ) +
                                                          `. `,
                                                      1,
                                                  ))
                                                : D(``, !0),
                                            f.value
                                                ? (P(),
                                                  N(`div`, Kt, [
                                                      (o[7] ||= w(
                                                          `span`,
                                                          { class: `sr-only` },
                                                          `Loading customers`,
                                                          -1,
                                                      )),
                                                      (P(),
                                                      N(
                                                          k,
                                                          null,
                                                          M(6, (e) =>
                                                              E(S(De), {
                                                                  key: e,
                                                                  class: `h-10 w-full`,
                                                              }),
                                                          ),
                                                          64,
                                                      )),
                                                  ]))
                                                : S(n).error.value ===
                                                    `not_enabled`
                                                  ? (P(),
                                                    N(
                                                        `p`,
                                                        {
                                                            key: 3,
                                                            class: F(cn),
                                                        },
                                                        ` Customer details are not enabled on this deployment `,
                                                    ))
                                                  : S(n).data.value
                                                    ? S(n).data.value.rows
                                                          .length === 0
                                                        ? (P(),
                                                          N(
                                                              `p`,
                                                              {
                                                                  key: 5,
                                                                  class: F(cn),
                                                              },
                                                              ` No customers in this window `,
                                                          ))
                                                        : (P(),
                                                          N(
                                                              `div`,
                                                              {
                                                                  key: 6,
                                                                  class: F([
                                                                      `space-y-3 transition-opacity`,
                                                                      S(n)
                                                                          .loading
                                                                          .value &&
                                                                          `opacity-60`,
                                                                  ]),
                                                                  'aria-busy':
                                                                      S(n)
                                                                          .loading
                                                                          .value,
                                                              },
                                                              [
                                                                  w(`p`, Jt, [
                                                                      w(
                                                                          `span`,
                                                                          Yt,
                                                                          I(
                                                                              a
                                                                                  .value
                                                                                  ?.total,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      O(
                                                                          ` ` +
                                                                              I(
                                                                                  a
                                                                                      .value
                                                                                      ?.total ===
                                                                                      1
                                                                                      ? `customer`
                                                                                      : `customers`,
                                                                              ),
                                                                          1,
                                                                      ),
                                                                  ]),
                                                                  w(`div`, Xt, [
                                                                      E(
                                                                          S(G),
                                                                          null,
                                                                          {
                                                                              default:
                                                                                  c(
                                                                                      () => [
                                                                                          E(
                                                                                              S(
                                                                                                  Y,
                                                                                              ),
                                                                                              {
                                                                                                  class: `sr-only`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      c(
                                                                                                          () => [
                                                                                                              O(
                                                                                                                  ` Customers who paid in the chosen window. Paid payments counts completed payments paid inside that window. Times are in ` +
                                                                                                                      I(
                                                                                                                          s.value ??
                                                                                                                              `UTC`,
                                                                                                                      ) +
                                                                                                                      `. `,
                                                                                                                  1,
                                                                                                              ),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 1,
                                                                                              },
                                                                                          ),
                                                                                          E(
                                                                                              S(
                                                                                                  W,
                                                                                              ),
                                                                                              {
                                                                                                  class: `bg-muted/40`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      c(
                                                                                                          () => [
                                                                                                              E(
                                                                                                                  S(
                                                                                                                      J,
                                                                                                                  ),
                                                                                                                  {
                                                                                                                      class: `hover:bg-transparent`,
                                                                                                                  },
                                                                                                                  {
                                                                                                                      default:
                                                                                                                          c(
                                                                                                                              () => [
                                                                                                                                  E(
                                                                                                                                      S(
                                                                                                                                          K,
                                                                                                                                      ),
                                                                                                                                      {
                                                                                                                                          scope: `col`,
                                                                                                                                          class: `px-4`,
                                                                                                                                      },
                                                                                                                                      {
                                                                                                                                          default:
                                                                                                                                              c(
                                                                                                                                                  () => [
                                                                                                                                                      ...(o[9] ||=
                                                                                                                                                          [
                                                                                                                                                              O(
                                                                                                                                                                  `Email`,
                                                                                                                                                                  -1,
                                                                                                                                                              ),
                                                                                                                                                          ]),
                                                                                                                                                  ],
                                                                                                                                              ),
                                                                                                                                          _: 1,
                                                                                                                                      },
                                                                                                                                  ),
                                                                                                                                  E(
                                                                                                                                      S(
                                                                                                                                          K,
                                                                                                                                      ),
                                                                                                                                      {
                                                                                                                                          scope: `col`,
                                                                                                                                          class: `px-4`,
                                                                                                                                      },
                                                                                                                                      {
                                                                                                                                          default:
                                                                                                                                              c(
                                                                                                                                                  () => [
                                                                                                                                                      ...(o[10] ||=
                                                                                                                                                          [
                                                                                                                                                              O(
                                                                                                                                                                  `Name`,
                                                                                                                                                                  -1,
                                                                                                                                                              ),
                                                                                                                                                          ]),
                                                                                                                                                  ],
                                                                                                                                              ),
                                                                                                                                          _: 1,
                                                                                                                                      },
                                                                                                                                  ),
                                                                                                                                  E(
                                                                                                                                      S(
                                                                                                                                          K,
                                                                                                                                      ),
                                                                                                                                      {
                                                                                                                                          scope: `col`,
                                                                                                                                          class: `px-4`,
                                                                                                                                      },
                                                                                                                                      {
                                                                                                                                          default:
                                                                                                                                              c(
                                                                                                                                                  () => [
                                                                                                                                                      ...(o[11] ||=
                                                                                                                                                          [
                                                                                                                                                              O(
                                                                                                                                                                  `Type`,
                                                                                                                                                                  -1,
                                                                                                                                                              ),
                                                                                                                                                          ]),
                                                                                                                                                  ],
                                                                                                                                              ),
                                                                                                                                          _: 1,
                                                                                                                                      },
                                                                                                                                  ),
                                                                                                                                  E(
                                                                                                                                      S(
                                                                                                                                          K,
                                                                                                                                      ),
                                                                                                                                      {
                                                                                                                                          scope: `col`,
                                                                                                                                          class: `px-4 text-right`,
                                                                                                                                      },
                                                                                                                                      {
                                                                                                                                          default:
                                                                                                                                              c(
                                                                                                                                                  () => [
                                                                                                                                                      ...(o[12] ||=
                                                                                                                                                          [
                                                                                                                                                              O(
                                                                                                                                                                  `Paid payments`,
                                                                                                                                                                  -1,
                                                                                                                                                              ),
                                                                                                                                                          ]),
                                                                                                                                                  ],
                                                                                                                                              ),
                                                                                                                                          _: 1,
                                                                                                                                      },
                                                                                                                                  ),
                                                                                                                                  E(
                                                                                                                                      S(
                                                                                                                                          K,
                                                                                                                                      ),
                                                                                                                                      {
                                                                                                                                          scope: `col`,
                                                                                                                                          class: `px-4`,
                                                                                                                                      },
                                                                                                                                      {
                                                                                                                                          default:
                                                                                                                                              c(
                                                                                                                                                  () => [
                                                                                                                                                      ...(o[13] ||=
                                                                                                                                                          [
                                                                                                                                                              O(
                                                                                                                                                                  `Paid`,
                                                                                                                                                                  -1,
                                                                                                                                                              ),
                                                                                                                                                          ]),
                                                                                                                                                  ],
                                                                                                                                              ),
                                                                                                                                          _: 1,
                                                                                                                                      },
                                                                                                                                  ),
                                                                                                                                  E(
                                                                                                                                      S(
                                                                                                                                          K,
                                                                                                                                      ),
                                                                                                                                      {
                                                                                                                                          scope: `col`,
                                                                                                                                          class: `px-4`,
                                                                                                                                      },
                                                                                                                                      {
                                                                                                                                          default:
                                                                                                                                              c(
                                                                                                                                                  () => [
                                                                                                                                                      O(
                                                                                                                                                          ` Last paid (` +
                                                                                                                                                              I(
                                                                                                                                                                  s.value ??
                                                                                                                                                                      `UTC`,
                                                                                                                                                              ) +
                                                                                                                                                              `) `,
                                                                                                                                                          1,
                                                                                                                                                      ),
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
                                                                                              },
                                                                                          ),
                                                                                          E(
                                                                                              S(
                                                                                                  H,
                                                                                              ),
                                                                                              null,
                                                                                              {
                                                                                                  default:
                                                                                                      c(
                                                                                                          () => [
                                                                                                              (P(
                                                                                                                  !0,
                                                                                                              ),
                                                                                                              N(
                                                                                                                  k,
                                                                                                                  null,
                                                                                                                  M(
                                                                                                                      S(
                                                                                                                          n,
                                                                                                                      )
                                                                                                                          .data
                                                                                                                          .value
                                                                                                                          .rows,
                                                                                                                      (
                                                                                                                          e,
                                                                                                                      ) => (
                                                                                                                          P(),
                                                                                                                          m(
                                                                                                                              S(
                                                                                                                                  J,
                                                                                                                              ),
                                                                                                                              {
                                                                                                                                  key: e.email,
                                                                                                                                  class: `cursor-pointer`,
                                                                                                                                  onClick:
                                                                                                                                      (
                                                                                                                                          t,
                                                                                                                                      ) =>
                                                                                                                                          (i.value =
                                                                                                                                              e.email),
                                                                                                                              },
                                                                                                                              {
                                                                                                                                  default:
                                                                                                                                      c(
                                                                                                                                          () => [
                                                                                                                                              E(
                                                                                                                                                  S(
                                                                                                                                                      U,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-sm font-medium`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  w(
                                                                                                                                                                      `button`,
                                                                                                                                                                      {
                                                                                                                                                                          type: `button`,
                                                                                                                                                                          class: `rounded-sm text-left underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring`,
                                                                                                                                                                          'aria-label': `Open history of ${e.email}`,
                                                                                                                                                                          onClick:
                                                                                                                                                                              l(
                                                                                                                                                                                  (
                                                                                                                                                                                      t,
                                                                                                                                                                                  ) =>
                                                                                                                                                                                      (i.value =
                                                                                                                                                                                          e.email),
                                                                                                                                                                                  [
                                                                                                                                                                                      `stop`,
                                                                                                                                                                                  ],
                                                                                                                                                                              ),
                                                                                                                                                                      },
                                                                                                                                                                      I(
                                                                                                                                                                          e.email,
                                                                                                                                                                      ),
                                                                                                                                                                      9,
                                                                                                                                                                      Zt,
                                                                                                                                                                  ),
                                                                                                                                                              ],
                                                                                                                                                          ),
                                                                                                                                                      _: 2,
                                                                                                                                                  },
                                                                                                                                                  1024,
                                                                                                                                              ),
                                                                                                                                              E(
                                                                                                                                                  S(
                                                                                                                                                      U,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-sm`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  O(
                                                                                                                                                                      I(
                                                                                                                                                                          e.name ??
                                                                                                                                                                              `—`,
                                                                                                                                                                      ),
                                                                                                                                                                      1,
                                                                                                                                                                  ),
                                                                                                                                                              ],
                                                                                                                                                          ),
                                                                                                                                                      _: 2,
                                                                                                                                                  },
                                                                                                                                                  1024,
                                                                                                                                              ),
                                                                                                                                              E(
                                                                                                                                                  S(
                                                                                                                                                      U,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  E(
                                                                                                                                                                      S(
                                                                                                                                                                          q,
                                                                                                                                                                      ),
                                                                                                                                                                      {
                                                                                                                                                                          variant:
                                                                                                                                                                              e.isNew
                                                                                                                                                                                  ? `default`
                                                                                                                                                                                  : `secondary`,
                                                                                                                                                                      },
                                                                                                                                                                      {
                                                                                                                                                                          default:
                                                                                                                                                                              c(
                                                                                                                                                                                  () => [
                                                                                                                                                                                      O(
                                                                                                                                                                                          I(
                                                                                                                                                                                              e.isNew
                                                                                                                                                                                                  ? `New`
                                                                                                                                                                                                  : `Existing`,
                                                                                                                                                                                          ),
                                                                                                                                                                                          1,
                                                                                                                                                                                      ),
                                                                                                                                                                                  ],
                                                                                                                                                                              ),
                                                                                                                                                                          _: 2,
                                                                                                                                                                      },
                                                                                                                                                                      1032,
                                                                                                                                                                      [
                                                                                                                                                                          `variant`,
                                                                                                                                                                      ],
                                                                                                                                                                  ),
                                                                                                                                                              ],
                                                                                                                                                          ),
                                                                                                                                                      _: 2,
                                                                                                                                                  },
                                                                                                                                                  1024,
                                                                                                                                              ),
                                                                                                                                              E(
                                                                                                                                                  S(
                                                                                                                                                      U,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-right text-sm tabular-nums`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  O(
                                                                                                                                                                      I(
                                                                                                                                                                          e.paymentsCount,
                                                                                                                                                                      ),
                                                                                                                                                                      1,
                                                                                                                                                                  ),
                                                                                                                                                              ],
                                                                                                                                                          ),
                                                                                                                                                      _: 2,
                                                                                                                                                  },
                                                                                                                                                  1024,
                                                                                                                                              ),
                                                                                                                                              E(
                                                                                                                                                  S(
                                                                                                                                                      U,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-sm tabular-nums`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  S(
                                                                                                                                                                      Qe,
                                                                                                                                                                  )(
                                                                                                                                                                      e.paid,
                                                                                                                                                                  )
                                                                                                                                                                      .length ===
                                                                                                                                                                  0
                                                                                                                                                                      ? (P(),
                                                                                                                                                                        N(
                                                                                                                                                                            `span`,
                                                                                                                                                                            Qt,
                                                                                                                                                                            `—`,
                                                                                                                                                                        ))
                                                                                                                                                                      : D(
                                                                                                                                                                            ``,
                                                                                                                                                                            !0,
                                                                                                                                                                        ),
                                                                                                                                                                  (P(
                                                                                                                                                                      !0,
                                                                                                                                                                  ),
                                                                                                                                                                  N(
                                                                                                                                                                      k,
                                                                                                                                                                      null,
                                                                                                                                                                      M(
                                                                                                                                                                          S(
                                                                                                                                                                              Qe,
                                                                                                                                                                          )(
                                                                                                                                                                              e.paid,
                                                                                                                                                                          ),
                                                                                                                                                                          ([
                                                                                                                                                                              e,
                                                                                                                                                                              t,
                                                                                                                                                                          ]) => (
                                                                                                                                                                              P(),
                                                                                                                                                                              N(
                                                                                                                                                                                  `span`,
                                                                                                                                                                                  {
                                                                                                                                                                                      key: e,
                                                                                                                                                                                      class: `block`,
                                                                                                                                                                                  },
                                                                                                                                                                                  [
                                                                                                                                                                                      w(
                                                                                                                                                                                          `span`,
                                                                                                                                                                                          $t,
                                                                                                                                                                                          I(
                                                                                                                                                                                              e,
                                                                                                                                                                                          ),
                                                                                                                                                                                          1,
                                                                                                                                                                                      ),
                                                                                                                                                                                      O(
                                                                                                                                                                                          I(
                                                                                                                                                                                              S(
                                                                                                                                                                                                  B,
                                                                                                                                                                                              )(
                                                                                                                                                                                                  t,
                                                                                                                                                                                                  e,
                                                                                                                                                                                              )
                                                                                                                                                                                                  .amount,
                                                                                                                                                                                          ),
                                                                                                                                                                                          1,
                                                                                                                                                                                      ),
                                                                                                                                                                                  ],
                                                                                                                                                                              )
                                                                                                                                                                          ),
                                                                                                                                                                      ),
                                                                                                                                                                      128,
                                                                                                                                                                  )),
                                                                                                                                                              ],
                                                                                                                                                          ),
                                                                                                                                                      _: 2,
                                                                                                                                                  },
                                                                                                                                                  1024,
                                                                                                                                              ),
                                                                                                                                              E(
                                                                                                                                                  S(
                                                                                                                                                      U,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-sm whitespace-normal tabular-nums`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  O(
                                                                                                                                                                      I(
                                                                                                                                                                          S(
                                                                                                                                                                              V,
                                                                                                                                                                          )(
                                                                                                                                                                              e.lastPaidAt,
                                                                                                                                                                              s.value,
                                                                                                                                                                          ),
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
                                                                                                                              1032,
                                                                                                                              [
                                                                                                                                  `onClick`,
                                                                                                                              ],
                                                                                                                          )
                                                                                                                      ),
                                                                                                                  ),
                                                                                                                  128,
                                                                                                              )),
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
                                                                  ]),
                                                                  a.value &&
                                                                  a.value
                                                                      .lastPage >
                                                                      1
                                                                      ? (P(),
                                                                        N(
                                                                            `nav`,
                                                                            en,
                                                                            [
                                                                                w(
                                                                                    `p`,
                                                                                    tn,
                                                                                    ` Page ` +
                                                                                        I(
                                                                                            a
                                                                                                .value
                                                                                                .page,
                                                                                        ) +
                                                                                        ` of ` +
                                                                                        I(
                                                                                            a
                                                                                                .value
                                                                                                .lastPage,
                                                                                        ),
                                                                                    1,
                                                                                ),
                                                                                w(
                                                                                    `div`,
                                                                                    nn,
                                                                                    [
                                                                                        E(
                                                                                            S(
                                                                                                A,
                                                                                            ),
                                                                                            {
                                                                                                size: `sm`,
                                                                                                variant: `outline`,
                                                                                                disabled:
                                                                                                    a
                                                                                                        .value
                                                                                                        .page <=
                                                                                                        1 ||
                                                                                                    S(
                                                                                                        n,
                                                                                                    )
                                                                                                        .loading
                                                                                                        .value,
                                                                                                onClick:
                                                                                                    (o[3] ||=
                                                                                                        (
                                                                                                            e,
                                                                                                        ) =>
                                                                                                            S(
                                                                                                                n,
                                                                                                            ).setPage(
                                                                                                                a
                                                                                                                    .value
                                                                                                                    .page -
                                                                                                                    1,
                                                                                                            )),
                                                                                            },
                                                                                            {
                                                                                                default:
                                                                                                    c(
                                                                                                        () => [
                                                                                                            ...(o[14] ||=
                                                                                                                [
                                                                                                                    O(
                                                                                                                        ` Previous `,
                                                                                                                        -1,
                                                                                                                    ),
                                                                                                                ]),
                                                                                                        ],
                                                                                                    ),
                                                                                                _: 1,
                                                                                            },
                                                                                            8,
                                                                                            [
                                                                                                `disabled`,
                                                                                            ],
                                                                                        ),
                                                                                        (P(
                                                                                            !0,
                                                                                        ),
                                                                                        N(
                                                                                            k,
                                                                                            null,
                                                                                            M(
                                                                                                u.value,
                                                                                                (
                                                                                                    e,
                                                                                                    t,
                                                                                                ) => (
                                                                                                    P(),
                                                                                                    N(
                                                                                                        k,
                                                                                                        {
                                                                                                            key: `${e}-${t}`,
                                                                                                        },
                                                                                                        [
                                                                                                            e ===
                                                                                                            null
                                                                                                                ? (P(),
                                                                                                                  N(
                                                                                                                      `span`,
                                                                                                                      rn,
                                                                                                                      `…`,
                                                                                                                  ))
                                                                                                                : (P(),
                                                                                                                  m(
                                                                                                                      S(
                                                                                                                          A,
                                                                                                                      ),
                                                                                                                      {
                                                                                                                          key: 1,
                                                                                                                          size: `sm`,
                                                                                                                          variant:
                                                                                                                              e ===
                                                                                                                              a
                                                                                                                                  .value
                                                                                                                                  .page
                                                                                                                                  ? `default`
                                                                                                                                  : `outline`,
                                                                                                                          'aria-current':
                                                                                                                              e ===
                                                                                                                              a
                                                                                                                                  .value
                                                                                                                                  .page
                                                                                                                                  ? `page`
                                                                                                                                  : void 0,
                                                                                                                          disabled:
                                                                                                                              S(
                                                                                                                                  n,
                                                                                                                              )
                                                                                                                                  .loading
                                                                                                                                  .value,
                                                                                                                          onClick:
                                                                                                                              (
                                                                                                                                  t,
                                                                                                                              ) =>
                                                                                                                                  S(
                                                                                                                                      n,
                                                                                                                                  ).setPage(
                                                                                                                                      e,
                                                                                                                                  ),
                                                                                                                      },
                                                                                                                      {
                                                                                                                          default:
                                                                                                                              c(
                                                                                                                                  () => [
                                                                                                                                      O(
                                                                                                                                          I(
                                                                                                                                              e,
                                                                                                                                          ),
                                                                                                                                          1,
                                                                                                                                      ),
                                                                                                                                  ],
                                                                                                                              ),
                                                                                                                          _: 2,
                                                                                                                      },
                                                                                                                      1032,
                                                                                                                      [
                                                                                                                          `variant`,
                                                                                                                          `aria-current`,
                                                                                                                          `disabled`,
                                                                                                                          `onClick`,
                                                                                                                      ],
                                                                                                                  )),
                                                                                                        ],
                                                                                                        64,
                                                                                                    )
                                                                                                ),
                                                                                            ),
                                                                                            128,
                                                                                        )),
                                                                                        E(
                                                                                            S(
                                                                                                A,
                                                                                            ),
                                                                                            {
                                                                                                size: `sm`,
                                                                                                variant: `outline`,
                                                                                                disabled:
                                                                                                    a
                                                                                                        .value
                                                                                                        .page >=
                                                                                                        a
                                                                                                            .value
                                                                                                            .lastPage ||
                                                                                                    S(
                                                                                                        n,
                                                                                                    )
                                                                                                        .loading
                                                                                                        .value,
                                                                                                onClick:
                                                                                                    (o[4] ||=
                                                                                                        (
                                                                                                            e,
                                                                                                        ) =>
                                                                                                            S(
                                                                                                                n,
                                                                                                            ).setPage(
                                                                                                                a
                                                                                                                    .value
                                                                                                                    .page +
                                                                                                                    1,
                                                                                                            )),
                                                                                            },
                                                                                            {
                                                                                                default:
                                                                                                    c(
                                                                                                        () => [
                                                                                                            ...(o[15] ||=
                                                                                                                [
                                                                                                                    O(
                                                                                                                        ` Next `,
                                                                                                                        -1,
                                                                                                                    ),
                                                                                                                ]),
                                                                                                        ],
                                                                                                    ),
                                                                                                _: 1,
                                                                                            },
                                                                                            8,
                                                                                            [
                                                                                                `disabled`,
                                                                                            ],
                                                                                        ),
                                                                                    ],
                                                                                ),
                                                                            ],
                                                                        ))
                                                                      : D(
                                                                            ``,
                                                                            !0,
                                                                        ),
                                                              ],
                                                              10,
                                                              qt,
                                                          ))
                                                    : (P(),
                                                      N(
                                                          `div`,
                                                          {
                                                              key: 4,
                                                              class: F([
                                                                  cn,
                                                                  `space-y-3`,
                                                              ]),
                                                          },
                                                          [
                                                              w(
                                                                  `p`,
                                                                  null,
                                                                  I(
                                                                      S(n).error
                                                                          .value ===
                                                                          `invalid`
                                                                          ? `PayHub did not accept that search. Change it and try again.`
                                                                          : S(n)
                                                                                  .error
                                                                                  .value
                                                                            ? `Customers could not be loaded. PayHub is not answering.`
                                                                            : `Loading customers`,
                                                                  ),
                                                                  1,
                                                              ),
                                                              S(n).error
                                                                  .value &&
                                                              S(n).error
                                                                  .value !==
                                                                  `invalid`
                                                                  ? (P(),
                                                                    m(
                                                                        S(A),
                                                                        {
                                                                            key: 0,
                                                                            size: `sm`,
                                                                            variant: `outline`,
                                                                            onClick:
                                                                                (o[2] ||=
                                                                                    (
                                                                                        e,
                                                                                    ) =>
                                                                                        S(
                                                                                            n,
                                                                                        ).retry()),
                                                                        },
                                                                        {
                                                                            default:
                                                                                c(
                                                                                    () => [
                                                                                        ...(o[8] ||=
                                                                                            [
                                                                                                O(
                                                                                                    ` Try again `,
                                                                                                    -1,
                                                                                                ),
                                                                                            ]),
                                                                                    ],
                                                                                ),
                                                                            _: 1,
                                                                        },
                                                                    ))
                                                                  : D(``, !0),
                                                          ],
                                                          2,
                                                      )),
                                        ]),
                                    ]),
                                    _: 1,
                                }),
                                E(
                                    Nt,
                                    {
                                        url: `${e.url}/history`,
                                        email: i.value,
                                        timezone: s.value,
                                        onClose: (o[5] ||= (e) =>
                                            (i.value = null)),
                                    },
                                    null,
                                    8,
                                    [`url`, `email`, `timezone`],
                                ),
                            ]),
                            _: 1,
                        },
                        8,
                        [`open`],
                    )
                )
            );
        },
    }),
    dn = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    fn = { class: `space-y-2.5` },
    pn = {
        class: `flex flex-wrap items-center justify-between gap-x-4 gap-y-3`,
    },
    mn = { class: `flex min-w-0 flex-wrap items-center gap-3` },
    hn = {
        class: `text-3xl leading-tight font-bold tracking-tight break-words`,
    },
    gn = {
        key: 0,
        role: `group`,
        'aria-label': `Period`,
        class: `inline-flex w-full max-w-full gap-0.5 overflow-x-auto rounded-xl border border-border bg-card p-1 shadow-sm sm:w-auto`,
    },
    _n = [`aria-pressed`, `onClick`],
    vn = {
        class: `flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground`,
    },
    yn = [`href`, `aria-label`],
    bn = {
        key: 0,
        class: `size-1 rounded-full bg-border`,
        'aria-hidden': `true`,
    },
    xn = {
        key: 0,
        class: `rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground`,
    },
    Sn = { class: `grid gap-4 md:grid-cols-[1.5fr_1fr_1fr]` },
    Cn = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `paid-title`,
    },
    wn = { key: 0, class: `text-sm text-muted-foreground` },
    Tn = { key: 1, class: `divide-y divide-border/50` },
    En = {
        class: `w-9 shrink-0 text-xs font-semibold tracking-wider text-muted-foreground uppercase`,
    },
    Dn = {
        class: `mr-auto text-2xl font-semibold tracking-tight tabular-nums`,
    },
    On = { class: `text-xs text-muted-foreground tabular-nums` },
    kn = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `links-title`,
    },
    An = { class: `text-4xl font-semibold tracking-tight tabular-nums` },
    jn = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `attention-title`,
    },
    Mn = { class: `text-4xl font-semibold tracking-tight tabular-nums` },
    Nn = { class: `flex flex-wrap gap-2` },
    Pn = { key: 1, class: `flex items-center gap-3` },
    Fn = {
        class: `flex size-11 shrink-0 items-center justify-center rounded-full bg-success-soft ring-1 ring-success-border ring-inset`,
    },
    In = { class: `grid gap-4 lg:grid-cols-[1fr_1.25fr]` },
    Ln = {
        class: `space-y-4 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `outcomes-title`,
    },
    Rn = {
        class: `flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-muted`,
        'aria-hidden': `true`,
    },
    zn = { class: `divide-y divide-border/50` },
    Bn = { class: `text-sm` },
    Vn = { class: `text-base font-semibold tabular-nums` },
    Hn = { class: `text-right text-xs text-muted-foreground tabular-nums` },
    Un = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `compare-title`,
    },
    Wn = { class: `overflow-x-auto` },
    Gn = { id: `pulls-title`, class: `m-0` },
    Kn = {
        type: `button`,
        class: `group flex w-full items-center justify-between gap-4 px-4 py-3 text-left outline-none hover:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset`,
    },
    qn = { class: `space-y-0.5` },
    Jn = { key: 0, class: `block text-sm font-normal text-muted-foreground` },
    Yn = { class: `overflow-x-auto border-t border-border/60` },
    Xn = {
        class: `inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-semibold text-foreground`,
    },
    Zn = { key: 2, class: `text-xs text-muted-foreground` },
    X = `text-[11px] font-semibold tracking-widest text-muted-foreground uppercase`,
    Z = `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset`,
    Qn = `h-auto px-3 py-2 text-right`,
    Q = `px-3 py-2 text-right text-sm tabular-nums`,
    $ = `px-3 py-2 text-sm font-normal tracking-normal text-muted-foreground normal-case`,
    $n = x({
        __name: `Show`,
        props: { deployment: {}, pulls: {} },
        setup(e) {
            let t = e,
                n = b(),
                a = [
                    { key: `today`, label: `Today` },
                    { key: `thisMonth`, label: `This month` },
                    { key: `last30Days`, label: `Last 30 days` },
                    { key: `allTime`, label: `All time` },
                ],
                o = [
                    { key: `completed`, label: `Completed`, bar: `bg-success` },
                    { key: `pending`, label: `Pending`, bar: `bg-warning` },
                    { key: `failed`, label: `Failed`, bar: `bg-danger` },
                    {
                        key: `cancelled`,
                        label: `Cancelled`,
                        bar: `bg-muted-foreground/60`,
                    },
                    {
                        key: `expired`,
                        label: `Expired`,
                        bar: `bg-muted-foreground/30`,
                    },
                ],
                s = p(`today`),
                l = p(null),
                u = {
                    today: `today`,
                    thisMonth: `this_month`,
                    last30Days: `last_30_days`,
                    allTime: `all_time`,
                };
            function d(e) {
                l.value?.show(u[s.value], e);
            }
            let g = j(() => ve(t.deployment.state)),
                _ = j(() =>
                    _e(
                        t.deployment.state,
                        t.deployment.reason,
                        t.deployment.windows !== null,
                    ),
                ),
                y = j(() => t.deployment.windows?.[s.value]),
                x = j(() => a.find((e) => e.key === s.value)?.label ?? ``),
                C = j(() => {
                    let e = y.value;
                    return e
                        ? [
                              ...new Set([
                                  ...Object.keys(e.completed),
                                  ...Object.keys(e.pending),
                              ]),
                          ]
                              .filter(
                                  (t) =>
                                      (e.completed[t] ?? 0) > 0 ||
                                      (e.pending[t] ?? 0) > 0,
                              )
                              .sort()
                              .map((t) => ({
                                  code: t.toUpperCase(),
                                  paid: B(e.completed[t] ?? 0, t).amount,
                                  pending: e.pending[t] ?? 0,
                                  pendingText: B(e.pending[t] ?? 0, t).amount,
                              }))
                        : [];
                }),
                T = j(() =>
                    y.value ? y.value.links.failed + y.value.links.pending : 0,
                ),
                A = j(() => {
                    let e = t.deployment.windows;
                    if (!e) return [];
                    let n = a.map((t) => e[t.key]);
                    return [
                        ...new Set(n.flatMap((e) => Object.keys(e.completed))),
                    ]
                        .filter((e) => n.some((t) => (t.completed[e] ?? 0) > 0))
                        .sort();
                });
            function te(e) {
                let t = y.value?.links.total ?? 0;
                return t > 0 ? `${(e / t) * 100}%` : `0%`;
            }
            (r(() => {
                ee({
                    breadcrumbs: [
                        { title: `Dashboard`, href: fe() },
                        { title: `Deployments`, href: de() },
                        { title: t.deployment.name, href: n.url },
                    ],
                });
            }),
                f(6e4, {
                    only: [`deployment`],
                    onHttpException: (e) => {
                        if (e.status === 404) return (i.visit(de()), !1);
                    },
                }));
            let ne = { scheduled: `Scheduled`, manual: `Manual` };
            function re(e) {
                return e.ok ? `None` : (e.reason ?? `No reason saved`);
            }
            return (t, n) => (
                P(),
                N(
                    k,
                    null,
                    [
                        E(S(v), { title: e.deployment.name }, null, 8, [
                            `title`,
                        ]),
                        w(`div`, dn, [
                            w(`header`, fn, [
                                w(`div`, pn, [
                                    w(`div`, mn, [
                                        w(`h1`, hn, I(e.deployment.name), 1),
                                        g.value
                                            ? (P(),
                                              m(
                                                  S(q),
                                                  {
                                                      key: 0,
                                                      variant: g.value.variant,
                                                  },
                                                  {
                                                      default: c(() => [
                                                          O(
                                                              I(g.value.label),
                                                              1,
                                                          ),
                                                      ]),
                                                      _: 1,
                                                  },
                                                  8,
                                                  [`variant`],
                                              ))
                                            : D(``, !0),
                                    ]),
                                    e.deployment.windows && y.value
                                        ? (P(),
                                          N(`div`, gn, [
                                              (P(),
                                              N(
                                                  k,
                                                  null,
                                                  M(a, (e) =>
                                                      w(
                                                          `button`,
                                                          {
                                                              key: e.key,
                                                              type: `button`,
                                                              'aria-pressed':
                                                                  s.value ===
                                                                  e.key,
                                                              class: `flex-1 rounded-lg px-4 py-1.5 text-sm font-semibold whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-linear-to-br aria-pressed:from-brand-from aria-pressed:to-brand-to aria-pressed:text-white aria-pressed:shadow-sm sm:flex-none`,
                                                              onClick: (t) =>
                                                                  (s.value =
                                                                      e.key),
                                                          },
                                                          I(e.label),
                                                          9,
                                                          _n,
                                                      ),
                                                  ),
                                                  64,
                                              )),
                                          ]))
                                        : D(``, !0),
                                ]),
                                w(`div`, vn, [
                                    e.deployment.domain
                                        ? (P(),
                                          N(
                                              `a`,
                                              {
                                                  key: 0,
                                                  href: `https://${e.deployment.domain}`,
                                                  target: `_blank`,
                                                  rel: `noopener noreferrer`,
                                                  'aria-label': `Open ${e.deployment.domain} in a new tab`,
                                                  class: `group/link inline-flex items-center gap-1.5 rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none`,
                                              },
                                              [
                                                  O(
                                                      I(e.deployment.domain) +
                                                          ` `,
                                                      1,
                                                  ),
                                                  E(S(Te), {
                                                      class: `size-3.5 opacity-80 transition-transform group-hover/link:translate-x-px group-hover/link:-translate-y-px motion-reduce:transition-none`,
                                                      'aria-hidden': `true`,
                                                  }),
                                              ],
                                              8,
                                              yn,
                                          ))
                                        : D(``, !0),
                                    e.deployment.updatedAt
                                        ? (P(),
                                          N(
                                              k,
                                              { key: 1 },
                                              [
                                                  e.deployment.domain
                                                      ? (P(), N(`span`, bn))
                                                      : D(``, !0),
                                                  w(`p`, null, [
                                                      (n[0] ||= O(
                                                          ` Last updated `,
                                                          -1,
                                                      )),
                                                      E(
                                                          oe,
                                                          {
                                                              at: e.deployment
                                                                  .updatedAt,
                                                              timezone:
                                                                  e.deployment
                                                                      .timezone,
                                                          },
                                                          null,
                                                          8,
                                                          [`at`, `timezone`],
                                                      ),
                                                  ]),
                                              ],
                                              64,
                                          ))
                                        : D(``, !0),
                                ]),
                                (P(!0),
                                N(
                                    k,
                                    null,
                                    M(
                                        _.value,
                                        (e) => (
                                            P(),
                                            N(
                                                `p`,
                                                {
                                                    key: e,
                                                    class: `text-sm text-muted-foreground`,
                                                },
                                                I(e),
                                                1,
                                            )
                                        ),
                                    ),
                                    128,
                                )),
                            ]),
                            !e.deployment.windows || !y.value
                                ? (P(), N(`p`, xn, ` No data yet `))
                                : (P(),
                                  N(
                                      k,
                                      { key: 1 },
                                      [
                                          w(`div`, Sn, [
                                              w(`section`, Cn, [
                                                  w(
                                                      `h2`,
                                                      {
                                                          id: `paid-title`,
                                                          class: F(X),
                                                      },
                                                      ` Money paid · ` +
                                                          I(x.value),
                                                      1,
                                                  ),
                                                  C.value.length === 0
                                                      ? (P(),
                                                        N(
                                                            `p`,
                                                            wn,
                                                            ` No payments `,
                                                        ))
                                                      : (P(),
                                                        N(`ul`, Tn, [
                                                            (P(!0),
                                                            N(
                                                                k,
                                                                null,
                                                                M(
                                                                    C.value,
                                                                    (e) => (
                                                                        P(),
                                                                        N(
                                                                            `li`,
                                                                            {
                                                                                key: e.code,
                                                                                class: `flex items-baseline justify-between gap-3 py-2 first:pt-0 last:pb-0`,
                                                                            },
                                                                            [
                                                                                w(
                                                                                    `span`,
                                                                                    En,
                                                                                    I(
                                                                                        e.code,
                                                                                    ),
                                                                                    1,
                                                                                ),
                                                                                w(
                                                                                    `span`,
                                                                                    Dn,
                                                                                    I(
                                                                                        e.paid,
                                                                                    ),
                                                                                    1,
                                                                                ),
                                                                                w(
                                                                                    `span`,
                                                                                    On,
                                                                                    I(
                                                                                        e.pending >
                                                                                            0
                                                                                            ? `${e.pendingText} pending`
                                                                                            : `none pending`,
                                                                                    ),
                                                                                    1,
                                                                                ),
                                                                            ],
                                                                        )
                                                                    ),
                                                                ),
                                                                128,
                                                            )),
                                                        ])),
                                                  y.value.customers
                                                      ? (P(),
                                                        m(
                                                            se,
                                                            {
                                                                key: 2,
                                                                customers:
                                                                    y.value
                                                                        .customers,
                                                                interactive: ``,
                                                                onOpen: d,
                                                            },
                                                            null,
                                                            8,
                                                            [`customers`],
                                                        ))
                                                      : D(``, !0),
                                                  (n[1] ||= w(
                                                      `p`,
                                                      {
                                                          class: `text-xs text-muted-foreground`,
                                                      },
                                                      ` Counted by the date each payment was paid. This includes links created earlier. `,
                                                      -1,
                                                  )),
                                              ]),
                                              w(`section`, kn, [
                                                  w(
                                                      `h2`,
                                                      {
                                                          id: `links-title`,
                                                          class: F(X),
                                                      },
                                                      `Links created`,
                                                  ),
                                                  w(
                                                      `p`,
                                                      An,
                                                      I(y.value.links.total),
                                                      1,
                                                  ),
                                                  w(`p`, null, [
                                                      y.value.links.total > 0
                                                          ? (P(),
                                                            N(
                                                                `span`,
                                                                {
                                                                    key: 0,
                                                                    class: F([
                                                                        Z,
                                                                        `bg-success-soft text-success tabular-nums ring-success-border`,
                                                                    ]),
                                                                },
                                                                I(
                                                                    S(R)(
                                                                        y.value
                                                                            .links
                                                                            .completed,
                                                                        y.value
                                                                            .links
                                                                            .total,
                                                                    ),
                                                                ) +
                                                                    ` completed `,
                                                                3,
                                                            ))
                                                          : (P(),
                                                            N(
                                                                `span`,
                                                                {
                                                                    key: 1,
                                                                    class: F([
                                                                        Z,
                                                                        `bg-muted text-muted-foreground ring-border`,
                                                                    ]),
                                                                },
                                                                ` No links yet `,
                                                                2,
                                                            )),
                                                  ]),
                                                  (n[2] ||= w(
                                                      `p`,
                                                      {
                                                          class: `text-xs text-muted-foreground`,
                                                      },
                                                      ` Counted by the date each link was created. `,
                                                      -1,
                                                  )),
                                              ]),
                                              w(`section`, jn, [
                                                  w(
                                                      `h2`,
                                                      {
                                                          id: `attention-title`,
                                                          class: F(X),
                                                      },
                                                      ` Needs attention `,
                                                  ),
                                                  T.value > 0
                                                      ? (P(),
                                                        N(
                                                            k,
                                                            { key: 0 },
                                                            [
                                                                w(
                                                                    `p`,
                                                                    Mn,
                                                                    I(T.value),
                                                                    1,
                                                                ),
                                                                w(`p`, Nn, [
                                                                    y.value
                                                                        .links
                                                                        .failed >
                                                                    0
                                                                        ? (P(),
                                                                          N(
                                                                              `span`,
                                                                              {
                                                                                  key: 0,
                                                                                  class: F(
                                                                                      [
                                                                                          Z,
                                                                                          `bg-danger-soft text-danger tabular-nums ring-danger-border`,
                                                                                      ],
                                                                                  ),
                                                                              },
                                                                              I(
                                                                                  y
                                                                                      .value
                                                                                      .links
                                                                                      .failed,
                                                                              ) +
                                                                                  ` failed `,
                                                                              3,
                                                                          ))
                                                                        : D(
                                                                              ``,
                                                                              !0,
                                                                          ),
                                                                    y.value
                                                                        .links
                                                                        .pending >
                                                                    0
                                                                        ? (P(),
                                                                          N(
                                                                              `span`,
                                                                              {
                                                                                  key: 1,
                                                                                  class: F(
                                                                                      [
                                                                                          Z,
                                                                                          `bg-warning-soft text-warning tabular-nums ring-warning-border`,
                                                                                      ],
                                                                                  ),
                                                                              },
                                                                              I(
                                                                                  y
                                                                                      .value
                                                                                      .links
                                                                                      .pending,
                                                                              ) +
                                                                                  ` pending `,
                                                                              3,
                                                                          ))
                                                                        : D(
                                                                              ``,
                                                                              !0,
                                                                          ),
                                                                ]),
                                                            ],
                                                            64,
                                                        ))
                                                      : (P(),
                                                        N(`div`, Pn, [
                                                            w(`span`, Fn, [
                                                                E(S(ue), {
                                                                    class: `size-6 text-success`,
                                                                    'aria-hidden': `true`,
                                                                }),
                                                            ]),
                                                            (n[3] ||= w(
                                                                `div`,
                                                                null,
                                                                [
                                                                    w(
                                                                        `p`,
                                                                        {
                                                                            class: `text-2xl leading-tight font-semibold tracking-tight text-success`,
                                                                        },
                                                                        ` All clear `,
                                                                    ),
                                                                    w(
                                                                        `p`,
                                                                        {
                                                                            class: `text-sm text-muted-foreground`,
                                                                        },
                                                                        ` Nothing failed or waiting `,
                                                                    ),
                                                                ],
                                                                -1,
                                                            )),
                                                        ])),
                                                  (n[4] ||= w(
                                                      `p`,
                                                      {
                                                          class: `text-xs text-muted-foreground`,
                                                      },
                                                      ` Failed links and links still waiting for payment. `,
                                                      -1,
                                                  )),
                                              ]),
                                          ]),
                                          w(`div`, In, [
                                              w(`section`, Ln, [
                                                  w(
                                                      `h2`,
                                                      {
                                                          id: `outcomes-title`,
                                                          class: F(X),
                                                      },
                                                      `Link outcomes`,
                                                  ),
                                                  w(`div`, Rn, [
                                                      (P(),
                                                      N(
                                                          k,
                                                          null,
                                                          M(
                                                              o,
                                                              (e) => (
                                                                  P(),
                                                                  N(
                                                                      k,
                                                                      {
                                                                          key: e.key,
                                                                      },
                                                                      [
                                                                          y
                                                                              .value
                                                                              .links[
                                                                              e
                                                                                  .key
                                                                          ] > 0
                                                                              ? (P(),
                                                                                N(
                                                                                    `span`,
                                                                                    {
                                                                                        key: 0,
                                                                                        class: F(
                                                                                            [
                                                                                                `block min-w-[3px]`,
                                                                                                e.bar,
                                                                                            ],
                                                                                        ),
                                                                                        style: h(
                                                                                            {
                                                                                                width: te(
                                                                                                    y
                                                                                                        .value
                                                                                                        .links[
                                                                                                        e
                                                                                                            .key
                                                                                                    ],
                                                                                                ),
                                                                                            },
                                                                                        ),
                                                                                    },
                                                                                    null,
                                                                                    6,
                                                                                ))
                                                                              : D(
                                                                                    ``,
                                                                                    !0,
                                                                                ),
                                                                      ],
                                                                      64,
                                                                  )
                                                              ),
                                                          ),
                                                          64,
                                                      )),
                                                  ]),
                                                  w(`ul`, zn, [
                                                      (P(),
                                                      N(
                                                          k,
                                                          null,
                                                          M(o, (e) =>
                                                              w(
                                                                  `li`,
                                                                  {
                                                                      key: e.key,
                                                                      class: `grid grid-cols-[auto_1fr_auto_3.5rem] items-center gap-3 py-2 first:pt-0 last:pb-0`,
                                                                  },
                                                                  [
                                                                      w(
                                                                          `span`,
                                                                          {
                                                                              class: F(
                                                                                  [
                                                                                      `size-2 rounded-sm`,
                                                                                      e.bar,
                                                                                  ],
                                                                              ),
                                                                              'aria-hidden': `true`,
                                                                          },
                                                                          null,
                                                                          2,
                                                                      ),
                                                                      w(
                                                                          `span`,
                                                                          Bn,
                                                                          I(
                                                                              e.label,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      w(
                                                                          `span`,
                                                                          Vn,
                                                                          I(
                                                                              y
                                                                                  .value
                                                                                  .links[
                                                                                  e
                                                                                      .key
                                                                              ],
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      w(
                                                                          `span`,
                                                                          Hn,
                                                                          I(
                                                                              S(
                                                                                  R,
                                                                              )(
                                                                                  y
                                                                                      .value
                                                                                      .links[
                                                                                      e
                                                                                          .key
                                                                                  ],
                                                                                  y
                                                                                      .value
                                                                                      .links
                                                                                      .total,
                                                                              ),
                                                                          ),
                                                                          1,
                                                                      ),
                                                                  ],
                                                              ),
                                                          ),
                                                          64,
                                                      )),
                                                  ]),
                                              ]),
                                              w(`section`, Un, [
                                                  w(
                                                      `h2`,
                                                      {
                                                          id: `compare-title`,
                                                          class: F(X),
                                                      },
                                                      `All periods`,
                                                  ),
                                                  w(`div`, Wn, [
                                                      E(S(G), null, {
                                                          default: c(() => [
                                                              E(
                                                                  S(Y),
                                                                  {
                                                                      class: `sr-only`,
                                                                  },
                                                                  {
                                                                      default:
                                                                          c(
                                                                              () => [
                                                                                  ...(n[5] ||=
                                                                                      [
                                                                                          O(
                                                                                              ` Links and money for every period `,
                                                                                              -1,
                                                                                          ),
                                                                                      ]),
                                                                              ],
                                                                          ),
                                                                      _: 1,
                                                                  },
                                                              ),
                                                              E(S(W), null, {
                                                                  default: c(
                                                                      () => [
                                                                          E(
                                                                              S(
                                                                                  J,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  S(
                                                                                                      K,
                                                                                                  ),
                                                                                                  {
                                                                                                      scope: `col`,
                                                                                                      class: `px-3`,
                                                                                                  },
                                                                                                  {
                                                                                                      default:
                                                                                                          c(
                                                                                                              () => [
                                                                                                                  ...(n[6] ||=
                                                                                                                      [
                                                                                                                          w(
                                                                                                                              `span`,
                                                                                                                              {
                                                                                                                                  class: `sr-only`,
                                                                                                                              },
                                                                                                                              `Measure`,
                                                                                                                              -1,
                                                                                                                          ),
                                                                                                                      ]),
                                                                                                              ],
                                                                                                          ),
                                                                                                      _: 1,
                                                                                                  },
                                                                                              ),
                                                                                              (P(),
                                                                                              N(
                                                                                                  k,
                                                                                                  null,
                                                                                                  M(
                                                                                                      a,
                                                                                                      (
                                                                                                          e,
                                                                                                      ) =>
                                                                                                          E(
                                                                                                              S(
                                                                                                                  K,
                                                                                                              ),
                                                                                                              {
                                                                                                                  key: e.key,
                                                                                                                  scope: `col`,
                                                                                                                  class: F(
                                                                                                                      [
                                                                                                                          Qn,
                                                                                                                          s.value ===
                                                                                                                              e.key &&
                                                                                                                              `bg-primary/5 text-primary`,
                                                                                                                      ],
                                                                                                                  ),
                                                                                                              },
                                                                                                              {
                                                                                                                  default:
                                                                                                                      c(
                                                                                                                          () => [
                                                                                                                              O(
                                                                                                                                  I(
                                                                                                                                      e.label,
                                                                                                                                  ),
                                                                                                                                  1,
                                                                                                                              ),
                                                                                                                          ],
                                                                                                                      ),
                                                                                                                  _: 2,
                                                                                                              },
                                                                                                              1032,
                                                                                                              [
                                                                                                                  `class`,
                                                                                                              ],
                                                                                                          ),
                                                                                                  ),
                                                                                                  64,
                                                                                              )),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                      ],
                                                                  ),
                                                                  _: 1,
                                                              }),
                                                              E(S(H), null, {
                                                                  default: c(
                                                                      () => [
                                                                          E(
                                                                              S(
                                                                                  J,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  S(
                                                                                                      K,
                                                                                                  ),
                                                                                                  {
                                                                                                      scope: `row`,
                                                                                                      class: F(
                                                                                                          $,
                                                                                                      ),
                                                                                                  },
                                                                                                  {
                                                                                                      default:
                                                                                                          c(
                                                                                                              () => [
                                                                                                                  ...(n[7] ||=
                                                                                                                      [
                                                                                                                          O(
                                                                                                                              ` Links created `,
                                                                                                                              -1,
                                                                                                                          ),
                                                                                                                      ]),
                                                                                                              ],
                                                                                                          ),
                                                                                                      _: 1,
                                                                                                  },
                                                                                              ),
                                                                                              (P(),
                                                                                              N(
                                                                                                  k,
                                                                                                  null,
                                                                                                  M(
                                                                                                      a,
                                                                                                      (
                                                                                                          t,
                                                                                                      ) =>
                                                                                                          E(
                                                                                                              S(
                                                                                                                  U,
                                                                                                              ),
                                                                                                              {
                                                                                                                  key: t.key,
                                                                                                                  class: F(
                                                                                                                      [
                                                                                                                          Q,
                                                                                                                          s.value ===
                                                                                                                              t.key &&
                                                                                                                              `bg-primary/5`,
                                                                                                                      ],
                                                                                                                  ),
                                                                                                              },
                                                                                                              {
                                                                                                                  default:
                                                                                                                      c(
                                                                                                                          () => [
                                                                                                                              O(
                                                                                                                                  I(
                                                                                                                                      e
                                                                                                                                          .deployment
                                                                                                                                          .windows[
                                                                                                                                          t
                                                                                                                                              .key
                                                                                                                                      ]
                                                                                                                                          .links
                                                                                                                                          .total,
                                                                                                                                  ),
                                                                                                                                  1,
                                                                                                                              ),
                                                                                                                          ],
                                                                                                                      ),
                                                                                                                  _: 2,
                                                                                                              },
                                                                                                              1032,
                                                                                                              [
                                                                                                                  `class`,
                                                                                                              ],
                                                                                                          ),
                                                                                                  ),
                                                                                                  64,
                                                                                              )),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          E(
                                                                              S(
                                                                                  J,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  S(
                                                                                                      K,
                                                                                                  ),
                                                                                                  {
                                                                                                      scope: `row`,
                                                                                                      class: F(
                                                                                                          $,
                                                                                                      ),
                                                                                                  },
                                                                                                  {
                                                                                                      default:
                                                                                                          c(
                                                                                                              () => [
                                                                                                                  ...(n[8] ||=
                                                                                                                      [
                                                                                                                          O(
                                                                                                                              ` Completed rate `,
                                                                                                                              -1,
                                                                                                                          ),
                                                                                                                      ]),
                                                                                                              ],
                                                                                                          ),
                                                                                                      _: 1,
                                                                                                  },
                                                                                              ),
                                                                                              (P(),
                                                                                              N(
                                                                                                  k,
                                                                                                  null,
                                                                                                  M(
                                                                                                      a,
                                                                                                      (
                                                                                                          t,
                                                                                                      ) =>
                                                                                                          E(
                                                                                                              S(
                                                                                                                  U,
                                                                                                              ),
                                                                                                              {
                                                                                                                  key: t.key,
                                                                                                                  class: F(
                                                                                                                      [
                                                                                                                          Q,
                                                                                                                          s.value ===
                                                                                                                              t.key &&
                                                                                                                              `bg-primary/5`,
                                                                                                                      ],
                                                                                                                  ),
                                                                                                              },
                                                                                                              {
                                                                                                                  default:
                                                                                                                      c(
                                                                                                                          () => [
                                                                                                                              O(
                                                                                                                                  I(
                                                                                                                                      S(
                                                                                                                                          R,
                                                                                                                                      )(
                                                                                                                                          e
                                                                                                                                              .deployment
                                                                                                                                              .windows[
                                                                                                                                              t
                                                                                                                                                  .key
                                                                                                                                          ]
                                                                                                                                              .links
                                                                                                                                              .completed,
                                                                                                                                          e
                                                                                                                                              .deployment
                                                                                                                                              .windows[
                                                                                                                                              t
                                                                                                                                                  .key
                                                                                                                                          ]
                                                                                                                                              .links
                                                                                                                                              .total,
                                                                                                                                      ),
                                                                                                                                  ),
                                                                                                                                  1,
                                                                                                                              ),
                                                                                                                          ],
                                                                                                                      ),
                                                                                                                  _: 2,
                                                                                                              },
                                                                                                              1032,
                                                                                                              [
                                                                                                                  `class`,
                                                                                                              ],
                                                                                                          ),
                                                                                                  ),
                                                                                                  64,
                                                                                              )),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          E(
                                                                              S(
                                                                                  J,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  S(
                                                                                                      K,
                                                                                                  ),
                                                                                                  {
                                                                                                      scope: `row`,
                                                                                                      class: F(
                                                                                                          $,
                                                                                                      ),
                                                                                                  },
                                                                                                  {
                                                                                                      default:
                                                                                                          c(
                                                                                                              () => [
                                                                                                                  ...(n[9] ||=
                                                                                                                      [
                                                                                                                          O(
                                                                                                                              ` Failed `,
                                                                                                                              -1,
                                                                                                                          ),
                                                                                                                      ]),
                                                                                                              ],
                                                                                                          ),
                                                                                                      _: 1,
                                                                                                  },
                                                                                              ),
                                                                                              (P(),
                                                                                              N(
                                                                                                  k,
                                                                                                  null,
                                                                                                  M(
                                                                                                      a,
                                                                                                      (
                                                                                                          t,
                                                                                                      ) =>
                                                                                                          E(
                                                                                                              S(
                                                                                                                  U,
                                                                                                              ),
                                                                                                              {
                                                                                                                  key: t.key,
                                                                                                                  class: F(
                                                                                                                      [
                                                                                                                          Q,
                                                                                                                          s.value ===
                                                                                                                              t.key &&
                                                                                                                              `bg-primary/5`,
                                                                                                                          e
                                                                                                                              .deployment
                                                                                                                              .windows[
                                                                                                                              t
                                                                                                                                  .key
                                                                                                                          ]
                                                                                                                              .links
                                                                                                                              .failed >
                                                                                                                              0 &&
                                                                                                                              `font-semibold text-danger`,
                                                                                                                      ],
                                                                                                                  ),
                                                                                                              },
                                                                                                              {
                                                                                                                  default:
                                                                                                                      c(
                                                                                                                          () => [
                                                                                                                              O(
                                                                                                                                  I(
                                                                                                                                      e
                                                                                                                                          .deployment
                                                                                                                                          .windows[
                                                                                                                                          t
                                                                                                                                              .key
                                                                                                                                      ]
                                                                                                                                          .links
                                                                                                                                          .failed,
                                                                                                                                  ),
                                                                                                                                  1,
                                                                                                                              ),
                                                                                                                          ],
                                                                                                                      ),
                                                                                                                  _: 2,
                                                                                                              },
                                                                                                              1032,
                                                                                                              [
                                                                                                                  `class`,
                                                                                                              ],
                                                                                                          ),
                                                                                                  ),
                                                                                                  64,
                                                                                              )),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          (P(
                                                                              !0,
                                                                          ),
                                                                          N(
                                                                              k,
                                                                              null,
                                                                              M(
                                                                                  A.value,
                                                                                  (
                                                                                      t,
                                                                                  ) => (
                                                                                      P(),
                                                                                      m(
                                                                                          S(
                                                                                              J,
                                                                                          ),
                                                                                          {
                                                                                              key: t,
                                                                                          },
                                                                                          {
                                                                                              default:
                                                                                                  c(
                                                                                                      () => [
                                                                                                          E(
                                                                                                              S(
                                                                                                                  K,
                                                                                                              ),
                                                                                                              {
                                                                                                                  scope: `row`,
                                                                                                                  class: F(
                                                                                                                      $,
                                                                                                                  ),
                                                                                                              },
                                                                                                              {
                                                                                                                  default:
                                                                                                                      c(
                                                                                                                          () => [
                                                                                                                              O(
                                                                                                                                  ` Paid ` +
                                                                                                                                      I(
                                                                                                                                          t.toUpperCase(),
                                                                                                                                      ),
                                                                                                                                  1,
                                                                                                                              ),
                                                                                                                          ],
                                                                                                                      ),
                                                                                                                  _: 2,
                                                                                                              },
                                                                                                              1024,
                                                                                                          ),
                                                                                                          (P(),
                                                                                                          N(
                                                                                                              k,
                                                                                                              null,
                                                                                                              M(
                                                                                                                  a,
                                                                                                                  (
                                                                                                                      n,
                                                                                                                  ) =>
                                                                                                                      E(
                                                                                                                          S(
                                                                                                                              U,
                                                                                                                          ),
                                                                                                                          {
                                                                                                                              key: n.key,
                                                                                                                              class: F(
                                                                                                                                  [
                                                                                                                                      Q,
                                                                                                                                      s.value ===
                                                                                                                                          n.key &&
                                                                                                                                          `bg-primary/5`,
                                                                                                                                  ],
                                                                                                                              ),
                                                                                                                          },
                                                                                                                          {
                                                                                                                              default:
                                                                                                                                  c(
                                                                                                                                      () => [
                                                                                                                                          O(
                                                                                                                                              I(
                                                                                                                                                  S(
                                                                                                                                                      B,
                                                                                                                                                  )(
                                                                                                                                                      e
                                                                                                                                                          .deployment
                                                                                                                                                          .windows[
                                                                                                                                                          n
                                                                                                                                                              .key
                                                                                                                                                      ]
                                                                                                                                                          .completed[
                                                                                                                                                          t
                                                                                                                                                      ] ??
                                                                                                                                                          0,
                                                                                                                                                      t,
                                                                                                                                                  )
                                                                                                                                                      .amount,
                                                                                                                                              ),
                                                                                                                                              1,
                                                                                                                                          ),
                                                                                                                                      ],
                                                                                                                                  ),
                                                                                                                              _: 2,
                                                                                                                          },
                                                                                                                          1032,
                                                                                                                          [
                                                                                                                              `class`,
                                                                                                                          ],
                                                                                                                      ),
                                                                                                              ),
                                                                                                              64,
                                                                                                          )),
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
                                                                          E(
                                                                              S(
                                                                                  J,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  S(
                                                                                                      K,
                                                                                                  ),
                                                                                                  {
                                                                                                      scope: `row`,
                                                                                                      class: F(
                                                                                                          $,
                                                                                                      ),
                                                                                                  },
                                                                                                  {
                                                                                                      default:
                                                                                                          c(
                                                                                                              () => [
                                                                                                                  ...(n[10] ||=
                                                                                                                      [
                                                                                                                          O(
                                                                                                                              ` Payments `,
                                                                                                                              -1,
                                                                                                                          ),
                                                                                                                      ]),
                                                                                                              ],
                                                                                                          ),
                                                                                                      _: 1,
                                                                                                  },
                                                                                              ),
                                                                                              (P(),
                                                                                              N(
                                                                                                  k,
                                                                                                  null,
                                                                                                  M(
                                                                                                      a,
                                                                                                      (
                                                                                                          t,
                                                                                                      ) =>
                                                                                                          E(
                                                                                                              S(
                                                                                                                  U,
                                                                                                              ),
                                                                                                              {
                                                                                                                  key: t.key,
                                                                                                                  class: F(
                                                                                                                      [
                                                                                                                          Q,
                                                                                                                          s.value ===
                                                                                                                              t.key &&
                                                                                                                              `bg-primary/5`,
                                                                                                                      ],
                                                                                                                  ),
                                                                                                              },
                                                                                                              {
                                                                                                                  default:
                                                                                                                      c(
                                                                                                                          () => [
                                                                                                                              O(
                                                                                                                                  I(
                                                                                                                                      e
                                                                                                                                          .deployment
                                                                                                                                          .windows[
                                                                                                                                          t
                                                                                                                                              .key
                                                                                                                                      ]
                                                                                                                                          .paidCount,
                                                                                                                                  ),
                                                                                                                                  1,
                                                                                                                              ),
                                                                                                                          ],
                                                                                                                      ),
                                                                                                                  _: 2,
                                                                                                              },
                                                                                                              1032,
                                                                                                              [
                                                                                                                  `class`,
                                                                                                              ],
                                                                                                          ),
                                                                                                  ),
                                                                                                  64,
                                                                                              )),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                      ],
                                                                  ),
                                                                  _: 1,
                                                              }),
                                                          ]),
                                                          _: 1,
                                                      }),
                                                  ]),
                                              ]),
                                          ]),
                                      ],
                                      64,
                                  )),
                            E(
                                un,
                                {
                                    ref_key: `customersCard`,
                                    ref: l,
                                    url: e.deployment.customersHref,
                                },
                                null,
                                8,
                                [`url`],
                            ),
                            E(
                                S(Ne),
                                {
                                    as: `section`,
                                    class: `overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm`,
                                    'aria-labelledby': `pulls-title`,
                                },
                                {
                                    default: c(() => [
                                        w(`h2`, Gn, [
                                            E(
                                                S(Fe),
                                                { 'as-child': `` },
                                                {
                                                    default: c(() => [
                                                        w(`button`, Kn, [
                                                            w(`span`, qn, [
                                                                w(
                                                                    `span`,
                                                                    {
                                                                        class: F(
                                                                            [
                                                                                X,
                                                                                `block`,
                                                                            ],
                                                                        ),
                                                                    },
                                                                    `Recent pulls`,
                                                                    2,
                                                                ),
                                                                e.pulls
                                                                    .length ===
                                                                0
                                                                    ? (P(),
                                                                      N(
                                                                          `span`,
                                                                          Jn,
                                                                          ` No pulls yet. `,
                                                                      ))
                                                                    : D(``, !0),
                                                            ]),
                                                            E(S(we), {
                                                                class: `size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180`,
                                                                'aria-hidden': `true`,
                                                            }),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                        ]),
                                        e.pulls.length > 0
                                            ? (P(),
                                              m(
                                                  S(Pe),
                                                  { key: 0 },
                                                  {
                                                      default: c(() => [
                                                          w(`div`, Yn, [
                                                              E(S(G), null, {
                                                                  default: c(
                                                                      () => [
                                                                          E(
                                                                              S(
                                                                                  Y,
                                                                              ),
                                                                              {
                                                                                  class: `sr-only`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              ...(n[11] ||=
                                                                                                  [
                                                                                                      O(
                                                                                                          ` The 10 most recent pulls, newest first. `,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          E(
                                                                              S(
                                                                                  W,
                                                                              ),
                                                                              {
                                                                                  class: `bg-muted/40`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  S(
                                                                                                      J,
                                                                                                  ),
                                                                                                  {
                                                                                                      class: `hover:bg-transparent`,
                                                                                                  },
                                                                                                  {
                                                                                                      default:
                                                                                                          c(
                                                                                                              () => [
                                                                                                                  E(
                                                                                                                      S(
                                                                                                                          K,
                                                                                                                      ),
                                                                                                                      {
                                                                                                                          scope: `col`,
                                                                                                                          class: `px-4`,
                                                                                                                      },
                                                                                                                      {
                                                                                                                          default:
                                                                                                                              c(
                                                                                                                                  () => [
                                                                                                                                      ...(n[12] ||=
                                                                                                                                          [
                                                                                                                                              O(
                                                                                                                                                  `Time`,
                                                                                                                                                  -1,
                                                                                                                                              ),
                                                                                                                                          ]),
                                                                                                                                  ],
                                                                                                                              ),
                                                                                                                          _: 1,
                                                                                                                      },
                                                                                                                  ),
                                                                                                                  E(
                                                                                                                      S(
                                                                                                                          K,
                                                                                                                      ),
                                                                                                                      {
                                                                                                                          scope: `col`,
                                                                                                                          class: `px-4`,
                                                                                                                      },
                                                                                                                      {
                                                                                                                          default:
                                                                                                                              c(
                                                                                                                                  () => [
                                                                                                                                      ...(n[13] ||=
                                                                                                                                          [
                                                                                                                                              O(
                                                                                                                                                  `Result`,
                                                                                                                                                  -1,
                                                                                                                                              ),
                                                                                                                                          ]),
                                                                                                                                  ],
                                                                                                                              ),
                                                                                                                          _: 1,
                                                                                                                      },
                                                                                                                  ),
                                                                                                                  E(
                                                                                                                      S(
                                                                                                                          K,
                                                                                                                      ),
                                                                                                                      {
                                                                                                                          scope: `col`,
                                                                                                                          class: `px-4`,
                                                                                                                      },
                                                                                                                      {
                                                                                                                          default:
                                                                                                                              c(
                                                                                                                                  () => [
                                                                                                                                      ...(n[14] ||=
                                                                                                                                          [
                                                                                                                                              O(
                                                                                                                                                  ` How it started `,
                                                                                                                                                  -1,
                                                                                                                                              ),
                                                                                                                                          ]),
                                                                                                                                  ],
                                                                                                                              ),
                                                                                                                          _: 1,
                                                                                                                      },
                                                                                                                  ),
                                                                                                                  E(
                                                                                                                      S(
                                                                                                                          K,
                                                                                                                      ),
                                                                                                                      {
                                                                                                                          scope: `col`,
                                                                                                                          class: `px-4`,
                                                                                                                      },
                                                                                                                      {
                                                                                                                          default:
                                                                                                                              c(
                                                                                                                                  () => [
                                                                                                                                      ...(n[15] ||=
                                                                                                                                          [
                                                                                                                                              O(
                                                                                                                                                  `Reason`,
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
                                                                              },
                                                                          ),
                                                                          E(
                                                                              S(
                                                                                  H,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              (P(
                                                                                                  !0,
                                                                                              ),
                                                                                              N(
                                                                                                  k,
                                                                                                  null,
                                                                                                  M(
                                                                                                      e.pulls,
                                                                                                      (
                                                                                                          t,
                                                                                                      ) => (
                                                                                                          P(),
                                                                                                          m(
                                                                                                              S(
                                                                                                                  J,
                                                                                                              ),
                                                                                                              {
                                                                                                                  key: t.id,
                                                                                                                  class: F(
                                                                                                                      t.ok
                                                                                                                          ? `border-border/50`
                                                                                                                          : `border-danger-border/60 bg-danger-soft hover:bg-danger-soft`,
                                                                                                                  ),
                                                                                                              },
                                                                                                              {
                                                                                                                  default:
                                                                                                                      c(
                                                                                                                          () => [
                                                                                                                              E(
                                                                                                                                  S(
                                                                                                                                      U,
                                                                                                                                  ),
                                                                                                                                  {
                                                                                                                                      class: F(
                                                                                                                                          [
                                                                                                                                              `px-4 py-3 text-sm font-medium tabular-nums`,
                                                                                                                                              !t.ok &&
                                                                                                                                                  `shadow-[inset_3px_0_0_var(--color-danger)]`,
                                                                                                                                          ],
                                                                                                                                      ),
                                                                                                                                  },
                                                                                                                                  {
                                                                                                                                      default:
                                                                                                                                          c(
                                                                                                                                              () => [
                                                                                                                                                  E(
                                                                                                                                                      oe,
                                                                                                                                                      {
                                                                                                                                                          at: t.at,
                                                                                                                                                          timezone:
                                                                                                                                                              e
                                                                                                                                                                  .deployment
                                                                                                                                                                  .timezone,
                                                                                                                                                      },
                                                                                                                                                      null,
                                                                                                                                                      8,
                                                                                                                                                      [
                                                                                                                                                          `at`,
                                                                                                                                                          `timezone`,
                                                                                                                                                      ],
                                                                                                                                                  ),
                                                                                                                                              ],
                                                                                                                                          ),
                                                                                                                                      _: 2,
                                                                                                                                  },
                                                                                                                                  1032,
                                                                                                                                  [
                                                                                                                                      `class`,
                                                                                                                                  ],
                                                                                                                              ),
                                                                                                                              E(
                                                                                                                                  S(
                                                                                                                                      U,
                                                                                                                                  ),
                                                                                                                                  {
                                                                                                                                      class: `px-4 py-3`,
                                                                                                                                  },
                                                                                                                                  {
                                                                                                                                      default:
                                                                                                                                          c(
                                                                                                                                              () => [
                                                                                                                                                  E(
                                                                                                                                                      S(
                                                                                                                                                          q,
                                                                                                                                                      ),
                                                                                                                                                      {
                                                                                                                                                          variant:
                                                                                                                                                              t.ok
                                                                                                                                                                  ? `success`
                                                                                                                                                                  : `danger`,
                                                                                                                                                      },
                                                                                                                                                      {
                                                                                                                                                          default:
                                                                                                                                                              c(
                                                                                                                                                                  () => [
                                                                                                                                                                      O(
                                                                                                                                                                          I(
                                                                                                                                                                              t.ok
                                                                                                                                                                                  ? `Good`
                                                                                                                                                                                  : `Failed`,
                                                                                                                                                                          ),
                                                                                                                                                                          1,
                                                                                                                                                                      ),
                                                                                                                                                                  ],
                                                                                                                                                              ),
                                                                                                                                                          _: 2,
                                                                                                                                                      },
                                                                                                                                                      1032,
                                                                                                                                                      [
                                                                                                                                                          `variant`,
                                                                                                                                                      ],
                                                                                                                                                  ),
                                                                                                                                              ],
                                                                                                                                          ),
                                                                                                                                      _: 2,
                                                                                                                                  },
                                                                                                                                  1024,
                                                                                                                              ),
                                                                                                                              E(
                                                                                                                                  S(
                                                                                                                                      U,
                                                                                                                                  ),
                                                                                                                                  {
                                                                                                                                      class: `px-4 py-3 text-sm`,
                                                                                                                                  },
                                                                                                                                  {
                                                                                                                                      default:
                                                                                                                                          c(
                                                                                                                                              () => [
                                                                                                                                                  w(
                                                                                                                                                      `span`,
                                                                                                                                                      Xn,
                                                                                                                                                      I(
                                                                                                                                                          ne[
                                                                                                                                                              t
                                                                                                                                                                  .source
                                                                                                                                                          ],
                                                                                                                                                      ),
                                                                                                                                                      1,
                                                                                                                                                  ),
                                                                                                                                              ],
                                                                                                                                          ),
                                                                                                                                      _: 2,
                                                                                                                                  },
                                                                                                                                  1024,
                                                                                                                              ),
                                                                                                                              E(
                                                                                                                                  S(
                                                                                                                                      U,
                                                                                                                                  ),
                                                                                                                                  {
                                                                                                                                      class: F(
                                                                                                                                          [
                                                                                                                                              `min-w-64 px-4 py-3 text-sm whitespace-normal`,
                                                                                                                                              t.ok
                                                                                                                                                  ? `text-muted-foreground`
                                                                                                                                                  : `text-foreground`,
                                                                                                                                          ],
                                                                                                                                      ),
                                                                                                                                  },
                                                                                                                                  {
                                                                                                                                      default:
                                                                                                                                          c(
                                                                                                                                              () => [
                                                                                                                                                  O(
                                                                                                                                                      I(
                                                                                                                                                          re(
                                                                                                                                                              t,
                                                                                                                                                          ),
                                                                                                                                                      ),
                                                                                                                                                      1,
                                                                                                                                                  ),
                                                                                                                                              ],
                                                                                                                                          ),
                                                                                                                                      _: 2,
                                                                                                                                  },
                                                                                                                                  1032,
                                                                                                                                  [
                                                                                                                                      `class`,
                                                                                                                                  ],
                                                                                                                              ),
                                                                                                                          ],
                                                                                                                      ),
                                                                                                                  _: 2,
                                                                                                              },
                                                                                                              1032,
                                                                                                              [
                                                                                                                  `class`,
                                                                                                              ],
                                                                                                          )
                                                                                                      ),
                                                                                                  ),
                                                                                                  128,
                                                                                              )),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                      ],
                                                                  ),
                                                                  _: 1,
                                                              }),
                                                          ]),
                                                      ]),
                                                      _: 1,
                                                  },
                                              ))
                                            : D(``, !0),
                                    ]),
                                    _: 1,
                                },
                            ),
                            e.deployment.windows && y.value
                                ? (P(),
                                  N(
                                      `p`,
                                      Zn,
                                      ` A link made yesterday and paid today counts in yesterday's links and in today's money, so the completed links and the payments of a window can differ. `,
                                  ))
                                : D(``, !0),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { $n as default };
