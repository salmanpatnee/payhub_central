import {
    Bt as e,
    Gt as t,
    Pn as n,
    Sn as r,
    Vt as i,
    ar as a,
    at as o,
    br as s,
    cn as c,
    d as l,
    gt as u,
    hr as d,
    it as f,
    mt as p,
    n as m,
    ot as h,
    p as g,
    pt as _,
    q as ee,
    r as v,
    rt as y,
    st as b,
    t as x,
    tn as S,
    xr as C,
} from './wayfinder-CkT5m4Ms.js';
import { t as w } from './x-DDphioar.js';
import { t as T } from './Label-BxdUhLkD.js';
import { t as E } from './createLucideIcon-CkBIJ9Jv.js';
import { t as D } from './Input-DRNIlpOB.js';
import { _ as O, p as k } from './app-Dj6f1_l0.js';
import { t as A } from './formatMoney-CEozDkdg.js';
import { t as j } from './InputError-Ci-3ueyE.js';
import { t as M } from './Spinner-D4RS7SJf.js';
import { i as N, r as te, t as ne } from './dialog-Bh_MUIF7.js';
var P = E({
        name: `lock`,
        size: 24,
        node: [
            [
                `rect`,
                {
                    width: `18`,
                    height: `11`,
                    x: `3`,
                    y: `11`,
                    rx: `2`,
                    ry: `2`,
                    key: `1w4ew1`,
                },
            ],
            [`path`, { d: `M7 11V7a5 5 0 0 1 10 0v4`, key: `fwvmzm` }],
        ],
    }),
    F = (e) => ({ url: F.url(e), method: `get` });
((F.definition = { methods: [`get`, `head`], url: `/brands` }),
    (F.url = (e) => F.definition.url + m(e)),
    (F.get = (e) => ({ url: F.url(e), method: `get` })),
    (F.head = (e) => ({ url: F.url(e), method: `head` })));
