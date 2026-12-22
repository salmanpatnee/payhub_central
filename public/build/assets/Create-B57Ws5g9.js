import {
    f as e,
    gt as t,
    hr as n,
    it as r,
    mt as i,
    q as a,
    st as o,
    tn as s,
} from './wayfinder-CkT5m4Ms.js';
import { n as c, t as l } from './BrandForm-CIEfnuVH.js';
import { d as u, h as d, p as f } from './app-Dm5_cUp3.js';
import { t as p } from './PageHeader-CjPYCPzI.js';
var m = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    h = t({
        layout: {
            breadcrumbs: [
                { title: `Dashboard`, href: d() },
                { title: `Brands`, href: f() },
                { title: `Add brand`, href: u() },
            ],
        },
        __name: `Create`,
        setup(t) {
            return (t, u) => (
                s(),
                o(
                    a,
                    null,
                    [
                        i(n(e), { title: `Add brand` }),
                        r(`div`, m, [
                            i(p, {
                                title: `Add brand`,
                                description: `Every deployment will show this brand once it syncs.`,
                            }),
                            i(
                                l,
                                {
                                    action: n(c).store.form(),
                                    'submit-label': `Add brand`,
                                },
                                null,
                                8,
                                [`action`],
                            ),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { h as default };
