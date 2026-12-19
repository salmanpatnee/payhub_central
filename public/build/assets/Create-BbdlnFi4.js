import {
    Pn as e,
    Vt as t,
    at as n,
    d as r,
    f as i,
    gt as a,
    hr as o,
    it as s,
    mt as c,
    ot as l,
    p as u,
    pt as d,
    q as f,
    r as p,
    st as m,
    tn as h,
} from './wayfinder-CkT5m4Ms.js';
import { t as g } from './Label-BxdUhLkD.js';
import { t as _ } from './PasswordInput-B8PNDXZw.js';
import { t as v } from './Input-Dt5x7jbb.js';
import { d as y, o as b, r as x } from './app-CFodRobh.js';
import { t as S } from './PageHeader-CjPYCPzI.js';
import { t as C } from './InputError-Ci-3ueyE.js';
import { t as w } from './Spinner-Cv06nzmQ.js';
import { t as T } from './StaffController-Cx7FF5hV.js';
var E = { class: `mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6` },
    D = { class: `grid gap-2` },
    O = { class: `grid gap-2` },
    k = { class: `grid gap-2` },
    A = { class: `flex flex-wrap items-center gap-3` },
    j = a({
        layout: {
            breadcrumbs: [
                { title: `Dashboard`, href: y() },
                { title: `Staff`, href: b() },
                { title: `Add staff`, href: x() },
            ],
        },
        __name: `Create`,
        props: { passwordRules: {} },
        setup(a) {
            return (y, x) => (
                h(),
                m(
                    f,
                    null,
                    [
                        c(o(i), { title: `Add staff` }),
                        s(`div`, E, [
                            c(S, {
                                title: `Add staff`,
                                description: `Type a password and pass it to the person yourself. No email is sent.`,
                            }),
                            c(
                                o(r),
                                t(o(T).store.form(), {
                                    'reset-on-success': ``,
                                    'reset-on-error': [`password`],
                                    class: `max-w-xl space-y-6`,
                                }),
                                {
                                    default: e(
                                        ({ errors: t, processing: r }) => [
                                            s(`div`, D, [
                                                c(
                                                    o(g),
                                                    { for: `name` },
                                                    {
                                                        default: e(() => [
                                                            ...(x[0] ||= [
                                                                d(`Name`, -1),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                c(o(v), {
                                                    id: `name`,
                                                    name: `name`,
                                                    required: ``,
                                                    autofocus: ``,
                                                    maxlength: `255`,
                                                    autocomplete: `off`,
                                                }),
                                                c(
                                                    C,
                                                    { message: t.name },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            s(`div`, O, [
                                                c(
                                                    o(g),
                                                    { for: `email` },
                                                    {
                                                        default: e(() => [
                                                            ...(x[1] ||= [
                                                                d(`Email`, -1),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                c(o(v), {
                                                    id: `email`,
                                                    name: `email`,
                                                    type: `email`,
                                                    required: ``,
                                                    maxlength: `255`,
                                                    autocomplete: `off`,
                                                }),
                                                c(
                                                    C,
                                                    { message: t.email },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            s(`div`, k, [
                                                c(
                                                    o(g),
                                                    { for: `password` },
                                                    {
                                                        default: e(() => [
                                                            ...(x[2] ||= [
                                                                d(
                                                                    `Password`,
                                                                    -1,
                                                                ),
                                                            ]),
                                                        ]),
                                                        _: 1,
                                                    },
                                                ),
                                                c(
                                                    _,
                                                    {
                                                        id: `password`,
                                                        name: `password`,
                                                        required: ``,
                                                        autocomplete: `new-password`,
                                                        'data-1p-ignore': `true`,
                                                        'data-lpignore': `true`,
                                                        passwordrules:
                                                            a.passwordRules,
                                                    },
                                                    null,
                                                    8,
                                                    [`passwordrules`],
                                                ),
                                                c(
                                                    C,
                                                    { message: t.password },
                                                    null,
                                                    8,
                                                    [`message`],
                                                ),
                                            ]),
                                            s(`div`, A, [
                                                c(
                                                    o(p),
                                                    {
                                                        type: `submit`,
                                                        disabled: r,
                                                    },
                                                    {
                                                        default: e(() => [
                                                            r
                                                                ? (h(),
                                                                  n(o(w), {
                                                                      key: 0,
                                                                  }))
                                                                : l(``, !0),
                                                            (x[3] ||= d(
                                                                ` Add staff `,
                                                                -1,
                                                            )),
                                                        ]),
                                                        _: 2,
                                                    },
                                                    1032,
                                                    [`disabled`],
                                                ),
                                                c(
                                                    o(p),
                                                    {
                                                        variant: `outline`,
                                                        'as-child': ``,
                                                    },
                                                    {
                                                        default: e(() => [
                                                            c(
                                                                o(u),
                                                                {
                                                                    href: o(
                                                                        b,
                                                                    )(),
                                                                },
                                                                {
                                                                    default: e(
                                                                        () => [
                                                                            ...(x[4] ||=
                                                                                [
                                                                                    d(
                                                                                        `Cancel`,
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
                                        ],
                                    ),
                                    _: 1,
                                },
                                16,
                            ),
                        ]),
                    ],
                    64,
                )
            );
        },
    });
export { j as default };
