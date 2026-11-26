/* core.js: complex arithmetic, a small expression parser, and numerical tools.
   Complex numbers are plain two-element arrays [re, im]. */
(function () {
  'use strict';
  const TAU = 2 * Math.PI;

  const C = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
    mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    div: (a, b) => {
      const d = b[0] * b[0] + b[1] * b[1];
      return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
    },
    sc: (a, s) => [a[0] * s, a[1] * s],
    neg: a => [-a[0], -a[1]],
    conj: a => [a[0], -a[1]],
    inv: a => { const d = a[0] * a[0] + a[1] * a[1]; return [a[0] / d, -a[1] / d]; },
    abs: a => Math.hypot(a[0], a[1]),
    abs2: a => a[0] * a[0] + a[1] * a[1],
    arg: a => Math.atan2(a[1], a[0]),
    polar: (r, t) => [r * Math.cos(t), r * Math.sin(t)],
    dist: (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]),
    lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
    exp: a => { const r = Math.exp(a[0]); return [r * Math.cos(a[1]), r * Math.sin(a[1])]; },
    log: a => [Math.log(Math.hypot(a[0], a[1])), Math.atan2(a[1], a[0])],
    sqrt: a => {
      const r = Math.hypot(a[0], a[1]);
      const s = Math.sqrt((r + Math.abs(a[0])) / 2);
      if (s === 0) return [0, 0];
      const t = a[1] / (2 * s);
      return a[0] >= 0 ? [s, t] : [Math.abs(t), a[1] >= 0 ? s : -s];
    },
    powi: (a, n) => {
      const negative = n < 0; n = Math.abs(n);
      let r = [1, 0], b = a;
      while (n > 0) { if (n & 1) r = C.mul(r, b); b = C.mul(b, b); n >>= 1; }
      return negative ? C.inv(r) : r;
    },
    pow: (a, b) => {
      if (b[1] === 0 && Number.isInteger(b[0]) && Math.abs(b[0]) <= 64) return C.powi(a, b[0]);
      if (a[0] === 0 && a[1] === 0) return [0, 0];
      return C.exp(C.mul(b, C.log(a)));
    },
    sin: a => [Math.sin(a[0]) * Math.cosh(a[1]), Math.cos(a[0]) * Math.sinh(a[1])],
    cos: a => [Math.cos(a[0]) * Math.cosh(a[1]), -Math.sin(a[0]) * Math.sinh(a[1])],
    sinh: a => [Math.sinh(a[0]) * Math.cos(a[1]), Math.cosh(a[0]) * Math.sin(a[1])],
    cosh: a => [Math.cosh(a[0]) * Math.cos(a[1]), Math.sinh(a[0]) * Math.sin(a[1])],
    tan: a => C.div(C.sin(a), C.cos(a)),
    tanh: a => C.div(C.sinh(a), C.cosh(a)),
    /* numerical complex derivative (valid when f is holomorphic near z) */
    d: (f, z, h) => { h = h || 1e-5; return C.sc(C.sub(f([z[0] + h, z[1]]), f([z[0] - h, z[1]])), 1 / (2 * h)); }
  };

  /* ---------- formatting ---------- */
  function fmt(x, d) {
    if (d == null) d = 3;
    if (!isFinite(x)) return isNaN(x) ? '—' : (x > 0 ? '∞' : '−∞');
    let s = x.toFixed(d);
    if (parseFloat(s) === 0) s = (0).toFixed(d);
    return s.replace('-', '−');
  }
  function fz(z, d) {
    if (d == null) d = 3;
    if (!isFinite(z[0]) || !isFinite(z[1])) return '∞';
    const im = fmt(Math.abs(z[1]), d);
    const sign = (z[1] < 0 && parseFloat(im) !== 0) ? '−' : '+';
    return fmt(z[0], d) + ' ' + sign + ' ' + im + '<i>i</i>';
  }
  function fsci(x) {
    if (x === 0) return '0';
    if (!isFinite(x)) return '∞';
    const a = Math.abs(x);
    if (a >= 0.001 && a < 10000) return fmt(x, a < 0.1 ? 4 : 3);
    const e = Math.floor(Math.log10(a));
    return fmt(x / Math.pow(10, e), 2) + '·10<sup>' + String(e).replace('-', '−') + '</sup>';
  }

  /* ---------- expression parser: text -> function of z ---------- */
  const FUN = {
    exp: C.exp, log: C.log, ln: C.log, sqrt: C.sqrt, sin: C.sin, cos: C.cos, tan: C.tan,
    sinh: C.sinh, cosh: C.cosh, tanh: C.tanh, conj: C.conj,
    abs: z => [C.abs(z), 0], re: z => [z[0], 0], im: z => [z[1], 0], arg: z => [C.arg(z), 0]
  };
  const NAMES = ['sinh', 'cosh', 'tanh', 'sqrt', 'conj', 'exp', 'log', 'sin', 'cos', 'tan', 'abs', 'arg', 'ln', 're', 'im', 'pi', 'z', 'i', 'e'];

  function tokenize(src) {
    const s = String(src).replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/π/g, 'pi').replace(/\*\*/g, '^');
    const out = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/[0-9.]/.test(ch)) {
        const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
        if (!m) throw new Error('bad number');
        out.push({ t: 'n', v: parseFloat(m[1]) }); i += m[1].length; continue;
      }
      if (/[A-Za-z]/.test(ch)) {
        let word = /^[A-Za-z]+/.exec(s.slice(i))[0].toLowerCase();
        i += word.length;
        while (word.length) {
          const nm = NAMES.find(n => word.startsWith(n));
          if (!nm) throw new Error('unknown name “' + word + '”');
          out.push({ t: 'id', v: nm }); word = word.slice(nm.length);
        }
        continue;
      }
      if ('+-*/^()'.includes(ch)) { out.push({ t: ch }); i++; continue; }
      throw new Error('unexpected “' + ch + '”');
    }
    return out;
  }

  function compile(src) {
    const tk = tokenize(src);
    if (!tk.length) throw new Error('empty expression');
    let p = 0;
    const eat = t => { if (tk[p] && tk[p].t === t) { p++; return true; } return false; };
    function expr() {
      let a = term();
      for (;;) {
        if (eat('+')) { const b = term(), a0 = a; a = z => C.add(a0(z), b(z)); }
        else if (eat('-')) { const b = term(), a0 = a; a = z => C.sub(a0(z), b(z)); }
        else return a;
      }
    }
    function term() {
      let a = unary();
      for (;;) {
        const t = tk[p];
        if (!t) return a;
        if (eat('*')) { const b = unary(), a0 = a; a = z => C.mul(a0(z), b(z)); }
        else if (eat('/')) { const b = unary(), a0 = a; a = z => C.div(a0(z), b(z)); }
        else if (t.t === 'n' || t.t === 'id' || t.t === '(') { const b = power(), a0 = a; a = z => C.mul(a0(z), b(z)); }
        else return a;
      }
    }
    function unary() {
      if (eat('-')) { const a = unary(); return z => C.neg(a(z)); }
      if (eat('+')) return unary();
      return power();
    }
    function power() {
      const b = primary();
      if (eat('^')) { const e = unary(); return z => C.pow(b(z), e(z)); }
      return b;
    }
    function primary() {
      const t = tk[p++];
      if (!t) throw new Error('expression ends too early');
      if (t.t === 'n') { const v = [t.v, 0]; return () => v; }
      if (t.t === '(') { const a = expr(); if (!eat(')')) throw new Error('missing )'); return a; }
      if (t.t === 'id') {
        if (t.v === 'z') return z => z;
        if (t.v === 'i') return () => [0, 1];
        if (t.v === 'pi') return () => [Math.PI, 0];
        if (t.v === 'e') return () => [Math.E, 0];
        const fn = FUN[t.v];
        if (!eat('(')) throw new Error(t.v + ' needs parentheses, e.g. ' + t.v + '(z)');
        const a = expr();
        if (!eat(')')) throw new Error('missing )');
        return z => fn(a(z));
      }
      throw new Error('unexpected “' + t.t + '”');
    }
    const f = expr();
    if (p < tk.length) throw new Error('unexpected “' + (tk[p].v != null ? tk[p].v : tk[p].t) + '”');
    return f;
  }

  /* ---------- integration ---------- */
  const GX = [0, -0.5384693101056831, 0.5384693101056831, -0.9061798459386640, 0.9061798459386640];
  const GW = [0.5688888888888889, 0.4786286704993665, 0.4786286704993665, 0.2369268850561891, 0.2369268850561891];

  /* integral of f along the straight segment a -> b, m Gauss panels */
  function segInt(f, a, b, m) {
    m = m || 8;
    const dx = (b[0] - a[0]) / m, dy = (b[1] - a[1]) / m;
    let sr = 0, si = 0;
    for (let k = 0; k < m; k++) {
      const cx = a[0] + dx * (k + 0.5), cy = a[1] + dy * (k + 0.5);
      let pr = 0, pi = 0;
      for (let j = 0; j < 5; j++) {
        const t = GX[j] / 2, v = f([cx + dx * t, cy + dy * t]);
        pr += GW[j] * v[0]; pi += GW[j] * v[1];
      }
      pr /= 2; pi /= 2;
      sr += pr * dx - pi * dy; si += pr * dy + pi * dx;
    }
    return [sr, si];
  }
  /* integral along a polyline (closed if `closed`) */
  function polyInt(f, pts, closed, m) {
    let s = [0, 0];
    const n = pts.length;
    for (let k = 0; k < (closed ? n : n - 1); k++) s = C.add(s, segInt(f, pts[k], pts[(k + 1) % n], m));
    return s;
  }
  /* integral along a smooth parametrised curve z(t), t in [t0, t1] */
  function curveInt(f, zt, t0, t1, m) {
    m = m || 64;
    const h = (t1 - t0) / m, e = Math.abs(h) * 1e-4 || 1e-7;
    let sr = 0, si = 0;
    for (let k = 0; k < m; k++) {
      const c = t0 + h * (k + 0.5);
      for (let j = 0; j < 5; j++) {
        const t = c + h * GX[j] / 2;
        const z = zt(t), zp = zt(t + e), zm = zt(t - e);
        const dzr = (zp[0] - zm[0]) / (2 * e), dzi = (zp[1] - zm[1]) / (2 * e);
        const v = f(z), w = GW[j] * h / 2;
        sr += w * (v[0] * dzr - v[1] * dzi); si += w * (v[0] * dzi + v[1] * dzr);
      }
    }
    return [sr, si];
  }
  /* integral over the positively oriented circle |z - c| = r (trapezoid rule, spectrally accurate) */
  function circInt(f, c, r, n) {
    n = n || 256;
    let sr = 0, si = 0;
    for (let k = 0; k < n; k++) {
      const th = TAU * k / n, cs = Math.cos(th), sn = Math.sin(th);
      const v = f([c[0] + r * cs, c[1] + r * sn]);
      const dr = -r * sn, di = r * cs;
      sr += v[0] * dr - v[1] * di; si += v[0] * di + v[1] * dr;
    }
    return [sr * TAU / n, si * TAU / n];
  }
  /* winding number of the closed polyline pts about w */
  function winding(pts, w) {
    let tot = 0;
    const n = pts.length;
    for (let k = 0; k < n; k++) {
      const a = pts[k], b = pts[(k + 1) % n];
      const ax = a[0] - w[0], ay = a[1] - w[1], bx = b[0] - w[0], by = b[1] - w[1];
      tot += Math.atan2(ax * by - ay * bx, ax * bx + ay * by);
    }
    return tot / TAU;
  }
  /* double-exponential quadrature on (a,b) for integrands with integrable endpoint singularities.
     g(x, da, db) receives accurate distances da = x-a, db = b-x. */
  function deInt(g, a, b) {
    const L = b - a, h = 1 / 16;
    let s = 0;
    for (let k = -64; k <= 64; k++) {
      const t = k * h, u = (Math.PI / 2) * Math.sinh(t);
      if (Math.abs(u) > 340) continue;
      const da = L / (1 + Math.exp(-2 * u)), db = L / (1 + Math.exp(2 * u));
      const ch = Math.cosh(u);
      const w = (L / 2) * (Math.PI / 2) * Math.cosh(t) / (ch * ch);
      if (w === 0 || da === 0 || db === 0) continue;
      const v = g(a + da, da, db);
      if (isFinite(v)) s += w * v;
    }
    return s * h;
  }

  /* ---------- elliptic functions ---------- */
  function agm(a, b) { for (let i = 0; i < 40 && Math.abs(a - b) > 1e-15 * a; i++) { const t = (a + b) / 2; b = Math.sqrt(a * b); a = t; } return a; }
  function ellipK(k) { return Math.PI / (2 * agm(1, Math.sqrt(1 - k * k))); }
  /* real Jacobi functions sn, cn, dn with parameter m = k^2 */
  function ellipj(u, m) {
    if (m < 1e-12) return [Math.sin(u), Math.cos(u), 1];
    if (m > 1 - 1e-12) { const s = 1 / Math.cosh(u); return [Math.tanh(u), s, s]; }
    const a = [1], c = [Math.sqrt(m)];
    let b = Math.sqrt(1 - m), n = 0;
    while (Math.abs(c[n]) > 1e-15 && n < 24) {
      const an = (a[n] + b) / 2;
      c.push((a[n] - b) / 2); b = Math.sqrt(a[n] * b); a.push(an); n++;
    }
    let phi = Math.pow(2, n) * a[n] * u;
    for (let k = n; k > 0; k--) phi = (phi + Math.asin(c[k] * Math.sin(phi) / a[k])) / 2;
    const sn = Math.sin(phi);
    return [sn, Math.cos(phi), Math.sqrt(1 - m * sn * sn)];
  }
  /* complex sn(z | k) */
  function sn(z, k) {
    const m = k * k;
    const [s, c, d] = ellipj(z[0], m), [s1, c1, d1] = ellipj(z[1], 1 - m);
    const den = c1 * c1 + m * s * s * s1 * s1;
    return [s * d1 / den, c * d * s1 * c1 / den];
  }

  function niceStep(v) {
    const p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  window.CA = Object.assign(window.CA || {}, {
    C, TAU, fmt, fz, fsci, compile, segInt, polyInt, curveInt, circInt, winding, deInt,
    agm, ellipK, ellipj, sn, niceStep, clamp
  });
})();
