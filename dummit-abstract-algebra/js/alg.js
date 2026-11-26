/* alg.js: the small computer algebra behind the figures.
   Integers, permutations, finite groups given by multiplication tables, subgroups and their lattice,
   polynomials over Z/pZ. Everything is exported on DF.A (and a few shortcuts on DF). */
(function () {
  'use strict';
  const DF = window.DF;

  /* ---------- integers ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
  const lcm = (a, b) => (a === 0 || b === 0 ? 0 : Math.abs(a / gcd(a, b) * b));
  const mod = (a, n) => ((a % n) + n) % n;
  /* [g, x, y] with a x + b y = g = gcd(a, b), for a, b >= 0 */
  const egcd = (a, b) => {
    let x0 = 1, x1 = 0, y0 = 0, y1 = 1;
    while (b) { const q = Math.floor(a / b); let t = a - q * b; a = b; b = t; t = x0 - q * x1; x0 = x1; x1 = t; t = y0 - q * y1; y0 = y1; y1 = t; }
    return [a, x0, y0];
  };
  const modinv = (a, n) => { const r = egcd(mod(a, n), n); return r[0] === 1 ? mod(r[1], n) : null; };
  const powmod = (a, e, n) => { let r = 1 % n; a = mod(a, n); while (e > 0) { if (e & 1) r = (r * a) % n; a = (a * a) % n; e = Math.floor(e / 2); } return r; };
  const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  /* [[p, e], ...] */
  const factor = n => { const out = []; n = Math.abs(n); for (let p = 2; p * p <= n; p++) { if (n % p === 0) { let e = 0; while (n % p === 0) { n /= p; e++; } out.push([p, e]); } } if (n > 1) out.push([n, 1]); return out; };
  const divisors = n => { const d = []; for (let k = 1; k * k <= n; k++) if (n % k === 0) { d.push(k); if (k * k !== n) d.push(n / k); } return d.sort((a, b) => a - b); };
  const phi = n => factor(n).reduce((r, f) => r / f[0] * (f[0] - 1), n);
  const range = n => Array.from({ length: n }, (_, i) => i);
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sup = k => (k < 0 ? '⁻' : '') + String(Math.abs(k)).split('').map(d => SUP[+d]).join('');
  const sub = k => String(k).split('').map(d => SUB[+d]).join('');
  const factorStr = n => (n === 1 ? '1' : factor(n).map(f => f[0] + (f[1] > 1 ? sup(f[1]) : '')).join(' · '));

  /* ---------- permutations: arrays p with p[i] = image of i (0-based); products compose right to left ---------- */
  const P = {
    id: n => range(n),
    /* (a b)(i) = a(b(i)): b acts first, as in the book */
    mul: (a, b) => b.map(i => a[i]),
    inv: a => { const r = new Array(a.length); a.forEach((v, i) => { r[v] = i; }); return r; },
    eq: (a, b) => a.length === b.length && a.every((v, i) => v === b[i]),
    key: a => a.join(','),
    /* all cycles including fixed points, each starting at its smallest entry (0-based) */
    allCycles: a => { const seen = new Array(a.length).fill(false), out = []; for (let i = 0; i < a.length; i++) { if (seen[i]) continue; const c = []; let j = i; while (!seen[j]) { seen[j] = true; c.push(j); j = a[j]; } out.push(c); } return out; },
    /* cycles of length at least 2, entries 1-based */
    cycles: a => P.allCycles(a).filter(c => c.length > 1).map(c => c.map(x => x + 1)),
    str: a => { const c = P.cycles(a); return c.length ? c.map(x => '(' + x.join(' ') + ')').join('') : '1'; },
    type: a => P.allCycles(a).map(c => c.length).sort((x, y) => y - x),
    order: a => P.allCycles(a).reduce((l, c) => lcm(l, c.length), 1),
    sign: a => ((a.length - P.allCycles(a).length) % 2 === 0 ? 1 : -1),
    fromCycles: (n, cycles) => { let p = range(n); for (let k = cycles.length - 1; k >= 0; k--) { const c = cycles[k].map(x => x - 1), q = range(n); c.forEach((x, i) => { q[x] = c[(i + 1) % c.length]; }); p = P.mul(q, p); } return p; },
    /* parse "(1 2 3)(4 5)" or "(123)(45)" (digits run together when n <= 9) as a product, rightmost cycle acting first */
    parse: (s, n) => {
      s = String(s).trim();
      if (s === '' || s === '1' || s === 'e' || s === '()' || s === 'id') return range(n);
      if (!/^(\s*\([^()]*\)\s*)+$/.test(s)) throw new Error('write cycles like (1 2 3)(4 5)');
      const cycles = [];
      s.replace(/\(([^()]*)\)/g, (m, body) => {
        body = body.trim();
        let parts = body.split(/[\s,]+/).filter(Boolean);
        if (parts.length === 1 && n <= 9 && /^\d+$/.test(parts[0])) parts = parts[0].split('');
        const c = parts.map(x => { if (!/^\d+$/.test(x)) throw new Error('“' + x + '” is not a number'); return parseInt(x, 10); });
        c.forEach(x => { if (x < 1 || x > n) throw new Error(x + ' is not in 1, …, ' + n); });
        if (new Set(c).size !== c.length) throw new Error('a number repeats inside one cycle');
        if (c.length) cycles.push(c);
        return m;
      });
      return P.fromCycles(n, cycles);
    },
    all: n => { const out = []; const rec = (pre, rest) => { if (!rest.length) { out.push(pre); return; } rest.forEach((x, i) => rec(pre.concat(x), rest.slice(0, i).concat(rest.slice(i + 1)))); }; rec([], range(n)); return out; }
  };

  /* ---------- finite groups as multiplication tables ---------- */
  class Group {
    /* o: { key, name, names: [...], mul: (i, j) => k, perms?, additive?, deg? } */
    constructor(o) {
      this.key = o.key; this.name = o.name; this.names = o.names; this.n = o.names.length;
      this.perms = o.perms || null; this.additive = !!o.additive; this.note = o.note || '';
      const n = this.n, t = this.t = new Int16Array(n * n);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) t[i * n + j] = o.mul(i, j);
      this.e = range(n).find(i => range(n).every(j => t[i * n + j] === j && t[j * n + i] === j));
      this.inv = new Int16Array(n);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (t[i * n + j] === this.e) this.inv[i] = j;
      this.ord = new Int16Array(n);
      for (let i = 0; i < n; i++) { let k = 1, x = i; while (x !== this.e) { x = t[x * n + i]; k++; } this.ord[i] = k; }
      this.abelian = range(n).every(i => range(n).every(j => t[i * n + j] === t[j * n + i]));
    }
    m(a, b) { return this.t[a * this.n + b]; }
    /* g x g^{-1} */
    conj(g, x) { return this.m(this.m(g, x), this.inv[g]); }
    pow(a, k) { let r = this.e; k = mod(k, this.ord[a]); for (let i = 0; i < k; i++) r = this.m(r, a); return r; }
    all() { return range(this.n); }
    /* product of a list of element indices */
    prod(list) { return list.reduce((r, x) => this.m(r, x), this.e); }
    static fromPerms(o, perms) {
      const idx = new Map(); perms.forEach((p, i) => idx.set(P.key(p), i));
      return new Group(Object.assign({}, o, { perms, mul: (i, j) => idx.get(P.key(P.mul(perms[i], perms[j]))) }));
    }
  }

  /* identity first, then by how far from the identity, then by cycle type, then alphabetically */
  const sortPerms = list => list.slice().sort((a, b) => {
    const fa = a.length - P.allCycles(a).length, fb = b.length - P.allCycles(b).length;
    if (fa !== fb) return fa - fb;
    const ta = P.type(a).join(','), tb = P.type(b).join(',');
    if (ta !== tb) return ta < tb ? -1 : 1;
    return P.str(a) < P.str(b) ? -1 : P.str(a) > P.str(b) ? 1 : 0;
  });
  const pw = (base, k) => (k === 0 ? '' : k === 1 ? base : base + sup(k));
  const MAKE = {
    Z: n => new Group({ key: 'Z' + n, name: 'Z/' + n + 'Z', additive: true, names: range(n).map(String), mul: (i, j) => (i + j) % n }),
    S: n => { const perms = sortPerms(P.all(n)); return Group.fromPerms({ key: 'S' + n, name: 'S' + sub(n), names: perms.map(P.str), deg: n }, perms); },
    Alt: n => { const perms = sortPerms(P.all(n).filter(p => P.sign(p) === 1)); return Group.fromPerms({ key: 'A' + n, name: 'A' + sub(n), names: perms.map(P.str), deg: n }, perms); },
    Q8: () => {
      /* elements (sign, unit) with units 1, i, j, k; index = 2 * unit + (sign < 0) */
      const names = ['1', '−1', 'i', '−i', 'j', '−j', 'k', '−k'];
      const T = [[[1, 0], [1, 1], [1, 2], [1, 3]], [[1, 1], [-1, 0], [1, 3], [-1, 2]], [[1, 2], [-1, 3], [-1, 0], [1, 1]], [[1, 3], [1, 2], [-1, 1], [-1, 0]]];
      return new Group({ key: 'Q8', name: 'Q' + sub(8), names, mul: (a, b) => { const r = T[a >> 1][b >> 1], sg = r[0] * (a & 1 ? -1 : 1) * (b & 1 ? -1 : 1); return 2 * r[1] + (sg < 0 ? 1 : 0); } });
    },
    V4: () => new Group({ key: 'V4', name: 'V' + sub(4), names: ['1', 'a', 'b', 'c'], mul: (i, j) => i ^ j }),
    /* direct product of cyclic groups Z/a x Z/b (x Z/c) */
    prod: dims => {
      const n = dims.reduce((x, y) => x * y, 1);
      const dec = i => dims.map(d => { const v = i % d; i = Math.floor(i / d); return v; });
      const enc = v => { let i = 0; for (let k = dims.length - 1; k >= 0; k--) i = i * dims[k] + v[k]; return i; };
      /* list elements so the first coordinate varies slowest */
      const order = range(n).map(dec).sort((a, b) => { for (let k = 0; k < a.length; k++) if (a[k] !== b[k]) return a[k] - b[k]; return 0; });
      const pos = new Map(); order.forEach((v, i) => pos.set(v.join(','), i));
      return new Group({ key: dims.map(d => 'Z' + d).join('x'), name: dims.map(d => 'Z/' + d + 'Z').join(' × '), additive: true, names: order.map(v => '(' + v.join(',') + ')'), mul: (i, j) => pos.get(order[i].map((x, k) => (x + order[j][k]) % dims[k]).join(',')) });
    }
  };
  /* dihedral group of order 2n on the vertices 0..n-1: r = rotation i -> i+1, s = reflection i -> -i; elements r^i then s r^i */
  MAKE.D = n => {
    const r = range(n).map(i => (i + 1) % n), s = range(n).map(i => (n - i) % n), perms = [], names = [];
    let x = range(n);
    for (let i = 0; i < n; i++) { perms.push(x); names.push(i === 0 ? '1' : pw('r', i)); x = P.mul(r, x); }
    for (let i = 0; i < n; i++) { perms.push(P.mul(s, perms[i])); names.push('s' + pw('r', i)); }
    return Group.fromPerms({ key: 'D' + (2 * n), name: 'D' + sub(2 * n), names, deg: n }, perms);
  };
  const cache = {};
  /* DF.group('D8'), 'Z12', 'S3', 'A4', 'Q8', 'V4', 'Z2xZ4', ... */
  const group = key => {
    if (cache[key]) return cache[key];
    let m, G = null;
    if ((m = /^Z(\d+)$/.exec(key))) G = MAKE.Z(+m[1]);
    else if ((m = /^D(\d+)$/.exec(key))) G = MAKE.D(+m[1] / 2);
    else if ((m = /^S(\d+)$/.exec(key))) G = MAKE.S(+m[1]);
    else if ((m = /^A(\d+)$/.exec(key))) G = MAKE.Alt(+m[1]);
    else if (key === 'Q8') G = MAKE.Q8();
    else if (key === 'V4') G = MAKE.V4();
    else if (/^Z\d+(xZ\d+)+$/.test(key)) G = MAKE.prod(key.split('x').map(s => +s.slice(1)));
    if (!G) throw new Error('unknown group ' + key);
    return (cache[key] = G);
  };
  const GROUP_LABELS = {
    Z4: 'Z/4Z', Z5: 'Z/5Z', Z6: 'Z/6Z', Z8: 'Z/8Z', Z9: 'Z/9Z', Z10: 'Z/10Z', Z12: 'Z/12Z', V4: 'V₄ (Klein four-group)', Z2xZ4: 'Z/2Z × Z/4Z', Z3xZ3: 'Z/3Z × Z/3Z',
    S3: 'S₃', D8: 'D₈ (symmetries of a square)', Q8: 'Q₈ (quaternion group)', D10: 'D₁₀', D12: 'D₁₂', A4: 'A₄', D16: 'D₁₆', S4: 'S₄', A5: 'A₅', S5: 'S₅'
  };

  /* ---------- subsets and subgroups: sorted arrays of element indices ---------- */
  const keyOf = a => a.join(',');
  /* subgroup generated by the elements in gens */
  function closure(G, gens) {
    const inS = new Uint8Array(G.n), list = [G.e]; inS[G.e] = 1;
    for (let h = 0; h < list.length; h++) for (const g of gens) { const y = G.m(list[h], g); if (!inS[y]) { inS[y] = 1; list.push(y); } }
    return list.sort((a, b) => a - b);
  }
  /* elements reached by words of length 0, 1, 2, ... in the generators (and their inverses when withInverses) */
  function layers(G, gens, withInverses) {
    const all = withInverses ? gens.concat(gens.map(g => G.inv[g])) : gens;
    const word = new Map([[G.e, []]]), out = [[G.e]];
    let frontier = [G.e];
    while (frontier.length) {
      const next = [];
      for (const x of frontier) all.forEach((g, gi) => { const y = G.m(x, g); if (!word.has(y)) { word.set(y, word.get(x).concat(gi)); next.push(y); } });
      if (next.length) out.push(next);
      frontier = next;
    }
    return { layers: out, word };
  }
  const isSubset = (a, bSet) => a.every(x => bSet.has(x));
  function isNormal(G, H) { const S = new Set(H); return range(G.n).every(g => H.every(h => S.has(G.conj(g, h)))); }
  function normalizer(G, H) { const S = new Set(H); return range(G.n).filter(g => H.every(h => S.has(G.conj(g, h)))); }
  function centralizer(G, A) { return range(G.n).filter(g => A.every(a => G.m(g, a) === G.m(a, g))); }
  const center = G => centralizer(G, range(G.n));
  function classes(G) {
    const seen = new Uint8Array(G.n), out = [];
    for (let x = 0; x < G.n; x++) { if (seen[x]) continue; const c = []; for (let g = 0; g < G.n; g++) { const y = G.conj(g, x); if (!seen[y]) { seen[y] = 1; c.push(y); } } out.push(c.sort((a, b) => a - b)); }
    return out.sort((a, b) => a.length - b.length || a[0] - b[0]);
  }
  /* cosets gH (side 'left') or Hg (side 'right'), in order of their smallest element; H's own coset first */
  function cosets(G, H, side) {
    const seen = new Uint8Array(G.n), out = [];
    const one = g => H.map(h => (side === 'right' ? G.m(h, g) : G.m(g, h)));
    const order = [G.e].concat(range(G.n).filter(g => g !== G.e));
    for (const g of order) { if (seen[g]) continue; const c = one(g); c.forEach(x => { seen[x] = 1; }); out.push(c); }
    return out;
  }
  function conjugateSet(G, g, H) { return H.map(h => G.conj(g, h)).sort((a, b) => a - b); }
  /* the group structure on a subgroup H (elements renumbered in H's order) */
  function restrict(G, H, name) {
    const pos = new Map(); H.forEach((x, i) => pos.set(x, i));
    return new Group({ key: '', name: name || '', names: H.map(x => G.names[x]), additive: G.additive, mul: (i, j) => pos.get(G.m(H[i], H[j])) });
  }
  /* the quotient G/N for a normal subgroup N: elements are the cosets, named by a representative */
  function quotient(G, N) {
    const cs = cosets(G, N, 'left'), which = new Int16Array(G.n);
    cs.forEach((c, i) => c.forEach(x => { which[x] = i; }));
    const rep = c => c.reduce((a, b) => Math.min(a, b));
    const nm = N.length === 1 ? '' : 'N';
    const names = cs.map((c, i) => (i === 0 ? (nm || G.names[G.e]) : (G.additive ? G.names[rep(c)] + (nm ? ' + N' : '') : G.names[rep(c)] + nm)));
    const Q = new Group({ key: '', name: G.name + '/N', names, additive: G.additive, mul: (i, j) => which[G.m(rep(cs[i]), rep(cs[j]))] });
    Q.cosets = cs; Q.which = which;
    return Q;
  }
  /* a small generating set for the subgroup H, preferring single generators and early elements */
  function minGens(G, H) {
    if (H.length === 1) return [];
    const hk = keyOf(H);
    for (const a of H) if (G.ord[a] === H.length) return [a];
    for (let i = 0; i < H.length; i++) for (let j = i + 1; j < H.length; j++) if (keyOf(closure(G, [H[i], H[j]])) === hk) return [H[i], H[j]];
    const gens = []; let cur = [G.e];
    for (const a of H) { if (cur.indexOf(a) >= 0) continue; gens.push(a); cur = closure(G, gens); if (cur.length === H.length) break; }
    return gens;
  }
  /* all subgroups, each { elts, key, order, gens, normal, label, type } sorted by order */
  function subgroups(G) {
    if (G._subs) return G._subs;
    const found = new Map();
    const add = (elts, gens) => { const k = keyOf(elts); if (found.has(k)) return false; found.set(k, { elts, key: k, order: elts.length, seed: gens }); return true; };
    add([G.e], []);
    for (let g = 0; g < G.n; g++) add(closure(G, [g]), [g]);
    let grew = true;
    while (grew) {
      grew = false;
      for (const H of [...found.values()]) {
        if (H.done) continue; H.done = true;
        const S = new Set(H.elts);
        for (let g = 0; g < G.n; g++) if (!S.has(g)) { const gens = H.seed.concat(g); if (add(closure(G, gens), gens)) grew = true; }
      }
    }
    const list = [...found.values()].sort((a, b) => a.order - b.order || (a.elts.join(',') < b.elts.join(',') ? -1 : 1));
    list.forEach((H, i) => {
      H.id = i; H.set = new Set(H.elts); H.gens = minGens(G, H.elts); H.normal = isNormal(G, H.elts);
      H.type = H.order === G.n ? G.name : idGroup(restrict(G, H.elts));
      H.label = H.order === 1 ? (G.additive ? '0' : '1') : H.order === G.n ? G.name : '⟨' + H.gens.map(x => G.names[x]).join(', ') + '⟩';
    });
    /* covering relations: H.up = subgroups K > H with nothing strictly between */
    list.forEach(H => { H.up = []; H.down = []; });
    for (const H of list) {
      const above = list.filter(K => K.order > H.order && K.order % H.order === 0 && isSubset(H.elts, K.set));
      for (const K of above) if (!above.some(M => M !== K && M.order < K.order && isSubset(M.elts, K.set))) { H.up.push(K.id); K.down.push(H.id); }
    }
    return (G._subs = list);
  }
  /* positions for a Hasse diagram of the subgroup lattice: returns { pos: [{x, y}], levels } in the unit square, big groups on top */
  function latticeLayout(list) {
    const omega = n => factor(n).reduce((s, f) => s + f[1], 0);
    const orders = [...new Set(list.map(H => omega(H.order)))].sort((a, b) => a - b);
    const level = H => orders.indexOf(omega(H.order));
    const rows = orders.map(() => []);
    list.forEach(H => rows[level(H)].push(H.id));
    const x = new Array(list.length).fill(0.5);
    /* every row is centered and uses the same spacing, so the widest row spans the full width */
    const pitch = 1 / Math.max(1, Math.max.apply(null, rows.map(r => r.length)) - 1);
    const place = row => row.forEach((id, i) => { x[id] = 0.5 + (i - (row.length - 1) / 2) * pitch; });
    rows.forEach(place);
    const mean = ids => (ids.length ? ids.reduce((s, id) => s + x[id], 0) / ids.length : 0.5);
    for (let pass = 0; pass < 6; pass++) {
      for (let l = rows.length - 2; l >= 0; l--) { rows[l].sort((a, b) => mean(list[a].up) - mean(list[b].up) || a - b); place(rows[l]); }
      for (let l = 1; l < rows.length; l++) { rows[l].sort((a, b) => mean(list[a].down) - mean(list[b].down) || a - b); place(rows[l]); }
    }
    for (let l = rows.length - 2; l >= 0; l--) { rows[l].sort((a, b) => mean(list[a].up) - mean(list[b].up) || a - b); place(rows[l]); }
    const pos = list.map(H => ({ x: x[H.id], y: rows.length === 1 ? 0.5 : level(H) / (rows.length - 1) }));
    return { pos, rows, orders, widest: Math.max.apply(null, rows.map(r => r.length)) };
  }

  /* ---------- recognizing small groups up to isomorphism (a best-effort label) ---------- */
  function abelianType(G) {
    /* elementary divisors from counts of elements killed by p^k */
    const ed = [];
    factor(G.n).forEach(([p, a]) => {
      const count = k => { const q = Math.pow(p, k); let c = 0; for (let x = 0; x < G.n; x++) if (q % G.ord[x] === 0) c++; return c; };
      let prev = 1;
      const parts = [];
      for (let k = 1; k <= a; k++) { const c = count(k), r = Math.round(Math.log(c / prev) / Math.log(p)); parts.push(r); prev = c; }
      /* parts[k-1] = number of cyclic factors of order at least p^k */
      const sizes = [];
      for (let i = 0; i < parts[0]; i++) { let e = 0; while (e < parts.length && parts[e] > i) e++; sizes.push(Math.pow(p, e)); }
      ed.push(sizes);
    });
    const inv = [];
    const rank = Math.max.apply(null, ed.map(s => s.length).concat(0));
    for (let i = 0; i < rank; i++) inv.push(ed.reduce((m, s) => m * (s[i] || 1), 1));
    return { elementary: ed, invariant: inv };
  }
  function idGroup(G) {
    const n = G.n;
    if (n === 1) return '1';
    const cnt = k => { let c = 0; for (let x = 0; x < n; x++) if (G.ord[x] === k) c++; return c; };
    if (G.abelian) {
      const inv = abelianType(G).invariant;
      if (inv.length === 2 && inv[0] === 2 && inv[1] === 2) return 'V' + sub(4);
      return inv.map(d => 'Z' + sub(d)).join(' × ');
    }
    const inv2 = cnt(2);
    if (n === 6) return 'S' + sub(3);
    if (n === 8) return inv2 === 5 ? 'D' + sub(8) : 'Q' + sub(8);
    if (n === 12) return inv2 === 3 ? 'A' + sub(4) : inv2 === 7 ? 'D' + sub(12) : 'Z' + sub(3) + ' ⋊ Z' + sub(4);
    if (n === 16 && cnt(8) === 4) return inv2 === 9 ? 'D' + sub(16) : inv2 === 5 ? 'QD' + sub(16) : inv2 === 1 ? 'Q' + sub(16) : 'order 16';
    if (n === 18 && cnt(9) === 0) return inv2 === 3 ? 'S' + sub(3) + ' × Z' + sub(3) : inv2 === 9 ? '(Z' + sub(3) + ' × Z' + sub(3) + ') ⋊ Z' + sub(2) : 'order 18';
    if (n === 20) return inv2 === 11 ? 'D' + sub(20) : inv2 === 5 ? 'F' + sub(20) + ' (Frobenius group)' : inv2 === 1 ? 'Z' + sub(5) + ' ⋊ Z' + sub(4) : 'order 20';
    if (n === 21) return 'Z' + sub(7) + ' ⋊ Z' + sub(3);
    if (n === 24 && cnt(3) === 8) return inv2 === 9 ? 'S' + sub(4) : inv2 === 1 ? 'SL' + sub(2) + '(3)' : inv2 === 7 ? 'Z' + sub(2) + ' × A' + sub(4) : 'order 24';
    if (n === 60 && inv2 === 15 && cnt(5) === 24) return 'A' + sub(5);
    if (n === 120 && inv2 === 25 && cnt(5) === 24) return 'S' + sub(5);
    if (n % 2 === 0 && inv2 === n / 2 + (n % 4 === 0 ? 1 : 0) && cnt(n / 2) > 0) return 'D' + sub(n);
    return 'order ' + n;
  }

  /* ---------- polynomials over Z/pZ: arrays of coefficients, constant term first ---------- */
  const Poly = {
    trim: a => { a = a.slice(); while (a.length && a[a.length - 1] === 0) a.pop(); return a; },
    deg: a => Poly.trim(a).length - 1,
    add: (a, b, p) => Poly.trim(range(Math.max(a.length, b.length)).map(i => mod((a[i] || 0) + (b[i] || 0), p))),
    sub: (a, b, p) => Poly.trim(range(Math.max(a.length, b.length)).map(i => mod((a[i] || 0) - (b[i] || 0), p))),
    mul: (a, b, p) => { if (!a.length || !b.length) return []; const r = new Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] = mod(r[i + j] + x * y, p); })); return Poly.trim(r); },
    /* [quotient, remainder]; the leading coefficient of b must be invertible mod p */
    divmod: (a, b, p) => {
      a = Poly.trim(a.map(x => mod(x, p))); b = Poly.trim(b.map(x => mod(x, p)));
      if (!b.length) throw new Error('division by zero polynomial');
      const lead = modinv(b[b.length - 1], p);
      if (lead == null) throw new Error('leading coefficient is not a unit');
      const q = new Array(Math.max(0, a.length - b.length + 1)).fill(0);
      while (a.length >= b.length) { const c = mod(a[a.length - 1] * lead, p), s = a.length - b.length; q[s] = c; b.forEach((y, i) => { a[s + i] = mod(a[s + i] - c * y, p); }); a = Poly.trim(a); }
      return [Poly.trim(q), a];
    },
    rem: (a, b, p) => Poly.divmod(a, b, p)[1],
    monic: (a, p) => { a = Poly.trim(a); if (!a.length) return a; const c = modinv(a[a.length - 1], p); return a.map(x => mod(x * c, p)); },
    gcd: (a, b, p) => { a = Poly.trim(a.map(x => mod(x, p))); b = Poly.trim(b.map(x => mod(x, p))); while (b.length) { const r = Poly.rem(a, b, p); a = b; b = r; } return Poly.monic(a, p); },
    powmod: (base, e, m, p) => { let r = [1], b = Poly.rem(base, m, p); while (e > 0) { if (e & 1) r = Poly.rem(Poly.mul(r, b, p), m, p); b = Poly.rem(Poly.mul(b, b, p), m, p); e = Math.floor(e / 2); } return r; },
    deriv: (a, p) => Poly.trim(a.slice(1).map((c, i) => (p ? mod(c * (i + 1), p) : c * (i + 1)))),
    evalAt: (a, x, p) => { let r = 0; for (let i = a.length - 1; i >= 0; i--) r = p ? mod(r * x + a[i], p) : r * x + a[i]; return r; },
    eq: (a, b) => { a = Poly.trim(a); b = Poly.trim(b); return a.length === b.length && a.every((x, i) => x === b[i]); },
    /* "x³ − 2x + 1" (integer coefficients, constant term first) */
    str: (a, v) => {
      v = v || 'x'; a = Poly.trim(a);
      if (!a.length) return '0';
      let s = '';
      for (let i = a.length - 1; i >= 0; i--) {
        const c = a[i]; if (c === 0) continue;
        const mag = Math.abs(c), body = (mag === 1 && i > 0 ? '' : String(mag)) + (i === 0 ? '' : v + (i > 1 ? sup(i) : ''));
        s += s === '' ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body;
      }
      return s;
    },
    /* monic irreducible test over F_p by trial division (fine for the small degrees used here) */
    irreducible: (f, p) => {
      f = Poly.trim(f); const d = f.length - 1;
      if (d < 1) return false;
      for (let k = 1; 2 * k <= d; k++) {
        const total = Math.pow(p, k);
        for (let code = 0; code < total; code++) { const g = []; let c = code; for (let i = 0; i < k; i++) { g.push(c % p); c = Math.floor(c / p); } g.push(1); if (!Poly.rem(f, g, p).length) return false; }
      }
      return true;
    }
  };

  DF.A = { gcd, lcm, mod, egcd, modinv, powmod, isPrime, factor, factorStr, divisors, phi, range, sup, sub, P, Poly, Group, group, GROUP_LABELS,
    keyOf, closure, layers, isNormal, normalizer, centralizer, center, classes, cosets, conjugateSet, restrict, quotient, minGens, subgroups, latticeLayout, abelianType, idGroup };
  DF.group = group;
})();
