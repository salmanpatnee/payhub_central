import { a as e } from './Presence-bpsgShXE.js';
import {
    B as t,
    Cr as n,
    Ht as r,
    Pn as i,
    V as a,
    Vt as o,
    ar as s,
    at as c,
    cn as l,
    f as u,
    fr as d,
    gt as f,
    hr as p,
    i as m,
    it as h,
    mt as g,
    ot as _,
    p as v,
    pt as y,
    q as b,
    r as x,
    rt as S,
    s as C,
    sn as w,
    st as T,
    tn as E,
    xr as D,
} from './wayfinder-CkT5m4Ms.js';
import { s as O, t as k } from './useForwardExpose-BRQ1xbkl.js';
import { t as A } from './useForwardPropsEmits-DkjsKK2s.js';
import { n as j, r as M, t as N } from './VisuallyHiddenInput-BcXObtEc.js';
import { t as ee } from './inbox-BRE-Yt-e.js';
import { t as P } from './pencil-gx26Viai.js';
import { t as F } from './trash-BIOzYxZI.js';
import { s as I } from './shared-DvgdDRCz.js';
import { c as L, h as R, s as z } from './app-QQDliPhS.js';
import {
    a as B,
    i as V,
    n as H,
    o as U,
    r as W,
    s as G,
    t as K,
} from './TableRow-BmD8ouLp.js';
import { t as q } from './TableCaption-DB8rAnfK.js';
import { t as J } from './deploymentStatus-BbhVOOJu.js';
import { t as Y } from './EmptyState-BnSisYvS.js';
import { t as X } from './PageHeader-CjPYCPzI.js';
import { t as Z } from './RemoveDeploymentDialog-iJT5Ux5E.js';
var [Q, te] = e(`SwitchRoot`),
    ne = f({
        inheritAttrs: !1,
        __name: `SwitchRoot`,
        props: {
            defaultValue: { type: null, required: !1 },
            modelValue: { type: null, required: !1, default: void 0 },
            disabled: { type: Boolean, required: !1 },
            id: { type: String, required: !1 },
            value: { type: String, required: !1, default: `on` },
            trueValue: { type: null, required: !1, default: () => !0 },
            falseValue: { type: null, required: !1, default: () => !1 },
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `button` },
            name: { type: String, required: !1 },
            required: { type: Boolean, required: !1 },
        },
        emits: [`update:modelValue`],
        setup(e, { emit: n }) {
            let r = e,
                s = n,
                { disabled: u } = d(r),
                f = O(r, `modelValue`, s, {
                    defaultValue: r.defaultValue ?? r.falseValue,
                    passive: r.modelValue === void 0,
                }),
                h = S(() => f.value === r.trueValue);
            function v() {
                u.value || (f.value = h.value ? r.falseValue : r.trueValue);
            }
            let { forwardRef: y, currentElement: x } = k(),
                C = M(x),
                w = j(),
                D = S(() =>
                    r.id && x.value
                        ? document.querySelector(`[for="${r.id}"]`)?.innerText
                        : void 0,
                );
            return (
                te({ checked: h, toggleCheck: v, disabled: u }),
                (n, r) => (
                    E(),
                    T(
                        b,
                        null,
                        [
                            g(
                                p(m),
                                o(
                                    {
                                        id: e.id,
                                        ref: p(y),
                                        role: `switch`,
                                        type:
                                            e.as === `button`
                                                ? `button`
                                                : void 0,
                                        value: e.value,
                                        'aria-label':
                                            n.$attrs[`aria-label`] || D.value,
                                        'aria-checked': h.value,
                                        'aria-required': e.required,
                                        'data-state': h.value
                                            ? `checked`
                                            : `unchecked`,
                                        'data-disabled': p(u) ? `` : void 0,
                                        'as-child': e.asChild,
                                        as: e.as,
                                        disabled: p(u),
                                    },
                                    { ...p(w), ...n.$attrs },
                                    {
                                        onClick: v,
                                        onKeydown: t(a(v, [`prevent`]), [
                                            `enter`,
                                        ]),
                                    },
                                ),
                                {
                                    default: i(() => [
                                        l(n.$slots, `default`, {
                                            modelValue: p(f),
                                            checked: h.value,
                                        }),
                                    ]),
                                    _: 3,
                                },
                                16,
                                [
                                    `id`,
                                    `type`,
                                    `value`,
                                    `aria-label`,
                                    `aria-checked`,
                                    `aria-required`,
                                    `data-state`,
                                    `data-disabled`,
                                    `as-child`,
                                    `as`,
                                    `disabled`,
                                    `onKeydown`,
                                ],
                            ),
                            p(C) && e.name
                                ? (E(),
                                  c(
                                      p(N),
                                      o(
                                          {
                                              key: 0,
                                              type: `checkbox`,
                                              name: e.name,
                                              disabled: p(u),
                                              required: e.required,
                                              value: e.value,
                                              checked: h.value,
                                          },
                                          p(w),
                                      ),
                                      null,
                                      16,
                                      [
                                          `name`,
                                          `disabled`,
                                          `required`,
                                          `value`,
                                          `checked`,
                                      ],
                                  ))
                                : _(`v-if`, !0),
                        ],
                        64,
                    )
                )
            );
        },
    }),
    re = f({
        __name: `SwitchThumb`,
        props: {
            asChild: { type: Boolean, required: !1 },
            as: { type: null, required: !1, default: `span` },
        },
        setup(e) {
            let t = Q();
            return (
                k(),
                (n, r) => (
                    E(),
                    c(
                        p(m),
                        {
                            'data-state': p(t).checked.value
                                ? `checked`
                                : `unchecked`,
                            'data-disabled': p(t).disabled.value ? `` : void 0,
                            'as-child': e.asChild,
                            as: e.as,
                        },
                        { default: i(() => [l(n.$slots, `default`)]), _: 3 },
                        8,
                        [`data-state`, `data-disabled`, `as-child`, `as`],
                    )
                )
            );
        },
    }),
    ie = f({
        __name: `Switch`,
        props: {
            defaultValue: {},
            modelValue: {},
            disabled: { type: Boolean },
            id: {},
            value: {},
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
                a = I(n, `class`),
                s = A(a, r);
            return (e, t) => (
                E(),
                c(
                    p(ne),
                    o({ 'data-slot': `switch` }, p(s), {
                        class: p(C)(
                            `peer inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-transparent bg-input shadow-xs transition-colors outline-none data-[state=checked]:bg-primary focus-visible:ring-ring focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50`,
                            n.class,
                        ),
                    }),
                    {
                        default: i(() => [
                            g(p(re), {
                                'data-slot': `switch-thumb`,
                                class: `bg-background pointer-events-none block size-4 rounded-full transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0`,
                            }),
                        ]),
                        _: 1,
                    },
                    16,
                    [`class`],
                )
            );
        },
    }),
    ae = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    oe = {
        key: 1,
        class: `overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm`,
    },
    $ = { class: `overflow-x-auto` },
    se = { key: 0, class: `text-xs text-muted-foreground` },
    ce = { key: 1, class: `text-muted-foreground` },
    le = { class: `flex items-center gap-2` },
    ue = { class: `text-sm text-muted-foreground` },
    de = { class: `flex items-center justify-end gap-2` },
    fe = f({
        layout: {
            breadcrumbs: [
                { title: `Dashboard`, href: R() },
                { title: `Deployments`, href: L() },
            ],
        },
        __name: `Index`,
        props: { deployments: {} },
        setup(e) {
            let t = s(null),
                a = s(!1),
                o = s(null);
            function l(e) {
                ((t.value = e), (a.value = !0));
            }
            function d() {
                n.reload({ only: [`deployments`] });
            }
            function f(e, t) {
                n.patch(
                    e.activeHref,
                    { is_active: t },
                    {
                        preserveState: !0,
                        preserveScroll: !0,
                        onStart: () => (o.value = e.id),
                        onHttpException: (e) => {
                            if (e.status === 404) return (d(), !1);
                        },
                        onFinish: () => (o.value = null),
                    },
                );
            }
            function m() {
                r(() => {
                    let e = document.querySelector(`h1`);
                    (e?.setAttribute(`tabindex`, `-1`), e?.focus());
                });
            }
            return (n, r) => (
                E(),
                T(
                    b,
                    null,
                    [
                        g(p(u), { title: `Deployments` }),
                        h(`div`, ae, [
                            g(
                                X,
                                {
                                    title: `Deployments`,
                                    description: `Every PayHub deployment, with its status and the actions you can take.`,
                                },
                                {
                                    actions: i(() => [
                                        g(
                                            p(x),
                                            { 'as-child': `` },
                                            {
                                                default: i(() => [
                                                    g(
                                                        p(v),
                                                        { href: p(z)() },
                                                        {
                                                            default: i(() => [
                                                                ...(r[1] ||= [
                                                                    y(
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
                            e.deployments.length === 0
                                ? (E(),
                                  c(
                                      Y,
                                      {
                                          key: 0,
                                          icon: p(ee),
                                          title: `No deployments yet.`,
                                          description: `Add a PayHub deployment to start pulling its payment numbers.`,
                                      },
                                      {
                                          actions: i(() => [
                                              g(
                                                  p(x),
                                                  { 'as-child': `` },
                                                  {
                                                      default: i(() => [
                                                          g(
                                                              p(v),
                                                              { href: p(z)() },
                                                              {
                                                                  default: i(
                                                                      () => [
                                                                          ...(r[2] ||=
                                                                              [
                                                                                  y(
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
                                : (E(),
                                  T(`section`, oe, [
                                      h(`div`, $, [
                                          g(p(U), null, {
                                              default: i(() => [
                                                  g(
                                                      p(q),
                                                      { class: `sr-only` },
                                                      {
                                                          default: i(() => [
                                                              ...(r[3] ||= [
                                                                  y(
                                                                      ` Every deployment, by name. `,
                                                                      -1,
                                                                  ),
                                                              ]),
                                                          ]),
                                                          _: 1,
                                                      },
                                                  ),
                                                  g(p(H), null, {
                                                      default: i(() => [
                                                          g(
                                                              p(K),
                                                              {
                                                                  class: `hover:bg-transparent`,
                                                              },
                                                              {
                                                                  default: i(
                                                                      () => [
                                                                          g(
                                                                              p(
                                                                                  W,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-4`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      i(
                                                                                          () => [
                                                                                              ...(r[4] ||=
                                                                                                  [
                                                                                                      y(
                                                                                                          `Name`,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          g(
                                                                              p(
                                                                                  W,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-4`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      i(
                                                                                          () => [
                                                                                              ...(r[5] ||=
                                                                                                  [
                                                                                                      y(
                                                                                                          ` Status `,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          g(
                                                                              p(
                                                                                  W,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-4`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      i(
                                                                                          () => [
                                                                                              ...(r[6] ||=
                                                                                                  [
                                                                                                      y(
                                                                                                          ` Active `,
                                                                                                          -1,
                                                                                                      ),
                                                                                                  ]),
                                                                                          ],
                                                                                      ),
                                                                                  _: 1,
                                                                              },
                                                                          ),
                                                                          g(
                                                                              p(
                                                                                  W,
                                                                              ),
                                                                              {
                                                                                  scope: `col`,
                                                                                  class: `px-4 text-right`,
                                                                              },
                                                                              {
                                                                                  default:
                                                                                      i(
                                                                                          () => [
                                                                                              ...(r[7] ||=
                                                                                                  [
                                                                                                      y(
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
                                                  g(p(B), null, {
                                                      default: i(() => [
                                                          (E(!0),
                                                          T(
                                                              b,
                                                              null,
                                                              w(
                                                                  e.deployments,
                                                                  (e) => (
                                                                      E(),
                                                                      c(
                                                                          p(K),
                                                                          {
                                                                              key: e.id,
                                                                              class: `border-border/50`,
                                                                          },
                                                                          {
                                                                              default:
                                                                                  i(
                                                                                      () => [
                                                                                          g(
                                                                                              p(
                                                                                                  V,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-4 py-3`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      i(
                                                                                                          () => [
                                                                                                              g(
                                                                                                                  p(
                                                                                                                      v,
                                                                                                                  ),
                                                                                                                  {
                                                                                                                      href: e.href,
                                                                                                                      class: `text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:outline-none`,
                                                                                                                  },
                                                                                                                  {
                                                                                                                      default:
                                                                                                                          i(
                                                                                                                              () => [
                                                                                                                                  y(
                                                                                                                                      D(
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
                                                                                                                  ? (E(),
                                                                                                                    T(
                                                                                                                        `p`,
                                                                                                                        se,
                                                                                                                        D(
                                                                                                                            e.domain,
                                                                                                                        ),
                                                                                                                        1,
                                                                                                                    ))
                                                                                                                  : _(
                                                                                                                        ``,
                                                                                                                        !0,
                                                                                                                    ),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1024,
                                                                                          ),
                                                                                          g(
                                                                                              p(
                                                                                                  V,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-4 py-3 text-sm`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      i(
                                                                                                          () => [
                                                                                                              p(
                                                                                                                  J,
                                                                                                              )(
                                                                                                                  e.state,
                                                                                                              )
                                                                                                                  ? (E(),
                                                                                                                    c(
                                                                                                                        p(
                                                                                                                            G,
                                                                                                                        ),
                                                                                                                        {
                                                                                                                            key: 0,
                                                                                                                            variant:
                                                                                                                                p(
                                                                                                                                    J,
                                                                                                                                )(
                                                                                                                                    e.state,
                                                                                                                                )
                                                                                                                                    ?.variant,
                                                                                                                        },
                                                                                                                        {
                                                                                                                            default:
                                                                                                                                i(
                                                                                                                                    () => [
                                                                                                                                        y(
                                                                                                                                            D(
                                                                                                                                                p(
                                                                                                                                                    J,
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
                                                                                                                  : (E(),
                                                                                                                    T(
                                                                                                                        `span`,
                                                                                                                        ce,
                                                                                                                        ` Waiting for the first pull. `,
                                                                                                                    )),
                                                                                                          ],
                                                                                                      ),
                                                                                                  _: 2,
                                                                                              },
                                                                                              1024,
                                                                                          ),
                                                                                          g(
                                                                                              p(
                                                                                                  V,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-4 py-3`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      i(
                                                                                                          () => [
                                                                                                              h(
                                                                                                                  `div`,
                                                                                                                  le,
                                                                                                                  [
                                                                                                                      g(
                                                                                                                          p(
                                                                                                                              ie,
                                                                                                                          ),
                                                                                                                          {
                                                                                                                              'model-value':
                                                                                                                                  e.state !==
                                                                                                                                  `paused`,
                                                                                                                              disabled:
                                                                                                                                  o.value ===
                                                                                                                                  e.id,
                                                                                                                              'aria-label': `${e.name} active`,
                                                                                                                              'onUpdate:modelValue':
                                                                                                                                  (
                                                                                                                                      t,
                                                                                                                                  ) =>
                                                                                                                                      f(
                                                                                                                                          e,
                                                                                                                                          t,
                                                                                                                                      ),
                                                                                                                          },
                                                                                                                          null,
                                                                                                                          8,
                                                                                                                          [
                                                                                                                              `model-value`,
                                                                                                                              `disabled`,
                                                                                                                              `aria-label`,
                                                                                                                              `onUpdate:modelValue`,
                                                                                                                          ],
                                                                                                                      ),
                                                                                                                      h(
                                                                                                                          `span`,
                                                                                                                          ue,
                                                                                                                          D(
                                                                                                                              e.state ===
                                                                                                                                  `paused`
                                                                                                                                  ? `Inactive`
                                                                                                                                  : `Active`,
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
                                                                                          g(
                                                                                              p(
                                                                                                  V,
                                                                                              ),
                                                                                              {
                                                                                                  class: `px-4 py-3`,
                                                                                              },
                                                                                              {
                                                                                                  default:
                                                                                                      i(
                                                                                                          () => [
                                                                                                              h(
                                                                                                                  `div`,
                                                                                                                  de,
                                                                                                                  [
                                                                                                                      g(
                                                                                                                          p(
                                                                                                                              x,
                                                                                                                          ),
                                                                                                                          {
                                                                                                                              variant: `outline`,
                                                                                                                              size: `icon-sm`,
                                                                                                                              'as-child': ``,
                                                                                                                          },
                                                                                                                          {
                                                                                                                              default:
                                                                                                                                  i(
                                                                                                                                      () => [
                                                                                                                                          g(
                                                                                                                                              p(
                                                                                                                                                  v,
                                                                                                                                              ),
                                                                                                                                              {
                                                                                                                                                  href: e.editHref,
                                                                                                                                                  'aria-label': `Edit ${e.name}`,
                                                                                                                                                  title: `Edit`,
                                                                                                                                              },
                                                                                                                                              {
                                                                                                                                                  default:
                                                                                                                                                      i(
                                                                                                                                                          () => [
                                                                                                                                                              g(
                                                                                                                                                                  p(
                                                                                                                                                                      P,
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
                                                                                                                      g(
                                                                                                                          p(
                                                                                                                              x,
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
                                                                                                                                      l(
                                                                                                                                          e,
                                                                                                                                      ),
                                                                                                                          },
                                                                                                                          {
                                                                                                                              default:
                                                                                                                                  i(
                                                                                                                                      () => [
                                                                                                                                          g(
                                                                                                                                              p(
                                                                                                                                                  F,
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
                            t.value
                                ? (E(),
                                  c(
                                      Z,
                                      {
                                          key: 2,
                                          open: a.value,
                                          'onUpdate:open': (r[0] ||= (e) =>
                                              (a.value = e)),
                                          name: t.value.name,
                                          'remove-href': t.value.href,
                                          onMissing: d,
                                          onRemoved: m,
                                      },
                                      null,
                                      8,
                                      [`open`, `name`, `remove-href`],
                                  ))
                                : _(``, !0),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { fe as default };
