/* Figures for Chapter 1: group tables, dihedral groups, permutations, matrix groups, homomorphisms. */
(function () {
  'use strict';
  const DF = window.DF, A = DF.A, K = DF.K, S = DF.S, P = A.P;

  /* ---------- table: a multiplication table you can question ---------- */
  DF.demo('table', {
    title: 'A group table you can question',
    caption: 'Row \\(a\\), column \\(b\\), entry \\(ab\\). Click any entry or header to follow one element through the table. Each row is the permutation "multiply on the left by \\(a\\)", which is Cayley’s Theorem in miniature (§4.2).'
  }, box => {
    const KEYS = ['Z4', 'Z5', 'Z6', 'V4', 'S3', 'Z8', 'Z2xZ4', 'D8', 'Q8', 'Z3xZ3', 'D10', 'Z12', 'D12', 'A4'];
    let sel = null;
    const gs = K.groupSelect(box, KEYS, 'D8', () => { sel = null; });
    const nc = box.check('outline entries where ab ≠ ba', false);
    const pane = box.pane('');
    K.onPick(pane, x => { sel = sel === x ? null : x; box.redraw(); });
    box.tries([
      { label: 'Every row is a rearrangement', note: 'One element is highlighted everywhere it occurs: exactly once in each row and once in each column, because \\(ax = b\\) and \\(ya = b\\) each have exactly one solution.', go: () => { sel = gs.G.n > 2 ? 2 : 1; } },
      { label: 'Abelian or not', note: 'A group is abelian exactly when its table is symmetric about the diagonal. The outlined entries of \\(D_8\\) are the pairs with \\(ab \\ne ba\\).', go: () => { gs.set('D8'); sel = null; nc.value = true; } },
      { label: 'Same size, different groups', note: '\\(\\Z/8\\Z\\), \\(\\Z/2\\Z \\times \\Z/4\\Z\\), \\(D_8\\) and \\(Q_8\\) all have 8 elements. Count the elements of order 2 in each: 1, 3, 5, 1. Different counts mean the groups cannot be isomorphic. \\(\\Z/8\\Z\\) and \\(Q_8\\) share the count 1, but one is abelian and the other is not.', go: () => { gs.set('Q8'); sel = null; nc.value = false; } }
    ]);
    box.draw = () => {
      const G = gs.G;
      if (sel != null && sel >= G.n) sel = null;
      pane.innerHTML = K.tableHTML(G, {
        clickable: true,
        head: x => (x === sel ? 'sel' : ''),
        cell: (a, b, k) => 't' + (k % 12 + 1) + (sel != null && k !== sel ? ' faint' : '') + (nc.value && G.m(a, b) !== G.m(b, a) ? ' hl' : '')
      });
      const byOrder = {};
      for (let x = 0; x < G.n; x++) byOrder[G.ord[x]] = (byOrder[G.ord[x]] || 0) + 1;
      box.stats([
        { k: 'group', v: G.name, s: G.n + ' elements' },
        { k: 'abelian?', v: G.abelian ? 'yes' : 'no', s: G.abelian ? 'the table is symmetric' : 'the table is not symmetric', state: G.abelian ? 'good' : '' },
        { k: 'elements by order', v: Object.keys(byOrder).map(o => byOrder[o] + ' of order ' + o).join(', ') }
      ]);
      if (sel == null) { box.say('<span class="dim">Click an element to see its order, its inverse, and its row as a permutation of the group.</span>'); return; }
      const seen = new Set(), cyc = [];
      for (let x = 0; x < G.n; x++) { if (seen.has(x)) continue; const c = []; let y = x; while (!seen.has(y)) { seen.add(y); c.push(y); y = G.m(sel, y); } cyc.push(c); }
      const op = G.additive ? ' + ' : '';
      box.say('<b>' + K.nm(G, sel) + '</b> has order <b>' + G.ord[sel] + '</b> and inverse ' + K.nm(G, G.inv[sel]) + '.<br>' +
        'Its row is the permutation \\(x \\mapsto ' + (G.additive ? G.names[sel] + ' + x' : 'ax') + '\\) of the group' + (G.additive ? '' : ' (with \\(a = \\)' + K.nm(G, sel) + ')') + ', with cycles ' +
        cyc.map(c => '<span class="mono">(' + c.map(i => G.names[i]).join('&nbsp;') + ')</span>').join(' ') +
        '.<br>Every cycle has length ' + G.ord[sel] + ', the order of the element: the cycles are the right cosets of the subgroup it generates.');
      DF.typeset(box.out);
    };
  });

  /* ---------- dihedral: symmetries of a regular n-gon ---------- */
  function dihedral(box, n0) {
    let n = K.clampInt(box.opts.n, 3, 8, n0), word = [], cur = P.id(n), anim = null;
    const svg = box.svg('', 380, 300);
    const G = () => DF.group('D' + (2 * n));
    const gen = letter => (letter === 's' ? G().perms[n] : letter === 'r' ? G().perms[1] : G().perms[n - 1]);
    const reset = () => { word = []; cur = P.id(n); anim = null; box._anim = (box._anim || 0) + 1; };
    const setWord = letters => { reset(); letters.forEach(l => { cur = P.mul(gen(l), cur); word.unshift(l); }); };
    const apply = letter => {
      const from = cur; cur = P.mul(gen(letter), cur); word.unshift(letter);
      anim = { from, letter, t: 0 };
      box.animate(0.5, t => { if (anim) { anim.t = t; paint(); } }).then(() => { anim = null; box.redraw(); });
    };
    box.slider('sides n', { min: 3, max: 8, value: n, onInput: v => { n = v; reset(); } });
    box.button('r: rotate', () => apply('r'));
    box.button('s: reflect', () => apply('s'));
    box.button('r⁻¹', () => apply('R'), 'ghost');
    box.button('Reset', reset, 'ghost');
    box.tries([
      { label: 'r, then s', note: 'Doing \\(r\\) first and then \\(s\\) is written \\(sr\\): as with functions, the right-hand letter acts first.', go: () => setWord(['r', 's']) },
      { label: 's, then r', note: 'This is \\(rs\\), and it is a different symmetry from \\(sr\\). The relation \\(rs = sr^{-1}\\) lets you push every \\(s\\) to the left, which is why each element has exactly one name \\(s^a r^i\\).', go: () => setWord(['s', 'r']) },
      { label: 'A reflection twice', note: '\\(sr\\) is a reflection too (about a different axis), so \\((sr)^2 = 1\\). All \\(n\\) elements \\(s r^i\\) have order 2.', go: () => setWord(['r', 's', 'r', 's']) }
    ]);
    const cx = 190, cy = 152, R = 108;
    function paint() {
      svg.clear();
      const base = K.ngon(n, cx, cy, R);
      let pts;
      if (anim) {
        pts = A.range(n).map(i => {
          const q = base[anim.from[i]], dx = q[0] - cx, dy = q[1] - cy;
          if (anim.letter === 's') return [cx + dx * Math.cos(Math.PI * anim.t), cy + dy];
          const th = (anim.letter === 'r' ? 1 : -1) * anim.t * 2 * Math.PI / n;
          return [cx + dx * Math.cos(th) - dy * Math.sin(th), cy + dx * Math.sin(th) + dy * Math.cos(th)];
        });
      } else pts = A.range(n).map(i => base[cur[i]]);
      S('polygon', { points: base.map(p => p.join(',')).join(' '), class: 'fn sl', 'stroke-width': 1, 'stroke-dasharray': '3 4' }, svg);
      S('line', { x1: cx, y1: cy - R - 38, x2: cx, y2: cy + R + 12, class: 'sx', 'stroke-width': 1.2, 'stroke-dasharray': '6 5' }, svg);
      S('text', { x: cx + 12, y: cy - R - 30, 'font-size': 11.5, class: 'fm' }, svg, 'mirror of s');
      S('polygon', { points: pts.map(p => p.join(',')).join(' '), class: 'fx sa', 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg);
      pts.forEach((p, i) => {
        S('circle', { cx: p[0], cy: p[1], r: 13, class: 'f' + (i + 1) }, svg);
        S('text', { x: p[0], y: p[1] + 4.5, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 600, class: 'fs' }, svg, String(i + 1));
      });
      base.forEach((p, i) => { const ux = (p[0] - cx) / R, uy = (p[1] - cy) / R; S('text', { x: p[0] + ux * 25, y: p[1] + uy * 25 + 4.5, 'text-anchor': 'middle', 'font-size': 12.5, class: 'fm mono' }, svg, String(i + 1)); });
    }
    box.draw = () => {
      if (cur.length !== n) reset();
      paint();
      const g = G(), idx = g.perms.findIndex(p => P.eq(p, cur));
      const show = l => (l === 'R' ? 'r⁻¹' : l);
      box.stats([
        { k: 'word typed (read right to left)', v: word.length ? word.map(show).join(' ') : '(empty)' },
        { k: 'normal form sᵃrⁱ', v: g.names[idx], c: 'big', state: 'good' },
        { k: 'as a permutation of the vertices', v: P.str(cur), s: 'vertex i moves to place σ(i)' },
        { k: 'order of this element', v: String(g.ord[idx]), s: 'in D' + A.sub(2 * n) + ', a group of ' + (2 * n) + ' symmetries' }
      ]);
    };
  }
  DF.demo('dihedral', {
    title: 'The symmetries of a regular n-gon',
    caption: 'The colored corners are the vertices of the polygon; the small gray numbers mark fixed places in the plane. \\(r\\) turns the polygon clockwise by \\(2\\pi/n\\), \\(s\\) flips it over the dashed line. Every word in \\(r\\) and \\(s\\) collapses to exactly one of the \\(2n\\) normal forms \\(1, r, \\dots, r^{n-1}, s, sr, \\dots, sr^{n-1}\\), using only \\(r^n = 1\\), \\(s^2 = 1\\) and \\(rs = sr^{-1}\\).'
  }, box => dihedral(box, 4));
  DF.demo('home-symmetry', {
    title: 'A group you can hold: the symmetries of a hexagon',
    caption: 'Press \\(r\\) and \\(s\\) in any order. However long the word, the hexagon ends in one of only twelve positions, and the tile below names it. That finite list of positions, with "do one, then the other" as the operation, is the dihedral group \\(D_{12}\\). Most of group theory is about extracting structure from situations like this one.'
  }, box => dihedral(box, 6));

  /* ---------- perm: composing permutations ---------- */
  DF.demo('perm', {
    title: 'Composing permutations',
    caption: 'Products are read right to left: in \\(\\sigma\\tau\\) the permutation \\(\\tau\\) acts first. Follow one number down through both layers of arrows to compute \\(\\sigma\\tau\\) of it. Type cycles as (1 2 3)(4 5); for \\(n \\le 9\\) you may omit the spaces.'
  }, box => {
    let n = 6, sig = P.id(6), tau = P.id(6);
    const read = () => {
      try { sig = P.parse(ts.value, n); ts.error(''); } catch (e) { sig = P.id(n); ts.error(e.message); }
      try { tau = P.parse(tt.value, n); tt.error(''); } catch (e) { tau = P.id(n); tt.error(e.message); }
    };
    box.slider('n', { min: 3, max: 9, value: 6, onInput: v => { n = v; read(); } });
    const ts = box.text('σ =', '(1 2 3)(4 5)', () => read());
    const tt = box.text('τ =', '(1 3)(2 6)', () => read());
    const svg = box.svg('', 440, 250);
    const arrow = K.arrowDef(svg, box.id + '-ar', 'fm');
    box.tries([
      { label: 'Disjoint cycles commute', note: 'The two cycles move different numbers, so the order in which you apply them cannot matter: \\(\\sigma\\tau = \\tau\\sigma\\).', go: () => { ts.value = '(1 2 3)'; tt.value = '(4 5)'; read(); } },
      { label: 'Overlapping cycles do not', note: '\\((1\\,2)(1\\,3) = (1\\,3\\,2)\\) but \\((1\\,3)(1\\,2) = (1\\,2\\,3)\\). This is the smallest example of a nonabelian group at work.', go: () => { ts.value = '(1 2)'; tt.value = '(1 3)'; read(); } },
      { label: 'Order is an lcm', note: 'A 3-cycle and a disjoint 2-cycle return to the start together only after \\(\\lcm(3, 2) = 6\\) steps.', go: () => { ts.value = '(1 2 3)(4 5)'; tt.value = '1'; read(); } }
    ]);
    read();
    box.draw = () => {
      svg.clear(); K.arrowDef(svg, box.id + '-ar', 'fm');
      const X = i => 70 + (440 - 100) * (n === 1 ? 0.5 : i / (n - 1)), ys = [36, 124, 212];
      const layer = (perm, y0, y1, cls) => perm.forEach((j, i) => S('line', { x1: X(i), y1: y0 + 13, x2: X(j), y2: y1 - 15, class: cls, 'stroke-width': 1.8, 'marker-end': arrow, opacity: i === j ? 0.35 : 1 }, svg));
      layer(tau, ys[0], ys[1], 's2'); layer(sig, ys[1], ys[2], 's1');
      ys.forEach((y, r) => A.range(n).forEach(i => {
        S('circle', { cx: X(i), cy: y, r: 12, class: 'fb sl', 'stroke-width': 1.3 }, svg);
        S('text', { x: X(i), y: y + 4.5, 'text-anchor': 'middle', 'font-size': 13, class: 'mono' }, svg, String(i + 1));
      }));
      S('text', { x: 6, y: (ys[0] + ys[1]) / 2 + 4, 'font-size': 12.5, class: 'f2', 'font-weight': 600 }, svg, 'first τ');
      S('text', { x: 6, y: (ys[1] + ys[2]) / 2 + 4, 'font-size': 12.5, class: 'f1', 'font-weight': 600 }, svg, 'then σ');
      const st = P.mul(sig, tau), ts2 = P.mul(tau, sig);
      const row = (name, p) => '<tr><td>' + name + '</td><td class="mono">' + P.str(p) + '</td><td>' + P.type(p).filter(l => l > 1).join(', ').replace(/^$/, '—') + '</td><td>' + P.order(p) + '</td></tr>';
      box.say('<table><tr><th></th><th>cycle decomposition</th><th>cycle lengths</th><th>order</th></tr>' +
        row('<span class="c1">σ</span>', sig) + row('<span class="c2">τ</span>', tau) + row('στ (τ first)', st) + row('τσ (σ first)', ts2) + '</table>' +
        (P.eq(st, ts2) ? '<span class="ok">σ and τ commute.</span>' : '<span class="no">σ and τ do not commute.</span>') + ' The order of a permutation is the least common multiple of its cycle lengths.');
    };
  });

  /* ---------- perm-sign: crossings and the sign ---------- */
  DF.demo('perm-sign', {
    title: 'Crossings, transpositions and the sign',
    caption: 'Strand \\(i\\) runs from \\(i\\) on top to \\(\\sigma(i)\\) below. Two strands cross exactly when \\(\\sigma\\) reverses the order of that pair, so the number of crossings is the number of inversions. However you write \\(\\sigma\\) as a product of transpositions, the number of factors has the same parity as the number of crossings. That parity is the sign \\(\\eps(\\sigma)\\).'
  }, box => {
    let n = 6, sig = P.parse('(1 4 2)(3 6)', 6);
    const read = () => { try { sig = P.parse(ts.value, n); ts.error(''); } catch (e) { sig = P.id(n); ts.error(e.message); } };
    box.slider('n', { min: 3, max: 8, value: 6, onInput: v => { n = v; read(); } });
    const ts = box.text('σ =', '(1 4 2)(3 6)', () => read());
    box.button('Random σ', () => { const p = A.range(n); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = p[i]; p[i] = p[j]; p[j] = t; } sig = p; ts.value = P.str(p); ts.error(''); });
    const svg = box.svg('', 440, 230);
    box.tries([
      { label: 'One transposition', note: 'Swapping 2 and 5 makes the two long strands cross each other once and each strand in between twice: an odd number in total. Every transposition is odd.', go: () => { ts.value = '(2 5)'; read(); } },
      { label: 'A 3-cycle is even', note: 'An \\(m\\)-cycle is a product of \\(m - 1\\) transpositions, so it is even exactly when \\(m\\) is odd. The words "even" and "odd" are about the sign, not about the length.', go: () => { ts.value = '(1 2 3)'; read(); } },
      { label: 'A 4-cycle is odd', note: 'So \\(A_4\\) contains no 4-cycles, and a subgroup of order 4 in \\(A_4\\) must be made of double transpositions.', go: () => { ts.value = '(1 2 3 4)'; read(); } }
    ]);
    box.draw = () => {
      svg.clear();
      const X = i => 40 + (440 - 80) * i / (n - 1), y0 = 34, y1 = 196;
      let inv = 0;
      const dots = [];
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (sig[i] > sig[j]) {
        inv++;
        const a = X(i), b = X(sig[i]), c = X(j), d = X(sig[j]), t = (c - a) / ((b - a) - (d - c));
        dots.push([a + t * (b - a), y0 + 14 + t * (y1 - y0 - 28)]);
      }
      sig.forEach((j, i) => S('line', { x1: X(i), y1: y0 + 14, x2: X(j), y2: y1 - 14, class: 's' + (i + 1), 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg));
      dots.forEach(d => S('circle', { cx: d[0], cy: d[1], r: 4, class: 'fb si', 'stroke-width': 1.4 }, svg));
      [y0, y1].forEach(y => A.range(n).forEach(i => {
        S('circle', { cx: X(i), cy: y, r: 12, class: 'fb sl', 'stroke-width': 1.3 }, svg);
        S('text', { x: X(i), y: y + 4.5, 'text-anchor': 'middle', 'font-size': 13, class: 'mono' }, svg, String(i + 1));
      }));
      const cycles = P.cycles(sig), trans = [];
      cycles.forEach(c => { for (let k = c.length - 1; k >= 1; k--) trans.push('(' + c[0] + ' ' + c[k] + ')'); });
      const all = P.allCycles(sig).length, sgn = P.sign(sig);
      box.stats([
        { k: 'crossings (inversions)', v: String(inv), c: 'big' },
        { k: 'sign ε(σ)', v: sgn === 1 ? '+1' : '−1', c: 'big', s: sgn === 1 ? 'even: σ lies in A' + A.sub(n) : 'odd: σ is not in A' + A.sub(n), state: sgn === 1 ? 'good' : 'bad' },
        { k: 'n − (number of cycles, counting fixed points)', v: n + ' − ' + all + ' = ' + (n - all), s: 'same parity as the crossings' }
      ]);
      box.say('σ = <span class="mono">' + P.str(sig) + '</span> = <span class="mono">' + (trans.length ? trans.join('') : '1') + '</span>, a product of <b>' + trans.length + '</b> transposition' + (trans.length === 1 ? '' : 's') +
        ' (each cycle \\((a_1\\, a_2 \\dots a_m)\\) is written as \\((a_1\\, a_m)(a_1\\, a_{m-1}) \\cdots (a_1\\, a_2)\\)).');
      DF.typeset(box.out);
    };
  });

  /* ---------- gl2: 2x2 matrices over F_p ---------- */
  DF.demo('gl2', {
    title: 'Invertible matrices over a finite field',
    caption: 'The grid is the plane \\(\\F_p^2\\). A matrix is invertible exactly when its second column does not lie on the line through the origin spanned by its first column. Counting choices: \\(p^2 - 1\\) nonzero first columns, then \\(p^2 - p\\) second columns off that line, so \\(|\\GL_2(\\F_p)| = (p^2 - 1)(p^2 - p)\\).'
  }, box => {
    let p = 5;
    const M = { a: 1, b: 2, c: 3, d: 4 };
    const mk = key => box.slider(key, { min: 0, max: p - 1, value: M[key], onInput: v => { M[key] = v; } });
    box.select('p', [2, 3, 5, 7].map(q => [q, 'p = ' + q]), 5, v => { p = +v; ['a', 'b', 'c', 'd'].forEach(k => { sl[k].setMax(p - 1); M[k] = sl[k].value; }); });
    const sl = { a: mk('a'), b: mk('b'), c: mk('c'), d: mk('d') };
    const setM = (a, b, c, d) => { [a, b, c, d].forEach((v, i) => { const k = 'abcd'[i]; M[k] = v % p; sl[k].value = v % p; }); };
    const info = box.pane('the matrix');
    const svg = box.svg('the plane of column vectors: red = first column, blue = second column, dark cells = multiples of the first', 300, 300);
    box.tries([
      { label: 'Not invertible', note: 'The second column is a multiple of the first, so it lies on the tinted line and the determinant is 0.', go: () => setM(1, 2, 2, 4) },
      { label: 'A shear', note: 'The matrix with rows (1 1), (0 1) has order exactly \\(p\\): its \\(k\\)-th power has rows (1 k), (0 1).', go: () => setM(1, 1, 0, 1) },
      { label: 'A rotation-like matrix', note: 'Rows (0 −1), (1 0) square to \\(-I\\), so this matrix has order 4 when \\(p\\) is odd, and order 2 when \\(p = 2\\), where \\(-1 = 1\\).', go: () => setM(0, p - 1, 1, 0) }
    ]);
    box.draw = () => {
      const a = M.a % p, b = M.b % p, c = M.c % p, d = M.d % p, det = A.mod(a * d - b * c, p);
      let order = null;
      if (det !== 0) { let x = [a, b, c, d]; order = 1; while (!(x[0] === 1 && x[1] === 0 && x[2] === 0 && x[3] === 1)) { x = [(x[0] * a + x[1] * c) % p, (x[0] * b + x[1] * d) % p, (x[2] * a + x[3] * c) % p, (x[2] * b + x[3] * d) % p]; order++; } }
      const mat = (w, x, y, z) => DF.tex('\\begin{pmatrix} ' + w + ' & ' + x + ' \\\\ ' + y + ' & ' + z + ' \\end{pmatrix}');
      let h = '<p style="font-size:19px;margin:6px 0 10px">\\(M = \\)' + mat(a, b, c, d) + '</p>';
      h += '<p>\\(\\det M = ' + a + '\\cdot' + d + ' - ' + b + '\\cdot' + c + ' \\equiv ' + det + ' \\pmod{' + p + '}\\)</p>';
      if (det !== 0) { const di = A.modinv(det, p); h += '<p>\\(M^{-1} = \\)' + mat(A.mod(d * di, p), A.mod(-b * di, p), A.mod(-c * di, p), A.mod(a * di, p)) + '</p>'; }
      else h += '<p class="no">Not invertible: \\(M \\notin \\GL_2(\\F_' + p + ')\\).</p>';
      info.innerHTML = h; DF.typeset(info);
      svg.clear();
      const cell = Math.min(40, 250 / p), off = (300 - cell * p) / 2;
      const zero = a === 0 && c === 0, onLine = (x, y) => !zero && A.mod(x * c - y * a, p) === 0;
      for (let x = 0; x < p; x++) for (let y = 0; y < p; y++) {
        const X = off + x * cell, Y = off + (p - 1 - y) * cell, first = x === a && y === c, second = x === b && y === d;
        S('rect', { x: X + 1.5, y: Y + 1.5, width: cell - 3, height: cell - 3, rx: 4, class: (onLine(x, y) || (zero && x === 0 && y === 0) ? 'fl' : 'fg') }, svg);
        if (first) S('circle', { cx: X + cell / 2 - (second ? cell * 0.16 : 0), cy: Y + cell / 2, r: cell * 0.22, class: 'f1' }, svg);
        if (second) S('circle', { cx: X + cell / 2 + (first ? cell * 0.16 : 0), cy: Y + cell / 2, r: cell * 0.22, class: 'f2' }, svg);
      }
      const size = (p * p - 1) * (p * p - p);
      box.stats([
        { k: 'determinant', v: String(det), state: det ? 'good' : 'bad', s: det ? 'nonzero: invertible' : 'zero: columns are dependent' },
        { k: 'order of M in GL₂(F' + A.sub(p) + ')', v: order == null ? '—' : String(order), s: order == null ? 'M is not in the group' : 'smallest k with Mᵏ = I' },
        { k: '|GL₂(F' + A.sub(p) + ')|', v: String(size), s: '(' + (p * p - 1) + ')(' + (p * p - p) + ')' }
      ]);
    };
  });

  /* ---------- fibers: a homomorphism Z/n -> Z/m and its fibers ---------- */
  DF.demo('fibers', {
    title: 'A homomorphism seen through its fibers',
    caption: 'The map is \\(\\varphi : \\Z/n\\Z \\to \\Z/m\\Z\\), \\(\\varphi(x) = kx\\). Each element of the domain is stacked above its image. The stack over \\(0\\) is the kernel, and every other stack is a translate \\(a + \\ker\\varphi\\) of it, so all nonempty stacks have the same height. Adding two stacks elementwise gives the stack over the sum of their images: the stacks themselves form a group, the quotient \\((\\Z/n\\Z)/\\ker\\varphi\\), which is a copy of the image.'
  }, box => {
    const v = { n: K.clampInt(box.opts.n, 2, 24, 12), m: K.clampInt(box.opts.m, 2, 12, 4), k: K.clampInt(box.opts.k, 0, 11, 1) };
    const sn = box.slider('n (domain Z/nZ)', { min: 2, max: 24, value: v.n, onInput: x => { v.n = x; } });
    const sm = box.slider('m (target Z/mZ)', { min: 2, max: 12, value: v.m, onInput: x => { v.m = x; } });
    const sk = box.slider('k (x ↦ kx)', { min: 0, max: 11, value: v.k, onInput: x => { v.k = x; } });
    const set = (n, m, k) => { v.n = n; v.m = m; v.k = k; sn.value = n; sm.value = m; sk.value = k; };
    const svg = box.svg('', 520, 300);
    box.tries([
      { label: 'Reduce mod 4', note: 'Reduction \\(\\Z/12\\Z \\to \\Z/4\\Z\\) is onto. Its kernel \\(\\{0, 4, 8\\}\\) has 3 elements and there are 4 stacks: \\(12 = 3 \\cdot 4\\).', go: () => set(12, 4, 1) },
      { label: 'Multiply by 2', note: 'On \\(\\Z/12\\Z\\), \\(x \\mapsto 2x\\) is not onto: only even classes are hit, and each is hit twice. Kernel \\(\\{0, 6\\}\\), image of size 6.', go: () => set(12, 12, 2) },
      { label: 'Not a function', note: 'There is no "reduction mod 4" from \\(\\Z/6\\Z\\): the classes of 0 and 6 are equal in \\(\\Z/6\\Z\\) but 0 and 6 differ mod 4. The rule must give the same answer for every name of the same element.', go: () => set(6, 4, 1) },
      { label: 'An isomorphism', note: 'Multiplication by 5 on \\(\\Z/12\\Z\\) has trivial kernel, so every stack has height 1: it is a bijective homomorphism, an automorphism of \\(\\Z/12\\Z\\).', go: () => set(12, 12, 5) }
    ]);
    box.draw = () => {
      svg.clear();
      const n = v.n, m = v.m, k = v.k % m;
      const ok = (k * n) % m === 0;
      if (!ok) {
        svg.setAttribute('viewBox', '0 0 520 230');
        S('text', { x: 260, y: 120, 'text-anchor': 'middle', 'font-size': 16, class: 'f1', 'font-weight': 600 }, svg, 'x ↦ ' + k + 'x is not well defined from Z/' + n + 'Z to Z/' + m + 'Z');
        S('text', { x: 260, y: 150, 'text-anchor': 'middle', 'font-size': 13.5, class: 'fm' }, svg, '0 and ' + n + ' name the same class mod ' + n + ', but ' + k + '·0 = 0 and ' + k + '·' + n + ' = ' + (k * n) + ' ≡ ' + ((k * n) % m) + ' differ mod ' + m + '.');
        S('text', { x: 260, y: 176, 'text-anchor': 'middle', 'font-size': 13.5, class: 'fm' }, svg, 'The rule defines a homomorphism exactly when m divides k·n.');
        box.stats([{ k: 'well defined?', v: 'no', state: 'bad', s: m + ' does not divide ' + k + ' · ' + n + ' = ' + (k * n) }]);
        box.say('');
        return;
      }
      const fib = A.range(m).map(() => []);
      for (let x = 0; x < n; x++) fib[(k * x) % m].push(x);
      const ker = fib[0], image = A.range(m).filter(y => fib[y].length), tall = ker.length;
      const colW = Math.min(46, 460 / m), x0 = 52 + (460 - colW * m) / 2, ch = Math.min(26, 215 / tall), baseY = 44 + tall * ch;
      svg.setAttribute('viewBox', '0 0 520 ' + (baseY + 26));
      S('line', { x1: x0 - 4, y1: baseY - 17, x2: x0 + colW * m + 4, y2: baseY - 17, class: 'sx', 'stroke-width': 1 }, svg);
      A.range(m).forEach(y => {
        const X = x0 + y * colW + colW / 2, hit = fib[y].length > 0;
        S('circle', { cx: X, cy: baseY, r: Math.min(13, colW / 2 - 2), class: hit ? 'f' + (y % 12 + 1) : 'fg' }, svg);
        S('text', { x: X, y: baseY + 4.5, 'text-anchor': 'middle', 'font-size': 12.5, class: hit ? 'fs mono' : 'fm mono', 'font-weight': 600 }, svg, String(y));
        fib[y].forEach((x, i) => {
          const Y = baseY - 26 - (i + 1) * ch;
          const g = S('g', {}, svg);
          const r = S('rect', { x: X - colW / 2 + 3, y: Y + 2, width: colW - 6, height: ch - 4, rx: 4, class: 'fb s' + (y % 12 + 1), 'stroke-width': y === 0 ? 2.4 : 1.4 }, g);
          if (y === 0) r.setAttribute('class', 'fx s1');
          S('text', { x: X, y: Y + ch / 2 + 4.5, 'text-anchor': 'middle', 'font-size': Math.min(12.5, ch * 0.6), class: 'mono' }, g, String(x));
        });
      });
      S('text', { x: x0 - 8, y: baseY + 4, 'text-anchor': 'end', 'font-size': 11.5, class: 'fm' }, svg, 'Z/' + m + 'Z');
      S('text', { x: x0 - 8, y: baseY - 34, 'text-anchor': 'end', 'font-size': 11.5, class: 'fm' }, svg, 'Z/' + n + 'Z');
      box.stats([
        { k: 'kernel', v: '{' + ker.join(', ') + '}', s: ker.length + ' element' + (ker.length > 1 ? 's' : '') + ': the stack over 0' },
        { k: 'image', v: image.length === m ? 'all of Z/' + m + 'Z' : '{' + image.join(', ') + '}', s: image.length + ' element' + (image.length > 1 ? 's' : '') },
        { k: '|kernel| · |image|', v: ker.length + ' · ' + image.length + ' = ' + n, state: 'good', s: 'the size of the domain' },
        { k: 'injective / surjective', v: (ker.length === 1 ? 'yes' : 'no') + ' / ' + (image.length === m ? 'yes' : 'no') }
      ]);
      const y1 = image[Math.min(1, image.length - 1)];
      box.say(image.length > 1 ? 'The stack over ' + y1 + ' is <span class="mono">{' + fib[y1].join(', ') + '}</span> = ' + fib[y1][0] + ' + ker φ. Add any element of one stack to any element of another: the answer always lands in the same stack, the one over the sum of the two images.' : 'Everything maps to 0: the kernel is the whole group and the image is trivial.');
    };
  });
})();
