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
    fr as g,
    g as _,
    gt as v,
    hr as y,
    it as b,
    kn as ee,
    mt as x,
    ot as S,
    pt as C,
    r as w,
    rt as T,
    s as E,
    st as D,
    tn as O,
    vr as k,
    xr as A,
    yr as j,
} from './wayfinder-CkT5m4Ms.js';
import {
    a as te,
    i as ne,
    n as re,
    r as ie,
    t as ae,
} from './Teleport-BcDoOCht.js';
import { p as oe, s as se, t as M } from './useForwardExpose-BRQ1xbkl.js';
import { n as ce, t as N } from './useForwardPropsEmits-DkjsKK2s.js';
import { s as le } from './shared-DvgdDRCz.js';
import { t as P } from './Input-Dt5x7jbb.js';
import { A as F, R as I, j as L, k as R } from './app-CFodRobh.js';
import { i as z, r as B } from './formatRelative-D5ZqLc5-.js';
var [V, H] = e(`PopoverRoot`),
    U = v({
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
                { modal: i } = g(n),
                a = se(n, `open`, r, {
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
                    O(),
                    p(y(L), null, {
                        default: s(() => [
                            m(e.$slots, `default`, {
                                open: y(a),
                                close: () => (a.value = !1),
                            }),
                        ]),
                        _: 3,
                    })
                )
            );
        },
    }),
    W = v({
        __name: `PopoverAnchor`,
        props: {
            reference: { type: null, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e;
            M();
            let n = V();
            return (
                u(() => {
                    n.hasCustomAnchor.value = !0;
                }),
                r(() => {
                    n.hasCustomAnchor.value = !1;
                }),
                (e, n) => (
                    O(),
                    p(
                        y(F),
                        j(a(t)),
                        { default: s(() => [m(e.$slots, `default`)]), _: 3 },
                        16,
                    )
                )
            );
        },
    }),
    G = v({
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
                i = ce(oe(n, `trapFocus`, `disableOutsidePointerEvents`)),
                { forwardRef: a } = M(),
                o = V();
            return (
                I(),
                (t, n) => (
                    O(),
                    p(
                        y(re),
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
                                x(
                                    y(ie),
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
                                            y(o).onOpenChange(!1)),
                                    },
                                    {
                                        default: s(() => [
                                            x(
                                                y(R),
                                                l(y(i), {
                                                    id: y(o).contentId,
                                                    ref: y(a),
                                                    'data-state': y(o).open
                                                        .value
                                                        ? `open`
                                                        : `closed`,
                                                    'aria-labelledby':
                                                        y(o).triggerId,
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
    ue = v({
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
            te(!0);
            let o = N(n, r),
                { forwardRef: u, currentElement: d } = M();
            return (
                ne(d),
                (e, t) => (
                    O(),
                    p(
                        G,
                        l(y(o), {
                            ref: y(u),
                            'trap-focus': y(i).open.value,
                            'disable-outside-pointer-events': ``,
                            onCloseAutoFocus: (t[0] ||= c(
                                (e) => {
                                    (r(`closeAutoFocus`, e),
                                        a.value ||
                                            y(i).triggerElement.value?.focus());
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
    K = v({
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
                c = N(n, r);
            return (e, t) => (
                O(),
                p(
                    G,
                    l(y(c), {
                        'trap-focus': !1,
                        'disable-outside-pointer-events': !1,
                        onCloseAutoFocus: (t[0] ||= (e) => {
                            (r(`closeAutoFocus`, e),
                                e.defaultPrevented ||
                                    (a.value ||
                                        y(i).triggerElement.value?.focus(),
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
                            (y(i).triggerElement.value?.contains(t) &&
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
    de = v({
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
                c = N(i, a),
                { forwardRef: u } = M();
            return (
                (o.contentId ||= t(void 0, `reka-popover-content`)),
                (t, r) => (
                    O(),
                    p(
                        y(n),
                        { present: e.forceMount || y(o).open.value },
                        {
                            default: s(() => [
                                y(o).modal.value
                                    ? (O(),
                                      p(
                                          ue,
                                          l({ key: 0 }, y(c), { ref: y(u) }),
                                          {
                                              default: s(() => [
                                                  m(t.$slots, `default`),
                                              ]),
                                              _: 3,
                                          },
                                          16,
                                      ))
                                    : (O(),
                                      p(
                                          K,
                                          l({ key: 1 }, y(c), { ref: y(u) }),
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
    fe = v({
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
                O(),
                p(
                    y(ae),
                    j(a(t)),
                    { default: s(() => [m(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    pe = { class: `flex flex-wrap items-center gap-2 text-xs font-medium` },
    me = { class: `font-bold tabular-nums` },
    he = { class: `font-bold tabular-nums` },
    q = `inline-flex items-center gap-1 rounded-full px-2 py-0.5`,
    J = `cursor-pointer transition-shadow hover:ring-1 hover:ring-border focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none`,
    ge = v({
        __name: `CustomerSplit`,
        props: { customers: {}, interactive: { type: Boolean } },
        emits: [`open`],
        setup(e) {
            return (t, n) => (
                O(),
                D(`p`, pe, [
                    (O(),
                    p(
                        h(e.interactive ? `button` : `span`),
                        {
                            type: e.interactive ? `button` : void 0,
                            'aria-label': e.interactive
                                ? `Show new customers`
                                : void 0,
                            class: k([
                                q,
                                `bg-info-soft text-info`,
                                e.interactive && J,
                            ]),
                            onClick: (n[0] ||= (n) =>
                                e.interactive && t.$emit(`open`, `new`)),
                        },
                        {
                            default: s(() => [
                                b(`span`, me, A(e.customers.new), 1),
                                (n[2] ||= C(` new `, -1)),
                            ]),
                            _: 1,
                        },
                        8,
                        [`type`, `aria-label`, `class`],
                    )),
                    (O(),
                    p(
                        h(e.interactive ? `button` : `span`),
                        {
                            type: e.interactive ? `button` : void 0,
                            'aria-label': e.interactive
                                ? `Show existing customers`
                                : void 0,
                            class: k([
                                q,
                                `bg-muted text-muted-foreground`,
                                e.interactive && J,
                            ]),
                            onClick: (n[1] ||= (n) =>
                                e.interactive && t.$emit(`open`, `existing`)),
                        },
                        {
                            default: s(() => [
                                b(`span`, he, A(e.customers.existing), 1),
                                (n[3] ||= C(` existing `, -1)),
                            ]),
                            _: 1,
                        },
                        8,
                        [`type`, `aria-label`, `class`],
                    )),
                    (n[4] ||= b(`span`, { class: `sr-only` }, `customers`, -1)),
                ])
            );
        },
    }),
    _e = v({
        __name: `Popover`,
        props: {
            defaultOpen: { type: Boolean },
            open: { type: Boolean },
            modal: { type: Boolean },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = N(e, t);
            return (e, t) => (
                O(),
                p(
                    y(U),
                    l({ 'data-slot': `popover` }, y(n)),
                    { default: s(() => [m(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    ve = v({
        __name: `PopoverAnchor`,
        props: { reference: {}, asChild: { type: Boolean }, as: {} },
        setup(e) {
            let t = e;
            return (e, n) => (
                O(),
                p(
                    y(W),
                    l({ 'data-slot': `popover-anchor` }, t),
                    { default: s(() => [m(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    ye = v({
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
                i = le(n, `class`),
                a = N(i, r);
            return (e, t) => (
                O(),
                p(y(fe), null, {
                    default: s(() => [
                        x(
                            y(de),
                            l(
                                { 'data-slot': `popover-content` },
                                { ...y(a), ...e.$attrs },
                                {
                                    class: y(E)(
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
    be = 3e4,
    Y = f(Date.now()),
    X = 0,
    Z = null;
function xe() {
    return (
        d(() => {
            ((Y.value = Date.now()),
                (X += 1),
                Z === null &&
                    (Z = setInterval(() => {
                        Y.value = Date.now();
                    }, be)));
        }),
        o(() => {
            (--X, X === 0 && Z !== null && (clearInterval(Z), (Z = null)));
        }),
        Y
    );
}
var Se = { key: 0, class: `text-muted-foreground` },
    Ce = [`datetime`],
    we = { class: `sr-only` },
    Te = v({
        __name: `RelativeTime`,
        props: { at: {}, timezone: {} },
        setup(e) {
            let t = e,
                n = xe(),
                r = f(!1),
                i = T(() => z(t.at, n.value)),
                a = T(() => (t.at ? B(t.at, t.timezone) : null));
            function o(e) {
                e.pointerType === `mouse` && (r.value = !0);
            }
            function l(e) {
                e.pointerType === `mouse` && (r.value = !1);
            }
            return (t, n) =>
                e.at
                    ? (O(),
                      p(
                          y(_e),
                          {
                              key: 1,
                              open: r.value,
                              'onUpdate:open': (n[5] ||= (e) => (r.value = e)),
                          },
                          {
                              default: s(() => [
                                  x(
                                      y(ve),
                                      { 'as-child': `` },
                                      {
                                          default: s(() => [
                                              b(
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
                                                      C(A(i.value) + ` `, 1),
                                                      b(
                                                          `span`,
                                                          we,
                                                          `, exact time ` +
                                                              A(a.value),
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
                                  x(
                                      y(ye),
                                      {
                                          class: `w-auto px-3 py-2 text-xs tabular-nums`,
                                          onOpenAutoFocus: (n[3] ||=
                                              c(() => {}, [`prevent`])),
                                          onCloseAutoFocus: (n[4] ||=
                                              c(() => {}, [`prevent`])),
                                      },
                                      {
                                          default: s(() => [C(A(a.value), 1)]),
                                          _: 1,
                                      },
                                  ),
                              ]),
                              _: 1,
                          },
                          8,
                          [`open`],
                      ))
                    : (O(), D(`span`, Se, A(i.value), 1));
        },
    });
function Ee(e, t) {
    if (t <= 0) return `–`;
    let n = Math.floor((e * 1e3) / t + 0.5);
    return n >= 100
        ? `${Math.floor((e * 100) / t + 0.5)}%`
        : `${(n / 10).toFixed(1)}%`;
}
var De = [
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
        r = `${n.getUTCDate()} ${De[n.getUTCMonth()]}`;
    return t ? `${r} ${n.getUTCFullYear()}` : r;
}
function Oe(e, t) {
    let n = Q(e),
        r = Q(t);
    if (!n || !r || r.at < n.at) return null;
    if (r.at === n.at) return $(n.at, !1);
    let i = new Date(n.at).getUTCFullYear() !== new Date(r.at).getUTCFullYear();
    return `${$(n.at, i)} to ${$(r.at, i)}`;
}
function ke() {
    let e = new Date(),
        t = String(e.getMonth() + 1).padStart(2, `0`),
        n = String(e.getDate()).padStart(2, `0`);
    return `${e.getFullYear()}-${t}-${n}`;
}
var Ae = { class: `space-y-1 text-xs font-medium text-muted-foreground` },
    je = { class: `space-y-1 text-xs font-medium text-muted-foreground` },
    Me = { key: 1, class: `w-full text-sm text-danger`, role: `alert` },
    Ne = v({
        __name: `DateRangePicker`,
        props: { range: {} },
        setup(e) {
            let t = e,
                n = _(),
                r = ke(),
                a = f(null);
            function o() {
                if (l.value >= `2000-01-01`) {
                    let e = a.value?.$el;
                    e?.focus();
                    try {
                        e?.showPicker();
                    } catch {}
                }
            }
            let l = f(t.range?.from ?? ``),
                u = f(t.range?.to ?? ``);
            ee(
                () => t.range,
                (e) => {
                    ((l.value = e?.from ?? ``), (u.value = e?.to ?? ``));
                },
            );
            let d = T(() => {
                    let e = n.props.errors;
                    return e.to ?? e.from ?? null;
                }),
                m = T(() => n.url.split(`?`)[0]);
            function h() {
                i.get(
                    m.value,
                    { from: l.value, to: u.value },
                    { preserveScroll: !0 },
                );
            }
            function g() {
                i.get(m.value, {}, { preserveScroll: !0 });
            }
            return (t, n) => (
                O(),
                D(
                    `form`,
                    {
                        class: `flex flex-wrap items-end gap-3`,
                        'aria-label': `Date range`,
                        onSubmit: c(h, [`prevent`]),
                    },
                    [
                        b(`label`, Ae, [
                            (n[2] ||= C(` From `, -1)),
                            x(
                                y(P),
                                {
                                    modelValue: l.value,
                                    'onUpdate:modelValue': (n[0] ||= (e) =>
                                        (l.value = e)),
                                    type: `date`,
                                    required: ``,
                                    max: u.value || y(r),
                                    onChange: o,
                                    class: `w-40 bg-card`,
                                },
                                null,
                                8,
                                [`modelValue`, `max`],
                            ),
                        ]),
                        b(`label`, je, [
                            (n[3] ||= C(` To `, -1)),
                            x(
                                y(P),
                                {
                                    ref_key: `toInput`,
                                    ref: a,
                                    modelValue: u.value,
                                    'onUpdate:modelValue': (n[1] ||= (e) =>
                                        (u.value = e)),
                                    type: `date`,
                                    required: ``,
                                    min: l.value || void 0,
                                    max: y(r),
                                    class: `w-40 bg-card`,
                                },
                                null,
                                8,
                                [`modelValue`, `min`, `max`],
                            ),
                        ]),
                        x(
                            y(w),
                            { type: `submit`, disabled: !l.value || !u.value },
                            {
                                default: s(() => [
                                    ...(n[4] ||= [C(`Apply`, -1)]),
                                ]),
                                _: 1,
                            },
                            8,
                            [`disabled`],
                        ),
                        e.range
                            ? (O(),
                              p(
                                  y(w),
                                  {
                                      key: 0,
                                      type: `button`,
                                      variant: `outline`,
                                      onClick: g,
                                  },
                                  {
                                      default: s(() => [
                                          ...(n[5] ||= [C(` Clear `, -1)]),
                                      ]),
                                      _: 1,
                                  },
                              ))
                            : S(``, !0),
                        d.value ? (O(), D(`p`, Me, A(d.value), 1)) : S(``, !0),
                    ],
                    32,
                )
            );
        },
    });
export { ge as a, Te as i, Oe as n, Ee as r, Ne as t };
