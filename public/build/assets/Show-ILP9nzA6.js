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
import { n as oe, r as se, t as R } from './formatPercent-u_v9yygN.js';
import { t as ce } from './createLucideIcon-CkBIJ9Jv.js';
import { t as le } from './Input-C_ojoEGf.js';
import {
    D as ue,
    E as de,
    c as fe,
    d as pe,
    g as me,
    h as he,
    m as ge,
    p as _e,
    w as ve,
} from './app-BrdL2qyl.js';
import { a as z, n as B } from './formatRelative-D5ZqLc5-.js';
import {
    a as ye,
    i as V,
    n as be,
    o as H,
    r as U,
    s as W,
    t as G,
} from './TableRow-BmD8ouLp.js';
import { t as K } from './TableCaption-DB8rAnfK.js';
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
                i = ie(r, `open`, n, {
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
    De = x({
        __name: `CollapsibleTrigger`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let t = e;
            L();
            let n = Ce();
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
    q = ce({
        name: `chevron-down`,
        size: 24,
        node: [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]],
    }),
    Oe = ce({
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
    ke = ce({
        name: `search`,
        size: 24,
        node: [
            [`path`, { d: `m21 21-4.34-4.34`, key: `14j7rj` }],
            [`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }],
        ],
    }),
    Ae = x({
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
    je = x({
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
                    S(Te),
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
    Me = x({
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
                    S(Ee),
                    u({ 'data-slot': `collapsible-content` }, t),
                    { default: c(() => [g(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Ne = x({
        __name: `CollapsibleTrigger`,
        props: { asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                P(),
                m(
                    S(De),
                    u({ 'data-slot': `collapsible-trigger` }, t),
                    { default: c(() => [g(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Pe = [`unavailable`, `rate_limited`];
function Fe(e) {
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
                  Pe.includes(l.error) && t.value !== null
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
var Ie = 60,
    Le = [`not_enabled`, `not_found`, `rate_limited`, `unavailable`, `invalid`];
function Re(e, t) {
    return new Promise((n) => {
        let r = setTimeout(n, e);
        t?.addEventListener(`abort`, () => {
            (clearTimeout(r), n());
        });
    });
}
function ze() {
    let e = /(?:^|;\s*)XSRF-TOKEN=([^;]+)/.exec(document.cookie);
    return e ? decodeURIComponent(e[1]) : null;
}
var Be = { fetch: (...e) => fetch(...e), sleep: Re, xsrf: ze };
async function Ve(e, t, n = Be) {
    let r = () => He(e, t, n),
        i = await r();
    if (i === null || i.ok || i.error !== `rate_limited`) return i;
    let a = Math.min(Math.max(1, i.retryAfter ?? 30), Ie);
    return (
        t.onWait?.(a),
        await n.sleep(a * 1e3, t.signal),
        t.signal?.aborted ? null : (t.onWait?.(0), (i = await r()), i)
    );
}
async function He(e, t, n) {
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
                  error: Le.find((e) => e === a.error) ?? `unavailable`,
                  retryAfter:
                      typeof a.retryAfter == `number` ? a.retryAfter : void 0,
              };
    } catch {
        return t.signal?.aborted ? null : { ok: !1, error: `unavailable` };
    }
}
function Ue(e, t) {
    let n = p(null),
        r = Fe((r, i) =>
            Ve(e, { body: { email: n.value }, signal: r, onWait: i }, t),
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
var We = [
        { key: `today`, label: `Today` },
        { key: `this_month`, label: `This month` },
        { key: `last_30_days`, label: `Last 30 days` },
        { key: `all_time`, label: `All time` },
    ],
    Ge = [
        { key: `all`, label: `All` },
        { key: `new`, label: `New` },
        { key: `existing`, label: `Existing` },
    ],
    Ke = {
        completed: { label: `Completed`, variant: `success` },
        pending: { label: `Pending`, variant: `warning` },
        failed: { label: `Failed`, variant: `danger` },
        cancelled: { label: `Cancelled`, variant: `neutral` },
    },
    qe = {
        succeeded: { label: `Succeeded`, variant: `success` },
        failed: { label: `Failed`, variant: `danger` },
        pending: { label: `Pending`, variant: `warning` },
        unclear: { label: `Unclear`, variant: `neutral` },
        cancelled: { label: `Cancelled`, variant: `neutral` },
    };
function Je(e) {
    return Ke[e] ?? { label: e, variant: `neutral` };
}
function J(e) {
    return qe[e] ?? { label: e, variant: `neutral` };
}
function Ye(e) {
    return Object.entries(e)
        .filter(([, e]) => e > 0)
        .sort(([e], [t]) => e.localeCompare(t));
}
function Xe(e, t) {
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
var Ze = { class: `mt-4 flex flex-wrap gap-2`, 'aria-label': `Paid, all time` },
    Qe = {
        class: `text-[11px] font-bold tracking-widest text-muted-foreground uppercase`,
    },
    $e = { class: `text-lg font-semibold tabular-nums` },
    et = { key: 0, class: `text-sm text-muted-foreground` },
    tt = {
        class: `mt-3 grid grid-cols-[auto_1fr_1fr] rounded-xl bg-muted text-sm tabular-nums`,
    },
    nt = { class: `px-4 py-2.5` },
    rt = { class: `mt-0.5 text-xl leading-tight font-semibold` },
    it = { class: `border-l border-border px-4 py-2.5` },
    at = { class: `mt-0.5 font-semibold` },
    ot = { class: `border-l border-border px-4 py-2.5` },
    st = { class: `mt-0.5 font-semibold` },
    ct = {
        key: 0,
        class: `mt-3 flex items-center gap-2 rounded-xl bg-danger-soft px-3 py-2 text-sm font-semibold text-danger ring-1 ring-danger-border ring-inset`,
    },
    lt = { class: `space-y-4 p-4` },
    ut = { key: 0, class: `space-y-3`, 'aria-busy': `true` },
    dt = {
        key: 0,
        role: `status`,
        class: `flex flex-wrap items-center gap-3 rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning ring-1 ring-warning-border ring-inset`,
    },
    ft = { class: `space-y-3`, 'aria-labelledby': `payments-title` },
    pt = { class: `flex flex-wrap items-baseline justify-between gap-2` },
    mt = { key: 0, class: `text-sm text-muted-foreground tabular-nums` },
    ht = {
        class: `sticky top-0 z-10 -mx-4 flex gap-1.5 overflow-x-auto border-y border-border/60 bg-background/95 px-4 py-2.5 backdrop-blur`,
        role: `group`,
        'aria-label': `Filter payments by status`,
    },
    gt = [`aria-pressed`, `onClick`],
    _t = { class: `pt-1` },
    vt = { class: `min-w-0` },
    yt = {
        class: `mt-1.5 mb-1.5 text-[11.5px] font-semibold tracking-wide text-muted-foreground uppercase tabular-nums`,
    },
    bt = { class: `space-y-1 p-3.5` },
    xt = { class: `flex items-start justify-between gap-3` },
    St = { class: `flex flex-wrap items-center gap-2` },
    Ct = { class: `font-semibold tabular-nums` },
    wt = {
        class: `mr-1 text-[11px] font-bold tracking-widest text-muted-foreground uppercase`,
    },
    Tt = { class: `mt-2 grid grid-cols-3 gap-3 text-sm tabular-nums` },
    Et = { class: `min-w-0` },
    Dt = { class: `mt-0.5 font-medium break-words` },
    Ot = { class: `mt-0.5 font-medium` },
    kt = { class: `mt-0.5 font-medium` },
    At = {
        key: 0,
        class: `mt-2 flex items-baseline gap-2 rounded-lg bg-danger-soft px-2.5 py-2 text-sm text-danger`,
    },
    jt = {
        type: `button`,
        class: `group flex w-full items-center justify-between border-t border-border/60 bg-muted/40 px-3.5 py-2 text-sm font-semibold text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset`,
    },
    Mt = { class: `tabular-nums` },
    Nt = { class: `space-y-2 border-t border-border/60 p-3.5` },
    Pt = { key: 0, class: `text-sm text-muted-foreground` },
    Ft = {
        key: 0,
        class: `inline-block rounded-lg bg-info-soft px-2.5 py-1 text-xs font-semibold text-info tabular-nums`,
    },
    It = { class: `flex flex-wrap items-center gap-2` },
    Lt = { class: `text-xs text-muted-foreground tabular-nums` },
    Rt = { class: `text-sm` },
    Y = `text-[11px] font-semibold tracking-widest text-muted-foreground uppercase`,
    zt = `rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground`,
    Bt = x({
        __name: `CustomerHistorySheet`,
        props: { url: {}, email: {}, timezone: {} },
        emits: [`close`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = Ue(n.url);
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
                l = j(() => Object.fromEntries(Ye(s.value?.paid ?? {}))),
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
                                label: Je(t).label,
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
                return b[J(e).variant] ?? b.neutral;
            }
            let C = (e) => e === `pending` || e === `cancelled`;
            return (t, n) => (
                P(),
                m(
                    S(ue),
                    {
                        open: e.email !== null,
                        'onUpdate:open': (n[2] ||= (e) => !e && r(`close`)),
                    },
                    {
                        default: c(() => [
                            E(
                                S(me),
                                {
                                    side: `right`,
                                    class: `w-full gap-0 overflow-y-auto sm:max-w-xl`,
                                },
                                {
                                    default: c(() => [
                                        E(
                                            S(ge),
                                            {
                                                class: `gap-0 border-b border-border/60 bg-gradient-to-b from-brand-from/10 to-transparent p-5 pr-12`,
                                            },
                                            {
                                                default: c(() => [
                                                    E(
                                                        S(_e),
                                                        {
                                                            class: `text-[22px] leading-tight font-bold break-words`,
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
                                                        S(he),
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
                                                    s.value
                                                        ? (P(),
                                                          N(
                                                              k,
                                                              { key: 0 },
                                                              [
                                                                  w(`ul`, Ze, [
                                                                      (P(!0),
                                                                      N(
                                                                          k,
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
                                                                                              Qe,
                                                                                              I(
                                                                                                  e,
                                                                                              ),
                                                                                              1,
                                                                                          ),
                                                                                          w(
                                                                                              `span`,
                                                                                              $e,
                                                                                              I(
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
                                                                          ? (P(),
                                                                            N(
                                                                                `li`,
                                                                                et,
                                                                                ` Nothing paid yet `,
                                                                            ))
                                                                          : D(
                                                                                ``,
                                                                                !0,
                                                                            ),
                                                                  ]),
                                                                  w(`dl`, tt, [
                                                                      w(
                                                                          `div`,
                                                                          nt,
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
                                                                                  rt,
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
                                                                          it,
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
                                                                                  at,
                                                                                  I(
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
                                                                          ot,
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
                                                                                  st,
                                                                                  I(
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
                                                                      ? (P(),
                                                                        N(
                                                                            `p`,
                                                                            ct,
                                                                            [
                                                                                E(
                                                                                    S(
                                                                                        ve,
                                                                                    ),
                                                                                    {
                                                                                        class: `size-4 shrink-0`,
                                                                                        'aria-hidden': `true`,
                                                                                    },
                                                                                ),
                                                                                O(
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
                                        w(`div`, lt, [
                                            u.value
                                                ? (P(),
                                                  N(`div`, ut, [
                                                      (n[3] ||= w(
                                                          `span`,
                                                          { class: `sr-only` },
                                                          `Loading history`,
                                                          -1,
                                                      )),
                                                      E(S(Ae), {
                                                          class: `h-16 w-full`,
                                                      }),
                                                      (P(),
                                                      N(
                                                          k,
                                                          null,
                                                          M(4, (e) =>
                                                              E(S(Ae), {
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
                                                            class: F(zt),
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
                                                              class: F(zt),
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
                                                                              dt,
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
                                                                        ft,
                                                                        [
                                                                            w(
                                                                                `div`,
                                                                                pt,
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
                                                                                              mt,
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
                                                                                        : D(
                                                                                              ``,
                                                                                              !0,
                                                                                          ),
                                                                                ],
                                                                            ),
                                                                            w(
                                                                                `div`,
                                                                                ht,
                                                                                [
                                                                                    (P(
                                                                                        !0,
                                                                                    ),
                                                                                    N(
                                                                                        k,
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
                                                                                                        O(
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
                                                                                                    gt,
                                                                                                )
                                                                                            ),
                                                                                        ),
                                                                                        128,
                                                                                    )),
                                                                                ],
                                                                            ),
                                                                            w(
                                                                                `ol`,
                                                                                _t,
                                                                                [
                                                                                    (P(
                                                                                        !0,
                                                                                    ),
                                                                                    N(
                                                                                        k,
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
                                                                                                            vt,
                                                                                                            [
                                                                                                                w(
                                                                                                                    `p`,
                                                                                                                    yt,
                                                                                                                    I(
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
                                                                                                                        je,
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
                                                                                                                                        bt,
                                                                                                                                        [
                                                                                                                                            w(
                                                                                                                                                `div`,
                                                                                                                                                xt,
                                                                                                                                                [
                                                                                                                                                    w(
                                                                                                                                                        `span`,
                                                                                                                                                        St,
                                                                                                                                                        [
                                                                                                                                                            w(
                                                                                                                                                                `span`,
                                                                                                                                                                Ct,
                                                                                                                                                                I(
                                                                                                                                                                    e.reference,
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                            E(
                                                                                                                                                                S(
                                                                                                                                                                    W,
                                                                                                                                                                ),
                                                                                                                                                                {
                                                                                                                                                                    variant:
                                                                                                                                                                        S(
                                                                                                                                                                            Je,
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
                                                                                                                                                                                            Je,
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
                                                                                                                                                                          W,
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
                                                                                                                                                                wt,
                                                                                                                                                                I(
                                                                                                                                                                    e.currency,
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                            O(
                                                                                                                                                                I(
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
                                                                                                                                                Tt,
                                                                                                                                                [
                                                                                                                                                    w(
                                                                                                                                                        `div`,
                                                                                                                                                        Et,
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
                                                                                                                                                                Dt,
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
                                                                                                                                                                Ot,
                                                                                                                                                                I(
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
                                                                                                                                                                    class: F(
                                                                                                                                                                        Y,
                                                                                                                                                                    ),
                                                                                                                                                                },
                                                                                                                                                                `Paid`,
                                                                                                                                                            ),
                                                                                                                                                            w(
                                                                                                                                                                `dd`,
                                                                                                                                                                kt,
                                                                                                                                                                I(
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
                                                                                                                                                ? (P(),
                                                                                                                                                  N(
                                                                                                                                                      `p`,
                                                                                                                                                      At,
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
                                                                                                                                                : D(
                                                                                                                                                      ``,
                                                                                                                                                      !0,
                                                                                                                                                  ),
                                                                                                                                        ],
                                                                                                                                    ),
                                                                                                                                    E(
                                                                                                                                        S(
                                                                                                                                            Ne,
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
                                                                                                                                                            jt,
                                                                                                                                                            [
                                                                                                                                                                w(
                                                                                                                                                                    `span`,
                                                                                                                                                                    Mt,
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
                                                                                                                                                                E(
                                                                                                                                                                    S(
                                                                                                                                                                        q,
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
                                                                                                                                            Me,
                                                                                                                                        ),
                                                                                                                                        null,
                                                                                                                                        {
                                                                                                                                            default:
                                                                                                                                                c(
                                                                                                                                                    () => [
                                                                                                                                                        w(
                                                                                                                                                            `div`,
                                                                                                                                                            Nt,
                                                                                                                                                            [
                                                                                                                                                                e
                                                                                                                                                                    .attempts
                                                                                                                                                                    .length ===
                                                                                                                                                                0
                                                                                                                                                                    ? (P(),
                                                                                                                                                                      N(
                                                                                                                                                                          `p`,
                                                                                                                                                                          Pt,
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
                                                                                                                                                                                        Ft,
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
                                                                                                                                                                                  null,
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
                                                                                                                                                                                                              It,
                                                                                                                                                                                                              [
                                                                                                                                                                                                                  E(
                                                                                                                                                                                                                      S(
                                                                                                                                                                                                                          W,
                                                                                                                                                                                                                      ),
                                                                                                                                                                                                                      {
                                                                                                                                                                                                                          variant:
                                                                                                                                                                                                                              S(
                                                                                                                                                                                                                                  J,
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
                                                                                                                                                                                                                                                  J,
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
                                                                                                                                                                                                                      Lt,
                                                                                                                                                                                                                      I(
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
                                                                                                                                                                                                              Rt,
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
                                                          : D(``, !0)
                                                      : (P(),
                                                        N(
                                                            `div`,
                                                            {
                                                                key: 3,
                                                                class: F([
                                                                    zt,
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
    Vt = 25;
function Ht(e, t) {
    let n = p(`today`),
        r = p(`all`),
        i = p(``),
        a = p(1),
        o = p(!1),
        s = Fe((o, s) => {
            let c = new URLSearchParams({
                    window: n.value,
                    type: r.value,
                    page: String(a.value),
                    per_page: String(Vt),
                }),
                l = i.value.trim();
            return (
                l !== `` && c.set(`search`, l.slice(0, 100)),
                Ve(`${e}?${c.toString()}`, { signal: o, onWait: s }, t)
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
var Ut = { id: `customers-title`, class: `m-0` },
    Wt = {
        type: `button`,
        class: `group flex w-full items-center justify-between gap-4 px-4 py-3 text-left outline-none hover:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset`,
    },
    Gt = { class: `space-y-0.5` },
    Kt = { key: 0, class: `block text-sm font-normal text-muted-foreground` },
    qt = { class: `space-y-4 border-t border-border/60 p-4` },
    Jt = { class: `flex flex-wrap items-center gap-3` },
    Yt = [`aria-pressed`, `onClick`],
    Xt = [`aria-pressed`, `onClick`],
    Zt = { class: `relative min-w-52 flex-1 sm:max-w-xs` },
    Qt = { key: 1, role: `status`, class: `text-sm text-muted-foreground` },
    $t = { key: 2, class: `space-y-2`, 'aria-busy': `true` },
    en = [`aria-busy`],
    tn = { class: `text-sm text-muted-foreground tabular-nums` },
    nn = { class: `font-semibold text-foreground` },
    rn = { class: `overflow-x-auto rounded-lg border border-border/60` },
    an = [`aria-label`, `onClick`],
    on = { key: 0, class: `text-muted-foreground` },
    sn = {
        class: `mr-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase`,
    },
    cn = {
        key: 0,
        'aria-label': `Customer pages`,
        class: `flex flex-wrap items-center justify-between gap-2`,
    },
    ln = { class: `text-sm text-muted-foreground tabular-nums` },
    un = { class: `flex flex-wrap items-center gap-1` },
    dn = { key: 0, class: `px-1 text-muted-foreground`, 'aria-hidden': `true` },
    fn = `text-[11px] font-semibold tracking-widest text-muted-foreground uppercase`,
    pn = `rounded-lg px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-linear-to-br aria-pressed:from-brand-from aria-pressed:to-brand-to aria-pressed:text-white aria-pressed:shadow-sm`,
    mn = `inline-flex max-w-full gap-0.5 overflow-x-auto rounded-xl border border-border bg-card p-1 shadow-sm`,
    hn = `rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground`,
    gn = `flex flex-wrap items-center gap-3 rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning ring-1 ring-warning-border ring-inset`,
    _n = x({
        __name: `CustomersCard`,
        props: { url: {} },
        setup(e, { expose: t }) {
            let n = Ht(e.url),
                r = p(!0),
                i = p(null),
                a = j(() => n.data.value?.meta ?? null),
                s = j(() => n.data.value?.timezone ?? null),
                u = j(() =>
                    a.value ? Xe(a.value.page, a.value.lastPage) : [],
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
                        S(je),
                        {
                            as: `section`,
                            open: r.value,
                            class: `overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm`,
                            'aria-labelledby': `customers-title`,
                            'onUpdate:open': h,
                        },
                        {
                            default: c(() => [
                                w(`h2`, Ut, [
                                    E(
                                        S(Ne),
                                        { 'as-child': `` },
                                        {
                                            default: c(() => [
                                                w(`button`, Wt, [
                                                    w(`span`, Gt, [
                                                        w(
                                                            `span`,
                                                            {
                                                                class: F([
                                                                    fn,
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
                                                                  Kt,
                                                                  ` Open to see who paid, and each customer's history. `,
                                                              )),
                                                    ]),
                                                    E(S(q), {
                                                        class: `size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180`,
                                                        'aria-hidden': `true`,
                                                    }),
                                                ]),
                                            ]),
                                            _: 1,
                                        },
                                    ),
                                ]),
                                E(S(Me), null, {
                                    default: c(() => [
                                        w(`div`, qt, [
                                            w(`div`, Jt, [
                                                w(
                                                    `div`,
                                                    {
                                                        role: `group`,
                                                        'aria-label': `Window`,
                                                        class: F(mn),
                                                    },
                                                    [
                                                        (P(!0),
                                                        N(
                                                            k,
                                                            null,
                                                            M(
                                                                S(We),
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
                                                                                pn,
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
                                                                        Yt,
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
                                                        class: F(mn),
                                                    },
                                                    [
                                                        (P(!0),
                                                        N(
                                                            k,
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
                                                                                    .type
                                                                                    .value ===
                                                                                e.key,
                                                                            class: F(
                                                                                pn,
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
                                                                        Xt,
                                                                    )
                                                                ),
                                                            ),
                                                            128,
                                                        )),
                                                    ],
                                                ),
                                                w(`div`, Zt, [
                                                    E(S(ke), {
                                                        class: `pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground`,
                                                        'aria-hidden': `true`,
                                                    }),
                                                    E(
                                                        S(le),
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
                                                          class: F(gn),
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
                                                      Qt,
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
                                                  N(`div`, $t, [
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
                                                              E(S(Ae), {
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
                                                            class: F(hn),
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
                                                                  class: F(hn),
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
                                                                  w(`p`, tn, [
                                                                      w(
                                                                          `span`,
                                                                          nn,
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
                                                                  w(`div`, rn, [
                                                                      E(
                                                                          S(H),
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
                                                                                                  be,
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
                                                                                                                      G,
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
                                                                                                                                          U,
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
                                                                                                                                          U,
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
                                                                                                                                          U,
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
                                                                                                                                          U,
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
                                                                                                                                          U,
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
                                                                                                                                          U,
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
                                                                                                  ye,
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
                                                                                                                                  G,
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
                                                                                                                                                                      an,
                                                                                                                                                                  ),
                                                                                                                                                              ],
                                                                                                                                                          ),
                                                                                                                                                      _: 2,
                                                                                                                                                  },
                                                                                                                                                  1024,
                                                                                                                                              ),
                                                                                                                                              E(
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
                                                                                                                                                      V,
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
                                                                                                                                                                          W,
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
                                                                                                                                                      V,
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
                                                                                                                                                                      Ye,
                                                                                                                                                                  )(
                                                                                                                                                                      e.paid,
                                                                                                                                                                  )
                                                                                                                                                                      .length ===
                                                                                                                                                                  0
                                                                                                                                                                      ? (P(),
                                                                                                                                                                        N(
                                                                                                                                                                            `span`,
                                                                                                                                                                            on,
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
                                                                                                                                                                              Ye,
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
                                                                                                                                                                                          sn,
                                                                                                                                                                                          I(
                                                                                                                                                                                              e,
                                                                                                                                                                                          ),
                                                                                                                                                                                          1,
                                                                                                                                                                                      ),
                                                                                                                                                                                      O(
                                                                                                                                                                                          I(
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
                                                                                                                                                      V,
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
                                                                                                                                                                              B,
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
                                                                            cn,
                                                                            [
                                                                                w(
                                                                                    `p`,
                                                                                    ln,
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
                                                                                    un,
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
                                                                                                                      dn,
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
                                                              en,
                                                          ))
                                                    : (P(),
                                                      N(
                                                          `div`,
                                                          {
                                                              key: 4,
                                                              class: F([
                                                                  hn,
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
                                    Bt,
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
    vn = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    yn = { class: `space-y-2.5` },
    bn = {
        class: `flex flex-wrap items-center justify-between gap-x-4 gap-y-3`,
    },
    xn = { class: `flex min-w-0 flex-wrap items-center gap-3` },
    Sn = {
        class: `text-3xl leading-tight font-bold tracking-tight break-words`,
    },
    Cn = {
        key: 0,
        role: `group`,
        'aria-label': `Period`,
        class: `inline-flex w-full max-w-full gap-0.5 overflow-x-auto rounded-xl border border-border bg-card p-1 shadow-sm sm:w-auto`,
    },
    wn = [`aria-pressed`, `onClick`],
    Tn = {
        class: `flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground`,
    },
    En = [`href`, `aria-label`],
    Dn = {
        key: 0,
        class: `size-1 rounded-full bg-border`,
        'aria-hidden': `true`,
    },
    On = {
        key: 0,
        class: `rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground`,
    },
    kn = { class: `grid gap-4 md:grid-cols-[1.5fr_1fr_1fr]` },
    An = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `paid-title`,
    },
    jn = { key: 0, class: `text-sm text-muted-foreground` },
    Mn = { key: 1, class: `divide-y divide-border/50` },
    Nn = {
        class: `w-9 shrink-0 text-xs font-semibold tracking-wider text-muted-foreground uppercase`,
    },
    Pn = {
        class: `mr-auto text-2xl font-semibold tracking-tight tabular-nums`,
    },
    Fn = { class: `text-xs text-muted-foreground tabular-nums` },
    In = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `links-title`,
    },
    Ln = { class: `text-4xl font-semibold tracking-tight tabular-nums` },
    Rn = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `attention-title`,
    },
    zn = { class: `text-4xl font-semibold tracking-tight tabular-nums` },
    Bn = { class: `flex flex-wrap gap-2` },
    Vn = { key: 1, class: `flex items-center gap-3` },
    Hn = {
        class: `flex size-11 shrink-0 items-center justify-center rounded-full bg-success-soft ring-1 ring-success-border ring-inset`,
    },
    Un = { class: `grid gap-4 lg:grid-cols-[1fr_1.25fr]` },
    Wn = {
        class: `space-y-4 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `outcomes-title`,
    },
    Gn = {
        class: `flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-muted`,
        'aria-hidden': `true`,
    },
    Kn = { class: `divide-y divide-border/50` },
    qn = { class: `text-sm` },
    Jn = { class: `text-base font-semibold tabular-nums` },
    Yn = { class: `text-right text-xs text-muted-foreground tabular-nums` },
    Xn = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `compare-title`,
    },
    Zn = { class: `overflow-x-auto` },
    Qn = { id: `pulls-title`, class: `m-0` },
    $n = {
        type: `button`,
        class: `group flex w-full items-center justify-between gap-4 px-4 py-3 text-left outline-none hover:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset`,
    },
    er = { class: `space-y-0.5` },
    tr = { key: 0, class: `block text-sm font-normal text-muted-foreground` },
    nr = { class: `overflow-x-auto border-t border-border/60` },
    rr = {
        class: `inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-semibold text-foreground`,
    },
    ir = { key: 2, class: `text-xs text-muted-foreground` },
    X = `text-[11px] font-semibold tracking-widest text-muted-foreground uppercase`,
    Z = `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset`,
    ar = `h-auto px-3 py-2 text-right`,
    Q = `px-3 py-2 text-right text-sm tabular-nums`,
    $ = `px-3 py-2 text-sm font-normal tracking-normal text-muted-foreground normal-case`,
    or = x({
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
            let g = j(() => Se(t.deployment.state)),
                _ = j(() =>
                    xe(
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
                                  paid: z(e.completed[t] ?? 0, t).amount,
                                  pending: e.pending[t] ?? 0,
                                  pendingText: z(e.pending[t] ?? 0, t).amount,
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
                        { title: `Dashboard`, href: pe() },
                        { title: `Deployments`, href: fe() },
                        { title: t.deployment.name, href: n.url },
                    ],
                });
            }),
                f(6e4, {
                    only: [`deployment`],
                    onHttpException: (e) => {
                        if (e.status === 404) return (i.visit(fe()), !1);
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
                        w(`div`, vn, [
                            w(`header`, yn, [
                                w(`div`, bn, [
                                    w(`div`, xn, [
                                        w(`h1`, Sn, I(e.deployment.name), 1),
                                        g.value
                                            ? (P(),
                                              m(
                                                  S(W),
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
                                          N(`div`, Cn, [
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
                                                          wn,
                                                      ),
                                                  ),
                                                  64,
                                              )),
                                          ]))
                                        : D(``, !0),
                                ]),
                                w(`div`, Tn, [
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
                                                  E(S(Oe), {
                                                      class: `size-3.5 opacity-80 transition-transform group-hover/link:translate-x-px group-hover/link:-translate-y-px motion-reduce:transition-none`,
                                                      'aria-hidden': `true`,
                                                  }),
                                              ],
                                              8,
                                              En,
                                          ))
                                        : D(``, !0),
                                    e.deployment.updatedAt
                                        ? (P(),
                                          N(
                                              k,
                                              { key: 1 },
                                              [
                                                  e.deployment.domain
                                                      ? (P(), N(`span`, Dn))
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
                                ? (P(), N(`p`, On, ` No data yet `))
                                : (P(),
                                  N(
                                      k,
                                      { key: 1 },
                                      [
                                          w(`div`, kn, [
                                              w(`section`, An, [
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
                                                            jn,
                                                            ` No payments `,
                                                        ))
                                                      : (P(),
                                                        N(`ul`, Mn, [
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
                                                                                    Nn,
                                                                                    I(
                                                                                        e.code,
                                                                                    ),
                                                                                    1,
                                                                                ),
                                                                                w(
                                                                                    `span`,
                                                                                    Pn,
                                                                                    I(
                                                                                        e.paid,
                                                                                    ),
                                                                                    1,
                                                                                ),
                                                                                w(
                                                                                    `span`,
                                                                                    Fn,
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
                                              w(`section`, In, [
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
                                                      Ln,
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
                                              w(`section`, Rn, [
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
                                                                    zn,
                                                                    I(T.value),
                                                                    1,
                                                                ),
                                                                w(`p`, Bn, [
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
                                                        N(`div`, Vn, [
                                                            w(`span`, Hn, [
                                                                E(S(de), {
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
                                          w(`div`, Un, [
                                              w(`section`, Wn, [
                                                  w(
                                                      `h2`,
                                                      {
                                                          id: `outcomes-title`,
                                                          class: F(X),
                                                      },
                                                      `Link outcomes`,
                                                  ),
                                                  w(`div`, Gn, [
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
                                                  w(`ul`, Kn, [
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
                                                                          qn,
                                                                          I(
                                                                              e.label,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      w(
                                                                          `span`,
                                                                          Jn,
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
                                                                          Yn,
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
                                              w(`section`, Xn, [
                                                  w(
                                                      `h2`,
                                                      {
                                                          id: `compare-title`,
                                                          class: F(X),
                                                      },
                                                      `All periods`,
                                                  ),
                                                  w(`div`, Zn, [
                                                      E(S(H), null, {
                                                          default: c(() => [
                                                              E(
                                                                  S(K),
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
                                                              E(S(be), null, {
                                                                  default: c(
                                                                      () => [
                                                                          E(
                                                                              S(
                                                                                  G,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  S(
                                                                                                      U,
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
                                                                                                                  U,
                                                                                                              ),
                                                                                                              {
                                                                                                                  key: e.key,
                                                                                                                  scope: `col`,
                                                                                                                  class: F(
                                                                                                                      [
                                                                                                                          ar,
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
                                                              E(S(ye), null, {
                                                                  default: c(
                                                                      () => [
                                                                          E(
                                                                              S(
                                                                                  G,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  S(
                                                                                                      U,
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
                                                                                  G,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  S(
                                                                                                      U,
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
                                                                                  G,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  S(
                                                                                                      U,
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
                                                                                              G,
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
                                                                                                                  U,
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
                                                                                                                                          O(
                                                                                                                                              I(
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
                                                                                  G,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  S(
                                                                                                      U,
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
                                _n,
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
                                S(je),
                                {
                                    as: `section`,
                                    class: `overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm`,
                                    'aria-labelledby': `pulls-title`,
                                },
                                {
                                    default: c(() => [
                                        w(`h2`, Qn, [
                                            E(
                                                S(Ne),
                                                { 'as-child': `` },
                                                {
                                                    default: c(() => [
                                                        w(`button`, $n, [
                                                            w(`span`, er, [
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
                                                                          tr,
                                                                          ` No pulls yet. `,
                                                                      ))
                                                                    : D(``, !0),
                                                            ]),
                                                            E(S(q), {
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
                                                  S(Me),
                                                  { key: 0 },
                                                  {
                                                      default: c(() => [
                                                          w(`div`, nr, [
                                                              E(S(H), null, {
                                                                  default: c(
                                                                      () => [
                                                                          E(
                                                                              S(
                                                                                  K,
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
                                                                                  be,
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
                                                                                                      G,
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
                                                                                                                          U,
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
                                                                                                                          U,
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
                                                                                                                          U,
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
                                                                                                                          U,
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
                                                                                  ye,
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
                                                                                                                  G,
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
                                                                                                                                      V,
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
                                                                                                                                                          W,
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
                                                                                                                                                      rr,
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
                                      ir,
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
export { or as default };
