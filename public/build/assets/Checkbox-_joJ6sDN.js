import { a as e, n as t, t as n } from './Presence-bpsgShXE.js';
import {
    $t as r,
    B as i,
    Et as a,
    Gt as o,
    Ht as s,
    Pn as c,
    V as l,
    Vt as u,
    Yt as d,
    at as f,
    bn as p,
    cn as m,
    cr as h,
    dn as g,
    gt as _,
    hr as v,
    i as y,
    kn as b,
    mt as x,
    ot as S,
    q as C,
    rt as w,
    s as T,
    st as E,
    tn as D,
    yr as O,
} from './wayfinder-CkT5m4Ms.js';
import { a as k, s as ee, t as A } from './useForwardExpose-BRQ1xbkl.js';
import { t as j } from './useForwardPropsEmits-DkjsKK2s.js';
import { n as M, r as N, t as P } from './VisuallyHiddenInput-BcXObtEc.js';
import { t as F } from './check-C4_s3SWr.js';
import { s as I } from './shared-DvgdDRCz.js';
import { B as L, P as R, R as z, V as B, z as V } from './app-QQDliPhS.js';
function H(e) {
    return typeof e == `string` ? `'${e}'` : new K().serialize(e);
}
var U = ` _-,;:!?.'"()[]{}@*/\\&#%\`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz`,
    W = (function () {
        let e = new Uint8Array(128);
        for (let t = 0; t < 69; t++) e[U.charCodeAt(t)] = t + 1;
        for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
        return e;
    })();
