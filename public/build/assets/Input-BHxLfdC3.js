import {
    In as e,
    R as t,
    Zn as n,
    gt as r,
    hr as i,
    s as a,
    st as o,
    tn as s,
    vr as c,
} from './wayfinder-CkT5m4Ms.js';
import { S as l } from './app-CHKogh-B.js';
var u = r({
    __name: `Input`,
    props: {
        defaultValue: {},
        modelValue: {},
        class: { type: [Boolean, null, String, Object, Array] },
    },
    emits: [`update:modelValue`],
    setup(r, { emit: u }) {
        let d = r,
            f = l(d, `modelValue`, u, {
                passive: !0,
                defaultValue: d.defaultValue,
            });
        return (r, l) =>
            e(
                (s(),
                o(
                    `input`,
                    {
                        'onUpdate:modelValue': (l[0] ||= (e) =>
                            n(f) ? (f.value = e) : null),
                        'data-slot': `input`,
                        class: c(
                            i(a)(
                                `file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm`,
                                `focus-visible:border-ring focus-visible:ring-ring focus-visible:ring-[3px]`,
                                `aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive`,
                                d.class,
                            ),
                        ),
                    },
                    null,
                    2,
                )),
                [[t, i(f)]],
            );
    },
});
export { u as t };
