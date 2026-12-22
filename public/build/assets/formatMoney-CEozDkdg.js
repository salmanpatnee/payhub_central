function e(e, t) {
    let n = t.toUpperCase();
    if (typeof e != `number` || !Number.isSafeInteger(e))
        return { code: n, amount: `—` };
    let r = Math.abs(e).toString().padStart(3, `0`),
        i = r.slice(0, -2).replace(/\B(?=(\d{3})+$)/g, `,`),
        a = r.slice(-2);
    return { code: n, amount: `${e < 0 ? `-` : ``}${i}.${a}` };
}
export { e as t };
