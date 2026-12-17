import { a as e, i as t, n, t as r } from './Presence-bpsgShXE.js';
import {
    Et as i,
    In as a,
    Pn as o,
    V as s,
    Vt as c,
    Yt as l,
    ar as u,
    at as d,
    cn as f,
    fr as p,
    gt as m,
    hr as h,
    i as g,
    kn as _,
    mt as v,
    ot as y,
    rt as b,
    tn as x,
    yr as S,
    z as C,
} from './wayfinder-CkT5m4Ms.js';
import { a as w, i as T, n as E, r as D, t as O } from './Teleport-BcDoOCht.js';
import { s as k, t as A } from './useForwardExpose-BRQ1xbkl.js';
import { r as j } from './useForwardPropsEmits-DkjsKK2s.js';
import { t as M } from './createLucideIcon-CkBIJ9Jv.js';
var [N, P] = e(`DialogRoot`),
    F = m({
        inheritAttrs: !1,
        __name: `DialogRoot`,
        props: {
            open: { type: Boolean, required: !1, default: void 0 },
            defaultOpen: { type: Boolean, required: !1, default: !1 },
            modal: { type: Boolean, required: !1, default: !0 },
            unmountOnHide: { type: Boolean, required: !1, default: !0 },
        },
        emits: [`update:open`],
        setup(e, { emit: t }) {
            let n = e,
                r = k(n, `open`, t, {
                    defaultValue: n.defaultOpen,
                    passive: n.open === void 0,
                }),
                i = u(),
                a = u(),
                { modal: o, unmountOnHide: s } = p(n);
            return (
                P({
                    open: r,
                    modal: o,
                    unmountOnHide: s,
                    openModal: () => {
                        r.value = !0;
                    },
                    onOpenChange: (e) => {
                        r.value = e;
                    },
                    onOpenToggle: () => {
                        r.value = !r.value;
                    },
                    contentId: ``,
                    titleId: ``,
                    descriptionId: ``,
                    triggerElement: i,
                    contentElement: a,
                }),
                (e, t) =>
                    f(e.$slots, `default`, {
                        open: h(r),
                        close: () => (r.value = !1),
                    })
            );
        },
    }),
    I = m({
        __name: `DialogClose`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
        },
        setup(e) {
            let t = e;
            A();
            let n = N();
            return (r, i) => (
                x(),
                d(
                    h(g),
                    c(t, {
                        type: e.as === `button` ? `button` : void 0,
                        onClick: (i[0] ||= (e) => h(n).onOpenChange(!1)),
                    }),
                    { default: o(() => [f(r.$slots, `default`)]), _: 3 },
                    16,
                    [`type`],
                )
            );
        },
    }),
    L = `menu.itemSelect`,
    R = [`Enter`, ` `],
    z = [`ArrowDown`, `PageUp`, `Home`],
    B = [`ArrowUp`, `PageDown`, `End`],
    V = [...z, ...B];
