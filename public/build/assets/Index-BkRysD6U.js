import {
    Bt as e,
    Cr as t,
    Ht as n,
    Pn as r,
    Sn as i,
    ar as a,
    at as o,
    f as s,
    gt as c,
    hr as l,
    it as u,
    mt as d,
    ot as f,
    p,
    pt as m,
    q as h,
    r as g,
    sn as _,
    st as v,
    tn as y,
    xr as b,
} from './wayfinder-CkT5m4Ms.js';
import { t as x } from './pencil-gx26Viai.js';
import { t as S } from './trash-BIOzYxZI.js';
import {
    O as C,
    a as w,
    h as T,
    i as E,
    o as D,
    r as O,
} from './app-Dm5_cUp3.js';
import { t as k } from './formatRelative-NlumQrE0.js';
import {
    a as A,
    i as j,
    n as M,
    o as N,
    r as P,
    s as F,
    t as I,
} from './TableRow-BmD8ouLp.js';
import { t as L } from './TableCaption-DB8rAnfK.js';
import { t as R } from './EmptyState-BnSisYvS.js';
import { t as z } from './PageHeader-CjPYCPzI.js';
import { t as B } from './Spinner-DkFU0g0q.js';
import { i as V, n as H, r as U, t as W } from './dialog-Bh_MUIF7.js';
import { n as G, t as K } from './DialogHeader-Uq3UwJWR.js';
var q = c({
        __name: `RemoveStaffDialog`,
        props: e(
            { name: {}, removeHref: {} },
            { open: { type: Boolean, default: !1 }, openModifiers: {} },
        ),
        emits: e([`missing`, `removed`], [`update:open`]),
        setup(e, { emit: n }) {
            let s = e,
                c = n,
                p = i(e, `open`),
                h = a(!1),
                _ = a(!1);
            function v() {
                t.delete(s.removeHref, {
                    preserveState: !0,
                    onStart: () => (h.value = !0),
                    onSuccess: () => (_.value = !0),
                    onHttpException: (e) => {
                        if (e.status === 404) return (c(`missing`), !1);
                    },
                    onFinish: () => {
                        ((h.value = !1), (p.value = !1));
                    },
                });
            }
            function x(e) {
                _.value && (e.preventDefault(), (_.value = !1), c(`removed`));
            }
            return (t, n) => (
                y(),
                o(
                    l(V),
                    {
                        open: p.value,
                        'onUpdate:open': (n[1] ||= (e) => (p.value = e)),
                    },
                    {
                        default: r(() => [
                            d(
                                l(U),
                                { onCloseAutoFocus: x },
                                {
                                    default: r(() => [
                                        d(l(K), null, {
                                            default: r(() => [
                                                d(l(W), null, {
                                                    default: r(() => [
                                                        m(
                                                            `Remove ` +
                                                                b(e.name) +
                                                                `?`,
                                                            1,
                                                        ),
                                                    ]),
                                                    _: 1,
                                                }),
                                                d(
                                                    l(G),
                                                    { as: `div` },
                                                    {
                                                        default: r(() => [
                                                            ...(n[2] ||= [
                                                                u(
                                                                    `ul`,
                                                                    {
                                                                        class: `list-disc space-y-1 pl-5`,
                                                                    },
                                                                    [
                                                                        u(
                                                                            `li`,
                                                                            null,
                                                                            `The login is deleted and cannot be recovered.`,
                                                                        ),
                                                                        u(
                                                                            `li`,
                                                                            null,
                                                                            `They are signed out at once.`,
                                                                        ),
                                                                    ],
                                                                    -1,
                                                                ),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                            ]),
                                            _: 1,
                                        }),
                                        d(l(H), null, {
                                            default: r(() => [
                                                d(
                                                    l(g),
                                                    {
                                                        variant: `outline`,
                                                        disabled: h.value,
                                                        onClick: (n[0] ||= (
                                                            e,
                                                        ) => (p.value = !1)),
                                                    },
                                                    {
                                                        default: r(() => [
                                                            ...(n[3] ||= [
                                                                m(
                                                                    ` Cancel `,
                                                                    -1,
                                                                ),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                    8,
                                                    [`disabled`],
                                                ),
                                                d(
                                                    l(g),
                                                    {
                                                        variant: `destructive`,
                                                        disabled: h.value,
                                                        onClick: v,
                                                    },
                                                    {
                                                        default: r(() => [
                                                            h.value
                                                                ? (y(),
                                                                  o(l(B), {
                                                                      key: 0,
                                                                  }))
                                                                : f(``, !0),
                                                            (n[4] ||= m(
                                                                ` Remove `,
                                                                -1,
                                                            )),
                                                        ]),
                                                        _: 1,
                                                    },
                                                    8,
                                                    [`disabled`],
                                                ),
                                            ]),
                                            _: 1,
                                        }),
                                    ]),
                                    _: 1,
                                },
                            ),
                        ]),
                        _: 1,
                    },
                    8,
                    [`open`],
                )
            );
        },
    }),
    J = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    Y = {
        key: 1,
        class: `overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm`,
    },
    X = { class: `overflow-x-auto` },
    Z = { key: 0, class: `flex items-center justify-end gap-2` },
    Q = c({
        layout: {
            breadcrumbs: [
                { title: `Dashboard`, href: T() },
                { title: `Staff`, href: D() },
            ],
        },
        __name: `Index`,
        props: { staff: {} },
        setup(e) {
            let i = a(null),
                c = a(!1);
            function T(e) {
                ((i.value = e), (c.value = !0));
            }
            function D() {
                t.reload({ only: [`staff`] });
            }
            function B() {
                n(() => {
                    let e = document.querySelector(`h1`);
                    (e?.setAttribute(`tabindex`, `-1`), e?.focus());
                });
            }
            return (t, n) => (
                y(),
                v(
                    h,
                    null,
                    [
                        d(l(s), { title: `Staff` }),
                        u(`div`, J, [
                            d(
                                z,
                                {
                                    title: `Staff`,
                                    description: `Everyone who can sign in to this dashboard.`,
                                },
                                {
                                    actions: r(() => [
                                        d(
                                            l(g),
                                            { 'as-child': `` },
                                            {
                                                default: r(() => [
                                                    d(
                                                        l(p),
                                                        { href: l(O)() },
                                                        {
                                                            default: r(() => [
                                                                ...(n[1] ||= [
                                                                    m(
                                                                        `Add staff`,
                                                                        -1,
                                                                    ),
                                                                ]),
                                                            ]),
                                                            _: 1,
                                                        },
                                                        8,
                                                        [`href`],
                                                    ),
                                                ]),
                                                _: 1,
                                            },
                                        ),
                                    ]),
                                    _: 1,
                                },
                            ),
                            e.staff.length === 0
                                ? (y(),
                                  o(
                                      R,
                                      {
                                          key: 0,
                                          icon: l(C),
                                          title: `No staff yet.`,
                                          description: `Add a login for a colleague.`,
                                      },
                                      null,
                                      8,
                                      [`icon`],
                                  ))
                                : (y(),
                                  v(`section`, Y, [
                                      u(`div`, X, [
                                          d(l(N), null, {
                                              default: r(() => [
                                                  d(
                                                      l(L),
                                                      { class: `sr-only` },
                                                      {
                                                          default: r(() => [
                                                              ...(n[2] ||= [
                                                                  m(
                                                                      ` Every login, by name. `,
                                                                      -1,
                                                                  ),
                                                              ]),
                                                          ]),
                                                          _: 1,
                                                      },
                                                  ),
                                                  d(l(M), null, {
                                                      default: r(() => [
                                                          d(
                                                              l(I),
                                                              {
                                                                  class: `hover:bg-transparent`,
                                                              },
                                                              {
                                                                  default: r(
                                                                      () => [
                                                                          d(
                                                                              l(
                                                                                  P,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-4`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      r(
                                                                                          () => [
                                                                                              ...(n[3] ||=
                                                                                                  [
                                                                                                      m(
                                                                                                          `Name`,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          d(
                                                                              l(
                                                                                  P,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-4`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      r(
                                                                                          () => [
                                                                                              ...(n[4] ||=
                                                                                                  [
                                                                                                      m(
                                                                                                          ` Email `,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          d(
                                                                              l(
                                                                                  P,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-4`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      r(
                                                                                          () => [
                                                                                              ...(n[5] ||=
                                                                                                  [
                                                                                                      m(
                                                                                                          `Added`,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          d(
                                                                              l(
                                                                                  P,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-4 text-right`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      r(
                                                                                          () => [
                                                                                              ...(n[6] ||=
                                                                                                  [
                                                                                                      m(
                                                                                                          ` Actions `,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                      ],
                                                                  ),
                                                                  _: 1,
                                                              },
                                                          ),
                                                      ]),
                                                      _: 1,
                                                  }),
                                                  d(l(A), null, {
                                                      default: r(() => [
                                                          (y(!0),
                                                          v(
                                                              h,
                                                              null,
                                                              _(
                                                                  e.staff,
                                                                  (e) => (
                                                                      y(),
                                                                      o(
                                                                          l(I),
                                                                          {
                                                                              key: e.id,
                                                                              class: `border-border/50`,
                                                                          },
                                                                          {
                                                                              default:
                                                                                  r(
                                                                                      () => [
                                                                                          d(
                                                                                              l(
                                                                                                  j,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-4 py-3 text-sm font-medium`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      r(
                                                                                                          () => [
                                                                                                              m(
                                                                                                                  b(
                                                                                                                      e.name,
                                                                                                                  ) +
                                                                                                                      ` `,
                                                                                                                  1,
                                                                                                              ),
                                                                                                              e.isYou
                                                                                                                  ? (y(),
                                                                                                                    o(
                                                                                                                        l(
                                                                                                                            F,
                                                                                                                        ),
                                                                                                                        {
                                                                                                                            key: 0,
                                                                                                                            class: `ml-2`,
                                                                                                                        },
                                                                                                                        {
                                                                                                                            default:
                                                                                                                                r(
                                                                                                                                    () => [
                                                                                                                                        ...(n[7] ||=
                                                                                                                                            [
                                                                                                                                                m(
                                                                                                                                                    `You`,
                                                                                                                                                    -1,
                                                                                                                                                ),
                                                                                                                                            ]),
                                                                                                                                    ],
                                                                                                                                ),
                                                                                                                            _: 1,
                                                                                                                        },
                                                                                                                    ))
                                                                                                                  : f(
                                                                                                                        ``,
                                                                                                                        !0,
                                                                                                                    ),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1024,
                                                                                          ),
                                                                                          d(
                                                                                              l(
                                                                                                  j,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-4 py-3 text-sm`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      r(
                                                                                                          () => [
                                                                                                              m(
                                                                                                                  b(
                                                                                                                      e.email,
                                                                                                                  ),
                                                                                                                  1,
                                                                                                              ),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1024,
                                                                                          ),
                                                                                          d(
                                                                                              l(
                                                                                                  j,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-4 py-3 text-sm`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      r(
                                                                                                          () => [
                                                                                                              m(
                                                                                                                  b(
                                                                                                                      l(
                                                                                                                          k,
                                                                                                                      )(
                                                                                                                          e.createdAt,
                                                                                                                      ),
                                                                                                                  ),
                                                                                                                  1,
                                                                                                              ),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1024,
                                                                                          ),
                                                                                          d(
                                                                                              l(
                                                                                                  j,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-4 py-3`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      r(
                                                                                                          () => [
                                                                                                              e.isYou
                                                                                                                  ? f(
                                                                                                                        ``,
                                                                                                                        !0,
                                                                                                                    )
                                                                                                                  : (y(),
                                                                                                                    v(
                                                                                                                        `div`,
                                                                                                                        Z,
                                                                                                                        [
                                                                                                                            d(
                                                                                                                                l(
                                                                                                                                    g,
                                                                                                                                ),
                                                                                                                                {
                                                                                                                                    variant: `outline`,
                                                                                                                                    size: `icon-sm`,
                                                                                                                                    'as-child': ``,
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    default:
                                                                                                                                        r(
                                                                                                                                            () => [
                                                                                                                                                d(
                                                                                                                                                    l(
                                                                                                                                                        p,
                                                                                                                                                    ),
                                                                                                                                                    {
                                                                                                                                                        href: l(
                                                                                                                                                            w,
                                                                                                                                                        )(
                                                                                                                                                            e.id,
                                                                                                                                                        ),
                                                                                                                                                        'aria-label': `Edit ${e.name}`,
                                                                                                                                                        title: `Edit`,
                                                                                                                                                    },
                                                                                                                                                    {
                                                                                                                                                        default:
                                                                                                                                                            r(
                                                                                                                                                                () => [
                                                                                                                                                                    d(
                                                                                                                                                                        l(
                                                                                                                                                                            x,
                                                                                                                                                                        ),
                                                                                                                                                                    ),
                                                                                                                                                                ],
                                                                                                                                                            ),
                                                                                                                                                        _: 1,
                                                                                                                                                    },
                                                                                                                                                    8,
                                                                                                                                                    [
                                                                                                                                                        `href`,
                                                                                                                                                        `aria-label`,
                                                                                                                                                    ],
                                                                                                                                                ),
                                                                                                                                            ],
                                                                                                                                        ),
                                                                                                                                    _: 2,
                                                                                                                                },
                                                                                                                                1024,
                                                                                                                            ),
                                                                                                                            d(
                                                                                                                                l(
                                                                                                                                    g,
                                                                                                                                ),
                                                                                                                                {
                                                                                                                                    variant: `outline`,
                                                                                                                                    size: `icon-sm`,
                                                                                                                                    class: `text-danger hover:text-danger`,
                                                                                                                                    'aria-label': `Remove ${e.name}`,
                                                                                                                                    title: `Remove`,
                                                                                                                                    onClick:
                                                                                                                                        (
                                                                                                                                            t,
                                                                                                                                        ) =>
                                                                                                                                            T(
                                                                                                                                                e,
                                                                                                                                            ),
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    default:
                                                                                                                                        r(
                                                                                                                                            () => [
                                                                                                                                                d(
                                                                                                                                                    l(
                                                                                                                                                        S,
                                                                                                                                                    ),
                                                                                                                                                ),
                                                                                                                                            ],
                                                                                                                                        ),
                                                                                                                                    _: 1,
                                                                                                                                },
                                                                                                                                8,
                                                                                                                                [
                                                                                                                                    `aria-label`,
                                                                                                                                    `onClick`,
                                                                                                                                ],
                                                                                                                            ),
                                                                                                                        ],
                                                                                                                    )),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1024,
                                                                                          ),
                                                                                      ],
                                                                                  ),
                                                                              _: 2,
                                                                          },
                                                                          1024,
                                                                      )
                                                                  ),
                                                              ),
                                                              128,
                                                          )),
                                                      ]),
                                                      _: 1,
                                                  }),
                                              ]),
                                              _: 1,
                                          }),
                                      ]),
                                  ])),
                            i.value
                                ? (y(),
                                  o(
                                      q,
                                      {
                                          key: 2,
                                          open: c.value,
                                          'onUpdate:open': (n[0] ||= (e) =>
                                              (c.value = e)),
                                          name: i.value.name,
                                          'remove-href': l(E)(i.value.id).url,
                                          onMissing: D,
                                          onRemoved: B,
                                      },
                                      null,
                                      8,
                                      [`open`, `name`, `remove-href`],
                                  ))
                                : f(``, !0),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { Q as default };
