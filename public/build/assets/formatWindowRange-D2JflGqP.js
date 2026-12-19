import { a as e, n as t, t as n } from './Presence-bpsgShXE.js';
import {
    $t as r,
    Cr as i,
    Et as a,
    Gt as o,
    Pn as s,
    V as c,
    Vt as l,
    Wt as u,
    Yt as d,
    ar as f,
    at as p,
    cn as m,
    dn as h,
    fr as ee,
    g,
    gt as _,
    hr as v,
    it as y,
    kn as te,
    mt as b,
    ot as x,
    pt as S,
    r as C,
    rt as w,
    s as T,
    st as E,
    tn as D,
    vr as O,
    xr as k,
    yr as A,
} from './wayfinder-CkT5m4Ms.js';
import {
    a as ne,
    i as re,
    n as ie,
    r as ae,
    t as oe,
} from './Teleport-BcDoOCht.js';
import { p as se, s as ce, t as j } from './useForwardExpose-BRQ1xbkl.js';
import { n as le, t as M } from './useForwardPropsEmits-DkjsKK2s.js';
import { s as N } from './shared-DvgdDRCz.js';
import { t as P } from './Input-DGF92r6q.js';
import { A as F, R as I, j as L, k as R } from './app-CCJH0x34.js';
import { i as z, r as B } from './formatRelative-D5ZqLc5-.js';
var [V, H] = e(`PopoverRoot`),
    U = _({
        __name: `PopoverRoot`,
        props: {
            defaultOpen: { type: Boolean, required: !1, default: !1 },
            open: { type: Boolean, required: !1, default: void 0 },
            modal: { type: Boolean, required: !1, default: !1 },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { modal: i } = ee(n),
                a = ce(n, `open`, r, {
                    defaultValue: n.defaultOpen,
                    passive: n.open === void 0,
                });
            return (
                H({
                    contentId: ``,
                    triggerId: ``,
                    modal: i,
                    open: a,
                    onOpenChange: (e) => {
                        a.value = e;
                    },
                    onOpenToggle: () => {
                        a.value = !a.value;
                    },
                    triggerElement: f(),
                    hasCustomAnchor: f(!1),
                }),
                (e, t) => (
                    D(),
                    p(v(L), null, {
                        default: s(() => [
                            m(e.$slots, `default`, {
                                open: v(a),
                                close: () => (a.value = !1),
                            }),
                        ]),
                        _: 3,
                    })
                )
            );
        },
    }),
    W = _({
        __name: `PopoverAnchor`,
        props: {
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            j();
            let n = V();
            return (
                u(() => {
                    n.hasCustomAnchor.value = !0;
                }),
                r(() => {
                    n.hasCustomAnchor.value = !1;
                }),
                (e, n) => (
                    D(),
                    p(
                        v(F),
                        A(a(t)),
                        { default: s(() => [m(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    G = _({
        __name: `PopoverContentImpl`,
        props: {
            trapFocus: { type: Boolean, required: !1 },
            memoDependencies: { type: Array, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            sideFlip: { type: Boolean, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            alignFlip: { type: Boolean, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            hideShiftedArrow: { type: Boolean, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
            disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
            prioritizePosition: { type: Boolean, required: !1 },
            reference: { type: null, required: !1 },
            dir: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            disableOutsidePointerEvents: { type: Boolean, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = le(se(n, `trapFocus`, `disableOutsidePointerEvents`)),
                { forwardRef: a } = j(),
                o = V();
            return (
                I(),
                (t, n) => (
                    D(),
                    p(
                        v(ie),
                        {
                            'as-child': ``,
                            loop: ``,
                            trapped: e.trapFocus,
                            onMountAutoFocus: (n[5] ||= (e) =>
                                r(`openAutoFocus`, e)),
                            onUnmountAutoFocus: (n[6] ||= (e) =>
                                r(`closeAutoFocus`, e)),
                        },
                        {
                            default: s(() => [
                                b(
                                    v(ae),
                                    {
                                        'as-child': ``,
                                        'disable-outside-pointer-events':
                                            e.disableOutsidePointerEvents,
                                        onPointerDownOutside: (n[0] ||= (e) =>
                                            r(`pointerDownOutside`, e)),
                                        onInteractOutside: (n[1] ||= (e) =>
                                            r(`interactOutside`, e)),
                                        onEscapeKeyDown: (n[2] ||= (e) =>
                                            r(`escapeKeyDown`, e)),
                                        onFocusOutside: (n[3] ||= (e) =>
                                            r(`focusOutside`, e)),
                                        onDismiss: (n[4] ||= (e) =>
                                            v(o).onOpenChange(!1)),
                                    },
                                    {
                                        default: s(() => [
                                            b(
                                                v(R),
                                                l(v(i), {
                                                    id: v(o).contentId,
                                                    ref: v(a),
                                                    'data-state': v(o).open
                                                        .value
                                                        ? `open`
                                                        : `closed`,
                                                    'aria-labelledby':
                                                        v(o).triggerId,
                                                    style: {
                                                        '--reka-popover-content-transform-origin': `var(--reka-popper-transform-origin)`,
                                                        '--reka-popover-content-available-width': `var(--reka-popper-available-width)`,
                                                        '--reka-popover-content-available-height': `var(--reka-popper-available-height)`,
                                                        '--reka-popover-trigger-width': `var(--reka-popper-anchor-width)`,
                                                        '--reka-popover-trigger-height': `var(--reka-popper-anchor-height)`,
                                                    },
                                                    role: `dialog`,
                                                }),
                                                {
                                                    default: s(() => [
                                                        m(t.$slots, `default`),
                                                    ]),
                                                    _: 3,
                                                },
                                                16,
                                                [
                                                    `id`,
                                                    `data-state`,
                                                    `aria-labelledby`,
                                                ],
                                            ),
                                        ]),
                                        _: 3,
                                    },
                                    8,
                                    [`disable-outside-pointer-events`],
                                ),
                            ]),
                            _: 3,
                        },
                        8,
                        [`trapped`],
                    )
                )
            );
        },
    }),
    ue = _({
        __name: `PopoverContentModal`,
        props: {
            memoDependencies: { type: Array, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            sideFlip: { type: Boolean, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            alignFlip: { type: Boolean, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            hideShiftedArrow: { type: Boolean, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
            disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
            prioritizePosition: { type: Boolean, required: !1 },
            reference: { type: null, required: !1 },
            dir: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            disableOutsidePointerEvents: { type: Boolean, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = V(),
                a = f(!1);
            ne(!0);
            let o = M(n, r),
                { forwardRef: u, currentElement: d } = j();
            return (
                re(d),
                (e, t) => (
                    D(),
                    p(
                        G,
                        l(v(o), {
                            ref: v(u),
                            'trap-focus': v(i).open.value,
                            'disable-outside-pointer-events': ``,
                            onCloseAutoFocus: (t[0] ||= c(
                                (e) => {
                                    (r(`closeAutoFocus`, e),
                                        a.value ||
                                            v(i).triggerElement.value?.focus());
                                },
                                [`prevent`],
                            )),
                            onPointerDownOutside: (t[1] ||= (e) => {
                                r(`pointerDownOutside`, e);
                                let t = e.detail.originalEvent,
                                    n = t.button === 0 && t.ctrlKey === !0,
                                    i = t.button === 2 || n;
                                a.value = i;
                            }),
                            onFocusOutside: (t[2] ||= c(() => {}, [`prevent`])),
                        }),
                        { default: s(() => [m(e.$slots, `default`)]), _: 3 },
                        16,
                        [`trap-focus`],
                    )
                )
            );
        },
    }),
    de = _({
        __name: `PopoverContentNonModal`,
        props: {
            memoDependencies: { type: Array, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            sideFlip: { type: Boolean, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            alignFlip: { type: Boolean, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            hideShiftedArrow: { type: Boolean, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
            disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
            prioritizePosition: { type: Boolean, required: !1 },
            reference: { type: null, required: !1 },
            dir: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            disableOutsidePointerEvents: { type: Boolean, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = V(),
                a = f(!1),
                o = f(!1),
                c = M(n, r);
            return (e, t) => (
                D(),
                p(
                    G,
                    l(v(c), {
                        'trap-focus': !1,
                        'disable-outside-pointer-events': !1,
                        onCloseAutoFocus: (t[0] ||= (e) => {
                            (r(`closeAutoFocus`, e),
                                e.defaultPrevented ||
                                    (a.value ||
                                        v(i).triggerElement.value?.focus(),
                                    e.preventDefault()),
                                (a.value = !1),
                                (o.value = !1));
                        }),
                        onInteractOutside: (t[1] ||= async (e) => {
                            (r(`interactOutside`, e),
                                e.defaultPrevented ||
                                    ((a.value = !0),
                                    e.detail.originalEvent.type ===
                                        `pointerdown` && (o.value = !0)));
                            let t = e.target;
                            (v(i).triggerElement.value?.contains(t) &&
                                e.preventDefault(),
                                e.detail.originalEvent.type === `focusin` &&
                                    o.value &&
                                    e.preventDefault());
                        }),
                    }),
                    { default: s(() => [m(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    fe = _({
        __name: `PopoverContent`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            memoDependencies: { type: Array, required: !1 },
            side: { type: null, required: !1 },
            sideOffset: { type: Number, required: !1 },
            sideFlip: { type: Boolean, required: !1 },
            align: { type: null, required: !1 },
            alignOffset: { type: Number, required: !1 },
            alignFlip: { type: Boolean, required: !1 },
            avoidCollisions: { type: Boolean, required: !1 },
            collisionBoundary: { type: null, required: !1 },
            collisionPadding: { type: [Number, Object], required: !1 },
            arrowPadding: { type: Number, required: !1 },
            hideShiftedArrow: { type: Boolean, required: !1 },
            sticky: { type: String, required: !1 },
            hideWhenDetached: { type: Boolean, required: !1 },
            positionStrategy: { type: String, required: !1 },
            updatePositionStrategy: { type: String, required: !1 },
            disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
            prioritizePosition: { type: Boolean, required: !1 },
            reference: { type: null, required: !1 },
            dir: { type: String, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            disableOutsidePointerEvents: { type: Boolean, required: !1 },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: r }) {
            let i = e,
                a = r,
                o = V(),
                c = M(i, a),
                { forwardRef: u } = j();
            return (
                (o.contentId ||= t(void 0, `reka-popover-content`)),
                (t, r) => (
                    D(),
                    p(
                        v(n),
                        { present: e.forceMount || v(o).open.value },
                        {
                            default: s(() => [
                                v(o).modal.value
                                    ? (D(),
                                      p(
                                          ue,
                                          l({ key: 0 }, v(c), { ref: v(u) }),
                                          {
                                              default: s(() => [
                                                  m(t.$slots, `default`),
                                              ]),
                                              _: 3,
                                          },
                                          16,
                                      ))
                                    : (D(),
                                      p(
                                          de,
                                          l({ key: 1 }, v(c), { ref: v(u) }),
                                          {
                                              default: s(() => [
                                                  m(t.$slots, `default`),
                                              ]),
                                              _: 3,
                                          },
                                          16,
                                      )),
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
    pe = _({
        __name: `PopoverPortal`,
        props: {
            to: { type: null, required: !1 },
            disabled: { type: Boolean, required: !1 },
            defer: { type: Boolean, required: !1 },
            forceMount: { type: Boolean, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                D(),
                p(
                    v(oe),
                    A(a(t)),
                    { default: s(() => [m(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    me = { class: `flex flex-wrap items-center gap-2 text-xs font-medium` },
    he = { class: `font-bold tabular-nums` },
    ge = { class: `font-bold tabular-nums` },
    K = `inline-flex items-center gap-1 rounded-full px-2 py-0.5`,
    q = `cursor-pointer transition-shadow hover:ring-1 hover:ring-border focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none`,
    _e = _({
        __name: `CustomerSplit`,
        props: { customers: {}, interactive: { type: Boolean } },
        emits: [`open`],
        setup(e) {
            return (t, n) => (
                D(),
                E(`p`, me, [
                    (D(),
                    p(
                        h(e.interactive ? `button` : `span`),
                        {
                            type: e.interactive ? `button` : void 0,
                            'aria-label': e.interactive
                                ? `Show new customers`
                                : void 0,
                            class: O([
                                K,
                                `bg-info-soft text-info`,
                                e.interactive && q,
                            ]),
                            onClick: (n[0] ||= (n) =>
                                e.interactive && t.$emit(`open`, `new`)),
                        },
                        {
                            default: s(() => [
                                y(`span`, he, k(e.customers.new), 1),
                                (n[2] ||= S(` new `, -1)),
                            ]),
                            _: 1,
                        },
                        8,
                        [`type`, `aria-label`, `class`],
                    )),
                    (D(),
                    p(
                        h(e.interactive ? `button` : `span`),
                        {
                            type: e.interactive ? `button` : void 0,
                            'aria-label': e.interactive
                                ? `Show existing customers`
                                : void 0,
                            class: O([
                                K,
                                `bg-muted text-muted-foreground`,
                                e.interactive && q,
                            ]),
                            onClick: (n[1] ||= (n) =>
                                e.interactive && t.$emit(`open`, `existing`)),
                        },
                        {
                            default: s(() => [
                                y(`span`, ge, k(e.customers.existing), 1),
                                (n[3] ||= S(` existing `, -1)),
                            ]),
                            _: 1,
                        },
                        8,
                        [`type`, `aria-label`, `class`],
                    )),
                    (n[4] ||= y(`span`, { class: `sr-only` }, `customers`, -1)),
                ])
            );
        },
    }),
    ve = _({
        __name: `Popover`,
        props: {
            defaultOpen: { type: Boolean },
            open: { type: Boolean },
            modal: { type: Boolean },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = M(e, t);
            return (e, t) => (
                D(),
                p(
                    v(U),
                    l({ 'data-slot': `popover` }, v(n)),
                    { default: s(() => [m(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    ye = _({
        __name: `PopoverAnchor`,
        props: { reference: {}, asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                D(),
                p(
                    v(W),
                    l({ 'data-slot': `popover-anchor` }, t),
                    { default: s(() => [m(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    be = _({
        inheritAttrs: !1,
        __name: `PopoverContent`,
        props: {
            forceMount: { type: Boolean },
            memoDependencies: {},
            side: {},
            sideOffset: { default: 4 },
            sideFlip: { type: Boolean },
            align: { default: `center` },
            alignOffset: {},
            alignFlip: { type: Boolean },
            avoidCollisions: { type: Boolean },
            collisionBoundary: {},
            collisionPadding: {},
            arrowPadding: {},
            hideShiftedArrow: { type: Boolean },
            sticky: {},
            hideWhenDetached: { type: Boolean },
            positionStrategy: {},
            updatePositionStrategy: {},
            disableUpdateOnLayoutShift: { type: Boolean },
            prioritizePosition: { type: Boolean },
            reference: {},
            dir: {},
            asChild: { type: Boolean },
            as: {},
            disableOutsidePointerEvents: { type: Boolean },
            class: { type: [Boolean, null, String, Object, Array] },
        },
        emits: [
            `escapeKeyDown`,
            `pointerDownOutside`,
            `focusOutside`,
            `interactOutside`,
            `openAutoFocus`,
            `closeAutoFocus`,
        ],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = N(n, `class`),
                a = M(i, r);
            return (e, t) => (
                D(),
                p(v(pe), null, {
                    default: s(() => [
                        b(
                            v(fe),
                            l(
                                { 'data-slot': `popover-content` },
                                { ...v(a), ...e.$attrs },
                                {
                                    class: v(T)(
                                        `bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 rounded-md border p-4 shadow-md outline-hidden`,
                                        n.class,
                                    ),
                                },
                            ),
                            {
                                default: s(() => [m(e.$slots, `default`)]),
                                _: 3,
                            },
                            16,
                            [`class`],
                        ),
                    ]),
                    _: 3,
                })
            );
        },
    }),
    xe = 3e4,
    J = f(Date.now()),
    Y = 0,
    X = null;
function Se() {
    return (
        d(() => {
            ((J.value = Date.now()),
                (Y += 1),
                X === null &&
                    (X = setInterval(() => {
                        J.value = Date.now();
                    }, xe)));
        }),
        o(() => {
            (--Y, Y === 0 && X !== null && (clearInterval(X), (X = null)));
        }),
        J
    );
}
var Z = { key: 0, class: `text-muted-foreground` },
    Ce = [`datetime`],
    we = { class: `sr-only` },
    Te = _({
        __name: `RelativeTime`,
        props: { at: {}, timezone: {} },
        setup(e) {
            let t = e,
                n = Se(),
                r = f(!1),
                i = w(() => z(t.at, n.value)),
                a = w(() => (t.at ? B(t.at, t.timezone) : null));
            function o(e) {
                e.pointerType === `mouse` && (r.value = !0);
            }
            function l(e) {
                e.pointerType === `mouse` && (r.value = !1);
            }
            return (t, n) =>
                e.at
                    ? (D(),
                      p(
                          v(ve),
                          {
                              key: 1,
                              open: r.value,
                              'onUpdate:open': (n[5] ||= (e) => (r.value = e)),
                          },
                          {
                              default: s(() => [
                                  b(
                                      v(ye),
                                      { 'as-child': `` },
                                      {
                                          default: s(() => [
                                              y(
                                                  `time`,
                                                  {
                                                      datetime: e.at,
                                                      tabindex: `0`,
                                                      class: `cursor-help rounded-sm underline decoration-dotted underline-offset-4`,
                                                      onPointerenter: o,
                                                      onPointerleave: l,
                                                      onFocus: (n[0] ||= (e) =>
                                                          (r.value = !0)),
                                                      onBlur: (n[1] ||= (e) =>
                                                          (r.value = !1)),
                                                      onClick: (n[2] ||= (e) =>
                                                          (r.value = !0)),
                                                  },
                                                  [
                                                      S(k(i.value) + ` `, 1),
                                                      y(
                                                          `span`,
                                                          we,
                                                          `, exact time ` +
                                                              k(a.value),
                                                          1,
                                                      ),
                                                  ],
                                                  40,
                                                  Ce,
                                              ),
                                          ]),
                                          _: 1,
                                      },
                                  ),
                                  b(
                                      v(be),
                                      {
                                          class: `w-auto px-3 py-2 text-xs tabular-nums`,
                                          onOpenAutoFocus: (n[3] ||=
                                              c(() => {}, [`prevent`])),
                                          onCloseAutoFocus: (n[4] ||=
                                              c(() => {}, [`prevent`])),
                                      },
                                      {
                                          default: s(() => [S(k(a.value), 1)]),
                                          _: 1,
                                      },
                                  ),
                              ]),
                              _: 1,
                          },
                          8,
                          [`open`],
                      ))
                    : (D(), E(`span`, Z, k(i.value), 1));
        },
    });
function Ee(e, t) {
    if (t <= 0) return `–`;
    let n = Math.floor((e * 1e3) / t + 0.5);
    return n >= 100
        ? `${Math.floor((e * 100) / t + 0.5)}%`
        : `${(n / 10).toFixed(1)}%`;
}
var De = { class: `space-y-1 text-xs font-medium text-muted-foreground` },
    Oe = { class: `space-y-1 text-xs font-medium text-muted-foreground` },
    ke = { key: 1, class: `w-full text-sm text-danger`, role: `alert` },
    Ae = _({
        __name: `DateRangePicker`,
        props: { range: {} },
        setup(e) {
            let t = e,
                n = g(),
                r = f(t.range?.from ?? ``),
                a = f(t.range?.to ?? ``);
            te(
                () => t.range,
                (e) => {
                    ((r.value = e?.from ?? ``), (a.value = e?.to ?? ``));
                },
            );
            let o = w(() => {
                    let e = n.props.errors;
                    return e.to ?? e.from ?? null;
                }),
                l = w(() => n.url.split(`?`)[0]);
            function u() {
                i.get(
                    l.value,
                    { from: r.value, to: a.value },
                    { preserveScroll: !0 },
                );
            }
            function d() {
                i.get(l.value, {}, { preserveScroll: !0 });
            }
            return (t, n) => (
                D(),
                E(
                    `form`,
                    {
                        class: `flex flex-wrap items-end gap-3`,
                        'aria-label': `Date range`,
                        onSubmit: c(u, [`prevent`]),
                    },
                    [
                        y(`label`, De, [
                            (n[2] ||= S(` From `, -1)),
                            b(
                                v(P),
                                {
                                    modelValue: r.value,
                                    'onUpdate:modelValue': (n[0] ||= (e) =>
                                        (r.value = e)),
                                    type: `date`,
                                    required: ``,
                                    class: `w-40 bg-card`,
                                },
                                null,
                                8,
                                [`modelValue`],
                            ),
                        ]),
                        y(`label`, Oe, [
                            (n[3] ||= S(` To `, -1)),
                            b(
                                v(P),
                                {
                                    modelValue: a.value,
                                    'onUpdate:modelValue': (n[1] ||= (e) =>
                                        (a.value = e)),
                                    type: `date`,
                                    required: ``,
                                    class: `w-40 bg-card`,
                                },
                                null,
                                8,
                                [`modelValue`],
                            ),
                        ]),
                        b(
                            v(C),
                            { type: `submit`, disabled: !r.value || !a.value },
                            {
                                default: s(() => [
                                    ...(n[4] ||= [S(`Apply`, -1)]),
                                ]),
                                _: 1,
                            },
                            8,
                            [`disabled`],
                        ),
                        e.range
                            ? (D(),
                              p(
                                  v(C),
                                  {
                                      key: 0,
                                      type: `button`,
                                      variant: `outline`,
                                      onClick: d,
                                  },
                                  {
                                      default: s(() => [
                                          ...(n[5] ||= [S(` Clear `, -1)]),
                                      ]),
                                      _: 1,
                                  },
                              ))
                            : x(``, !0),
                        o.value ? (D(), E(`p`, ke, k(o.value), 1)) : x(``, !0),
                    ],
                    32,
                )
            );
        },
    }),
    je = [
        `Jan`,
        `Feb`,
        `Mar`,
        `Apr`,
        `May`,
        `Jun`,
        `Jul`,
        `Aug`,
        `Sep`,
        `Oct`,
        `Nov`,
        `Dec`,
    ];
function Q(e) {
    let t = e?.match(
        /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}):(\d{2}))?/,
    );
    if (!t) return null;
    let [n, r, i] = [t[1], t[2], t[3]].map(Number),
        a = Date.UTC(n, r - 1, i),
        o = new Date(a);
    return o.getUTCFullYear() !== n ||
        o.getUTCMonth() !== r - 1 ||
        o.getUTCDate() !== i
        ? null
        : {
              at: a,
              midnight:
                  t[4] === void 0 ||
                  (t[4] === `00` && t[5] === `00` && t[6] === `00`),
          };
}
function $(e, t) {
    let n = new Date(e),
        r = `${n.getUTCDate()} ${je[n.getUTCMonth()]}`;
    return t ? `${r} ${n.getUTCFullYear()}` : r;
}
function Me(e, t) {
    let n = Q(e),
        r = Q(t);
    if (!n || !r || r.at < n.at) return null;
    if (r.at === n.at) return $(n.at, !1);
    let i = new Date(n.at).getUTCFullYear() !== new Date(r.at).getUTCFullYear();
    return `${$(n.at, i)} to ${$(r.at, i)}`;
}
export { _e as a, Te as i, Ae as n, Ee as r, Me as t };
