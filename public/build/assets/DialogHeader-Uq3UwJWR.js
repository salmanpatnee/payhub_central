import {
    Pn as e,
    Vt as t,
    at as n,
    cn as r,
    gt as i,
    hr as a,
    s as o,
    st as s,
    tn as c,
    vr as l,
} from './wayfinder-CkT5m4Ms.js';
import { n as u } from './useForwardPropsEmits-DkjsKK2s.js';
import { t as d } from './DialogDescription-DFnZ-MSo.js';
import { s as f } from './shared-DvgdDRCz.js';
var p = i({
        __name: `DialogDescription`,
        props: {
            asChild: { type: Boolean },
            as: {},
            class: { type: [Boolean, null, String, Object, Array] },
        },
        setup(i) {
            let s = i,
                l = f(s, `class`),
                p = u(l);
            return (i, l) => (
                c(),
                n(
                    a(d),
                    t({ 'data-slot': `dialog-description` }, a(p), {
                        class: a(o)(`text-muted-foreground text-sm`, s.class),
                    }),
                    { default: e(() => [r(i.$slots, `default`)]), _: 3 },
                    16,
                    [`class`],
                )
            );
        },
    }),
    m = i({
        __name: `DialogHeader`,
        props: { class: { type: [Boolean, null, String, Object, Array] } },
        setup(e) {
            let t = e;
            return (e, n) => (
                c(),
                s(
                    `div`,
                    {
                        'data-slot': `dialog-header`,
                        class: l(
                            a(o)(
                                `flex flex-col gap-2 text-center sm:text-left`,
                                t.class,
                            ),
                        ),
                    },
                    [r(e.$slots, `default`)],
                    2,
                )
            );
        },
    });
export { p as n, m as t };
