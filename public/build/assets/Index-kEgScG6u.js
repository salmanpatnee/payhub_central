import {
    Bt as e,
    Cr as t,
    Pn as n,
    Sn as r,
    V as i,
    ar as a,
    at as o,
    br as s,
    f as c,
    gt as l,
    hr as u,
    it as d,
    mt as f,
    ot as p,
    p as m,
    pt as h,
    q as g,
    r as _,
    sn as v,
    st as y,
    tn as b,
    xr as x,
} from './wayfinder-CkT5m4Ms.js';
import { t as S } from './createLucideIcon-CkBIJ9Jv.js';
import { t as C } from './pencil-gx26Viai.js';
import { t as w } from './Input-pFCYUc4I.js';
import {
    A as T,
    d as E,
    f as D,
    h as O,
    p as k,
    u as A,
} from './app-Dm5_cUp3.js';
import {
    a as j,
    i as M,
    n as N,
    o as P,
    r as F,
    s as I,
    t as L,
} from './TableRow-BmD8ouLp.js';
import { t as R } from './TableCaption-DB8rAnfK.js';
import { t as z } from './EmptyState-BnSisYvS.js';
import { t as B } from './PageHeader-CjPYCPzI.js';
import { t as V } from './Spinner-DkFU0g0q.js';
import { i as H, n as U, r as W, t as G } from './dialog-Bh_MUIF7.js';
import { n as K, t as q } from './DialogHeader-Uq3UwJWR.js';
var J = S({
        name: `archive-restore`,
        size: 24,
        node: [
            [
                `rect`,
                {
                    width: `20`,
                    height: `5`,
                    x: `2`,
                    y: `3`,
                    rx: `1`,
                    key: `1wp1u1`,
                },
            ],
            [`path`, { d: `M4 8v11a2 2 0 0 0 2 2h2`, key: `tvwodi` }],
            [`path`, { d: `M20 8v11a2 2 0 0 1-2 2h-2`, key: `1gkqxj` }],
            [`path`, { d: `m9 15 3-3 3 3`, key: `1pd0qc` }],
            [`path`, { d: `M12 12v9`, key: `192myk` }],
        ],
    }),
    Y = S({
        name: `archive`,
        size: 24,
        node: [
            [
                `rect`,
                {
                    width: `20`,
                    height: `5`,
                    x: `2`,
                    y: `3`,
                    rx: `1`,
                    key: `1wp1u1`,
                },
            ],
            [
                `path`,
                {
                    d: `M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8`,
                    key: `1s80jp`,
                },
            ],
            [`path`, { d: `M10 12h4`, key: `a56b0p` }],
        ],
    }),
    X = l({
        __name: `ArchiveBrandDialog`,
        props: e(
            { name: {}, archivedHref: {} },
            { open: { type: Boolean, default: !1 }, openModifiers: {} },
        ),
        emits: [`update:open`],
        setup(e) {
            let i = e,
                s = r(e, `open`),
                c = a(!1);
            function l() {
                t.patch(
                    i.archivedHref,
                    { archived: !0 },
                    {
                        preserveState: !0,
                        onStart: () => (c.value = !0),
                        onFinish: () => {
                            ((c.value = !1), (s.value = !1));
                        },
                    },
                );
            }
            return (t, r) => (
                b(),
                o(
                    u(H),
                    {
                        open: s.value,
                        'onUpdate:open': (r[1] ||= (e) => (s.value = e)),
                    },
                    {
                        default: n(() => [
                            f(u(W), null, {
                                default: n(() => [
                                    f(u(q), null, {
                                        default: n(() => [
                                            f(u(G), null, {
                                                default: n(() => [
                                                    h(
                                                        `Archive ` +
                                                            x(e.name) +
                                                            `?`,
                                                        1,
                                                    ),
                                                ]),
                                                _: 1,
                                            }),
                                            f(
                                                u(K),
                                                { as: `div` },
                                                {
                                                    default: n(() => [
                                                        ...(r[2] ||= [
                                                            d(
                                                                `ul`,
                                                                {
                                                                    class: `list-disc space-y-1 pl-5`,
                                                                },
                                                                [
                                                                    d(
                                                                        `li`,
                                                                        null,
                                                                        ` It stays in the list marked Archived, and you can restore it any time. `,
                                                                    ),
                                                                    d(
                                                                        `li`,
                                                                        null,
                                                                        ` Deployments still receive it, so old payments keep their brand. `,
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
                                    f(u(U), null, {
                                        default: n(() => [
                                            f(
                                                u(_),
                                                {
                                                    variant: `outline`,
                                                    disabled: c.value,
                                                    onClick: (r[0] ||= (e) =>
                                                        (s.value = !1)),
                                                },
                                                {
                                                    default: n(() => [
                                                        ...(r[3] ||= [
                                                            h(` Cancel `, -1),
                                                        ]),
                                                    ]),
                                                    _: 1,
                                                },
                                                8,
                                                [`disabled`],
                                            ),
                                            f(
                                                u(_),
                                                {
                                                    disabled: c.value,
                                                    onClick: l,
                                                },
                                                {
                                                    default: n(() => [
                                                        c.value
                                                            ? (b(),
                                                              o(u(V), {
                                                                  key: 0,
                                                              }))
                                                            : p(``, !0),
                                                        (r[4] ||= h(
                                                            ` Archive `,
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
                            }),
                        ]),
                        _: 1,
                    },
                    8,
                    [`open`],
                )
            );
        },
    }),
    Z = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    Q = {
        key: 1,
        class: `overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm`,
    },
    $ = { class: `overflow-x-auto` },
    ee = { class: `flex items-center gap-3` },
    te = [`src`],
    ne = { class: `flex items-center gap-2` },
    re = { class: `max-sm:sr-only` },
    ie = { class: `max-sm:sr-only` },
    ae = { class: `flex items-center justify-end gap-1 sm:gap-2` },
    oe = {
        key: 3,
        class: `flex items-center justify-between gap-2`,
        'aria-label': `Pagination`,
    },
    se = { class: `text-sm text-muted-foreground` },
    ce = l({
        layout: {
            breadcrumbs: [
                { title: `Dashboard`, href: O() },
                { title: `Brands`, href: k() },
            ],
        },
        __name: `Index`,
        props: { brands: {}, search: {} },
        setup(e) {
            let r = a(e.search),
                l = a(null),
                S = a(!1);
            function O(e) {
                ((l.value = e), (S.value = !0));
            }
            function V(e) {
                t.patch(A(e.id).url, { archived: !1 }, { preserveState: !0 });
            }
            function H(e = 1) {
                t.get(
                    k().url,
                    { search: r.value || void 0, page: e > 1 ? e : void 0 },
                    { preserveState: !0, replace: !0 },
                );
            }
            return (t, a) => (
                b(),
                y(
                    g,
                    null,
                    [
                        f(u(c), { title: `Brands` }),
                        d(`div`, Z, [
                            f(
                                B,
                                {
                                    title: `Brands`,
                                    description: `One shared list of brands for every deployment.`,
                                },
                                {
                                    actions: n(() => [
                                        f(
                                            u(_),
                                            { 'as-child': `` },
                                            {
                                                default: n(() => [
                                                    f(
                                                        u(m),
                                                        { href: u(E)() },
                                                        {
                                                            default: n(() => [
                                                                ...(a[5] ||= [
                                                                    h(
                                                                        `Add brand`,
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
                            d(
                                `form`,
                                {
                                    class: `flex max-w-md items-center gap-2`,
                                    role: `search`,
                                    onSubmit: (a[1] ||= i(
                                        (e) => H(),
                                        [`prevent`],
                                    )),
                                },
                                [
                                    (a[7] ||= d(
                                        `label`,
                                        {
                                            for: `brand-search`,
                                            class: `sr-only`,
                                        },
                                        `Search by name`,
                                        -1,
                                    )),
                                    f(
                                        u(w),
                                        {
                                            id: `brand-search`,
                                            modelValue: r.value,
                                            'onUpdate:modelValue': (a[0] ||= (
                                                e,
                                            ) => (r.value = e)),
                                            type: `search`,
                                            placeholder: `Search by name`,
                                        },
                                        null,
                                        8,
                                        [`modelValue`],
                                    ),
                                    f(
                                        u(_),
                                        { type: `submit`, variant: `outline` },
                                        {
                                            default: n(() => [
                                                ...(a[6] ||= [h(`Search`, -1)]),
                                            ]),
                                            _: 1,
                                        },
                                    ),
                                ],
                                32,
                            ),
                            e.brands.total === 0
                                ? (b(),
                                  o(
                                      z,
                                      {
                                          key: 0,
                                          icon: u(T),
                                          title: e.search
                                              ? `No brands match.`
                                              : `No brands yet.`,
                                          description: e.search
                                              ? `Try a different name.`
                                              : `Brands you add here will show up in this list.`,
                                      },
                                      null,
                                      8,
                                      [`icon`, `title`, `description`],
                                  ))
                                : (b(),
                                  y(`section`, Q, [
                                      d(`div`, $, [
                                          f(u(P), null, {
                                              default: n(() => [
                                                  f(
                                                      u(R),
                                                      { class: `sr-only` },
                                                      {
                                                          default: n(() => [
                                                              ...(a[8] ||= [
                                                                  h(
                                                                      ` Every brand, by name. `,
                                                                      -1,
                                                                  ),
                                                              ]),
                                                          ]),
                                                          _: 1,
                                                      },
                                                  ),
                                                  f(u(N), null, {
                                                      default: n(() => [
                                                          f(
                                                              u(L),
                                                              {
                                                                  class: `hover:bg-transparent`,
                                                              },
                                                              {
                                                                  default: n(
                                                                      () => [
                                                                          f(
                                                                              u(
                                                                                  F,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-1.5 sm:px-4`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      n(
                                                                                          () => [
                                                                                              ...(a[9] ||=
                                                                                                  [
                                                                                                      h(
                                                                                                          `Name`,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          f(
                                                                              u(
                                                                                  F,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `hidden px-4 md:table-cell`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      n(
                                                                                          () => [
                                                                                              ...(a[10] ||=
                                                                                                  [
                                                                                                      h(
                                                                                                          ` Website `,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          f(
                                                                              u(
                                                                                  F,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-1.5 sm:px-4`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      n(
                                                                                          () => [
                                                                                              ...(a[11] ||=
                                                                                                  [
                                                                                                      h(
                                                                                                          ` Colors `,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          f(
                                                                              u(
                                                                                  F,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-1.5 sm:px-4`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      n(
                                                                                          () => [
                                                                                              ...(a[12] ||=
                                                                                                  [
                                                                                                      h(
                                                                                                          ` Status `,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          f(
                                                                              u(
                                                                                  F,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-1.5 text-right sm:px-4`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      n(
                                                                                          () => [
                                                                                              ...(a[13] ||=
                                                                                                  [
                                                                                                      h(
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
                                                  f(u(j), null, {
                                                      default: n(() => [
                                                          (b(!0),
                                                          y(
                                                              g,
                                                              null,
                                                              v(
                                                                  e.brands.data,
                                                                  (e) => (
                                                                      b(),
                                                                      o(
                                                                          u(L),
                                                                          {
                                                                              key: e.id,
                                                                              class: `border-border/50`,
                                                                          },
                                                                          {
                                                                              default:
                                                                                  n(
                                                                                      () => [
                                                                                          f(
                                                                                              u(
                                                                                                  M,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-2 py-3 text-sm font-medium sm:px-4`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      n(
                                                                                                          () => [
                                                                                                              d(
                                                                                                                  `div`,
                                                                                                                  ee,
                                                                                                                  [
                                                                                                                      e.logoHref
                                                                                                                          ? (b(),
                                                                                                                            y(
                                                                                                                                `img`,
                                                                                                                                {
                                                                                                                                    key: 0,
                                                                                                                                    src: e.logoHref,
                                                                                                                                    alt: ``,
                                                                                                                                    class: `size-8 rounded border border-border bg-white object-contain`,
                                                                                                                                },
                                                                                                                                null,
                                                                                                                                8,
                                                                                                                                te,
                                                                                                                            ))
                                                                                                                          : p(
                                                                                                                                ``,
                                                                                                                                !0,
                                                                                                                            ),
                                                                                                                      d(
                                                                                                                          `span`,
                                                                                                                          null,
                                                                                                                          x(
                                                                                                                              e.name,
                                                                                                                          ),
                                                                                                                          1,
                                                                                                                      ),
                                                                                                                  ],
                                                                                                              ),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1024,
                                                                                          ),
                                                                                          f(
                                                                                              u(
                                                                                                  M,
                                                                                              ),
                                                                                              {
                                                                                                  class: `hidden px-4 py-3 text-sm md:table-cell`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      n(
                                                                                                          () => [
                                                                                                              h(
                                                                                                                  x(
                                                                                                                      e.websiteUrl ??
                                                                                                                          `—`,
                                                                                                                  ),
                                                                                                                  1,
                                                                                                              ),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1024,
                                                                                          ),
                                                                                          f(
                                                                                              u(
                                                                                                  M,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-2 py-3 text-sm sm:px-4`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      n(
                                                                                                          () => [
                                                                                                              d(
                                                                                                                  `div`,
                                                                                                                  ne,
                                                                                                                  [
                                                                                                                      d(
                                                                                                                          `span`,
                                                                                                                          {
                                                                                                                              class: `size-5 rounded border border-border`,
                                                                                                                              style: s(
                                                                                                                                  {
                                                                                                                                      backgroundColor:
                                                                                                                                          e.primaryColor,
                                                                                                                                  },
                                                                                                                              ),
                                                                                                                              'aria-hidden': `true`,
                                                                                                                          },
                                                                                                                          null,
                                                                                                                          4,
                                                                                                                      ),
                                                                                                                      d(
                                                                                                                          `span`,
                                                                                                                          re,
                                                                                                                          x(
                                                                                                                              e.primaryColor,
                                                                                                                          ),
                                                                                                                          1,
                                                                                                                      ),
                                                                                                                      e.secondaryColor
                                                                                                                          ? (b(),
                                                                                                                            y(
                                                                                                                                g,
                                                                                                                                {
                                                                                                                                    key: 0,
                                                                                                                                },
                                                                                                                                [
                                                                                                                                    d(
                                                                                                                                        `span`,
                                                                                                                                        {
                                                                                                                                            class: `size-5 rounded border border-border`,
                                                                                                                                            style: s(
                                                                                                                                                {
                                                                                                                                                    backgroundColor:
                                                                                                                                                        e.secondaryColor,
                                                                                                                                                },
                                                                                                                                            ),
                                                                                                                                            'aria-hidden': `true`,
                                                                                                                                        },
                                                                                                                                        null,
                                                                                                                                        4,
                                                                                                                                    ),
                                                                                                                                    d(
                                                                                                                                        `span`,
                                                                                                                                        ie,
                                                                                                                                        x(
                                                                                                                                            e.secondaryColor,
                                                                                                                                        ),
                                                                                                                                        1,
                                                                                                                                    ),
                                                                                                                                ],
                                                                                                                                64,
                                                                                                                            ))
                                                                                                                          : p(
                                                                                                                                ``,
                                                                                                                                !0,
                                                                                                                            ),
                                                                                                                  ],
                                                                                                              ),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1024,
                                                                                          ),
                                                                                          f(
                                                                                              u(
                                                                                                  M,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-2 py-3 text-sm sm:px-4`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      n(
                                                                                                          () => [
                                                                                                              f(
                                                                                                                  u(
                                                                                                                      I,
                                                                                                                  ),
                                                                                                                  {
                                                                                                                      variant:
                                                                                                                          e.archived
                                                                                                                              ? `outline`
                                                                                                                              : `default`,
                                                                                                                  },
                                                                                                                  {
                                                                                                                      default:
                                                                                                                          n(
                                                                                                                              () => [
                                                                                                                                  h(
                                                                                                                                      x(
                                                                                                                                          e.archived
                                                                                                                                              ? `Archived`
                                                                                                                                              : `Active`,
                                                                                                                                      ),
                                                                                                                                      1,
                                                                                                                                  ),
                                                                                                                              ],
                                                                                                                          ),
                                                                                                                      _: 2,
                                                                                                                  },
                                                                                                                  1032,
                                                                                                                  [
                                                                                                                      `variant`,
                                                                                                                  ],
                                                                                                              ),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1024,
                                                                                          ),
                                                                                          f(
                                                                                              u(
                                                                                                  M,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-1.5 py-3 sm:px-4`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      n(
                                                                                                          () => [
                                                                                                              d(
                                                                                                                  `div`,
                                                                                                                  ae,
                                                                                                                  [
                                                                                                                      f(
                                                                                                                          u(
                                                                                                                              _,
                                                                                                                          ),
                                                                                                                          {
                                                                                                                              variant: `outline`,
                                                                                                                              size: `icon-sm`,
                                                                                                                              'as-child': ``,
                                                                                                                          },
                                                                                                                          {
                                                                                                                              default:
                                                                                                                                  n(
                                                                                                                                      () => [
                                                                                                                                          f(
                                                                                                                                              u(
                                                                                                                                                  m,
                                                                                                                                              ),
                                                                                                                                              {
                                                                                                                                                  href: u(
                                                                                                                                                      D,
                                                                                                                                                  )(
                                                                                                                                                      e.id,
                                                                                                                                                  ),
                                                                                                                                                  'aria-label': `Edit ${e.name}`,
                                                                                                                                                  title: `Edit`,
                                                                                                                                              },
                                                                                                                                              {
                                                                                                                                                  default:
                                                                                                                                                      n(
                                                                                                                                                          () => [
                                                                                                                                                              f(
                                                                                                                                                                  u(
                                                                                                                                                                      C,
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
                                                                                                                      e.archived
                                                                                                                          ? (b(),
                                                                                                                            o(
                                                                                                                                u(
                                                                                                                                    _,
                                                                                                                                ),
                                                                                                                                {
                                                                                                                                    key: 0,
                                                                                                                                    variant: `outline`,
                                                                                                                                    size: `icon-sm`,
                                                                                                                                    'aria-label': `Restore ${e.name}`,
                                                                                                                                    title: `Restore`,
                                                                                                                                    onClick:
                                                                                                                                        (
                                                                                                                                            t,
                                                                                                                                        ) =>
                                                                                                                                            V(
                                                                                                                                                e,
                                                                                                                                            ),
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    default:
                                                                                                                                        n(
                                                                                                                                            () => [
                                                                                                                                                f(
                                                                                                                                                    u(
                                                                                                                                                        J,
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
                                                                                                                            ))
                                                                                                                          : (b(),
                                                                                                                            o(
                                                                                                                                u(
                                                                                                                                    _,
                                                                                                                                ),
                                                                                                                                {
                                                                                                                                    key: 1,
                                                                                                                                    variant: `outline`,
                                                                                                                                    size: `icon-sm`,
                                                                                                                                    'aria-label': `Archive ${e.name}`,
                                                                                                                                    title: `Archive`,
                                                                                                                                    onClick:
                                                                                                                                        (
                                                                                                                                            t,
                                                                                                                                        ) =>
                                                                                                                                            O(
                                                                                                                                                e,
                                                                                                                                            ),
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    default:
                                                                                                                                        n(
                                                                                                                                            () => [
                                                                                                                                                f(
                                                                                                                                                    u(
                                                                                                                                                        Y,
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
                                                                                                                            )),
                                                                                                                  ],
                                                                                                              ),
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
                            l.value
                                ? (b(),
                                  o(
                                      X,
                                      {
                                          key: 2,
                                          open: S.value,
                                          'onUpdate:open': (a[2] ||= (e) =>
                                              (S.value = e)),
                                          name: l.value.name,
                                          'archived-href': u(A)(l.value.id).url,
                                      },
                                      null,
                                      8,
                                      [`open`, `name`, `archived-href`],
                                  ))
                                : p(``, !0),
                            e.brands.lastPage > 1
                                ? (b(),
                                  y(`nav`, oe, [
                                      f(
                                          u(_),
                                          {
                                              variant: `outline`,
                                              disabled: e.brands.page <= 1,
                                              onClick: (a[3] ||= (t) =>
                                                  H(e.brands.page - 1)),
                                          },
                                          {
                                              default: n(() => [
                                                  ...(a[14] ||= [
                                                      h(` Previous `, -1),
                                                  ]),
                                              ]),
                                              _: 1,
                                          },
                                          8,
                                          [`disabled`],
                                      ),
                                      d(
                                          `span`,
                                          se,
                                          ` Page ` +
                                              x(e.brands.page) +
                                              ` of ` +
                                              x(e.brands.lastPage),
                                          1,
                                      ),
                                      f(
                                          u(_),
                                          {
                                              variant: `outline`,
                                              disabled:
                                                  e.brands.page >=
                                                  e.brands.lastPage,
                                              onClick: (a[4] ||= (t) =>
                                                  H(e.brands.page + 1)),
                                          },
                                          {
                                              default: n(() => [
                                                  ...(a[15] ||= [
                                                      h(` Next `, -1),
                                                  ]),
                                              ]),
                                              _: 1,
                                          },
                                          8,
                                          [`disabled`],
                                      ),
                                  ]))
                                : p(``, !0),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { ce as default };
