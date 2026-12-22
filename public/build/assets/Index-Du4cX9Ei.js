import {
    Cr as e,
    Ht as t,
    Pn as n,
    ar as r,
    at as i,
    f as a,
    gt as o,
    hr as s,
    it as c,
    mt as l,
    ot as u,
    p as d,
    pt as f,
    q as p,
    r as m,
    sn as h,
    st as g,
    tn as _,
    xr as v,
} from './wayfinder-CkT5m4Ms.js';
import { t as y } from './createLucideIcon-CkBIJ9Jv.js';
import { t as b } from './inbox-BRE-Yt-e.js';
import { t as x } from './pencil-gx26Viai.js';
import { t as S } from './trash-BIOzYxZI.js';
import { c as C, h as w, s as T } from './app-Dm5_cUp3.js';
import {
    a as E,
    i as D,
    n as O,
    o as k,
    r as A,
    s as j,
    t as M,
} from './TableRow-BmD8ouLp.js';
import { t as N } from './TableCaption-DB8rAnfK.js';
import { t as P } from './deploymentStatus-DAZueO0e.js';
import { t as F } from './EmptyState-BnSisYvS.js';
import { t as I } from './PageHeader-CjPYCPzI.js';
import { t as L } from './Spinner-DkFU0g0q.js';
import { t as R } from './RemoveDeploymentDialog-BwxaORcT.js';
var z = y({
        name: `pause`,
        size: 24,
        node: [
            [
                `rect`,
                {
                    x: `14`,
                    y: `3`,
                    width: `5`,
                    height: `18`,
                    rx: `1`,
                    key: `kaeet6`,
                },
            ],
            [
                `rect`,
                {
                    x: `5`,
                    y: `3`,
                    width: `5`,
                    height: `18`,
                    rx: `1`,
                    key: `1wsw3u`,
                },
            ],
        ],
    }),
    B = y({
        name: `play`,
        size: 24,
        node: [
            [
                `path`,
                {
                    d: `M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,
                    key: `10ikf1`,
                },
            ],
        ],
    }),
    V = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    H = {
        key: 1,
        class: `overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm`,
    },
    U = { class: `overflow-x-auto` },
    W = { key: 0, class: `text-xs text-muted-foreground` },
    G = { key: 1, class: `text-muted-foreground` },
    K = { class: `flex items-center justify-end gap-2` },
    q = o({
        layout: {
            breadcrumbs: [
                { title: `Dashboard`, href: w() },
                { title: `Deployments`, href: C() },
            ],
        },
        __name: `Index`,
        props: { deployments: {} },
        setup(o) {
            let y = r(null),
                C = r(!1),
                w = r(null);
            function q(e) {
                ((y.value = e), (C.value = !0));
            }
            function J() {
                e.reload({ only: [`deployments`] });
            }
            function Y(t) {
                e.patch(
                    t.activeHref,
                    { is_active: t.state === `paused` },
                    {
                        preserveState: !0,
                        preserveScroll: !0,
                        onStart: () => (w.value = t.id),
                        onHttpException: (e) => {
                            if (e.status === 404) return (J(), !1);
                        },
                        onFinish: () => (w.value = null),
                    },
                );
            }
            function X() {
                t(() => {
                    let e = document.querySelector(`h1`);
                    (e?.setAttribute(`tabindex`, `-1`), e?.focus());
                });
            }
            return (e, t) => (
                _(),
                g(
                    p,
                    null,
                    [
                        l(s(a), { title: `Deployments` }),
                        c(`div`, V, [
                            l(
                                I,
                                {
                                    title: `Deployments`,
                                    description: `Every PayHub deployment, with its status and the actions you can take.`,
                                },
                                {
                                    actions: n(() => [
                                        l(
                                            s(m),
                                            { 'as-child': `` },
                                            {
                                                default: n(() => [
                                                    l(
                                                        s(d),
                                                        { href: s(T)() },
                                                        {
                                                            default: n(() => [
                                                                ...(t[1] ||= [
                                                                    f(
                                                                        `Add deployment`,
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
                            o.deployments.length === 0
                                ? (_(),
                                  i(
                                      F,
                                      {
                                          key: 0,
                                          icon: s(b),
                                          title: `No deployments yet.`,
                                          description: `Add a PayHub deployment to start pulling its payment numbers.`,
                                      },
                                      {
                                          actions: n(() => [
                                              l(
                                                  s(m),
                                                  { 'as-child': `` },
                                                  {
                                                      default: n(() => [
                                                          l(
                                                              s(d),
                                                              { href: s(T)() },
                                                              {
                                                                  default: n(
                                                                      () => [
                                                                          ...(t[2] ||=
                                                                              [
                                                                                  f(
                                                                                      `Add deployment`,
                                                                                      -1,
                                                                                  ),
                                                                              ]),
                                                                      ],
                                                                  ),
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
                                      8,
                                      [`icon`],
                                  ))
                                : (_(),
                                  g(`section`, H, [
                                      c(`div`, U, [
                                          l(s(k), null, {
                                              default: n(() => [
                                                  l(
                                                      s(N),
                                                      { class: `sr-only` },
                                                      {
                                                          default: n(() => [
                                                              ...(t[3] ||= [
                                                                  f(
                                                                      ` Every deployment, by name. `,
                                                                      -1,
                                                                  ),
                                                              ]),
                                                          ]),
                                                          _: 1,
                                                      },
                                                  ),
                                                  l(s(O), null, {
                                                      default: n(() => [
                                                          l(
                                                              s(M),
                                                              {
                                                                  class: `hover:bg-transparent`,
                                                              },
                                                              {
                                                                  default: n(
                                                                      () => [
                                                                          l(
                                                                              s(
                                                                                  A,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-4`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      n(
                                                                                          () => [
                                                                                              ...(t[4] ||=
                                                                                                  [
                                                                                                      f(
                                                                                                          `Name`,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          l(
                                                                              s(
                                                                                  A,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-4`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      n(
                                                                                          () => [
                                                                                              ...(t[5] ||=
                                                                                                  [
                                                                                                      f(
                                                                                                          ` Status `,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          l(
                                                                              s(
                                                                                  A,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-4 text-right`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      n(
                                                                                          () => [
                                                                                              ...(t[6] ||=
                                                                                                  [
                                                                                                      f(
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
                                                  l(s(E), null, {
                                                      default: n(() => [
                                                          (_(!0),
                                                          g(
                                                              p,
                                                              null,
                                                              h(
                                                                  o.deployments,
                                                                  (e) => (
                                                                      _(),
                                                                      i(
                                                                          s(M),
                                                                          {
                                                                              key: e.id,
                                                                              class: `border-border/50`,
                                                                          },
                                                                          {
                                                                              default:
                                                                                  n(
                                                                                      () => [
                                                                                          l(
                                                                                              s(
                                                                                                  D,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-4 py-3`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      n(
                                                                                                          () => [
                                                                                                              l(
                                                                                                                  s(
                                                                                                                      d,
                                                                                                                  ),
                                                                                                                  {
                                                                                                                      href: e.href,
                                                                                                                      class: `text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none`,
                                                                                                                  },
                                                                                                                  {
                                                                                                                      default:
                                                                                                                          n(
                                                                                                                              () => [
                                                                                                                                  f(
                                                                                                                                      v(
                                                                                                                                          e.name,
                                                                                                                                      ),
                                                                                                                                      1,
                                                                                                                                  ),
                                                                                                                              ],
                                                                                                                          ),
                                                                                                                      _: 2,
                                                                                                                  },
                                                                                                                  1032,
                                                                                                                  [
                                                                                                                      `href`,
                                                                                                                  ],
                                                                                                              ),
                                                                                                              e.domain
                                                                                                                  ? (_(),
                                                                                                                    g(
                                                                                                                        `p`,
                                                                                                                        W,
                                                                                                                        v(
                                                                                                                            e.domain,
                                                                                                                        ),
                                                                                                                        1,
                                                                                                                    ))
                                                                                                                  : u(
                                                                                                                        ``,
                                                                                                                        !0,
                                                                                                                    ),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1024,
                                                                                          ),
                                                                                          l(
                                                                                              s(
                                                                                                  D,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-4 py-3 text-sm`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      n(
                                                                                                          () => [
                                                                                                              s(
                                                                                                                  P,
                                                                                                              )(
                                                                                                                  e.state,
                                                                                                              )
                                                                                                                  ? (_(),
                                                                                                                    i(
                                                                                                                        s(
                                                                                                                            j,
                                                                                                                        ),
                                                                                                                        {
                                                                                                                            key: 0,
                                                                                                                            variant:
                                                                                                                                s(
                                                                                                                                    P,
                                                                                                                                )(
                                                                                                                                    e.state,
                                                                                                                                )
                                                                                                                                    ?.variant,
                                                                                                                        },
                                                                                                                        {
                                                                                                                            default:
                                                                                                                                n(
                                                                                                                                    () => [
                                                                                                                                        f(
                                                                                                                                            v(
                                                                                                                                                s(
                                                                                                                                                    P,
                                                                                                                                                )(
                                                                                                                                                    e.state,
                                                                                                                                                )
                                                                                                                                                    ?.label,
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
                                                                                                                    ))
                                                                                                                  : (_(),
                                                                                                                    g(
                                                                                                                        `span`,
                                                                                                                        G,
                                                                                                                        ` Waiting for the first pull. `,
                                                                                                                    )),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1024,
                                                                                          ),
                                                                                          l(
                                                                                              s(
                                                                                                  D,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-4 py-3`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      n(
                                                                                                          () => [
                                                                                                              c(
                                                                                                                  `div`,
                                                                                                                  K,
                                                                                                                  [
                                                                                                                      l(
                                                                                                                          s(
                                                                                                                              m,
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
                                                                                                                                          l(
                                                                                                                                              s(
                                                                                                                                                  d,
                                                                                                                                              ),
                                                                                                                                              {
                                                                                                                                                  href: e.editHref,
                                                                                                                                                  'aria-label': `Edit ${e.name}`,
                                                                                                                                                  title: `Edit`,
                                                                                                                                              },
                                                                                                                                              {
                                                                                                                                                  default:
                                                                                                                                                      n(
                                                                                                                                                          () => [
                                                                                                                                                              l(
                                                                                                                                                                  s(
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
                                                                                                                      l(
                                                                                                                          s(
                                                                                                                              m,
                                                                                                                          ),
                                                                                                                          {
                                                                                                                              variant: `outline`,
                                                                                                                              size: `icon-sm`,
                                                                                                                              disabled:
                                                                                                                                  w.value ===
                                                                                                                                  e.id,
                                                                                                                              'aria-label': `${e.state === `paused` ? `Resume` : `Pause`} ${e.name}`,
                                                                                                                              title:
                                                                                                                                  e.state ===
                                                                                                                                  `paused`
                                                                                                                                      ? `Resume`
                                                                                                                                      : `Pause`,
                                                                                                                              onClick:
                                                                                                                                  (
                                                                                                                                      t,
                                                                                                                                  ) =>
                                                                                                                                      Y(
                                                                                                                                          e,
                                                                                                                                      ),
                                                                                                                          },
                                                                                                                          {
                                                                                                                              default:
                                                                                                                                  n(
                                                                                                                                      () => [
                                                                                                                                          w.value ===
                                                                                                                                          e.id
                                                                                                                                              ? (_(),
                                                                                                                                                i(
                                                                                                                                                    s(
                                                                                                                                                        L,
                                                                                                                                                    ),
                                                                                                                                                    {
                                                                                                                                                        key: 0,
                                                                                                                                                    },
                                                                                                                                                ))
                                                                                                                                              : e.state ===
                                                                                                                                                  `paused`
                                                                                                                                                ? (_(),
                                                                                                                                                  i(
                                                                                                                                                      s(
                                                                                                                                                          B,
                                                                                                                                                      ),
                                                                                                                                                      {
                                                                                                                                                          key: 1,
                                                                                                                                                      },
                                                                                                                                                  ))
                                                                                                                                                : (_(),
                                                                                                                                                  i(
                                                                                                                                                      s(
                                                                                                                                                          z,
                                                                                                                                                      ),
                                                                                                                                                      {
                                                                                                                                                          key: 2,
                                                                                                                                                      },
                                                                                                                                                  )),
                                                                                                                                      ],
                                                                                                                                  ),
                                                                                                                              _: 2,
                                                                                                                          },
                                                                                                                          1032,
                                                                                                                          [
                                                                                                                              `disabled`,
                                                                                                                              `aria-label`,
                                                                                                                              `title`,
                                                                                                                              `onClick`,
                                                                                                                          ],
                                                                                                                      ),
                                                                                                                      l(
                                                                                                                          s(
                                                                                                                              m,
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
                                                                                                                                      q(
                                                                                                                                          e,
                                                                                                                                      ),
                                                                                                                          },
                                                                                                                          {
                                                                                                                              default:
                                                                                                                                  n(
                                                                                                                                      () => [
                                                                                                                                          l(
                                                                                                                                              s(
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
                            y.value
                                ? (_(),
                                  i(
                                      R,
                                      {
                                          key: 2,
                                          open: C.value,
                                          'onUpdate:open': (t[0] ||= (e) =>
                                              (C.value = e)),
                                          name: y.value.name,
                                          'remove-href': y.value.href,
                                          onMissing: J,
                                          onRemoved: X,
                                      },
                                      null,
                                      8,
                                      [`open`, `name`, `remove-href`],
                                  ))
                                : u(``, !0),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { q as default };