([...R], [...R]);
function H(e) {
    return e ? `open` : `closed`;
}
function U(e) {
    let { onEntryFocus: t, onEntryFocusOnce: n, ...r } = e;
    return r;
}
function W(e) {
    let n = t();
    for (let r of e) if (r === n || (r.focus(), t() !== n)) return;
}
function G(e, t) {
    let { x: n, y: r } = e,
        i = !1;
    for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
        let o = t[e].x,
            s = t[e].y,
            c = t[a].x,
            l = t[a].y;
        s > r != l > r && n < ((c - o) * (r - s)) / (l - s) + o && (i = !i);
    }
    return i;
}
function K(e, t) {
    return t ? G({ x: e.clientX, y: e.clientY }, t) : !1;
}
function q(e) {
    return e.pointerType === `mouse`;
}
var J = m({
        __name: `DialogContentImpl`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            trapFocus: { type: Boolean, required: !1 },
            disableOutsidePointerEvents: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !1 },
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
                s = N(),
                { forwardRef: u, currentElement: p } = A();
            return (
                (s.titleId ||= n(void 0, `reka-dialog-title`)),
                (s.descriptionId ||= n(void 0, `reka-dialog-description`)),
                l(() => {
                    ((s.contentElement = p),
                        t() !== document.body &&
                            (s.triggerElement.value = t()));
                }),
                (t, n) => (
                    x(),
                    d(
                        h(E),
                        {
                            'as-child': ``,
                            loop: ``,
                            trapped: i.trapFocus,
                            present: i.present,
                            onMountAutoFocus: (n[5] ||= (e) =>
                                a(`openAutoFocus`, e)),
                            onUnmountAutoFocus: (n[6] ||= (e) =>
                                a(`closeAutoFocus`, e)),
                        },
                        {
                            default: o(() => [
                                v(
                                    h(D),
                                    c(
                                        {
                                            id: h(s).contentId,
                                            ref: h(u),
                                            as: e.as,
                                            'as-child': e.asChild,
                                            present: i.present,
                                            'disable-outside-pointer-events':
                                                e.disableOutsidePointerEvents,
                                            role: `dialog`,
                                            'aria-describedby':
                                                h(s).descriptionId,
                                            'aria-labelledby': h(s).titleId,
                                            'data-state': h(H)(h(s).open.value),
                                        },
                                        t.$attrs,
                                        {
                                            onDismiss: (n[0] ||= (e) =>
                                                h(s).onOpenChange(!1)),
                                            onEscapeKeyDown: (n[1] ||= (e) =>
                                                a(`escapeKeyDown`, e)),
                                            onFocusOutside: (n[2] ||= (e) =>
                                                a(`focusOutside`, e)),
                                            onInteractOutside: (n[3] ||= (e) =>
                                                a(`interactOutside`, e)),
                                            onPointerDownOutside: (n[4] ||= (
                                                e,
                                            ) => a(`pointerDownOutside`, e)),
                                        },
                                    ),
                                    {
                                        default: o(() => [
                                            f(t.$slots, `default`),
                                        ]),
                                        _: 3,
                                    },
                                    16,
                                    [
                                        `id`,
                                        `as`,
                                        `as-child`,
                                        `present`,
                                        `disable-outside-pointer-events`,
                                        `aria-describedby`,
                                        `aria-labelledby`,
                                        `data-state`,
                                    ],
                                ),
                            ]),
                            _: 3,
                        },
                        8,
                        [`trapped`, `present`],
                    )
                )
            );
        },
    }),
    Y = m({
        __name: `DialogContentModal`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            trapFocus: { type: Boolean, required: !1 },
            disableOutsidePointerEvents: {
                type: Boolean,
                required: !1,
                default: !0,
            },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !0 },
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
                i = N(),
                a = j(r),
                { forwardRef: s, currentElement: l } = A(),
                u = b(() => (n.present ? l.value : void 0));
            T(u);
            let p = b(() => {
                let { present: e, ...t } = n;
                return t;
            });
            return (
                _(
                    () => n.present,
                    (e, t) => {
                        !e && t && i.triggerElement.value?.focus();
                    },
                ),
                (t, r) => (
                    x(),
                    d(
                        J,
                        c(
                            { ...p.value, ...h(a) },
                            {
                                ref: h(s),
                                present: e.present,
                                'trap-focus': h(i).open.value,
                                'disable-outside-pointer-events':
                                    n.disableOutsidePointerEvents,
                                onCloseAutoFocus: (r[0] ||= (e) => {
                                    e.defaultPrevented ||
                                        (e.preventDefault(),
                                        h(i).triggerElement.value?.focus());
                                }),
                                onPointerDownOutside: (r[1] ||= (e) => {
                                    let t = e.detail.originalEvent,
                                        n = t.button === 0 && t.ctrlKey === !0;
                                    (t.button === 2 || n) && e.preventDefault();
                                }),
                                onFocusOutside: (r[2] ||= (e) => {
                                    e.preventDefault();
                                }),
                            },
                        ),
                        { default: o(() => [f(t.$slots, `default`)]), _: 3 },
                        16,
                        [
                            `present`,
                            `trap-focus`,
                            `disable-outside-pointer-events`,
                        ],
                    )
                )
            );
        },
    }),
    X = m({
        __name: `DialogContentNonModal`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            trapFocus: { type: Boolean, required: !1 },
            disableOutsidePointerEvents: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !0 },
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
                r = j(t);
            A();
            let i = N(),
                a = u(!1),
                s = u(!1),
                l = b(() => {
                    let { present: e, ...t } = n;
                    return t;
                });
            return (
                _(
                    () => n.present,
                    (e, t) => {
                        !e &&
                            t &&
                            (a.value || i.triggerElement.value?.focus(),
                            (a.value = !1),
                            (s.value = !1));
                    },
                ),
                (t, n) => (
                    x(),
                    d(
                        J,
                        c(
                            { ...l.value, ...h(r) },
                            {
                                present: e.present,
                                'trap-focus': !1,
                                'disable-outside-pointer-events': !1,
                                onCloseAutoFocus: (n[0] ||= (e) => {
                                    (e.defaultPrevented ||
                                        (a.value ||
                                            h(i).triggerElement.value?.focus(),
                                        e.preventDefault()),
                                        (a.value = !1),
                                        (s.value = !1));
                                }),
                                onInteractOutside: (n[1] ||= (e) => {
                                    e.defaultPrevented ||
                                        ((a.value = !0),
                                        e.detail.originalEvent.type ===
                                            `pointerdown` && (s.value = !0));
                                    let t = e.target;
                                    (h(i).triggerElement.value?.contains(t) &&
                                        e.preventDefault(),
                                        e.detail.originalEvent.type ===
                                            `focusin` &&
                                            s.value &&
                                            e.preventDefault());
                                }),
                            },
                        ),
                        { default: o(() => [f(t.$slots, `default`)]), _: 3 },
                        16,
                        [`present`],
                    )
                )
            );
        },
    }),
    Z = m({
        __name: `DialogContent`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            disableOutsidePointerEvents: {
                type: Boolean,
                required: !1,
                default: void 0,
            },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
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
                i = t,
                s = N(),
                l = j(i),
                { forwardRef: u } = A(),
                p = b(() => n.forceMount || !s.unmountOnHide.value);
            return (t, i) => (
                x(),
                d(
                    h(r),
                    { present: h(s).open.value, 'force-mount': p.value },
                    {
                        default: o(({ present: r }) => [
                            h(s).modal.value
                                ? a(
                                      (x(),
                                      d(
                                          Y,
                                          c(
                                              {
                                                  key: 0,
                                                  ref: h(u),
                                                  present: !p.value || r,
                                              },
                                              { ...n, ...h(l), ...t.$attrs },
                                          ),
                                          {
                                              default: o(() => [
                                                  f(t.$slots, `default`),
                                              ]),
                                              _: 3,
                                          },
                                          16,
                                          [`present`],
                                      )),
                                      [
                                          [
                                              C,
                                              e.forceMount ||
                                                  h(s).unmountOnHide.value ||
                                                  r,
                                          ],
                                      ],
                                  )
                                : a(
                                      (x(),
                                      d(
                                          X,
                                          c(
                                              {
                                                  key: 1,
                                                  ref: h(u),
                                                  present: !p.value || r,
                                              },
                                              { ...n, ...h(l), ...t.$attrs },
                                          ),
                                          {
                                              default: o(() => [
                                                  f(t.$slots, `default`),
                                              ]),
                                              _: 3,
                                          },
                                          16,
                                          [`present`],
                                      )),
                                      [
                                          [
                                              C,
                                              e.forceMount ||
                                                  h(s).unmountOnHide.value ||
                                                  r,
                                          ],
                                      ],
                                  ),
                        ]),
                        _: 3,
                    },
                    8,
                    [`present`, `force-mount`],
                )
            );
        },
    }),
    Q = m({
        __name: `DialogDescription`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `p` },
        },
        setup(e) {
            let t = e;
            A();
            let n = N();
            return (e, r) => (
                x(),
                d(
                    h(g),
                    c(t, { id: h(n).descriptionId }),
                    { default: o(() => [f(e.$slots, `default`)]), _: 3 },
                    16,
                    [`id`],
                )
            );
        },
    }),
    $ = m({
        __name: `DialogOverlayImpl`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
            present: { type: Boolean, required: !1, default: !0 },
        },
        setup(e) {
            let t = e,
                n = N(),
                r = w(t.present);
            return (
                _(
                    () => t.present,
                    (e) => (r.value = e),
                ),
                A(),
                (t, r) => (
                    x(),
                    d(
                        h(g),
                        {
                            as: e.as,
                            'as-child': e.asChild,
                            'data-state': h(n).open.value ? `open` : `closed`,
                            style: { 'pointer-events': `auto` },
                            onPointerdown: (r[0] ||= s(() => {}, [
                                `left`,
                                `self`,
                                `prevent`,
                            ])),
                        },
                        { default: o(() => [f(t.$slots, `default`)]), _: 3 },
                        8,
                        [`as`, `as-child`, `data-state`],
                    )
                )
            );
        },
    }),
    ee = m({
        __name: `DialogOverlay`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1 },
        },
        setup(e) {
            let t = e,
                n = N(),
                { forwardRef: i } = A(),
                s = b(() => t.forceMount || !n.unmountOnHide.value);
            return (t, l) =>
                h(n)?.modal.value
                    ? (x(),
                      d(
                          h(r),
                          {
                              key: 0,
                              present: h(n).open.value,
                              'force-mount': s.value,
                          },
                          {
                              default: o(({ present: r }) => [
                                  a(
                                      v(
                                          $,
                                          c(t.$attrs, {
                                              ref: h(i),
                                              as: e.as,
                                              'as-child': e.asChild,
                                              present: !s.value || r,
                                          }),
                                          {
                                              default: o(() => [
                                                  f(t.$slots, `default`),
                                              ]),
                                              _: 3,
                                          },
                                          16,
                                          [`as`, `as-child`, `present`],
                                      ),
                                      [
                                          [
                                              C,
                                              e.forceMount ||
                                                  h(n).unmountOnHide.value ||
                                                  r,
                                          ],
                                      ],
                                  ),
                              ]),
                              _: 3,
                          },
                          8,
                          [`present`, `force-mount`],
                      ))
                    : y(`v-if`, !0);
        },
    }),
    te = m({
        __name: `DialogPortal`,
        props: {
            to: { type: null, required: !1 },
            disabled: { type: Boolean, required: !1 },
            defer: { type: Boolean, required: !1 },
            forceMount: { type: Boolean, required: !1 },
        },
        setup(e) {
            let t = e;
            return (e, n) => (
                x(),
                d(
                    h(O),
                    S(i(t)),
                    { default: o(() => [f(e.$slots, `default`)]), _: 3 },
                    16,
                )
            );
        },
    }),
    ne = m({
        __name: `DialogTitle`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `h2` },
        },
        setup(e) {
            let t = e,
                n = N();
            return (
                A(),
                (e, r) => (
                    x(),
                    d(
                        h(g),
                        c(t, { id: h(n).titleId }),
                        { default: o(() => [f(e.$slots, `default`)]), _: 3 },
                        16,
                        [`id`],
                    )
                )
            );
        },
    }),
    re = M({
        name: `x`,
        size: 24,
        node: [
            [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
            [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
        ],
    });
export {
    F as _,
    Q as a,
    L as c,
    W as d,
    H as f,
    I as g,
    U as h,
    ee as i,
    B as l,
    K as m,
    ne as n,
    Z as o,
    q as p,
    te as r,
    V as s,
    re as t,
    R as u,
};
