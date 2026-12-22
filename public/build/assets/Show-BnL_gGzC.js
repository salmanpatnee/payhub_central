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
    s as M,
    sn as N,
    st as P,
    tn as F,
    vr as I,
    xr as L,
    yr as te,
} from './wayfinder-CkT5m4Ms.js';
import { a as ne, s as re, t as R } from './useForwardExpose-BRQ1xbkl.js';
import { t as ie } from './useForwardPropsEmits-DkjsKK2s.js';
import {
    a as ae,
    i as oe,
    n as se,
    r as ce,
    t as le,
} from './DateRangePicker-B2JXxQ5g.js';
import { t as ue } from './createLucideIcon-CkBIJ9Jv.js';
import { t as de } from './Input-pFCYUc4I.js';
import {
    M as fe,
    N as pe,
    b as me,
    c as he,
    h as ge,
    k as _e,
    v as ve,
    x as ye,
    y as be,
} from './app-Dm5_cUp3.js';
import { t as z } from './formatMoney-CEozDkdg.js';
import { n as B } from './formatRelative-NlumQrE0.js';
import {
    a as V,
    i as H,
    n as U,
    o as W,
    r as G,
    s as K,
    t as q,
} from './TableRow-BmD8ouLp.js';
import { t as J } from './TableCaption-DB8rAnfK.js';
import { n as xe, t as Se } from './deploymentStatus-DAZueO0e.js';
var [Ce, we] = e(`CollapsibleRoot`),
    Te = x({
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
                i = re(r, `open`, n, {
                    defaultValue: r.defaultOpen,
                    passive: r.open === void 0,
                }),
                { disabled: a, unmountOnHide: o } = y(r);
            return (
                we({
                    contentId: ``,
                    disabled: a,
                    open: i,
                    unmountOnHide: o,
                    onOpenToggle: () => {
                        a.value || (i.value = !i.value);
                    },
                }),
                t({ open: i }),
                R(),
                (t, n) => (
                    F(),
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
    Ee = x({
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
                o = Ce();
            o.contentId ||= t(void 0, `reka-collapsible-content`);
            let l = p(),
                { forwardRef: f, currentElement: h } = R(),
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
                ne(h, `beforematch`, (e) => {
                    requestAnimationFrame(() => {
                        (o.onOpenToggle(), a(`contentFound`));
                    });
                }),
                (t, r) => (
                    F(),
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
    De = x({
        __name: `CollapsibleTrigger`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let t = e;
            R();
            let n = Ce();
            return (r, i) => (
                F(),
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
    Oe = ue({
        name: `chevron-down`,
        size: 24,
        node: [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]],
    }),
    ke = ue({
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
    Ae = ue({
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
                F(),
                P(
                    `div`,
                    {
                        'data-slot': `skeleton`,
                        class: I(
                            S(M)(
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
            let n = ie(e, t);
            return (e, t) => (
                F(),
                m(
                    S(Te),
                    u({ 'data-slot': `collapsible` }, S(n)),
                    {
                        default: c((t) => [g(e.$slots, `default`, te(a(t)))]),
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
                F(),
                m(
                    S(Ee),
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
                F(),
                m(
                    S(De),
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
                l = j(() => Object.fromEntries(Ze(s.value?.paid ?? {}))),
                u = j(() => i.loading.value && i.data.value === null);
            function d(e) {
                return e.status !== `failed` && e.status !== `cancelled`
                    ? null
                    : (e.attempts[0]?.reason ?? null);
            }
            let f = j(() => i.data.value?.payments ?? []),
                h = j(
                    () => f.value.filter((e) => e.status === `failed`).length,
                ),
                g = p(`all`),
                _ = j(() => {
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
                v = j(() =>
                    _.value.some((e) => e.key === g.value) ? g.value : `all`,
                ),
                y = j(() =>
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
                F(),
                m(
                    S(pe),
                    {
                        open: e.email !== null,
                        'onUpdate:open': (n[2] ||= (e) => !e && r(`close`)),
                    },
                    {
                        default: c(() => [
                            E(
                                S(ye),
                                {
                                    side: `right`,
                                    class: `w-full gap-0 overflow-y-auto sm:max-w-xl`,
                                },
                                {
                                    default: c(() => [
                                        E(
                                            S(be),
                                            {
                                                class: `gap-0 border-b border-border/60 bg-gradient-to-b from-brand-from/10 to-transparent p-5 pr-12`,
                                            },
                                            {
                                                default: c(() => [
                                                    E(
                                                        S(ve),
                                                        {
                                                            class: `text-[22px] leading-tight font-bold break-words`,
                                                        },
                                                        {
                                                            default: c(() => [
                                                                O(
                                                                    L(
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
                                                                    L(e.email),
                                                                    1,
                                                                ),
                                                            ]),
                                                            _: 1,
                                                        },
                                                    ),
                                                    s.value
                                                        ? (F(),
                                                          P(
                                                              k,
                                                              { key: 0 },
                                                              [
                                                                  w(`ul`, $e, [
                                                                      (F(!0),
                                                                      P(
                                                                          k,
                                                                          null,
                                                                          N(
                                                                              Object.entries(
                                                                                  l.value,
                                                                              ),
                                                                              ([
                                                                                  e,
                                                                                  t,
                                                                              ]) => (
                                                                                  F(),
                                                                                  P(
                                                                                      `li`,
                                                                                      {
                                                                                          key: e,
                                                                                          class: `flex items-baseline gap-2 rounded-xl bg-card px-3 py-2 ring-1 ring-border ring-inset`,
                                                                                      },
                                                                                      [
                                                                                          w(
                                                                                              `span`,
                                                                                              et,
                                                                                              L(
                                                                                                  e,
                                                                                              ),
                                                                                              1,
                                                                                          ),
                                                                                          w(
                                                                                              `span`,
                                                                                              tt,
                                                                                              L(
                                                                                                  S(
                                                                                                      z,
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
                                                                          ? (F(),
                                                                            P(
                                                                                `li`,
                                                                                nt,
                                                                                ` Nothing paid yet `,
                                                                            ))
                                                                          : D(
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
                                                                                      class: I(
                                                                                          Y,
                                                                                      ),
                                                                                  },
                                                                                  `Completed`,
                                                                              ),
                                                                              w(
                                                                                  `dd`,
                                                                                  at,
                                                                                  L(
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
                                                                                      class: I(
                                                                                          Y,
                                                                                      ),
                                                                                  },
                                                                                  `First paid`,
                                                                              ),
                                                                              w(
                                                                                  `dd`,
                                                                                  st,
                                                                                  L(
                                                                                      S(
                                                                                          B,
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
                                                                                      class: I(
                                                                                          Y,
                                                                                      ),
                                                                                  },
                                                                                  `Last paid`,
                                                                              ),
                                                                              w(
                                                                                  `dd`,
                                                                                  lt,
                                                                                  L(
                                                                                      S(
                                                                                          B,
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
                                                                      ? (F(),
                                                                        P(
                                                                            `p`,
                                                                            ut,
                                                                            [
                                                                                E(
                                                                                    S(
                                                                                        _e,
                                                                                    ),
                                                                                    {
                                                                                        class: `size-4 shrink-0`,
                                                                                        'aria-hidden': `true`,
                                                                                    },
                                                                                ),
                                                                                O(
                                                                                    ` ` +
                                                                                        L(
                                                                                            h.value,
                                                                                        ) +
                                                                                        ` failed ` +
                                                                                        L(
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
                                                                      : D(
                                                                            ``,
                                                                            !0,
                                                                        ),
                                                              ],
                                                              64,
                                                          ))
                                                        : D(``, !0),
                                                ]),
                                                _: 1,
                                            },
                                        ),
                                        w(`div`, dt, [
                                            u.value
                                                ? (F(),
                                                  P(`div`, ft, [
                                                      (n[3] ||= w(
                                                          `span`,
                                                          { class: `sr-only` },
                                                          `Loading history`,
                                                          -1,
                                                      )),
                                                      E(S(je), {
                                                          class: `h-16 w-full`,
                                                      }),
                                                      (F(),
                                                      P(
                                                          k,
                                                          null,
                                                          N(4, (e) =>
                                                              E(S(je), {
                                                                  key: e,
                                                                  class: `h-14 w-full`,
                                                              }),
                                                          ),
                                                          64,
                                                      )),
                                                  ]))
                                                : S(i).error.value ===
                                                    `not_enabled`
                                                  ? (F(),
                                                    P(
                                                        `p`,
                                                        {
                                                            key: 1,
                                                            class: I(Vt),
                                                        },
                                                        ` Customer details are not enabled on this deployment `,
                                                    ))
                                                  : S(i).error.value ===
                                                      `not_found`
                                                    ? (F(),
                                                      P(
                                                          `p`,
                                                          {
                                                              key: 2,
                                                              class: I(Vt),
                                                          },
                                                          ` No payments were found for this customer. `,
                                                      ))
                                                    : S(i).data.value
                                                      ? s.value
                                                          ? (F(),
                                                            P(
                                                                k,
                                                                { key: 4 },
                                                                [
                                                                    S(i).stale
                                                                        .value
                                                                        ? (F(),
                                                                          P(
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
                                                                                        ? (F(),
                                                                                          P(
                                                                                              `p`,
                                                                                              gt,
                                                                                              ` Showing ` +
                                                                                                  L(
                                                                                                      f
                                                                                                          .value
                                                                                                          .length,
                                                                                                  ) +
                                                                                                  ` of ` +
                                                                                                  L(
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
                                                                                ],
                                                                            ),
                                                                            w(
                                                                                `div`,
                                                                                _t,
                                                                                [
                                                                                    (F(
                                                                                        !0,
                                                                                    ),
                                                                                    P(
                                                                                        k,
                                                                                        null,
                                                                                        N(
                                                                                            _.value,
                                                                                            (
                                                                                                e,
                                                                                            ) => (
                                                                                                F(),
                                                                                                P(
                                                                                                    `button`,
                                                                                                    {
                                                                                                        key: e.key,
                                                                                                        type: `button`,
                                                                                                        'aria-pressed':
                                                                                                            v.value ===
                                                                                                            e.key,
                                                                                                        class: I(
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
                                                                                                        O(
                                                                                                            L(
                                                                                                                e.label,
                                                                                                            ) +
                                                                                                                ` `,
                                                                                                            1,
                                                                                                        ),
                                                                                                        w(
                                                                                                            `span`,
                                                                                                            {
                                                                                                                class: I(
                                                                                                                    [
                                                                                                                        `rounded-full px-1.5 text-xs tabular-nums`,
                                                                                                                        v.value ===
                                                                                                                        e.key
                                                                                                                            ? `bg-white/25`
                                                                                                                            : `bg-muted`,
                                                                                                                    ],
                                                                                                                ),
                                                                                                            },
                                                                                                            L(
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
                                                                                    (F(
                                                                                        !0,
                                                                                    ),
                                                                                    P(
                                                                                        k,
                                                                                        null,
                                                                                        N(
                                                                                            y.value,
                                                                                            (
                                                                                                e,
                                                                                            ) => (
                                                                                                F(),
                                                                                                P(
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
                                                                                                                    L(
                                                                                                                        S(
                                                                                                                            B,
                                                                                                                        )(
                                                                                                                            e.paidAt ??
                                                                                                                                e.createdAt,
                                                                                                                            a.value,
                                                                                                                        ),
                                                                                                                    ),
                                                                                                                    1,
                                                                                                                ),
                                                                                                                E(
                                                                                                                    S(
                                                                                                                        Me,
                                                                                                                    ),
                                                                                                                    {
                                                                                                                        class: I(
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
                                                                                                                                                                L(
                                                                                                                                                                    e.reference,
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                            E(
                                                                                                                                                                S(
                                                                                                                                                                    K,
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
                                                                                                                                                                                O(
                                                                                                                                                                                    L(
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
                                                                                                                                                                ? (F(),
                                                                                                                                                                  m(
                                                                                                                                                                      S(
                                                                                                                                                                          K,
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
                                                                                                                                                        {
                                                                                                                                                            class: I(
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
                                                                                                                                                                L(
                                                                                                                                                                    e.currency,
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                            O(
                                                                                                                                                                L(
                                                                                                                                                                    S(
                                                                                                                                                                        z,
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
                                                                                                                                                                    class: I(
                                                                                                                                                                        Y,
                                                                                                                                                                    ),
                                                                                                                                                                },
                                                                                                                                                                ` Provider `,
                                                                                                                                                            ),
                                                                                                                                                            w(
                                                                                                                                                                `dd`,
                                                                                                                                                                kt,
                                                                                                                                                                L(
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
                                                                                                                                                                    class: I(
                                                                                                                                                                        Y,
                                                                                                                                                                    ),
                                                                                                                                                                },
                                                                                                                                                                ` Created `,
                                                                                                                                                            ),
                                                                                                                                                            w(
                                                                                                                                                                `dd`,
                                                                                                                                                                At,
                                                                                                                                                                L(
                                                                                                                                                                    S(
                                                                                                                                                                        B,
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
                                                                                                                                                                    class: I(
                                                                                                                                                                        Y,
                                                                                                                                                                    ),
                                                                                                                                                                },
                                                                                                                                                                `Paid`,
                                                                                                                                                            ),
                                                                                                                                                            w(
                                                                                                                                                                `dd`,
                                                                                                                                                                jt,
                                                                                                                                                                L(
                                                                                                                                                                    S(
                                                                                                                                                                        B,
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
                                                                                                                                                ? (F(),
                                                                                                                                                  P(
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
                                                                                                                                                              L(
                                                                                                                                                                  d(
                                                                                                                                                                      e,
                                                                                                                                                                  ),
                                                                                                                                                              ),
                                                                                                                                                              1,
                                                                                                                                                          ),
                                                                                                                                                      ],
                                                                                                                                                  ))
                                                                                                                                                : D(
                                                                                                                                                      ``,
                                                                                                                                                      !0,
                                                                                                                                                  ),
                                                                                                                                        ],
                                                                                                                                    ),
                                                                                                                                    E(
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
                                                                                                                                                                    L(
                                                                                                                                                                        e.attemptsTotal,
                                                                                                                                                                    ) +
                                                                                                                                                                        ` ` +
                                                                                                                                                                        L(
                                                                                                                                                                            e.attemptsTotal ===
                                                                                                                                                                                1
                                                                                                                                                                                ? `attempt`
                                                                                                                                                                                : `attempts`,
                                                                                                                                                                        ),
                                                                                                                                                                    1,
                                                                                                                                                                ),
                                                                                                                                                                E(
                                                                                                                                                                    S(
                                                                                                                                                                        Oe,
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
                                                                                                                                    E(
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
                                                                                                                                                                    ? (F(),
                                                                                                                                                                      P(
                                                                                                                                                                          `p`,
                                                                                                                                                                          It,
                                                                                                                                                                          ` No attempts recorded. `,
                                                                                                                                                                      ))
                                                                                                                                                                    : (F(),
                                                                                                                                                                      P(
                                                                                                                                                                          k,
                                                                                                                                                                          {
                                                                                                                                                                              key: 1,
                                                                                                                                                                          },
                                                                                                                                                                          [
                                                                                                                                                                              e.attemptsTotal >
                                                                                                                                                                              e
                                                                                                                                                                                  .attempts
                                                                                                                                                                                  .length
                                                                                                                                                                                  ? (F(),
                                                                                                                                                                                    P(
                                                                                                                                                                                        `p`,
                                                                                                                                                                                        Lt,
                                                                                                                                                                                        ` Showing ` +
                                                                                                                                                                                            L(
                                                                                                                                                                                                e
                                                                                                                                                                                                    .attempts
                                                                                                                                                                                                    .length,
                                                                                                                                                                                            ) +
                                                                                                                                                                                            ` of ` +
                                                                                                                                                                                            L(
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
                                                                                                                                                                                  null,
                                                                                                                                                                                  [
                                                                                                                                                                                      (F(
                                                                                                                                                                                          !0,
                                                                                                                                                                                      ),
                                                                                                                                                                                      P(
                                                                                                                                                                                          k,
                                                                                                                                                                                          null,
                                                                                                                                                                                          N(
                                                                                                                                                                                              e.attempts,
                                                                                                                                                                                              (
                                                                                                                                                                                                  e,
                                                                                                                                                                                                  t,
                                                                                                                                                                                              ) => (
                                                                                                                                                                                                  F(),
                                                                                                                                                                                                  P(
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
                                                                                                                                                                                                                  class: I(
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
                                                                                                                                                                                                                  E(
                                                                                                                                                                                                                      S(
                                                                                                                                                                                                                          K,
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
                                                                                                                                                                                                                                          L(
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
                                                                                                                                                                                                                      L(
                                                                                                                                                                                                                          S(
                                                                                                                                                                                                                              B,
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
                                                                                                                                                                                                              L(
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
                                                          : D(``, !0)
                                                      : (F(),
                                                        P(
                                                            `div`,
                                                            {
                                                                key: 3,
                                                                class: I([
                                                                    Vt,
                                                                    `space-y-3`,
                                                                ]),
                                                            },
                                                            [
                                                                w(
                                                                    `p`,
                                                                    null,
                                                                    L(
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
                                                                    ? (F(),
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
    Ut = 25;
function Wt(e, t, n = () => null) {
    let r = p(n() ? `custom` : `today`),
        i = p(`all`),
        a = p(``),
        o = p(1),
        s = p(!1),
        c = Ie((s, c) => {
            let u = r.value === `custom` ? n() : null,
                d = new URLSearchParams(
                    u
                        ? { from: u.from, to: u.to }
                        : { window: r.value === `custom` ? `today` : r.value },
                );
            (d.set(`type`, i.value),
                d.set(`page`, String(o.value)),
                d.set(`per_page`, String(Ut)));
            let f = a.value.trim();
            return (
                f !== `` && d.set(`search`, f.slice(0, 100)),
                He(`${e}?${d.toString()}`, { signal: s, onWait: c }, t).then(
                    (e) => (u ? l(e) : e),
                )
            );
        });
    function l(e) {
        return e?.ok && e.data.window.name !== `custom`
            ? { ok: !1, error: `unavailable` }
            : e;
    }
    let u;
    function d() {
        s.value && c.load();
    }
    function f() {
        s.value || ((s.value = !0), d());
    }
    function m(e, t) {
        ((r.value = e), (i.value = t), (o.value = 1), s.value ? d() : f());
    }
    function h(e) {
        ((r.value = e), (o.value = 1), d());
    }
    function g(e) {
        ((i.value = e), (o.value = 1), d());
    }
    function _(e) {
        ((a.value = e),
            clearTimeout(u),
            (u = setTimeout(() => {
                ((o.value = 1), d());
            }, 400)));
    }
    function v(e) {
        ((o.value = e), d());
    }
    function y() {
        (clearTimeout(u), c.reset());
    }
    return {
        window: r,
        type: i,
        search: a,
        page: o,
        opened: s,
        ...c,
        open: f,
        apply: m,
        setWindow: h,
        setType: g,
        setSearch: _,
        setPage: v,
        retry: d,
        dispose: y,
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
        props: { url: {}, range: {} },
        setup(e, { expose: t }) {
            let n = e,
                r = Wt(n.url, void 0, () => n.range),
                i = j(() =>
                    n.range
                        ? [
                              ...Ge,
                              {
                                  key: `custom`,
                                  label:
                                      se(n.range.from, n.range.to) ?? `Custom`,
                              },
                          ]
                        : Ge,
                );
            T(
                () => n.range,
                (e) => {
                    e
                        ? r.setWindow(`custom`)
                        : r.window.value === `custom` && r.setWindow(`today`);
                },
            );
            let a = p(!0),
                s = p(null),
                u = j(() => r.data.value?.meta ?? null),
                f = j(() => r.data.value?.timezone ?? null),
                h = j(() =>
                    u.value ? Qe(u.value.page, u.value.lastPage) : [],
                ),
                g = j(() => r.loading.value && !r.data.value);
            function _(e) {
                ((a.value = e), e && r.open());
            }
            function v(e, t) {
                ((a.value = !0), r.apply(e, t));
            }
            return (
                t({ show: v }),
                d(() => r.open()),
                o(() => r.dispose()),
                (t, n) => (
                    F(),
                    m(
                        S(Me),
                        {
                            as: `section`,
                            open: a.value,
                            class: `overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm`,
                            'aria-labelledby': `customers-title`,
                            'onUpdate:open': _,
                        },
                        {
                            default: c(() => [
                                w(`h2`, Gt, [
                                    E(
                                        S(Pe),
                                        { 'as-child': `` },
                                        {
                                            default: c(() => [
                                                w(`button`, Kt, [
                                                    w(`span`, qt, [
                                                        w(
                                                            `span`,
                                                            {
                                                                class: I([
                                                                    mn,
                                                                    `block`,
                                                                ]),
                                                            },
                                                            `Customers`,
                                                            2,
                                                        ),
                                                        a.value
                                                            ? D(``, !0)
                                                            : (F(),
                                                              P(
                                                                  `span`,
                                                                  Jt,
                                                                  ` Open to see who paid, and each customer's history. `,
                                                              )),
                                                    ]),
                                                    E(S(Oe), {
                                                        class: `size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180`,
                                                        'aria-hidden': `true`,
                                                    }),
                                                ]),
                                            ]),
                                            _: 1,
                                        },
                                    ),
                                ]),
                                E(S(Ne), null, {
                                    default: c(() => [
                                        w(`div`, Yt, [
                                            w(`div`, Xt, [
                                                w(
                                                    `div`,
                                                    {
                                                        role: `group`,
                                                        'aria-label': `Window`,
                                                        class: I(gn),
                                                    },
                                                    [
                                                        (F(!0),
                                                        P(
                                                            k,
                                                            null,
                                                            N(
                                                                i.value,
                                                                (e) => (
                                                                    F(),
                                                                    P(
                                                                        `button`,
                                                                        {
                                                                            key: e.key,
                                                                            type: `button`,
                                                                            'aria-pressed':
                                                                                S(
                                                                                    r,
                                                                                )
                                                                                    .window
                                                                                    .value ===
                                                                                e.key,
                                                                            class: I(
                                                                                hn,
                                                                            ),
                                                                            onClick:
                                                                                (
                                                                                    t,
                                                                                ) =>
                                                                                    S(
                                                                                        r,
                                                                                    ).setWindow(
                                                                                        e.key,
                                                                                    ),
                                                                        },
                                                                        L(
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
                                                        class: I(gn),
                                                    },
                                                    [
                                                        (F(!0),
                                                        P(
                                                            k,
                                                            null,
                                                            N(
                                                                S(Ke),
                                                                (e) => (
                                                                    F(),
                                                                    P(
                                                                        `button`,
                                                                        {
                                                                            key: e.key,
                                                                            type: `button`,
                                                                            'aria-pressed':
                                                                                S(
                                                                                    r,
                                                                                )
                                                                                    .type
                                                                                    .value ===
                                                                                e.key,
                                                                            class: I(
                                                                                hn,
                                                                            ),
                                                                            onClick:
                                                                                (
                                                                                    t,
                                                                                ) =>
                                                                                    S(
                                                                                        r,
                                                                                    ).setType(
                                                                                        e.key,
                                                                                    ),
                                                                        },
                                                                        L(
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
                                                    E(S(Ae), {
                                                        class: `pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground`,
                                                        'aria-hidden': `true`,
                                                    }),
                                                    E(
                                                        S(de),
                                                        {
                                                            'model-value':
                                                                S(r).search
                                                                    .value,
                                                            type: `search`,
                                                            maxlength: `100`,
                                                            placeholder: `Search email or name`,
                                                            'aria-label': `Search customers by email or name`,
                                                            class: `pl-9`,
                                                            'onUpdate:modelValue':
                                                                (n[0] ||= (e) =>
                                                                    S(
                                                                        r,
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
                                            S(r).stale.value
                                                ? (F(),
                                                  P(
                                                      `p`,
                                                      {
                                                          key: 0,
                                                          role: `status`,
                                                          class: I(vn),
                                                      },
                                                      [
                                                          w(
                                                              `span`,
                                                              null,
                                                              L(
                                                                  S(r).error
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
                                                                      (n[1] ||=
                                                                          (e) =>
                                                                              S(
                                                                                  r,
                                                                              ).retry()),
                                                              },
                                                              {
                                                                  default: c(
                                                                      () => [
                                                                          ...(n[6] ||=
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
                                            S(r).waiting.value > 0
                                                ? (F(),
                                                  P(
                                                      `p`,
                                                      en,
                                                      ` Too many requests. Trying again in ` +
                                                          L(
                                                              S(r).waiting
                                                                  .value,
                                                          ) +
                                                          ` ` +
                                                          L(
                                                              S(r).waiting
                                                                  .value === 1
                                                                  ? `second`
                                                                  : `seconds`,
                                                          ) +
                                                          `. `,
                                                      1,
                                                  ))
                                                : D(``, !0),
                                            g.value
                                                ? (F(),
                                                  P(`div`, tn, [
                                                      (n[7] ||= w(
                                                          `span`,
                                                          { class: `sr-only` },
                                                          `Loading customers`,
                                                          -1,
                                                      )),
                                                      (F(),
                                                      P(
                                                          k,
                                                          null,
                                                          N(6, (e) =>
                                                              E(S(je), {
                                                                  key: e,
                                                                  class: `h-10 w-full`,
                                                              }),
                                                          ),
                                                          64,
                                                      )),
                                                  ]))
                                                : S(r).error.value ===
                                                    `not_enabled`
                                                  ? (F(),
                                                    P(
                                                        `p`,
                                                        {
                                                            key: 3,
                                                            class: I(_n),
                                                        },
                                                        ` Customer details are not enabled on this deployment `,
                                                    ))
                                                  : S(r).data.value
                                                    ? S(r).data.value.rows
                                                          .length === 0
                                                        ? (F(),
                                                          P(
                                                              `p`,
                                                              {
                                                                  key: 5,
                                                                  class: I(_n),
                                                              },
                                                              ` No customers in this window `,
                                                          ))
                                                        : (F(),
                                                          P(
                                                              `div`,
                                                              {
                                                                  key: 6,
                                                                  class: I([
                                                                      `space-y-3 transition-opacity`,
                                                                      S(r)
                                                                          .loading
                                                                          .value &&
                                                                          `opacity-60`,
                                                                  ]),
                                                                  'aria-busy':
                                                                      S(r)
                                                                          .loading
                                                                          .value,
                                                              },
                                                              [
                                                                  w(`p`, rn, [
                                                                      w(
                                                                          `span`,
                                                                          an,
                                                                          L(
                                                                              u
                                                                                  .value
                                                                                  ?.total,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      O(
                                                                          ` ` +
                                                                              L(
                                                                                  u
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
                                                                      E(
                                                                          S(W),
                                                                          null,
                                                                          {
                                                                              default:
                                                                                  c(
                                                                                      () => [
                                                                                          E(
                                                                                              S(
                                                                                                  J,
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
                                                                                                                      L(
                                                                                                                          f.value ??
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
                                                                                                  U,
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
                                                                                                                      q,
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
                                                                                                                                          G,
                                                                                                                                      ),
                                                                                                                                      {
                                                                                                                                          scope: `col`,
                                                                                                                                          class: `px-4`,
                                                                                                                                      },
                                                                                                                                      {
                                                                                                                                          default:
                                                                                                                                              c(
                                                                                                                                                  () => [
                                                                                                                                                      ...(n[9] ||=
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
                                                                                                                                          G,
                                                                                                                                      ),
                                                                                                                                      {
                                                                                                                                          scope: `col`,
                                                                                                                                          class: `px-4`,
                                                                                                                                      },
                                                                                                                                      {
                                                                                                                                          default:
                                                                                                                                              c(
                                                                                                                                                  () => [
                                                                                                                                                      ...(n[10] ||=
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
                                                                                                                                          G,
                                                                                                                                      ),
                                                                                                                                      {
                                                                                                                                          scope: `col`,
                                                                                                                                          class: `px-4`,
                                                                                                                                      },
                                                                                                                                      {
                                                                                                                                          default:
                                                                                                                                              c(
                                                                                                                                                  () => [
                                                                                                                                                      ...(n[11] ||=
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
                                                                                                                                          G,
                                                                                                                                      ),
                                                                                                                                      {
                                                                                                                                          scope: `col`,
                                                                                                                                          class: `px-4 text-right`,
                                                                                                                                      },
                                                                                                                                      {
                                                                                                                                          default:
                                                                                                                                              c(
                                                                                                                                                  () => [
                                                                                                                                                      ...(n[12] ||=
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
                                                                                                                                          G,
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
                                                                                                                                          G,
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
                                                                                                                                                              L(
                                                                                                                                                                  f.value ??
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
                                                                                                  V,
                                                                                              ),
                                                                                              null,
                                                                                              {
                                                                                                  default:
                                                                                                      c(
                                                                                                          () => [
                                                                                                              (F(
                                                                                                                  !0,
                                                                                                              ),
                                                                                                              P(
                                                                                                                  k,
                                                                                                                  null,
                                                                                                                  N(
                                                                                                                      S(
                                                                                                                          r,
                                                                                                                      )
                                                                                                                          .data
                                                                                                                          .value
                                                                                                                          .rows,
                                                                                                                      (
                                                                                                                          e,
                                                                                                                      ) => (
                                                                                                                          F(),
                                                                                                                          m(
                                                                                                                              S(
                                                                                                                                  q,
                                                                                                                              ),
                                                                                                                              {
                                                                                                                                  key: e.email,
                                                                                                                                  class: `cursor-pointer`,
                                                                                                                                  onClick:
                                                                                                                                      (
                                                                                                                                          t,
                                                                                                                                      ) =>
                                                                                                                                          (s.value =
                                                                                                                                              e.email),
                                                                                                                              },
                                                                                                                              {
                                                                                                                                  default:
                                                                                                                                      c(
                                                                                                                                          () => [
                                                                                                                                              E(
                                                                                                                                                  S(
                                                                                                                                                      H,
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
                                                                                                                                                                                      (s.value =
                                                                                                                                                                                          e.email),
                                                                                                                                                                                  [
                                                                                                                                                                                      `stop`,
                                                                                                                                                                                  ],
                                                                                                                                                                              ),
                                                                                                                                                                      },
                                                                                                                                                                      L(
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
                                                                                                                                              E(
                                                                                                                                                  S(
                                                                                                                                                      H,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-sm`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  O(
                                                                                                                                                                      L(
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
                                                                                                                                                      H,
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
                                                                                                                                                                          K,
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
                                                                                                                                                                                          L(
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
                                                                                                                                                      H,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-right text-sm tabular-nums`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  O(
                                                                                                                                                                      L(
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
                                                                                                                                                      H,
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
                                                                                                                                                                      ? (F(),
                                                                                                                                                                        P(
                                                                                                                                                                            `span`,
                                                                                                                                                                            cn,
                                                                                                                                                                            `—`,
                                                                                                                                                                        ))
                                                                                                                                                                      : D(
                                                                                                                                                                            ``,
                                                                                                                                                                            !0,
                                                                                                                                                                        ),
                                                                                                                                                                  (F(
                                                                                                                                                                      !0,
                                                                                                                                                                  ),
                                                                                                                                                                  P(
                                                                                                                                                                      k,
                                                                                                                                                                      null,
                                                                                                                                                                      N(
                                                                                                                                                                          S(
                                                                                                                                                                              Ze,
                                                                                                                                                                          )(
                                                                                                                                                                              e.paid,
                                                                                                                                                                          ),
                                                                                                                                                                          ([
                                                                                                                                                                              e,
                                                                                                                                                                              t,
                                                                                                                                                                          ]) => (
                                                                                                                                                                              F(),
                                                                                                                                                                              P(
                                                                                                                                                                                  `span`,
                                                                                                                                                                                  {
                                                                                                                                                                                      key: e,
                                                                                                                                                                                      class: `block`,
                                                                                                                                                                                  },
                                                                                                                                                                                  [
                                                                                                                                                                                      w(
                                                                                                                                                                                          `span`,
                                                                                                                                                                                          ln,
                                                                                                                                                                                          L(
                                                                                                                                                                                              e,
                                                                                                                                                                                          ),
                                                                                                                                                                                          1,
                                                                                                                                                                                      ),
                                                                                                                                                                                      O(
                                                                                                                                                                                          L(
                                                                                                                                                                                              S(
                                                                                                                                                                                                  z,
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
                                                                                                                                                      H,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-sm whitespace-normal tabular-nums`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  O(
                                                                                                                                                                      L(
                                                                                                                                                                          S(
                                                                                                                                                                              B,
                                                                                                                                                                          )(
                                                                                                                                                                              e.lastPaidAt,
                                                                                                                                                                              f.value,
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
                                                                  u.value &&
                                                                  u.value
                                                                      .lastPage >
                                                                      1
                                                                      ? (F(),
                                                                        P(
                                                                            `nav`,
                                                                            un,
                                                                            [
                                                                                w(
                                                                                    `p`,
                                                                                    dn,
                                                                                    ` Page ` +
                                                                                        L(
                                                                                            u
                                                                                                .value
                                                                                                .page,
                                                                                        ) +
                                                                                        ` of ` +
                                                                                        L(
                                                                                            u
                                                                                                .value
                                                                                                .lastPage,
                                                                                        ),
                                                                                    1,
                                                                                ),
                                                                                w(
                                                                                    `div`,
                                                                                    fn,
                                                                                    [
                                                                                        E(
                                                                                            S(
                                                                                                A,
                                                                                            ),
                                                                                            {
                                                                                                size: `sm`,
                                                                                                variant: `outline`,
                                                                                                disabled:
                                                                                                    u
                                                                                                        .value
                                                                                                        .page <=
                                                                                                        1 ||
                                                                                                    S(
                                                                                                        r,
                                                                                                    )
                                                                                                        .loading
                                                                                                        .value,
                                                                                                onClick:
                                                                                                    (n[3] ||=
                                                                                                        (
                                                                                                            e,
                                                                                                        ) =>
                                                                                                            S(
                                                                                                                r,
                                                                                                            ).setPage(
                                                                                                                u
                                                                                                                    .value
                                                                                                                    .page -
                                                                                                                    1,
                                                                                                            )),
                                                                                            },
                                                                                            {
                                                                                                default:
                                                                                                    c(
                                                                                                        () => [
                                                                                                            ...(n[14] ||=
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
                                                                                        (F(
                                                                                            !0,
                                                                                        ),
                                                                                        P(
                                                                                            k,
                                                                                            null,
                                                                                            N(
                                                                                                h.value,
                                                                                                (
                                                                                                    e,
                                                                                                    t,
                                                                                                ) => (
                                                                                                    F(),
                                                                                                    P(
                                                                                                        k,
                                                                                                        {
                                                                                                            key: `${e}-${t}`,
                                                                                                        },
                                                                                                        [
                                                                                                            e ===
                                                                                                            null
                                                                                                                ? (F(),
                                                                                                                  P(
                                                                                                                      `span`,
                                                                                                                      pn,
                                                                                                                      `…`,
                                                                                                                  ))
                                                                                                                : (F(),
                                                                                                                  m(
                                                                                                                      S(
                                                                                                                          A,
                                                                                                                      ),
                                                                                                                      {
                                                                                                                          key: 1,
                                                                                                                          size: `sm`,
                                                                                                                          variant:
                                                                                                                              e ===
                                                                                                                              u
                                                                                                                                  .value
                                                                                                                                  .page
                                                                                                                                  ? `default`
                                                                                                                                  : `outline`,
                                                                                                                          'aria-current':
                                                                                                                              e ===
                                                                                                                              u
                                                                                                                                  .value
                                                                                                                                  .page
                                                                                                                                  ? `page`
                                                                                                                                  : void 0,
                                                                                                                          disabled:
                                                                                                                              S(
                                                                                                                                  r,
                                                                                                                              )
                                                                                                                                  .loading
                                                                                                                                  .value,
                                                                                                                          onClick:
                                                                                                                              (
                                                                                                                                  t,
                                                                                                                              ) =>
                                                                                                                                  S(
                                                                                                                                      r,
                                                                                                                                  ).setPage(
                                                                                                                                      e,
                                                                                                                                  ),
                                                                                                                      },
                                                                                                                      {
                                                                                                                          default:
                                                                                                                              c(
                                                                                                                                  () => [
                                                                                                                                      O(
                                                                                                                                          L(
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
                                                                                                    u
                                                                                                        .value
                                                                                                        .page >=
                                                                                                        u
                                                                                                            .value
                                                                                                            .lastPage ||
                                                                                                    S(
                                                                                                        r,
                                                                                                    )
                                                                                                        .loading
                                                                                                        .value,
                                                                                                onClick:
                                                                                                    (n[4] ||=
                                                                                                        (
                                                                                                            e,
                                                                                                        ) =>
                                                                                                            S(
                                                                                                                r,
                                                                                                            ).setPage(
                                                                                                                u
                                                                                                                    .value
                                                                                                                    .page +
                                                                                                                    1,
                                                                                                            )),
                                                                                            },
                                                                                            {
                                                                                                default:
                                                                                                    c(
                                                                                                        () => [
                                                                                                            ...(n[15] ||=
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
                                                              nn,
                                                          ))
                                                    : (F(),
                                                      P(
                                                          `div`,
                                                          {
                                                              key: 4,
                                                              class: I([
                                                                  _n,
                                                                  `space-y-3`,
                                                              ]),
                                                          },
                                                          [
                                                              w(
                                                                  `p`,
                                                                  null,
                                                                  L(
                                                                      S(r).error
                                                                          .value ===
                                                                          `invalid`
                                                                          ? `PayHub did not accept that search. Change it and try again.`
                                                                          : S(r)
                                                                                  .error
                                                                                  .value
                                                                            ? `Customers could not be loaded. PayHub is not answering.`
                                                                            : `Loading customers`,
                                                                  ),
                                                                  1,
                                                              ),
                                                              S(r).error
                                                                  .value &&
                                                              S(r).error
                                                                  .value !==
                                                                  `invalid`
                                                                  ? (F(),
                                                                    m(
                                                                        S(A),
                                                                        {
                                                                            key: 0,
                                                                            size: `sm`,
                                                                            variant: `outline`,
                                                                            onClick:
                                                                                (n[2] ||=
                                                                                    (
                                                                                        e,
                                                                                    ) =>
                                                                                        S(
                                                                                            r,
                                                                                        ).retry()),
                                                                        },
                                                                        {
                                                                            default:
                                                                                c(
                                                                                    () => [
                                                                                        ...(n[8] ||=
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
                                    Ht,
                                    {
                                        url: `${e.url}/history`,
                                        email: s.value,
                                        timezone: f.value,
                                        onClose: (n[5] ||= (e) =>
                                            (s.value = null)),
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
            T(
                () => t.deployment.range,
                (e) => {
                    s.value = e ? `custom` : `today`;
                },
            );
            let l = j(() => {
                    let e = t.deployment.range;
                    return e
                        ? [
                              ...a,
                              {
                                  key: `custom`,
                                  label: se(e.from, e.to) ?? `Custom`,
                              },
                          ]
                        : a;
                }),
                u = p(null),
                d = {
                    custom: `custom`,
                    today: `today`,
                    thisMonth: `this_month`,
                    last30Days: `last_30_days`,
                    allTime: `all_time`,
                };
            function g(e) {
                u.value?.show(d[s.value], e);
            }
            let _ = j(() => Se(t.deployment.state)),
                y = j(() =>
                    xe(
                        t.deployment.state,
                        t.deployment.reason,
                        t.deployment.windows !== null,
                    ),
                ),
                x = j(() =>
                    s.value === `custom`
                        ? t.deployment.custom
                        : t.deployment.windows?.[s.value],
                ),
                C = j(
                    () => l.value.find((e) => e.key === s.value)?.label ?? ``,
                ),
                A = j(() => {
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
                                  paid: z(e.completed[t] ?? 0, t).amount,
                                  pending: e.pending[t] ?? 0,
                                  pendingText: z(e.pending[t] ?? 0, t).amount,
                              }))
                        : [];
                }),
                M = j(() =>
                    x.value ? x.value.links.failed + x.value.links.pending : 0,
                ),
                te = j(() => {
                    let e = t.deployment.windows;
                    if (!e) return [];
                    let n = a.map((t) => e[t.key]);
                    return [
                        ...new Set(n.flatMap((e) => Object.keys(e.completed))),
                    ]
                        .filter((e) => n.some((t) => (t.completed[e] ?? 0) > 0))
                        .sort();
                });
            function ne(e) {
                let t = x.value?.links.total ?? 0;
                return t > 0 ? `${(e / t) * 100}%` : `0%`;
            }
            (r(() => {
                ee({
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
            let re = { scheduled: `Scheduled`, manual: `Manual` };
            function R(e) {
                return e.ok ? `None` : (e.reason ?? `No reason saved`);
            }
            return (t, n) => (
                F(),
                P(
                    k,
                    null,
                    [
                        E(S(v), { title: e.deployment.name }, null, 8, [
                            `title`,
                        ]),
                        w(`div`, bn, [
                            w(`header`, xn, [
                                w(`div`, Sn, [
                                    w(`div`, Cn, [
                                        w(`h1`, wn, L(e.deployment.name), 1),
                                        _.value
                                            ? (F(),
                                              m(
                                                  S(K),
                                                  {
                                                      key: 0,
                                                      variant: _.value.variant,
                                                  },
                                                  {
                                                      default: c(() => [
                                                          O(
                                                              L(_.value.label),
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
                                    e.deployment.windows || e.deployment.range
                                        ? (F(),
                                          P(`div`, Tn, [
                                              (F(!0),
                                              P(
                                                  k,
                                                  null,
                                                  N(
                                                      l.value,
                                                      (e) => (
                                                          F(),
                                                          P(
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
                                                              L(e.label),
                                                              9,
                                                              En,
                                                          )
                                                      ),
                                                  ),
                                                  128,
                                              )),
                                          ]))
                                        : D(``, !0),
                                ]),
                                w(`div`, Dn, [
                                    e.deployment.domain
                                        ? (F(),
                                          P(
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
                                                      L(e.deployment.domain) +
                                                          ` `,
                                                      1,
                                                  ),
                                                  E(S(ke), {
                                                      class: `size-3.5 opacity-80 transition-transform group-hover/link:translate-x-px group-hover/link:-translate-y-px motion-reduce:transition-none`,
                                                      'aria-hidden': `true`,
                                                  }),
                                              ],
                                              8,
                                              On,
                                          ))
                                        : D(``, !0),
                                    e.deployment.updatedAt
                                        ? (F(),
                                          P(
                                              k,
                                              { key: 1 },
                                              [
                                                  e.deployment.domain
                                                      ? (F(), P(`span`, kn))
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
                                (F(!0),
                                P(
                                    k,
                                    null,
                                    N(
                                        y.value,
                                        (e) => (
                                            F(),
                                            P(
                                                `p`,
                                                {
                                                    key: e,
                                                    class: `text-sm text-muted-foreground`,
                                                },
                                                L(e),
                                                1,
                                            )
                                        ),
                                    ),
                                    128,
                                )),
                            ]),
                            E(le, { range: e.deployment.range }, null, 8, [
                                `range`,
                            ]),
                            x.value
                                ? (F(),
                                  P(
                                      k,
                                      { key: 1 },
                                      [
                                          w(`div`, jn, [
                                              w(`section`, Mn, [
                                                  w(
                                                      `h2`,
                                                      {
                                                          id: `paid-title`,
                                                          class: I(X),
                                                      },
                                                      ` Money paid · ` +
                                                          L(C.value),
                                                      1,
                                                  ),
                                                  A.value.length === 0
                                                      ? (F(),
                                                        P(
                                                            `p`,
                                                            Nn,
                                                            ` No payments `,
                                                        ))
                                                      : (F(),
                                                        P(`ul`, Pn, [
                                                            (F(!0),
                                                            P(
                                                                k,
                                                                null,
                                                                N(
                                                                    A.value,
                                                                    (e) => (
                                                                        F(),
                                                                        P(
                                                                            `li`,
                                                                            {
                                                                                key: e.code,
                                                                                class: `flex items-baseline justify-between gap-3 py-2 first:pt-0 last:pb-0`,
                                                                            },
                                                                            [
                                                                                w(
                                                                                    `span`,
                                                                                    Fn,
                                                                                    L(
                                                                                        e.code,
                                                                                    ),
                                                                                    1,
                                                                                ),
                                                                                w(
                                                                                    `span`,
                                                                                    In,
                                                                                    L(
                                                                                        e.paid,
                                                                                    ),
                                                                                    1,
                                                                                ),
                                                                                w(
                                                                                    `span`,
                                                                                    Ln,
                                                                                    L(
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
                                                      ? (F(),
                                                        m(
                                                            ae,
                                                            {
                                                                key: 2,
                                                                customers:
                                                                    x.value
                                                                        .customers,
                                                                interactive: ``,
                                                                onOpen: g,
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
                                              w(`section`, Rn, [
                                                  w(
                                                      `h2`,
                                                      {
                                                          id: `links-title`,
                                                          class: I(X),
                                                      },
                                                      `Links created`,
                                                  ),
                                                  w(
                                                      `p`,
                                                      zn,
                                                      L(x.value.links.total),
                                                      1,
                                                  ),
                                                  w(`p`, null, [
                                                      x.value.links.total > 0
                                                          ? (F(),
                                                            P(
                                                                `span`,
                                                                {
                                                                    key: 0,
                                                                    class: I([
                                                                        Z,
                                                                        `bg-success-soft text-success tabular-nums ring-success-border`,
                                                                    ]),
                                                                },
                                                                L(
                                                                    S(ce)(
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
                                                          : (F(),
                                                            P(
                                                                `span`,
                                                                {
                                                                    key: 1,
                                                                    class: I([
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
                                                          class: I(X),
                                                      },
                                                      ` Needs attention `,
                                                  ),
                                                  M.value > 0
                                                      ? (F(),
                                                        P(
                                                            k,
                                                            { key: 0 },
                                                            [
                                                                w(
                                                                    `p`,
                                                                    Vn,
                                                                    L(M.value),
                                                                    1,
                                                                ),
                                                                w(`p`, Hn, [
                                                                    x.value
                                                                        .links
                                                                        .failed >
                                                                    0
                                                                        ? (F(),
                                                                          P(
                                                                              `span`,
                                                                              {
                                                                                  key: 0,
                                                                                  class: I(
                                                                                      [
                                                                                          Z,
                                                                                          `bg-danger-soft text-danger tabular-nums ring-danger-border`,
                                                                                      ],
                                                                                  ),
                                                                              },
                                                                              L(
                                                                                  x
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
                                                                    x.value
                                                                        .links
                                                                        .pending >
                                                                    0
                                                                        ? (F(),
                                                                          P(
                                                                              `span`,
                                                                              {
                                                                                  key: 1,
                                                                                  class: I(
                                                                                      [
                                                                                          Z,
                                                                                          `bg-warning-soft text-warning tabular-nums ring-warning-border`,
                                                                                      ],
                                                                                  ),
                                                                              },
                                                                              L(
                                                                                  x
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
                                                      : (F(),
                                                        P(`div`, Un, [
                                                            w(`span`, Wn, [
                                                                E(S(fe), {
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
                                                          class: I(X),
                                                      },
                                                      `Link outcomes`,
                                                  ),
                                                  w(`div`, qn, [
                                                      (F(),
                                                      P(
                                                          k,
                                                          null,
                                                          N(
                                                              o,
                                                              (e) => (
                                                                  F(),
                                                                  P(
                                                                      k,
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
                                                                              ? (F(),
                                                                                P(
                                                                                    `span`,
                                                                                    {
                                                                                        key: 0,
                                                                                        class: I(
                                                                                            [
                                                                                                `block min-w-[3px]`,
                                                                                                e.bar,
                                                                                            ],
                                                                                        ),
                                                                                        style: h(
                                                                                            {
                                                                                                width: ne(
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
                                                  w(`ul`, Jn, [
                                                      (F(),
                                                      P(
                                                          k,
                                                          null,
                                                          N(o, (e) =>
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
                                                                              class: I(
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
                                                                          L(
                                                                              e.label,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      w(
                                                                          `span`,
                                                                          Xn,
                                                                          L(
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
                                                                          L(
                                                                              S(
                                                                                  ce,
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
                                                  ? (F(),
                                                    P(`section`, Qn, [
                                                        w(
                                                            `h2`,
                                                            {
                                                                id: `compare-title`,
                                                                class: I(X),
                                                            },
                                                            `All periods`,
                                                        ),
                                                        w(`div`, $n, [
                                                            E(S(W), null, {
                                                                default: c(
                                                                    () => [
                                                                        E(
                                                                            S(
                                                                                J,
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
                                                                        E(
                                                                            S(
                                                                                U,
                                                                            ),
                                                                            null,
                                                                            {
                                                                                default:
                                                                                    c(
                                                                                        () => [
                                                                                            E(
                                                                                                S(
                                                                                                    q,
                                                                                                ),
                                                                                                null,
                                                                                                {
                                                                                                    default:
                                                                                                        c(
                                                                                                            () => [
                                                                                                                E(
                                                                                                                    S(
                                                                                                                        G,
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
                                                                                                                (F(),
                                                                                                                P(
                                                                                                                    k,
                                                                                                                    null,
                                                                                                                    N(
                                                                                                                        a,
                                                                                                                        (
                                                                                                                            e,
                                                                                                                        ) =>
                                                                                                                            E(
                                                                                                                                S(
                                                                                                                                    G,
                                                                                                                                ),
                                                                                                                                {
                                                                                                                                    key: e.key,
                                                                                                                                    scope: `col`,
                                                                                                                                    class: I(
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
                                                                                                                                                O(
                                                                                                                                                    L(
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
                                                                        E(
                                                                            S(
                                                                                V,
                                                                            ),
                                                                            null,
                                                                            {
                                                                                default:
                                                                                    c(
                                                                                        () => [
                                                                                            E(
                                                                                                S(
                                                                                                    q,
                                                                                                ),
                                                                                                null,
                                                                                                {
                                                                                                    default:
                                                                                                        c(
                                                                                                            () => [
                                                                                                                E(
                                                                                                                    S(
                                                                                                                        G,
                                                                                                                    ),
                                                                                                                    {
                                                                                                                        scope: `row`,
                                                                                                                        class: I(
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
                                                                                                                (F(),
                                                                                                                P(
                                                                                                                    k,
                                                                                                                    null,
                                                                                                                    N(
                                                                                                                        a,
                                                                                                                        (
                                                                                                                            t,
                                                                                                                        ) =>
                                                                                                                            E(
                                                                                                                                S(
                                                                                                                                    H,
                                                                                                                                ),
                                                                                                                                {
                                                                                                                                    key: t.key,
                                                                                                                                    class: I(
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
                                                                                                                                                    L(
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
                                                                                                    q,
                                                                                                ),
                                                                                                null,
                                                                                                {
                                                                                                    default:
                                                                                                        c(
                                                                                                            () => [
                                                                                                                E(
                                                                                                                    S(
                                                                                                                        G,
                                                                                                                    ),
                                                                                                                    {
                                                                                                                        scope: `row`,
                                                                                                                        class: I(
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
                                                                                                                (F(),
                                                                                                                P(
                                                                                                                    k,
                                                                                                                    null,
                                                                                                                    N(
                                                                                                                        a,
                                                                                                                        (
                                                                                                                            t,
                                                                                                                        ) =>
                                                                                                                            E(
                                                                                                                                S(
                                                                                                                                    H,
                                                                                                                                ),
                                                                                                                                {
                                                                                                                                    key: t.key,
                                                                                                                                    class: I(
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
                                                                                                                                                    L(
                                                                                                                                                        S(
                                                                                                                                                            ce,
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
                                                                                                    q,
                                                                                                ),
                                                                                                null,
                                                                                                {
                                                                                                    default:
                                                                                                        c(
                                                                                                            () => [
                                                                                                                E(
                                                                                                                    S(
                                                                                                                        G,
                                                                                                                    ),
                                                                                                                    {
                                                                                                                        scope: `row`,
                                                                                                                        class: I(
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
                                                                                                                (F(),
                                                                                                                P(
                                                                                                                    k,
                                                                                                                    null,
                                                                                                                    N(
                                                                                                                        a,
                                                                                                                        (
                                                                                                                            t,
                                                                                                                        ) =>
                                                                                                                            E(
                                                                                                                                S(
                                                                                                                                    H,
                                                                                                                                ),
                                                                                                                                {
                                                                                                                                    key: t.key,
                                                                                                                                    class: I(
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
                                                                                                                                                    L(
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
                                                                                            (F(
                                                                                                !0,
                                                                                            ),
                                                                                            P(
                                                                                                k,
                                                                                                null,
                                                                                                N(
                                                                                                    te.value,
                                                                                                    (
                                                                                                        t,
                                                                                                    ) => (
                                                                                                        F(),
                                                                                                        m(
                                                                                                            S(
                                                                                                                q,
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
                                                                                                                                    G,
                                                                                                                                ),
                                                                                                                                {
                                                                                                                                    scope: `row`,
                                                                                                                                    class: I(
                                                                                                                                        $,
                                                                                                                                    ),
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    default:
                                                                                                                                        c(
                                                                                                                                            () => [
                                                                                                                                                O(
                                                                                                                                                    ` Paid ` +
                                                                                                                                                        L(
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
                                                                                                                            (F(),
                                                                                                                            P(
                                                                                                                                k,
                                                                                                                                null,
                                                                                                                                N(
                                                                                                                                    a,
                                                                                                                                    (
                                                                                                                                        n,
                                                                                                                                    ) =>
                                                                                                                                        E(
                                                                                                                                            S(
                                                                                                                                                H,
                                                                                                                                            ),
                                                                                                                                            {
                                                                                                                                                key: n.key,
                                                                                                                                                class: I(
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
                                                                                                                                                                L(
                                                                                                                                                                    S(
                                                                                                                                                                        z,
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
                                                                                                    q,
                                                                                                ),
                                                                                                null,
                                                                                                {
                                                                                                    default:
                                                                                                        c(
                                                                                                            () => [
                                                                                                                E(
                                                                                                                    S(
                                                                                                                        G,
                                                                                                                    ),
                                                                                                                    {
                                                                                                                        scope: `row`,
                                                                                                                        class: I(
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
                                                                                                                (F(),
                                                                                                                P(
                                                                                                                    k,
                                                                                                                    null,
                                                                                                                    N(
                                                                                                                        a,
                                                                                                                        (
                                                                                                                            t,
                                                                                                                        ) =>
                                                                                                                            E(
                                                                                                                                S(
                                                                                                                                    H,
                                                                                                                                ),
                                                                                                                                {
                                                                                                                                    key: t.key,
                                                                                                                                    class: I(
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
                                                                                                                                                    L(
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
                                                  : D(``, !0),
                                          ]),
                                      ],
                                      64,
                                  ))
                                : (F(),
                                  P(
                                      `p`,
                                      An,
                                      L(
                                          s.value === `custom`
                                              ? `No live numbers for this range`
                                              : `No data yet`,
                                      ),
                                      1,
                                  )),
                            E(
                                yn,
                                {
                                    ref_key: `customersCard`,
                                    ref: u,
                                    url: e.deployment.customersHref,
                                    range: e.deployment.range,
                                },
                                null,
                                8,
                                [`url`, `range`],
                            ),
                            E(
                                S(Me),
                                {
                                    as: `section`,
                                    class: `overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm`,
                                    'aria-labelledby': `pulls-title`,
                                },
                                {
                                    default: c(() => [
                                        w(`h2`, er, [
                                            E(
                                                S(Pe),
                                                { 'as-child': `` },
                                                {
                                                    default: c(() => [
                                                        w(`button`, tr, [
                                                            w(`span`, nr, [
                                                                w(
                                                                    `span`,
                                                                    {
                                                                        class: I(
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
                                                                    ? (F(),
                                                                      P(
                                                                          `span`,
                                                                          rr,
                                                                          ` No pulls yet. `,
                                                                      ))
                                                                    : D(``, !0),
                                                            ]),
                                                            E(S(Oe), {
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
                                            ? (F(),
                                              m(
                                                  S(Ne),
                                                  { key: 0 },
                                                  {
                                                      default: c(() => [
                                                          w(`div`, ir, [
                                                              E(S(W), null, {
                                                                  default: c(
                                                                      () => [
                                                                          E(
                                                                              S(
                                                                                  J,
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
                                                                                  U,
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
                                                                                                      q,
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
                                                                                                                          G,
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
                                                                                                                          G,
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
                                                                                                                          G,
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
                                                                                                                          G,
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
                                                                                  V,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              (F(
                                                                                                  !0,
                                                                                              ),
                                                                                              P(
                                                                                                  k,
                                                                                                  null,
                                                                                                  N(
                                                                                                      e.pulls,
                                                                                                      (
                                                                                                          t,
                                                                                                      ) => (
                                                                                                          F(),
                                                                                                          m(
                                                                                                              S(
                                                                                                                  q,
                                                                                                              ),
                                                                                                              {
                                                                                                                  key: t.id,
                                                                                                                  class: I(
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
                                                                                                                                      H,
                                                                                                                                  ),
                                                                                                                                  {
                                                                                                                                      class: I(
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
                                                                                                                                      H,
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
                                                                                                                                                          K,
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
                                                                                                                                                                          L(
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
                                                                                                                                      H,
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
                                                                                                                                                      L(
                                                                                                                                                          re[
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
                                                                                                                                      H,
                                                                                                                                  ),
                                                                                                                                  {
                                                                                                                                      class: I(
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
                                                                                                                                                      L(
                                                                                                                                                          R(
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
                            e.deployment.windows && x.value
                                ? (F(),
                                  P(
                                      `p`,
                                      or,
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
export { cr as default };
