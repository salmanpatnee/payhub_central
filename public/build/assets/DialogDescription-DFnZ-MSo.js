import {
    Pn as e,
    Vt as t,
    at as n,
    cn as r,
    gt as i,
    hr as a,
    i as o,
    tn as s,
} from './wayfinder-CkT5m4Ms.js';
import { t as c } from './useForwardExpose-BRQ1xbkl.js';
import { _ as l } from './x-DDphioar.js';
var u = i({
    __name: `DialogDescription`,
    props: {
        asChild: { type: Boolean, required: !1 },
        as: { type: null, required: !1, default: `p` },
    },
    setup(i) {
        let u = i;
        c();
        let d = l();
        return (i, c) => (
            s(),
            n(
                a(o),
                t(u, { id: a(d).descriptionId }),
                { default: e(() => [r(i.$slots, `default`)]), _: 3 },
                16,
                [`id`],
            )
        );
    },
});
export { u as t };
