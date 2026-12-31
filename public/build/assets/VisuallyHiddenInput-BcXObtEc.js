import {
    Vt as e,
    at as t,
    gt as n,
    kn as r,
    ot as i,
    pr as a,
    q as o,
    rt as s,
    sn as c,
    st as l,
    tn as u,
    wt as d,
} from './wayfinder-CkT5m4Ms.js';
import { i as f } from './useForwardExpose-BRQ1xbkl.js';
import { n as p, t as m } from './VisuallyHidden-B41ZVE68.js';
function h(e) {
    return s(() => !a(e) || !!f(e)?.closest(`form`));
}
function g() {
    let e = d()?.vnode?.scopeId;
    return e ? { [e]: `` } : {};
}
var _ = n({
        inheritAttrs: !1,
        __name: `VisuallyHiddenInputBubble`,
        props: {
            name: { type: String, required: !0 },
            value: { type: null, required: !0 },
            checked: { type: Boolean, required: !1, default: void 0 },
            required: { type: Boolean, required: !1 },
            disabled: { type: Boolean, required: !1 },
            feature: { type: String, required: !1, default: `fully-hidden` },
        },
        setup(n) {
            let i = n,
                { primitiveElement: a, currentElement: o } = p(),
                c = s(() => i.checked ?? i.value);
            return (
                r(c, (e, t) => {
                    if (!o.value) return;
                    let n = o.value,
                        r = window.HTMLInputElement.prototype,
                        i = Object.getOwnPropertyDescriptor(r, `value`).set;
                    if (i && e !== t) {
                        let t = new Event(`input`, { bubbles: !0 }),
                            r = new Event(`change`, { bubbles: !0 });
                        (i.call(n, e), n.dispatchEvent(t), n.dispatchEvent(r));
                    }
                }),
                (n, r) => (
                    u(),
                    t(
                        m,
                        e(
                            { ref_key: `primitiveElement`, ref: a },
                            { ...i, ...n.$attrs },
                            { as: `input` },
                        ),
                        null,
                        16,
                    )
                )
            );
        },
    }),
    v = n({
        inheritAttrs: !1,
        __name: `VisuallyHiddenInput`,
        props: {
            name: { type: String, required: !0 },
            value: { type: null, required: !0 },
            checked: { type: Boolean, required: !1, default: void 0 },
            required: { type: Boolean, required: !1 },
            disabled: { type: Boolean, required: !1 },
            feature: { type: String, required: !1, default: `fully-hidden` },
        },
        setup(n) {
            let r = n,
                a = s(
                    () =>
                        typeof r.value == `object` &&
                        Array.isArray(r.value) &&
                        r.value.length === 0 &&
                        r.required,
                ),
                d = s(() =>
                    typeof r.value == `string` ||
                    typeof r.value == `number` ||
                    typeof r.value == `boolean` ||
                    r.value === null ||
                    r.value === void 0
                        ? [{ name: r.name, value: r.value }]
                        : typeof r.value == `object` && Array.isArray(r.value)
                          ? r.value.flatMap((e, t) =>
                                typeof e == `object`
                                    ? Object.entries(e).map(([e, n]) => ({
                                          name: `${r.name}[${t}][${e}]`,
                                          value: n,
                                      }))
                                    : { name: `${r.name}[${t}]`, value: e },
                            )
                          : r.value !== null &&
                              typeof r.value == `object` &&
                              !Array.isArray(r.value)
                            ? Object.entries(r.value).map(([e, t]) => ({
                                  name: `${r.name}[${e}]`,
                                  value: t,
                              }))
                            : [],
                );
            return (s, f) => (
                u(),
                l(
                    o,
                    null,
                    [
                        i(` We render single input if it's required `),
                        a.value
                            ? (u(),
                              t(
                                  _,
                                  e(
                                      { key: n.name },
                                      { ...r, ...s.$attrs },
                                      { name: n.name, value: n.value },
                                  ),
                                  null,
                                  16,
                                  [`name`, `value`],
                              ))
                            : (u(!0),
                              l(
                                  o,
                                  { key: 1 },
                                  c(
                                      d.value,
                                      (n) => (
                                          u(),
                                          t(
                                              _,
                                              e(
                                                  { key: n.name },
                                                  { ref_for: !0 },
                                                  { ...r, ...s.$attrs },
                                                  {
                                                      name: n.name,
                                                      value: n.value,
                                                  },
                                              ),
                                              null,
                                              16,
                                              [`name`, `value`],
                                          )
                                      ),
                                  ),
                                  128,
                              )),
                    ],
                    2112,
                )
            );
        },
    });
export { g as n, h as r, v as t };
