/* Figures for Chapters 13 and 14: finite fields, the tower law, a compass construction,
   splitting fields in the complex plane, roots of unity, constructible polygons. */
(function () {
  'use strict';
  const DF = window.DF, A = DF.A, K = DF.K, S = DF.S, Poly = A.Poly;
  const TAU = 2 * Math.PI;
  const pw = (base, k) => (k === 0 ? '1' : k === 1 ? base : base + A.sup(k));
  const swatch = c => '<span class="swatch" style="background:var(--p' + c + ')"></span>';
  /* expressions with exponents are set in the text font: superscripts are too small in the monospaced one */
  const mono = s => '<span style="font-weight:500">' + s + '</span>';
  /* the same for the value of a stat tile, which is monospaced by default */
  const sv = s => '<span style="font-family:var(--sans)">' + s + '</span>';
  /* a clickable chip; the inline size keeps the site's .mark rule for the logo from squeezing a marked chip */
  const chip = (cls, x, html, style) => '<button type="button" class="elt' + (cls ? ' ' + cls : '') + '" data-x="' + x + '" style="width:auto;height:auto;' + (style || '') + '">' + html + '</button>';
  const isPow2 = m => m >= 1 && (m & (m - 1)) === 0;
  const nth = k => k + (k % 100 >= 11 && k % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] || 'th');
  /* make an SVG group act as a button for mouse and keyboard */
  const press = (g, fn) => {
    g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
    g.addEventListener('click', fn);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
  };
  /* a straight arrow from a to b that stops short of both end points by `gap` */
  const chord = (svg, a, b, gap, attrs) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, g = len > 2 * gap + 3 ? gap : 0, ux = dx / len, uy = dy / len;
    return S('line', Object.assign({ x1: a[0] + ux * g, y1: a[1] + uy * g, x2: b[0] - ux * g, y2: b[1] - uy * g }, attrs), svg);
  };

  /* ---------- ffield: F_q = F_p[x]/(f), powers of a generator, Frobenius orbits, subfields ---------- */
  /* f is monic irreducible over F_p, constant term first; each one is chosen so that the class of x generates the multiplicative group */
  const FF = {
    4: { p: 2, f: [1, 1, 1] }, 8: { p: 2, f: [1, 1, 0, 1] }, 9: { p: 3, f: [2, 1, 1] },
    16: { p: 2, f: [1, 1, 0, 0, 1] }, 25: { p: 5, f: [2, 1, 1] }, 27: { p: 3, f: [1, 2, 0, 1] }
  };
  const fieldCache = {};
  /* elements are numbered 0 … q − 1: the element c0 + c1 θ + c2 θ² + … has number c0 + c1 p + c2 p² + …, so F_p is 0 … p − 1 */
  function makeField(q) {
    if (fieldCache[q]) return fieldCache[q];
    const p = FF[q].p, f = FF[q].f, n = f.length - 1, N = q - 1;
    const vec = A.range(q).map(i => A.range(n).map(k => Math.floor(i / Math.pow(p, k)) % p));
    const enc = c => { let i = 0; for (let k = n - 1; k >= 0; k--) i = i * p + (c[k] || 0); return i; };
    const add = (a, b) => enc(vec[a].map((x, k) => (x + vec[b][k]) % p));
    const neg = a => enc(vec[a].map(x => (p - x) % p));
    const mt = new Int16Array(q * q);
    for (let a = 0; a < q; a++) for (let b = a; b < q; b++) mt[a * q + b] = mt[b * q + a] = enc(Poly.rem(Poly.mul(Poly.trim(vec[a]), Poly.trim(vec[b]), p), f, p));
    const mul = (a, b) => mt[a * q + b];
    const ord = new Int16Array(q);
    for (let a = 1; a < q; a++) { let k = 1, x = a; while (x !== 1 && k <= q) { x = mul(x, a); k++; } ord[a] = k; }
    const theta = p, g = ord[theta] === N ? theta : A.range(q).find(a => ord[a] === N);
    const exp = [], log = new Int16Array(q).fill(-1);
    for (let k = 0, x = 1; k < N; k++) { exp.push(x); log[x] = k; x = mul(x, g); }
    const frob = a => (a === 0 ? 0 : exp[(log[a] * p) % N]);
    const orbits = [], orbitOf = new Int16Array(q).fill(-1);
    [0].concat(exp).forEach(a => {
      if (orbitOf[a] >= 0) return;
      const o = []; let x = a;
      while (orbitOf[x] < 0) { orbitOf[x] = orbits.length; o.push(x); x = frob(x); }
      orbits.push(o);
    });
    /* the product of (x − a) over one orbit, computed in F_q; its coefficients land in F_p */
    const minpoly = o => {
      let c = [1];
      o.forEach(a => { const nx = new Array(c.length + 1).fill(0); c.forEach((ck, k) => { nx[k + 1] = add(nx[k + 1], ck); nx[k] = add(nx[k], neg(mul(a, ck))); }); c = nx; });
      return c;
    };
    const mp = orbits.map(minpoly);
    let prod = [1]; mp.forEach(m => { prod = Poly.mul(prod, m, p); });
    const target = new Array(q + 1).fill(0); target[q] = 1; target[1] = p - 1;
    const ok = mp.every(m => m.every(c => c < p)) && Poly.eq(prod, target);
    const PAL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12]; let ci = 0;
    const color = orbits.map(o => (o.length === 1 ? 10 : PAL[ci++ % PAL.length]));
    const gName = g === theta ? 'θ' : 'g';
    return (fieldCache[q] = {
      q, p, n, N, f, vec, add, neg, mul, ord, theta, g, gName, exp, log, frob, orbits, orbitOf, mp, color, ok,
      str: a => Poly.str(vec[a], 'θ'), pwr: a => (a === 0 ? '0' : pw(gName, log[a])),
      inv: a => exp[(N - log[a]) % N], inSub: (a, d) => a === 0 || (log[a] * (Math.pow(p, d) - 1)) % N === 0
    });
  }

  DF.demo('ffield', {
    title: 'A finite field, element by element',
    caption: 'The field \\(\\F_q\\) with \\(q = p^n\\) elements is built as \\(\\F_p[x]/(f(x))\\) for an irreducible \\(f\\) of degree \\(n\\); \\(\\theta\\) is the class of \\(x\\). Adding is easy in the polynomial description, multiplying is easy in the other one, where every nonzero element is a power of a single generator. The Frobenius map \\(x \\mapsto x^p\\) is an automorphism. Its orbits are the sets of conjugates: the roots of one irreducible polynomial over \\(\\F_p\\). The elements fixed by its \\(d\\)-th power form the subfield \\(\\F_{p^d}\\), and that happens exactly for the divisors \\(d\\) of \\(n\\).'
  }, box => {
    const QS = [4, 8, 9, 16, 25, 27], fname = x => 'F' + A.sub(x);
    let q = QS.indexOf(parseInt(box.opts.q, 10)) >= 0 ? parseInt(box.opts.q, 10) : 8, sel = null, sub = 0;
    const subOpts = F => [[0, 'none']].concat(A.divisors(F.n).map(d => [d, fname(Math.pow(F.p, d)) + ': the x with x' + A.sup(Math.pow(F.p, d)) + ' = x']));
    function setQ(v, s) { q = v; sel = null; sub = s; qs.value = v; ss.setOptions(subOpts(makeField(q)), s); }
    const qs = box.select('field', QS.map(x => [x, fname(x) + ' = ' + fname(FF[x].p) + '[x]/(' + Poly.str(FF[x].f) + ')']), q, v => setQ(parseInt(v, 10), 0));
    const ss = box.select('light up a subfield', subOpts(makeField(q)), 0, v => { sub = parseInt(v, 10); });
    const svg = box.svg('', 400, 388);
    const pane = box.pane('');
    K.onPick(pane, x => { sel = sel === x ? null : x; box.redraw(); });
    box.tries([
      { label: 'Frobenius orbits', note: 'Every element satisfies \\(x^q = x\\): for \\(x \\ne 0\\) this is Lagrange’s Theorem in the group \\(\\F_q^\\times\\) of order \\(q - 1\\). So \\(\\F_q\\) is exactly the set of roots of \\(x^q - x\\). Frobenius permutes these roots, and each orbit is the full set of roots of one irreducible factor. For \\(q = 8\\) the table below reads \\(x^8 - x = x(x + 1)(x^3 + x + 1)(x^3 + x^2 + 1)\\).', go: () => { setQ(8, 0); sel = makeField(8).theta; } },
      { label: 'F₄ inside F₁₆', note: 'The elements with \\(x^4 = x\\) are \\(0, 1, \\theta^5, \\theta^{10}\\): four roots of \\(x^4 - x\\), closed under addition and multiplication, so they are a copy of \\(\\F_4\\). The list of subfields has one entry for each divisor of \\(n = 4\\) and nothing else: \\(\\F_8\\) is not inside \\(\\F_{16}\\), because 3 does not divide 4 (and a group of order 15 has no subgroup of order 7).', go: () => { setQ(16, 2); } },
      { label: 'The generator', note: 'Read the chips in the order \\(\\theta, \\theta^2, \\dots, \\theta^8 = 1\\): the powers of \\(\\theta\\) run through all eight nonzero elements, so \\(\\F_9^\\times\\) is cyclic of order 8. Not every element generates. \\(\\theta^2\\) has order 4 (it is a square root of \\(-1\\)); had we built \\(\\F_9\\) with \\(f = x^2 + 1\\), the class of \\(x\\) would have had order 4, and its powers would have reached only four of the eight nonzero elements.', go: () => { setQ(9, 0); sel = makeField(9).g; } }
    ]);
    box.draw = () => {
      const F = makeField(q), p = F.p, n = F.n, N = F.N, g = F.gName;
      if (sub && n % sub !== 0) sub = 0;
      const inS = a => !sub || F.inSub(a, sub);
      const conj = sel == null ? null : new Set(F.orbits[F.orbitOf[sel]]);
      const both = a => mono(a === 0 || F.str(a) === F.pwr(a) ? F.str(a) : F.str(a) + ' = ' + F.pwr(a));

      /* the multiplicative group as a circle of powers, Frobenius as arrows k -> pk */
      svg.clear();
      new Set(F.color).forEach(c => K.arrowDef(svg, box.id + '-a' + c, 'f' + c));
      const small = q <= 9, cx = 200, cy = 194, R = small ? 104 : 152, r = small ? 15 : q <= 16 ? 13 : 11;
      const pts = K.ngon(N, cx, cy, R), pos = a => (a === 0 ? [30, 358] : pts[F.log[a]]);
      F.orbits.forEach((o, oi) => {
        if (o.length < 2) return;
        const c = F.color[oi], url = 'url(#' + box.id + '-a' + c + ')';
        const pairs = o.length === 2 ? [[o[0], o[1]]] : o.map((a, i) => [a, o[(i + 1) % o.length]]);
        pairs.forEach(pr => chord(svg, pos(pr[0]), pos(pr[1]), r + 4, { class: 's' + c, 'stroke-width': 1.6, 'marker-end': url, 'marker-start': o.length === 2 ? url : null, opacity: inS(o[0]) ? 0.9 : 0.13 }));
      });
      A.range(q).forEach(a => {
        const P0 = pos(a), c = F.color[F.orbitOf[a]];
        const el = S('g', { class: 'click', opacity: inS(a) ? 1 : 0.2 }, svg);
        if (conj && conj.has(a)) S('circle', { cx: P0[0], cy: P0[1], r: r + (a === 0 ? 7 : 4), class: 'fn si', 'stroke-width': a === sel ? 2.4 : 1.3, 'stroke-dasharray': a === sel ? null : '3 2.5' }, el);
        if (a === 0) S('rect', { x: P0[0] - r, y: P0[1] - r, width: 2 * r, height: 2 * r, rx: 4, class: 'f' + c + (sub ? ' si' : ''), 'stroke-width': 1.6 }, el);
        else S('circle', { cx: P0[0], cy: P0[1], r, class: 'f' + c + (sub ? ' si' : ''), 'stroke-width': 1.6 }, el);
        S('text', { x: P0[0], y: P0[1] + (r - 1) * 0.36, 'text-anchor': 'middle', 'font-size': r - 1, 'font-weight': 600, class: 'fs mono' }, el, a === 0 ? '0' : String(F.log[a]));
        S('title', {}, el, F.str(a) + (a ? ' = ' + F.pwr(a) : ''));
        if (small && a !== 0) {
          const ux = (P0[0] - cx) / R, uy = (P0[1] - cy) / R;
          S('text', { x: P0[0] + ux * (r + 9), y: P0[1] + uy * (r + 12) + 4, 'text-anchor': ux > 0.3 ? 'start' : ux < -0.3 ? 'end' : 'middle', 'font-size': 12, class: 'fm' }, el, F.str(a));
        }
        press(el, () => { sel = sel === a ? null : a; box.redraw(); });
      });
      S('text', { x: 30 + r + 7, y: 362, 'font-size': 11.5, class: 'fm' }, svg, 'the element 0');
      svg.setLabel('The dot marked k is the element ' + g + 'ᵏ, so the dot marked 0 is 1, and multiplying two elements adds their marks mod ' + N + '. The square is the element 0, which is not a power of ' + g + '. Arrows: the Frobenius map x ↦ x' + A.sup(p) + ', which sends ' + g + 'ᵏ to ' + g + A.sup(p) + 'ᵏ.');

      /* every element as a polynomial in θ and as a power of the generator */
      pane.innerHTML = '<div class="elts">' + A.range(q).map(a => {
        const cls = (a === sel ? 'on' : 't' + F.color[F.orbitOf[a]] + (conj && conj.has(a) ? ' mark' : '')) + (inS(a) ? '' : ' faint');
        return chip(cls, a, F.str(a) + (a > 0 && F.str(a) !== F.pwr(a) ? ' <span style="opacity:.66">= ' + F.pwr(a) + '</span>' : ''), 'font:13.5px/1.1 var(--sans)');
      }).join('') + '</div>';
      pane.setLabel('All ' + q + ' elements: a polynomial in θ of degree less than ' + n + ', and the same element as a power of ' + g + '. One color for each Frobenius orbit (gray: the elements of ' + fname(p) + ', which Frobenius fixes). Click an element.');

      const lower = F.f.slice(0, n).map(c => (p - c) % p);
      box.stats([
        { k: 'q = pⁿ', v: sv(q + ' = ' + p + A.sup(n)), s: 'a vector space of dimension ' + n + ' over ' + fname(p) },
        { k: 'f(x), irreducible over ' + fname(p), v: sv(Poly.str(F.f)), s: 'so θ' + A.sup(n) + ' = ' + Poly.str(lower, 'θ') },
        { k: '|' + fname(q) + 'ˣ| = q − 1', v: N + ', cyclic', state: 'good', s: F.g === F.theta ? 'generated by θ, which has order ' + N + '; ' + A.phi(N) + ' elements are generators' : 'θ has order ' + F.ord[F.theta] + ', so it does not generate; g = ' + F.str(F.g) + ' does' },
        { k: 'order of Frobenius x ↦ x' + A.sup(p), v: String(n), s: 'applying it ' + n + ' times gives x ↦ x' + A.sup(q) + ', the identity' }
      ]);

      let out = '';
      if (sel == null) out += '<div class="dim">Click an element (a dot or a chip) for its inverses, its order and its conjugates.</div>';
      else if (sel === 0) out += '<div><b>x = 0</b>: its own additive inverse, no multiplicative inverse, fixed by Frobenius, minimal polynomial ' + mono('x') + '.</div>';
      else {
        const k = F.log[sel], o0 = F.orbits[F.orbitOf[sel]], at = o0.indexOf(sel), o = o0.slice(at).concat(o0.slice(0, at)), iv = F.inv(sel), ng = F.neg(sel), od = F.ord[sel], dg = o.length;
        out += '<div><b>x = ' + F.str(sel) + (F.str(sel) !== F.pwr(sel) ? ' = ' + F.pwr(sel) : '') + '.</b> ' +
          'Additive inverse: ' + both(ng) + (p === 2 ? ' (in characteristic 2 every element is its own negative)' : '') + '. ' +
          'Multiplicative inverse: ' + both(iv) + (k ? ', because the exponents ' + k + ' and ' + (N - k) + ' add up to ' + N + ' and ' + g + A.sup(N) + ' = 1' : '') + '. ' +
          'Multiplicative order: <b>' + od + '</b> = ' + N + '/gcd(' + k + ', ' + N + ')' + (od === N ? ', so x generates ' + fname(q) + 'ˣ' : '') + '.<br>' +
          (dg === 1 ? 'Frobenius fixes x, so x has no other conjugates: it lies in ' + fname(p) + ', and its minimal polynomial over ' + fname(p) + ' is ' + mono(Poly.str(F.mp[F.orbitOf[sel]])) + '.' :
            'Conjugates (apply x ↦ x' + A.sup(p) + ' until it returns): ' + mono(o.map(F.pwr).join(' → ') + ' → ' + F.pwr(sel)) + '. These ' + dg + ' elements are the roots of ' + mono(Poly.str(F.mp[F.orbitOf[sel]])) + ', the minimal polynomial of x over ' + fname(p) +
            ': x has degree ' + dg + ', so it lies in ' + fname(Math.pow(p, dg)) + ' and in no smaller subfield.') + '</div>';
      }
      if (sub) {
        const sz = Math.pow(p, sub), step = N / (sz - 1), members = A.range(q).filter(a => F.inSub(a, sub)).sort((a, b) => F.log[a] - F.log[b]);
        out += '<div style="margin-top:6px"><b>' + fname(sz) + '</b> = {' + mono(members.map(F.pwr).join(', ')) + '}: the ' + sz + ' solutions of x' + A.sup(sz) + ' = x' +
          (sub === n ? ', which is everything.' : '. Its nonzero elements are the powers of ' + mono(pw(g, step)) + ', a cyclic group of order ' + (sz - 1) + ', and [' + fname(q) + ' : ' + fname(sz) + '] = ' + (n / sub) + '.') + '</div>';
      }
      const singles = F.orbits.filter(o => o.length === 1).sort((x, y) => x[0] - y[0]), rest = F.orbits.map((o, i) => i).filter(i => F.orbits[i].length > 1);
      out += '<table style="margin-top:8px"><tr><th>Frobenius orbit</th><th>size</th><th>minimal polynomial</th></tr>' +
        '<tr><td>' + swatch(10) + mono(singles.map(o => F.str(o[0])).join(', ')) + ' <span class="dim">(' + p + ' orbits of one element)</span></td><td>1</td><td>' + singles.map(o => Poly.str(F.mp[F.orbitOf[o[0]]])).join(', ') + '</td></tr>' +
        rest.map(i => '<tr><td>' + swatch(F.color[i]) + mono(F.orbits[i].map(F.pwr).join(', ')) + '</td><td>' + F.orbits[i].length + '</td><td>' + Poly.str(F.mp[i]) + '</td></tr>').join('') + '</table>' +
        '<div style="margin-top:6px">The ' + F.orbits.length + ' orbits are the cycles of Frobenius as a permutation of ' + fname(q) + '. ' +
        (F.ok ? 'Multiplying the ' + F.orbits.length + ' minimal polynomials together gives exactly ' + mono('x' + A.sup(q) + ' − x') + ' over ' + fname(p) + ' (computed, and the degrees add up to ' + q + '): each element of the field is a root of it once.' : '<span class="no">The product of the minimal polynomials is not x' + A.sup(q) + ' − x: f is not irreducible.</span>') +
        ' Orbit sizes divide ' + n + '.</div>';
      box.say(out);
    };
  });

  /* ---------- tower: the tower law made visible ---------- */
  const TOWERS = {
    biquad: {
      label: 'Q ⊂ Q(√2) ⊂ Q(√2, √3)', char: 0, m: 2, n: 2,
      F: ['Q', '\\Q'], K: ['Q(√2)', '\\Q(\\sqrt2)'], L: ['Q(√2, √3)', '\\Q(\\sqrt2, \\sqrt3)'],
      a: ['1', '\\sqrt2'], aU: ['1', '√2'], b: ['1', '\\sqrt3'], bU: ['1', '√3'],
      prod: [['1', '\\sqrt3'], ['\\sqrt2', '\\sqrt6']], sample: [[3, -2], [1, 5]],
      stepK: ['\\(\\sqrt2\\), a root of \\(x^2 - 2\\)', 'This polynomial is irreducible over \\(\\Q\\) by Eisenstein at 2.'],
      stepL: ['\\(\\sqrt3\\), a root of \\(x^2 - 3\\)', 'It is still irreducible over \\(\\Q(\\sqrt2)\\): \\((a + b\\sqrt2)^2 = 3\\) with \\(a, b \\in \\Q\\) forces \\(ab = 0\\), and then \\(a^2 = 3\\) or \\(2b^2 = 3\\), which have no rational solutions.'],
      so: 'Every element of \\(L\\) generates a field between \\(\\Q\\) and \\(L\\), so its degree over \\(\\Q\\) divides 4: it is 1, 2 or 4. Hence \\(\\sqrt[3]{2} \\notin \\Q(\\sqrt2, \\sqrt3)\\), because its degree 3 does not divide 4. In the other direction, \\(\\sqrt2 + \\sqrt3\\) is a root of \\(x^4 - 10x^2 + 1\\) and has degree 4, so this single element already generates \\(L\\).'
    },
    cuberoot: {
      label: 'Q ⊂ Q(∛2) ⊂ Q(∛2, ω)', char: 0, m: 3, n: 2,
      F: ['Q', '\\Q'], K: ['Q(∛2)', '\\Q(\\sqrt[3]2)'], L: ['Q(∛2, ω)', '\\Q(\\sqrt[3]2, \\omega)'],
      a: ['1', '\\sqrt[3]2', '\\sqrt[3]4'], aU: ['1', '∛2', '∛4'], b: ['1', '\\omega'], bU: ['1', 'ω'],
      prod: [['1', '\\omega'], ['\\sqrt[3]2', '\\omega\\sqrt[3]2'], ['\\sqrt[3]4', '\\omega\\sqrt[3]4']], sample: [[1, 4], [2, -1], [0, 3]],
      stepK: ['\\(\\sqrt[3]2\\), a root of \\(x^3 - 2\\)', 'This polynomial is irreducible over \\(\\Q\\) by Eisenstein at 2.'],
      stepL: ['\\(\\omega\\), a root of \\(x^2 + x + 1\\)', 'Its two roots are not real, and \\(\\Q(\\sqrt[3]2)\\) lies inside \\(\\R\\). A quadratic with no root in a field is irreducible over it.'],
      so: 'The degree \\([L : \\Q] = 6\\) can be read along a second route, \\(\\Q \\subset \\Q(\\omega) \\subset L\\). The first step there has degree 2, so the second has degree \\(6/2 = 3\\): the polynomial \\(x^3 - 2\\) is still irreducible over \\(\\Q(\\omega)\\), with no computation in \\(\\Q(\\omega)[x]\\). Also, \\(L\\) contains no element of degree 4 or 5 over \\(\\Q\\).'
    },
    fourth: {
      label: 'Q ⊂ Q(√2) ⊂ Q(⁴√2)', char: 0, m: 2, n: 2,
      F: ['Q', '\\Q'], K: ['Q(√2)', '\\Q(\\sqrt2)'], L: ['Q(⁴√2)', '\\Q(\\sqrt[4]2)'],
      a: ['1', '\\sqrt2'], aU: ['1', '√2'], b: ['1', '\\sqrt[4]2'], bU: ['1', '⁴√2'],
      prod: [['1', '\\sqrt[4]2'], ['\\sqrt2', '\\sqrt[4]8']], sample: [[2, 1], [-3, 4]],
      stepK: ['\\(\\sqrt2\\), a root of \\(x^2 - 2\\)', 'This polynomial is irreducible over \\(\\Q\\) by Eisenstein at 2.'],
      stepL: ['\\(\\sqrt[4]2\\), a root of \\(x^2 - \\sqrt2\\)', 'Here the tower law does the work. \\(x^4 - 2\\) is irreducible over \\(\\Q\\) (Eisenstein at 2), so \\([L : \\Q] = 4\\) and \\([L : K] = 4/2 = 2\\). A polynomial of degree 2 over \\(K\\) with root \\(\\sqrt[4]2\\) must then be its minimal polynomial.'],
      so: 'The degree of an element depends on the base field. Over \\(\\Q\\) the minimal polynomial of \\(\\sqrt[4]2\\) is \\(x^4 - 2\\); over \\(\\Q(\\sqrt2)\\) it is \\(x^2 - \\sqrt2\\), because there \\(x^4 - 2 = (x^2 - \\sqrt2)(x^2 + \\sqrt2)\\). The tower law says by how much the degree drops: by the factor \\([K : \\Q] = 2\\), since \\(K\\) lies inside \\(\\Q(\\sqrt[4]2)\\).'
    },
    gauss: {
      label: 'Q ⊂ Q(i) ⊂ Q(i, ⁴√2)', char: 0, m: 2, n: 4,
      F: ['Q', '\\Q'], K: ['Q(i)', '\\Q(i)'], L: ['Q(i, ⁴√2)', '\\Q(i, \\sqrt[4]2)'],
      a: ['1', 'i'], aU: ['1', 'i'], b: ['1', '\\sqrt[4]2', '\\sqrt2', '\\sqrt[4]8'], bU: ['1', '⁴√2', '√2', '⁴√8'],
      prod: [['1', '\\sqrt[4]2', '\\sqrt2', '\\sqrt[4]8'], ['i', 'i\\sqrt[4]2', 'i\\sqrt2', 'i\\sqrt[4]8']], sample: [[1, 0, -2, 3], [2, 5, 0, -1]],
      stepK: ['\\(i\\), a root of \\(x^2 + 1\\)', 'This polynomial has no real root, so no rational root, and a quadratic with no root in a field is irreducible over it.'],
      stepL: ['\\(\\sqrt[4]2\\), a root of \\(x^4 - 2\\)', 'Count along the other route. \\(\\Q(\\sqrt[4]2)\\) has degree 4 over \\(\\Q\\) and lies in \\(\\R\\), so it does not contain \\(i\\), and \\([L : \\Q(\\sqrt[4]2)] = 2\\). Therefore \\([L : \\Q] = 8\\) and \\([L : \\Q(i)] = 8/2 = 4\\): the polynomial \\(x^4 - 2\\) stays irreducible over \\(\\Q(i)\\).'],
      so: 'Adjoining \\(i\\) does not help to factor \\(x^4 - 2\\), and the proof needed no arithmetic in \\(\\Q(i)[x]\\): the two routes from \\(\\Q\\) to \\(L\\) must give the same total, \\(2 \\cdot 4 = 4 \\cdot 2 = 8\\). Compare the tower through \\(\\Q(\\sqrt2)\\), where the degree of \\(\\sqrt[4]2\\) does drop. \\(L\\) is the splitting field of \\(x^4 - 2\\), of degree 8 (§13.4).'
    },
    f16: {
      label: 'F₂ ⊂ F₄ ⊂ F₁₆', char: 2, m: 2, n: 2,
      F: ['F₂', '\\F_2'], K: ['F₄ = F₂(ω)', '\\F_4'], L: ['F₁₆ = F₄(β)', '\\F_{16}'],
      a: ['1', '\\omega'], aU: ['1', 'ω'], b: ['1', '\\beta'], bU: ['1', 'β'],
      prod: [['1', '\\beta'], ['\\omega', '\\omega\\beta']], sample: [[1, 0], [1, 1]],
      stepK: ['\\(\\omega\\), a root of \\(x^2 + x + 1\\)', 'This polynomial has no root in \\(\\F_2\\): its values at 0 and 1 are both 1. So \\(\\F_4 = \\{0, 1, \\omega, \\omega + 1\\}\\).'],
      stepL: ['\\(\\beta\\), a root of \\(x^2 + x + \\omega\\)', 'This polynomial has no root in \\(\\F_4\\): the expression \\(t^2 + t\\) takes only the values 0 and 1 on \\(\\F_4\\) (it is 0 at \\(0, 1\\) and 1 at \\(\\omega, \\omega + 1\\)), never \\(\\omega\\).'],
      so: 'For finite fields the tower law is a count. The grid says an element of \\(L\\) is a choice of 4 coefficients in \\(\\F_2\\), so \\(|L| = 2^4 = 16\\); the columns say it is a choice of 2 coefficients in \\(\\F_4\\), so \\(|L| = 4^2\\). In general \\(\\F_{p^m} \\subseteq \\F_{p^n}\\) forces \\(m \\mid n\\): there is no copy of \\(\\F_8\\) inside \\(\\F_{16}\\), because 3 does not divide 4.'
    }
  };
  /* TeX for a linear combination of the named elements with integer coefficients */
  const lin = (cs, names) => {
    let s = '';
    cs.forEach((c, i) => {
      if (!c) return;
      const mag = Math.abs(c), body = names[i] === '1' ? String(mag) : (mag === 1 ? '' : mag) + names[i];
      s += s === '' ? (c < 0 ? '-' : '') + body : (c < 0 ? ' - ' : ' + ') + body;
    });
    return s || '0';
  };
  DF.demo('tower', {
    title: 'Degrees multiply in a tower',
    caption: 'For fields \\(F \\subseteq K \\subseteq L\\): if \\(\\alpha_1, \\dots, \\alpha_m\\) is a basis of \\(K\\) over \\(F\\) and \\(\\beta_1, \\dots, \\beta_n\\) is a basis of \\(L\\) over \\(K\\), then the \\(mn\\) products \\(\\alpha_i\\beta_j\\) are a basis of \\(L\\) over \\(F\\). The reason is visible in the grid: an element of \\(L\\) is a combination of the columns with coefficients in \\(K\\), and each of those coefficients is a combination of the rows with coefficients in \\(F\\). So \\([L : F] = [L : K]\\,[K : F]\\), and the degree of every intermediate field divides \\([L : F]\\).'
  }, box => {
    const keys = Object.keys(TOWERS);
    let key = TOWERS[box.opts.tower] ? box.opts.tower : 'biquad', coef = null;
    const sel = box.select('tower', keys.map(k => [k, TOWERS[k].label]), key, v => { key = v; coef = null; });
    box.button('Another element of L', () => {
      const T = TOWERS[key];
      do { coef = A.range(T.m).map(() => A.range(T.n).map(() => (T.char === 2 ? Math.floor(Math.random() * 2) : Math.floor(Math.random() * 10) - 4))); } while (coef.every(r => r.every(c => c === 0)));
    }, 'ghost');
    const svg = box.svg('', 340, 300);
    const pane = box.pane('');
    const set = k => { key = k; sel.value = k; coef = null; };
    box.tries([
      { label: '∛2 and ω', note: 'Three rows and two columns: \\(6 = 3 \\cdot 2\\). The same field can be climbed through \\(\\Q(\\omega)\\) instead, as \\(6 = 2 \\cdot 3\\). Since the total is fixed, \\(\\sqrt[3]2\\) must still have degree 3 over \\(\\Q(\\omega)\\).', go: () => set('cuberoot') },
      { label: 'A degree that drops', note: 'Over \\(\\Q\\), \\(\\sqrt[4]2\\) has degree 4. Over \\(\\Q(\\sqrt2)\\) it has degree 2: the grid is \\(2 \\times 2\\), and \\(x^4 - 2\\) has split into \\((x^2 - \\sqrt2)(x^2 + \\sqrt2)\\).', go: () => set('fourth') },
      { label: 'A degree that does not drop', note: 'Over \\(\\Q(i)\\) the same \\(\\sqrt[4]2\\) still has degree 4: there are four columns. The total degree 8 is known from the other route (\\(4 \\cdot 2\\), through \\(\\Q(\\sqrt[4]2)\\)), and dividing by \\([\\Q(i) : \\Q] = 2\\) leaves 4.', go: () => set('gauss') },
      { label: 'Counting in finite fields', note: 'With finitely many elements the tower law is arithmetic: \\(16 = 4^2 = (2^2)^2\\). The four cells are a basis of \\(\\F_{16}\\) over \\(\\F_2\\).', go: () => set('f16') }
    ]);
    box.draw = () => {
      const T = TOWERS[key], m = T.m, n = T.n, c = coef || T.sample;
      /* the tower */
      svg.clear();
      const X = 228, ys = [44, 150, 256], bw = 178, bh = 40;
      [[0, 1, n, '[L : K] = ', T.bU, 'f1'], [1, 2, m, '[K : F] = ', T.aU, 'f2']].forEach(st => {
        const mid = (ys[st[0]] + ys[st[1]]) / 2;
        S('line', { x1: X, y1: ys[st[0]] + bh / 2, x2: X, y2: ys[st[1]] - bh / 2, class: 'si', 'stroke-width': 1.6 }, svg);
        S('text', { x: X + 10, y: mid - 1, 'font-size': 15, 'font-weight': 600, class: st[5] }, svg, st[3] + st[2]);
        S('text', { x: X + 10, y: mid + 15, 'font-size': 11.5, class: 'fm' }, svg, 'basis ' + st[4].join(', '));
      });
      [['L', T.L[0]], ['K', T.K[0]], ['F', T.F[0]]].forEach((nm, i) => {
        S('rect', { x: X - bw / 2, y: ys[i] - bh / 2, width: bw, height: bh, rx: 7, class: i === 0 ? 'fx sa' : 'fb sx', 'stroke-width': 1.4 }, svg);
        S('text', { x: X, y: ys[i] + 5, 'text-anchor': 'middle', 'font-size': 15 }, svg, nm[0] + ' = ' + nm[1]);
      });
      const bx = 100, ex = X - bw / 2 - 7;
      S('path', { d: 'M' + ex + ' ' + ys[0] + ' H' + bx + ' V' + ys[2] + ' H' + ex, class: 'fn sm', 'stroke-width': 1.2 }, svg);
      S('text', { x: bx - 9, y: ys[1] - 4, 'text-anchor': 'end', 'font-size': 15, 'font-weight': 600, class: 'fa' }, svg, '[L : F] = ' + (m * n));
      S('text', { x: bx - 9, y: ys[1] + 14, 'text-anchor': 'end', 'font-size': 12.5, class: 'fm' }, svg, '= ' + m + ' · ' + n);

      /* the grid of products */
      const cf = v => (v < 0 ? '−' + (-v) : String(v));
      let h = '<table class="gt" style="font-size:14.5px;border-spacing:3px"><thead><tr><th></th>' + T.b.map(b => '<th style="height:34px">' + DF.tex(b) + '</th>').join('') + '</tr></thead><tbody>';
      T.a.forEach((al, i) => {
        h += '<tr><th>' + DF.tex(al) + '</th>' + T.b.map((b, j) => '<td class="t' + (j + 1) + '" style="height:42px;padding:0 10px"><span class="dim" style="margin-right:5px">' + cf(c[i][j]) + ' ·</span>' + DF.tex(T.prod[i][j]) + '</td>').join('') + '</tr>';
      });
      pane.innerHTML = h + '</tbody></table>';
      DF.typeset(pane);
      pane.setLabel('Rows: a basis of K over F. Columns: a basis of L over K. Cells: the ' + (m * n) + ' products, a basis of L over F. Each column is a copy of K. The gray numbers are the coordinates of one element x of L.');

      box.stats([
        { k: '[K : F]', v: String(m), s: 'rows: ' + T.aU.join(', ') },
        { k: '[L : K]', v: String(n), s: 'columns: ' + T.bU.join(', ') },
        { k: '[L : F] = [L : K] · [K : F]', v: n + ' · ' + m + ' = ' + (m * n), state: 'good', s: 'cells of the grid' }
      ]);
      const cols = T.b.map((b, j) => '\\bigl(' + lin(c.map(r => r[j]), T.a) + '\\bigr)' + (b === '1' ? '\\cdot 1' : '\\,' + b)).join(' + ');
      const flat = lin([].concat.apply([], c), [].concat.apply([], T.prod));
      box.say('<div>The element \\(x\\) with the gray coordinates, read two ways:<br>\\(x = ' + cols + '\\), a combination of the ' + n + ' columns with coefficients in \\(K\\);<br>' +
        '\\(x = ' + flat + '\\), a combination of the ' + (m * n) + ' cells with coefficients in \\(F\\).</div>' +
        '<div style="margin-top:8px"><b>\\(K\\) over \\(F\\) has degree ' + m + '.</b> It is generated by ' + T.stepK[0] + '. ' + T.stepK[1] + '</div>' +
        '<div style="margin-top:8px"><b>\\(L\\) over \\(K\\) has degree ' + n + '.</b> It is generated by ' + T.stepL[0] + '. ' + T.stepL[1] + '</div>' +
        '<div style="margin-top:8px"><b>What divisibility gives.</b> ' + T.so + '</div>');
    };
  });

  /* ---------- sqrt-construct: the square root of a length, and the classical problems as degrees ---------- */
  DF.demo('sqrt-construct', {
    title: 'Constructing a square root',
    caption: 'Lay off lengths 1 and \\(a\\) along a line, draw the semicircle on the whole segment, and erect the perpendicular where the two lengths meet. Its height is \\(\\sqrt a\\). Together with \\(+, -, \\times, \\div\\) this is everything straightedge and compass can do, which is why every constructible length sits at the top of a tower of quadratic extensions of \\(\\Q\\) and has degree a power of 2. The three classical problems ask for lengths that fail this test.'
  }, box => {
    let a = 2;
    const sl = box.slider('a', { min: 0.2, max: 6, step: 0.01, value: 2, fmt: v => v.toFixed(2), onInput: v => { a = v; } });
    const svg = box.svg('', 480, 290);
    const set = v => { a = v; sl.value = v; };
    box.tries([
      { label: 'a = 2', note: 'The height is \\(\\sqrt2\\), the diagonal of the unit square. The angle at the top is a right angle because it stands on a diameter, so the two shaded triangles have the same angles and \\(1 : h = h : a\\).', go: () => set(2) },
      { label: 'a = 1', note: 'The perpendicular is a radius and the two triangles are congruent: \\(\\sqrt1 = 1\\). Move the slider to either side: for \\(a < 1\\) the root is larger than \\(a\\), for \\(a > 1\\) it is smaller.', go: () => set(1) },
      { label: 'A root of a root', note: 'Feed the output back in. With \\(a = \\sqrt2 \\approx 1.414\\) the height is \\(\\sqrt[4]2 \\approx 1.189\\), a number of degree \\(4 = 2 \\cdot 2\\) over \\(\\Q\\). Repeating the construction climbs a tower of quadratic extensions, and by the tower law the degrees reached are powers of 2.', go: () => set(Math.SQRT2) }
    ]);
    box.draw = () => {
      svg.clear();
      const x0 = 40, x1 = 440, yb = 240, sc = 400 / (1 + a), px = x0 + sc, h = Math.sqrt(a), hy = yb - h * sc, mx = 240;
      S('path', { d: 'M' + x0 + ' ' + yb + ' A200 200 0 0 1 ' + x1 + ' ' + yb, class: 'fn sx', 'stroke-width': 1.4 }, svg);
      S('polygon', { points: [x0, yb, px, yb, px, hy].join(' '), class: 'f2', 'fill-opacity': 0.17 }, svg);
      S('polygon', { points: [px, yb, x1, yb, px, hy].join(' '), class: 'f3', 'fill-opacity': 0.17 }, svg);
      S('polyline', { points: [x0, yb, px, hy, x1, yb].join(' '), class: 'fn sm', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, svg);
      S('line', { x1: mx, y1: yb, x2: px, y2: hy, class: 'sx', 'stroke-width': 1.1, 'stroke-dasharray': '4 4' }, svg);
      S('line', { x1: x0, y1: yb, x2: px, y2: yb, class: 's2', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, svg);
      S('line', { x1: px, y1: yb, x2: x1, y2: yb, class: 's3', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, svg);
      S('line', { x1: px, y1: yb, x2: px, y2: hy, class: 's1', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, svg);
      /* right angles at P and at H */
      const e = 9, dir = a >= 1 ? 1 : -1;
      S('path', { d: 'M' + (px + dir * e) + ' ' + yb + ' v' + (-e) + ' h' + (-dir * e), class: 'fn sm', 'stroke-width': 1 }, svg);
      const la = Math.hypot(x0 - px, yb - hy), lb = Math.hypot(x1 - px, yb - hy), u = [(x0 - px) / la * e, (yb - hy) / la * e], w = [(x1 - px) / lb * e, (yb - hy) / lb * e];
      S('path', { d: 'M' + (px + u[0]) + ' ' + (hy + u[1]) + ' L' + (px + u[0] + w[0]) + ' ' + (hy + u[1] + w[1]) + ' L' + (px + w[0]) + ' ' + (hy + w[1]), class: 'fn sm', 'stroke-width': 1 }, svg);
      S('circle', { cx: mx, cy: yb, r: 3, class: 'fb sx', 'stroke-width': 1.2 }, svg);
      [[x0, yb], [x1, yb], [px, yb], [px, hy]].forEach(pt => S('circle', { cx: pt[0], cy: pt[1], r: 3.6, class: 'fi' }, svg));
      S('text', { x: (x0 + px) / 2, y: yb + 19, 'text-anchor': 'middle', 'font-size': 15.5, 'font-weight': 600, class: 'f2' }, svg, '1');
      S('text', { x: (px + x1) / 2, y: yb + 19, 'text-anchor': 'middle', 'font-size': 15.5, 'font-weight': 600, class: 'f3' }, svg, 'a = ' + a.toFixed(2));
      [['A', x0], ['P', px], ['B', x1]].forEach(l => S('text', { x: l[1], y: yb + 38, 'text-anchor': 'middle', 'font-size': 13.5, class: 'fm' }, svg, l[0]));
      S('text', { x: px, y: hy - 11, 'text-anchor': 'middle', 'font-size': 15.5, 'font-weight': 600, class: 'f1' }, svg, 'PH = √a = ' + h.toFixed(3));
      const rad = (1 + a) / 2, off = Math.abs(1 - a) / 2;
      box.stats([
        { k: 'a', v: a.toFixed(3) },
        { k: 'height PH = √a', v: h.toFixed(4), state: 'good', s: 'check: ' + h.toFixed(4) + '² = ' + (h * h).toFixed(3) },
        { k: 'similar triangles: AP : PH = PH : PB', v: '1 : h = h : a', s: '1/' + h.toFixed(3) + ' = ' + (1 / h).toFixed(3) + ' and ' + h.toFixed(3) + '/' + a.toFixed(3) + ' = ' + (h / a).toFixed(3) },
        { k: 'Pythagoras from the center (dashed radius)', v: rad.toFixed(3) + '² − ' + off.toFixed(3) + '² = ' + (rad * rad - off * off).toFixed(3), s: 'radius (1 + a)/2, distance from center to P: |1 − a|/2' }
      ]);
      box.say('<div>The triangles \\(APH\\) and \\(HPB\\) have the same angles, so \\(\\dfrac{1}{h} = \\dfrac{h}{a}\\), that is \\(h^2 = a\\). One use of the compass has adjoined a root of \\(x^2 - a\\): an extension of degree 1 or 2. The classical problems, as degree computations:</div>' +
        '<table style="margin-top:8px"><tr><th>problem</th><th>length needed</th><th>degree over \\(\\Q\\)</th></tr>' +
        '<tr><td>a square root (this figure)</td><td>\\(\\sqrt a\\), for a length \\(a\\) already constructed</td><td><span class="ok">possible:</span> degree 1 or 2 over the field containing \\(a\\)</td></tr>' +
        '<tr><td>doubling the cube</td><td>\\(\\sqrt[3]2\\), the edge of a cube of volume 2</td><td><span class="no">impossible:</span> degree 3, because \\(x^3 - 2\\) is irreducible (Eisenstein at 2)</td></tr>' +
        '<tr><td>trisecting the angle \\(60^\\circ\\)</td><td>\\(\\cos 20^\\circ\\)</td><td><span class="no">impossible:</span> degree 3, because it is a root of \\(8x^3 - 6x - 1\\), which has no rational root</td></tr>' +
        '<tr><td>squaring the circle</td><td>\\(\\sqrt\\pi\\), the side of a square of area \\(\\pi\\)</td><td><span class="no">impossible:</span> no degree at all, because \\(\\pi\\) is transcendental, a root of no polynomial over \\(\\Q\\)</td></tr></table>' +
        '<div style="margin-top:8px">A constructible number lies in a field \\(K_m\\) at the top of a tower \\(\\Q = K_0 \\subset K_1 \\subset \\dots \\subset K_m\\) in which every step has degree 2, so \\([K_m : \\Q] = 2^m\\) and the degree of the number over \\(\\Q\\) divides \\(2^m\\): it is a power of 2. A number of degree 3 can never appear.</div>');
    };
  });

  /* ---------- roots: a polynomial's roots in the plane and its splitting field ---------- */
  const cis = (r, deg) => [r * Math.cos(deg * Math.PI / 180), r * Math.sin(deg * Math.PI / 180)];
  const C3 = Math.cbrt(2), R4 = Math.pow(2, 0.25), S2 = Math.SQRT2;
  const allRoots = n => A.range(n);
  const POLYS = {
    'x2-2': {
      label: 'x² − 2', n: 2, fact: 'irreducible over Q', roots: [cis(S2, 0), cis(S2, 180)], names: ['√2', '−√2'], circle: [S2, '√2'], field: 'Q(√2)', deg: 2, first: 0,
      why: 'Irreducible by Eisenstein at 2. The two roots are \\(\\pm\\sqrt2\\), so adjoining one brings the other: the splitting field is \\(\\Q(\\sqrt2)\\), of degree \\(2 = 2!\\).',
      one: () => ({ field: 'Q(√2)', deg: 2, has: [0, 1], why: 'The other root is the negative of this one. For a quadratic, one root always gives the other, because the two roots add up to minus the coefficient of \\(x\\).' })
    },
    'x3-1': {
      label: 'x³ − 1', n: 3, fact: '(x − 1)(x² + x + 1)', roots: [0, 120, 240].map(t => cis(1, t)), names: ['1', 'ω', 'ω²'], circle: [1, '1'], field: 'Q(ω) = Q(√−3)', deg: 2, first: 1,
      why: 'Reducible: \\(x^3 - 1 = (x - 1)(x^2 + x + 1)\\). The root 1 costs nothing, and the other two are \\(\\omega = \\frac{-1 + \\sqrt{-3}}{2}\\) and \\(\\omega^2 = \\bar\\omega\\), the roots of the quadratic factor. So the splitting field is \\(\\Q(\\omega) = \\Q(\\sqrt{-3})\\), of degree 2, not 3. In general the splitting field of \\(x^n - 1\\) is \\(\\Q(\\zeta_n)\\), of degree \\(\\varphi(n)\\).',
      one: i => (i === 0 ? { field: 'Q', deg: 1, has: [0], why: 'The root 1 is rational: adjoining it gives nothing new, and the two nonreal roots are missing.' } :
        { field: 'Q(ω)', deg: 2, has: [0, 1, 2], why: 'The other nonreal root is the square of this one (and its complex conjugate), and 1 is rational.' })
    },
    'x3-2': {
      label: 'x³ − 2', n: 3, fact: 'irreducible over Q', roots: [0, 120, 240].map(t => cis(C3, t)), names: ['∛2', 'ω∛2', 'ω²∛2'], circle: [C3, '∛2'], field: 'Q(∛2, ω)', deg: 6, first: 0,
      why: 'Irreducible by Eisenstein at 2, so one root generates a field of degree 3. The field \\(\\Q(\\sqrt[3]2)\\) lies inside \\(\\R\\), so it contains only the real root. The other two are \\(\\omega\\sqrt[3]2\\) and \\(\\omega^2\\sqrt[3]2\\), and \\(\\omega\\) is a root of \\(x^2 + x + 1\\), which has no real root and so stays irreducible over \\(\\Q(\\sqrt[3]2)\\). The splitting field is \\(\\Q(\\sqrt[3]2, \\omega)\\), of degree \\(3 \\cdot 2 = 6 = 3!\\), the largest a cubic allows.',
      one: i => ({ field: ['Q(∛2)', 'Q(ω∛2)', 'Q(ω²∛2)'][i], deg: 3, has: [i], why: (i === 0 ? 'This field lies inside \\(\\R\\), so the two nonreal roots are not in it.' : 'This field is isomorphic to \\(\\Q(\\sqrt[3]2)\\), since the two generators have the same minimal polynomial, but it is a different subfield of \\(\\C\\).') + ' If a field of degree 3 contained two of the roots it would contain their ratio, which is \\(\\omega\\) or \\(\\omega^2\\), an element of degree 2; and 2 does not divide 3.' })
    },
    'x3-3x+1': {
      label: 'x³ − 3x + 1', n: 3, fact: 'irreducible over Q', roots: [40, 80, 160].map(t => [2 * Math.cos(t * Math.PI / 180), 0]), names: ['2cos 40°', '2cos 80°', '2cos 160°'], circle: null, flat: true, field: 'Q(α), α = 2cos 40°', deg: 3, first: 0,
      why: 'Irreducible: a rational root would have to be \\(\\pm1\\), and neither is one. All three roots are real: \\(2\\cos 40^\\circ, 2\\cos 80^\\circ, 2\\cos 160^\\circ\\). Because \\(2\\cos 2t = (2\\cos t)^2 - 2\\), if \\(\\alpha\\) is a root then so is \\(\\alpha^2 - 2\\), and the third root is \\(-\\alpha - (\\alpha^2 - 2)\\) since the roots add up to 0. So one root generates all three, and the splitting field has degree 3, half of \\(3!\\). Compare \\(x^3 - 2\\): the bound \\(n!\\) is only a bound. (The discriminant is \\(81 = 9^2\\), a square, which is the test of §14.6.)',
      one: () => ({ field: 'Q(α)', deg: 3, has: [0, 1, 2], why: 'If \\(\\alpha\\) is the chosen root, the other two are \\(\\alpha^2 - 2\\) and \\(2 - \\alpha - \\alpha^2\\), polynomials in \\(\\alpha\\).' })
    },
    'x4-2': {
      label: 'x⁴ − 2', n: 4, fact: 'irreducible over Q', roots: [0, 90, 180, 270].map(t => cis(R4, t)), names: ['⁴√2', 'i⁴√2', '−⁴√2', '−i⁴√2'], circle: [R4, '⁴√2'], field: 'Q(⁴√2, i)', deg: 8, first: 0,
      why: 'Irreducible by Eisenstein at 2, so \\([\\Q(\\sqrt[4]2) : \\Q] = 4\\). That field is real: it contains \\(\\pm\\sqrt[4]2\\) but not \\(\\pm i\\sqrt[4]2\\). The ratio of two roots is a power of \\(i\\), so the splitting field is \\(\\Q(\\sqrt[4]2, i)\\), and \\(i\\) has degree 2 over the real field \\(\\Q(\\sqrt[4]2)\\): the degree is \\(4 \\cdot 2 = 8\\), well below \\(4! = 24\\).',
      one: i => ({ field: i % 2 ? 'Q(i⁴√2)' : 'Q(⁴√2)', deg: 4, has: [i, (i + 2) % 4], why: 'It contains the chosen root \\(\\alpha\\) and \\(-\\alpha\\). If it also contained \\(i\\alpha\\) it would contain \\(i\\), hence all four roots, and it would be the whole splitting field; but that has degree 8, not 4.' })
    },
    'x4+1': {
      label: 'x⁴ + 1', n: 4, fact: 'irreducible over Q', roots: [45, 135, 225, 315].map(t => cis(1, t)), names: ['ζ', 'ζ³', 'ζ⁵', 'ζ⁷'], circle: [1, '1'], field: 'Q(ζ₈) = Q(i, √2)', deg: 4, first: 0,
      why: 'The roots are the primitive 8th roots of unity, \\(\\zeta = \\frac{1 + i}{\\sqrt2}\\) and its odd powers, and \\(x^4 + 1 = \\Phi_8(x)\\) is irreducible: substituting \\(x + 1\\) gives \\(x^4 + 4x^3 + 6x^2 + 4x + 2\\), which is Eisenstein at 2. Since \\(\\zeta^2 = i\\) and \\(\\zeta + \\zeta^{-1} = \\sqrt2\\), the splitting field is \\(\\Q(\\zeta_8) = \\Q(i, \\sqrt2)\\), of degree \\(4 = \\varphi(8)\\).',
      one: () => ({ field: 'Q(ζ₈)', deg: 4, has: [0, 1, 2, 3], why: 'The four roots are the odd powers of any one of them, and powers of an element stay in the field it generates.' })
    },
    'x4-4': {
      label: 'x⁴ − 4', n: 4, fact: '(x² − 2)(x² + 2)', roots: [0, 90, 180, 270].map(t => cis(S2, t)), names: ['√2', 'i√2', '−√2', '−i√2'], circle: [S2, '√2'], field: 'Q(√2, i)', deg: 4, first: 0,
      why: 'Reducible: \\(x^4 - 4 = (x^2 - 2)(x^2 + 2)\\). Adjoin \\(\\sqrt2\\) (degree 2), then \\(i\\sqrt2\\), which is not real and so has degree 2 over \\(\\Q(\\sqrt2)\\). Since \\(i = i\\sqrt2/\\sqrt2\\), the splitting field is \\(\\Q(\\sqrt2, i)\\), of degree 4. This is the same field as the splitting field of \\(x^4 + 1\\), yet no single root of \\(x^4 - 4\\) generates it.',
      one: i => (i % 2 ? { field: 'Q(√−2)', deg: 2, has: [1, 3], why: 'It contains \\(\\pm i\\sqrt2\\). If it contained \\(\\sqrt2\\) as well it would contain \\(i\\), and so the whole splitting field of degree 4; but it has degree 2.' } :
        { field: 'Q(√2)', deg: 2, has: [0, 2], why: 'It lies inside \\(\\R\\), so it contains the two real roots and neither of the others.' })
    },
    'x4+4': {
      label: 'x⁴ + 4', n: 4, fact: '(x² + 2x + 2)(x² − 2x + 2)', roots: [45, 135, 225, 315].map(t => cis(S2, t)), names: ['1 + i', '−1 + i', '−1 − i', '1 − i'], circle: [S2, '√2'], field: 'Q(i)', deg: 2, first: 0,
      why: 'It looks like \\(x^4 + 1\\), but it factors: \\(x^4 + 4 = (x^2 + 2)^2 - (2x)^2 = (x^2 + 2x + 2)(x^2 - 2x + 2)\\). The roots are \\(\\pm 1 \\pm i\\), all in \\(\\Q(i)\\). A quartic whose splitting field has degree only 2.',
      one: () => ({ field: 'Q(i)', deg: 2, has: [0, 1, 2, 3], why: 'Each root is \\(\\pm1 \\pm i\\), so any one of them gives \\(i\\), and then all four.' })
    },
    'x5-1': {
      label: 'x⁵ − 1', n: 5, fact: '(x − 1)(x⁴ + x³ + x² + x + 1)', roots: A.range(5).map(k => cis(1, 72 * k)), names: ['1', 'ζ', 'ζ²', 'ζ³', 'ζ⁴'], circle: [1, '1'], field: 'Q(ζ₅)', deg: 4, first: 1,
      why: '\\(x^5 - 1 = (x - 1)\\,\\Phi_5(x)\\), and \\(\\Phi_5(x) = x^4 + x^3 + x^2 + x + 1\\) is irreducible (substitute \\(x + 1\\) and apply Eisenstein at 5). Its roots are the powers \\(\\zeta, \\zeta^2, \\zeta^3, \\zeta^4\\) of \\(\\zeta = e^{2\\pi i/5}\\). So the splitting field is \\(\\Q(\\zeta_5)\\), of degree \\(4 = \\varphi(5)\\): not 5, and far below \\(5! = 120\\). In general the splitting field of \\(x^n - 1\\) is \\(\\Q(\\zeta_n)\\), of degree \\(\\varphi(n)\\).',
      one: i => (i === 0 ? { field: 'Q', deg: 1, has: [0], why: 'The root 1 is rational: adjoining it gives nothing new.' } :
        { field: 'Q(ζ₅)', deg: 4, has: [0, 1, 2, 3, 4], why: 'Because 5 is prime, every fifth root of unity other than 1 is primitive: all five roots are powers of this one.' })
    },
    'x6-1': {
      label: 'x⁶ − 1', n: 6, fact: '(x − 1)(x + 1)(x² + x + 1)(x² − x + 1)', roots: A.range(6).map(k => cis(1, 60 * k)), names: ['1', 'ζ', 'ζ² = ω', '−1', 'ζ⁴ = ω²', 'ζ⁵'], circle: [1, '1'], field: 'Q(ζ₆) = Q(√−3)', deg: 2, first: 1,
      why: '\\(x^6 - 1 = (x - 1)(x + 1)(x^2 + x + 1)(x^2 - x + 1) = \\Phi_1\\Phi_2\\Phi_3\\Phi_6\\). The six roots are \\(\\pm1, \\pm\\omega, \\pm\\omega^2\\), and \\(\\zeta = e^{2\\pi i/6} = \\frac{1 + \\sqrt{-3}}{2}\\). So the splitting field is \\(\\Q(\\zeta_6) = \\Q(\\sqrt{-3})\\), of degree \\(2 = \\varphi(6)\\): a polynomial of degree 6 whose splitting field is quadratic. In general the splitting field of \\(x^n - 1\\) is \\(\\Q(\\zeta_n)\\), of degree \\(\\varphi(n)\\).',
      one: i => (i % 3 === 0 ? { field: 'Q', deg: 1, has: [0, 3], why: 'The roots \\(1\\) and \\(-1\\) are rational, so they lie in every field; the four nonreal roots are missing.' } :
        { field: 'Q(√−3)', deg: 2, has: [0, 1, 2, 3, 4, 5], why: 'Each nonreal root is \\(\\frac{\\pm1 \\pm \\sqrt{-3}}{2}\\), so it generates \\(\\Q(\\sqrt{-3})\\), which contains all six.' })
    }
  };
  DF.demo('roots', {
    title: 'Roots in the plane and the splitting field',
    caption: 'The splitting field of \\(f(x)\\) over \\(\\Q\\) is the smallest subfield of \\(\\C\\) containing all the roots of \\(f\\). Adjoining one root of an irreducible factor of degree \\(d\\) costs degree \\(d\\); the question is how many of the other roots come along for free. Sometimes none do (\\(x^3 - 2\\)), sometimes all of them (\\(x^4 + 1\\)). The degree of the splitting field of a polynomial of degree \\(n\\) divides \\(n!\\), and is often much smaller.'
  }, box => {
    const keys = ['x2-2', 'x3-1', 'x3-2', 'x3-3x+1', 'x4-2', 'x4+1', 'x4-4', 'x4+4', 'x5-1', 'x6-1'];
    let key = POLYS[box.opts.poly] ? box.opts.poly : 'x3-2', one = false, sel = POLYS[key].first;
    const ps = box.select('polynomial', keys.map(k => [k, POLYS[k].label]), key, v => { key = v; sel = POLYS[v].first; });
    const chk = box.check('adjoin just one root (click a root to choose it)', false, v => { one = v; });
    const svg = box.svg('', 380, 396);
    const set = (k, o, s) => { key = k; ps.value = k; one = o; chk.value = o; sel = s == null ? POLYS[k].first : s; };
    box.tries([
      { label: 'One root is not enough', note: '\\(\\Q(\\sqrt[3]2)\\) lies inside \\(\\R\\), so it contains the real root of \\(x^3 - 2\\) and nothing else. The other two roots need \\(\\omega\\): the splitting field has degree \\(3 \\cdot 2 = 6\\).', go: () => set('x3-2', true, 0) },
      { label: 'One root is enough', note: 'The roots of \\(x^4 + 1\\) are the primitive 8th roots of unity, and each is a power of any other. One root generates the whole splitting field: degree 4, although \\(4! = 24\\).', go: () => set('x4+1', true, 0) },
      { label: 'Half of the roots', note: '\\(\\Q(\\sqrt[4]2)\\) has degree 4 and contains two of the four roots of \\(x^4 - 2\\). The other two need \\(i\\), which doubles the degree to 8.', go: () => set('x4-2', true, 0) },
      { label: 'A cubic of degree 3', note: 'Irreducible like \\(x^3 - 2\\), but here each root is a polynomial in any other, so the splitting field has degree 3 and not 6.', go: () => set('x3-3x+1', true, 0) }
    ]);
    box.draw = () => {
      const T = POLYS[key], n = T.n;
      if (sel == null || sel >= n) sel = T.first;
      const O = T.one(sel), has = new Set(O.has), whole = O.has.length === n;
      svg.clear();
      const cx = 190, cy = 180, maxmod = Math.max.apply(null, T.roots.map(z => Math.hypot(z[0], z[1])).concat(1)), unit = 118 / maxmod;
      const X = z => cx + z[0] * unit, Y = z => cy - z[1] * unit;
      S('line', { x1: cx - 166, y1: cy, x2: cx + 166, y2: cy, class: 'sx', 'stroke-width': 1 }, svg);
      S('line', { x1: cx, y1: cy - 166, x2: cx, y2: cy + 166, class: 'sx', 'stroke-width': 1 }, svg);
      S('text', { x: cx + 168, y: cy + 15, 'text-anchor': 'end', 'font-size': 11, class: 'fm' }, svg, 'Re');
      S('text', { x: cx - 7, y: cy - 158, 'text-anchor': 'end', 'font-size': 11, class: 'fm' }, svg, 'Im');
      [[1, 0, '1'], [-1, 0, '−1'], [0, 1, 'i'], [0, -1, '−i']].forEach(t => {
        const x = X(t), y = Y(t), taken = T.roots.some(z => Math.hypot(z[0] - t[0], z[1] - t[1]) < 0.12);
        S('line', t[1] === 0 ? { x1: x, y1: y - 4, x2: x, y2: y + 4, class: 'sx', 'stroke-width': 1 } : { x1: x - 4, y1: y, x2: x + 4, y2: y, class: 'sx', 'stroke-width': 1 }, svg);
        if (!taken) S('text', t[1] === 0 ? { x: x - t[0] * 11, y: y + 15, 'text-anchor': 'middle', 'font-size': 10.5, class: 'fm' } : { x: x - 7, y: y + t[1] * 13 + 4, 'text-anchor': 'end', 'font-size': 10.5, class: 'fm' }, svg, t[2]);
      });
      if (T.circle) S('circle', { cx, cy, r: T.circle[0] * unit, class: 'fn sm', 'stroke-width': 1.1, 'stroke-dasharray': '4 4' }, svg);
      T.roots.forEach((z, i) => {
        const x = X(z), y = Y(z), mod = Math.hypot(z[0], z[1]) || 1, ux = z[0] / mod, uy = z[1] / mod, inF = has.has(i);
        const g = S('g', { class: 'click' }, svg);
        if (one && i === sel) S('circle', { cx: x, cy: y, r: 12.5, class: 'fn si', 'stroke-width': 1.6 }, g);
        S('circle', { cx: x, cy: y, r: 7.5, class: !one ? 'f2' : i === sel ? 'f1' : inF ? 'f3' : 'fb sm', 'stroke-width': 1.6 }, g);
        let lx = x + ux * 17, ly = y - uy * 17 + 4.5, anchor = ux > 0.25 ? 'start' : ux < -0.25 ? 'end' : 'middle';
        if (T.flat) { lx = x; ly = y - 16; anchor = 'middle'; }
        else if (Math.abs(uy) < 0.2) { lx = x + ux * 6; ly = y - 13; }
        else if (Math.abs(ux) < 0.2) { lx = x + 12; anchor = 'start'; }
        S('text', { x: lx, y: ly, 'text-anchor': anchor, 'font-size': 13.5, 'font-weight': one && inF ? 600 : 400, class: one && !inF ? 'fm' : '' }, g, T.names[i]);
        press(g, () => { sel = i; one = true; chk.value = true; box.redraw(); });
      });
      if (one) {
        const ly = 372;
        S('circle', { cx: 24, cy: ly, r: 6, class: 'f1' }, svg); S('text', { x: 35, y: ly + 4, 'font-size': 11.5, class: 'fm' }, svg, 'the adjoined root α');
        S('circle', { cx: 150, cy: ly, r: 6, class: 'f3' }, svg); S('text', { x: 161, y: ly + 4, 'font-size': 11.5, class: 'fm' }, svg, 'also in Q(α)');
        S('circle', { cx: 250, cy: ly, r: 5.4, class: 'fb sm', 'stroke-width': 1.5 }, svg); S('text', { x: 261, y: ly + 4, 'font-size': 11.5, class: 'fm' }, svg, 'not in Q(α)');
      }
      S('text', { x: 190, y: 391, 'text-anchor': 'middle', 'font-size': 11.5, class: 'fm' }, svg, T.circle ? 'All ' + n + ' roots lie on the circle |z| = ' + T.circle[1] + (T.circle[0] === 1 ? '' : ' ≈ ' + T.circle[0].toFixed(3)) + '.' : 'All ' + n + ' roots are real: ' + T.roots.map(z => z[0].toFixed(3).replace('-', '−')).join(', ') + '.');
      const fact = [1, 1, 2, 6, 24, 120, 720][n];
      const tiles = [
        { k: 'f(x)', v: sv(T.label), s: T.fact },
        { k: 'splitting field K', v: sv(T.field) },
        { k: '[K : Q]', v: String(T.deg), c: 'big', s: 'divides n! = ' + fact + (T.deg === fact ? ', and here equals it' : '') }
      ];
      if (one) tiles.push({ k: 'α = ' + T.names[sel] + ' alone: ' + O.field, v: 'degree ' + O.deg, state: whole ? 'good' : 'bad', s: 'contains ' + O.has.length + ' of the ' + n + ' roots' + (whole ? ': it is the splitting field' : '') });
      box.stats(tiles);
      box.say('<div>' + T.why + '</div>' + (one ? '<div style="margin-top:8px"><b>Adjoin only α = ' + T.names[sel] + '.</b> The field ' + mono(O.field) + ' has degree ' + O.deg + ' over \\(\\Q\\) and contains ' +
        (whole ? 'all ' + n + ' roots' : O.has.length === 1 ? 'only this root' : 'the roots ' + mono(O.has.map(i => T.names[i]).join(', ')) + ' and no others') + '. ' + O.why + '</div>' : ''));
    };
  });

  /* ---------- cyclo: roots of unity, cyclotomic polynomials, and the Galois action ---------- */
  const cycloMemo = {};
  /* exact division of integer polynomials (constant term first) by a monic divisor */
  const divExact = (a, b) => {
    a = a.slice();
    const q = new Array(a.length - b.length + 1).fill(0);
    for (let s = a.length - b.length; s >= 0; s--) { const c = a[s + b.length - 1]; q[s] = c; if (c) for (let i = 0; i < b.length; i++) a[s + i] -= c * b[i]; }
    return q;
  };
  /* Φ_n = (x^n − 1) divided by Φ_d for every proper divisor d of n */
  function cyclotomic(n) {
    if (cycloMemo[n]) return cycloMemo[n];
    let c = new Array(n + 1).fill(0); c[0] = -1; c[n] = 1;
    A.divisors(n).forEach(d => { if (d < n) c = divExact(c, cyclotomic(d)); });
    return (cycloMemo[n] = c);
  }
  /* (Z/nZ)^× as a product of cyclic groups, one or two for each prime power in n */
  function unitGroup(n) {
    const parts = [];
    A.factor(n).forEach(f => {
      const p = f[0], e = f[1];
      if (p === 2) { if (e >= 2) parts.push(2); if (e >= 3) parts.push(Math.pow(2, e - 2)); }
      else parts.push(Math.pow(p, e - 1) * (p - 1));
    });
    parts.sort((x, y) => x - y);
    return { parts, exponent: parts.reduce((l, x) => A.lcm(l, x), 1), cyclic: parts.length <= 1, str: parts.length ? parts.map(x => 'Z' + A.sub(x)).join(' × ') : 'the trivial group' };
  }
  /* exposed so the arithmetic can be unit-tested */
  DF.fieldsKit = { makeField, cyclotomic, unitGroup };
  /* a polynomial with integer coefficients as HTML; coefficients other than 0, 1, −1 are emphasized */
  const polyHTML = c => {
    let s = '';
    for (let i = c.length - 1; i >= 0; i--) {
      const v = c[i]; if (!v) continue;
      const mag = Math.abs(v); let body = (mag === 1 && i > 0 ? '' : String(mag)) + (i === 0 ? '' : 'x' + (i > 1 ? A.sup(i) : ''));
      if (mag > 1) body = '<b class="no">' + body + '</b>';
      s += s === '' ? (v < 0 ? '−' : '') + body : (v < 0 ? ' − ' : ' + ') + body;
    }
    return s || '0';
  };
  DF.demo('cyclo', {
    title: 'Roots of unity and cyclotomic polynomials',
    caption: 'The \\(n\\)-th roots of unity are the powers of \\(\\zeta = e^{2\\pi i/n}\\), and each has an exact order \\(d\\) dividing \\(n\\). The roots of order exactly \\(d\\) are the primitive \\(d\\)-th roots of unity, and \\(\\Phi_d(x)\\) is the polynomial with exactly those roots. Sorting the roots by order gives \\(x^n - 1 = \\prod_{d \\mid n} \\Phi_d(x)\\). Each \\(\\Phi_d\\) has integer coefficients and degree \\(\\varphi(d)\\), and it is irreducible over \\(\\Q\\), so \\([\\Q(\\zeta_n) : \\Q] = \\varphi(n)\\). In the Galois view, \\(\\sigma_a\\) raises every root of unity to the power \\(a\\); the map \\(a \\mapsto \\sigma_a\\) is the isomorphism \\((\\Z/n\\Z)^\\times \\cong \\Gal(\\Q(\\zeta_n)/\\Q)\\) of §14.5.'
  }, box => {
    let n = K.clampInt(box.opts.n, 1, 210, 12), gal = box.opts.mode === 'galois', a = null, selD = null;
    const sl = box.slider('n', { min: 1, max: 60, value: Math.min(n, 60), fmt: v => String(v >= 60 && n > 60 ? n : v), onInput: v => { n = v; selD = null; tb.value = String(v); tb.error(''); } });
    const tb = box.text('or type n (up to 210)', String(n), v => {
      const m = parseInt(v, 10);
      if (!/^\s*\d+\s*$/.test(v) || m < 1 || m > 210) throw new Error('a whole number from 1 to 210');
      setN(m);
    }, 58);
    const gc = box.check('Galois action: σₐ sends ζ to ζᵃ', gal, v => { gal = v; });
    function setN(m) { n = m; selD = null; sl.value = Math.min(m, 60); tb.value = String(m); tb.error(''); }
    const setGal = (v, aa) => { gal = v; gc.value = v; a = aa == null ? null : aa; };
    const svg = box.svg('', 400, 392);
    const pane = box.pane('');
    K.onPick(pane, x => { a = x; box.redraw(); });
    K.onPick(box.out, d => { selD = selD === d ? null : d; box.redraw(); });
    box.tries([
      { label: 'n = 12', note: 'The twelve roots sort themselves by order: \\(1\\) has order 1, \\(-1\\) order 2, then two roots each of orders 3, 4 and 6, and four of order 12. So \\(x^{12} - 1\\) is a product of six cyclotomic polynomials of degrees \\(1 + 1 + 2 + 2 + 2 + 4 = 12\\), and \\(\\Phi_{12}(x) = x^4 - x^2 + 1\\). Click a divisor in the table to see its roots.', go: () => { setN(12); setGal(false); } },
      { label: 'n = 7, a = 3', note: 'The powers of 3 mod 7 are \\(3, 2, 6, 4, 5, 1\\): 3 generates \\((\\Z/7\\Z)^\\times\\). So \\(\\sigma_3\\) carries the six primitive 7th roots around a single 6-cycle, and it generates the Galois group, which is cyclic of order 6.', go: () => { setN(7); setGal(true, 3); } },
      { label: 'n = 8: not cyclic', note: '\\((\\Z/8\\Z)^\\times = \\{1, 3, 5, 7\\}\\) and \\(3^2 \\equiv 5^2 \\equiv 7^2 \\equiv 1\\). Every \\(\\sigma_a\\) has order at most 2: choose each \\(a\\) in turn and the arrows only swap pairs. No single automorphism generates the group; it is \\(Z_2 \\times Z_2\\), and \\(\\Q(\\zeta_8) = \\Q(i, \\sqrt2)\\) has three quadratic subfields.', go: () => { setN(8); setGal(true, 3); } },
      { label: 'n = 105', note: 'For every \\(n < 105\\) the coefficients of \\(\\Phi_n\\) are \\(0\\) and \\(\\pm1\\). \\(\\Phi_{105}\\) has degree 48 and contains \\(-2x^{41}\\) and \\(-2x^7\\): 105 = 3 · 5 · 7 is the smallest product of three distinct odd primes.', go: () => { setN(105); setGal(false); selD = 105; } }
    ]);
    box.draw = () => {
      const divs = A.divisors(n), ph = A.phi(n), colorOf = d => divs.indexOf(d) % 12 + 1, ordOf = k => n / A.gcd(k, n);
      const units = A.range(n).filter(k => A.gcd(k, n) === 1), U = unitGroup(n);
      const order = x => { let m = 1, y = x % n; const one = 1 % n; while (y !== one && m <= n) { y = y * x % n; m++; } return m; };
      const uname = u => (n === 1 ? 1 : u);
      if (a == null || a >= n || A.gcd(a, n) !== 1) a = (U.cyclic ? units.find(u => order(u) === ph) : units[1]) || units[0];
      if (selD != null && n % selD !== 0) selD = null;
      const showD = selD != null ? selD : n, mA = order(a);

      svg.clear();
      const cx = 200, cy = 196, R = 150, rr = Math.max(1.7, Math.min(7.5, 0.36 * TAU * R / n));
      const pt = k => [cx + R * Math.cos(TAU * k / n), cy - R * Math.sin(TAU * k / n)];
      S('line', { x1: cx - R - 28, y1: cy, x2: cx + R + 28, y2: cy, class: 'sg', 'stroke-width': 1 }, svg);
      S('line', { x1: cx, y1: cy - R - 28, x2: cx, y2: cy + R + 28, class: 'sg', 'stroke-width': 1 }, svg);
      S('circle', { cx, cy, r: R, class: 'fn sx', 'stroke-width': 1 }, svg);
      if (gal && n > 1) {
        new Set(A.range(n).map(k => colorOf(ordOf(k)))).forEach(c => K.arrowDef(svg, box.id + '-m' + c, 'f' + c));
        const sw = n <= 30 ? 1.5 : n <= 80 ? 1 : 0.6;
        for (let k = 0; k < n; k++) {
          const j = a * k % n, d = ordOf(k);
          if (j === k || (selD != null && d !== selD)) continue;
          const back = a * j % n === k;
          if (back && j < k) continue;
          const url = 'url(#' + box.id + '-m' + colorOf(d) + ')';
          chord(svg, pt(k), pt(j), rr * (d === showD ? 1.3 : 1) + 3, { class: 's' + colorOf(d), 'stroke-width': sw, 'marker-end': url, 'marker-start': back ? url : null, opacity: d === n || selD != null ? 0.95 : 0.5 });
        }
      }
      for (let k = 0; k < n; k++) {
        const P0 = pt(k), d = ordOf(k), em = d === showD;
        S('circle', { cx: P0[0], cy: P0[1], r: em ? rr * 1.3 : rr, class: 'f' + colorOf(d) + (em ? ' si' : ''), 'stroke-width': Math.min(1.6, rr * 0.3), opacity: selD != null && !em ? 0.22 : 1 }, svg);
        if (n <= 36) S('text', { x: cx + (R + 19) * Math.cos(TAU * k / n), y: cy - (R + 19) * Math.sin(TAU * k / n) + 4, 'text-anchor': 'middle', 'font-size': n <= 20 ? 12 : 10.5, class: em ? 'mono' : 'fm mono', 'font-weight': em ? 600 : 400 }, svg, String(k));
      }
      svg.setLabel((n <= 36 ? 'The dot marked k is ζᵏ, where ζ = e^(2πi/' + n + '). ' : 'The ' + n + ' powers of ζ = e^(2πi/' + n + '), counterclockwise from 1 on the right. ') + 'One color for each order d; outlined: the ' + A.phi(showD) + ' roots of order ' + showD + (showD === n ? ' (the primitive ' + nth(n) + ' roots of unity)' : '') + '.' +
        (gal && n > 1 ? ' Arrows: σ' + A.sub(a) + ' sends ζᵏ to ζ' + A.sup(a) + 'ᵏ.' : ''));

      /* the unit group as a row of chips */
      pane.pane.hidden = !gal;
      if (gal) {
        pane.innerHTML = '<div class="elts">' + units.map(u => chip(u === a ? 'on' : U.cyclic && ph > 1 && order(u) === ph ? 'mark' : '', u, uname(u), 'min-width:34px;text-align:center')).join('') + '</div>';
        pane.setLabel('(Z/' + n + 'Z)ˣ: the ' + ph + ' classes a prime to ' + n + '. Choose a to see σₐ.' + (U.cyclic && ph > 1 ? ' Outlined: the ' + A.phi(ph) + ' generators of this cyclic group.' : ''));
      }

      const tiles = [
        { k: 'φ(' + n + ')', v: String(ph), c: 'big', s: 'primitive ' + nth(n) + ' roots of unity = degree of Φ' + A.sub(n) },
        { k: '[Q(ζ' + A.sub(n) + ') : Q]', v: String(ph), c: 'big', s: 'because Φ' + A.sub(n) + ' is irreducible over Q' }
      ];
      if (gal) {
        tiles.push({ k: '(Z/' + n + 'Z)ˣ ≅ Gal(Q(ζ' + A.sub(n) + ')/Q)', v: ph === 1 ? 'trivial' : sv(U.str), state: U.cyclic ? 'good' : 'bad', s: ph === 1 ? 'Q(ζ' + A.sub(n) + ') = Q' : U.cyclic ? 'cyclic of order ' + ph : 'order ' + ph + ', not cyclic: every element has order dividing ' + U.exponent });
        tiles.push({ k: 'order of σ' + A.sub(uname(a)), v: String(mA), s: 'the order of ' + uname(a) + ' mod ' + n + (ph > 1 && mA === ph ? ': a generator' : '') });
      } else tiles.push({ k: 'divisors of ' + n, v: String(divs.length), s: 'one irreducible factor Φ<sub>d</sub> of xⁿ − 1 for each' });
      box.stats(tiles);

      let out = '';
      if (gal) {
        const pwrs = []; { let y = a % n; for (let i = 0; i < Math.min(mA, 16); i++) { pwrs.push(y); y = y * a % n; } }
        let cyc = '';
        if (ph <= 24) {
          const seen = new Set(), list = [];
          units.forEach(u => { if (seen.has(u)) return; const c = []; let y = u; while (!seen.has(y)) { seen.add(y); c.push(y); y = y * a % n; } list.push(c); });
          cyc = ': ' + mono(list.map(c => '(' + c.map(k => pw('ζ', k)).join(' ') + ')').join(' '));
        }
        const fixed = A.gcd(a - 1, n);
        out += '<div><b>σ' + A.sub(uname(a)) + '</b> ' + (uname(a) === 1 ? 'is the identity: it sends every root of unity to itself. ' : 'sends every root of unity ζᵏ to ζ' + A.sup(a) + 'ᵏ. ') +
          (n > 1 ? 'Powers of ' + a + ' mod ' + n + ': ' + mono(pwrs.join(', ') + (mA > 16 ? ', …' : '')) + ', so σ' + A.sub(a) + ' has order <b>' + mA + '</b>. ' : '') +
          'On the ' + ph + ' primitive ' + nth(n) + ' root' + (ph === 1 ? '' : 's') + ' it has ' + (ph / mA) + ' cycle' + (ph / mA === 1 ? '' : 's') + ' of length ' + mA + cyc + '. ' +
          'Among all ' + n + ' roots it fixes gcd(a − 1, n) = ' + fixed + '.' +
          (n > 2 && a === n - 1 ? ' This is complex conjugation: −1 ≡ ' + (n - 1) + ', and ζ⁻¹ is the mirror image of ζ in the real axis.' : n > 2 ? ' Complex conjugation is σ₋₁ = σ' + A.sub(n - 1) + '.' : '') + '<br>' +
          'The group: (Z/' + n + 'Z)ˣ ≅ ' + U.str + ', of order φ(' + n + ') = ' + ph + '. ' +
          (ph === 1 ? '' : U.cyclic ? 'It is cyclic; ' + mono(String(units.find(u => order(u) === ph))) + ' is its smallest generator.' : 'It is <span class="no">not cyclic</span>: the largest order of an element is ' + U.exponent + ', less than ' + ph + ', so no single σₐ generates it.') + '</div>';
      }
      const big = cyclotomic(n).map((v, i) => [v, i]).filter(t => Math.abs(t[0]) > 1);
      out += '<div' + (gal ? ' style="margin-top:8px"' : '') + '>' + mono('x' + A.sup(n) + ' − 1') + ' is the product of the ' + divs.length + ' polynomial' + (divs.length === 1 ? '' : 's') + ' below, one for each divisor d of ' + n + ': the roots of Φ<sub>d</sub>(x) are the roots of unity of order exactly d. The degrees add up: ' + mono(divs.map(d => A.phi(d)).join(' + ') + (divs.length > 1 ? ' = ' + n : '')) + '. Click a divisor to outline its roots.</div>' +
        '<table style="margin-top:6px"><tr><th>order d</th><th>φ(d)</th><th>Φ<sub>d</sub>(x)</th></tr>' +
        divs.map(d => '<tr><td>' + chip('t' + colorOf(d) + (d === showD ? ' mark' : ''), d, 'd = ' + d) + '</td><td>' + A.phi(d) + '</td><td style="overflow-wrap:anywhere">' + polyHTML(cyclotomic(d)) + '</td></tr>').join('') + '</table>' +
        '<div style="margin-top:6px">' + (big.length ? 'Φ' + A.sub(n) + ' has ' + (big.length === 1 ? 'a coefficient' : 'coefficients') + ' outside {0, 1, −1}: ' + mono(big.reverse().map(t => (t[0] < 0 ? '−' : '') + Math.abs(t[0]) + ' at x' + A.sup(t[1])).join(', ')) + '.' : 'Every coefficient of Φ' + A.sub(n) + ' is 0, 1 or −1. That is true for all n below 105 and fails at n = 105.') + '</div>';
      box.say(out);
    };
  });

  /* ---------- ngon: which regular polygons can be constructed ---------- */
  DF.demo('ngon', {
    title: 'Which regular polygons can be constructed',
    caption: 'Constructing the regular \\(n\\)-gon means constructing \\(\\cos(2\\pi/n)\\), a number of degree \\(\\varphi(n)/2\\) over \\(\\Q\\) that generates the real subfield of \\(\\Q(\\zeta_n)\\). A constructible number has degree a power of 2, and conversely a Galois group of order \\(2^m\\) always yields a tower of quadratic extensions. So the \\(n\\)-gon is constructible exactly when \\(\\varphi(n)\\) is a power of 2, which happens exactly when \\(n\\) is a power of 2 times a product of distinct Fermat primes. The only Fermat primes known are 3, 5, 17, 257 and 65537.'
  }, box => {
    const FERMAT = [3, 5, 17, 257, 65537], can = m => isPow2(A.phi(m));
    let n = K.clampInt(box.opts.n, 3, 100, 17);
    const pane = box.pane('');
    const svg = box.svg('', 320, 320);
    K.onPick(pane, x => { n = x; box.redraw(); });
    box.tries([
      { label: '17 (Gauss)', note: '\\(\\varphi(17) = 16 = 2^4\\). The group \\((\\Z/17\\Z)^\\times\\) is cyclic of order 16, generated by 3, and its subgroups of orders 8, 4, 2, 1 have fixed fields of degrees 2, 4, 8, 16 over \\(\\Q\\): four quadratic steps, the first of them \\(\\Q(\\sqrt{17})\\). Gauss found this in 1796. It was the first new constructible polygon since antiquity.', go: () => { n = 17; } },
      { label: '7: the first failure', note: '\\(\\varphi(7) = 6\\), so \\(\\cos(2\\pi/7)\\) has degree 3 over \\(\\Q\\): it is a root of \\(8x^3 + 4x^2 - 4x - 1\\). A number of degree 3 lies in no tower of quadratic extensions, for the same reason that the cube cannot be doubled.', go: () => { n = 7; } },
      { label: '9: a repeated prime', note: '3 is a Fermat prime, but \\(9 = 3^2\\) uses it twice, and \\(\\varphi(9) = 3 \\cdot 2 = 6\\). The central angle of the 9-gon is \\(40^\\circ\\). Bisecting it would give \\(20^\\circ\\), the third of \\(60^\\circ\\) that §13.3 proves cannot be constructed.', go: () => { n = 9; } },
      { label: '15: two Fermat primes', note: '\\(15 = 3 \\cdot 5\\) and \\(\\varphi(15) = 2 \\cdot 4 = 8\\). Concretely \\(\\frac{2\\pi}{15} = 2 \\cdot \\frac{2\\pi}{5} - \\frac{2\\pi}{3}\\): the angle comes from a pentagon and a triangle drawn in the same circle. The same trick combines any two constructible polygons whose numbers of sides are relatively prime.', go: () => { n = 15; } }
    ]);
    box.draw = () => {
      const fac = A.factor(n), ph = A.phi(n), ok = can(n), count = A.range(98).filter(i => can(i + 3)).length;
      pane.innerHTML = '<div class="elts">' + A.range(98).map(i => { const m = i + 3; return chip(m === n ? 'on' : can(m) ? 't3' : '', m, m !== n && !can(m) ? '<span style="opacity:.55">' + m + '</span>' : String(m), 'min-width:38px;text-align:center;padding:6px 4px'); }).join('') + '</div>';
      pane.setLabel('n from 3 to 100. Tinted: the regular n-gon is constructible (' + count + ' values). Click a number.');
      svg.clear();
      const cx = 160, cy = 156, R = 128, pts = K.ngon(n, cx, cy, R);
      S('circle', { cx, cy, r: R, class: 'fn sx', 'stroke-width': 1, 'stroke-dasharray': '3 4' }, svg);
      S('polygon', { points: [cx, cy].concat(pts[0], pts[1]).join(' '), class: ok ? 'f3' : 'f1', 'fill-opacity': 0.3 }, svg);
      S('polygon', { points: pts.map(p => p.join(',')).join(' '), class: 'fx ' + (ok ? 's3' : 's1'), 'fill-opacity': 0.45, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-dasharray': ok ? null : '6 4' }, svg);
      S('polygon', { points: [cx, cy].concat(pts[0], pts[1]).join(' '), class: 'fn ' + (ok ? 's3' : 's1'), 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, svg);
      if (n <= 48) pts.forEach(p => S('circle', { cx: p[0], cy: p[1], r: n <= 24 ? 3.4 : 2.4, class: 'fi' }, svg));
      S('text', { x: cx, y: 311, 'text-anchor': 'middle', 'font-size': 12.5, class: 'fm' }, svg, 'central angle 360°/' + n + ' = ' + (Math.round(36000 / n) / 100) + '°' + (ok ? '' : '   (dashed: cannot be constructed)'));
      /* φ(p^e) = p^(e−1)(p − 1), written out when both factors are visible */
      const part = f => (f[1] > 1 && f[0] > 2 ? Math.pow(f[0], f[1] - 1) + ' · ' + (f[0] - 1) : String(Math.pow(f[0], f[1] - 1) * (f[0] - 1)));
      const phiLine = 'φ(' + n + ') = ' + (fac.length > 1 ? fac.map(f => 'φ(' + Math.pow(f[0], f[1]) + ')').join(' · ') + ' = ' + fac.map(f => (part(f).indexOf('·') >= 0 ? '(' + part(f) + ')' : part(f))).join(' · ') + ' = ' : part(fac[0]).indexOf('·') >= 0 ? part(fac[0]) + ' = ' : '') + ph;
      const m2 = Math.round(Math.log2(ph));
      box.stats([
        { k: 'n', v: sv(A.isPrime(n) ? n + ', a prime' : n + ' = ' + A.factorStr(n)) },
        { k: 'φ(n)', v: sv(ph + (ph > 2 ? ' = ' + A.factorStr(ph) : '')), s: ok ? 'a power of 2' : 'not a power of 2' },
        { k: 'regular ' + n + '-gon', v: ok ? 'constructible' : 'not constructible', state: ok ? 'good' : 'bad' },
        { k: 'degree of cos(2π/' + n + ') over Q', v: String(ph / 2), s: 'φ(n)/2; it would have to be a power of 2' }
      ]);
      let out = '<div>' + mono(phiLine) + '. ';
      if (ok) {
        const odd = fac.filter(f => f[0] > 2).map(f => f[0]);
        const shape = odd.length === 0 ? n + ' is a power of 2' :
          n === odd[0] ? n + ' is a Fermat prime: ' + n + ' − 1 = 2' + A.sup(m2) :
            n + ' = ' + A.factorStr(n) + ' is ' + (fac[0][0] === 2 ? 'a power of 2 times ' : 'the product of ') + (odd.length === 1 ? 'the Fermat prime ' + odd[0] : 'the distinct Fermat primes ' + odd.join(' and '));
        out += '<span class="ok">Constructible.</span> ' + shape + ', so φ(' + n + ') = 2' + A.sup(m2) + ' is a power of 2.<br>' +
          'The Galois group of \\(\\Q(\\zeta_{' + n + '})\\) over \\(\\Q\\) is \\((\\Z/' + n + '\\Z)^\\times\\), an abelian group of order \\(2^{' + m2 + '}\\). ' +
          (m2 === 1 ? 'So \\(\\Q(\\zeta_{' + n + '})\\) is a single quadratic extension of \\(\\Q\\), and \\(\\cos(2\\pi/' + n + ')\\) is rational.' :
            'Such a group has a chain of subgroups \\(1 = H_0 < H_1 < \\dots < H_{' + m2 + '}\\), each of index 2 in the next, and the chain can be started with \\(H_1 = \\{\\sigma_1, \\sigma_{-1}\\}\\), the identity and complex conjugation. The fixed fields form a tower \\(\\Q = K_0 \\subset K_1 \\subset \\dots \\subset K_{' + m2 + '} = \\Q(\\zeta_{' + n + '})\\) of ' + m2 + ' quadratic extensions, in which \\(K_{' + (m2 - 1) + '} = \\Q(\\cos(2\\pi/' + n + '))\\) is the real subfield. Each step costs one square root, which straightedge and compass can supply (§13.3).');
      } else {
        const why = [];
        fac.forEach(f => {
          const p = f[0];
          if (p === 2) return;
          if (FERMAT.indexOf(p) < 0) { let o = p - 1; while (o % 2 === 0) o /= 2; why.push(p + ' is an odd prime' + (p === n ? '' : ' factor') + ' that is not a Fermat prime: ' + p + ' − 1 = ' + (p - 1) + ' has the odd factor ' + o); }
          else if (f[1] > 1) why.push('the Fermat prime ' + p + ' divides ' + n + ' more than once, so φ(' + n + ') is divisible by ' + p);
        });
        const reason = why.join('; ');
        out += '<span class="no">Not constructible.</span> ' + reason.charAt(0).toUpperCase() + reason.slice(1) + '. So φ(' + n + ') = ' + ph + ' is not a power of 2.<br>' +
          '\\(\\cos(2\\pi/' + n + ')\\) has degree \\(' + ph + '/2 = ' + (ph / 2) + '\\) over \\(\\Q\\), and a constructible number must have degree a power of 2.';
      }
      box.say(out + '</div>');
    };
  });
})();
