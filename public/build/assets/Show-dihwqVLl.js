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
    dn as v,
    f as y,
    fr as b,
    g as x,
    gt as S,
    hr as C,
    i as w,
    it as T,
    kn as ee,
    m as te,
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
    yr as ne,
} from './wayfinder-CkT5m4Ms.js';
import { a as re, s as ie, t as R } from './useForwardExpose-BRQ1xbkl.js';
import { t as ae } from './useForwardPropsEmits-DkjsKK2s.js';
import { t as oe } from './x-C3jHgHd2.js';
import { n as se, r as ce, t as z } from './formatPercent-CVGRiN6D.js';
import { t as B } from './createLucideIcon-CkBIJ9Jv.js';
import { t as le } from './check-C4_s3SWr.js';
import { t as ue } from './Input-DKjuAmU8.js';
import {
    D as de,
    E as fe,
    c as pe,
    d as me,
    g as he,
    h as ge,
    m as _e,
    p as ve,
    w as ye,
} from './app-qtW28TBS.js';
import { a as V, n as H } from './formatRelative-D5ZqLc5-.js';
import {
    a as be,
    i as U,
    n as W,
    o as G,
    r as K,
    s as q,
    t as J,
} from './TableRow-BmD8ouLp.js';
import { t as xe } from './TableCaption-DB8rAnfK.js';
import { n as Se, t as Ce } from './deploymentStatus-DAZueO0e.js';
var [we, Te] = e(`CollapsibleRoot`),
    Ee = S({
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
                { disabled: a, unmountOnHide: o } = b(r);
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
                R(),
                (t, n) => (
                    F(),
                    m(
                        C(w),
                        {
                            as: e.as,
                            'as-child': r.asChild,
                            'data-state': C(i) ? `open` : `closed`,
                            'data-disabled': C(a) ? `` : void 0,
                        },
                        {
                            default: c(() => [
                                g(t.$slots, `default`, { open: C(i) }),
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
    De = S({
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
                { forwardRef: f, currentElement: h } = R(),
                _ = p(0),
                v = p(0),
                y = j(() => o.open.value),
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
            let S = j(() => b.value && o.open.value);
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
                    F(),
                    m(
                        C(n),
                        {
                            ref_key: `presentRef`,
                            ref: l,
                            present: e.forceMount || C(o).open.value,
                            'force-mount': !0,
                        },
                        {
                            default: c(({ present: n }) => [
                                E(
                                    C(w),
                                    u(t.$attrs, {
                                        id: C(o).contentId,
                                        ref: C(f),
                                        'as-child': i.asChild,
                                        as: e.as,
                                        hidden: n
                                            ? void 0
                                            : C(o).unmountOnHide.value
                                              ? ``
                                              : `until-found`,
                                        'data-state': S.value
                                            ? void 0
                                            : C(o).open.value
                                              ? `open`
                                              : `closed`,
                                        'data-disabled': C(o).disabled?.value
                                            ? ``
                                            : void 0,
                                        style: {
                                            '--reka-collapsible-content-height': `${v.value}px`,
                                            '--reka-collapsible-content-width': `${_.value}px`,
                                        },
                                    }),
                                    {
                                        default: c(() => [
                                            !C(o).unmountOnHide.value || n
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
    Oe = S({
        __name: `CollapsibleTrigger`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let t = e;
            R();
            let n = we();
            return (r, i) => (
                F(),
                m(
                    C(w),
                    {
                        type: e.as === `button` ? `button` : void 0,
                        as: e.as,
                        'as-child': t.asChild,
                        'aria-controls': C(n).contentId,
                        'aria-expanded': C(n).open.value,
                        'data-state': C(n).open.value ? `open` : `closed`,
                        'data-disabled': C(n).disabled?.value ? `` : void 0,
                        disabled: C(n).disabled?.value,
                        onClick: C(n).onOpenToggle,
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
    ke = B({
        name: `ban`,
        size: 24,
        node: [
            [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
            [`path`, { d: `M4.929 4.929 19.07 19.071`, key: `196cmz` }],
        ],
    }),
    Ae = B({
        name: `chevron-down`,
        size: 24,
        node: [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]],
    }),
    je = B({
        name: `clock`,
        size: 24,
        node: [
            [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
            [`path`, { d: `M12 6v6l4 2`, key: `mmk7yg` }],
        ],
    }),
    Me = B({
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
    Ne = B({
        name: `search`,
        size: 24,
        node: [
            [`path`, { d: `m21 21-4.34-4.34`, key: `14j7rj` }],
            [`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }],
        ],
    }),
    Pe = S({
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
                            C(M)(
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
    Fe = S({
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
                F(),
                m(
                    C(Ee),
                    u({ 'data-slot': `collapsible` }, C(n)),
                    {
                        default: c((t) => [g(e.$slots, `default`, ne(a(t)))]),
                        _: 3,
                    },
                    16,
                )
            );
        },
    }),
    Ie = S({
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
                    C(De),
                    u({ 'data-slot': `collapsible-content` }, t),
                    { default: c(() => [g(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Le = S({
        __name: `CollapsibleTrigger`,
        props: { asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                F(),
                m(
                    C(Oe),
                    u({ 'data-slot': `collapsible-trigger` }, t),
                    { default: c(() => [g(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    Re = [`unavailable`, `rate_limited`];
function ze(e) {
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
                  Re.includes(l.error) && t.value !== null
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
var Be = 60,
    Ve = [`not_enabled`, `not_found`, `rate_limited`, `unavailable`, `invalid`];
function He(e, t) {
    return new Promise((n) => {
        let r = setTimeout(n, e);
        t?.addEventListener(`abort`, () => {
            (clearTimeout(r), n());
        });
    });
}
function Ue() {
    let e = /(?:^|;\s*)XSRF-TOKEN=([^;]+)/.exec(document.cookie);
    return e ? decodeURIComponent(e[1]) : null;
}
var We = { fetch: (...e) => fetch(...e), sleep: He, xsrf: Ue };
async function Ge(e, t, n = We) {
    let r = () => Ke(e, t, n),
        i = await r();
    if (i === null || i.ok || i.error !== `rate_limited`) return i;
    let a = Math.min(Math.max(1, i.retryAfter ?? 30), Be);
    return (
        t.onWait?.(a),
        await n.sleep(a * 1e3, t.signal),
        t.signal?.aborted ? null : (t.onWait?.(0), (i = await r()), i)
    );
}
async function Ke(e, t, n) {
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
                  error: Ve.find((e) => e === a.error) ?? `unavailable`,
                  retryAfter:
                      typeof a.retryAfter == `number` ? a.retryAfter : void 0,
              };
    } catch {
        return t.signal?.aborted ? null : { ok: !1, error: `unavailable` };
    }
}
function qe(e, t) {
    let n = p(null),
        r = ze((r, i) =>
            Ge(e, { body: { email: n.value }, signal: r, onWait: i }, t),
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
var Je = [
        { key: `today`, label: `Today` },
        { key: `this_month`, label: `This month` },
        { key: `last_30_days`, label: `Last 30 days` },
        { key: `all_time`, label: `All time` },
    ],
    Ye = [
        { key: `all`, label: `All` },
        { key: `new`, label: `New` },
        { key: `existing`, label: `Existing` },
    ],
    Xe = {
        completed: { label: `Completed`, variant: `success` },
        pending: { label: `Pending`, variant: `warning` },
        failed: { label: `Failed`, variant: `danger` },
        cancelled: { label: `Cancelled`, variant: `neutral` },
    },
    Ze = {
        succeeded: { label: `Succeeded`, variant: `success` },
        failed: { label: `Failed`, variant: `danger` },
        pending: { label: `Pending`, variant: `warning` },
        unclear: { label: `Unclear`, variant: `neutral` },
        cancelled: { label: `Cancelled`, variant: `neutral` },
    };
function Qe(e) {
    return Xe[e] ?? { label: e, variant: `neutral` };
}
function $e(e) {
    return Ze[e] ?? { label: e, variant: `neutral` };
}
function et(e) {
    return Object.entries(e)
        .filter(([, e]) => e > 0)
        .sort(([e], [t]) => e.localeCompare(t));
}
function tt(e, t) {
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
var nt = { class: `mt-4 flex flex-wrap gap-2`, 'aria-label': `Paid, all time` },
    rt = {
        class: `text-[11px] font-bold tracking-widest text-muted-foreground uppercase`,
    },
    it = { class: `text-lg font-semibold tabular-nums` },
    at = { key: 0, class: `text-sm text-muted-foreground` },
    ot = {
        class: `mt-3 grid grid-cols-[auto_1fr_1fr] rounded-xl bg-muted text-sm tabular-nums`,
    },
    st = { class: `px-4 py-2.5` },
    ct = { class: `mt-0.5 text-xl leading-tight font-semibold` },
    lt = { class: `border-l border-border px-4 py-2.5` },
    ut = { class: `mt-0.5 font-semibold` },
    dt = { class: `border-l border-border px-4 py-2.5` },
    ft = { class: `mt-0.5 font-semibold` },
    pt = {
        key: 0,
        class: `mt-3 flex items-center gap-2 rounded-xl bg-danger-soft px-3 py-2 text-sm font-semibold text-danger ring-1 ring-danger-border ring-inset`,
    },
    mt = { class: `space-y-4 p-4` },
    ht = { key: 0, class: `space-y-3`, 'aria-busy': `true` },
    gt = {
        key: 0,
        role: `status`,
        class: `flex flex-wrap items-center gap-3 rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning ring-1 ring-warning-border ring-inset`,
    },
    _t = { class: `space-y-3`, 'aria-labelledby': `payments-title` },
    vt = { class: `flex flex-wrap items-baseline justify-between gap-2` },
    yt = { key: 0, class: `text-sm text-muted-foreground tabular-nums` },
    bt = {
        class: `sticky top-0 z-10 -mx-4 flex gap-1.5 overflow-x-auto border-y border-border/60 bg-background/95 px-4 py-2.5 backdrop-blur`,
        role: `group`,
        'aria-label': `Filter payments by status`,
    },
    xt = [`aria-pressed`, `onClick`],
    St = { class: `pt-1` },
    Ct = { class: `min-w-0` },
    wt = {
        class: `mt-1.5 mb-1.5 text-[11.5px] font-semibold tracking-wide text-muted-foreground uppercase tabular-nums`,
    },
    Tt = { class: `space-y-1 p-3.5` },
    Et = { class: `flex items-start justify-between gap-3` },
    Dt = { class: `flex flex-wrap items-center gap-2` },
    Ot = { class: `font-semibold tabular-nums` },
    kt = {
        class: `mr-1 text-[11px] font-bold tracking-widest text-muted-foreground uppercase`,
    },
    At = { class: `mt-2 grid grid-cols-3 gap-3 text-sm tabular-nums` },
    jt = { class: `min-w-0` },
    Mt = { class: `mt-0.5 font-medium break-words` },
    Nt = { class: `mt-0.5 font-medium` },
    Pt = { class: `mt-0.5 font-medium` },
    Ft = {
        key: 0,
        class: `mt-2 flex items-baseline gap-2 rounded-lg bg-danger-soft px-2.5 py-2 text-sm text-danger`,
    },
    It = {
        type: `button`,
        class: `group flex w-full items-center justify-between border-t border-border/60 bg-muted/40 px-3.5 py-2 text-sm font-semibold text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset`,
    },
    Lt = { class: `tabular-nums` },
    Rt = { class: `space-y-2 border-t border-border/60 p-3.5` },
    zt = { key: 0, class: `text-sm text-muted-foreground` },
    Bt = {
        key: 0,
        class: `inline-block rounded-lg bg-info-soft px-2.5 py-1 text-xs font-semibold text-info tabular-nums`,
    },
    Vt = { class: `flex flex-wrap items-center gap-2` },
    Ht = { class: `text-xs text-muted-foreground tabular-nums` },
    Ut = { class: `text-sm` },
    Y = `text-[11px] font-semibold tracking-widest text-muted-foreground uppercase`,
    Wt = `rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground`,
    Gt = S({
        __name: `CustomerHistorySheet`,
        props: { url: {}, email: {}, timezone: {} },
        emits: [`close`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = qe(n.url);
            (ee(
                () => n.email,
                (e) => {
                    e === null ? i.close() : i.open(e);
                },
                { immediate: !0 },
            ),
                o(() => i.close()));
            let a = j(() => i.data.value?.timezone ?? n.timezone),
                s = j(() => i.data.value?.customer ?? null),
                l = j(() => Object.fromEntries(et(s.value?.paid ?? {}))),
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
                                label: Qe(t).label,
                                count: e.get(t) ?? 0,
                            })),
                    ];
                }),
                y = j(() =>
                    _.value.some((e) => e.key === g.value) ? g.value : `all`,
                ),
                b = j(() =>
                    y.value === `all`
                        ? f.value
                        : f.value.filter((e) => e.status === y.value),
                ),
                x = { completed: le, failed: oe, pending: je, cancelled: ke },
                S = {
                    completed: `bg-success-soft text-success ring-success-border`,
                    failed: `bg-danger-soft text-danger ring-danger-border`,
                    pending: `bg-warning-soft text-warning ring-warning-border`,
                },
                w = {
                    success: `bg-success`,
                    danger: `bg-danger`,
                    warning: `bg-warning`,
                    neutral: `bg-muted-foreground`,
                };
            function te(e) {
                return x[e] ?? ke;
            }
            function M(e) {
                return S[e] ?? `bg-muted text-muted-foreground ring-border`;
            }
            function ne(e) {
                return w[$e(e).variant] ?? w.neutral;
            }
            let re = (e) => e === `pending` || e === `cancelled`;
            return (t, n) => (
                F(),
                m(
                    C(de),
                    {
                        open: e.email !== null,
                        'onUpdate:open': (n[2] ||= (e) => !e && r(`close`)),
                    },
                    {
                        default: c(() => [
                            E(
                                C(he),
                                {
                                    side: `right`,
                                    class: `w-full gap-0 overflow-y-auto sm:max-w-xl`,
                                },
                                {
                                    default: c(() => [
                                        E(
                                            C(_e),
                                            {
                                                class: `gap-0 border-b border-border/60 bg-gradient-to-b from-brand-from/10 to-transparent p-5 pr-12`,
                                            },
                                            {
                                                default: c(() => [
                                                    E(
                                                        C(ve),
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
                                                        C(ge),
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
                                                                  T(`ul`, nt, [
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
                                                                                          T(
                                                                                              `span`,
                                                                                              rt,
                                                                                              L(
                                                                                                  e,
                                                                                              ),
                                                                                              1,
                                                                                          ),
                                                                                          T(
                                                                                              `span`,
                                                                                              it,
                                                                                              L(
                                                                                                  C(
                                                                                                      V,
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
                                                                                at,
                                                                                ` Nothing paid yet `,
                                                                            ))
                                                                          : D(
                                                                                ``,
                                                                                !0,
                                                                            ),
                                                                  ]),
                                                                  T(`dl`, ot, [
                                                                      T(
                                                                          `div`,
                                                                          st,
                                                                          [
                                                                              T(
                                                                                  `dt`,
                                                                                  {
                                                                                      class: I(
                                                                                          Y,
                                                                                      ),
                                                                                  },
                                                                                  `Completed`,
                                                                              ),
                                                                              T(
                                                                                  `dd`,
                                                                                  ct,
                                                                                  L(
                                                                                      s
                                                                                          .value
                                                                                          .paymentsCount,
                                                                                  ),
                                                                                  1,
                                                                              ),
                                                                          ],
                                                                      ),
                                                                      T(
                                                                          `div`,
                                                                          lt,
                                                                          [
                                                                              T(
                                                                                  `dt`,
                                                                                  {
                                                                                      class: I(
                                                                                          Y,
                                                                                      ),
                                                                                  },
                                                                                  `First paid`,
                                                                              ),
                                                                              T(
                                                                                  `dd`,
                                                                                  ut,
                                                                                  L(
                                                                                      C(
                                                                                          H,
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
                                                                      T(
                                                                          `div`,
                                                                          dt,
                                                                          [
                                                                              T(
                                                                                  `dt`,
                                                                                  {
                                                                                      class: I(
                                                                                          Y,
                                                                                      ),
                                                                                  },
                                                                                  `Last paid`,
                                                                              ),
                                                                              T(
                                                                                  `dd`,
                                                                                  ft,
                                                                                  L(
                                                                                      C(
                                                                                          H,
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
                                                                            pt,
                                                                            [
                                                                                E(
                                                                                    C(
                                                                                        ye,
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
                                        T(`div`, mt, [
                                            u.value
                                                ? (F(),
                                                  P(`div`, ht, [
                                                      (n[3] ||= T(
                                                          `span`,
                                                          { class: `sr-only` },
                                                          `Loading history`,
                                                          -1,
                                                      )),
                                                      E(C(Pe), {
                                                          class: `h-16 w-full`,
                                                      }),
                                                      (F(),
                                                      P(
                                                          k,
                                                          null,
                                                          N(4, (e) =>
                                                              E(C(Pe), {
                                                                  key: e,
                                                                  class: `h-14 w-full`,
                                                              }),
                                                          ),
                                                          64,
                                                      )),
                                                  ]))
                                                : C(i).error.value ===
                                                    `not_enabled`
                                                  ? (F(),
                                                    P(
                                                        `p`,
                                                        {
                                                            key: 1,
                                                            class: I(Wt),
                                                        },
                                                        ` Customer details are not enabled on this deployment `,
                                                    ))
                                                  : C(i).error.value ===
                                                      `not_found`
                                                    ? (F(),
                                                      P(
                                                          `p`,
                                                          {
                                                              key: 2,
                                                              class: I(Wt),
                                                          },
                                                          ` No payments were found for this customer. `,
                                                      ))
                                                    : C(i).data.value
                                                      ? s.value
                                                          ? (F(),
                                                            P(
                                                                k,
                                                                { key: 4 },
                                                                [
                                                                    C(i).stale
                                                                        .value
                                                                        ? (F(),
                                                                          P(
                                                                              `p`,
                                                                              gt,
                                                                              [
                                                                                  (n[6] ||=
                                                                                      T(
                                                                                          `span`,
                                                                                          null,
                                                                                          `PayHub is not answering. Showing older data.`,
                                                                                          -1,
                                                                                      )),
                                                                                  E(
                                                                                      C(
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
                                                                                                      C(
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
                                                                    T(
                                                                        `section`,
                                                                        _t,
                                                                        [
                                                                            T(
                                                                                `div`,
                                                                                vt,
                                                                                [
                                                                                    (n[7] ||=
                                                                                        T(
                                                                                            `h3`,
                                                                                            {
                                                                                                id: `payments-title`,
                                                                                                class: `text-sm font-semibold`,
                                                                                            },
                                                                                            ` Payments, all time, all statuses `,
                                                                                            -1,
                                                                                        )),
                                                                                    C(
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
                                                                                              yt,
                                                                                              ` Showing ` +
                                                                                                  L(
                                                                                                      f
                                                                                                          .value
                                                                                                          .length,
                                                                                                  ) +
                                                                                                  ` of ` +
                                                                                                  L(
                                                                                                      C(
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
                                                                            T(
                                                                                `div`,
                                                                                bt,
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
                                                                                                            y.value ===
                                                                                                            e.key,
                                                                                                        class: I(
                                                                                                            [
                                                                                                                `flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring`,
                                                                                                                y.value ===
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
                                                                                                        T(
                                                                                                            `span`,
                                                                                                            {
                                                                                                                class: I(
                                                                                                                    [
                                                                                                                        `rounded-full px-1.5 text-xs tabular-nums`,
                                                                                                                        y.value ===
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
                                                                                                    xt,
                                                                                                )
                                                                                            ),
                                                                                        ),
                                                                                        128,
                                                                                    )),
                                                                                ],
                                                                            ),
                                                                            T(
                                                                                `ol`,
                                                                                St,
                                                                                [
                                                                                    (F(
                                                                                        !0,
                                                                                    ),
                                                                                    P(
                                                                                        k,
                                                                                        null,
                                                                                        N(
                                                                                            b.value,
                                                                                            (
                                                                                                e,
                                                                                            ) => (
                                                                                                F(),
                                                                                                P(
                                                                                                    `li`,
                                                                                                    {
                                                                                                        key: e.reference,
                                                                                                        class: `group/item relative grid grid-cols-[2.125rem_1fr] gap-3 pb-4`,
                                                                                                    },
                                                                                                    [
                                                                                                        T(
                                                                                                            `span`,
                                                                                                            {
                                                                                                                class: I(
                                                                                                                    [
                                                                                                                        `relative z-[1] grid size-[2.125rem] place-items-center rounded-full ring-1 ring-inset`,
                                                                                                                        M(
                                                                                                                            e.status,
                                                                                                                        ),
                                                                                                                    ],
                                                                                                                ),
                                                                                                            },
                                                                                                            [
                                                                                                                (F(),
                                                                                                                m(
                                                                                                                    v(
                                                                                                                        te(
                                                                                                                            e.status,
                                                                                                                        ),
                                                                                                                    ),
                                                                                                                    {
                                                                                                                        class: `size-3.5`,
                                                                                                                        'aria-hidden': `true`,
                                                                                                                    },
                                                                                                                )),
                                                                                                            ],
                                                                                                            2,
                                                                                                        ),
                                                                                                        T(
                                                                                                            `div`,
                                                                                                            Ct,
                                                                                                            [
                                                                                                                T(
                                                                                                                    `p`,
                                                                                                                    wt,
                                                                                                                    L(
                                                                                                                        C(
                                                                                                                            H,
                                                                                                                        )(
                                                                                                                            e.paidAt ??
                                                                                                                                e.createdAt,
                                                                                                                            a.value,
                                                                                                                        ),
                                                                                                                    ),
                                                                                                                    1,
                                                                                                                ),
                                                                                                                E(
                                                                                                                    C(
                                                                                                                        Fe,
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
                                                                                                                                    T(
                                                                                                                                        `div`,
                                                                                                                                        Tt,
                                                                                                                                        [
                                                                                                                                            T(
                                                                                                                                                `div`,
                                                                                                                                                Et,
                                                                                                                                                [
                                                                                                                                                    T(
                                                                                                                                                        `span`,
                                                                                                                                                        Dt,
                                                                                                                                                        [
                                                                                                                                                            T(
                                                                                                                                                                `span`,
                                                                                                                                                                Ot,
                                                                                                                                                                L(
                                                                                                                                                                    e.reference,
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                            E(
                                                                                                                                                                C(
                                                                                                                                                                    q,
                                                                                                                                                                ),
                                                                                                                                                                {
                                                                                                                                                                    variant:
                                                                                                                                                                        C(
                                                                                                                                                                            Qe,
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
                                                                                                                                                                                        C(
                                                                                                                                                                                            Qe,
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
                                                                                                                                                                      C(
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
                                                                                                                                                    T(
                                                                                                                                                        `span`,
                                                                                                                                                        {
                                                                                                                                                            class: I(
                                                                                                                                                                [
                                                                                                                                                                    `shrink-0 text-right text-lg leading-tight tabular-nums`,
                                                                                                                                                                    re(
                                                                                                                                                                        e.status,
                                                                                                                                                                    )
                                                                                                                                                                        ? `font-medium text-muted-foreground`
                                                                                                                                                                        : `font-semibold`,
                                                                                                                                                                ],
                                                                                                                                                            ),
                                                                                                                                                        },
                                                                                                                                                        [
                                                                                                                                                            T(
                                                                                                                                                                `span`,
                                                                                                                                                                kt,
                                                                                                                                                                L(
                                                                                                                                                                    e.currency,
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                            O(
                                                                                                                                                                L(
                                                                                                                                                                    C(
                                                                                                                                                                        V,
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
                                                                                                                                            T(
                                                                                                                                                `dl`,
                                                                                                                                                At,
                                                                                                                                                [
                                                                                                                                                    T(
                                                                                                                                                        `div`,
                                                                                                                                                        jt,
                                                                                                                                                        [
                                                                                                                                                            T(
                                                                                                                                                                `dt`,
                                                                                                                                                                {
                                                                                                                                                                    class: I(
                                                                                                                                                                        Y,
                                                                                                                                                                    ),
                                                                                                                                                                },
                                                                                                                                                                ` Merchant `,
                                                                                                                                                            ),
                                                                                                                                                            T(
                                                                                                                                                                `dd`,
                                                                                                                                                                Mt,
                                                                                                                                                                L(
                                                                                                                                                                    e.brand ??
                                                                                                                                                                        `—`,
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                        ],
                                                                                                                                                    ),
                                                                                                                                                    T(
                                                                                                                                                        `div`,
                                                                                                                                                        null,
                                                                                                                                                        [
                                                                                                                                                            T(
                                                                                                                                                                `dt`,
                                                                                                                                                                {
                                                                                                                                                                    class: I(
                                                                                                                                                                        Y,
                                                                                                                                                                    ),
                                                                                                                                                                },
                                                                                                                                                                ` Created `,
                                                                                                                                                            ),
                                                                                                                                                            T(
                                                                                                                                                                `dd`,
                                                                                                                                                                Nt,
                                                                                                                                                                L(
                                                                                                                                                                    C(
                                                                                                                                                                        H,
                                                                                                                                                                    )(
                                                                                                                                                                        e.createdAt,
                                                                                                                                                                        a.value,
                                                                                                                                                                    ),
                                                                                                                                                                ),
                                                                                                                                                                1,
                                                                                                                                                            ),
                                                                                                                                                        ],
                                                                                                                                                    ),
                                                                                                                                                    T(
                                                                                                                                                        `div`,
                                                                                                                                                        null,
                                                                                                                                                        [
                                                                                                                                                            T(
                                                                                                                                                                `dt`,
                                                                                                                                                                {
                                                                                                                                                                    class: I(
                                                                                                                                                                        Y,
                                                                                                                                                                    ),
                                                                                                                                                                },
                                                                                                                                                                `Paid`,
                                                                                                                                                            ),
                                                                                                                                                            T(
                                                                                                                                                                `dd`,
                                                                                                                                                                Pt,
                                                                                                                                                                L(
                                                                                                                                                                    C(
                                                                                                                                                                        H,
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
                                                                                                                                                      Ft,
                                                                                                                                                      [
                                                                                                                                                          (n[9] ||=
                                                                                                                                                              T(
                                                                                                                                                                  `span`,
                                                                                                                                                                  {
                                                                                                                                                                      class: `text-[11px] font-bold tracking-widest uppercase`,
                                                                                                                                                                  },
                                                                                                                                                                  `Why`,
                                                                                                                                                                  -1,
                                                                                                                                                              )),
                                                                                                                                                          T(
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
                                                                                                                                        C(
                                                                                                                                            Le,
                                                                                                                                        ),
                                                                                                                                        {
                                                                                                                                            'as-child': ``,
                                                                                                                                        },
                                                                                                                                        {
                                                                                                                                            default:
                                                                                                                                                c(
                                                                                                                                                    () => [
                                                                                                                                                        T(
                                                                                                                                                            `button`,
                                                                                                                                                            It,
                                                                                                                                                            [
                                                                                                                                                                T(
                                                                                                                                                                    `span`,
                                                                                                                                                                    Lt,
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
                                                                                                                                                                    C(
                                                                                                                                                                        Ae,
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
                                                                                                                                        C(
                                                                                                                                            Ie,
                                                                                                                                        ),
                                                                                                                                        null,
                                                                                                                                        {
                                                                                                                                            default:
                                                                                                                                                c(
                                                                                                                                                    () => [
                                                                                                                                                        T(
                                                                                                                                                            `div`,
                                                                                                                                                            Rt,
                                                                                                                                                            [
                                                                                                                                                                e
                                                                                                                                                                    .attempts
                                                                                                                                                                    .length ===
                                                                                                                                                                0
                                                                                                                                                                    ? (F(),
                                                                                                                                                                      P(
                                                                                                                                                                          `p`,
                                                                                                                                                                          zt,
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
                                                                                                                                                                                        Bt,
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
                                                                                                                                                                              T(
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
                                                                                                                                                                                                              T(
                                                                                                                                                                                                                  `span`,
                                                                                                                                                                                                                  {
                                                                                                                                                                                                                      class: `absolute top-3.5 -bottom-0.5 left-1 w-px bg-border group-last/step:hidden`,
                                                                                                                                                                                                                      'aria-hidden': `true`,
                                                                                                                                                                                                                  },
                                                                                                                                                                                                                  null,
                                                                                                                                                                                                                  -1,
                                                                                                                                                                                                              )),
                                                                                                                                                                                                          T(
                                                                                                                                                                                                              `span`,
                                                                                                                                                                                                              {
                                                                                                                                                                                                                  class: I(
                                                                                                                                                                                                                      [
                                                                                                                                                                                                                          `absolute top-1 left-0 size-2.5 rounded-full ring-[3px] ring-card`,
                                                                                                                                                                                                                          ne(
                                                                                                                                                                                                                              e.status,
                                                                                                                                                                                                                          ),
                                                                                                                                                                                                                      ],
                                                                                                                                                                                                                  ),
                                                                                                                                                                                                                  'aria-hidden': `true`,
                                                                                                                                                                                                              },
                                                                                                                                                                                                              null,
                                                                                                                                                                                                              2,
                                                                                                                                                                                                          ),
                                                                                                                                                                                                          T(
                                                                                                                                                                                                              `p`,
                                                                                                                                                                                                              Vt,
                                                                                                                                                                                                              [
                                                                                                                                                                                                                  E(
                                                                                                                                                                                                                      C(
                                                                                                                                                                                                                          q,
                                                                                                                                                                                                                      ),
                                                                                                                                                                                                                      {
                                                                                                                                                                                                                          variant:
                                                                                                                                                                                                                              C(
                                                                                                                                                                                                                                  $e,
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
                                                                                                                                                                                                                                              C(
                                                                                                                                                                                                                                                  $e,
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
                                                                                                                                                                                                                  T(
                                                                                                                                                                                                                      `span`,
                                                                                                                                                                                                                      Ht,
                                                                                                                                                                                                                      L(
                                                                                                                                                                                                                          C(
                                                                                                                                                                                                                              H,
                                                                                                                                                                                                                          )(
                                                                                                                                                                                                                              e.at,
                                                                                                                                                                                                                              a.value,
                                                                                                                                                                                                                          ),
                                                                                                                                                                                                                      ),
                                                                                                                                                                                                                      1,
                                                                                                                                                                                                                  ),
                                                                                                                                                                                                              ],
                                                                                                                                                                                                          ),
                                                                                                                                                                                                          T(
                                                                                                                                                                                                              `p`,
                                                                                                                                                                                                              Ut,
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
                                                                    Wt,
                                                                    `space-y-3`,
                                                                ]),
                                                            },
                                                            [
                                                                T(
                                                                    `p`,
                                                                    null,
                                                                    L(
                                                                        C(i)
                                                                            .waiting
                                                                            .value >
                                                                            0
                                                                            ? `Too many requests. Trying again in ${C(i).waiting.value} seconds.`
                                                                            : `The history could not be loaded. PayHub is not answering.`,
                                                                    ),
                                                                    1,
                                                                ),
                                                                C(i).waiting
                                                                    .value ===
                                                                    0 &&
                                                                C(i).error.value
                                                                    ? (F(),
                                                                      m(
                                                                          C(A),
                                                                          {
                                                                              key: 0,
                                                                              size: `sm`,
                                                                              variant: `outline`,
                                                                              onClick:
                                                                                  (n[0] ||=
                                                                                      (
                                                                                          e,
                                                                                      ) =>
                                                                                          C(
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
    Kt = 25;
function qt(e, t) {
    let n = p(`today`),
        r = p(`all`),
        i = p(``),
        a = p(1),
        o = p(!1),
        s = ze((o, s) => {
            let c = new URLSearchParams({
                    window: n.value,
                    type: r.value,
                    page: String(a.value),
                    per_page: String(Kt),
                }),
                l = i.value.trim();
            return (
                l !== `` && c.set(`search`, l.slice(0, 100)),
                Ge(`${e}?${c.toString()}`, { signal: o, onWait: s }, t)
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
var Jt = { id: `customers-title`, class: `m-0` },
    Yt = {
        type: `button`,
        class: `group flex w-full items-center justify-between gap-4 px-4 py-3 text-left outline-none hover:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset`,
    },
    Xt = { class: `space-y-0.5` },
    Zt = { key: 0, class: `block text-sm font-normal text-muted-foreground` },
    Qt = { class: `space-y-4 border-t border-border/60 p-4` },
    $t = { class: `flex flex-wrap items-center gap-3` },
    en = [`aria-pressed`, `onClick`],
    tn = [`aria-pressed`, `onClick`],
    nn = { class: `relative min-w-52 flex-1 sm:max-w-xs` },
    rn = { key: 1, role: `status`, class: `text-sm text-muted-foreground` },
    an = { key: 2, class: `space-y-2`, 'aria-busy': `true` },
    on = [`aria-busy`],
    sn = { class: `text-sm text-muted-foreground tabular-nums` },
    cn = { class: `font-semibold text-foreground` },
    ln = { class: `overflow-x-auto rounded-lg border border-border/60` },
    un = [`aria-label`, `onClick`],
    dn = { key: 0, class: `text-muted-foreground` },
    fn = {
        class: `mr-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase`,
    },
    pn = {
        key: 0,
        'aria-label': `Customer pages`,
        class: `flex flex-wrap items-center justify-between gap-2`,
    },
    mn = { class: `text-sm text-muted-foreground tabular-nums` },
    hn = { class: `flex flex-wrap items-center gap-1` },
    gn = { key: 0, class: `px-1 text-muted-foreground`, 'aria-hidden': `true` },
    _n = `text-[11px] font-semibold tracking-widest text-muted-foreground uppercase`,
    vn = `rounded-lg px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-linear-to-br aria-pressed:from-brand-from aria-pressed:to-brand-to aria-pressed:text-white aria-pressed:shadow-sm`,
    yn = `inline-flex max-w-full gap-0.5 overflow-x-auto rounded-xl border border-border bg-card p-1 shadow-sm`,
    bn = `rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground`,
    xn = `flex flex-wrap items-center gap-3 rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning ring-1 ring-warning-border ring-inset`,
    Sn = S({
        __name: `CustomersCard`,
        props: { url: {} },
        setup(e, { expose: t }) {
            let n = qt(e.url),
                r = p(!0),
                i = p(null),
                a = j(() => n.data.value?.meta ?? null),
                s = j(() => n.data.value?.timezone ?? null),
                u = j(() =>
                    a.value ? tt(a.value.page, a.value.lastPage) : [],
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
                    F(),
                    m(
                        C(Fe),
                        {
                            as: `section`,
                            open: r.value,
                            class: `overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm`,
                            'aria-labelledby': `customers-title`,
                            'onUpdate:open': h,
                        },
                        {
                            default: c(() => [
                                T(`h2`, Jt, [
                                    E(
                                        C(Le),
                                        { 'as-child': `` },
                                        {
                                            default: c(() => [
                                                T(`button`, Yt, [
                                                    T(`span`, Xt, [
                                                        T(
                                                            `span`,
                                                            {
                                                                class: I([
                                                                    _n,
                                                                    `block`,
                                                                ]),
                                                            },
                                                            `Customers`,
                                                            2,
                                                        ),
                                                        r.value
                                                            ? D(``, !0)
                                                            : (F(),
                                                              P(
                                                                  `span`,
                                                                  Zt,
                                                                  ` Open to see who paid, and each customer's history. `,
                                                              )),
                                                    ]),
                                                    E(C(Ae), {
                                                        class: `size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180`,
                                                        'aria-hidden': `true`,
                                                    }),
                                                ]),
                                            ]),
                                            _: 1,
                                        },
                                    ),
                                ]),
                                E(C(Ie), null, {
                                    default: c(() => [
                                        T(`div`, Qt, [
                                            T(`div`, $t, [
                                                T(
                                                    `div`,
                                                    {
                                                        role: `group`,
                                                        'aria-label': `Window`,
                                                        class: I(yn),
                                                    },
                                                    [
                                                        (F(!0),
                                                        P(
                                                            k,
                                                            null,
                                                            N(
                                                                C(Je),
                                                                (e) => (
                                                                    F(),
                                                                    P(
                                                                        `button`,
                                                                        {
                                                                            key: e.key,
                                                                            type: `button`,
                                                                            'aria-pressed':
                                                                                C(
                                                                                    n,
                                                                                )
                                                                                    .window
                                                                                    .value ===
                                                                                e.key,
                                                                            class: I(
                                                                                vn,
                                                                            ),
                                                                            onClick:
                                                                                (
                                                                                    t,
                                                                                ) =>
                                                                                    C(
                                                                                        n,
                                                                                    ).setWindow(
                                                                                        e.key,
                                                                                    ),
                                                                        },
                                                                        L(
                                                                            e.label,
                                                                        ),
                                                                        9,
                                                                        en,
                                                                    )
                                                                ),
                                                            ),
                                                            128,
                                                        )),
                                                    ],
                                                ),
                                                T(
                                                    `div`,
                                                    {
                                                        role: `group`,
                                                        'aria-label': `Customer type`,
                                                        class: I(yn),
                                                    },
                                                    [
                                                        (F(!0),
                                                        P(
                                                            k,
                                                            null,
                                                            N(
                                                                C(Ye),
                                                                (e) => (
                                                                    F(),
                                                                    P(
                                                                        `button`,
                                                                        {
                                                                            key: e.key,
                                                                            type: `button`,
                                                                            'aria-pressed':
                                                                                C(
                                                                                    n,
                                                                                )
                                                                                    .type
                                                                                    .value ===
                                                                                e.key,
                                                                            class: I(
                                                                                vn,
                                                                            ),
                                                                            onClick:
                                                                                (
                                                                                    t,
                                                                                ) =>
                                                                                    C(
                                                                                        n,
                                                                                    ).setType(
                                                                                        e.key,
                                                                                    ),
                                                                        },
                                                                        L(
                                                                            e.label,
                                                                        ),
                                                                        9,
                                                                        tn,
                                                                    )
                                                                ),
                                                            ),
                                                            128,
                                                        )),
                                                    ],
                                                ),
                                                T(`div`, nn, [
                                                    E(C(Ne), {
                                                        class: `pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground`,
                                                        'aria-hidden': `true`,
                                                    }),
                                                    E(
                                                        C(ue),
                                                        {
                                                            'model-value':
                                                                C(n).search
                                                                    .value,
                                                            type: `search`,
                                                            maxlength: `100`,
                                                            placeholder: `Search email or name`,
                                                            'aria-label': `Search customers by email or name`,
                                                            class: `pl-9`,
                                                            'onUpdate:modelValue':
                                                                (o[0] ||= (e) =>
                                                                    C(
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
                                            C(n).stale.value
                                                ? (F(),
                                                  P(
                                                      `p`,
                                                      {
                                                          key: 0,
                                                          role: `status`,
                                                          class: I(xn),
                                                      },
                                                      [
                                                          T(
                                                              `span`,
                                                              null,
                                                              L(
                                                                  C(n).error
                                                                      .value ===
                                                                      `rate_limited`
                                                                      ? `PayHub asked us to slow down.`
                                                                      : `PayHub is not answering.`,
                                                              ) +
                                                                  ` Showing older data. `,
                                                              1,
                                                          ),
                                                          E(
                                                              C(A),
                                                              {
                                                                  size: `sm`,
                                                                  variant: `outline`,
                                                                  onClick:
                                                                      (o[1] ||=
                                                                          (e) =>
                                                                              C(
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
                                            C(n).waiting.value > 0
                                                ? (F(),
                                                  P(
                                                      `p`,
                                                      rn,
                                                      ` Too many requests. Trying again in ` +
                                                          L(
                                                              C(n).waiting
                                                                  .value,
                                                          ) +
                                                          ` ` +
                                                          L(
                                                              C(n).waiting
                                                                  .value === 1
                                                                  ? `second`
                                                                  : `seconds`,
                                                          ) +
                                                          `. `,
                                                      1,
                                                  ))
                                                : D(``, !0),
                                            f.value
                                                ? (F(),
                                                  P(`div`, an, [
                                                      (o[7] ||= T(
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
                                                              E(C(Pe), {
                                                                  key: e,
                                                                  class: `h-10 w-full`,
                                                              }),
                                                          ),
                                                          64,
                                                      )),
                                                  ]))
                                                : C(n).error.value ===
                                                    `not_enabled`
                                                  ? (F(),
                                                    P(
                                                        `p`,
                                                        {
                                                            key: 3,
                                                            class: I(bn),
                                                        },
                                                        ` Customer details are not enabled on this deployment `,
                                                    ))
                                                  : C(n).data.value
                                                    ? C(n).data.value.rows
                                                          .length === 0
                                                        ? (F(),
                                                          P(
                                                              `p`,
                                                              {
                                                                  key: 5,
                                                                  class: I(bn),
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
                                                                      C(n)
                                                                          .loading
                                                                          .value &&
                                                                          `opacity-60`,
                                                                  ]),
                                                                  'aria-busy':
                                                                      C(n)
                                                                          .loading
                                                                          .value,
                                                              },
                                                              [
                                                                  T(`p`, sn, [
                                                                      T(
                                                                          `span`,
                                                                          cn,
                                                                          L(
                                                                              a
                                                                                  .value
                                                                                  ?.total,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      O(
                                                                          ` ` +
                                                                              L(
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
                                                                  T(`div`, ln, [
                                                                      E(
                                                                          C(G),
                                                                          null,
                                                                          {
                                                                              default:
                                                                                  c(
                                                                                      () => [
                                                                                          E(
                                                                                              C(
                                                                                                  xe,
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
                                                                                              C(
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
                                                                                                                  C(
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
                                                                                                                                      C(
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
                                                                                                                                      C(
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
                                                                                                                                      C(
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
                                                                                                                                      C(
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
                                                                                                                                      C(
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
                                                                                                                                      C(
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
                                                                                                                                                              L(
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
                                                                                              C(
                                                                                                  be,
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
                                                                                                                      C(
                                                                                                                          n,
                                                                                                                      )
                                                                                                                          .data
                                                                                                                          .value
                                                                                                                          .rows,
                                                                                                                      (
                                                                                                                          e,
                                                                                                                      ) => (
                                                                                                                          F(),
                                                                                                                          m(
                                                                                                                              C(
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
                                                                                                                                                  C(
                                                                                                                                                      U,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-sm font-medium`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  T(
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
                                                                                                                                                                      L(
                                                                                                                                                                          e.email,
                                                                                                                                                                      ),
                                                                                                                                                                      9,
                                                                                                                                                                      un,
                                                                                                                                                                  ),
                                                                                                                                                              ],
                                                                                                                                                          ),
                                                                                                                                                      _: 2,
                                                                                                                                                  },
                                                                                                                                                  1024,
                                                                                                                                              ),
                                                                                                                                              E(
                                                                                                                                                  C(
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
                                                                                                                                                  C(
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
                                                                                                                                                                      C(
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
                                                                                                                                                  C(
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
                                                                                                                                                  C(
                                                                                                                                                      U,
                                                                                                                                                  ),
                                                                                                                                                  {
                                                                                                                                                      class: `px-4 py-3 text-sm tabular-nums`,
                                                                                                                                                  },
                                                                                                                                                  {
                                                                                                                                                      default:
                                                                                                                                                          c(
                                                                                                                                                              () => [
                                                                                                                                                                  C(
                                                                                                                                                                      et,
                                                                                                                                                                  )(
                                                                                                                                                                      e.paid,
                                                                                                                                                                  )
                                                                                                                                                                      .length ===
                                                                                                                                                                  0
                                                                                                                                                                      ? (F(),
                                                                                                                                                                        P(
                                                                                                                                                                            `span`,
                                                                                                                                                                            dn,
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
                                                                                                                                                                          C(
                                                                                                                                                                              et,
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
                                                                                                                                                                                      T(
                                                                                                                                                                                          `span`,
                                                                                                                                                                                          fn,
                                                                                                                                                                                          L(
                                                                                                                                                                                              e,
                                                                                                                                                                                          ),
                                                                                                                                                                                          1,
                                                                                                                                                                                      ),
                                                                                                                                                                                      O(
                                                                                                                                                                                          L(
                                                                                                                                                                                              C(
                                                                                                                                                                                                  V,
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
                                                                                                                                                  C(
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
                                                                                                                                                                      L(
                                                                                                                                                                          C(
                                                                                                                                                                              H,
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
                                                                      ? (F(),
                                                                        P(
                                                                            `nav`,
                                                                            pn,
                                                                            [
                                                                                T(
                                                                                    `p`,
                                                                                    mn,
                                                                                    ` Page ` +
                                                                                        L(
                                                                                            a
                                                                                                .value
                                                                                                .page,
                                                                                        ) +
                                                                                        ` of ` +
                                                                                        L(
                                                                                            a
                                                                                                .value
                                                                                                .lastPage,
                                                                                        ),
                                                                                    1,
                                                                                ),
                                                                                T(
                                                                                    `div`,
                                                                                    hn,
                                                                                    [
                                                                                        E(
                                                                                            C(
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
                                                                                                    C(
                                                                                                        n,
                                                                                                    )
                                                                                                        .loading
                                                                                                        .value,
                                                                                                onClick:
                                                                                                    (o[3] ||=
                                                                                                        (
                                                                                                            e,
                                                                                                        ) =>
                                                                                                            C(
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
                                                                                        (F(
                                                                                            !0,
                                                                                        ),
                                                                                        P(
                                                                                            k,
                                                                                            null,
                                                                                            N(
                                                                                                u.value,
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
                                                                                                                      gn,
                                                                                                                      `…`,
                                                                                                                  ))
                                                                                                                : (F(),
                                                                                                                  m(
                                                                                                                      C(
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
                                                                                                                              C(
                                                                                                                                  n,
                                                                                                                              )
                                                                                                                                  .loading
                                                                                                                                  .value,
                                                                                                                          onClick:
                                                                                                                              (
                                                                                                                                  t,
                                                                                                                              ) =>
                                                                                                                                  C(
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
                                                                                            C(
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
                                                                                                    C(
                                                                                                        n,
                                                                                                    )
                                                                                                        .loading
                                                                                                        .value,
                                                                                                onClick:
                                                                                                    (o[4] ||=
                                                                                                        (
                                                                                                            e,
                                                                                                        ) =>
                                                                                                            C(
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
                                                              on,
                                                          ))
                                                    : (F(),
                                                      P(
                                                          `div`,
                                                          {
                                                              key: 4,
                                                              class: I([
                                                                  bn,
                                                                  `space-y-3`,
                                                              ]),
                                                          },
                                                          [
                                                              T(
                                                                  `p`,
                                                                  null,
                                                                  L(
                                                                      C(n).error
                                                                          .value ===
                                                                          `invalid`
                                                                          ? `PayHub did not accept that search. Change it and try again.`
                                                                          : C(n)
                                                                                  .error
                                                                                  .value
                                                                            ? `Customers could not be loaded. PayHub is not answering.`
                                                                            : `Loading customers`,
                                                                  ),
                                                                  1,
                                                              ),
                                                              C(n).error
                                                                  .value &&
                                                              C(n).error
                                                                  .value !==
                                                                  `invalid`
                                                                  ? (F(),
                                                                    m(
                                                                        C(A),
                                                                        {
                                                                            key: 0,
                                                                            size: `sm`,
                                                                            variant: `outline`,
                                                                            onClick:
                                                                                (o[2] ||=
                                                                                    (
                                                                                        e,
                                                                                    ) =>
                                                                                        C(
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
                                    Gt,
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
    Cn = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    wn = { class: `space-y-2.5` },
    Tn = {
        class: `flex flex-wrap items-center justify-between gap-x-4 gap-y-3`,
    },
    En = { class: `flex min-w-0 flex-wrap items-center gap-3` },
    Dn = {
        class: `text-3xl leading-tight font-bold tracking-tight break-words`,
    },
    On = {
        key: 0,
        role: `group`,
        'aria-label': `Period`,
        class: `inline-flex w-full max-w-full gap-0.5 overflow-x-auto rounded-xl border border-border bg-card p-1 shadow-sm sm:w-auto`,
    },
    kn = [`aria-pressed`, `onClick`],
    An = {
        class: `flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground`,
    },
    jn = [`href`, `aria-label`],
    Mn = {
        key: 0,
        class: `size-1 rounded-full bg-border`,
        'aria-hidden': `true`,
    },
    Nn = {
        key: 0,
        class: `rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground`,
    },
    Pn = { class: `grid gap-4 md:grid-cols-[1.5fr_1fr_1fr]` },
    Fn = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `paid-title`,
    },
    In = { key: 0, class: `text-sm text-muted-foreground` },
    Ln = { key: 1, class: `divide-y divide-border/50` },
    Rn = {
        class: `w-9 shrink-0 text-xs font-semibold tracking-wider text-muted-foreground uppercase`,
    },
    zn = {
        class: `mr-auto text-2xl font-semibold tracking-tight tabular-nums`,
    },
    Bn = { class: `text-xs text-muted-foreground tabular-nums` },
    Vn = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `links-title`,
    },
    Hn = { class: `text-4xl font-semibold tracking-tight tabular-nums` },
    Un = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `attention-title`,
    },
    Wn = { class: `text-4xl font-semibold tracking-tight tabular-nums` },
    Gn = { class: `flex flex-wrap gap-2` },
    Kn = { key: 1, class: `flex items-center gap-3` },
    qn = {
        class: `flex size-11 shrink-0 items-center justify-center rounded-full bg-success-soft ring-1 ring-success-border ring-inset`,
    },
    Jn = { class: `grid gap-4 lg:grid-cols-[1fr_1.25fr]` },
    Yn = {
        class: `space-y-4 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `outcomes-title`,
    },
    Xn = {
        class: `flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-muted`,
        'aria-hidden': `true`,
    },
    Zn = { class: `divide-y divide-border/50` },
    Qn = { class: `text-sm` },
    $n = { class: `text-base font-semibold tabular-nums` },
    er = { class: `text-right text-xs text-muted-foreground tabular-nums` },
    tr = {
        class: `space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm`,
        'aria-labelledby': `compare-title`,
    },
    nr = { class: `overflow-x-auto` },
    rr = { id: `pulls-title`, class: `m-0` },
    ir = {
        type: `button`,
        class: `group flex w-full items-center justify-between gap-4 px-4 py-3 text-left outline-none hover:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset`,
    },
    ar = { class: `space-y-0.5` },
    or = { key: 0, class: `block text-sm font-normal text-muted-foreground` },
    sr = { class: `overflow-x-auto border-t border-border/60` },
    cr = {
        class: `inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-semibold text-foreground`,
    },
    lr = { key: 2, class: `text-xs text-muted-foreground` },
    X = `text-[11px] font-semibold tracking-widest text-muted-foreground uppercase`,
    Z = `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset`,
    ur = `h-auto px-3 py-2 text-right`,
    Q = `px-3 py-2 text-right text-sm tabular-nums`,
    $ = `px-3 py-2 text-sm font-normal tracking-normal text-muted-foreground normal-case`,
    dr = S({
        __name: `Show`,
        props: { deployment: {}, pulls: {} },
        setup(e) {
            let t = e,
                n = x(),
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
            let g = j(() => Ce(t.deployment.state)),
                _ = j(() =>
                    Se(
                        t.deployment.state,
                        t.deployment.reason,
                        t.deployment.windows !== null,
                    ),
                ),
                v = j(() => t.deployment.windows?.[s.value]),
                b = j(() => a.find((e) => e.key === s.value)?.label ?? ``),
                S = j(() => {
                    let e = v.value;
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
                                  paid: V(e.completed[t] ?? 0, t).amount,
                                  pending: e.pending[t] ?? 0,
                                  pendingText: V(e.pending[t] ?? 0, t).amount,
                              }))
                        : [];
                }),
                w = j(() =>
                    v.value ? v.value.links.failed + v.value.links.pending : 0,
                ),
                ee = j(() => {
                    let e = t.deployment.windows;
                    if (!e) return [];
                    let n = a.map((t) => e[t.key]);
                    return [
                        ...new Set(n.flatMap((e) => Object.keys(e.completed))),
                    ]
                        .filter((e) => n.some((t) => (t.completed[e] ?? 0) > 0))
                        .sort();
                });
            function A(e) {
                let t = v.value?.links.total ?? 0;
                return t > 0 ? `${(e / t) * 100}%` : `0%`;
            }
            (r(() => {
                te({
                    breadcrumbs: [
                        { title: `Dashboard`, href: me() },
                        { title: `Deployments`, href: pe() },
                        { title: t.deployment.name, href: n.url },
                    ],
                });
            }),
                f(6e4, {
                    only: [`deployment`],
                    onHttpException: (e) => {
                        if (e.status === 404) return (i.visit(pe()), !1);
                    },
                }));
            let M = { scheduled: `Scheduled`, manual: `Manual` };
            function ne(e) {
                return e.ok ? `None` : (e.reason ?? `No reason saved`);
            }
            return (t, n) => (
                F(),
                P(
                    k,
                    null,
                    [
                        E(C(y), { title: e.deployment.name }, null, 8, [
                            `title`,
                        ]),
                        T(`div`, Cn, [
                            T(`header`, wn, [
                                T(`div`, Tn, [
                                    T(`div`, En, [
                                        T(`h1`, Dn, L(e.deployment.name), 1),
                                        g.value
                                            ? (F(),
                                              m(
                                                  C(q),
                                                  {
                                                      key: 0,
                                                      variant: g.value.variant,
                                                  },
                                                  {
                                                      default: c(() => [
                                                          O(
                                                              L(g.value.label),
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
                                    e.deployment.windows && v.value
                                        ? (F(),
                                          P(`div`, On, [
                                              (F(),
                                              P(
                                                  k,
                                                  null,
                                                  N(a, (e) =>
                                                      T(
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
                                                          L(e.label),
                                                          9,
                                                          kn,
                                                      ),
                                                  ),
                                                  64,
                                              )),
                                          ]))
                                        : D(``, !0),
                                ]),
                                T(`div`, An, [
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
                                                  E(C(Me), {
                                                      class: `size-3.5 opacity-80 transition-transform group-hover/link:translate-x-px group-hover/link:-translate-y-px motion-reduce:transition-none`,
                                                      'aria-hidden': `true`,
                                                  }),
                                              ],
                                              8,
                                              jn,
                                          ))
                                        : D(``, !0),
                                    e.deployment.updatedAt
                                        ? (F(),
                                          P(
                                              k,
                                              { key: 1 },
                                              [
                                                  e.deployment.domain
                                                      ? (F(), P(`span`, Mn))
                                                      : D(``, !0),
                                                  T(`p`, null, [
                                                      (n[0] ||= O(
                                                          ` Last updated `,
                                                          -1,
                                                      )),
                                                      E(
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
                                        : D(``, !0),
                                ]),
                                (F(!0),
                                P(
                                    k,
                                    null,
                                    N(
                                        _.value,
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
                            !e.deployment.windows || !v.value
                                ? (F(), P(`p`, Nn, ` No data yet `))
                                : (F(),
                                  P(
                                      k,
                                      { key: 1 },
                                      [
                                          T(`div`, Pn, [
                                              T(`section`, Fn, [
                                                  T(
                                                      `h2`,
                                                      {
                                                          id: `paid-title`,
                                                          class: I(X),
                                                      },
                                                      ` Money paid · ` +
                                                          L(b.value),
                                                      1,
                                                  ),
                                                  S.value.length === 0
                                                      ? (F(),
                                                        P(
                                                            `p`,
                                                            In,
                                                            ` No payments `,
                                                        ))
                                                      : (F(),
                                                        P(`ul`, Ln, [
                                                            (F(!0),
                                                            P(
                                                                k,
                                                                null,
                                                                N(
                                                                    S.value,
                                                                    (e) => (
                                                                        F(),
                                                                        P(
                                                                            `li`,
                                                                            {
                                                                                key: e.code,
                                                                                class: `flex items-baseline justify-between gap-3 py-2 first:pt-0 last:pb-0`,
                                                                            },
                                                                            [
                                                                                T(
                                                                                    `span`,
                                                                                    Rn,
                                                                                    L(
                                                                                        e.code,
                                                                                    ),
                                                                                    1,
                                                                                ),
                                                                                T(
                                                                                    `span`,
                                                                                    zn,
                                                                                    L(
                                                                                        e.paid,
                                                                                    ),
                                                                                    1,
                                                                                ),
                                                                                T(
                                                                                    `span`,
                                                                                    Bn,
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
                                                  v.value.customers
                                                      ? (F(),
                                                        m(
                                                            ce,
                                                            {
                                                                key: 2,
                                                                customers:
                                                                    v.value
                                                                        .customers,
                                                                interactive: ``,
                                                                onOpen: d,
                                                            },
                                                            null,
                                                            8,
                                                            [`customers`],
                                                        ))
                                                      : D(``, !0),
                                                  (n[1] ||= T(
                                                      `p`,
                                                      {
                                                          class: `text-xs text-muted-foreground`,
                                                      },
                                                      ` Counted by the date each payment was paid. This includes links created earlier. `,
                                                      -1,
                                                  )),
                                              ]),
                                              T(`section`, Vn, [
                                                  T(
                                                      `h2`,
                                                      {
                                                          id: `links-title`,
                                                          class: I(X),
                                                      },
                                                      `Links created`,
                                                  ),
                                                  T(
                                                      `p`,
                                                      Hn,
                                                      L(v.value.links.total),
                                                      1,
                                                  ),
                                                  T(`p`, null, [
                                                      v.value.links.total > 0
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
                                                                    C(z)(
                                                                        v.value
                                                                            .links
                                                                            .completed,
                                                                        v.value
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
                                                  (n[2] ||= T(
                                                      `p`,
                                                      {
                                                          class: `text-xs text-muted-foreground`,
                                                      },
                                                      ` Counted by the date each link was created. `,
                                                      -1,
                                                  )),
                                              ]),
                                              T(`section`, Un, [
                                                  T(
                                                      `h2`,
                                                      {
                                                          id: `attention-title`,
                                                          class: I(X),
                                                      },
                                                      ` Needs attention `,
                                                  ),
                                                  w.value > 0
                                                      ? (F(),
                                                        P(
                                                            k,
                                                            { key: 0 },
                                                            [
                                                                T(
                                                                    `p`,
                                                                    Wn,
                                                                    L(w.value),
                                                                    1,
                                                                ),
                                                                T(`p`, Gn, [
                                                                    v.value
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
                                                                                  v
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
                                                                    v.value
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
                                                                                  v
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
                                                        P(`div`, Kn, [
                                                            T(`span`, qn, [
                                                                E(C(fe), {
                                                                    class: `size-6 text-success`,
                                                                    'aria-hidden': `true`,
                                                                }),
                                                            ]),
                                                            (n[3] ||= T(
                                                                `div`,
                                                                null,
                                                                [
                                                                    T(
                                                                        `p`,
                                                                        {
                                                                            class: `text-2xl leading-tight font-semibold tracking-tight text-success`,
                                                                        },
                                                                        ` All clear `,
                                                                    ),
                                                                    T(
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
                                                  (n[4] ||= T(
                                                      `p`,
                                                      {
                                                          class: `text-xs text-muted-foreground`,
                                                      },
                                                      ` Failed links and links still waiting for payment. `,
                                                      -1,
                                                  )),
                                              ]),
                                          ]),
                                          T(`div`, Jn, [
                                              T(`section`, Yn, [
                                                  T(
                                                      `h2`,
                                                      {
                                                          id: `outcomes-title`,
                                                          class: I(X),
                                                      },
                                                      `Link outcomes`,
                                                  ),
                                                  T(`div`, Xn, [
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
                                                                          v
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
                                                                                                width: A(
                                                                                                    v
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
                                                  T(`ul`, Zn, [
                                                      (F(),
                                                      P(
                                                          k,
                                                          null,
                                                          N(o, (e) =>
                                                              T(
                                                                  `li`,
                                                                  {
                                                                      key: e.key,
                                                                      class: `grid grid-cols-[auto_1fr_auto_3.5rem] items-center gap-3 py-2 first:pt-0 last:pb-0`,
                                                                  },
                                                                  [
                                                                      T(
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
                                                                      T(
                                                                          `span`,
                                                                          Qn,
                                                                          L(
                                                                              e.label,
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      T(
                                                                          `span`,
                                                                          $n,
                                                                          L(
                                                                              v
                                                                                  .value
                                                                                  .links[
                                                                                  e
                                                                                      .key
                                                                              ],
                                                                          ),
                                                                          1,
                                                                      ),
                                                                      T(
                                                                          `span`,
                                                                          er,
                                                                          L(
                                                                              C(
                                                                                  z,
                                                                              )(
                                                                                  v
                                                                                      .value
                                                                                      .links[
                                                                                      e
                                                                                          .key
                                                                                  ],
                                                                                  v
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
                                              T(`section`, tr, [
                                                  T(
                                                      `h2`,
                                                      {
                                                          id: `compare-title`,
                                                          class: I(X),
                                                      },
                                                      `All periods`,
                                                  ),
                                                  T(`div`, nr, [
                                                      E(C(G), null, {
                                                          default: c(() => [
                                                              E(
                                                                  C(xe),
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
                                                              E(C(W), null, {
                                                                  default: c(
                                                                      () => [
                                                                          E(
                                                                              C(
                                                                                  J,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  C(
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
                                                                                                                          T(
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
                                                                                                              C(
                                                                                                                  K,
                                                                                                              ),
                                                                                                              {
                                                                                                                  key: e.key,
                                                                                                                  scope: `col`,
                                                                                                                  class: I(
                                                                                                                      [
                                                                                                                          ur,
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
                                                              }),
                                                              E(C(be), null, {
                                                                  default: c(
                                                                      () => [
                                                                          E(
                                                                              C(
                                                                                  J,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  C(
                                                                                                      K,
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
                                                                                                              C(
                                                                                                                  U,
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
                                                                              C(
                                                                                  J,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  C(
                                                                                                      K,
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
                                                                                                              C(
                                                                                                                  U,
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
                                                                                                                                      C(
                                                                                                                                          z,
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
                                                                              C(
                                                                                  J,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  C(
                                                                                                      K,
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
                                                                                                              C(
                                                                                                                  U,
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
                                                                                  ee.value,
                                                                                  (
                                                                                      t,
                                                                                  ) => (
                                                                                      F(),
                                                                                      m(
                                                                                          C(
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
                                                                                                              C(
                                                                                                                  K,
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
                                                                                                                          C(
                                                                                                                              U,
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
                                                                                                                                                  C(
                                                                                                                                                      V,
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
                                                                              C(
                                                                                  J,
                                                                              ),
                                                                              null,
                                                                              {
                                                                                  default:
                                                                                      c(
                                                                                          () => [
                                                                                              E(
                                                                                                  C(
                                                                                                      K,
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
                                                                                                              C(
                                                                                                                  U,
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
                                Sn,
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
                                C(Fe),
                                {
                                    as: `section`,
                                    class: `overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm`,
                                    'aria-labelledby': `pulls-title`,
                                },
                                {
                                    default: c(() => [
                                        T(`h2`, rr, [
                                            E(
                                                C(Le),
                                                { 'as-child': `` },
                                                {
                                                    default: c(() => [
                                                        T(`button`, ir, [
                                                            T(`span`, ar, [
                                                                T(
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
                                                                          or,
                                                                          ` No pulls yet. `,
                                                                      ))
                                                                    : D(``, !0),
                                                            ]),
                                                            E(C(Ae), {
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
                                                  C(Ie),
                                                  { key: 0 },
                                                  {
                                                      default: c(() => [
                                                          T(`div`, sr, [
                                                              E(C(G), null, {
                                                                  default: c(
                                                                      () => [
                                                                          E(
                                                                              C(
                                                                                  xe,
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
                                                                              C(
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
                                                                                                  C(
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
                                                                                                                      C(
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
                                                                                                                      C(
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
                                                                                                                      C(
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
                                                                                                                      C(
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
                                                                              C(
                                                                                  be,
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
                                                                                                              C(
                                                                                                                  J,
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
                                                                                                                                  C(
                                                                                                                                      U,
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
                                                                                                                              E(
                                                                                                                                  C(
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
                                                                                                                                                      C(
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
                                                                                                                                  C(
                                                                                                                                      U,
                                                                                                                                  ),
                                                                                                                                  {
                                                                                                                                      class: `px-4 py-3 text-sm`,
                                                                                                                                  },
                                                                                                                                  {
                                                                                                                                      default:
                                                                                                                                          c(
                                                                                                                                              () => [
                                                                                                                                                  T(
                                                                                                                                                      `span`,
                                                                                                                                                      cr,
                                                                                                                                                      L(
                                                                                                                                                          M[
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
                                                                                                                                  C(
                                                                                                                                      U,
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
                                                                                                                                                          ne(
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
                            e.deployment.windows && v.value
                                ? (F(),
                                  P(
                                      `p`,
                                      lr,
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
export { dr as default };
