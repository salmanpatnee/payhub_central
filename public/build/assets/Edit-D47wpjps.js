import {
    An as e,
    f as t,
    gt as n,
    hr as r,
    it as i,
    m as a,
    mt as o,
    q as s,
    st as c,
    tn as l,
} from './wayfinder-CkT5m4Ms.js';
import { n as u, t as d } from './BrandForm-CIEfnuVH.js';
import { f, h as p, p as m } from './app-Dm5_cUp3.js';
import { t as h } from './PageHeader-CjPYCPzI.js';
var g = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    _ = n({
        __name: `Edit`,
        props: { brand: {} },
        setup(n) {
            let _ = n;
            return (
                e(() => {
                    a({
                        breadcrumbs: [
                            { title: `Dashboard`, href: p() },
                            { title: `Brands`, href: m() },
                            { title: _.brand.name, href: f(_.brand.id) },
                        ],
                    });
                }),
                (e, a) => (
                    l(),
                    c(
                        s,
                        null,
                        [
                            o(
                                r(t),
                                { title: `Edit ${n.brand.name}` },
                                null,
                                8,
                                [`title`],
                            ),
                            i(`div`, g, [
                                o(
                                    h,
                                    {
                                        title: `Edit ${n.brand.name}`,
                                        description: `The slug does not change, even if you rename the brand.`,
                                    },
                                    null,
                                    8,
                                    [`title`],
                                ),
                                o(
                                    d,
                                    {
                                        action: r(u).update.form(n.brand.id),
                                        brand: n.brand,
                                        'submit-label': `Save`,
                                    },
                                    null,
                                    8,
                                    [`action`, `brand`],
                                ),
                            ]),
                        ],
                        64,
                    )
                )
            );
        },
    });
export { _ as default };