var I = (e) => ({ action: F.url(e), method: `get` });
((I.get = (e) => ({ action: F.url(e), method: `get` })),
    (I.head = (e) => ({
        action: F.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (F.form = I));
var L = (e) => ({ url: L.url(e), method: `get` });
((L.definition = { methods: [`get`, `head`], url: `/brands/create` }),
    (L.url = (e) => L.definition.url + m(e)),
    (L.get = (e) => ({ url: L.url(e), method: `get` })),
    (L.head = (e) => ({ url: L.url(e), method: `head` })));
var R = (e) => ({ action: L.url(e), method: `get` });
((R.get = (e) => ({ action: L.url(e), method: `get` })),
    (R.head = (e) => ({
        action: L.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (L.form = R));
var z = (e) => ({ url: z.url(e), method: `post` });
((z.definition = { methods: [`post`], url: `/brands` }),
    (z.url = (e) => z.definition.url + m(e)),
    (z.post = (e) => ({ url: z.url(e), method: `post` })));
var B = (e) => ({ action: z.url(e), method: `post` });
((B.post = (e) => ({ action: z.url(e), method: `post` })), (z.form = B));
var V = (e, t) => ({ url: V.url(e, t), method: `get` });
((V.definition = { methods: [`get`, `head`], url: `/brands/{brand}/edit` }),
    (V.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { brand: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `id` in e &&
                (e = { brand: e.id }),
            Array.isArray(e) && (e = { brand: e[0] }),
            (e = x(e)));
        let n = { brand: typeof e.brand == `object` ? e.brand.id : e.brand };
        return (
            V.definition.url
                .replace(`{brand}`, n.brand.toString())
                .replace(/\/+$/, ``) + m(t)
        );
    }),
    (V.get = (e, t) => ({ url: V.url(e, t), method: `get` })),
    (V.head = (e, t) => ({ url: V.url(e, t), method: `head` })));
var H = (e, t) => ({ action: V.url(e, t), method: `get` });
((H.get = (e, t) => ({ action: V.url(e, t), method: `get` })),
    (H.head = (e, t) => ({
        action: V.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (V.form = H));
var U = (e, t) => ({ url: U.url(e, t), method: `put` });
((U.definition = { methods: [`put`], url: `/brands/{brand}` }),
    (U.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { brand: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `id` in e &&
                (e = { brand: e.id }),
            Array.isArray(e) && (e = { brand: e[0] }),
            (e = x(e)));
        let n = { brand: typeof e.brand == `object` ? e.brand.id : e.brand };
        return (
            U.definition.url
                .replace(`{brand}`, n.brand.toString())
                .replace(/\/+$/, ``) + m(t)
        );
    }),
    (U.put = (e, t) => ({ url: U.url(e, t), method: `put` })));
var W = (e, t) => ({
    action: U.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((W.put = (e, t) => ({
    action: U.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (U.form = W));
var G = (e, t) => ({ url: G.url(e, t), method: `patch` });
((G.definition = { methods: [`patch`], url: `/brands/{brand}/archived` }),
    (G.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { brand: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `id` in e &&
                (e = { brand: e.id }),
            Array.isArray(e) && (e = { brand: e[0] }),
            (e = x(e)));
        let n = { brand: typeof e.brand == `object` ? e.brand.id : e.brand };
        return (
            G.definition.url
                .replace(`{brand}`, n.brand.toString())
                .replace(/\/+$/, ``) + m(t)
        );
    }),
    (G.patch = (e, t) => ({ url: G.url(e, t), method: `patch` })));
var K = (e, t) => ({
    action: G.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((K.patch = (e, t) => ({
    action: G.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (G.form = K));
var q = { index: F, create: L, store: z, edit: V, update: U, archived: G },
    J = {
        class: `brand-sidebar relative flex shrink-0 flex-col overflow-hidden text-white lg:sticky lg:top-0 lg:h-svh lg:w-96`,
    },
    Y = { class: `relative z-10 flex min-h-full flex-1 flex-col p-8 lg:p-10` },
    X = { class: `mb-8 lg:mb-10` },
    Z = [`src`, `alt`],
    re = { key: 1, class: `text-2xl leading-none font-bold tracking-tight` },
    ie = { class: `summary-card flex flex-1 flex-col gap-5` },
    ae = { class: `field-value ref-code mt-1` },
    oe = { class: `field-value mt-1` },
    se = { class: `field-value mt-1` },
    ce = { class: `border-t border-white/10 pt-5` },
    le = { class: `amount-hero` },
    ue = { class: `mt-auto space-y-2.5 border-t border-white/10 pt-7` },
    de = { class: `trust-row` },
    fe = {
        class: `form-panel flex flex-1 flex-col items-center justify-center px-6 py-14 lg:px-14`,
    },
    pe = { class: `w-full max-w-lg` },
    me = O(
        u({
            __name: `PaymentLayout`,
            props: { brand: {}, payment: {} },
            setup(e) {
                return (t, n) => (
                    S(),
                    b(
                        `div`,
                        {
                            style: s(
                                `--brand-primary: ${e.brand.primaryColor}; --brand-secondary: ${e.brand.secondaryColor}`,
                            ),
                            class: `flex min-h-svh flex-col lg:flex-row`,
                        },
                        [
                            f(`aside`, J, [
                                f(`div`, Y, [
                                    f(`div`, X, [
                                        e.brand.logoUrl
                                            ? (S(),
                                              b(
                                                  `img`,
                                                  {
                                                      key: 0,
                                                      src: e.brand.logoUrl,
                                                      alt: e.brand.name,
                                                      class: `w-auto max-w-[180px] object-contain`,
                                                  },
                                                  null,
                                                  8,
                                                  Z,
                                              ))
                                            : (S(),
                                              b(
                                                  `span`,
                                                  re,
                                                  C(e.brand.name),
                                                  1,
                                              )),
                                    ]),
                                    f(`div`, ie, [
                                        (n[4] ||= f(
                                            `div`,
                                            null,
                                            [
                                                f(
                                                    `span`,
                                                    { class: `status-pill` },
                                                    [
                                                        f(`span`, {
                                                            class: `status-dot`,
                                                        }),
                                                        _(` Pending `),
                                                    ],
                                                ),
                                            ],
                                            -1,
                                        )),
                                        f(`div`, null, [
                                            (n[0] ||= f(
                                                `p`,
                                                { class: `field-label` },
                                                `Order Code`,
                                                -1,
                                            )),
                                            f(
                                                `p`,
                                                ae,
                                                C(e.payment.referenceCode),
                                                1,
                                            ),
                                        ]),
                                        f(`div`, null, [
                                            (n[1] ||= f(
                                                `p`,
                                                { class: `field-label` },
                                                `Service`,
                                                -1,
                                            )),
                                            f(`p`, oe, C(e.payment.service), 1),
                                        ]),
                                        f(`div`, null, [
                                            (n[2] ||= f(
                                                `p`,
                                                { class: `field-label` },
                                                `Package`,
                                                -1,
                                            )),
                                            f(`p`, se, C(e.payment.package), 1),
                                        ]),
                                        (n[5] ||= f(
                                            `div`,
                                            { class: `flex-1` },
                                            null,
                                            -1,
                                        )),
                                        f(`div`, ce, [
                                            (n[3] ||= f(
                                                `p`,
                                                { class: `field-label mb-2` },
                                                `Total due`,
                                                -1,
                                            )),
                                            f(
                                                `p`,
                                                le,
                                                C(
                                                    d(A)(
                                                        e.payment.amount,
                                                        e.payment.currency,
                                                    ).code,
                                                ) +
                                                    ` ` +
                                                    C(
                                                        d(A)(
                                                            e.payment.amount,
                                                            e.payment.currency,
                                                        ).amount,
                                                    ),
                                                1,
                                            ),
                                        ]),
                                    ]),
                                    f(`footer`, ue, [
                                        f(`div`, de, [
                                            p(d(P), {
                                                class: `size-3.5 shrink-0`,
                                            }),
                                            (n[6] ||= f(
                                                `span`,
                                                null,
                                                `256-bit SSL encrypted`,
                                                -1,
                                            )),
                                        ]),
                                        (n[7] ||= f(
                                            `p`,
                                            { class: `safe-copy` },
                                            ` Your card details are never stored on our servers `,
                                            -1,
                                        )),
                                    ]),
                                ]),
                            ]),
                            f(`main`, fe, [
                                f(`div`, pe, [
                                    c(t.$slots, `default`, {}, void 0, !0),
                                ]),
                            ]),
                        ],
                        4,
                    )
                );
            },
        }),
        [[`__scopeId`, `data-v-8b74795b`]],
    ),
    he = { class: `space-y-6` },
    ge = {
        class: `flex items-center justify-center gap-1.5 text-center text-xs leading-relaxed text-slate-600`,
    },
    _e = `#334155`,
    ve = O(
        u({
            __name: `BrandPaymentPreview`,
            props: e(
                { name: {}, primaryColor: {}, secondaryColor: {}, logoUrl: {} },
                { open: { type: Boolean, default: !1 }, openModifiers: {} },
            ),
            emits: [`update:open`],
            setup(e) {
                let t = e,
                    i = r(e, `open`),
                    a = /^#[0-9a-f]{6}$/i,
                    c = y(() => (a.test(t.primaryColor) ? t.primaryColor : _e)),
                    l = y(() =>
                        a.test(t.secondaryColor) ? t.secondaryColor : ``,
                    ),
                    u = A(9999, `usd`);
                return (t, r) => (
                    S(),
                    o(
                        d(N),
                        {
                            open: i.value,
                            'onUpdate:open': (r[1] ||= (e) => (i.value = e)),
                        },
                        {
                            default: n(() => [
                                p(
                                    d(te),
                                    {
                                        'show-close-button': !1,
                                        class: `fixed inset-0 top-0 left-0 z-50 h-svh w-full max-w-none translate-x-0 translate-y-0 gap-0 overflow-y-auto rounded-none border-0 p-0 sm:max-w-none`,
                                    },
                                    {
                                        default: n(() => [
                                            p(
                                                d(ne),
                                                { class: `sr-only` },
                                                {
                                                    default: n(() => [
                                                        ...(r[2] ||= [
                                                            _(
                                                                `Payment page preview`,
                                                                -1,
                                                            ),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                },
                                            ),
                                            f(
                                                `button`,
                                                {
                                                    type: `button`,
                                                    class: `fixed top-4 right-4 z-50 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur transition-colors hover:bg-black/60 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none`,
                                                    onClick: (r[0] ||= (e) =>
                                                        (i.value = !1)),
                                                },
                                                [
                                                    p(d(w), {
                                                        class: `size-3.5`,
                                                        'aria-hidden': `true`,
                                                    }),
                                                    (r[3] ||= _(
                                                        ` Close preview `,
                                                        -1,
                                                    )),
                                                ],
                                            ),
                                            p(
                                                me,
                                                {
                                                    brand: {
                                                        name:
                                                            e.name ||
                                                            `Your brand`,
                                                        logoUrl: e.logoUrl,
                                                        primaryColor: c.value,
                                                        secondaryColor:
                                                            l.value || c.value,
                                                    },
                                                    payment: {
                                                        referenceCode: `#123456`,
                                                        amount: 9999,
                                                        currency: `usd`,
                                                        service: `Website Design`,
                                                        package: `Premium`,
                                                    },
                                                },
                                                {
                                                    default: n(() => [
                                                        f(`div`, he, [
                                                            (r[5] ||= f(
                                                                `div`,
                                                                null,
                                                                [
                                                                    f(
                                                                        `h2`,
                                                                        {
                                                                            class: `text-2xl font-bold tracking-tight text-slate-900`,
                                                                        },
                                                                        ` Complete your payment `,
                                                                    ),
                                                                    f(
                                                                        `p`,
                                                                        {
                                                                            class: `mt-1.5 text-sm leading-relaxed text-slate-500`,
                                                                        },
                                                                        ` Enter your card details below to pay securely. `,
                                                                    ),
                                                                ],
                                                                -1,
                                                            )),
                                                            (r[6] ||= f(
                                                                `div`,
                                                                {
                                                                    class: `space-y-3`,
                                                                    'aria-hidden': `true`,
                                                                },
                                                                [
                                                                    f(`div`, {
                                                                        class: `skeleton-row h-12 rounded-lg`,
                                                                    }),
                                                                    f(
                                                                        `div`,
                                                                        {
                                                                            class: `grid grid-cols-2 gap-3`,
                                                                        },
                                                                        [
                                                                            f(
                                                                                `div`,
                                                                                {
                                                                                    class: `skeleton-row h-12 rounded-lg`,
                                                                                },
                                                                            ),
                                                                            f(
                                                                                `div`,
                                                                                {
                                                                                    class: `skeleton-row h-12 rounded-lg`,
                                                                                },
                                                                            ),
                                                                        ],
                                                                    ),
                                                                    f(`div`, {
                                                                        class: `skeleton-row h-12 rounded-lg`,
                                                                    }),
                                                                ],
                                                                -1,
                                                            )),
                                                            f(
                                                                `button`,
                                                                {
                                                                    type: `button`,
                                                                    disabled: ``,
                                                                    class: `w-full rounded-md py-3 text-sm font-semibold tracking-wide text-white opacity-90`,
                                                                    style: s({
                                                                        backgroundColor:
                                                                            l.value ||
                                                                            c.value,
                                                                    }),
                                                                },
                                                                ` Pay ` +
                                                                    C(
                                                                        d(u)
                                                                            .code,
                                                                    ) +
                                                                    ` ` +
                                                                    C(
                                                                        d(u)
                                                                            .amount,
                                                                    ),
                                                                5,
                                                            ),
                                                            f(`p`, ge, [
                                                                p(d(P), {
                                                                    class: `size-3 shrink-0`,
                                                                    'aria-hidden': `true`,
                                                                }),
                                                                (r[4] ||= _(
                                                                    ` Your card details are never stored · 256-bit SSL `,
                                                                    -1,
                                                                )),
                                                            ]),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                },
                                                8,
                                                [`brand`],
                                            ),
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
        [[`__scopeId`, `data-v-b8754ac7`]],
    ),
    Q = { class: `grid gap-2` },
    ye = { class: `grid gap-2` },
    be = { class: `grid gap-2` },
    xe = { class: `flex items-center gap-2` },
    Se = { class: `grid gap-2` },
    Ce = { class: `flex items-center gap-2` },
    we = { class: `grid gap-2` },
    Te = [`src`],
    Ee = { class: `flex flex-wrap items-center gap-3` },
    $ = `#1D4ED8`,
    De = `https://brand.example`,
    Oe = u({
        __name: `BrandForm`,
        props: { action: {}, submitLabel: {}, brand: {} },
        setup(e) {
            let r = e,
                c = a(r.brand?.primaryColor ?? ``),
                u = a(r.brand?.secondaryColor ?? ``),
                m = a(r.brand?.name ?? ``),
                y = a(!1),
                x = a(null);
            function w(e) {
                x.value && URL.revokeObjectURL(x.value);
                let t = e.target.files?.[0];
                x.value = t ? URL.createObjectURL(t) : null;
            }
            return (
                t(() => {
                    x.value && URL.revokeObjectURL(x.value);
                }),
                (t, r) => (
                    S(),
                    b(
                        ee,
                        null,
                        [
                            p(
                                d(l),
                                i(e.action, {
                                    options: { preserveState: `errors` },
                                    class: `max-w-xl space-y-6`,
                                }),
                                {
                                    default: n(
                                        ({ errors: t, processing: i }) => [
                                            f(`div`, Q, [
                                                p(
                                                    d(T),
                                                    { for: `name` },
                                                    {
                                                        default: n(() => [
                                                            ...(r[5] ||= [
                                                                _(`Name`, -1),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                p(
                                                    d(D),
                                                    {
                                                        id: `name`,
                                                        modelValue: m.value,
                                                        'onUpdate:modelValue':
                                                            (r[0] ||= (e) =>
                                                                (m.value = e)),
                                                        name: `name`,
                                                        required: ``,
                                                        autofocus: ``,
                                                        maxlength: `255`,
                                                        autocomplete: `off`,
                                                    },
                                                    null,
                                                    8,
                                                    [`modelValue`],
                                                ),
                                                p(
                                                    j,
                                                    { message: t.name },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            f(`div`, ye, [
                                                p(
                                                    d(T),
                                                    { for: `website_url` },
                                                    {
                                                        default: n(() => [
                                                            ...(r[6] ||= [
                                                                _(
                                                                    `Website (optional)`,
                                                                    -1,
                                                                ),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                p(
                                                    d(D),
                                                    {
                                                        id: `website_url`,
                                                        name: `website_url`,
                                                        'default-value':
                                                            e.brand
                                                                ?.websiteUrl ??
                                                            void 0,
                                                        type: `url`,
                                                        maxlength: `255`,
                                                        autocomplete: `off`,
                                                        placeholder: De,
                                                    },
                                                    null,
                                                    8,
                                                    [`default-value`],
                                                ),
                                                p(
                                                    j,
                                                    { message: t.website_url },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            f(`div`, be, [
                                                p(
                                                    d(T),
                                                    { for: `primary_color` },
                                                    {
                                                        default: n(() => [
                                                            ...(r[7] ||= [
                                                                _(
                                                                    `Primary color`,
                                                                    -1,
                                                                ),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                f(`div`, xe, [
                                                    p(
                                                        d(D),
                                                        {
                                                            id: `primary_color`,
                                                            modelValue: c.value,
                                                            'onUpdate:modelValue':
                                                                (r[1] ||= (e) =>
                                                                    (c.value =
                                                                        e)),
                                                            name: `primary_color`,
                                                            required: ``,
                                                            maxlength: `7`,
                                                            autocomplete: `off`,
                                                            placeholder: $,
                                                        },
                                                        null,
                                                        8,
                                                        [`modelValue`],
                                                    ),
                                                    f(
                                                        `span`,
                                                        {
                                                            class: `size-9 shrink-0 rounded-md border border-border`,
                                                            style: s({
                                                                backgroundColor:
                                                                    c.value,
                                                            }),
                                                            'aria-hidden': `true`,
                                                        },
                                                        null,
                                                        4,
                                                    ),
                                                ]),
                                                p(
                                                    j,
                                                    {
                                                        message:
                                                            t.primary_color,
                                                    },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            f(`div`, Se, [
                                                p(
                                                    d(T),
                                                    { for: `secondary_color` },
                                                    {
                                                        default: n(() => [
                                                            ...(r[8] ||= [
                                                                _(
                                                                    `Secondary color (optional)`,
                                                                    -1,
                                                                ),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                f(`div`, Ce, [
                                                    p(
                                                        d(D),
                                                        {
                                                            id: `secondary_color`,
                                                            modelValue: u.value,
                                                            'onUpdate:modelValue':
                                                                (r[2] ||= (e) =>
                                                                    (u.value =
                                                                        e)),
                                                            name: `secondary_color`,
                                                            maxlength: `7`,
                                                            autocomplete: `off`,
                                                            placeholder: $,
                                                        },
                                                        null,
                                                        8,
                                                        [`modelValue`],
                                                    ),
                                                    f(
                                                        `span`,
                                                        {
                                                            class: `size-9 shrink-0 rounded-md border border-border`,
                                                            style: s({
                                                                backgroundColor:
                                                                    u.value,
                                                            }),
                                                            'aria-hidden': `true`,
                                                        },
                                                        null,
                                                        4,
                                                    ),
                                                ]),
                                                p(
                                                    j,
                                                    {
                                                        message:
                                                            t.secondary_color,
                                                    },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            f(`div`, we, [
                                                p(
                                                    d(T),
                                                    { for: `logo` },
                                                    {
                                                        default: n(() => [
                                                            _(
                                                                C(
                                                                    e.brand
                                                                        ?.logoHref
                                                                        ? `Replace logo (optional)`
                                                                        : `Logo (optional)`,
                                                                ),
                                                                1,
                                                            ),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                e.brand?.logoHref
                                                    ? (S(),
                                                      b(
                                                          `img`,
                                                          {
                                                              key: 0,
                                                              src: e.brand
                                                                  .logoHref,
                                                              alt: `Current logo`,
                                                              class: `size-16 rounded border border-border bg-white object-contain`,
                                                          },
                                                          null,
                                                          8,
                                                          Te,
                                                      ))
                                                    : h(``, !0),
                                                p(d(D), {
                                                    id: `logo`,
                                                    name: `logo`,
                                                    type: `file`,
                                                    onChange: w,
                                                    accept: `.jpg,.jpeg,.png,.webp,.svg,image/jpeg,image/png,image/webp,image/svg+xml`,
                                                }),
                                                (r[9] ||= f(
                                                    `p`,
                                                    {
                                                        class: `text-xs text-muted-foreground`,
                                                    },
                                                    ` JPG, PNG, WEBP or SVG, up to 2 MB. `,
                                                    -1,
                                                )),
                                                p(
                                                    j,
                                                    { message: t.logo },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            f(`div`, Ee, [
                                                p(
                                                    d(v),
                                                    {
                                                        type: `submit`,
                                                        disabled: i,
                                                    },
                                                    {
                                                        default: n(() => [
                                                            i
                                                                ? (S(),
                                                                  o(d(M), {
                                                                      key: 0,
                                                                  }))
                                                                : h(``, !0),
                                                            _(
                                                                ` ` +
                                                                    C(
                                                                        e.submitLabel,
                                                                    ),
                                                                1,
                                                            ),
                                                        ]),
                                                        _: 2,
                                                    },
                                                    1032,
                                                    [`disabled`],
                                                ),
                                                p(
                                                    d(v),
                                                    {
                                                        type: `button`,
                                                        variant: `outline`,
                                                        onClick: (r[3] ||= (
                                                            e,
                                                        ) => (y.value = !0)),
                                                    },
                                                    {
                                                        default: n(() => [
                                                            ...(r[10] ||= [
                                                                _(
                                                                    ` Preview `,
                                                                    -1,
                                                                ),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                p(
                                                    d(v),
                                                    {
                                                        variant: `outline`,
                                                        'as-child': ``,
                                                    },
                                                    {
                                                        default: n(() => [
                                                            p(
                                                                d(g),
                                                                {
                                                                    href: d(
                                                                        k,
                                                                    )(),
                                                                },
                                                                {
                                                                    default: n(
                                                                        () => [
                                                                            ...(r[11] ||=
                                                                                [
                                                                                    _(
                                                                                        `Cancel`,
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
                                        ],
                                    ),
                                    _: 1,
                                },
                                16,
                            ),
                            p(
                                ve,
                                {
                                    open: y.value,
                                    'onUpdate:open': (r[4] ||= (e) =>
                                        (y.value = e)),
                                    name: m.value,
                                    'primary-color': c.value,
                                    'secondary-color': u.value,
                                    'logo-url':
                                        x.value ?? e.brand?.logoHref ?? null,
                                },
                                null,
                                8,
                                [
                                    `open`,
                                    `name`,
                                    `primary-color`,
                                    `secondary-color`,
                                    `logo-url`,
                                ],
                            ),
                        ],
                        64,
                    )
                )
            );
        },
    });
export { q as n, Oe as t };
