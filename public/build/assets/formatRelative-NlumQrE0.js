var e = 3600,
    t = 24 * e;
function n(n, r) {
    if (!n) return `Never`;
    let i = Date.parse(n);
    if (Number.isNaN(i)) return `—`;
    let a = (r - i) / 1e3;
    if (a < 45) return `just now`;
    if (a < e) return `${Math.max(1, Math.floor(a / 60))} min ago`;
    if (a < t) {
        let t = Math.floor(a / e);
        return `${t} ${t === 1 ? `hour` : `hours`} ago`;
    }
    let o = Math.floor(a / t);
    return `${o} ${o === 1 ? `day` : `days`} ago`;
}
function r(e) {
    let t = e ? new Date(e) : null;
    return !t || Number.isNaN(t.getTime())
        ? `—`
        : new Intl.DateTimeFormat(`en-US`, {
              dateStyle: `medium`,
              timeZone: `UTC`,
          }).format(t);
}
function i(e, t) {
    let n = new Date(e);
    if (Number.isNaN(n.getTime())) return `—`;
    let r = (e) =>
        new Intl.DateTimeFormat(`en-US`, {
            dateStyle: `medium`,
            timeStyle: `medium`,
            timeZone: e,
        })
            .format(n)
            .replace(/ /g, ` `);
    if (t)
        try {
            return `${r(t)} (${t})`;
        } catch {}
    return `${r(`UTC`)} (UTC)`;
}
function a(e, t) {
    let n = e ? new Date(e) : null;
    if (!n || Number.isNaN(n.getTime())) return `—`;
    let r = (e) =>
        new Intl.DateTimeFormat(`en-US`, {
            dateStyle: `medium`,
            timeStyle: `short`,
            timeZone: e,
        })
            .format(n)
            .replace(/ /g, ` `);
    if (t)
        try {
            return r(t);
        } catch {}
    return r(`UTC`);
}
export { n as i, a as n, i as r, r as t };