function G(e, t) {
    if (e === t) return 0;
    let n = Math.min(e.length, t.length),
        r = 0;
    for (let i = 0; i < n; i++) {
        let n = e.charCodeAt(i),
            a = t.charCodeAt(i);
        if (n === a) continue;
        let o = n < 128 && W[n] ? W[n] : n + 128,
            s = a < 128 && W[a] ? W[a] : a + 128;
        if (o !== s) return o < s ? -1 : 1;
        r === 0 && (r = n > a ? -1 : 1);
    }
    return e.length === t.length ? r : e.length < t.length ? -1 : 1;
}
var K = (function () {
    class e {
        #e = new Map();
        compare(e, t) {
            let n = typeof e,
                r = typeof t;
            return n === `string` && r === `string`
                ? G(e, t)
                : n === `number` && r === `number`
                  ? e - t
                  : G(this.serialize(e, !0), this.serialize(t, !0));
        }
        serialize(e, t) {
            if (e === null) return `null`;
            switch (typeof e) {
                case `string`:
                    return t ? e : `'${e}'`;
                case `bigint`:
                    return `${e}n`;
                case `object`:
                    return this.$object(e);
                case `function`:
                    return this.$function(e);
            }
            return String(e);
        }
        serializeObject(e) {
            let t = Object.prototype.toString.call(e);
            if (t !== `[object Object]`)
                return this.serializeBuiltInType(
                    t.length < 10 ? `unknown:${t}` : t.slice(8, -1),
                    e,
                );
            let n = e.constructor,
                r = n === Object || n === void 0 ? `` : n.name;
            if (r !== `` && globalThis[r] === n)
                return this.serializeBuiltInType(r, e);
            if (`toJSON` in e && typeof e.toJSON == `function`) {
                let t = e.toJSON();
                return (
                    r +
                    (typeof t == `object` && t
                        ? this.$object(t)
                        : `(${this.serialize(t)})`)
                );
            }
            let i = Object.keys(e).sort(G),
                a = `${r}{`;
            for (let t = 0; t < i.length; t++) {
                let n = i[t];
                ((a += `${n}:${this.serialize(e[n])}`),
                    t < i.length - 1 && (a += `,`));
            }
            return a + `}`;
        }
        serializeBuiltInType(e, t) {
            let n = this[`$` + e];
            if (n) return n.call(this, t);
            if (typeof t.entries == `function`)
                return this.serializeObjectEntries(e, t.entries());
            throw Error(`Cannot serialize ${e}`);
        }
        serializeObjectEntries(e, t) {
            let n = Array.from(t).sort((e, t) => this.compare(e[0], t[0])),
                r = `${e}{`;
            for (let e = 0; e < n.length; e++) {
                let [t, i] = n[e];
                ((r += `${this.serialize(t, !0)}:${this.serialize(i)}`),
                    e < n.length - 1 && (r += `,`));
            }
            return r + `}`;
        }
        $object(e) {
            let t = this.#e.get(e);
            return (
                t === void 0 &&
                    (this.#e.set(e, `#${this.#e.size}`),
                    (t = this.serializeObject(e)),
                    this.#e.set(e, t)),
                t
            );
        }
        $function(e) {
            let t = Function.prototype.toString.call(e);
            return t.slice(-15) === `[native code] }`
                ? `${e.name || ``}()[native]`
                : `${e.name}(${e.length})${t.replace(/\s*\n\s*/g, ``)}`;
        }
        $Array(e) {
            let t = `[`;
            for (let n = 0; n < e.length; n++)
                ((t += this.serialize(e[n])), n < e.length - 1 && (t += `,`));
            return t + `]`;
        }
        $Date(e) {
            try {
                return `Date(${e.toISOString()})`;
            } catch {
                return `Date(null)`;
            }
        }
        $ArrayBuffer(e) {
            return `ArrayBuffer[${new Uint8Array(e).join(`,`)}]`;
        }
        $Set(e) {
            return `Set${this.$Array(Array.from(e).sort((e, t) => this.compare(e, t)))}`;
        }
        $Map(e) {
            return this.serializeObjectEntries(`Map`, e.entries());
        }
    }
    for (let t of [`Error`, `RegExp`, `URL`])
        e.prototype[`$` + t] = function (e) {
            return `${t}(${e})`;
        };
    for (let t of [
        `Int8Array`,
        `Uint8Array`,
        `Uint8ClampedArray`,
        `Int16Array`,
        `Uint16Array`,
        `Int32Array`,
        `Uint32Array`,
        `Float32Array`,
        `Float64Array`,
    ])
        e.prototype[`$` + t] = function (e) {
            return `${t}[${e.join(`,`)}]`;
        };
    for (let t of [`BigInt64Array`, `BigUint64Array`])
        e.prototype[`$` + t] = function (e) {
            return `${t}[${e.join(`n,`)}${e.length > 0 ? `n` : ``}]`;
        };
    return e;
})();
function q(e, t) {
    return e === t || H(e) === H(t);
}
function J(e) {
    return e == null;
}
function Y(e, t) {
    return J(e) ? !1 : Array.isArray(e) ? e.some((e) => q(e, t)) : q(e, t);
}
var X = _({
        __name: `RovingFocusItem`,
        props: {
            tabStopId: { type: String, required: !1 },
            focusable: { type: Boolean, required: !1, default: !0 },
            active: { type: Boolean, required: !1 },
            allowShiftKey: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `span` },
        },
        setup(e) {
            let n = e,
                i = R(),
                a = t(),
                o = w(() => n.tabStopId || a),
                l = w(() => i.currentTabStopId.value === o.value),
                { getItems: u, CollectionItem: p } = B();
            (d(() => {
                n.focusable && i.onFocusableItemAdd();
            }),
                r(() => {
                    n.focusable && i.onFocusableItemRemove();
                }),
                b(
                    () => n.focusable,
                    (e, t) => {
                        e !== t &&
                            (e
                                ? i.onFocusableItemAdd()
                                : i.onFocusableItemRemove());
                    },
                ));
            function g(e) {
                if (e.defaultPrevented) return;
                if (e.key === `Tab` && e.shiftKey) {
                    i.onItemShiftTab();
                    return;
                }
                if (e.target !== e.currentTarget) return;
                let t = V(e, i.orientation.value, i.dir.value);
                if (t !== void 0) {
                    if (
                        e.metaKey ||
                        e.ctrlKey ||
                        e.altKey ||
                        (!n.allowShiftKey && e.shiftKey)
                    )
                        return;
                    e.preventDefault();
                    let r = [
                        ...u()
                            .map((e) => e.ref)
                            .filter((e) => e.dataset.disabled !== ``),
                    ];
                    if (t === `last`) r.reverse();
                    else if (t === `prev` || t === `next`) {
                        t === `prev` && r.reverse();
                        let n = r.indexOf(e.currentTarget);
                        r = i.loop.value ? L(r, n + 1) : r.slice(n + 1);
                    }
                    s(() => z(r));
                }
            }
            let { forwardRef: _, currentElement: S } = A(),
                C = h();
            (b(
                S,
                (e) => {
                    C.value = e;
                },
                { immediate: !0, flush: `post` },
            ),
                k(C, `keydown`, g));
            function T(e) {
                C.value = e.currentTarget;
            }
            return (t, n) => (
                D(),
                f(v(p), null, {
                    default: c(() => [
                        x(
                            v(y),
                            {
                                ref: v(_),
                                tabindex: l.value ? 0 : -1,
                                'data-orientation': v(i).orientation.value,
                                'data-active': e.active ? `` : void 0,
                                'data-disabled': e.focusable ? void 0 : ``,
                                as: e.as,
                                'as-child': e.asChild,
                                onMousedown: (n[0] ||= (t) => {
                                    e.focusable
                                        ? v(i).onItemFocus(o.value)
                                        : t.preventDefault();
                                }),
                                onFocus: (n[1] ||= (e) =>
                                    v(i).onItemFocus(o.value)),
                                onFocusin: T,
                            },
                            {
                                default: c(() => [m(t.$slots, `default`)]),
                                _: 3,
                            },
                            8,
                            [
                                `tabindex`,
                                `data-orientation`,
                                `data-active`,
                                `data-disabled`,
                                `as`,
                                `as-child`,
                            ],
                        ),
                    ]),
                    _: 3,
                })
            );
        },
    }),
    [te, ne] = e(`CheckboxGroupRoot`),
    [re, Z] = e(`FieldRoot`);
