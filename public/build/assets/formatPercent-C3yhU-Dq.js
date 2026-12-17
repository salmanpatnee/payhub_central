import { a as e, n as t, t as n } from './Presence-bpsgShXE.js';
import {
    $t as r,
    Et as i,
    Gt as a,
    Pn as o,
    V as s,
    Vt as c,
    Wt as l,
    Yt as u,
    ar as d,
    at as f,
    cn as p,
    dn as m,
    fr as h,
    gt as g,
    hr as _,
    it as v,
    mt as y,
    pt as b,
    rt as x,
    s as ee,
    st as S,
    tn as C,
    vr as w,
    xr as T,
    yr as E,
} from './wayfinder-CkT5m4Ms.js';
import {
    a as D,
    i as O,
    n as te,
    r as ne,
    t as re,
} from './Teleport-BcDoOCht.js';
import { p as ie, s as ae, t as k } from './useForwardExpose-BRQ1xbkl.js';
import { n as A, t as j } from './useForwardPropsEmits-DkjsKK2s.js';
import { s as M } from './shared-DvgdDRCz.js';
import { A as N, R as P, j as F, k as I } from './app-Cp9euKK5.js';
import { i as L, r as R } from './formatRelative-D5ZqLc5-.js';
var [z, B] = e(`PopoverRoot`),
    V = g({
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
                { modal: i } = h(n),
                a = ae(n, `open`, r, {
                    defaultValue: n.defaultOpen,
                    passive: n.open === void 0,
                });
            return (
                B({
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
                    triggerElement: d(),
                    hasCustomAnchor: d(!1),
                }),
                (e, t) => (
                    C(),
                    f(_(F), null, {
                        default: o(() => [
                            p(e.$slots, `default`, {
                                open: _(a),
                                close: () => (a.value = !1),
                            }),
                        ]),
                        _: 3,
                    })
                )
            );
        },
    }),
    H = g({
        __name: `PopoverAnchor`,
        props: {
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            k();
            let n = z();
            return (
                l(() => {
                    n.hasCustomAnchor.value = !0;
                }),
                r(() => {
                    n.hasCustomAnchor.value = !1;
                }),
                (e, n) => (
                    C(),
                    f(
                        _(N),
                        E(i(t)),
                        { default: o(() => [p(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    U = g({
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
                i = A(ie(n, `trapFocus`, `disableOutsidePointerEvents`)),
                { forwardRef: a } = k(),
                s = z();
            return (
                P(),
                (t, n) => (
                    C(),
                    f(
                        _(te),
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
                            default: o(() => [
                                y(
                                    _(ne),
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
                                            _(s).onOpenChange(!1)),
                                    },
                                    {
                                        default: o(() => [
                                            y(
                                                _(I),
                                                c(_(i), {
                                                    id: _(s).contentId,
                                                    ref: _(a),
                                                    'data-state': _(s).open
                                                        .value
                                                        ? `open`
                                                        : `closed`,
                                                    'aria-labelledby':
                                                        _(s).triggerId,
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
                                                    default: o(() => [
                                                        p(t.$slots, `default`),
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
    W = g({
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
                i = z(),
                a = d(!1);
            D(!0);
            let l = j(n, r),
                { forwardRef: u, currentElement: m } = k();
            return (
                O(m),
                (e, t) => (
                    C(),
                    f(
                        U,
                        c(_(l), {
                            ref: _(u),
                            'trap-focus': _(i).open.value,
                            'disable-outside-pointer-events': ``,
                            onCloseAutoFocus: (t[0] ||= s(
                                (e) => {
                                    (r(`closeAutoFocus`, e),
                                        a.value ||
                                            _(i).triggerElement.value?.focus());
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
                            onFocusOutside: (t[2] ||= s(() => {}, [`prevent`])),
                        }),
                        { default: o(() => [p(e.$slots, `default`)]), _: 3 },
                        16,
                        [`trap-focus`],
                    )
                )
            );
        },
    }),
    G = g({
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
                i = z(),
                a = d(!1),
                s = d(!1),
                l = j(n, r);
            return (e, t) => (
                C(),
                f(
                    U,
                    c(_(l), {
                        'trap-focus': !1,
                        'disable-outside-pointer-events': !1,
                        onCloseAutoFocus: (t[0] ||= (e) => {
                            (r(`closeAutoFocus`, e),
                                e.defaultPrevented ||
                                    (a.value ||
                                        _(i).triggerElement.value?.focus(),
                                    e.preventDefault()),
                                (a.value = !1),
                                (s.value = !1));
                        }),
                        onInteractOutside: (t[1] ||= async (e) => {
                            (r(`interactOutside`, e),
                                e.defaultPrevented ||
                                    ((a.value = !0),
                                    e.detail.originalEvent.type ===
                                        `pointerdown` && (s.value = !0)));
                            let t = e.target;
                            (_(i).triggerElement.value?.contains(t) &&
                                e.preventDefault(),
                                e.detail.originalEvent.type === `focusin` &&
                                    s.value &&
                                    e.preventDefault());
                        }),
                    }),
                    { default: o(() => [p(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    oe = g({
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
                s = z(),
                l = j(i, a),
                { forwardRef: u } = k();
            return (
                (s.contentId ||= t(void 0, `reka-popover-content`)),
                (t, r) => (
                    C(),
                    f(
                        _(n),
                        { present: e.forceMount || _(s).open.value },
                        {
                            default: o(() => [
                                _(s).modal.value
                                    ? (C(),
                                      f(
                                          W,
                                          c({ key: 0 }, _(l), { ref: _(u) }),
                                          {
                                              default: o(() => [
                                                  p(t.$slots, `default`),
                                              ]),
                                              _: 3,
                                          },
                                          16,
                                      ))
                                    : (C(),
                                      f(
                                          G,
                                          c({ key: 1 }, _(l), { ref: _(u) }),
                                          {
                                              default: o(() => [
                                                  p(t.$slots, `default`),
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
    K = g({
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
                C(),
                f(
                    _(re),
                    E(i(t)),
                    { default: o(() => [p(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    q = { class: `flex flex-wrap items-center gap-2 text-xs font-medium` },
    se = { class: `font-bold tabular-nums` },
    ce = { class: `font-bold tabular-nums` },
    J = `inline-flex items-center gap-1 rounded-full px-2 py-0.5`,
    Y = `cursor-pointer transition-shadow hover:ring-1 hover:ring-border focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none`,
    le = g({
        __name: `CustomerSplit`,
        props: { customers: {}, interactive: { type: Boolean } },
        emits: [`open`],
        setup(e) {
            return (t, n) => (
                C(),
                S(`p`, q, [
                    (C(),
                    f(
                        m(e.interactive ? `button` : `span`),
                        {
                            type: e.interactive ? `button` : void 0,
                            'aria-label': e.interactive
                                ? `Show new customers`
                                : void 0,
                            class: w([
                                J,
                                `bg-info-soft text-info`,
                                e.interactive && Y,
                            ]),
                            onClick: (n[0] ||= (n) =>
                                e.interactive && t.$emit(`open`, `new`)),
                        },
                        {
                            default: o(() => [
                                v(`span`, se, T(e.customers.new), 1),
                                (n[2] ||= b(` new `, -1)),
                            ]),
                            _: 1,
                        },
                        8,
                        [`type`, `aria-label`, `class`],
                    )),
                    (C(),
                    f(
                        m(e.interactive ? `button` : `span`),
                        {
                            type: e.interactive ? `button` : void 0,
                            'aria-label': e.interactive
                                ? `Show existing customers`
                                : void 0,
                            class: w([
                                J,
                                `bg-muted text-muted-foreground`,
                                e.interactive && Y,
                            ]),
                            onClick: (n[1] ||= (n) =>
                                e.interactive && t.$emit(`open`, `existing`)),
                        },
                        {
                            default: o(() => [
                                v(`span`, ce, T(e.customers.existing), 1),
                                (n[3] ||= b(` existing `, -1)),
                            ]),
                            _: 1,
                        },
                        8,
                        [`type`, `aria-label`, `class`],
                    )),
                    (n[4] ||= v(`span`, { class: `sr-only` }, `customers`, -1)),
                ])
            );
        },
    }),
    ue = g({
        __name: `Popover`,
        props: {
            defaultOpen: { type: Boolean },
            open: { type: Boolean },
            modal: { type: Boolean },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = j(e, t);
            return (e, t) => (
                C(),
                f(
                    _(V),
                    c({ 'data-slot': `popover` }, _(n)),
                    { default: o(() => [p(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    de = g({
        __name: `PopoverAnchor`,
        props: { reference: {}, asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                C(),
                f(
                    _(H),
                    c({ 'data-slot': `popover-anchor` }, t),
                    { default: o(() => [p(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    fe = g({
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
                i = M(n, `class`),
                a = j(i, r);
            return (e, t) => (
                C(),
                f(_(K), null, {
                    default: o(() => [
                        y(
                            _(oe),
                            c(
                                { 'data-slot': `popover-content` },
                                { ..._(a), ...e.$attrs },
                                {
                                    class: _(ee)(
                                        `bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 rounded-md border p-4 shadow-md outline-hidden`,
                                        n.class,
                                    ),
                                },
                            ),
                            {
                                default: o(() => [p(e.$slots, `default`)]),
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
    pe = 3e4,
    X = d(Date.now()),
    Z = 0,
    Q = null;
function $() {
    return (
        u(() => {
            ((X.value = Date.now()),
                (Z += 1),
                Q === null &&
                    (Q = setInterval(() => {
                        X.value = Date.now();
                    }, pe)));
        }),
        a(() => {
            (--Z, Z === 0 && Q !== null && (clearInterval(Q), (Q = null)));
        }),
        X
    );
}
var me = { key: 0, class: `text-muted-foreground` },
    he = [`datetime`],
    ge = { class: `sr-only` },
    _e = g({
        __name: `RelativeTime`,
        props: { at: {}, timezone: {} },
        setup(e) {
            let t = e,
                n = $(),
                r = d(!1),
                i = x(() => L(t.at, n.value)),
                a = x(() => (t.at ? R(t.at, t.timezone) : null));
            function c(e) {
                e.pointerType === `mouse` && (r.value = !0);
            }
            function l(e) {
                e.pointerType === `mouse` && (r.value = !1);
            }
            return (t, n) =>
                e.at
                    ? (C(),
                      f(
                          _(ue),
                          {
                              key: 1,
                              open: r.value,
                              'onUpdate:open': (n[5] ||= (e) => (r.value = e)),
                          },
                          {
                              default: o(() => [
                                  y(
                                      _(de),
                                      { 'as-child': `` },
                                      {
                                          default: o(() => [
                                              v(
                                                  `time`,
                                                  {
                                                      datetime: e.at,
                                                      tabindex: `0`,
                                                      class: `cursor-help rounded-sm underline decoration-dotted underline-offset-4`,
                                                      onPointerenter: c,
                                                      onPointerleave: l,
                                                      onFocus: (n[0] ||= (e) =>
                                                          (r.value = !0)),
                                                      onBlur: (n[1] ||= (e) =>
                                                          (r.value = !1)),
                                                      onClick: (n[2] ||= (e) =>
                                                          (r.value = !0)),
                                                  },
                                                  [
                                                      b(T(i.value) + ` `, 1),
                                                      v(
                                                          `span`,
                                                          ge,
                                                          `, exact time ` +
                                                              T(a.value),
                                                          1,
                                                      ),
                                                  ],
                                                  40,
                                                  he,
                                              ),
                                          ]),
                                          _: 1,
                                      },
                                  ),
                                  y(
                                      _(fe),
                                      {
                                          class: `w-auto px-3 py-2 text-xs tabular-nums`,
                                          onOpenAutoFocus: (n[3] ||=
                                              s(() => {}, [`prevent`])),
                                          onCloseAutoFocus: (n[4] ||=
                                              s(() => {}, [`prevent`])),
                                      },
                                      {
                                          default: o(() => [b(T(a.value), 1)]),
                                          _: 1,
                                      },
                                  ),
                              ]),
                              _: 1,
                          },
                          8,
                          [`open`],
                      ))
                    : (C(), S(`span`, me, T(i.value), 1));
        },
    });
function ve(e, t) {
    if (t <= 0) return `–`;
    let n = Math.floor((e * 1e3) / t + 0.5);
    return n >= 100
        ? `${Math.floor((e * 100) / t + 0.5)}%`
        : `${(n / 10).toFixed(1)}%`;
}
export { _e as n, le as r, ve as t };
