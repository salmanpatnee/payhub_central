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
    kn as ee,
    m as te,
    mt as T,
    ot as E,
    pt as D,
    q as O,
    r as k,
    rt as A,
    s as j,
    sn as M,
    st as N,
    tn as P,
    vr as F,
    xr as I,
    yr as ne,
} from './wayfinder-CkT5m4Ms.js';
import { a as re, s as ie, t as L } from './useForwardExpose-BRQ1xbkl.js';
import { t as ae } from './useForwardPropsEmits-DkjsKK2s.js';
import {
    a as oe,
    i as se,
    n as ce,
    r as le,
    t as ue,
} from './formatWindowRange-D2JflGqP.js';
import { t as de } from './createLucideIcon-CkBIJ9Jv.js';
import { t as fe } from './Input-DGF92r6q.js';
import {
    D as pe,
    E as me,
    c as he,
    d as ge,
    g as _e,
    h as ve,
    m as ye,
    p as be,
    w as xe,
} from './app-CCJH0x34.js';
import { a as R, n as z } from './formatRelative-D5ZqLc5-.js';
import {
    a as B,
    i as V,
    n as H,
    o as U,
    r as W,
    s as G,
    t as K,
} from './TableRow-BmD8ouLp.js';
import { t as q } from './TableCaption-DB8rAnfK.js';
import { n as Se, t as Ce } from './deploymentStatus-DAZueO0e.js';
var [we, Te] = e(`CollapsibleRoot`),
    Ee = x({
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
                Te({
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
    De = x({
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
                o = we();
            o.contentId ||= t(void 0, `reka-collapsible-content`);
            let l = p(),
                { forwardRef: f, currentElement: h } = L(),
                _ = p(0),
                v = p(0),
                y = A(() => o.open.value),
                b = p(y.value),
                x = p();
            ee(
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
            let w = A(() => b.value && o.open.value);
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
                                T(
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
                                                : E(`v-if`, !0),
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
    Oe = x({
        __name: `CollapsibleTrigger`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let t = e;
            L();
            let n = we();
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
    J = de({
        name: `chevron-down`,
        size: 24,
        node: [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]],
    }),
    ke = de({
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
    Ae = de({
        name: `search`,
        size: 24,
        node: [
            [`path`, { d: `m21 21-4.34-4.34`, key: `14j7rj` }],
            [`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }],
        ],
    }),
    je = x({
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
                            S(j)(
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
    Me = x({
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
                    S(Ee),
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
    Ne = x({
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
                    S(De),
                    u({ 'data-slot': `collapsible-content` }, t),
                    { default: c(() => [g(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Pe = x({
        __name: `CollapsibleTrigger`,
        props: { asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                P(),
                m(
                    S(Oe),
                    u({ 'data-slot': `collapsible-trigger` }, t),
                    { default: c(() => [g(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Fe = [`unavailable`, `rate_limited`];
function Ie(e) {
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
                  Fe.includes(l.error) && t.value !== null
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
var Le = 60,
    Re = [`not_enabled`, `not_found`, `rate_limited`, `unavailable`, `invalid`];
function ze(e, t) {
    return new Promise((n) => {
        let r = setTimeout(n, e);
        t?.addEventListener(`abort`, () => {
            (clearTimeout(r), n());
        });
    });
}
function Be() {
    let e = /(?:^|;\s*)XSRF-TOKEN=([^;]+)/.exec(document.cookie);
    return e ? decodeURIComponent(e[1]) : null;
}
var Ve = { fetch: (...e) => fetch(...e), sleep: ze, xsrf: Be };
async function He(e, t, n = Ve) {
    let r = () => Ue(e, t, n),
        i = await r();
    if (i === null || i.ok || i.error !== `rate_limited`) return i;
    let a = Math.min(Math.max(1, i.retryAfter ?? 30), Le);
    return (
        t.onWait?.(a),
        await n.sleep(a * 1e3, t.signal),
        t.signal?.aborted ? null : (t.onWait?.(0), (i = await r()), i)
    );
}
async function Ue(e, t, n) {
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
                  error: Re.find((e) => e === a.error) ?? `unavailable`,
                  retryAfter:
                      typeof a.retryAfter == `number` ? a.retryAfter : void 0,
              };
    } catch {
        return t.signal?.aborted ? null : { ok: !1, error: `unavailable` };
    }
}
function We(e, t) {
    let n = p(null),
        r = Ie((r, i) =>
            He(e, { body: { email: n.value }, signal: r, onWait: i }, t),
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
var Ge = [
        { key: `today`, label: `Today` },
        { key: `this_month`, label: `This month` },
        { key: `last_30_days`, label: `Last 30 days` },
        { key: `all_time`, label: `All time` },
    ],
    Ke = [
        { key: `all`, label: `All` },
        { key: `new`, label: `New` },
        { key: `existing`, label: `Existing` },
    ],
    qe = {
        completed: { label: `Completed`, variant: `success` },
        pending: { label: `Pending`, variant: `warning` },
        failed: { label: `Failed`, variant: `danger` },
        cancelled: { label: `Cancelled`, variant: `neutral` },
    },
    Je = {
        succeeded: { label: `Succeeded`, variant: `success` },
        failed: { label: `Failed`, variant: `danger` },
        pending: { label: `Pending`, variant: `warning` },
        unclear: { label: `Unclear`, variant: `neutral` },
        cancelled: { label: `Cancelled`, variant: `neutral` },
    };
function Ye(e) {
    return qe[e] ?? { label: e, variant: `neutral` };
}
function Xe(e) {
    return Je[e] ?? { label: e, variant: `neutral` };
}
function Ze(e) {
    return Object.entries(e)
        .filter(([, e]) => e > 0)
        .sort(([e], [t]) => e.localeCompare(t));
}
function Qe(e, t) {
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
var $e = { class: `mt-4 flex flex-wrap gap-2`, 'aria-label': `Paid, all time` },
    et = {
        class: `text-[11px] font-bold tracking-widest text-muted-foreground uppercase`,
    },
    tt = { class: `text-lg font-semibold tabular-nums` },
    nt = { key: 0, class: `text-sm text-muted-foreground` },
    rt = {
        class: `mt-3 grid grid-cols-[auto_1fr_1fr] rounded-xl bg-muted text-sm tabular-nums`,
    },
    it = { class: `px-4 py-2.5` },
    at = { class: `mt-0.5 text-xl leading-tight font-semibold` },
    ot = { class: `border-l border-border px-4 py-2.5` },
    st = { class: `mt-0.5 font-semibold` },
    ct = { class: `border-l border-border px-4 py-2.5` },
    lt = { class: `mt-0.5 font-semibold` },
    ut = {
        key: 0,
        class: `mt-3 flex items-center gap-2 rounded-xl bg-danger-soft px-3 py-2 text-sm font-semibold text-danger ring-1 ring-danger-border ring-inset`,
    },
    dt = { class: `space-y-4 p-4` },
    ft = { key: 0, class: `space-y-3`, 'aria-busy': `true` },
    pt = {
        key: 0,
        role: `status`,
        class: `flex flex-wrap items-center gap-3 rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning ring-1 ring-warning-border ring-inset`,
    },
    mt = { class: `space-y-3`, 'aria-labelledby': `payments-title` },
    ht = { class: `flex flex-wrap items-baseline justify-between gap-2` },
    gt = { key: 0, class: `text-sm text-muted-foreground tabular-nums` },
    _t = {
        class: `sticky top-0 z-10 -mx-4 flex gap-1.5 overflow-x-auto border-y border-border/60 bg-background/95 px-4 py-2.5 backdrop-blur`,
        role: `group`,
        'aria-label': `Filter payments by status`,
    },
    vt = [`aria-pressed`, `onClick`],
    yt = { class: `pt-1` },
    bt = { class: `min-w-0` },
    xt = {
        class: `mt-1.5 mb-1.5 text-[11.5px] font-semibold tracking-wide text-muted-foreground uppercase tabular-nums`,
    },
    St = { class: `space-y-1 p-3.5` },
    Ct = { class: `flex items-start justify-between gap-3` },
    wt = { class: `flex flex-wrap items-center gap-2` },
    Tt = { class: `font-semibold tabular-nums` },
    Et = {
        class: `mr-1 text-[11px] font-bold tracking-widest text-muted-foreground uppercase`,
    },
    Dt = { class: `mt-2 grid grid-cols-3 gap-3 text-sm tabular-nums` },
    Ot = { class: `min-w-0` },
    kt = { class: `mt-0.5 font-medium break-words` },
    At = { class: `mt-0.5 font-medium` },
    jt = { class: `mt-0.5 font-medium` },
    Mt = {
        key: 0,
        class: `mt-2 flex items-baseline gap-2 rounded-lg bg-danger-soft px-2.5 py-2 text-sm text-danger`,
    },
    Nt = {
        type: `button`,
        class: `group flex w-full items-center justify-between border-t border-border/60 bg-muted/40 px-3.5 py-2 text-sm font-semibold text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset`,
    },
    Pt = { class: `tabular-nums` },
    Ft = { class: `space-y-2 border-t border-border/60 p-3.5` },
    It = { key: 0, class: `text-sm text-muted-foreground` },
    Lt = {
        key: 0,
        class: `inline-block rounded-lg bg-info-soft px-2.5 py-1 text-xs font-semibold text-info tabular-nums`,
    },
    Rt = { class: `flex flex-wrap items-center gap-2` },
    zt = { class: `text-xs text-muted-foreground tabular-nums` },
    Bt = { class: `text-sm` },
    Y = `text-[11px] font-semibold tracking-widest text-muted-foreground uppercase`,
    Vt = `rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground`,
    Ht = x({
        __name: `CustomerHistorySheet`,
        props: { url: {}, email: {}, timezone: {} },
        emits: [`close`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = We(n.url);
            (ee(
                () => n.email,
                (e) => {
                    e === null ? i.close() : i.open(e);
                },
                { immediate: !0 },
            ),
                o(() => i.close()));
            let a = A(() => i.data.value?.timezone ?? n.timezone),
                s = A(() => i.data.value?.customer ?? null),
                l = A(() => Object.fromEntries(Ze(s.value?.paid ?? {}))),
                u = A(() => i.loading.value && i.data.value === null);
            function d(e) {
                return e.status !== `failed` && e.status !== `cancelled`
                    ? null
                    : (e.attempts[0]?.reason ?? null);
            }
            let f = A(() => i.data.value?.payments ?? []),
                h = A(
                    () => f.value.filter((e) => e.status === `failed`).length,
                ),
                g = p(`all`),
                _ = A(() => {
                    let e = new Map();
                    for (let t of f.value)
                        e.set(t.status, (e.get(t.status) ?? 0) + 1);
                    return [
                        { key: `all`, label: `All`, count: f.value.length },
                        ...[`completed`, `failed`, `pending`, `cancelled`]
                            .filter((t) => e.has(t))
                            .map((t) => ({
                                key: t,
                                label: Ye(t).label,
                                count: e.get(t) ?? 0,
                            })),
                    ];
                }),
                v = A(() =>
                    _.value.some((e) => e.key === g.value) ? g.value : `all`,
                ),
                y = A(() =>
                    v.value === `all`
                        ? f.value
                        : f.value.filter((e) => e.status === v.value),
                ),
                b = {
                    success: `bg-success`,
                    danger: `bg-danger`,
                    warning: `bg-warning`,
                    neutral: `bg-muted-foreground`,
                };
            function x(e) {
                return b[Xe(e).variant] ?? b.neutral;
            }
            let C = (e) => e === `pending` || e === `cancelled`;
            return (t, n) => (
                P(),
                m(
                    S(pe),
                    {
                        open: e.email !== null,
                        'onUpdate:open': (n[2] ||= (e) => !e && r(`close`)),
                    },
                    {
                        default: c(() => [
                            T(
                                S(_e),
                                {
                                    side: `right`,
                                    class: `w-full gap-0 overflow-y-auto sm:max-w-xl`,
                                },
                                {
                                    default: c(() => [
                                        T(
                                            S(ye),
                                            {
                                                class: `gap-0 border-b border-border/60 bg-gradient-to-b from-brand-from/10 to-transparent p-5 pr-12`,
                                            },
                                            {
                                                default: c(() => [
                                                    T(
                                                        S(be),
                                                        {
                                                            class: `text-[22px] leading-tight font-bold break-words`,
                                                        },
                                                        {
                                                            default: c(() => [
                                                                D(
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
                                                    T(
                                                        S(ve),
                                                        { class: `break-all` },
                                                        {
                                                            default: c(() => [
                                                                D(
                                                                    I(e.email),
                                                                    1,
                                                                ),
                                                            ]),
                                                            _: 1,
                                                        },
                                                    ),
                                                    s.value
                                                        ? (P(),
                                                          N(
                                                              O,
                                                              { key: 0 },
                                                              [
                                                                  w(`ul`, $e, [
                                                                      (P(!0),
                                                                      N(
                                                                          O,
                                                                          null,
                                                                          M(
                                                                              Object.entries(
                                                                                  l.value,
                                                                              ),
                                                                              ([
                                                                                  e,
                                                                                  t,
                                                                              ]) => (
                                                                                  P(),
                                                                                  N(
                                                                                      `li`,
                                                                                      {
                                                                                          key: e,
                                                                                          class: `flex items-baseline gap-2 rounded-xl bg-card px-3 py-2 ring-1 ring-border ring-inset`,
                                                                                      },
                                                                                      [
                                                                                          w(
                                                                                              `span`,
                                                                                              et,
                                                                                              I(
                                                                                                  e,
                                                                                              ),
                                                                                              1,
                                                                                          ),
                                                                                          w(
                                                                                              `span`,
                                                                                              tt,
                                                                                              I(
                                                                                                  S(
                                                                                                      R,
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
                                                                      Object.keys(
                                                                          l.value,
                                                                      )
                                                                          .length ===
                                                                      0
                                                                          ? (P(),
                                                                            N(
                                                                                `li`,
                                                                                nt,
                                                                                ` Nothing paid yet `,
                                                                            ))
                                                                          : E(
                                                                                ``,
                                                                                !0,
                                                                            ),
                                                                  ]),
                                                                  w(`dl`, rt, [
                                                                      w(
                                                                          `div`,
                                                                          it,
                                                                          [
                                                                              w(
                                                                                  `dt`,
                                                                                  {
                                                                                      class: F(
                                                                                          Y,
                                                                                      ),
                                                                                  },
                                                                                  `Completed`,
                                                                              ),
                                                                              w(
                                                                                  `dd`,
                                                                                  at,
                                                                                  I(
                                                                                      s
                                                                                          .value
                                                                                          .paymentsCount,
                                                                                  ),
                                                                                  1,
                                                                              ),
                                                                          ],
                                                                      ),
                                                                      w(
                                                                          `div`,
                                                                          ot,
                                                                          [
                                                                              w(
                                                                                  `dt`,
                                                                                  {
                                                                                      class: F(
                                                                                          Y,
                                                                                      ),
                                                                                  },
                                                                                  `First paid`,
                                                                              ),
                                                                              w(
                                                                                  `dd`,
                                                                                  st,
                                                                                  I(
                                                                                      S(
                                                                                          z,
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
                                                                          ct,
                                                                          [
                                                                              w(
                                                                                  `dt`,
                                                                                  {
                                                                                      class: F(
                                                                                          Y,
                                                                                      ),
                                                                                  },
                                                                                  `Last paid`,
                                                                              ),
                                                                              w(
                                                                                  `dd`,
                                                                                  lt,
                                                                                  I(
                                                                                      S(
                                                                                          z,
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
                                                                  ]),
                                                                  h.value > 0
                                                                      ? (P(),
                                                                        N(
                                                                            `p`,
                                                                            ut,
                                                                            [
                                                                                T(
                                                                                    S(
                                                                                        xe,
                                                                                    ),
                                                                                    {
                                                                                        class: `size-4 shrink-0`,
                                                                                        'aria-hidden': `true`,
                                                                                    },
                                                                                ),
                                                                                D(
                                                                                    ` ` +
                                                                                        I(
                                                                                            h.value,
                                                                                        ) +
                                                                                        ` failed ` +
                                                                                        I(
                                                                                            h.value ===
                                                                                                1
                                                                                                ? `payment`
                                                                                                : `payments`,
                                                                                        ) +
                                                                                        `. See why below. `,
                                                                                    1,
                                                                                ),
                                                                            ],
                                                                        ))
                                                                      : E(
                                                                            ``,
                                                                            !0,
                                                                        ),
                                                              ],
                                                              64,
                                                          ))
                                                        : E(``, !0),
                                                ]),
                                                _: 1,
                                            },
                                        ),
                                        w(`div`, dt, [
                                            u.value
                                                ? (P(),
                                                  N(`div`, ft, [
                                                      (n[3] ||= w(
                                                          `span`,
                                                          { class: `sr-only` },
                                                          `Loading history`,
                                                          -1,
                                                      )),
                                                      T(S(je), {
                                                          class: `h-16 w-full`,
                                                      }),
                                                      (P(),
                                                      N(
                                                          O,
                                                          null,
                                                          M(4, (e) =>
                                                              T(S(je), {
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
                                                            class: F(Vt),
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
                                                              class: F(Vt),
                                                          },
                                                          ` No payments were found for this customer. `,
                                                      ))
                                                    : S(i).data.value
                                                      ? s.value
                                                          ? (P(),
                                                            N(
                                                                O,
                                                                { key: 4 },
                                                                [
                                                                    S(i).stale
                                                                        .value
                                                                        ? (P(),
                                                                          N(
                                                                              `p`,
                                                                              pt,
                                                                              [
                                                                                  (n[6] ||=
                                                                                      w(
                                                                                          `span`,
                                                                                          null,
                                                                                          `PayHub is not answering. Showing older data.`,
                                                                                          -1,
                                                                                      )),
                                                                                  T(
                                                                                      S(
                                                                                          k,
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
                                                                                                              D(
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
                                                                        : E(
                                                                              ``,
                                                                              !0,
                                                                          ),
                                                                    w(
                                                                        `section`,
                                                                        mt,
                                                                        [
                                                                            w(
                                                                                `div`,
                                                                                ht,
                                                                                [
                                                                                    (n[7] ||=
                                                                                        w(
                                                                                            `h3`,
                                                                                            {
                                                                                                id: `payments-title`,
                                                                                                class: `text-sm font-semibold`,
                                                                                            },
                                                                                            ` Payments, all time, all statuses `,
                                                                                            -1,
                                                                                        )),
                                                                                    S(
                                                                                        i,
                                                                                    )
                                                                                        .data
                                                                                        .value
                                                                                        .paymentsTotal >
                                                                                    f
                                                                                        .value
                                                                                        .length
                                                                                        ? (P(),
                                                                                          N(
                                                                                              `p`,
                                                                                              gt,
                                                                                              ` Showing ` +
                                                                                                  I(
                                                                                                      f
                                                                                                          .value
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
                                                                                        : E(
                                                                                              ``,
                                                                                              !0,
                                                                                          ),
                                                                                ],
                                                                            ),
                                                                            w(
                                                                                `div`,
                                                                                _t,
                                                                                [
                                                                                    (P(
                                                                                        !0,
                                                                                    ),
                                                                                    N(
                                                                                        O,
                                                                                        null,
                                                                                        M(
                                                                                            _.value,
                                                                                            (
                                                                                                e,
                                                                                            ) => (
                                                                                                P(),
                                                                                                N(
                                                                                                    `button`,
                                                                                                    {
                                                                                                        key: e.key,
                                                                                                        type: `button`,
                                                                                                        'aria-pressed':
                                                                                                            v.value ===
                                                                                                            e.key,
                                                                                                        class: F(
                                                                                                            [
                                                                                                                `flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring`,
                                                                                                                v.value ===
                                                                                                                e.key
                                                                                                                    ? `bg-gradient-to-br from-brand-from to-brand-to text-white`
                                                                                                                    : `bg-card text-muted-foreground ring-1 ring-border ring-inset hover:text-foreground`,
                                                                                                            ],
                                                                                                        ),
                                                                                                        onClick:
                                                                                                            (
                                                                                                                t,
                                                                                                            ) =>
                                                                                                                (g.value =
                                                                                                                    e.key),
                                                                                                    },
                                                                                                    [
                                                                                                        D(
                                                                                                            I(
                                                                                                                e.label,
                                                                                                            ) +
                                                                                                                ` `,
                                                                                                            1,
                                                                                                        ),
                                                                                                        w(
                                                                                                            `span`,
                                                                                                            {
                                                                                                                class: F(
                                                                                                                    [
                                                                                                                        `rounded-full px-1.5 text-xs tabular-nums`,
                                                                                                                        v.value ===
                                                                                                                        e.key
                                                                                                                            ? `bg-white/25`
                                                                                                                            : `bg-muted`,
                                                                                                                    ],
                                                                                                                ),
                                                                                                            },
                                                                                                            I(
                                                                                                                e.count,
                                                                                                            ),
                                                                                                            3,
                                                                                                        ),
                                                                                                    ],
                                                                                                    10,
                                                                                                    vt,
                                                                                                )
                                                                                            ),
                                                                                        ),
                                                                                        128,
                                                                                    )),
                                                                                ],
                                                                            ),
                                                                            w(
                                                                                `ol`,
                                                                                yt,
                                                                                [
                                                                                    (P(
                                                                                        !0,
                                                                                    ),
                                                                                    N(
                                                                                        O,
                                                                                        null,
                                                                                        M(
                                                                                            y.value,
                                                                                            (
                                                                                                e,
                                                                                            ) => (
                                                                                                P(),
                                                                                                N(
                                                                                                    `li`,
                                                                                                    {
                                                                                                        key: e.reference,
                                                                                                        class: `pb-4`,
                                                                                                    },
                                                                                                    [
                                                                                                        w(
                                                                                                            `div`,
                                                                                                            bt,
                                                                                                            [
                                                                                                                w(
                                                                                                                    `p`,
                                                                                                                    xt,
                                                                                                                    I(
                                                                                                                        S(
                                                                                                                            z,
                                                                                                                        )(
                                                                                                                            e.paidAt ??
                                                                                                                                e.createdAt,
                                                                                                                            a.value,
                                                                                                                        ),
                                                                                                                    ),
                                                                                                                    1,
                                                                                                                ),
                                                                                                                T(
                                                                                                                    S(
                                                                                                                        Me,
                                                                                                                    ),
                                                                                                                    {
                                                                                                                        class: F(
                                                                                                                            [
                                                                                                                                `overflow-hidden rounded-xl bg-card ring-1 ring-inset`,
                                                                                                                                e.status ===
                                                                                                                                `failed`
                                                                                                                                    ? `ring-danger-border`
                                                                                                                                    : `ring-border`,
                                                                                                                            ],
                                                                                                                        ),
                                                                                                                    },
                                                                                                                    {
                                                                                                                        default:
                                                                                                                            c(
                                                                                                                                () => [
                                                                                                                                    w(
                                                                                                                                        `div`,
                                                                                                                                        St,
                                                                                                                                        [
                                                                                                                                            w(
                                                                                                                                                `div`,
                                                                                                                                                Ct,
                                                                                                                                                [
                                                                                                                                                    w(
                                                                                                                                                        `span`,
                                                                                                                                                        wt,
                                                                                                                                                        [
                                                                                                                                                            w(
                                                                                                                                                                `span`,
                                                                                                                                                                Tt,
                                                                                                                                                                I(
                                                                                                                                                                    e.reference,
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                            T(
                                                                                                                                                                S(
                                                                                                                                                                    G,
                                                                                                                                                                ),
                                                                                                                                                                {
                                                                                                                                                                    variant:
                                                                                                                                                                        S(
                                                                                                                                                                            Ye,
                                                                                                                                                                        )(
                                                                                                                                                                            e.status,
                                                                                                                                                                        )
                                                                                                                                                                            .variant,
                                                                                                                                                                },
                                                                                                                                                                {
                                                                                                                                                                    default:
                                                                                                                                                                        c(
                                                                                                                                                                            () => [
                                                                                                                                                                                D(
                                                                                                                                                                                    I(
                                                                                                                                                                                        S(
                                                                                                                                                                                            Ye,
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
                                                                                                                                                                          G,
                                                                                                                                                                      ),
                                                                                                                                                                      {
                                                                                                                                                                          key: 0,
                                                                                                                                                                          variant: `neutral`,
                                                                                                                                                                      },
                                                                                                                                                                      {
                                                                                                                                                                          default:
                                                                                                                                                                              c(
                                                                                                                                                                                  () => [
                                                                                                                                                                                      ...(n[8] ||=
                                                                                                                                                                                          [
                                                                                                                                                                                              D(
                                                                                                                                                                                                  ` Expired `,
                                                                                                                                                                                                  -1,
                                                                                                                                                                                              ),
                                                                                                                                                                                          ]),
                                                                                                                                                                                  ],
                                                                                                                                                                              ),
                                                                                                                                                                          _: 1,
                                                                                                                                                                      },
                                                                                                                                                                  ))
                                                                                                                                                                : E(
                                                                                                                                                                      ``,
                                                                                                                                                                      !0,
                                                                                                                                                                  ),
                                                                                                                                                        ],
                                                                                                                                                    ),
                                                                                                                                                    w(
                                                                                                                                                        `span`,
                                                                                                                                                        {
                                                                                                                                                            class: F(
                                                                                                                                                                [
                                                                                                                                                                    `shrink-0 text-right text-lg leading-tight tabular-nums`,
                                                                                                                                                                    C(
                                                                                                                                                                        e.status,
                                                                                                                                                                    )
                                                                                                                                                                        ? `font-medium text-muted-foreground`
                                                                                                                                                                        : `font-semibold`,
                                                                                                                                                                ],
                                                                                                                                                            ),
                                                                                                                                                        },
                                                                                                                                                        [
                                                                                                                                                            w(
                                                                                                                                                                `span`,
                                                                                                                                                                Et,
                                                                                                                                                                I(
                                                                                                                                                                    e.currency,
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                            D(
                                                                                                                                                                I(
                                                                                                                                                                    S(
                                                                                                                                                                        R,
                                                                                                                                                                    )(
                                                                                                                                                                        e.amount,
                                                                                                                                                                        e.currency,
                                                                                                                                                                    )
                                                                                                                                                                        .amount,
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                        ],
                                                                                                                                                        2,
                                                                                                                                                    ),
                                                                                                                                                ],
                                                                                                                                            ),
                                                                                                                                            w(
                                                                                                                                                `dl`,
                                                                                                                                                Dt,
                                                                                                                                                [
                                                                                                                                                    w(
                                                                                                                                                        `div`,
                                                                                                                                                        Ot,
                                                                                                                                                        [
                                                                                                                                                            w(
                                                                                                                                                                `dt`,
                                                                                                                                                                {
                                                                                                                                                                    class: F(
                                                                                                                                                                        Y,
                                                                                                                                                                    ),
                                                                                                                                                                },
                                                                                                                                                                ` Provider `,
                                                                                                                                                            ),
                                                                                                                                                            w(
                                                                                                                                                                `dd`,
                                                                                                                                                                kt,
                                                                                                                                                                I(
                                                                                                                                                                    e.provider ??
                                                                                                                                                                        `—`,
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                        ],
                                                                                                                                                    ),
                                                                                                                                                    w(
                                                                                                                                                        `div`,
                                                                                                                                                        null,
                                                                                                                                                        [
                                                                                                                                                            w(
                                                                                                                                                                `dt`,
                                                                                                                                                                {
                                                                                                                                                                    class: F(
                                                                                                                                                                        Y,
                                                                                                                                                                    ),
                                                                                                                                                                },
                                                                                                                                                                ` Created `,
                                                                                                                                                            ),
                                                                                                                                                            w(
                                                                                                                                                                `dd`,
                                                                                                                                                                At,
                                                                                                                                                                I(
                                                                                                                                                                    S(
                                                                                                                                                                        z,
                                                                                                                                                                    )(
                                                                                                                                                                        e.createdAt,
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
                                                                                                                                                            w(
                                                                                                                                                                `dt`,
                                                                                                                                                                {
                                                                                                                                                                    class: F(
                                                                                                                                                                        Y,
                                                                                                                                                                    ),
                                                                                                                                                                },
                                                                                                                                                                `Paid`,
                                                                                                                                                            ),
                                                                                                                                                            w(
                                                                                                                                                                `dd`,
                                                                                                                                                                jt,
                                                                                                                                                                I(
                                                                                                                                                                    S(
                                                                                                                                                                        z,
                                                                                                                                                                    )(
                                                                                                                                                                        e.paidAt,
                                                                                                                                                                        a.value,
                                                                                                                                                                    ),
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                        ],
                                                                                                                                                    ),
                                                                                                                                                ],
                                                                                                                                            ),
                                                                                                                                            d(
                                                                                                                                                e,
                                                                                                                                            )
                                                                                                                                                ? (P(),
                                                                                                                                                  N(
                                                                                                                                                      `p`,
                                                                                                                                                      Mt,
                                                                                                                                                      [
                                                                                                                                                          (n[9] ||=
                                                                                                                                                              w(
                                                                                                                                                                  `span`,
                                                                                                                                                                  {
                                                                                                                                                                      class: `text-[11px] font-bold tracking-widest uppercase`,
                                                                                                                                                                  },
                                                                                                                                                                  `Why`,
                                                                                                                                                                  -1,
                                                                                                                                                              )),
                                                                                                                                                          w(
                                                                                                                                                              `span`,
                                                                                                                                                              null,
                                                                                                                                                              I(
                                                                                                                                                                  d(
                                                                                                                                                                      e,
                                                                                                                                                                  ),
                                                                                                                                                              ),
                                                                                                                                                              1,
                                                                                                                                                          ),
                                                                                                                                                      ],
                                                                                                                                                  ))
                                                                                                                                                : E(
                                                                                                                                                      ``,
                                                                                                                                                      !0,
                                                                                                                                                  ),
                                                                                                                                        ],
                                                                                                                                    ),
                                                                                                                                    T(
                                                                                                                                        S(
                                                                                                                                            Pe,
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
                                                                                                                                                            Nt,
                                                                                                                                                            [
                                                                                                                                                                w(
                                                                                                                                                                    `span`,
                                                                                                                                                                    Pt,
                                                                                                                                                                    I(
                                                                                                                                                                        e.attemptsTotal,
                                                                                                                                                                    ) +
                                                                                                                                                                        ` ` +
                                                                                                                                                                        I(
                                                                                                                                                                            e.attemptsTotal ===
                                                                                                                                                                                1
                                                                                                                                                                                ? `attempt`
                                                                                                                                                                                : `attempts`,
                                                                                                                                                                        ),
                                                                                                                                                                    1,
                                                                                                                                                                ),
                                                                                                                                                                T(
                                                                                                                                                                    S(
                                                                                                                                                                        J,
                                                                                                                                                                    ),
                                                                                                                                                                    {
                                                                                                                                                                        class: `size-4 transition-transform group-data-[state=open]:rotate-180`,
                                                                                                                                                                        'aria-hidden': `true`,
                                                                                                                                                                    },
                                                                                                                                                                ),
                                                                                                                                                            ],
                                                                                                                                                        ),
                                                                                                                                                    ],
                                                                                                                                                ),
                                                                                                                                            _: 2,
                                                                                                                                        },
                                                                                                                                        1024,
                                                                                                                                    ),
                                                                                                                                    T(
                                                                                                                                        S(
                                                                                                                                            Ne,
                                                                                                                                        ),
                                                                                                                                        null,
                                                                                                                                        {
                                                                                                                                            default:
                                                                                                                                                c(
                                                                                                                                                    () => [
                                                                                                                                                        w(
                                                                                                                                                            `div`,
                                                                                                                                                            Ft,
                                                                                                                                                            [
                                                                                                                                                                e
                                                                                                                                                                    .attempts
                                                                                                                                                                    .length ===
                                                                                                                                                                0
                                                                                                                                                                    ? (P(),
                                                                                                                                                                      N(
                                                                                                                                                                          `p`,
                                                                                                                                                                          It,
                                                                                                                                                                          ` No attempts recorded. `,
                                                                                                                                                                      ))
                                                                                                                                                                    : (P(),
                                                                                                                                                                      N(
                                                                                                                                                                          O,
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
                                                                                                                                                                                        Lt,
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
                                                                                                                                                                                  : E(
                                                                                                                                                                                        ``,
                                                                                                                                                                                        !0,
                                                                                                                                                                                    ),
                                                                                                                                                                              w(
                                                                                                                                                                                  `ol`,
                                                                                                                                                                                  null,
                                                                                                                                                                                  [
                                                                                                                                                                                      (P(
                                                                                                                                                                                          !0,
                                                                                                                                                                                      ),
                                                                                                                                                                                      N(
                                                                                                                                                                                          O,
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
                                                                                                                                                                                                          class: `group/step relative space-y-0.5 pb-3 pl-6 last:pb-0`,
                                                                                                                                                                                                      },
                                                                                                                                                                                                      [
                                                                                                                                                                                                          (n[10] ||=
                                                                                                                                                                                                              w(
                                                                                                                                                                                                                  `span`,
                                                                                                                                                                                                                  {
                                                                                                                                                                                                                      class: `absolute top-3.5 -bottom-0.5 left-1 w-px bg-border group-last/step:hidden`,
                                                                                                                                                                                                                      'aria-hidden': `true`,
                                                                                                                                                                                                                  },
                                                                                                                                                                                                                  null,
                                                                                                                                                                                                                  -1,
                                                                                                                                                                                                              )),
                                                                                                                                                                                                          w(
                                                                                                                                                                                                              `span`,
                                                                                                                                                                                                              {
                                                                                                                                                                                                                  class: F(
                                                                                                                                                                                                                      [
                                                                                                                                                                                                                          `absolute top-1 left-0 size-2.5 rounded-full ring-[3px] ring-card`,
                                                                                                                                                                                                                          x(
                                                                                                                                                                                                                              e.status,
                                                                                                                                                                                                                          ),
                                                                                                                                                                                                                      ],
                                                                                                                                                                                                                  ),
                                                                                                                                                                                                                  'aria-hidden': `true`,
                                                                                                                                                                                                              },
                                                                                                                                                                                                              null,
                                                                                                                                                                                                              2,
                                                                                                                                                                                                          ),
                                                                                                                                                                                                          w(
                                                                                                                                                                                                              `p`,
                                                                                                                                                                                                              Rt,
                                                                                                                                                                                                              [
                                                                                                                                                                                                                  T(
                                                                                                                                                                                                                      S(
                                                                                                                                                                                                                          G,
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
                                                                                                                                                                                                                                      D(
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
                                                                                                                                                                                                                  w(
                                                                                                                                                                                                                      `span`,
                                                                                                                                                                                                                      zt,
                                                                                                                                                                                                                      I(
                                                                                                                                                                                                                          S(
                                                                                                                                                                                                                              z,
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
                                                                                                                                                                                                              Bt,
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
                                                                                                                    1032,
                                                                                                                    [
                                                                                                                        `class`,
                                                                                                                    ],
                                                                                                                ),
                                                                                                            ],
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
                                                          : E(``, !0)
                                                      : (P(),
                                                        N(
                                                            `div`,
                                                            {
                                                                key: 3,
                                                                class: F([
                                                                    Vt,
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
                                                                          S(k),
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
                                                                                                  D(
                                                                                                      ` Try again `,
                                                                                                      -1,
                                                                                                  ),
                                                                                              ]),
                                                                                      ],
                                                                                  ),
                                                                              _: 1,
                                                                          },
                                                                      ))
                                                                    : E(``, !0),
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
    Ut = 25;
function Wt(e, t) {
    let n = p(`today`),
        r = p(`all`),
        i = p(``),
        a = p(1),
        o = p(!1),
        s = Ie((o, s) => {
            let c = new URLSearchParams({
                    window: n.value,
                    type: r.value,
                    page: String(a.value),
                    per_page: String(Ut),
                }),
                l = i.value.trim();
            return (
                l !== `` && c.set(`search`, l.slice(0, 100)),
                He(`${e}?${c.toString()}`, { signal: o, onWait: s }, t)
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
var Gt = { id: `customers-title`, class: `m-0` },
    Kt = {
        type: `button`,
        class: `group flex w-full items-center justify-between gap-4 px-4 py-3 text-left outline-none hover:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset`,
    },
    qt = { class: `space-y-0.5` },
    Jt = { key: 0, class: `block text-sm font-normal text-muted-foreground` },
    Yt = { class: `space-y-4 border-t border-border/60 p-4` },
    Xt = { class: `flex flex-wrap items-center gap-3` },
    Zt = [`aria-pressed`, `onClick`],
    Qt = [`aria-pressed`, `onClick`],
    $t = { class: `relative min-w-52 flex-1 sm:max-w-xs` },
    en = { key: 1, role: `status`, class: `text-sm text-muted-foreground` },
    tn = { key: 2, class: `space-y-2`, 'aria-busy': `true` },
    nn = [`aria-busy`],
    rn = { class: `text-sm text-muted-foreground tabular-nums` },
    an = { class: `font-semibold text-foreground` },
    on = { class: `overflow-x-auto rounded-lg border border-border/60` },
    sn = [`aria-label`, `onClick`],
    cn = { key: 0, class: `text-muted-foreground` },
    ln = {
        class: `mr-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase`,
    },
    un = {
        key: 0,
        'aria-label': `Customer pages`,
        class: `flex flex-wrap items-center justify-between gap-2`,
    },
    dn = { class: `text-sm text-muted-foreground tabular-nums` },
    fn = { class: `flex flex-wrap items-center gap-1` },
    pn = { key: 0, class: `px-1 text-muted-foreground`, 'aria-hidden': `true` },
    mn = `text-[11px] font-semibold tracking-widest text-muted-foreground uppercase`,
    hn = `rounded-lg px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-linear-to-br aria-pressed:from-brand-from aria-pressed:to-brand-to aria-pressed:text-white aria-pressed:shadow-sm`,
    gn = `inline-flex max-w-full gap-0.5 overflow-x-auto rounded-xl border border-border bg-card p-1 shadow-sm`,
    _n = `rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground`,
    vn = `flex flex-wrap items-center gap-3 rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning ring-1 ring-warning-border ring-inset`,
    yn = x({
        __name: `CustomersCard`,
        props: { url: {} },
        setup(e, { expose: t }) {
            let n = Wt(e.url),
                r = p(!0),
                i = p(null),
                a = A(() => n.data.value?.meta ?? null),
                s = A(() => n.data.value?.timezone ?? null),
                u = A(() =>
                    a.value ? Qe(a.value.page, a.value.lastPage) : [],
                ),
                f = A(() => n.loading.value && !n.data.value);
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
                        S(Me),
                        {
                            as: `section`,
                            open: r.value,
                            class: `overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm`,
                            'aria-labelledby': `customers-title`,
                            'onUpdate:open': h,
                        },
                        {
                            default: c(() => [
                                w(`h2`, Gt, [
                                    T(
                                        S(Pe),
                                        { 'as-child': `` },
                                        {
                                            default: c(() => [
                                                w(`button`, Kt, [
                                                    w(`span`, qt, [
                                                        w(
                                                            `span`,
                                                            {
                                                                class: F([
                                                                    mn,
                                                                    `block`,
                                                                ]),
                                                            },
                                                            `Customers`,
                                                            2,
                                                        ),
                                                        r.value
                                                            ? E(``, !0)
                                                            : (P(),
                                                              N(
                                                                  `span`,
                                                                  Jt,
                                                                  ` Open to see who paid, and each customer's history. `,
                                                              )),
                                                    ]),
                                                    T(S(J), {
                                                        class: `size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180`,
                                                        'aria-hidden': `true`,
                                                    }),
                                                ]),
                                            ]),
                                            _: 1,
                                        },
                                    ),
                                ]),
                                T(S(Ne), null, {
                                    default: c(() => [
                                        w(`div`, Yt, [
                                            w(`div`, Xt, [
                                                w(
                                                    `div`,
                                                    {
                                                        role: `group`,
                                                        'aria-label': `Window`,
                                                        class: F(gn),
                                                    },
                                                    [
                                                        (P(!0),
                                                        N(
                                                            O,
                                                            null,
                                                            M(
                                                                S(Ge),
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
                                                                                hn,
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
                                                                        Zt,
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
                                                        class: F(gn),
                                                    },
                                                    [
                                                        (P(!0),
                                                        N(
                                                            O,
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
                                                                                    .type
                                                                                    .value ===
                                                                                e.key,
                                                                            class: F(
                                                                                hn,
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
                                                                        Qt,
                                                                    )
                                                                ),
                                                            ),
                                                            128,
                                                        )),
                                                    ],
                                                ),
                                                w(`div`, $t, [
                                                    T(S(Ae), {
                                                        class: `pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground`,
                                                        'aria-hidden': `true`,
                                                    }),
                                                    T(
                                                        S(fe),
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
                                                          class: F(vn),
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
                                                          T(
                                                              S(k),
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
                                                                                  D(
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
                                                : E(``, !0),
                                            S(n).waiting.value > 0
                                                ? (P(),
                                                  N(
                                                      `p`,
                                                      en,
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
                                                : E(``, !0),
                                            f.value
                                                ? (P(),
                                                  N(`div`, tn, [
                                                      (o[7] ||= w(
                                                          `span`,
                                                          { class: `sr-only` },
                                                          `Loading customers`,
                                                          -1,
                                                      )),
                                                      (P(),
                                                      N(
                                                          O,
                                                          null,
                                                          M(6, (e) =>
                                                              T(S(je), {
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
                                                            class: F(_n),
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
                                                                  class: F(_n),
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
                                                                  w(`p`, rn, [
                                                                      w(
                                                                          `span`,
                                                                          an,
                                                                          I(
                                                                              a
                                                                                  .value
                                                                                  ?.total,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      D(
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
                                                                  w(`div`, on, [
                                                                      T(
                                                                          S(U),
                                                                          null,
                                                                          {
                                                                              default:
                                                                                  c(
                                                                                      () => [
                                                                                          T(
                                                                                              S(
                                                                                                  q,
                                                                                              ),
                                                                                              {
                                                                                                  class: `sr-only`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      c(
                                                                                                          () => [
                                                                                                              D(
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
                                                                                          T(
                                                                                              S(
                                                                                                  H,
                                                                                              ),
                                                                                              {
                                                                                                  class: `bg-muted/40`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      c(
                                                                                                          () => [
                                                                                                              T(
                                                                                                                  S(
                                                                                                                      K,
                                                                                                                  ),
                                                                                                                  {
                                                                                                                      class: `hover:bg-transparent`,
                                                                                                                  },
                                                                                                                  {
                                                                                                                      default:
                                                                                                                          c(
                                                                                                                              () => [
                                                                                                                                  T(
                                                                                                                                      S(
                                                                                                                                          W,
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
                                                                                                                                                              D(
                                                                                                                                                                  `Email`,
                                                                                                                                                                  -1,
                                                                                                                                                              ),
                                                                                                                                                          ]),
                                                                                                                                                  ],
                                                                                                                                              ),
                                                                                                                                          _: 1,
                                                                                                                                      },
                                                                                                                                  ),
                                                                                                                                  T(
                                                                                                                                      S(
                                                                                                                                          W,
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
                                                                                                                                                              D(
                                                                                                                                                                  `Name`,
                                                                                                                                                                  -1,
                                                                                                                                                              ),
                                                                                                                                                          ]),
                                                                                                                                                  ],
                                                                                                                                              ),
                                                                                                                                          _: 1,
                                                                                                                                      },
                                                                                                                                  ),
                                                                                                                                  T(
                                                                                                                                      S(
                                                                                                                                          W,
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
                                                                                                                                                              D(
                                                                                                                                                                  `Type`,
                                                                                                                                                                  -1,
                                                                                                                                                              ),
                                                                                                                                                          ]),
                                                                                                                                                  ],
                                                                                                                                              ),
                                                                                                                                          _: 1,
                                                                                                                                      },
                                                                                                                                  ),
                                                                                                                                  T(
                                                                                                                                      S(
                                                                                                                                          W,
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
                                                                                                                                                              D(
                                                                                                                                                                  `Paid payments`,
                                                                                                                                                                  -1,
                                                                                                                                                              ),
                                                                                                                                                          ]),
                                                                                                                                                  ],
                                                                                                                                              ),
                                                                                                                                          _: 1,
                                                                                                                                      },
                                                                                                                                  ),
                                                                                                                                  T(
                                                                                                                                      S(
                                                                                                                                          W,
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
                                                                                                                                                              D(
                                                                                                                                                                  `Paid`,
                                                                                                                                                                  -1,
                                                                                                                                                              ),
                                                                                                                                                          ]),
                                                                                                                                                  ],
                                                                                                                                              ),
                                                                                                                                          _: 1,
                                                                                                                                      },
                                                                                                                                  ),
                                                                                                                                  T(
                                                                                                                                      S(
                                                                                                                                          W,
                                                                                                                                      ),
                                                                                                                                      {
                                                                                                                                          scope: `col`,
                                                                                                                                          class: `px-4`,
                                                                                                                                      },
                                                                                                                                      {
                                                                                                                                          default:
                                                                                                                                              c(
                                                                                                                                                  () => [
                                                                                                                                                      D(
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
                                                                                          T(
                                                                                              S(
                                                                                                  B,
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
                                                                                                                  O,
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
                                                                                                                                  K,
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
                                                                                                                                              T(
                                                                                                                                                  S(
                                                                                                                                                      V,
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
                                                                                                                                                                      sn,
                                                                                                                                                                  ),
                                                                                                                                                              ],
                                                                                                                                                          ),
                                                                                                                                                      _: 2,
                                                                                                                                                  },
                                                                                                                                                  1024,
                                                                                                                                              ),
                                                                                                                                              T(
                                                                                                                                                  S(
                                                                                                                                                      V,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-sm`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  D(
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
                                                                                                                                              T(
                                                                                                                                                  S(
                                                                                                                                                      V,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  T(
                                                                                                                                                                      S(
                                                                                                                                                                          G,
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
                                                                                                                                                                                      D(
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
                                                                                                                                              T(
                                                                                                                                                  S(
                                                                                                                                                      V,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-right text-sm tabular-nums`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  D(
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
                                                                                                                                              T(
                                                                                                                                                  S(
                                                                                                                                                      V,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-sm tabular-nums`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  S(
                                                                                                                                                                      Ze,
                                                                                                                                                                  )(
                                                                                                                                                                      e.paid,
                                                                                                                                                                  )
                                                                                                                                                                      .length ===
                                                                                                                                                                  0
                                                                                                                                                                      ? (P(),
                                                                                                                                                                        N(
                                                                                                                                                                            `span`,
                                                                                                                                                                            cn,
                                                                                                                                                                            `—`,
                                                                                                                                                                        ))
                                                                                                                                                                      : E(
                                                                                                                                                                            ``,
                                                                                                                                                                            !0,
                                                                                                                                                                        ),
                                                                                                                                                                  (P(
                                                                                                                                                                      !0,
                                                                                                                                                                  ),
                                                                                                                                                                  N(
                                                                                                                                                                      O,
                                                                                                                                                                      null,
                                                                                                                                                                      M(
                                                                                                                                                                          S(
                                                                                                                                                                              Ze,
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
                                                                                                                                                                                          ln,
                                                                                                                                                                                          I(
                                                                                                                                                                                              e,
                                                                                                                                                                                          ),
                                                                                                                                                                                          1,
                                                                                                                                                                                      ),
                                                                                                                                                                                      D(
                                                                                                                                                                                          I(
                                                                                                                                                                                              S(
                                                                                                                                                                                                  R,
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
                                                                                                                                              T(
                                                                                                                                                  S(
                                                                                                                                                      V,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-sm whitespace-normal tabular-nums`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  D(
                                                                                                                                                                      I(
                                                                                                                                                                          S(
                                                                                                                                                                              z,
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
                                                                            un,
                                                                            [
                                                                                w(
                                                                                    `p`,
                                                                                    dn,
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
                                                                                    fn,
                                                                                    [
                                                                                        T(
                                                                                            S(
                                                                                                k,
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
                                                                                                                    D(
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
                                                                                            O,
                                                                                            null,
                                                                                            M(
                                                                                                u.value,
                                                                                                (
                                                                                                    e,
                                                                                                    t,
                                                                                                ) => (
                                                                                                    P(),
                                                                                                    N(
                                                                                                        O,
                                                                                                        {
                                                                                                            key: `${e}-${t}`,
                                                                                                        },
                                                                                                        [
                                                                                                            e ===
                                                                                                            null
                                                                                                                ? (P(),
                                                                                                                  N(
                                                                                                                      `span`,
                                                                                                                      pn,
                                                                                                                      `…`,
                                                                                                                  ))
                                                                                                                : (P(),
                                                                                                                  m(
                                                                                                                      S(
                                                                                                                          k,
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
                                                                                                                                      D(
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
                                                                                        T(
                                                                                            S(
                                                                                                k,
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
                                                                                                                    D(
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
                                                                      : E(
                                                                            ``,
                                                                            !0,
                                                                        ),
                                                              ],
                                                              10,
                                                              nn,
                                                          ))
                                                    : (P(),
                                                      N(
                                                          `div`,
                                                          {
                                                              key: 4,
                                                              class: F([
                                                                  _n,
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
                                                                        S(k),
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
                                                                                                D(
                                                                                                    ` Try again `,
                                                                                                    -1,
                                                                                                ),
                                                                                            ]),
                                                                                    ],
                                                                                ),
                                                                            _: 1,
                                                                        },
                                                                    ))
                                                                  : E(``, !0),
                                                          ],
                                                          2,
                                                      )),
                                        ]),
                                    ]),
                                    _: 1,
                                }),
                                T(
                                    Ht,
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
    bn = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    xn = { class: `space-y-2.5` },
    Sn = {
        class: `flex flex-wrap items-center justify-between gap-x-4 gap-y-3`,
    },
    Cn = { class: `flex min-w-0 flex-wrap items-center gap-3` },
    wn = {
        class: `text-3xl leading-tight font-bold tracking-tight break-words`,
    },
    Tn = {
        key: 0,
        role: `group`,
        'aria-label': `Period`,
        class: `inline-flex w-full max-w-full gap-0.5 overflow-x-auto rounded-xl border border-border bg-card p-1 shadow-sm sm:w-auto`,
    },
    En = [`aria-pressed`, `onClick`],
    Dn = {
        class: `flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground`,
    },
    On = [`href`, `aria-label`],
    kn = {
        key: 0,
        class: `size-1 rounded-full bg-border`,
        'aria-hidden': `true`,
    },
    An = {
        key: 0,
        class: `rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground`,
    },
    jn = { class: `grid gap-4 md:grid-cols-[1.5fr_1fr_1fr]` },
    Mn = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `paid-title`,
    },
    Nn = { key: 0, class: `text-sm text-muted-foreground` },
    Pn = { key: 1, class: `divide-y divide-border/50` },
    Fn = {
        class: `w-9 shrink-0 text-xs font-semibold tracking-wider text-muted-foreground uppercase`,
    },
    In = {
        class: `mr-auto text-2xl font-semibold tracking-tight tabular-nums`,
    },
    Ln = { class: `text-xs text-muted-foreground tabular-nums` },
    Rn = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `links-title`,
    },
    zn = { class: `text-4xl font-semibold tracking-tight tabular-nums` },
    Bn = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `attention-title`,
    },
    Vn = { class: `text-4xl font-semibold tracking-tight tabular-nums` },
    Hn = { class: `flex flex-wrap gap-2` },
    Un = { key: 1, class: `flex items-center gap-3` },
    Wn = {
        class: `flex size-11 shrink-0 items-center justify-center rounded-full bg-success-soft ring-1 ring-success-border ring-inset`,
    },
    Gn = { class: `grid gap-4 lg:grid-cols-[1fr_1.25fr]` },
    Kn = {
        class: `space-y-4 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `outcomes-title`,
    },
    qn = {
        class: `flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-muted`,
        'aria-hidden': `true`,
    },
    Jn = { class: `divide-y divide-border/50` },
    Yn = { class: `text-sm` },
    Xn = { class: `text-base font-semibold tabular-nums` },
    Zn = { class: `text-right text-xs text-muted-foreground tabular-nums` },
    Qn = {
        key: 0,
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `compare-title`,
    },
    $n = { class: `overflow-x-auto` },
    er = { id: `pulls-title`, class: `m-0` },
    tr = {
        type: `button`,
        class: `group flex w-full items-center justify-between gap-4 px-4 py-3 text-left outline-none hover:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset`,
    },
    nr = { class: `space-y-0.5` },
    rr = { key: 0, class: `block text-sm font-normal text-muted-foreground` },
    ir = { class: `overflow-x-auto border-t border-border/60` },
    ar = {
        class: `inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-semibold text-foreground`,
    },
    or = { key: 2, class: `text-xs text-muted-foreground` },
    X = `text-[11px] font-semibold tracking-widest text-muted-foreground uppercase`,
    Z = `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset`,
    sr = `h-auto px-3 py-2 text-right`,
    Q = `px-3 py-2 text-right text-sm tabular-nums`,
    $ = `px-3 py-2 text-sm font-normal tracking-normal text-muted-foreground normal-case`,
    cr = x({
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
                s = p(t.deployment.range ? `custom` : `today`);
            ee(
                () => t.deployment.range,
                (e) => {
                    s.value = e ? `custom` : `today`;
                },
            );
            let l = A(() => {
                    let e = t.deployment.range;
                    return e
                        ? [
                              ...a,
                              {
                                  key: `custom`,
                                  label: ue(e.from, e.to) ?? `Custom`,
                              },
                          ]
                        : a;
                }),
                u = p(null),
                d = {
                    today: `today`,
                    thisMonth: `this_month`,
                    last30Days: `last_30_days`,
                    allTime: `all_time`,
                };
            function g(e) {
                s.value !== `custom` && u.value?.show(d[s.value], e);
            }
            let _ = A(() => Ce(t.deployment.state)),
                y = A(() =>
                    Se(
                        t.deployment.state,
                        t.deployment.reason,
                        t.deployment.windows !== null,
                    ),
                ),
                x = A(() =>
                    s.value === `custom`
                        ? t.deployment.custom
                        : t.deployment.windows?.[s.value],
                ),
                C = A(
                    () => l.value.find((e) => e.key === s.value)?.label ?? ``,
                ),
                k = A(() => {
                    let e = x.value;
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
                                  paid: R(e.completed[t] ?? 0, t).amount,
                                  pending: e.pending[t] ?? 0,
                                  pendingText: R(e.pending[t] ?? 0, t).amount,
                              }))
                        : [];
                }),
                j = A(() =>
                    x.value ? x.value.links.failed + x.value.links.pending : 0,
                ),
                ne = A(() => {
                    let e = t.deployment.windows;
                    if (!e) return [];
                    let n = a.map((t) => e[t.key]);
                    return [
                        ...new Set(n.flatMap((e) => Object.keys(e.completed))),
                    ]
                        .filter((e) => n.some((t) => (t.completed[e] ?? 0) > 0))
                        .sort();
                });
            function re(e) {
                let t = x.value?.links.total ?? 0;
                return t > 0 ? `${(e / t) * 100}%` : `0%`;
            }
            (r(() => {
                te({
                    breadcrumbs: [
                        { title: `Dashboard`, href: ge() },
                        { title: `Deployments`, href: he() },
                        { title: t.deployment.name, href: n.url },
                    ],
                });
            }),
                f(6e4, {
                    only: [`deployment`],
                    onHttpException: (e) => {
                        if (e.status === 404) return (i.visit(he()), !1);
                    },
                }));
            let ie = { scheduled: `Scheduled`, manual: `Manual` };
            function L(e) {
                return e.ok ? `None` : (e.reason ?? `No reason saved`);
            }
            return (t, n) => (
                P(),
                N(
                    O,
                    null,
                    [
                        T(S(v), { title: e.deployment.name }, null, 8, [
                            `title`,
                        ]),
                        w(`div`, bn, [
                            w(`header`, xn, [
                                w(`div`, Sn, [
                                    w(`div`, Cn, [
                                        w(`h1`, wn, I(e.deployment.name), 1),
                                        _.value
                                            ? (P(),
                                              m(
                                                  S(G),
                                                  {
                                                      key: 0,
                                                      variant: _.value.variant,
                                                  },
                                                  {
                                                      default: c(() => [
                                                          D(
                                                              I(_.value.label),
                                                              1,
                                                          ),
                                                      ]),
                                                      _: 1,
                                                  },
                                                  8,
                                                  [`variant`],
                                              ))
                                            : E(``, !0),
                                    ]),
                                    e.deployment.windows || e.deployment.range
                                        ? (P(),
                                          N(`div`, Tn, [
                                              (P(!0),
                                              N(
                                                  O,
                                                  null,
                                                  M(
                                                      l.value,
                                                      (e) => (
                                                          P(),
                                                          N(
                                                              `button`,
                                                              {
                                                                  key: e.key,
                                                                  type: `button`,
                                                                  'aria-pressed':
                                                                      s.value ===
                                                                      e.key,
                                                                  class: `flex-1 rounded-lg px-4 py-1.5 text-sm font-semibold whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-linear-to-br aria-pressed:from-brand-from aria-pressed:to-brand-to aria-pressed:text-white aria-pressed:shadow-sm sm:flex-none`,
                                                                  onClick: (
                                                                      t,
                                                                  ) =>
                                                                      (s.value =
                                                                          e.key),
                                                              },
                                                              I(e.label),
                                                              9,
                                                              En,
                                                          )
                                                      ),
                                                  ),
                                                  128,
                                              )),
                                          ]))
                                        : E(``, !0),
                                ]),
                                w(`div`, Dn, [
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
                                                  D(
                                                      I(e.deployment.domain) +
                                                          ` `,
                                                      1,
                                                  ),
                                                  T(S(ke), {
                                                      class: `size-3.5 opacity-80 transition-transform group-hover/link:translate-x-px group-hover/link:-translate-y-px motion-reduce:transition-none`,
                                                      'aria-hidden': `true`,
                                                  }),
                                              ],
                                              8,
                                              On,
                                          ))
                                        : E(``, !0),
                                    e.deployment.updatedAt
                                        ? (P(),
                                          N(
                                              O,
                                              { key: 1 },
                                              [
                                                  e.deployment.domain
                                                      ? (P(), N(`span`, kn))
                                                      : E(``, !0),
                                                  w(`p`, null, [
                                                      (n[0] ||= D(
                                                          ` Last updated `,
                                                          -1,
                                                      )),
                                                      T(
                                                          se,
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
                                        : E(``, !0),
                                ]),
                                (P(!0),
                                N(
                                    O,
                                    null,
                                    M(
                                        y.value,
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
                            T(ce, { range: e.deployment.range }, null, 8, [
                                `range`,
                            ]),
                            x.value
                                ? (P(),
                                  N(
                                      O,
                                      { key: 1 },
                                      [
                                          w(`div`, jn, [
                                              w(`section`, Mn, [
                                                  w(
                                                      `h2`,
                                                      {
                                                          id: `paid-title`,
                                                          class: F(X),
                                                      },
                                                      ` Money paid · ` +
                                                          I(C.value),
                                                      1,
                                                  ),
                                                  k.value.length === 0
                                                      ? (P(),
                                                        N(
                                                            `p`,
                                                            Nn,
                                                            ` No payments `,
                                                        ))
                                                      : (P(),
                                                        N(`ul`, Pn, [
                                                            (P(!0),
                                                            N(
                                                                O,
                                                                null,
                                                                M(
                                                                    k.value,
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
                                                                                    Fn,
                                                                                    I(
                                                                                        e.code,
                                                                                    ),
                                                                                    1,
                                                                                ),
                                                                                w(
                                                                                    `span`,
                                                                                    In,
                                                                                    I(
                                                                                        e.paid,
                                                                                    ),
                                                                                    1,
                                                                                ),
                                                                                w(
                                                                                    `span`,
                                                                                    Ln,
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
                                                  x.value.customers
                                                      ? (P(),
                                                        m(
                                                            oe,
                                                            {
                                                                key: 2,
                                                                customers:
                                                                    x.value
                                                                        .customers,
                                                                interactive:
                                                                    s.value !==
                                                                    `custom`,
                                                                onOpen: g,
                                                            },
                                                            null,
                                                            8,
                                                            [
                                                                `customers`,
                                                                `interactive`,
                                                            ],
                                                        ))
                                                      : E(``, !0),
                                                  (n[1] ||= w(
                                                      `p`,
                                                      {
                                                          class: `text-xs text-muted-foreground`,
                                                      },
                                                      ` Counted by the date each payment was paid. This includes links created earlier. `,
                                                      -1,
                                                  )),
                                              ]),
                                              w(`section`, Rn, [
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
                                                      zn,
                                                      I(x.value.links.total),
                                                      1,
                                                  ),
                                                  w(`p`, null, [
                                                      x.value.links.total > 0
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
                                                                    S(le)(
                                                                        x.value
                                                                            .links
                                                                            .completed,
                                                                        x.value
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
                                              w(`section`, Bn, [
                                                  w(
                                                      `h2`,
                                                      {
                                                          id: `attention-title`,
                                                          class: F(X),
                                                      },
                                                      ` Needs attention `,
                                                  ),
                                                  j.value > 0
                                                      ? (P(),
                                                        N(
                                                            O,
                                                            { key: 0 },
                                                            [
                                                                w(
                                                                    `p`,
                                                                    Vn,
                                                                    I(j.value),
                                                                    1,
                                                                ),
                                                                w(`p`, Hn, [
                                                                    x.value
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
                                                                                  x
                                                                                      .value
                                                                                      .links
                                                                                      .failed,
                                                                              ) +
                                                                                  ` failed `,
                                                                              3,
                                                                          ))
                                                                        : E(
                                                                              ``,
                                                                              !0,
                                                                          ),
                                                                    x.value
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
                                                                                  x
                                                                                      .value
                                                                                      .links
                                                                                      .pending,
                                                                              ) +
                                                                                  ` pending `,
                                                                              3,
                                                                          ))
                                                                        : E(
                                                                              ``,
                                                                              !0,
                                                                          ),
                                                                ]),
                                                            ],
                                                            64,
                                                        ))
                                                      : (P(),
                                                        N(`div`, Un, [
                                                            w(`span`, Wn, [
                                                                T(S(me), {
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
                                          w(`div`, Gn, [
                                              w(`section`, Kn, [
                                                  w(
                                                      `h2`,
                                                      {
                                                          id: `outcomes-title`,
                                                          class: F(X),
                                                      },
                                                      `Link outcomes`,
                                                  ),
                                                  w(`div`, qn, [
                                                      (P(),
                                                      N(
                                                          O,
                                                          null,
                                                          M(
                                                              o,
                                                              (e) => (
                                                                  P(),
                                                                  N(
                                                                      O,
                                                                      {
                                                                          key: e.key,
                                                                      },
                                                                      [
                                                                          x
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
                                                                                                width: re(
                                                                                                    x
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
                                                                              : E(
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
                                                  w(`ul`, Jn, [
                                                      (P(),
                                                      N(
                                                          O,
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
                                                                          Yn,
                                                                          I(
                                                                              e.label,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      w(
                                                                          `span`,
                                                                          Xn,
                                                                          I(
                                                                              x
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
                                                                          Zn,
                                                                          I(
                                                                              S(
                                                                                  le,
                                                                              )(
                                                                                  x
                                                                                      .value
                                                                                      .links[
                                                                                      e
                                                                                          .key
                                                                                  ],
                                                                                  x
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
                                              e.deployment.windows
                                                  ? (P(),
                                                    N(`section`, Qn, [
                                                        w(
                                                            `h2`,
                                                            {
                                                                id: `compare-title`,
                                                                class: F(X),
                                                            },
                                                            `All periods`,
                                                        ),
                                                        w(`div`, $n, [
                                                            T(S(U), null, {
                                                                default: c(
                                                                    () => [
                                                                        T(
                                                                            S(
                                                                                q,
                                                                            ),
                                                                            {
                                                                                class: `sr-only`,
                                                                            },
                                                                            {
                                                                                default:
                                                                                    c(
                                                                                        () => [
                                                                                            ...(n[5] ||=
                                                                                                [
                                                                                                    D(
                                                                                                        ` Links and money for every period `,
                                                                                                        -1,
                                                                                                    ),
                                                                                                ]),
                                                                                        ],
                                                                                    ),
                                                                                _: 1,
                                                                            },
                                                                        ),
                                                                        T(
                                                                            S(
                                                                                H,
                                                                            ),
                                                                            null,
                                                                            {
                                                                                default:
                                                                                    c(
                                                                                        () => [
                                                                                            T(
                                                                                                S(
                                                                                                    K,
                                                                                                ),
                                                                                                null,
                                                                                                {
                                                                                                    default:
                                                                                                        c(
                                                                                                            () => [
                                                                                                                T(
                                                                                                                    S(
                                                                                                                        W,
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
                                                                                                                    O,
                                                                                                                    null,
                                                                                                                    M(
                                                                                                                        a,
                                                                                                                        (
                                                                                                                            e,
                                                                                                                        ) =>
                                                                                                                            T(
                                                                                                                                S(
                                                                                                                                    W,
                                                                                                                                ),
                                                                                                                                {
                                                                                                                                    key: e.key,
                                                                                                                                    scope: `col`,
                                                                                                                                    class: F(
                                                                                                                                        [
                                                                                                                                            sr,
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
                                                                                                                                                D(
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
                                                                            },
                                                                        ),
                                                                        T(
                                                                            S(
                                                                                B,
                                                                            ),
                                                                            null,
                                                                            {
                                                                                default:
                                                                                    c(
                                                                                        () => [
                                                                                            T(
                                                                                                S(
                                                                                                    K,
                                                                                                ),
                                                                                                null,
                                                                                                {
                                                                                                    default:
                                                                                                        c(
                                                                                                            () => [
                                                                                                                T(
                                                                                                                    S(
                                                                                                                        W,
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
                                                                                                                                            D(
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
                                                                                                                    O,
                                                                                                                    null,
                                                                                                                    M(
                                                                                                                        a,
                                                                                                                        (
                                                                                                                            t,
                                                                                                                        ) =>
                                                                                                                            T(
                                                                                                                                S(
                                                                                                                                    V,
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
                                                                                                                                                D(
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
                                                                                            T(
                                                                                                S(
                                                                                                    K,
                                                                                                ),
                                                                                                null,
                                                                                                {
                                                                                                    default:
                                                                                                        c(
                                                                                                            () => [
                                                                                                                T(
                                                                                                                    S(
                                                                                                                        W,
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
                                                                                                                                            D(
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
                                                                                                                    O,
                                                                                                                    null,
                                                                                                                    M(
                                                                                                                        a,
                                                                                                                        (
                                                                                                                            t,
                                                                                                                        ) =>
                                                                                                                            T(
                                                                                                                                S(
                                                                                                                                    V,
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
                                                                                                                                                D(
                                                                                                                                                    I(
                                                                                                                                                        S(
                                                                                                                                                            le,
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
                                                                                            T(
                                                                                                S(
                                                                                                    K,
                                                                                                ),
                                                                                                null,
                                                                                                {
                                                                                                    default:
                                                                                                        c(
                                                                                                            () => [
                                                                                                                T(
                                                                                                                    S(
                                                                                                                        W,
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
                                                                                                                                            D(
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
                                                                                                                    O,
                                                                                                                    null,
                                                                                                                    M(
                                                                                                                        a,
                                                                                                                        (
                                                                                                                            t,
                                                                                                                        ) =>
                                                                                                                            T(
                                                                                                                                S(
                                                                                                                                    V,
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
                                                                                                                                                D(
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
                                                                                                O,
                                                                                                null,
                                                                                                M(
                                                                                                    ne.value,
                                                                                                    (
                                                                                                        t,
                                                                                                    ) => (
                                                                                                        P(),
                                                                                                        m(
                                                                                                            S(
                                                                                                                K,
                                                                                                            ),
                                                                                                            {
                                                                                                                key: t,
                                                                                                            },
                                                                                                            {
                                                                                                                default:
                                                                                                                    c(
                                                                                                                        () => [
                                                                                                                            T(
                                                                                                                                S(
                                                                                                                                    W,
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
                                                                                                                                                D(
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
                                                                                                                                O,
                                                                                                                                null,
                                                                                                                                M(
                                                                                                                                    a,
                                                                                                                                    (
                                                                                                                                        n,
                                                                                                                                    ) =>
                                                                                                                                        T(
                                                                                                                                            S(
                                                                                                                                                V,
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
                                                                                                                                                            D(
                                                                                                                                                                I(
                                                                                                                                                                    S(
                                                                                                                                                                        R,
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
                                                                                            T(
                                                                                                S(
                                                                                                    K,
                                                                                                ),
                                                                                                null,
                                                                                                {
                                                                                                    default:
                                                                                                        c(
                                                                                                            () => [
                                                                                                                T(
                                                                                                                    S(
                                                                                                                        W,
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
                                                                                                                                            D(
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
                                                                                                                    O,
                                                                                                                    null,
                                                                                                                    M(
                                                                                                                        a,
                                                                                                                        (
                                                                                                                            t,
                                                                                                                        ) =>
                                                                                                                            T(
                                                                                                                                S(
                                                                                                                                    V,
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
                                                                                                                                                D(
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
                                                                            },
                                                                        ),
                                                                    ],
                                                                ),
                                                                _: 1,
                                                            }),
                                                        ]),
                                                    ]))
                                                  : E(``, !0),
                                          ]),
                                      ],
                                      64,
                                  ))
                                : (P(),
                                  N(
                                      `p`,
                                      An,
                                      I(
                                          s.value === `custom`
                                              ? `No live numbers for this range`
                                              : `No data yet`,
                                      ),
                                      1,
                                  )),
                            T(
                                yn,
                                {
                                    ref_key: `customersCard`,
                                    ref: u,
                                    url: e.deployment.customersHref,
                                },
                                null,
                                8,
                                [`url`],
                            ),
                            T(
                                S(Me),
                                {
                                    as: `section`,
                                    class: `overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm`,
                                    'aria-labelledby': `pulls-title`,
                                },
                                {
                                    default: c(() => [
                                        w(`h2`, er, [
                                            T(
                                                S(Pe),
                                                { 'as-child': `` },
                                                {
                                                    default: c(() => [
                                                        w(`button`, tr, [
                                                            w(`span`, nr, [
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
                                                                          rr,
                                                                          ` No pulls yet. `,
                                                                      ))
                                                                    : E(``, !0),
                                                            ]),
                                                            T(S(J), {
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
                                                  S(Ne),
                                                  { key: 0 },
                                                  {
                                                      default: c(() => [
                                                          w(`div`, ir, [
                                                              T(S(U), null, {
                                                                  default: c(
                                                                      () => [
                                                                          T(
                                                                              S(
                                                                                  q,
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
                                                                                                      D(
                                                                                                          ` The 10 most recent pulls, newest first. `,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          T(
                                                                              S(
                                                                                  H,
                                                                              ),
                                                                              {
                                                                                  class: `bg-muted/40`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              T(
                                                                                                  S(
                                                                                                      K,
                                                                                                  ),
                                                                                                  {
                                                                                                      class: `hover:bg-transparent`,
                                                                                                  },
                                                                                                  {
                                                                                                      default:
                                                                                                          c(
                                                                                                              () => [
                                                                                                                  T(
                                                                                                                      S(
                                                                                                                          W,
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
                                                                                                                                              D(
                                                                                                                                                  `Time`,
                                                                                                                                                  -1,
                                                                                                                                              ),
                                                                                                                                          ]),
                                                                                                                                  ],
                                                                                                                              ),
                                                                                                                          _: 1,
                                                                                                                      },
                                                                                                                  ),
                                                                                                                  T(
                                                                                                                      S(
                                                                                                                          W,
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
                                                                                                                                              D(
                                                                                                                                                  `Result`,
                                                                                                                                                  -1,
                                                                                                                                              ),
                                                                                                                                          ]),
                                                                                                                                  ],
                                                                                                                              ),
                                                                                                                          _: 1,
                                                                                                                      },
                                                                                                                  ),
                                                                                                                  T(
                                                                                                                      S(
                                                                                                                          W,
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
                                                                                                                                              D(
                                                                                                                                                  ` How it started `,
                                                                                                                                                  -1,
                                                                                                                                              ),
                                                                                                                                          ]),
                                                                                                                                  ],
                                                                                                                              ),
                                                                                                                          _: 1,
                                                                                                                      },
                                                                                                                  ),
                                                                                                                  T(
                                                                                                                      S(
                                                                                                                          W,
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
                                                                                                                                              D(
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
                                                                          T(
                                                                              S(
                                                                                  B,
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
                                                                                                  O,
                                                                                                  null,
                                                                                                  M(
                                                                                                      e.pulls,
                                                                                                      (
                                                                                                          t,
                                                                                                      ) => (
                                                                                                          P(),
                                                                                                          m(
                                                                                                              S(
                                                                                                                  K,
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
                                                                                                                              T(
                                                                                                                                  S(
                                                                                                                                      V,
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
                                                                                                                                                  T(
                                                                                                                                                      se,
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
                                                                                                                              T(
                                                                                                                                  S(
                                                                                                                                      V,
                                                                                                                                  ),
                                                                                                                                  {
                                                                                                                                      class: `px-4 py-3`,
                                                                                                                                  },
                                                                                                                                  {
                                                                                                                                      default:
                                                                                                                                          c(
                                                                                                                                              () => [
                                                                                                                                                  T(
                                                                                                                                                      S(
                                                                                                                                                          G,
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
                                                                                                                                                                      D(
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
                                                                                                                              T(
                                                                                                                                  S(
                                                                                                                                      V,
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
                                                                                                                                                      ar,
                                                                                                                                                      I(
                                                                                                                                                          ie[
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
                                                                                                                              T(
                                                                                                                                  S(
                                                                                                                                      V,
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
                                                                                                                                                  D(
                                                                                                                                                      I(
                                                                                                                                                          L(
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
                                            : E(``, !0),
                                    ]),
                                    _: 1,
                                },
                            ),
                            e.deployment.windows && x.value
                                ? (P(),
                                  N(
                                      `p`,
                                      or,
                                      ` A link made yesterday and paid today counts in yesterday's links and in today's money, so the completed links and the payments of a window can differ. `,
                                  ))
                                : E(``, !0),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { cr as default };
