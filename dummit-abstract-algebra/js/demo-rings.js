/* Figures for Chapters 7 and 8 and §13.1: the ring Z/nZ, products of polynomials, quotients F[x]/(p(x)),
   ideals of Z, the Euclidean Algorithm, division with remainder and primes in Z[i]. */
(function () {
  'use strict';
  const DF = window.DF, A = DF.A, K = DF.K, S = DF.S;

  /* ---------- shared helpers ---------- */
  const num = k => (k < 0 ? '−' + (-k) : String(k));
  const plural = (k, word) => k + ' ' + word + (k === 1 ? '' : 's');
  /* a clickable chip. site.css also has an unrelated rule .mark { width: 24px; height: 24px } (the logo), so a marked chip resets its size */
  const chip = (cls, on, attrs, text) => '<button type="button" class="elt ' + cls + (on ? ' mark" style="width:auto;height:auto' : '') + '" ' + attrs + '>' + text + '</button>';
  /* a + b·sym with integers a, b, in Unicode: "3 − 2i", "−θ", "0" */
  const lin = (a, b, sym) => {
    if (!b) return num(a);
    const bt = (Math.abs(b) === 1 ? '' : Math.abs(b)) + sym;
    return a ? num(a) + (b < 0 ? ' − ' : ' + ') + bt : (b < 0 ? '−' : '') + bt;
  };
  /* the same in TeX, for rationals x = [n, d] and y = [n, d] */
  const qmake = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = A.gcd(n, d) || 1; return [n / g, d / g]; };
  const qTex = x => (x[1] === 1 ? String(x[0]) : (x[0] < 0 ? '-' : '') + '\\tfrac{' + Math.abs(x[0]) + '}{' + x[1] + '}');
  const linTexQ = (x, y, sym) => {
    if (!y[0]) return qTex(x);
    const ay = [Math.abs(y[0]), y[1]], bt = (ay[0] === 1 && ay[1] === 1 ? '' : qTex(ay)) + sym;
    return x[0] ? qTex(x) + (y[0] < 0 ? ' - ' : ' + ') + bt : (y[0] < 0 ? '-' : '') + bt;
  };
  const linTex = (a, b, sym) => linTexQ([a, 1], [b, 1], sym);
  const gi = (a, b) => lin(a, b, 'i');
  const giTex = (a, b) => linTex(a, b, 'i');

  /* polynomials: "2x^2 + 3x + 1" -> [1, 3, 2] (integer coefficients, constant term first).
     Accepts spaces, X, 2*x, x², x**2 and the minus signs − and –. */
  const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function parsePoly(str, maxDeg) {
    let s = String(str).replace(/\s+/g, '').replace(/[−–—]/g, '-').replace(/\*\*/g, '^').replace(/[*·]/g, '').toLowerCase();
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + m.split('').map(ch => SUPS.indexOf(ch)).join(''));
    if (s === '') throw new Error('type a polynomial such as 2x^2+3x+1');
    const terms = s.match(/[+-]?[^+-]+/g) || [];
    if (terms.join('') !== s) throw new Error('cannot read “' + str + '”');
    const out = [0];
    terms.forEach(t => {
      const m = /^([+-]?)(\d*)(x?)(?:\^(\d+))?$/.exec(t);
      if (!m || (m[2] === '' && m[3] === '') || (m[4] != null && m[3] === '')) throw new Error('cannot read the term “' + t.replace(/^[+-]/, '') + '”; write terms like 3x^2');
      if (m[2].length > 6 || (m[4] || '').length > 3) throw new Error('that number is too large');
      const c = m[2] === '' ? 1 : parseInt(m[2], 10), e = m[3] === '' ? 0 : m[4] == null ? 1 : parseInt(m[4], 10);
      if (e > maxDeg) throw new Error('keep the degree at most ' + maxDeg);
      while (out.length <= e) out.push(0);
      out[e] += m[1] === '-' ? -c : c;
    });
    return out;
  }
  const polyTex = a => {
    a = A.Poly.trim(a);
    if (!a.length) return '0';
    let s = '';
    for (let i = a.length - 1; i >= 0; i--) {
      const c = a[i]; if (c === 0) continue;
      const mag = Math.abs(c), body = (mag === 1 && i > 0 ? '' : String(mag)) + (i === 0 ? '' : 'x' + (i > 1 ? '^{' + i + '}' : ''));
      s += s === '' ? (c < 0 ? '-' : '') + body : (c < 0 ? ' - ' : ' + ') + body;
    }
    return s;
  };
  const mulZ = (a, b) => { if (!a.length || !b.length) return []; const r = new Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; };

  /* Gaussian integers as pairs [a, b] = a + bi */
  const gmul = (z, w) => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]];
  const gnorm = z => z[0] * z[0] + z[1] * z[1];
  /* the exact quotient z / w, or null when w does not divide z */
  const gdiv = (z, w) => { const n = gnorm(w), x = z[0] * w[0] + z[1] * w[1], y = z[1] * w[0] - z[0] * w[1]; return x % n === 0 && y % n === 0 ? [x / n + 0, y / n + 0] : null; };
  /* p = x² + y² with x > y > 0, for a prime p ≡ 1 mod 4 */
  const twoSquares = p => { for (let y = 1; 2 * y * y < p; y++) { const x = Math.round(Math.sqrt(p - y * y)); if (x * x + y * y === p) return [x, y]; } return null; };
  const gIsPrime = z => { const a = Math.abs(z[0]), b = Math.abs(z[1]); if (a && b) return A.isPrime(a * a + b * b); return A.isPrime(a + b) && (a + b) % 4 === 3; };
  /* z = unit · product of primes, for z ≠ 0: { unit, factors: [{ p: [a, b], e, over, kind }] }.
     The primes used are 1 + i, the rational primes q ≡ 3 mod 4, and x ± yi with x > y > 0. */
  const gFactor = z => {
    if (!z[0] && !z[1]) return null;
    let w = [z[0], z[1]];
    const factors = [];
    const take = (pi, over, kind) => { let e = 0, q; while ((q = gdiv(w, pi))) { w = q; e++; } if (e) factors.push({ p: pi, e, over, kind }); };
    A.factor(gnorm(z)).forEach(f => {
      const p = f[0];
      if (p === 2) take([1, 1], 2, 'ramified');
      else if (p % 4 === 3) take([p, 0], p, 'inert');
      else { const xy = twoSquares(p); take([xy[0], xy[1]], p, 'split'); take([xy[0], -xy[1]], p, 'split'); }
    });
    return { unit: w, factors };
  };
  /* "−i(1 + i)²(2 + i)²", "i · 3", "(2 + i)(2 − i)" */
  const gFactorStr = (fz, tight) => {
    const pieces = fz.factors.map(f => {
      const bare = f.p[1] === 0, body = tight ? gi(f.p[0], f.p[1]).replace(/ /g, '') : gi(f.p[0], f.p[1]);
      return { bare, s: (bare ? body : '(' + body + ')') + (f.e > 1 ? A.sup(f.e) : '') };
    });
    const us = gi(fz.unit[0], fz.unit[1]);
    if (!pieces.length) return us;
    let s = '';
    pieces.forEach((p, k) => { s += (k && (p.bare || pieces[k - 1].bare) ? ' · ' : '') + p.s; });
    if (us === '1') return s;
    if (us === '−1') return '−' + s;
    return us + (pieces[0].bare ? ' · ' : '') + s;
  };
  /* exported so the pure functions can be tested on their own */
  DF.ringKit = { parsePoly, polyTex, gmul, gnorm, gdiv, twoSquares, gIsPrime, gFactor, gFactorStr, lin, linTexQ, qmake };

  /* ---------- znring: units, zero divisors and nilpotents of Z/nZ ---------- */
  DF.demo('znring', {
    title: 'Units, zero divisors and nilpotent elements of Z/nZ',
    caption: 'A residue \\(a\\) is a unit of \\(\\Z/n\\Z\\) exactly when \\(\\gcd(a, n) = 1\\). Every other nonzero residue is a zero divisor, because \\(a \\cdot \\bigl(n / \\gcd(a, n)\\bigr)\\) is a multiple of \\(n\\) although the second factor is not. In the table a green entry is a product equal to \\(1\\) and a red entry is a product \\(ab = 0\\) with \\(a \\ne 0\\) and \\(b \\ne 0\\); no row contains both. There are no red entries exactly when \\(n\\) is prime, and then \\(\\Z/n\\Z\\) is a field.'
  }, box => {
    let n = K.clampInt(box.opts.n, 2, 30, 12), sel = null;
    const sn = box.slider('n', { min: 2, max: 30, value: n, onInput: v => { n = v; sel = null; } });
    const chips = box.pane('');
    const table = box.pane('');
    const pick = x => { sel = sel === x ? null : x; box.redraw(); };
    K.onPick(chips, pick);
    K.onPick(table, pick);
    const go = (m, s) => { n = m; sn.value = m; sel = s; };
    box.tries([
      { label: 'A prime: n = 7', note: 'Every nonzero residue is a unit: each row of the table except the row of 0 contains a 1, and the only zeros are in the row and column of 0. So \\(\\Z/7\\Z\\) is a field. The selected unit 3 has order 6, so its powers run through all six units.', go: () => go(7, 3) },
      { label: 'n = 12', note: 'The red entries are products \\(ab = 0\\) with \\(a, b \\ne 0\\), such as \\(8 \\cdot 3 = 24\\). The zero divisors are the residues sharing a factor with 12. Only one of them, 6, is nilpotent: \\(6^2 = 36 = 3 \\cdot 12\\).', go: () => go(12, 8) },
      { label: 'n = 8', note: 'A prime power: the nonunits are the even residues and every one of them is nilpotent, since \\(2^3 = 8\\). The four units \\(1, 3, 5, 7\\) all square to 1, so the group of units is not cyclic.', go: () => go(8, 2) },
      { label: 'n = 9', note: 'Again every zero divisor is nilpotent: 3 and 6 both have square 0. In \\(\\Z/p^k\\Z\\) the nonunits are exactly the multiples of \\(p\\), and they form an ideal.', go: () => go(9, 3) }
    ]);
    const TINT = { zero: 't10', unit: 't3', zd: 't1', nil: 't5' };
    box.draw = () => {
      if (sel != null && sel >= n) sel = null;
      const fac = A.factor(n), rad = fac.reduce((r, f) => r * f[0], 1), prime = A.isPrime(n);
      const kind = a => (a === 0 ? 'zero' : A.gcd(a, n) === 1 ? 'unit' : a % rad === 0 ? 'nil' : 'zd');
      const sk = sel == null ? null : kind(sel);
      const inv = sk === 'unit' ? A.modinv(sel, n) : null;
      const wit = sk === 'zd' || sk === 'nil' ? n / A.gcd(sel, n) : null;

      let h = '<div class="elts">';
      for (let a = 0; a < n; a++) h += chip(TINT[kind(a)], a === sel, 'data-x="' + a + '"', a);
      const sw = (cls, text) => '<span style="white-space:nowrap;margin-right:14px"><span class="swatch ' + cls + '"></span>' + text + '</span>';
      h += '</div><div class="dim" style="font-size:12.5px;line-height:1.9;margin-top:10px">' + sw('t3', 'unit') + sw('t1', 'zero divisor') + sw('t5', 'nilpotent zero divisor') + sw('t10', 'zero') + '</div>';
      chips.innerHTML = h;
      chips.setLabel('the ' + n + ' elements of Z/' + n + 'Z, colored by kind (click one)');

      let t = '<table class="gt' + (n > 16 ? ' tiny' : n > 10 ? ' small' : '') + '"><thead><tr><th>·</th>';
      for (let b = 0; b < n; b++) t += '<th class="click' + (b === sel ? ' sel' : '') + '" data-x="' + b + '" title="' + b + '">' + b + '</th>';
      t += '</tr></thead><tbody>';
      for (let a = 0; a < n; a++) {
        t += '<tr><th class="click' + (a === sel ? ' sel' : '') + '" data-x="' + a + '" title="' + a + '">' + a + '</th>';
        for (let b = 0; b < n; b++) {
          const k = a * b % n, other = a === sel ? b : b === sel ? a : null;
          let c = 'click';
          if (k === 0 && a && b) c += ' t1'; else if (k === 1) c += ' t3';
          if (sel != null && other == null) c += ' faint';
          if (other != null && (other === inv || other === wit)) c += ' hl';
          t += '<td class="' + c + '" data-x="' + a + '" title="' + a + ' · ' + b + ' = ' + (a * b) + (a * b >= n ? ' ≡ ' + k : '') + '">' + k + '</td>';
        }
        t += '</tr>';
      }
      table.innerHTML = t + '</tbody></table>';
      table.setLabel('multiplication table of Z/' + n + 'Z: row a, column b, entry ab' + (n > 16 ? ' (hover over a cell to read it)' : ''));

      const phi = A.phi(n), zd = n - 1 - phi, nil = n / rad - 1, p0 = fac[0][0];
      box.stats([
        { k: 'units', v: String(phi), c: 'big', s: 'φ(' + n + '): the residues coprime to ' + n },
        { k: 'zero divisors', v: String(zd), c: 'big', s: zd ? (nil ? nil + ' of them nilpotent' : 'none of them nilpotent') : 'none at all' },
        { k: 'field / integral domain?', v: prime ? 'yes' : 'no', state: prime ? 'good' : 'bad', s: prime ? n + ' is prime: every nonzero residue has an inverse' : p0 + ' · ' + (n / p0) + ' = ' + n + ' ≡ 0 with both factors nonzero' },
        { k: 'zero + units + zero divisors', v: '1 + ' + phi + ' + ' + zd + ' = ' + n, s: 'every nonzero residue is a unit or a zero divisor' }
      ]);

      if (sel == null) { box.say('<span class="dim">Click a residue to see its inverse and multiplicative order if it is a unit, or a partner that multiplies it to zero if it is not.</span>'); return; }
      if (sk === 'zero') { box.say('<b>0</b> is the zero element: \\(0 \\cdot b = 0\\) for every \\(b\\). A zero divisor is by definition nonzero, so 0 is neither a zero divisor nor a unit.'); return; }
      const powers = [];
      for (let x = sel, k = 0; k < 40; k++) { powers.push(x); if (x === (sk === 'unit' ? 1 : 0)) break; x = x * sel % n; if (powers.indexOf(x) >= 0) break; }
      if (sk === 'unit') {
        const pr = sel * inv, q = (pr - 1) / n;
        box.say('<b>' + sel + '</b> is a <span class="ok">unit</span>: \\(\\gcd(' + sel + ', ' + n + ') = 1\\). Its inverse is <b>' + inv + '</b>, because \\(' + sel + ' \\cdot ' + inv + ' = ' + pr + (q ? ' = ' + (q === 1 ? '' : q + ' \\cdot ') + n + ' + 1' : '') + '\\).<br>' +
          'Its powers are <span class="mono">' + powers.join(', ') + '</span>, so its multiplicative order is <b>' + powers.length + '</b>, a divisor of \\(\\varphi(' + n + ') = ' + phi + '\\).');
        return;
      }
      const g = A.gcd(sel, n), pr = sel * wit;
      let msg = '<b>' + sel + '</b> is a <span class="no">zero divisor</span>: \\(\\gcd(' + sel + ', ' + n + ') = ' + g + ' > 1\\). Take \\(b = ' + n + '/' + g + ' = ' + wit + ' \\ne 0\\). Then \\(' + sel + ' \\cdot ' + wit + ' = ' + pr + (pr === n ? '' : ' = ' + (pr / n) + ' \\cdot ' + n) + ' \\equiv 0 \\pmod{' + n + '}\\).<br>';
      if (sk === 'nil') msg += 'It is also <b>nilpotent</b>, because every prime dividing ' + n + ' divides ' + sel + ': its powers are <span class="mono">' + powers.join(', ') + '</span>, so \\(' + sel + '^{' + powers.length + '} \\equiv 0\\).';
      else { const q = fac.map(f => f[0]).find(p => sel % p !== 0); msg += 'It is not nilpotent: the prime ' + q + ' divides ' + n + ' but not ' + sel + ', so no power of ' + sel + ' is a multiple of ' + n + '.'; }
      box.say(msg);
    };
  });

  /* ---------- polymul: products in (Z/nZ)[x] and what happens to the degree ---------- */
  DF.demo('polymul', {
    title: 'Multiplying polynomials with coefficients in Z/nZ',
    caption: 'The grid multiplies each term of \\(f\\) by each term of \\(g\\); cells of the same color have the same degree and are added together. Only the outlined cell, the product of the two leading terms, has the top degree \\(\\deg f + \\deg g\\). When the coefficient ring is an integral domain that cell cannot vanish, so degrees add, \\(R[x]\\) has no zero divisors, and its only units are the units of \\(R\\) (§7.2). Over \\(\\Z/n\\Z\\) with \\(n\\) composite the cell can vanish, and all three conclusions can fail.'
  }, box => {
    const MODS = [2, 3, 4, 5, 6, 8, 9, 12], MAXDEG = 6;
    let n = MODS.indexOf(parseInt(box.opts.n, 10)) >= 0 ? parseInt(box.opts.n, 10) : 4;
    const start = (s, dflt) => { try { parsePoly(s, MAXDEG); return s; } catch (e) { return dflt; } };
    const f0 = start(box.opts.f, '2x+1'), g0 = start(box.opts.g, '2x+1');
    let F = parsePoly(f0, MAXDEG), G = parsePoly(g0, MAXDEG);
    const sm = box.select('coefficients in', MODS.map(m => [m, 'Z/' + m + 'Z' + (A.isPrime(m) ? ' (a field)' : '')]), n, v => { n = +v; });
    const tf = box.text('f =', f0, v => { F = parsePoly(v, MAXDEG); }, 170);
    const tg = box.text('g =', g0, v => { G = parsePoly(v, MAXDEG); }, 170);
    const grid = box.pane('every term of f (rows) times every term of g (columns)');
    const lines = box.pane('the product');
    const setup = (m, f, g) => { n = m; sm.value = m; tf.value = f; tg.value = g; tf.error(''); tg.error(''); F = parsePoly(f, MAXDEG); G = parsePoly(g, MAXDEG); };
    box.tries([
      { label: 'A unit of positive degree', note: '\\((2x + 1)^2 = 4x^2 + 4x + 1 = 1\\) in \\((\\Z/4\\Z)[x]\\): a polynomial of degree 1 that has an inverse. The coefficient 2 is nilpotent in \\(\\Z/4\\Z\\), and that is what makes this possible.', go: () => setup(4, '2x+1', '2x+1') },
      { label: 'Zero divisors', note: '\\(2x \\cdot 3x = 6x^2 = 0\\) in \\((\\Z/6\\Z)[x]\\). Zero divisors in the coefficient ring become zero divisors in the polynomial ring.', go: () => setup(6, '2x', '3x') },
      { label: 'The degree drops', note: '\\((2x + 1)(3x + 1) = 6x^2 + 5x + 1 = 5x + 1\\) in \\((\\Z/6\\Z)[x]\\). The product is not zero, but its degree is 1 and not \\(1 + 1\\).', go: () => setup(6, '2x+1', '3x+1') },
      { label: 'Over a field degrees add', note: 'In \\((\\Z/5\\Z)[x]\\) the leading coefficients 2 and 4 are units and their product \\(8 = 3\\) cannot vanish. Keep a prime modulus and try to make the degree drop: no choice of nonzero \\(f\\) and \\(g\\) will do it.', go: () => setup(5, '2x^2+3x+1', '4x^3+x+2') }
    ]);
    const term = (c, e) => (e === 0 ? String(c) : (c === 1 ? '' : c) + 'x' + (e > 1 ? A.sup(e) : ''));
    box.draw = () => {
      const red = a => A.Poly.trim(a.map(c => A.mod(c, n)));
      const f = red(F), g = red(G), over = mulZ(f, g), fg = red(over);
      const df = f.length - 1, dg = g.length - 1, d = fg.length - 1, ring = '(\\Z/' + n + '\\Z)[x]';
      const ft = [], gt = [];
      for (let i = df; i >= 0; i--) if (f[i]) ft.push([f[i], i]);
      for (let i = dg; i >= 0; i--) if (g[i]) gt.push([g[i], i]);
      if (!ft.length || !gt.length) grid.innerHTML = '<p class="dim" style="font-size:14.5px;margin:4px 0">' + (!ft.length ? 'f' : 'g') + ' is the zero polynomial in Z/' + n + 'Z: there are no terms to multiply.</p>';
      else {
        let h = '<table class="gt"><thead><tr><th>·</th>' + gt.map(t => '<th>' + term(t[0], t[1]) + '</th>').join('') + '</tr></thead><tbody>';
        ft.forEach((s, i) => {
          h += '<tr><th>' + term(s[0], s[1]) + '</th>';
          gt.forEach((t, j) => {
            const raw = s[0] * t[0], c = raw % n, e = s[1] + t[1];
            h += '<td class="' + (c ? 't' + (e % 12 + 1) : '') + (i === 0 && j === 0 ? ' hl' : '') + '" title="' + term(s[0], s[1]) + ' · ' + term(t[0], t[1]) + ' = ' + term(raw, e) + (raw >= n ? ' ≡ ' + term(c, e) : '') + '">' +
              (c ? term(c, e) : '<span class="dim">' + term(raw, e) + ' = 0</span>') + '</td>';
          });
          h += '</tr>';
        });
        grid.innerHTML = h + '</tbody></table>';
      }
      const typed = (P, p) => (A.Poly.eq(A.Poly.trim(P), p) ? '' : ' <span class="dim" style="font-size:12.5px">(typed: \\(' + polyTex(P) + '\\), reduced mod ' + n + ')</span>');
      const reduces = !A.Poly.eq(A.Poly.trim(over), fg);
      lines.innerHTML = '<div style="font-size:15.5px;line-height:1.9">' +
        '<div>\\(f = ' + polyTex(f) + '\\)' + typed(F, f) + '</div><div>\\(g = ' + polyTex(g) + '\\)' + typed(G, g) + '</div>' +
        '<div class="dim" style="font-size:12.5px;margin-top:6px;line-height:1.4">multiply as integer polynomials' + (reduces ? ', then reduce each coefficient mod ' + n : '') + '</div>' +
        '<div>\\(fg = ' + polyTex(over) + '\\)</div>' +
        (reduces ? '<div><span style="background:var(--accent-soft);border-radius:5px;padding:3px 8px">\\(fg = ' + polyTex(fg) + '\\) in \\(' + ring + '\\)</span></div>' : '') + '</div>';
      DF.typeset(lines);

      const deg = k => (k < 0 ? '—' : String(k));
      const stats = [{ k: 'deg f', v: deg(df), c: 'big' }, { k: 'deg g', v: deg(dg), c: 'big' }];
      if (df < 0 || dg < 0) {
        stats.push({ k: 'deg fg', v: '—', c: 'big', s: 'the zero polynomial has no degree' });
        box.stats(stats);
        box.say('One of the factors is the zero polynomial of \\(' + ring + '\\), so the product is 0.');
        return;
      }
      const lf = f[df], lg = g[dg], raw = lf * lg, top = raw % n, sum = df + dg, isPrime = A.isPrime(n);
      stats.push({ k: 'deg fg', v: deg(d), c: 'big', state: d === sum ? 'good' : 'bad', s: d === sum ? '= deg f + deg g' : d < 0 ? 'fg = 0, so no degree; deg f + deg g = ' + sum : 'less than deg f + deg g = ' + sum });
      stats.push({ k: 'product of the leading coefficients', v: lf + ' · ' + lg + ' = ' + raw + (raw >= n ? ' ≡ ' + top : ''), state: top ? 'good' : 'bad', s: top ? 'not 0 in Z/' + n + 'Z: the top term survives' : '0 in Z/' + n + 'Z: the top term cancels' });
      box.stats(stats);
      let msg;
      if (top) {
        msg = 'The leading coefficients multiply to \\(' + lf + ' \\cdot ' + lg + ' = ' + raw + (raw >= n ? ' \\equiv ' + top : '') + ' \\ne 0\\) in \\(\\Z/' + n + '\\Z\\), so the top term \\(' + polyTex(fg.map((c, i) => (i === d ? c : 0))) + '\\) survives and \\(\\deg fg = ' + df + ' + ' + dg + ' = ' + sum + '\\). ';
        msg += isPrime ? '\\(\\Z/' + n + '\\Z\\) is a field, so this happens for every pair of nonzero polynomials: a product of nonzero coefficients is never 0. That is why \\(' + ring + '\\) is an integral domain whose only units are the nonzero constants.'
          : '\\(\\Z/' + n + '\\Z\\) has zero divisors, so this is not guaranteed: choose leading coefficients whose product is a multiple of ' + n + ' and the degree drops.';
      } else {
        msg = 'The leading coefficients multiply to \\(' + lf + ' \\cdot ' + lg + ' = ' + raw + ' \\equiv 0 \\pmod{' + n + '}\\): the top term cancels, so the product has no term of degree \\(\\deg f + \\deg g = ' + sum + '\\). ';
        if (d < 0) msg += '<span class="no">Here the whole product is 0</span> although neither factor is: \\(f\\) and \\(g\\) are zero divisors in \\(' + ring + '\\).';
        else if (d === 0 && A.gcd(fg[0], n) === 1) {
          const ci = A.modinv(fg[0], n);
          msg += '<span class="no">Here \\(fg = ' + fg[0] + '\\)' + (fg[0] === 1 ? '' : ', a unit of \\(\\Z/' + n + '\\Z\\)') + '</span>: \\(f\\) is a unit of \\(' + ring + '\\) although its degree is ' + df + ', with inverse \\(' + (ci === 1 ? 'g' : ci + 'g') + '\\). Over an integral domain this cannot happen: degrees add, so a product of degree 0 needs both factors of degree 0.';
        } else msg += 'The product is not 0, but its degree is ' + d + ' and not ' + sum + ': in \\(' + ring + '\\) the degree of a product can be smaller than the sum of the degrees.';
      }
      box.say(msg);
    };
  });

  /* ---------- quotring: arithmetic in F[x]/(p(x)) for a quadratic p ---------- */
  const QR = {
    complex: { opt: 'R[x]/(x² + 1): the complex numbers', ring: '\\R[x]/(x^2 + 1)', F: '\\R', pU: 'x² + 1', s: 0, t: -1, mod: 0, rhs: '-1', ruleU: 'θ² = −1', field: true,
      why: 'x² + 1 has no real root, so it is irreducible over R. The quotient is the field C, with θ in the role of i.',
      conj: 'a - b\\theta', norm: 'a^2 + b^2', dflt: [1, 2, 3, -1],
      units: 'Since \\(a^2 + b^2 > 0\\) unless \\(a = b = 0\\), every nonzero element has an inverse: the quotient is a field.',
      remark: () => 'Rename \\(\\theta\\) as \\(i\\) and these are the rules for complex numbers: \\(\\C\\) is \\(\\R[x]\\) with the single relation \\(x^2 + 1 = 0\\) imposed.' },
    dual: { opt: 'R[x]/(x²): the dual numbers', ring: '\\R[x]/(x^2)', F: '\\R', pU: 'x²', s: 0, t: 0, mod: 0, rhs: '0', ruleU: 'θ² = 0', field: false,
      why: 'x² = x · x is reducible over R, and it shows: θ ≠ 0 but θ · θ = 0.',
      conj: 'a - b\\theta', norm: 'a^2', dflt: [2, 3, 1, 4],
      units: 'So \\(a + b\\theta\\) is invertible exactly when \\(a \\ne 0\\); the elements \\(b\\theta\\) are nilpotent.',
      remark: () => 'The \\(\\theta\\)-coefficient of a product is \\(ad + bc\\), the product rule: for every polynomial \\(f\\), \\(f(a + \\theta) = f(a) + f\'(a)\\,\\theta\\).' },
    split: { opt: 'R[x]/(x² − 1): a copy of R × R', ring: '\\R[x]/(x^2 - 1)', F: '\\R', pU: 'x² − 1', s: 0, t: 1, mod: 0, rhs: '1', ruleU: 'θ² = 1', field: false,
      why: 'x² − 1 = (x − 1)(x + 1) is reducible over R, and it shows: (θ − 1)(θ + 1) = 0 with both factors nonzero.',
      conj: 'a - b\\theta', norm: 'a^2 - b^2', dflt: [2, 1, 1, 3],
      units: 'So \\(a + b\\theta\\) is invertible exactly when \\(a \\ne \\pm b\\).',
      remark: (a, b, c, d, P0, P1) => 'Evaluating at the two roots \\(x = 1\\) and \\(x = -1\\) of \\(x^2 - 1\\) gives an isomorphism \\(a + b\\theta \\mapsto (a + b,\\ a - b)\\) onto \\(\\R \\times \\R\\), where products are taken coordinate by coordinate: \\(u \\mapsto (' + (a + b) + ', ' + (a - b) + ')\\), \\(v \\mapsto (' + (c + d) + ', ' + (c - d) + ')\\), \\(uv \\mapsto (' + (P0 + P1) + ', ' + (P0 - P1) + ')\\). The zero divisors are the elements with one coordinate 0.' },
    sqrt2: { opt: 'Q[x]/(x² − 2): the field Q(√2)', ring: '\\Q[x]/(x^2 - 2)', F: '\\Q', pU: 'x² − 2', s: 0, t: 2, mod: 0, rhs: '2', ruleU: 'θ² = 2', field: true,
      why: 'x² − 2 has no rational root, because √2 is irrational, so it is irreducible over Q. The quotient is the field Q(√2), with θ in the role of √2.',
      conj: 'a - b\\theta', norm: 'a^2 - 2b^2', dflt: [1, 1, 3, -2],
      units: 'Since \\(\\sqrt 2\\) is irrational, \\(a^2 = 2b^2\\) has no rational solution except \\(a = b = 0\\): every nonzero element has an inverse.',
      remark: (a, b, c, d, P0, P1) => { const r = Math.SQRT2, f = x => (Math.round(x * 1000) / 1000).toFixed(3); return 'Check with \\(\\theta = \\sqrt 2 \\approx 1.414\\): \\(u \\approx ' + f(a + b * r) + '\\), \\(v \\approx ' + f(c + d * r) + '\\), \\(uv \\approx ' + f(P0 + P1 * r) + '\\).'; } },
    f4: { opt: 'F₂[x]/(x² + x + 1): the field F₄', ring: '\\F_2[x]/(x^2 + x + 1)', F: '\\F_2', pU: 'x² + x + 1', s: 1, t: 1, mod: 2, rhs: '\\theta + 1', ruleU: 'θ² = θ + 1', field: true,
      why: 'x² + x + 1 has no root in F₂ (its value at 0 and at 1 is 1), so it is irreducible. The quotient is a field with 4 elements.',
      conj: '(a + b) + b\\theta', norm: 'a^2 + ab + b^2', dflt: [1, 1, 0, 1],
      units: 'For \\((a, b) \\ne (0, 0)\\) in \\(\\F_2\\) the value of \\(a^2 + ab + b^2\\) is always 1: every nonzero element has an inverse.',
      remark: () => 'Signs do not matter in characteristic 2, so \\(\\theta^2 = -\\theta - 1 = \\theta + 1\\). The nonzero elements \\(1,\\ \\theta,\\ \\theta + 1 = \\theta^2\\) form a cyclic group of order 3.' },
    f9: { opt: 'F₃[x]/(x² + 1): the field F₉', ring: '\\F_3[x]/(x^2 + 1)', F: '\\F_3', pU: 'x² + 1', s: 0, t: -1, mod: 3, rhs: '-1', ruleU: 'θ² = −1 = 2', field: true,
      why: 'x² + 1 has no root in F₃ (its values at 0, 1, 2 are 1, 2, 2), so it is irreducible. The quotient is a field with 9 elements.',
      conj: 'a - b\\theta', norm: 'a^2 + b^2', dflt: [1, 2, 2, 1],
      units: 'The squares in \\(\\F_3\\) are 0 and 1, so \\(a^2 + b^2 = 0\\) forces \\(a = b = 0\\): every nonzero element has an inverse.',
      remark: () => 'The eight nonzero elements form a cyclic group, generated for instance by \\(1 + \\theta\\); \\(\\theta\\) itself has order 4.' }
  };
  const QR_TRIES = {
    complex: [
      { label: 'θ · θ = −1', note: 'The class of \\(x\\) is a square root of \\(-1\\), manufactured from \\(\\R[x]\\) by declaring \\(x^2 + 1\\) to be zero. Rename \\(\\theta\\) as \\(i\\) and this ring is \\(\\C\\).', v: [0, 1, 0, 1] },
      { label: '(1 + 2θ)(1 − 2θ) = 5', note: 'An element times its conjugate is \\(a^2 + b^2\\), a positive real number. Dividing by it produces the inverse: \\((1 + 2\\theta)^{-1} = \\tfrac15(1 - 2\\theta)\\).', v: [1, 2, 1, -2] },
      { label: '(1 + θ)² = 2θ', note: 'The constant terms cancel: \\(1 + \\theta^2 = 0\\). This is \\((1 + i)^2 = 2i\\).', v: [1, 1, 1, 1] }
    ],
    dual: [
      { label: 'θ · θ = 0', note: '\\(\\theta\\) is not zero, since \\(x\\) is not a multiple of \\(x^2\\), but its square is: a nilpotent element. A field has none, so \\(\\R[x]/(x^2)\\) is not a field, and not even an integral domain.', v: [0, 1, 0, 1] },
      { label: '(1 + θ)(1 − θ) = 1', note: 'Elements with \\(a \\ne 0\\) are still units: the term \\(-\\theta^2\\) that would spoil the product is zero.', v: [1, 1, 1, -1] },
      { label: 'The product rule', note: 'The \\(\\theta\\)-coefficient of \\((a + b\\theta)(c + d\\theta)\\) is \\(ad + bc\\), the rule for differentiating a product. A dual number carries a value and a derivative together.', v: [2, 3, 4, 5] }
    ],
    split: [
      { label: '(1 + θ)(1 − θ) = 0', note: 'Neither factor is zero, but the product is \\(1 - \\theta^2 = 0\\). The factorization \\(x^2 - 1 = (x - 1)(x + 1)\\) of the modulus has turned into a pair of zero divisors in the quotient.', v: [1, 1, 1, -1] },
      { label: 'θ · θ = 1', note: '\\(\\theta\\) is a square root of 1 different from \\(\\pm 1\\). In a field \\(x^2 - 1\\) has at most two roots; here it has four: \\(\\pm 1\\) and \\(\\pm\\theta\\).', v: [0, 1, 0, 1] },
      { label: '(2 + θ)(2 − θ) = 3', note: 'Off the two red lines \\(a = \\pm b\\) every element is a unit: \\((2 + \\theta)^{-1} = \\tfrac13(2 - \\theta)\\).', v: [2, 1, 2, -1] }
    ],
    sqrt2: [
      { label: '(1 + θ)(−1 + θ) = 1', note: 'With \\(\\theta = \\sqrt 2\\) this reads \\((1 + \\sqrt 2)(-1 + \\sqrt 2) = 2 - 1 = 1\\), so \\(1/(1 + \\sqrt 2) = -1 + \\sqrt 2\\): rationalizing a denominator is computing an inverse in this field.', v: [1, 1, -1, 1] },
      { label: 'θ · θ = 2', note: 'The class of \\(x\\) is a square root of 2 in a field built from \\(\\Q[x]\\) alone, with no real numbers involved (Theorem 3 of §13.1).', v: [0, 1, 0, 1] },
      { label: '(3 + 2θ)(3 − 2θ) = 1', note: '\\(3^2 - 2 \\cdot 2^2 = 1\\), so the inverse of \\(3 + 2\\sqrt 2\\) is its conjugate \\(3 - 2\\sqrt 2\\).', v: [3, 2, 3, -2] }
    ],
    f4: [
      { label: 'θ · θ = θ + 1', note: 'In characteristic 2 the relation \\(\\theta^2 + \\theta + 1 = 0\\) reads \\(\\theta^2 = \\theta + 1\\).', v: [0, 1, 0, 1] },
      { label: 'θ(θ + 1) = 1', note: '\\(\\theta\\) and \\(\\theta + 1\\) are inverse to each other. The three nonzero elements \\(1,\\ \\theta,\\ \\theta + 1 = \\theta^2\\) form a cyclic group of order 3.', v: [0, 1, 1, 1] },
      { label: '(θ + 1)² = θ', note: 'Squaring exchanges \\(\\theta\\) and \\(\\theta + 1\\), the two roots of \\(x^2 + x + 1\\) in \\(\\F_4\\). This squaring map is the Frobenius automorphism.', v: [1, 1, 1, 1] }
    ],
    f9: [
      { label: 'θ · θ = 2', note: '\\(\\theta^2 = -1 = 2\\) in \\(\\F_3\\). The field \\(\\F_9\\) is \\(\\F_3\\) with a square root of \\(-1\\) adjoined, just as \\(\\C\\) is \\(\\R\\) with one adjoined.', v: [0, 1, 0, 1] },
      { label: '(1 + θ)² = 2θ', note: 'So \\((1 + \\theta)^4 = (2\\theta)^2 = 4\\theta^2 = -1\\), and \\(1 + \\theta\\) has order 8: its powers are all eight nonzero elements of \\(\\F_9\\).', v: [1, 1, 1, 1] },
      { label: '(1 + θ)(2 + θ) = 1', note: 'The inverse of \\(1 + \\theta\\) is \\(2 + \\theta\\). It comes from the same conjugate trick as in \\(\\C\\), with the division carried out in \\(\\F_3\\).', v: [1, 1, 2, 1] }
    ]
  };
  DF.demo('quotring', {
    title: 'Computing in a quotient F[x]/(p(x))',
    caption: 'Every class in \\(F[x]/(p(x))\\) with \\(p\\) of degree 2 is \\(a + b\\theta\\) for exactly one pair \\(a, b \\in F\\), where \\(\\theta\\) is the class of \\(x\\). To multiply, expand as usual and then use \\(p(\\theta) = 0\\) to rewrite \\(\\theta^2\\). Whether the quotient is a field depends only on \\(p\\): if \\(p\\) is irreducible over \\(F\\), every nonzero class has an inverse; if \\(p\\) factors, the factors become zero divisors. In the grid the red cells are the nonzero elements with no inverse.'
  }, box => {
    let key = QR[box.opts.ring] ? box.opts.ring : 'complex';
    const v = { a: 0, b: 0, c: 0, d: 0 }, sl = {};
    const setV = list => ['a', 'b', 'c', 'd'].forEach((k, i) => { v[k] = list[i]; sl[k].value = list[i]; });
    const loadTries = () => { box.tries(QR_TRIES[key].map(t => ({ label: t.label, note: t.note, go: () => setV(t.v) }))); box.noteEl.innerHTML = ''; };
    const enter = () => {
      const R = QR[key], lo = R.mod ? 0 : -5, hi = R.mod ? R.mod - 1 : 5;
      ['a', 'b', 'c', 'd'].forEach(k => { sl[k].el.min = lo; sl[k].el.max = hi; });
      setV(R.dflt);
      loadTries();
    };
    box.select('ring', Object.keys(QR).map(k => [k, QR[k].opt]), key, k => { key = k; enter(); });
    [['a', 'u = a + bθ:  a'], ['b', 'b'], ['c', 'v = c + dθ:  c'], ['d', 'd']].forEach(p => { sl[p[0]] = box.slider(p[1], { min: -5, max: 5, value: 0, fmt: num, onInput: x => { v[p[0]] = x; } }); });
    const work = box.pane('the product u · v, step by step');
    const svg = box.svg('', 300, 300);
    svg.addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (!t) return; v.a = +t.dataset.a; v.b = +t.dataset.b; sl.a.value = v.a; sl.b.value = v.b; box.redraw(); });
    enter();
    box.draw = () => {
      const R = QR[key], p = R.mod, a = v.a, b = v.b, c = v.c, d = v.d;
      const red = x => (p ? A.mod(x, p) : x);
      const T = (x, y) => linTex(x, y, '\\theta');
      const wrap = (x, y) => { const s = T(x, y); return (x && y) || s[0] === '-' ? '(' + s + ')' : s; };
      const norm = (x, y) => red(x * x + x * y * R.s - y * y * R.t);
      const ac = a * c, ad = a * d, bc = b * c, bd = b * d, mid = ad + bc, P0 = ac + bd * R.t, P1 = mid + bd * R.s;

      /* the worked product */
      const rows = [];
      const push = (tex, note) => { if (!rows.length || rows[rows.length - 1][0] !== tex) rows.push([tex, note]); };
      const sum = list => (list.length ? list.map((q, i) => { const m = Math.abs(q[0]), body = (m === 1 && q[1] ? '' : m) + ['', '\\theta', '\\theta^2'][q[1]]; return (i ? (q[0] < 0 ? ' - ' : ' + ') : (q[0] < 0 ? '-' : '')) + body; }).join('') : '0');
      push(sum([[ac, 0], [ad, 1], [bc, 1], [bd, 2]].filter(q => q[0])), 'expand: each term of \\(u\\) times each term of \\(v\\)');
      push(sum([[ac, 0], [mid, 1], [bd, 2]].filter(q => q[0])), 'collect the multiples of \\(\\theta\\)');
      if (bd) {
        const head = ac || mid ? T(ac, mid) : '', m = Math.abs(bd), w = /^\d+$/.test(R.rhs) ? R.rhs : '(' + R.rhs + ')';
        const tail = m === 1 ? (head || bd < 0 ? w : R.rhs) : m + ' \\cdot ' + w;
        push(head ? head + (bd < 0 ? ' - ' : ' + ') + tail : (bd < 0 ? '-' : '') + tail, 'replace \\(\\theta^2\\) by \\(' + R.rhs + '\\), because \\(p(\\theta) = 0\\)');
        push(T(P0, P1), 'collect again');
      }
      if (p) push(T(red(P0), red(P1)), 'reduce the coefficients mod ' + p);
      const both = wrap(a, b)[0] === '(' && wrap(c, d)[0] === '(';
      let h = '<div style="font-size:15.5px;line-height:1.55"><div>\\(uv = ' + wrap(a, b) + (both ? '' : ' \\cdot ') + wrap(c, d) + '\\)</div>';
      rows.forEach((r, i) => {
        h += '<div class="dim" style="font-size:12.5px;margin-top:7px">' + r[1] + '</div><div>' + (i === rows.length - 1 ? '<span style="background:var(--accent-soft);border-radius:5px;padding:3px 8px">' : '<span>') + '\\(= ' + r[0] + '\\)</span></div>';
      });
      work.innerHTML = h + '</div>';
      DF.typeset(work);

      /* the plane of elements a + bθ */
      svg.clear();
      const lo = p ? 0 : -5, hi = p ? p - 1 : 5, size = hi - lo + 1, cell = Math.min(44, 250 / size), gw = cell * size, x0 = (300 - gw) / 2 + 12, y0 = 8;
      svg.setAttribute('viewBox', '0 0 300 ' + (y0 + gw + 46));
      const X = x => x0 + (x - lo) * cell, Y = y => y0 + (hi - y) * cell;
      const pu = [red(P0), red(P1)], inRange = pu[0] >= lo && pu[0] <= hi && pu[1] >= lo && pu[1] <= hi;
      for (let x = lo; x <= hi; x++) for (let y = lo; y <= hi; y++) {
        const zero = !x && !y, unit = norm(x, y) !== 0;
        const r = S('rect', { x: X(x) + 1.2, y: Y(y) + 1.2, width: cell - 2.4, height: cell - 2.4, rx: 3, class: (zero ? 'fl' : unit ? 'fg' : 'f1') + ' click', 'data-a': x, 'data-b': y }, svg);
        if (!zero && !unit) r.setAttribute('fill-opacity', 0.6);
        S('title', {}, r, lin(x, y, 'θ') + (zero ? ': zero' : unit ? ': a unit' : ': a zero divisor'));
      }
      for (let k = lo; k <= hi; k++) {
        S('text', { x: X(k) + cell / 2, y: y0 + gw + 12, 'text-anchor': 'middle', 'font-size': 9.5, class: 'fm' }, svg, num(k));
        S('text', { x: x0 - 5, y: Y(k) + cell / 2 + 3.5, 'text-anchor': 'end', 'font-size': 9.5, class: 'fm' }, svg, num(k));
      }
      const same = a === c && b === d, off = same ? cell * 0.17 : 0, rr = cell * (same ? 0.2 : 0.28);
      S('circle', { cx: X(a) + cell / 2 - off, cy: Y(b) + cell / 2, r: rr, class: 'f2', 'pointer-events': 'none' }, svg);
      S('circle', { cx: X(c) + cell / 2 + off, cy: Y(d) + cell / 2, r: rr, class: 'f3', 'pointer-events': 'none' }, svg);
      if (inRange) S('rect', { x: X(pu[0]) + 2.4, y: Y(pu[1]) + 2.4, width: cell - 4.8, height: cell - 4.8, rx: 3, class: 'fn si', 'stroke-width': 2.2, 'pointer-events': 'none' }, svg);
      S('text', { x: 150, y: y0 + gw + 28, 'text-anchor': 'middle', 'font-size': 11, class: 'fm' }, svg, 'blue: u · green: v · outlined: uv' + (inRange ? '' : ' (off the grid)'));
      S('text', { x: 150, y: y0 + gw + 42, 'text-anchor': 'middle', 'font-size': 11, class: 'fm' }, svg, R.field ? 'only 0 fails to have an inverse' : 'red: the zero divisors');
      svg.setLabel('the elements a + bθ: a across, b up (click a cell to move u there)');

      /* tiles and the inverse of u */
      const Nu = norm(a, b), cj = [red(a + b * R.s), red(-b)], uZero = !a && !b;
      box.stats([
        { k: 'the relation in ' + (p ? 'F' + A.sub(p) : R.F.slice(1)) + '[x]/(' + R.pU + ')', v: R.ruleU, s: 'p(θ) = 0, solved for θ²' },
        { k: 'u · v', v: lin(red(P0), red(P1), 'θ'), c: 'big' },
        { k: 'field?', v: R.field ? 'yes' : 'no', state: R.field ? 'good' : 'bad', s: R.why },
        { k: 'u = ' + lin(a, b, 'θ') + ' is', v: uZero ? 'zero' : Nu ? 'a unit' : 'a zero divisor', state: uZero ? '' : Nu ? 'good' : 'bad', s: 'u · ū = ' + num(Nu) + (p ? ' in F' + A.sub(p) : '') }
      ]);
      let msg = '<b>The inverse of \\(u\\).</b> ';
      if (uZero) msg += '\\(u = 0\\) has no inverse in any nonzero ring.';
      else {
        msg += 'Multiply \\(u = ' + T(a, b) + '\\) by its conjugate \\(\\bar u = ' + R.conj + ' = ' + T(cj[0], cj[1]) + '\\): the \\(\\theta\\) terms cancel and \\(u\\bar u = ' + R.norm + ' = ' + Nu + '\\)' + (p ? ' in \\(' + R.F + '\\)' : '') + '. ';
        if (Nu) {
          if (p) { const k = A.modinv(Nu, p); msg += (k === 1 ? 'So' : 'The inverse of ' + Nu + ' in \\(' + R.F + '\\) is ' + k + ', so') + ' \\(u^{-1} = ' + (k === 1 ? '' : k) + '\\bar u = ' + T(A.mod(cj[0] * k, p), A.mod(cj[1] * k, p)) + '\\). '; }
          else msg += 'That is a nonzero element of \\(' + R.F + '\\), so \\(u^{-1} = \\bar u / ' + (Nu < 0 ? '(' + Nu + ')' : Nu) + ' = ' + linTexQ(qmake(cj[0], Nu), qmake(cj[1], Nu), '\\theta') + '\\). ';
        } else msg += '<span class="no">So \\(u \\cdot \\bar u = 0\\) with both factors nonzero</span>: \\(u\\) is a zero divisor, and a zero divisor cannot have an inverse. ';
        msg += R.units;
      }
      box.say(msg + '<br><span class="dim">' + R.remark(a, b, c, d, P0, P1) + '</span>');
    };
  });

  /* ---------- ideals: the ideals of Z containing nZ ---------- */
  DF.demo('ideals', {
    title: 'The ideals of Z that contain (n): to contain is to divide',
    caption: 'Every ideal of \\(\\Z\\) is \\((d) = d\\Z\\) for one \\(d \\ge 0\\), and \\((d) \\supseteq (e)\\) exactly when \\(d\\) divides \\(e\\). So the ideals containing \\((n)\\) correspond to the positive divisors of \\(n\\), small divisors giving large ideals; by the Lattice Isomorphism Theorem these are also the ideals of \\(\\Z/n\\Z\\). An edge joins \\((e)\\) up to \\((d)\\) when \\(e/d\\) is prime, so that nothing lies strictly between them. The ideals marked maximal are the \\((p)\\) with \\(p\\) prime, exactly those with \\(\\Z/(p)\\) a field; among the ideals shown, prime and maximal mean the same thing.'
  }, box => {
    let n = K.clampInt(box.opts.n, 2, 72, 12), sel = null, gen = null;
    const sn = box.slider('n', { min: 2, max: 72, value: n, onInput: x => { n = x; sel = null; gen = null; } });
    const svg = box.svg('', 420, 300);
    const pane = box.pane('');
    K.onPick(pane, a => { gen = a; sel = A.gcd(a, n); box.redraw(); });
    const go = (m, d) => { n = m; sn.value = m; sel = d; gen = null; };
    box.tries([
      { label: 'n = 12', note: 'Six divisors, six ideals. \\((2)\\) lies above \\((4)\\) because 2 divides 4: the smaller generator gives the larger ideal. The maximal ideals are \\((2)\\) and \\((3)\\), one for each prime dividing 12.', go: () => go(12, 4) },
      { label: 'n = 30', note: 'A squarefree \\(n\\) gives a cube, with one direction for each prime. Going down is intersecting, \\((2) \\cap (3) = (6)\\), a least common multiple; going up is adding, \\((6) + (10) = (2)\\), a greatest common divisor.', go: () => go(30, 6) },
      { label: 'n = 16: a chain', note: 'A prime power has a single chain of ideals \\((1) \\supset (2) \\supset (4) \\supset (8) \\supset (16)\\), with only one maximal ideal. The quotient \\(\\Z/16\\Z\\) is a local ring: its nonunits are exactly the elements of \\((2)\\).', go: () => go(16, 4) }
    ]);
    box.draw = () => {
      if (sel != null && n % sel !== 0) { sel = null; gen = null; }
      const fac = A.factor(n), divs = A.divisors(n);
      /* one direction per prime; with three primes the middle direction must go to a prime of exponent 1 */
      let dir = fac.length === 1 ? [0] : fac.length === 2 ? [-1, 1] : [-1, 0, 1];
      if (fac.length === 3 && fac[1][1] > 1) dir = fac[0][1] === 1 ? [0, -1, 1] : [-1, 1, 0];
      const raw = divs.map(d => { let lev = 0, x = 0; fac.forEach((f, i) => { let m = d; while (m % f[0] === 0) { m /= f[0]; lev++; x += dir[i] || 0; } }); return { lev, x }; });
      const depth = raw[raw.length - 1].lev, xs = raw.map(r => r.x), xmin = Math.min.apply(null, xs), xmax = Math.max.apply(null, xs);
      const pos = raw.map(r => ({ x: xmax === xmin ? 0.5 : (r.x - xmin) / (xmax - xmin), y: 1 - r.lev / depth }));
      svg.setAttribute('viewBox', '0 0 420 ' + Math.max(170, 66 * depth + 50));
      const nodes = divs.map(d => ({ label: d === 1 ? '(1) = Z' : '(' + d + ')', sub: A.isPrime(d) ? 'maximal' : null, up: fac.filter(f => d % f[0] === 0).map(f => divs.indexOf(d / f[0])) }));
      const related = d => sel == null || sel % d === 0 || d % sel === 0;
      K.hasse(svg, nodes, pos, {
        w: 58, h: 28,
        cls: i => (divs[i] === sel ? 'on' : (A.isPrime(divs[i]) ? 'mark2' : '') + (related(divs[i]) ? '' : ' dim')),
        edgeCls: (i, j) => (sel == null ? '' : sel % divs[i] === 0 ? 'on' : related(divs[i]) && related(divs[j]) ? '' : 'dim'),
        onClick: i => { gen = null; sel = sel === divs[i] ? null : divs[i]; box.redraw(); }
      });
      svg.setLabel('the ' + divs.length + ' ideals of Z containing (' + n + '); the larger ideal is the higher one');

      let h = '<div class="elts">';
      for (let a = 0; a < n; a++) h += chip(sel == null ? '' : a % sel === 0 ? 't2' : 'faint', a === gen, 'data-x="' + a + '"', a);
      pane.innerHTML = h + '</div>';
      pane.setLabel(sel == null ? 'the ring Z/' + n + 'Z (click a residue to see the ideal it generates)' : 'shaded: the ideal (' + sel + ')/(' + n + ') of Z/' + n + 'Z, the multiples of ' + sel);

      const primes = fac.map(f => f[0]);
      const stats = [
        { k: 'ideals of Z/' + n + 'Z', v: String(divs.length), c: 'big', s: 'one for each divisor of ' + n + ' = ' + A.factorStr(n) },
        { k: 'maximal ideals', v: primes.map(p => '(' + p + ')').join(', '), s: 'one for each prime dividing ' + n }
      ];
      if (sel == null) { box.stats(stats); box.say('<span class="dim">Click an ideal in the diagram to see its quotient ring, its elements modulo ' + n + ', and the ideals above and below it.</span>'); return; }
      const d = sel, isP = A.isPrime(d), q0 = d > 1 ? A.factor(d)[0][0] : 1;
      stats.push({ k: 'quotient Z/(' + d + ')', v: d === 1 ? 'the zero ring' : 'Z/' + d + 'Z', s: plural(d, 'element') });
      stats.push({ k: 'is Z/(' + d + ') a field? an integral domain?', v: isP ? 'yes, both' : 'no, neither', state: isP ? 'good' : 'bad', s: d === 1 ? 'a field must have 1 ≠ 0' : isP ? d + ' is prime: (' + d + ') is a maximal ideal' : q0 + ' · ' + (d / q0) + ' = ' + d + ' ≡ 0 with both factors nonzero' });
      box.stats(stats);
      const elems = A.range(n / d).map(k => k * d), shown = elems.length > 16 ? elems.slice(0, 12).join(', ') + ', …, ' + elems[elems.length - 1] : elems.join(', ');
      const below = divs.filter(e => e % d === 0), above = divs.filter(e => d % e === 0), paren = list => list.map(e => '(' + e + ')').join(', ');
      let msg = '';
      if (gen != null) {
        const eg = A.egcd(gen, n), x = A.mod(eg[1], n);
        msg += 'The residue <b>' + gen + '</b> generates the ideal of the divisor \\(\\gcd(' + gen + ', ' + n + ') = ' + d + '\\)' + (gen === 0 ? ', the zero ideal of \\(\\Z/' + n + '\\Z\\)' : gen === d ? '' : ': it is a multiple of ' + d + ', and conversely \\(' + x + ' \\cdot ' + gen + ' = ' + (x * gen) + ' \\equiv ' + d + ' \\pmod{' + n + '}\\)') + '. ';
      }
      msg += '\\((' + d + ')\\) contains \\((' + n + ')\\) because ' + d + ' divides ' + n + '.' +
        '<table><tr><th>quotient</th><td>\\(\\Z/(' + d + ') \\cong \\Z/' + d + '\\Z\\), with ' + plural(d, 'element') + '. ' +
        (d === 1 ? 'It is the zero ring: \\((1) = \\Z\\) is not a proper ideal, so it is neither prime nor maximal.' : isP ? 'Since ' + d + ' is prime this is a field, so \\((' + d + ')\\) is maximal, and therefore prime.' : 'Not an integral domain: \\(' + q0 + ' \\cdot ' + (d / q0) + ' = ' + d + ' \\equiv 0\\). So \\((' + d + ')\\) is not prime, and not maximal.') + '</td></tr>' +
        '<tr><th>inside \\(\\Z/' + n + '\\Z\\)</th><td>\\((' + d + ')/(' + n + ')\\) = <span class="mono">{' + shown + '}</span>: ' + plural(n / d, 'element') + ', and \\((\\Z/' + n + '\\Z)\\,/\\,((' + d + ')/(' + n + ')) \\cong \\Z/' + d + '\\Z\\).</td></tr>' +
        '<tr><th>contained in</th><td><span class="mono">' + paren(above) + '</span>: the \\((e)\\) with \\(e\\) dividing ' + d + '</td></tr>' +
        '<tr><th>contains</th><td><span class="mono">' + paren(below) + '</span>: the \\((e)\\) with ' + d + ' dividing \\(e\\)</td></tr></table>';
      box.say(msg);
    };
  });

  /* ---------- euclid: the Euclidean Algorithm in Z, forward and backward ---------- */
  DF.demo('euclid', {
    title: 'The Euclidean Algorithm, forward and backward',
    caption: 'Each line divides the previous divisor by the previous remainder, so every number moves one column to the left on the next line (follow a color). Two consecutive numbers of the chain always have the same common divisors as \\(a\\) and \\(b\\), which is why the last nonzero remainder is \\(\\gcd(a, b)\\). Reading the lines backward writes the gcd as \\(xa + yb\\); in the language of ideals, \\((a, b) = (d)\\). In the picture the algorithm cuts the largest possible squares off an \\(a \\times b\\) rectangle, then off what is left. The side lengths are the successive remainders, and the smallest square, whose side is the gcd, measures all the others.'
  }, box => {
    let a = K.clampInt(box.opts.a, 1, 9999, 1071), b = K.clampInt(box.opts.b, 1, 9999, 462);
    const readInt = s => { if (!/^\s*\d{1,4}\s*$/.test(s) || parseInt(s, 10) < 1) throw new Error('a whole number from 1 to 9999'); return parseInt(s, 10); };
    const ta = box.text('a =', String(a), s => { a = readInt(s); }, 84);
    const tb = box.text('b =', String(b), s => { b = readInt(s); }, 84);
    [ta, tb].forEach(t => { t.el.type = 'number'; t.el.min = 1; t.el.max = 9999; t.el.step = 1; });
    const tablePane = box.pane('the divisions: dividend = quotient · divisor + remainder');
    const svg = box.svg('', 440, 300);
    const go = (x, y) => { a = x; b = y; ta.value = x; tb.value = y; ta.error(''); tb.error(''); };
    box.tries([
      { label: 'The book’s pair', note: '\\(\\gcd(2210, 1131) = 13\\) after five divisions, and back-substitution gives \\(13 = (-22) \\cdot 2210 + 43 \\cdot 1131\\). The quotient 20 in the third line shows in the picture as a row of twenty equal squares.', go: () => go(2210, 1131) },
      { label: 'Fibonacci numbers', note: 'Every quotient except the last is 1, so the remainders shrink as slowly as they possibly can: consecutive Fibonacci numbers are the worst case for the algorithm. The picture is the spiral of squares in a nearly golden rectangle.', go: () => go(89, 55) },
      { label: 'Coprime numbers', note: 'The gcd is 1, and the last line of the back-substitution reads \\(10 \\cdot 100 - 27 \\cdot 37 = 1\\). Modulo 100 this says \\(37 \\cdot (-27) \\equiv 1\\): the algorithm computes inverses in \\(\\Z/n\\Z\\), here \\(37^{-1} = 73\\).', go: () => go(100, 37) },
      { label: 'b divides a', note: 'The first remainder is already 0, so the gcd is \\(b\\) itself and the rectangle is tiled by squares of side \\(b\\): \\((84, 12) = (12)\\).', go: () => go(84, 12) }
    ]);
    box.draw = () => {
      const rs = [a, b], qs = [];
      while (rs[rs.length - 1] !== 0) { const x = rs[rs.length - 2], y = rs[rs.length - 1]; qs.push(Math.floor(x / y)); rs.push(x % y); }
      const steps = qs.length, g = rs[steps];
      const color = new Map();
      rs.forEach(x => { if (x && !color.has(x)) color.set(x, color.size % 12 + 1); });
      const cell = x => '<td class="' + (x ? 't' + color.get(x) : 'faint') + (x === g ? ' hl' : '') + '">' + x + '</td>';
      let h = '<table class="gt"><thead><tr><th></th><th>dividend</th><th></th><th>quotient</th><th></th><th>divisor</th><th></th><th>remainder</th></tr></thead><tbody>';
      for (let i = 0; i < steps; i++) h += '<tr><th>' + (i + 1) + '</th>' + cell(rs[i]) + '<th>=</th><td>' + qs[i] + '</td><th>·</th>' + cell(rs[i + 1]) + '<th>+</th>' + cell(rs[i + 2]) + '</tr>';
      tablePane.innerHTML = h + '</tbody></table><p class="dim" style="font-size:12.5px;margin:8px 0 0">The outlined number ' + g + ' is the last nonzero remainder: the gcd.</p>';

      /* back-substitution: g = s · rs[i] + t · rs[i + 1], for i going down to 0 */
      const comb = (s, x, t, y) => num(s) + ' · ' + x + (t < 0 ? ' − ' + (-t) : ' + ' + t) + ' · ' + y;
      let x = 0, y = 1, back;
      if (steps === 1) back = 'The first division already has remainder 0, so \\(b = ' + b + '\\) divides \\(a\\) and the gcd is \\(b\\) itself: <span class="mono">' + g + ' = 0 · ' + a + ' + 1 · ' + b + '</span>.';
      else {
        let i = steps - 2, s = 1, t = -qs[i];
        back = '<table><tr><th>use</th><th>substitute</th><th>gcd as a combination</th></tr>' +
          '<tr><td>division ' + (i + 1) + ', solved for its remainder</td><td></td><td class="mono">' + g + ' = ' + comb(s, rs[i], t, rs[i + 1]) + '</td></tr>';
        while (i > 0) {
          const q = qs[i - 1], s2 = t, t2 = s - t * q;
          back += '<tr><td>division ' + i + ': <span class="mono">' + rs[i + 1] + ' = ' + rs[i - 1] + ' − ' + q + ' · ' + rs[i] + '</span></td>' +
            '<td class="mono">' + num(s) + ' · ' + rs[i] + (t < 0 ? ' − ' + (-t) : ' + ' + t) + ' · (' + rs[i - 1] + ' − ' + q + ' · ' + rs[i] + ')</td>' +
            '<td class="mono">' + g + ' = ' + comb(s2, rs[i - 1], t2, rs[i]) + '</td></tr>';
          s = s2; t = t2; i--;
        }
        x = s; y = t;
        back = '<b>Back-substitution.</b> Start from the last division with a nonzero remainder and replace the smaller remainder each time, using the division above it.' + back + '</table>';
      }
      const check = x * a + y * b === g, par = k => (k < 0 ? '(' + num(k) + ')' : String(k)), parTex = k => (k < 0 ? '(' + k + ')' : String(k));
      box.stats([
        { k: 'gcd(' + a + ', ' + b + ')', v: String(g), c: 'big', state: 'good', s: 'the last nonzero remainder' },
        { k: 'Bezout coefficients', v: 'x = ' + num(x) + ', y = ' + num(y), state: check ? '' : 'bad', s: par(x) + ' · ' + a + ' + ' + par(y) + ' · ' + b + ' = ' + (x * a + y * b) },
        { k: 'divisions', v: String(steps), c: 'big', s: 'quotients ' + qs.join(', ') }
      ]);
      box.say(back + ' So \\(\\gcd(' + a + ', ' + b + ') = ' + g + ' = ' + parTex(x) + ' \\cdot ' + a + ' + ' + parTex(y) + ' \\cdot ' + b + '\\).');

      /* the rectangle cut into squares */
      svg.clear();
      const long = Math.max(a, b), short = Math.min(a, b), cuts = [];
      let w = long, hh = short, count = 0;
      while (hh > 0) { const q = Math.floor(w / hh); cuts.push([q, hh]); count += q; const r = w % hh; w = hh; hh = r; }
      const scale = Math.min(402 / long, 270 / short), side = g * scale;
      if (count > 140 || side < 2) {
        svg.setAttribute('viewBox', '0 0 440 86');
        ['This rectangle would be cut into ' + count + ' squares,', 'the smallest ' + (side < 0.1 ? 'far less than a pixel' : 'only ' + side.toFixed(1) + ' pixels') + ' wide: too fine to draw.', 'Try smaller numbers, or numbers with a larger gcd.']
          .forEach((line, i) => S('text', { x: 220, y: 26 + 20 * i, 'text-anchor': 'middle', 'font-size': 13.5, class: 'fm' }, svg, line));
        svg.setLabel('an a × b rectangle cut into squares');
        return;
      }
      const X0 = 28, Y0 = 24, RW = long * scale, RH = short * scale;
      svg.setAttribute('viewBox', '0 0 440 ' + Math.ceil(Y0 + RH + 12));
      let rx = X0, ry = Y0, rw = RW, rh = RH;
      cuts.forEach((cut, k) => {
        const px = cut[1] * scale, c = color.get(cut[1]), isG = cut[1] === g;
        for (let j = 0; j < cut[0]; j++) {
          const sx = k % 4 === 0 ? rx + j * px : k % 4 === 2 ? rx + rw - (j + 1) * px : rx, sy = k % 4 === 1 ? ry + j * px : k % 4 === 3 ? ry + rh - (j + 1) * px : ry;
          S('rect', { x: sx, y: sy, width: px, height: px, class: 'f' + c + ' s' + c, 'fill-opacity': isG ? 0.9 : 0.2, 'stroke-width': px < 6 ? 0.6 : 1.2 }, svg);
          if (px >= 24) S('text', { x: sx + px / 2, y: sy + px / 2 + Math.min(16, px * 0.3) * 0.36, 'text-anchor': 'middle', 'font-size': Math.min(16, px * 0.3), 'font-weight': 600, class: isG ? 'fs' : '' }, svg, String(cut[1]));
        }
        if (k % 2 === 0) { if (k % 4 === 0) rx += cut[0] * px; rw -= cut[0] * px; } else { if (k % 4 === 1) ry += cut[0] * px; rh -= cut[0] * px; }
      });
      S('rect', { x: X0, y: Y0, width: RW, height: RH, class: 'fn si', 'stroke-width': 1.4 }, svg);
      S('text', { x: X0 + RW / 2, y: Y0 - 8, 'text-anchor': 'middle', 'font-size': 12.5, class: 'fm' }, svg, (a >= b ? 'a = ' : 'b = ') + long);
      S('text', { x: X0 - 9, y: Y0 + RH / 2, 'text-anchor': 'middle', 'font-size': 12.5, class: 'fm', transform: 'rotate(-90 ' + (X0 - 9) + ' ' + (Y0 + RH / 2) + ')' }, svg, (a >= b ? 'b = ' : 'a = ') + short);
      svg.setLabel('an a × b rectangle cut into squares: ' + cuts.map(cut => cut[0] + ' of side ' + cut[1]).join(', '));
    };
  });

  /* ---------- gauss-div: division with remainder in Z[i] ---------- */
  DF.demo('gauss-div', {
    title: 'Division with remainder in the Gaussian integers',
    caption: 'The multiples \\(q\\beta\\) with \\(q \\in \\Z[i]\\) form a square lattice: multiplying by \\(\\beta\\) turns and stretches the grid \\(\\Z[i]\\), and each cell has side \\(|\\beta|\\) and area \\(N(\\beta)\\). To divide \\(\\alpha\\) by \\(\\beta\\), choose a lattice point \\(q\\beta\\) near \\(\\alpha\\); the remainder \\(r = \\alpha - q\\beta\\) is the segment joining them. Every point of the plane is within half a diagonal, \\(|\\beta|/\\sqrt 2\\), of some lattice point, so the nearest one gives \\(N(r) \\le N(\\beta)/2 < N(\\beta)\\). That is the whole proof that \\(\\Z[i]\\) is a Euclidean Domain with respect to the norm. The shaded square is the set of points nearer to \\(q\\beta\\) than to any other lattice point.'
  }, box => {
    const v = { a: K.clampInt(box.opts.a, -12, 12, 11), b: K.clampInt(box.opts.b, -12, 12, 6), c: K.clampInt(box.opts.c, -5, 5, 3), d: K.clampInt(box.opts.d, -5, 5, 2) };
    const mk = (k, label, lim) => box.slider(label, { min: -lim, max: lim, value: v[k], fmt: num, onInput: x => { v[k] = x; } });
    const sl = { a: mk('a', 'α = a + bi:  a', 12), b: mk('b', 'b', 12), c: mk('c', 'β = c + di:  c', 5), d: mk('d', 'd', 5) };
    const set = (a, b, c, d) => { [a, b, c, d].forEach((x, i) => { const k = 'abcd'[i]; v[k] = x; sl[k].value = x; }); };
    const W = 460, L = 15.6, U = W / 2 / L, PX = x => W / 2 + U * x, PY = y => W / 2 - U * y;
    const svg = box.svg('', W, W);
    const work = box.pane('the computation');
    box.tries([
      { label: 'Remainder 0', note: '\\(\\alpha = 7 + 4i\\) is itself a point of the lattice: \\(7 + 4i = (3 - 2i)(1 + 2i)\\). So \\(\\beta\\) divides \\(\\alpha\\) and the remainder is 0.', go: () => set(7, 4, 1, 2) },
      { label: 'Two equally good quotients', note: '\\(\\alpha/\\beta = \\tfrac32 + i\\) lies exactly halfway between \\(1 + i\\) and \\(2 + i\\). Both give a remainder of norm \\(2 < 8 = N(\\beta)\\). In \\(\\Z[i]\\) the quotient and remainder are not unique, and the definition of a Euclidean Domain does not ask them to be.', go: () => set(1, 5, 2, 2) },
      { label: 'The worst case', note: '\\(\\alpha\\) is the center of a lattice square, as far from the lattice as a point can be. Four quotients are equally near and \\(N(r) = N(\\beta)/2\\) exactly: the bound cannot be improved.', go: () => set(6, 7, 3, 1) }
    ]);
    const d2 = t => { const s = (Math.round(t * 100) / 100).toFixed(2); return s === '-0.00' ? '0.00' : s; };
    box.draw = () => {
      const a = v.a, b = v.b, c = v.c, d = v.d, N = c * c + d * d;
      svg.clear();
      S('rect', { x: 0, y: 0, width: W, height: W }, S('clipPath', { id: box.id + '-clip' }, S('defs', {}, svg)));
      const arrow = K.arrowDef(svg, box.id + '-ar', 'f2');
      S('rect', { x: 0, y: 0, width: W, height: W, class: 'fb' }, svg);
      const g = S('g', { 'clip-path': 'url(#' + box.id + '-clip)' }, svg);
      for (let k = -15; k <= 15; k++) {
        S('line', { x1: PX(k), y1: 0, x2: PX(k), y2: W, class: k ? 'sg' : 'sx', 'stroke-width': k ? 0.8 : 1.3 }, g);
        S('line', { x1: 0, y1: PY(k), x2: W, y2: PY(k), class: k ? 'sg' : 'sx', 'stroke-width': k ? 0.8 : 1.3 }, g);
      }
      [-10, -5, 5, 10].forEach(k => {
        S('text', { x: PX(k), y: PY(0) + 11, 'text-anchor': 'middle', 'font-size': 9, class: 'fm' }, g, num(k));
        S('text', { x: PX(0) - 4, y: PY(k) + 3, 'text-anchor': 'end', 'font-size': 9, class: 'fm' }, g, num(k) + 'i');
      });
      const dot = (x, y, cls, r) => S('circle', { cx: PX(x), cy: PY(y), r, class: cls }, svg);
      if (!N) {
        dot(a, b, 'f1', 5.5);
        S('text', { x: PX(a) + 10, y: PY(b) - 9, 'font-size': 14, 'font-weight': 600, class: 'f1' }, svg, 'α');
        svg.setLabel('the complex plane');
        work.innerHTML = '<p class="no" style="font-size:14.5px;margin:4px 0">β = 0: there is nothing to divide by. Move one of the β sliders.</p>';
        box.stats([{ k: 'β', v: '0', state: 'bad', s: 'division by 0 is not defined' }]);
        box.say('');
        return;
      }
      /* α / β = (x + yi) / N, rounded coordinate by coordinate (halves round up) */
      const x = a * c + b * d, y = b * c - a * d, rnd = t => Math.floor((2 * t + N) / (2 * N));
      const q1 = rnd(x), q2 = rnd(y), mult = (m, n) => [m * c - n * d, m * d + n * c];
      const qb = mult(q1, q2), r = [a - qb[0], b - qb[1]], Nr = gnorm(r);
      const valid = [];
      for (let m = q1 - 2; m <= q1 + 2; m++) for (let n = q2 - 2; n <= q2 + 2; n++) { const p = mult(m, n), rr = [a - p[0], b - p[1]]; if (gnorm(rr) < N) valid.push({ q: [m, n], p, r: rr, n: gnorm(rr) }); }
      valid.sort((s, t) => s.n - t.n || (s.q[0] === q1 && s.q[1] === q2 ? -1 : t.q[0] === q1 && t.q[1] === q2 ? 1 : 0));
      const ties = valid.filter(s => s.n === Nr).length;

      const corners = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(e => [qb[0] + (e[0] * c - e[1] * d) / 2, qb[1] + (e[0] * d + e[1] * c) / 2]);
      S('polygon', { points: corners.map(p => PX(p[0]) + ',' + PY(p[1])).join(' '), class: 'fx sa', 'fill-opacity': 0.75, 'stroke-width': 1.4 }, g);
      const len = Math.sqrt(N), kmax = Math.ceil(L * 1.5 / len), T = 2 * kmax + 2;
      for (let k = -kmax; k <= kmax; k++) {
        S('line', { x1: PX(-k * d - T * c), y1: PY(k * c - T * d), x2: PX(-k * d + T * c), y2: PY(k * c + T * d), class: 's2', 'stroke-width': 1, opacity: 0.45 }, g);
        S('line', { x1: PX(k * c + T * d), y1: PY(k * d - T * c), x2: PX(k * c - T * d), y2: PY(k * d + T * c), class: 's2', 'stroke-width': 1, opacity: 0.45 }, g);
      }
      for (let m = -kmax; m <= kmax; m++) for (let n = -kmax; n <= kmax; n++) { const p = mult(m, n); if (Math.abs(p[0]) <= L && Math.abs(p[1]) <= L) S('circle', { cx: PX(p[0]), cy: PY(p[1]), r: N === 1 ? 1.8 : N < 5 ? 2.5 : 3.2, class: 'f2' }, g); }
      S('line', { x1: PX(0), y1: PY(0), x2: PX(-d), y2: PY(c), class: 's2', 'stroke-width': 1.8, 'stroke-dasharray': '4 3', 'marker-end': arrow }, svg);
      S('line', { x1: PX(0), y1: PY(0), x2: PX(c), y2: PY(d), class: 's2', 'stroke-width': 2.2, 'marker-end': arrow }, svg);
      S('text', { x: PX(c) + 12 * c / len, y: PY(d) - 12 * d / len + 4, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 600, class: 'f2' }, svg, 'β');
      S('text', { x: PX(-d) - 13 * d / len, y: PY(c) - 13 * c / len + 4, 'text-anchor': 'middle', 'font-size': 12, class: 'f2' }, svg, 'iβ');
      valid.forEach(s => { if (s.q[0] === q1 && s.q[1] === q2) return; S('line', { x1: PX(s.p[0]), y1: PY(s.p[1]), x2: PX(a), y2: PY(b), class: 's1', 'stroke-width': 1.2, 'stroke-dasharray': '3 3', opacity: 0.7 }, svg); S('circle', { cx: PX(s.p[0]), cy: PY(s.p[1]), r: 6.5, class: 'fn s3', 'stroke-width': 1.6, 'stroke-dasharray': '3 2' }, svg); });
      S('line', { x1: PX(qb[0]), y1: PY(qb[1]), x2: PX(a), y2: PY(b), class: 's1', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, svg);
      dot(qb[0], qb[1], 'f3', 6);
      dot(a, b, 'f1', 5);
      const rl = Math.sqrt(Nr) || 1, ux = Nr ? r[0] / rl : 0.7, uy = Nr ? r[1] / rl : 0.7;
      if (Nr) {
        S('text', { x: PX(a) + 16 * ux, y: PY(b) - 16 * uy + 5, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 600, class: 'f1' }, svg, 'α');
        S('text', { x: PX(qb[0]) - 22 * ux, y: PY(qb[1]) + 22 * uy + 5, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 600, class: 'f3' }, svg, 'qβ');
      } else S('text', { x: PX(a) + 11, y: PY(b) - 10, 'font-size': 14, 'font-weight': 600, class: 'f3' }, svg, 'α = qβ');
      svg.setLabel('blue dots: the multiples of β = ' + gi(c, d) + ' · red: α and the remainder · green: the chosen qβ');

      const exact = x % N === 0 && y % N === 0, half = N % 2 ? (N / 2).toFixed(1) : String(N / 2), yr = Math.round(y / N * 100) / 100;
      const row = (label, tex) => '<div class="dim" style="font-size:12.5px;margin-top:8px">' + label + '</div><div>\\(' + tex + '\\)</div>';
      const approx = !y ? d2(x / N) : !x ? (yr < 0 ? '-' : '') + d2(Math.abs(y / N)) + 'i' : d2(x / N) + (yr < 0 ? ' - ' : ' + ') + d2(Math.abs(y / N)) + 'i';
      /* a product of two Gaussian integers, with parentheses only where they are needed */
      const wrapG = z => { const s = giTex(z[0], z[1]); return (z[0] && z[1]) || s[0] === '-' ? '(' + s + ')' : s; };
      const qTimesB = wrapG([q1, q2]) + (wrapG([c, d])[0] === '(' ? '' : ' \\cdot ') + wrapG([c, d]);
      work.innerHTML = '<div style="font-size:15px;line-height:1.6">' +
        row('the exact quotient, a complex number', '\\dfrac{\\alpha}{\\beta} = \\dfrac{\\alpha\\bar\\beta}{N(\\beta)} = \\dfrac{' + giTex(x, y) + '}{' + N + '}' + (exact ? ' = ' + giTex(x / N, y / N) : ' \\approx ' + approx)) +
        row('round each coordinate to the nearest integer' + (A.mod(2 * x, 2 * N) === N || A.mod(2 * y, 2 * N) === N ? ' (a coordinate ending in .5 is rounded up here; rounding it down is just as good)' : ''), 'q = ' + giTex(q1, q2)) +
        row('the lattice point', 'q\\beta = ' + qTimesB + ' = ' + giTex(qb[0], qb[1])) +
        row('the remainder', 'r = \\alpha - q\\beta = ' + giTex(r[0], r[1])) +
        row('its norm, against the bound', 'N(r) = ' + Nr + ' \\le \\tfrac12 N(\\beta) = ' + half + ' < N(\\beta) = ' + N) + '</div>';
      DF.typeset(work);

      box.stats([
        { k: 'quotient q', v: gi(q1, q2), c: 'big' },
        { k: 'remainder r = α − qβ', v: gi(r[0], r[1]), c: 'big', state: Nr ? '' : 'good', s: Nr ? '' : 'β divides α' },
        { k: 'N(r)', v: String(Nr), c: 'big' },
        { k: 'N(β)', v: String(N), c: 'big', s: Math.abs(c) + '² + ' + Math.abs(d) + '²' },
        { k: 'N(r) ≤ N(β)/2 < N(β)', v: Nr + ' ≤ ' + half + ' < ' + N, state: 'good', s: 2 * Nr === N ? 'equality: α is the center of a cell' : 'α is within half a diagonal of qβ' }
      ]);
      let msg;
      if (!Nr) msg = '\\(\\alpha\\) is a lattice point, so \\(\\beta\\) divides \\(\\alpha\\) exactly: \\(' + giTex(a, b) + ' = ' + qTimesB + '\\). No other quotient leaves a remainder of norm less than \\(N(\\beta)\\).';
      else if (valid.length === 1) msg = 'Here \\(q = ' + giTex(q1, q2) + '\\) is the only quotient whose remainder has norm less than \\(N(\\beta) = ' + N + '\\).';
      else {
        msg = (ties > 1 ? '<span class="no">' + ties + ' lattice points are equally near to \\(\\alpha\\)</span>, so the nearest one is not unique. ' : '') +
          'In all, <b>' + valid.length + '</b> quotients leave a remainder with \\(N(r) < N(\\beta) = ' + N + '\\) (the dashed circles are the others). Division with remainder in \\(\\Z[i]\\) is not unique, and a Euclidean Domain does not need it to be.' +
          '<table><tr><th>q</th><th>qβ</th><th>r = α − qβ</th><th>N(r)</th></tr>' + valid.map(s => '<tr><td class="mono">' + gi(s.q[0], s.q[1]) + '</td><td class="mono">' + gi(s.p[0], s.p[1]) + '</td><td class="mono">' + gi(s.r[0], s.r[1]) + '</td><td class="mono">' + s.n + '</td></tr>').join('') + '</table>';
      }
      box.say(msg);
    };
  });

  /* ---------- gauss-primes: the primes of Z[i] and the fate of the rational primes ---------- */
  DF.demo('gauss-primes', {
    title: 'Gaussian primes, and what happens to the ordinary primes',
    caption: 'Filled dots are the Gaussian primes \\(a + bi\\) with \\(|a|, |b| \\le 15\\); the four units \\(\\pm 1, \\pm i\\) sit around the origin. A point off the axes is prime exactly when its norm \\(a^2 + b^2\\) is a prime number, and a point on an axis is prime exactly when it is a unit times a prime \\(p \\equiv 3 \\pmod 4\\). Every nonzero Gaussian integer is a unit times a product of these primes, in only one way up to order and units (§8.3). The picture is unchanged by quarter turns (multiplication by a unit) and by reflection in the axes (conjugation).'
  }, box => {
    const M = 15, PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41], W = 520, H = 516, cell = 15.6, cx = 270, cy = 250;
    const PX = a => cx + a * cell, PY = b => cy - b * cell;
    const fate = p => (p === 2 ? 'ramified' : p % 4 === 1 ? 'split' : 'inert');
    const TINT = { ramified: 't5', split: 't2', inert: 't3' }, FILL = { ramified: 'f5', split: 'f2', inert: 'f3' };
    let sel = null;
    const preset = /^(-?\d{1,2}),(-?\d{1,2})$/.exec(box.opts.z || '');
    if (preset) sel = [+preset[1], +preset[2]];
    const svg = box.svg('', W, H);
    const top = DF.el('div');
    svg.parentNode.insertBefore(top, svg);
    const same = z => sel && sel[0] === z[0] && sel[1] === z[1];
    top.addEventListener('click', e => { const t = e.target.closest('[data-p]'); if (!t) return; const z = [+t.dataset.p, 0]; sel = same(z) ? null : z; box.redraw(); });
    svg.addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (!t) return; const z = [+t.dataset.a, +t.dataset.b]; sel = same(z) ? null : z; box.redraw(); });
    box.tries([
      { label: '2 ramifies', note: 'The ringed points are the four associates of \\(1 + i\\), the only prime of norm 2 up to units. Since \\(1 - i = -i(1 + i)\\), the factorization \\(2 = (1 + i)(1 - i)\\) is really \\(-i(1 + i)^2\\): a unit times the square of a single prime.', go: () => { sel = [2, 0]; } },
      { label: '5 splits', note: '\\(5 = 2^2 + 1^2 = (2 + i)(2 - i)\\). The eight ringed points are the associates of \\(2 + i\\) and of \\(2 - i\\); the two families are mirror images and are not associates of each other. The same happens for every prime \\(p \\equiv 1 \\pmod 4\\).', go: () => { sel = [5, 0]; } },
      { label: '7 stays prime', note: 'No point of the plane has norm 7, because \\(a^2 + b^2\\) is never \\(3 \\bmod 4\\). A proper factor of 7 would need norm 7, so 7 is still prime in \\(\\Z[i]\\); its own norm is 49.', go: () => { sel = [7, 0]; } },
      { label: 'Factor 6 + 8i', note: '\\(N(6 + 8i) = 100 = 2^2 \\cdot 5^2\\), so the prime factors have norms 2, 2, 5, 5. Dividing them out one at a time leaves a unit: \\(6 + 8i = -i(1 + i)^2(2 + i)^2\\). Only \\(2 + i\\) occurs, never \\(2 - i\\).', go: () => { sel = [6, 8]; } }
    ]);
    const btnText = p => { const k = fate(p); if (k === 'inert') return String(p); if (k === 'ramified') return '2 = −i(1+i)²'; const t = twoSquares(p); return p + ' = (' + t[0] + '+' + (t[1] === 1 ? '' : t[1]) + 'i)(' + t[0] + '−' + (t[1] === 1 ? '' : t[1]) + 'i)'; };
    const FATE_TEXT = {
      ramified: p => '<b>2 ramifies</b>: \\(2 = (1 + i)(1 - i)\\), and the two factors are associates, \\(1 - i = -i(1 + i)\\). So \\(2 = -i(1 + i)^2\\) is a unit times the square of one prime.',
      split: p => { const t = twoSquares(p); return '<b>' + p + ' splits</b>: \\(' + p + ' \\equiv 1 \\pmod 4\\) is a sum of two squares, \\(' + p + ' = ' + t[0] + '^2 + ' + t[1] + '^2 = (' + giTex(t[0], t[1]) + ')(' + giTex(t[0], -t[1]) + ')\\). The two factors have norm ' + p + ', so they are prime, and they are not associates.'; },
      inert: p => '<b>' + p + ' stays prime</b>: \\(' + p + ' \\equiv 3 \\pmod 4\\), and a sum of two squares is never \\(3 \\bmod 4\\). So no Gaussian integer has norm ' + p + ', and \\(' + p + '\\), of norm \\(' + (p * p) + '\\), has no proper factor.' + (p > M ? ' It lies outside the window.' : '')
    };
    box.draw = () => {
      const ring = new Set();
      const fz = sel && (sel[0] || sel[1]) ? gFactor(sel) : null;
      if (fz) fz.factors.forEach(f => { let w = f.p; for (let k = 0; k < 4; k++) { ring.add(w[0] + ',' + w[1]); w = gmul(w, [0, 1]); } });
      const sw = (n, text) => '<span style="white-space:nowrap;margin-right:14px"><span class="swatch" style="background:var(--p' + n + ')"></span>' + text + '</span>';
      top.innerHTML = '<div class="pane-label">the primes up to 41, as elements of Z[i] (click one)</div><div class="elts">' +
        PR.map(p => chip(TINT[fate(p)], same([p, 0]), 'data-p="' + p + '"', btnText(p))).join('') + '</div>' +
        '<div class="dim" style="font-size:12.5px;line-height:1.9;margin:8px 0 6px">' + sw(5, '2 ramifies: prime of norm 2') + sw(2, 'p ≡ 1 mod 4 splits: primes of norm p') + sw(3, 'p ≡ 3 mod 4 stays prime') + sw(4, 'units') + '</div>';

      svg.clear();
      S('rect', { x: PX(-M) - cell / 2, y: PY(M) - cell / 2, width: cell * (2 * M + 1), height: cell * (2 * M + 1), rx: 4, class: 'fb sl', 'stroke-width': 1 }, svg);
      S('line', { x1: PX(-M) - cell / 2, y1: PY(0), x2: PX(M) + cell / 2, y2: PY(0), class: 'sg', 'stroke-width': 1.2 }, svg);
      S('line', { x1: PX(0), y1: PY(M) - cell / 2, x2: PX(0), y2: PY(-M) + cell / 2, class: 'sg', 'stroke-width': 1.2 }, svg);
      [-15, -10, -5, 0, 5, 10, 15].forEach(k => {
        S('text', { x: PX(k), y: PY(-M) + cell / 2 + 13, 'text-anchor': 'middle', 'font-size': 10, class: 'fm' }, svg, num(k));
        S('text', { x: PX(-M) - cell / 2 - 5, y: PY(k) + 3.5, 'text-anchor': 'end', 'font-size': 10, class: 'fm' }, svg, k ? num(k) + 'i' : '0');
      });
      let count = 0;
      for (let b = M; b >= -M; b--) for (let a = -M; a <= M; a++) {
        const z = [a, b], N = gnorm(z), g = S('g', { class: 'click', 'data-a': a, 'data-b': b }, svg);
        S('rect', { x: PX(a) - cell / 2, y: PY(b) - cell / 2, width: cell, height: cell, class: 'fn', 'pointer-events': 'all' }, g);
        let what;
        if (N === 0) { S('circle', { cx: PX(a), cy: PY(b), r: 2.4, class: 'fn sm', 'stroke-width': 1.2 }, g); what = 'zero'; }
        else if (N === 1) { S('circle', { cx: PX(a), cy: PY(b), r: 4.6, class: 'f4' }, g); what = 'a unit'; }
        else if (gIsPrime(z)) { count++; S('circle', { cx: PX(a), cy: PY(b), r: 4.6, class: FILL[N === 2 ? 'ramified' : a && b ? 'split' : 'inert'] }, g); what = 'prime, norm ' + N; }
        else { S('circle', { cx: PX(a), cy: PY(b), r: 1.3, class: 'fm', opacity: 0.45 }, g); what = 'norm ' + N; }
        S('title', {}, g, gi(a, b) + ': ' + what);
        if (ring.has(a + ',' + b)) S('circle', { cx: PX(a), cy: PY(b), r: 7.2, class: 'fn si', 'stroke-width': 1.7, 'pointer-events': 'none' }, svg);
      }
      if (sel && Math.abs(sel[0]) <= M && Math.abs(sel[1]) <= M) S('rect', { x: PX(sel[0]) - cell / 2 - 1.5, y: PY(sel[1]) - cell / 2 - 1.5, width: cell + 3, height: cell + 3, rx: 3, class: 'fn sa', 'stroke-width': 2.4, 'pointer-events': 'none' }, svg);

      if (!sel) {
        box.stats([
          { k: 'Gaussian primes in the window', v: String(count), c: 'big', s: 'filled dots, in families of 4 associates' },
          { k: 'units', v: '1, −1, i, −i', s: 'the elements of norm 1' },
          { k: 'norm', v: 'N(a + bi) = a² + b²', s: 'N(zw) = N(z) N(w)' }
        ]);
        box.say('<span class="dim">Click a point of the grid to factor it, or one of the primes above to see how it factors in Z[i]; the prime factors are ringed in the grid.</span>');
        return;
      }
      const a = sel[0], b = sel[1], N = gnorm(sel), name = gi(a, b);
      if (!N) {
        box.stats([{ k: 'selected', v: '0', c: 'big' }, { k: 'norm', v: '0', c: 'big' }, { k: 'kind', v: 'zero' }]);
        box.say('0 is neither a unit nor a prime, and it has no factorization into primes.');
        return;
      }
      const isUnit = N === 1, isPrime = gIsPrime(sel), fs = gFactorStr(fz), ratPrime = b === 0 && a > 1 && A.isPrime(a);
      box.stats([
        { k: 'selected', v: name, c: 'big' },
        { k: 'norm a² + b²', v: String(N), c: 'big', s: isUnit ? '' : N + ' = ' + A.factorStr(N) },
        { k: 'kind', v: isUnit ? 'a unit' : isPrime ? 'a Gaussian prime' : 'composite in Z[i]', state: isPrime ? 'good' : '' },
        { k: 'factorization', v: isUnit || isPrime ? name : name + ' = ' + fs, s: isUnit || isPrime ? '' : plural(fz.factors.reduce((s, f) => s + f.e, 0), 'prime factor') + ', counted with multiplicity' }
      ]);
      let msg;
      if (isUnit) msg = '<b>' + name + '</b> is a unit, an element of norm 1: its inverse is ' + gi(a, -b) + '. Multiplying by a unit turns the picture by a quarter turn, so primes come in families of four associates.';
      else {
        msg = ratPrime ? FATE_TEXT[fate(a)](a) + '<br>' : '';
        if (isPrime && !ratPrime) msg += '<b>' + name + '</b> is a Gaussian prime. ' + (a && b ? 'Its norm ' + N + ' is a prime number: if \\(' + giTex(a, b) + ' = zw\\) then \\(N(z)N(w) = ' + N + '\\), so one of the factors has norm 1 and is a unit.' : 'It is a unit times ' + Math.abs(a + b) + ', a prime \\(\\equiv 3 \\pmod 4\\), which stays prime in \\(\\Z[i]\\).');
        if (!isPrime) {
          const rows = A.factor(N).map(f => {
            const p = f[0], k = fate(p), mine = fz.factors.filter(x => x.over === p);
            const why = k === 'ramified' ? 'the only prime of norm 2 is 1 + i' : k === 'split' ? 'the primes of norm ' + p + ' are ' + gi.apply(null, twoSquares(p)) + ' and ' + gi(twoSquares(p)[0], -twoSquares(p)[1]) : p + ' ≡ 3 mod 4 is itself prime, of norm ' + p + '²';
            return '<tr><td class="mono">' + p + (f[1] > 1 ? A.sup(f[1]) : '') + '</td><td>' + why + '</td><td class="mono">' + gFactorStr({ unit: [1, 0], factors: mine }) + '</td></tr>';
          }).join('');
          msg += (ratPrime ? '' : '<b>' + name + ' = ' + fs + '</b>. ') + 'Norms multiply, so the prime factors of \\(' + giTex(a, b) + '\\) have norms multiplying to \\(' + N + '\\). Each prime power in the norm says which Gaussian primes to divide out; what is left at the end is a unit.' +
            '<table><tr><th>in the norm</th><th>the Gaussian primes above it (up to units)</th><th>dividing ' + name + '</th></tr>' + rows + '</table>';
        }
      }
      box.say(msg);
    };
  });
})();