function Q(e) {
    return e === `indeterminate`;
}
function $(e) {
    return Q(e) ? `indeterminate` : e ? `checked` : `unchecked`;
}
var [ie, ae] = e(`CheckboxRoot`),
    oe = _({
        inheritAttrs: !1,
        __name: `CheckboxRoot`,
        props: {
            defaultValue: { type: null, required: !1 },
            modelValue: { type: null, required: !1, default: void 0 },
            disabled: { type: Boolean, required: !1 },
            value: { type: null, required: !1, default: `on` },
            id: { type: String, required: !1 },
            trueValue: { type: null, required: !1, default: () => !0 },
            falseValue: { type: null, required: !1, default: () => !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
            name: { type: String, required: !1 },
            required: { type: Boolean, required: !1 },
        },
        emits: [`update:modelValue`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                { forwardRef: a, currentElement: s } = A(),
                h = te(null),
                _ = re(null),
                x = ee(n, `modelValue`, r, {
                    defaultValue: n.defaultValue ?? n.falseValue,
                    passive: n.modelValue === void 0,
                }),
                T = w(() => {
                    let e = h?.max.value;
                    if (J(e)) return !1;
                    let t = h.modelValue.value ?? [];
                    return !Y(t, n.value) && t.length >= e;
                }),
                O = w(
                    () =>
                        !!(
                            h?.disabled.value ||
                            n.disabled ||
                            _?.disabled.value
                        ),
                ),
                k = w(() => O.value || T.value),
                j = w(() => !!_ && !h),
                F = w(() => n.id ?? (j.value ? _?.fieldId.value : void 0)),
                I = w(() => n.name ?? _?.name.value),
                L = w(() => (_ ? n.required || _.required.value : n.required)),
                R = w(() => q(x.value, n.trueValue)),
                z = w(() =>
                    J(h?.modelValue.value)
                        ? x.value === `indeterminate`
                            ? `indeterminate`
                            : R.value
                        : Y(h.modelValue.value, n.value),
                );
            function B() {
                if (k.value) return;
                let e = z.value !== !0;
                if (J(h?.modelValue.value))
                    x.value === `indeterminate`
                        ? (x.value = n.trueValue)
                        : (x.value = R.value ? n.falseValue : n.trueValue);
                else {
                    let e = [...(h.modelValue.value || [])];
                    if (Y(e, n.value)) {
                        let t = e.findIndex((e) => q(e, n.value));
                        e.splice(t, 1);
                    } else e.push(n.value);
                    h.modelValue.value = e;
                }
                j.value && _?.handleControlInput({ value: e });
            }
            b(z, (e) => {
                j.value && _?.reportControlState({ filled: e === !0 });
            });
            let V = N(s),
                H = M(),
                U = p(),
                W = w(() => {
                    if (!U[`aria-label`])
                        return F.value && s.value
                            ? document.querySelector(`[for="${F.value}"]`)
                                  ?.innerText
                            : void 0;
                });
            function G() {
                let e = (e, t) => [e, t].filter(Boolean).join(` `) || void 0;
                return {
                    'aria-labelledby': e(
                        U[`aria-labelledby`],
                        j.value ? _?.labelId.value : void 0,
                    ),
                    'aria-describedby': e(
                        U[`aria-describedby`],
                        _?.describedBy.value,
                    ),
                    'aria-invalid':
                        U[`aria-invalid`] ?? (_?.invalid.value || void 0),
                };
            }
            function K() {
                _?.handleControlFocus();
            }
            function ne() {
                j.value
                    ? _?.handleControlBlur()
                    : _?.reportControlState({ focused: !1, touched: !0 });
            }
            let Z;
            return (
                d(() => {
                    j.value &&
                        (Z = _?.registerControl({
                            id: () => F.value,
                            element: () => s.value,
                            getValue: () => z.value,
                            required: () => n.required,
                            isFilled: (e) => e === !0,
                        }));
                }),
                o(() => Z?.()),
                ae({ disabled: O, state: z }),
                (t, n) => (
                    D(),
                    E(
                        C,
                        null,
                        [
                            (D(),
                            f(
                                g(v(h)?.rovingFocus.value ? v(X) : v(y)),
                                u(
                                    {
                                        ...v(_)?.dataAttributes.value,
                                        ...t.$attrs,
                                        ...v(H),
                                        ...G(),
                                    },
                                    {
                                        id: F.value,
                                        ref: v(a),
                                        role: `checkbox`,
                                        'as-child': e.asChild,
                                        as: e.as,
                                        type:
                                            e.as === `button`
                                                ? `button`
                                                : void 0,
                                        'aria-checked': v(Q)(z.value)
                                            ? `mixed`
                                            : z.value,
                                        'aria-required': L.value,
                                        'aria-label':
                                            t.$attrs[`aria-label`] || W.value,
                                        'data-state': v($)(z.value),
                                        'aria-disabled': k.value
                                            ? `true`
                                            : void 0,
                                        'data-disabled': O.value ? `` : void 0,
                                        disabled: O.value,
                                        focusable: v(h)?.rovingFocus.value
                                            ? !O.value
                                            : void 0,
                                        onKeydown: i(
                                            l(() => {}, [`prevent`]),
                                            [`enter`],
                                        ),
                                        onClick: B,
                                        onFocus: K,
                                        onBlur: ne,
                                    },
                                ),
                                {
                                    default: c(() => [
                                        m(t.$slots, `default`, {
                                            modelValue: v(x),
                                            state: z.value,
                                        }),
                                    ]),
                                    _: 3,
                                },
                                16,
                                [
                                    `id`,
                                    `as-child`,
                                    `as`,
                                    `type`,
                                    `aria-checked`,
                                    `aria-required`,
                                    `aria-label`,
                                    `data-state`,
                                    `aria-disabled`,
                                    `data-disabled`,
                                    `disabled`,
                                    `focusable`,
                                    `onKeydown`,
                                ],
                            )),
                            v(V) && I.value && !v(h)
                                ? (D(),
                                  f(
                                      v(P),
                                      u(
                                          {
                                              key: 0,
                                              type: `checkbox`,
                                              checked: !!z.value,
                                              name: I.value,
                                              value: e.value,
                                              disabled: O.value,
                                              required: L.value,
                                          },
                                          v(H),
                                      ),
                                      null,
                                      16,
                                      [
                                          `checked`,
                                          `name`,
                                          `value`,
                                          `disabled`,
                                          `required`,
                                      ],
                                  ))
                                : S(`v-if`, !0),
                        ],
                        64,
                    )
                )
            );
        },
    }),
    se = _({
        __name: `CheckboxIndicator`,
        props: {
            forceMount: { type: Boolean, required: !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `span` },
        },
        setup(e) {
            let { forwardRef: t } = A(),
                r = ie();
            return (i, a) => (
                D(),
                f(
                    v(n),
                    {
                        present:
                            e.forceMount ||
                            v(Q)(v(r).state.value) ||
                            v(r).state.value === !0,
                    },
                    {
                        default: c(() => [
                            x(
                                v(y),
                                u(
                                    {
                                        ref: v(t),
                                        'data-state': v($)(v(r).state.value),
                                        'data-disabled': v(r).disabled.value
                                            ? ``
                                            : void 0,
                                        style: { pointerEvents: `none` },
                                        'as-child': e.asChild,
                                        as: e.as,
                                    },
                                    i.$attrs,
                                ),
                                {
                                    default: c(() => [m(i.$slots, `default`)]),
                                    _: 3,
                                },
                                16,
                                [
                                    `data-state`,
                                    `data-disabled`,
                                    `as-child`,
                                    `as`,
                                ],
                            ),
                        ]),
                        _: 3,
                    },
                    8,
                    [`present`],
                )
            );
        },
    }),
    ce = _({
        __name: `Checkbox`,
        props: {
            defaultValue: {},
            modelValue: {},
            disabled: { type: Boolean },
            value: {},
            id: {},
            trueValue: {},
            falseValue: {},
            asChild: { type: Boolean },
            as: {},
            name: {},
            required: { type: Boolean },
            class: { type: [Boolean, null, String, Object, Array] },
        },
        emits: [`update:modelValue`],
        setup(e, { emit: t }) {
            let n = e,
                r = t,
                i = I(n, `class`),
                o = j(i, r);
            return (e, t) => (
                D(),
                f(
                    v(oe),
                    u({ 'data-slot': `checkbox` }, v(o), {
                        class: v(T)(
                            `peer border-input data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50`,
                            n.class,
                        ),
                    }),
                    {
                        default: c((t) => [
                            x(
                                v(se),
                                {
                                    'data-slot': `checkbox-indicator`,
                                    class: `grid place-content-center text-current transition-none`,
                                },
                                {
                                    default: c(() => [
                                        m(e.$slots, `default`, O(a(t)), () => [
                                            x(v(F), { class: `size-3.5` }),
                                        ]),
                                    ]),
                                    _: 2,
                                },
                                1024,
                            ),
                        ]),
                        _: 3,
                    },
                    16,
                    [`class`],
                )
            );
        },
    });
export { ce as t };
