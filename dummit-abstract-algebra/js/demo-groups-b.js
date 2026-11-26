/* Figures for Chapters 1 to 3: actions and orbits, conjugacy classes, cyclic groups, generated subgroups, lattices, cosets. */
(function () {
  'use strict';
  const DF = window.DF, A = DF.A, K = DF.K, S = DF.S;
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

  /* ---------- orbits: D8 acting on things attached to a square ---------- */
  DF.demo('orbits', {
    title: 'Orbits and stabilizers: the symmetries of a square at work',
    caption: 'The group \\(D_8\\) of the eight symmetries of a square acts on anything built from the square. Click an object: its <b>orbit</b> is everything the group can turn it into, and its <b>stabilizer</b> is the subgroup that leaves it alone. The eight group elements are sorted by where they send the object. Each pile is a coset of the stabilizer, so the piles have equal size and \\(|\\text{orbit}| \\cdot |\\text{stabilizer}| = 8\\).'
  }, box => {
    const G = DF.group('D8'); /* permutations of the corners 0..3: corner 0 top left, then clockwise; s fixes corners 0 and 2 */
    const SETS = {
      colorings: { label: 'the 16 black-and-white colorings of the corners', n: 16, act: (p, c) => { let r = 0; for (let v = 0; v < 4; v++) if ((c >> v) & 1) r |= 1 << p[v]; return r; }, weight: c => [0, 1, 2, 3].filter(v => (c >> v) & 1).length },
      vertices: { label: 'the 4 corners', n: 4, act: (p, v) => p[v], weight: () => 0 },
      edges: { label: 'the 4 edges', n: 4, act: (p, e) => { const a = p[e], b = p[(e + 1) % 4]; return b === (a + 1) % 4 ? a : b; }, weight: () => 0 },
      diagonals: { label: 'the 2 diagonals', n: 2, act: (p, d) => p[d] % 2, weight: () => 0 }
    };
    let setKey = 'colorings', sel = 1;
    const sset = box.select('D₈ acts on', Object.keys(SETS).map(k => [k, SETS[k].label]), setKey, v => { setKey = v; sel = v === 'colorings' ? 1 : 0; });
    const svg = box.svg('', 520, 200);
    const pick = (key, item) => { setKey = key; sset.value = key; sel = item; };
    box.tries([
      { label: 'A lopsided coloring', note: 'One black corner can be moved to any of the 4 corners, so the orbit has 4 colorings. Only the identity and one reflection keep it in place: \\(4 \\cdot 2 = 8\\).', go: () => pick('colorings', 1) },
      { label: 'A symmetric coloring', note: 'Two opposite black corners: more symmetry means a bigger stabilizer (order 4) and a smaller orbit (size 2). Symmetry and orbit size trade off exactly.', go: () => pick('colorings', 5) },
      { label: 'Fixed by everything', note: 'The all-black coloring is alone in its orbit, and its stabilizer is the whole group.', go: () => pick('colorings', 15) },
      { label: 'An action with a kernel', note: 'On the two diagonals, four of the eight symmetries do nothing at all. The action is a homomorphism \\(D_8 \\to S_2\\) whose kernel has order 4: it is not faithful.', go: () => pick('diagonals', 0) }
    ]);
    const IN = 12;
    const corner = (x, y, v, size) => [[x + IN, y + IN], [x + size - IN, y + IN], [x + size - IN, y + size - IN], [x + IN, y + size - IN]][v];
    function mini(x, y, size, item, on) {
      const g = S('g', { class: 'click' }, svg);
      S('rect', { x: x + 2, y: y + 2, width: size - 4, height: size - 4, rx: 6, class: on ? 'fb sa' : 'fn sn', 'stroke-width': 2 }, g);
      S('rect', { x: x + IN, y: y + IN, width: size - 2 * IN, height: size - 2 * IN, class: 'fn sx', 'stroke-width': 1.3 }, g);
      if (setKey === 'colorings') for (let v = 0; v < 4; v++) { const c = corner(x, y, v, size); S('circle', { cx: c[0], cy: c[1], r: 6.5, class: ((item >> v) & 1 ? 'fi' : 'fb') + ' si', 'stroke-width': 1.3 }, g); }
      else if (setKey === 'vertices') for (let v = 0; v < 4; v++) { const c = corner(x, y, v, size); S('circle', { cx: c[0], cy: c[1], r: v === item ? 7.5 : 3.5, class: v === item ? 'f1' : 'fm' }, g); }
      else if (setKey === 'edges') { const a = corner(x, y, item, size), b = corner(x, y, (item + 1) % 4, size); S('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 's1', 'stroke-width': 6, 'stroke-linecap': 'round' }, g); }
      else { const a = corner(x, y, item, size), b = corner(x, y, item + 2, size); S('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 's1', 'stroke-width': 5, 'stroke-linecap': 'round' }, g); }
      return g;
    }
    box.draw = () => {
      const X = SETS[setKey];
      if (sel >= X.n) sel = 0;
      /* orbits, in a stable display order */
      const seen = new Array(X.n).fill(false), orbits = [];
      const order = A.range(X.n).sort((a, b) => X.weight(a) - X.weight(b) || a - b);
      for (const x of order) { if (seen[x]) continue; const o = []; G.perms.forEach(p => { const y = X.act(p, x); if (!seen[y]) { seen[y] = true; o.push(y); } }); orbits.push(o.sort((a, b) => a - b)); }
      const size = 56, gap = 14, W = 520;
      const num = new Array(X.n); let cx = 8, cy = 8, k = 0;
      svg.clear();
      const cells = [];
      orbits.forEach(o => {
        const w = o.length * size + 10;
        if (cx + w > W - 4 && cx > 8) { cx = 8; cy += size + 50; }
        const mine = o.indexOf(sel) >= 0;
        S('rect', { x: cx, y: cy, width: w, height: size + 38, rx: 8, class: mine ? 'fx sa' : 'fg sn', 'stroke-width': 1.6 }, svg);
        S('text', { x: cx + w / 2, y: cy + size + 31, 'text-anchor': 'middle', 'font-size': 11, class: mine ? 'fa' : 'fm' }, svg, o.length === 1 ? 'size 1' : 'orbit of size ' + o.length);
        o.forEach((item, i) => { num[item] = ++k; cells.push({ item, x: cx + 5 + i * size, y: cy + 2 }); });
        cx += w + gap;
      });
      cells.forEach(c => {
        const g = mini(c.x, c.y, size, c.item, c.item === sel);
        g.addEventListener('click', () => { sel = c.item; box.redraw(); });
        S('text', { x: c.x + size / 2, y: c.y + size + 9, 'text-anchor': 'middle', 'font-size': 10, class: 'fm mono' }, svg, '#' + num[c.item]);
      });
      svg.setAttribute('viewBox', '0 0 520 ' + (cy + size + 46));
      const orbit = orbits.find(o => o.indexOf(sel) >= 0);
      const stab = A.range(8).filter(g => X.act(G.perms[g], sel) === sel);
      const kernel = A.range(8).filter(g => A.range(X.n).every(x => X.act(G.perms[g], x) === x));
      box.stats([
        { k: 'orbit of object #' + num[sel], v: String(orbit.length), c: 'big', s: plural(orbit.length, 'object') },
        { k: 'stabilizer', v: String(stab.length), c: 'big', s: '{' + stab.map(g => G.names[g]).join(', ') + '}' },
        { k: '|orbit| · |stabilizer|', v: orbit.length + ' · ' + stab.length + ' = 8', state: 'good', s: 'the order of D₈' },
        { k: 'kernel of the action', v: kernel.length === 1 ? 'trivial' : '{' + kernel.map(g => G.names[g]).join(', ') + '}', s: kernel.length === 1 ? 'the action is faithful' : 'these elements fix every object' }
      ]);
      let h = '<table><tr><th>sends #' + num[sel] + ' to</th><th>the elements that do it</th><th></th></tr>';
      orbit.forEach(y => { const who = A.range(8).filter(g => X.act(G.perms[g], sel) === y); h += '<tr><td class="mono">#' + num[y] + '</td><td class="mono">' + who.map(g => G.names[g]).join(', ') + '</td><td class="dim">' + (y === sel ? 'the stabilizer itself' : 'the coset ' + G.names[who[0]] + '·Stab') + '</td></tr>'; });
      box.say(h + '</table>' + plural(orbits.length, 'orbit') + ' in all, of sizes ' + orbits.map(o => o.length).join(', ') + '. Each size divides 8.');
    };
  });

  /* ---------- classes: conjugacy classes, centralizers, the class equation ---------- */
  DF.demo('classes', {
    title: 'Conjugacy classes and centralizers',
    caption: 'Each row is a conjugacy class: the elements you can reach from one another by \\(x \\mapsto gxg^{-1}\\). Click an element \\(x\\). The outlined elements are its centralizer \\(C_G(x)\\), the elements that commute with it, and the size of its class is the index \\(|G : C_G(x)|\\). A normal subgroup must be a union of whole classes: use the "include" switches to test which unions are subgroups.'
  }, box => {
    const KEYS = ['S3', 'D8', 'Q8', 'D10', 'D12', 'A4', 'S4', 'A5'];
    let sel = null, chosen = new Set();
    const gs = K.groupSelect(box, KEYS, 'D8', () => { sel = null; chosen = new Set(); });
    const pane = box.pane('');
    pane.addEventListener('click', e => {
      const t = e.target.closest('[data-x]'), c = e.target.closest('[data-class]');
      if (t) { const x = +t.dataset.x; sel = sel === x ? null : x; box.redraw(); }
      else if (c) { const i = +c.dataset.class; if (chosen.has(i)) chosen.delete(i); else chosen.add(i); box.redraw(); }
    });
    const findClass = (G, pred) => A.classes(G).findIndex(pred);
    box.tries([
      { label: 'The center', note: 'An element is alone in its class exactly when it commutes with everything. The classes of size 1 make up the center \\(Z(G)\\); for \\(D_8\\) that is \\(\\{1, r^2\\}\\).', go: () => { gs.set('D8'); sel = 2; chosen = new Set(); } },
      { label: 'A normal subgroup of A₄', note: 'Include the class of the three double transpositions: \\(1 + 3 = 4\\) divides 12 and the union is closed, so it is a normal subgroup, the Klein four-group \\(V_4\\). No union of classes has size 6, so \\(A_4\\) has no normal subgroup of order 6. A subgroup of index 2 would be normal, so \\(A_4\\) has no subgroup of order 6 at all.', go: () => { gs.set('A4'); sel = null; chosen = new Set([findClass(gs.G, c => c.length === 3)]); } },
      { label: 'Why A₅ is simple', note: 'The class sizes are 1, 12, 12, 15, 20. A normal subgroup is a union of classes that contains 1, and its size must divide 60. Try every combination: no sum of 1 and some of 12, 12, 15, 20 divides 60 except 1 and 60.', go: () => { gs.set('A5'); sel = null; chosen = new Set(); } }
    ]);
    box.draw = () => {
      const G = gs.G, cls = A.classes(G), idc = cls.findIndex(c => c[0] === G.e && c.length === 1);
      if (sel != null && sel >= G.n) sel = null;
      const cent = sel == null ? null : new Set(A.centralizer(G, [sel]));
      const selClass = sel == null ? -1 : cls.findIndex(c => c.indexOf(sel) >= 0);
      const small = G.n > 30;
      let h = '';
      cls.forEach((c, i) => {
        const inc = i === idc || chosen.has(i);
        h += '<div class="group-row"><span class="row-label">class of size ' + c.length + '</span>' +
          (i === idc ? '<span class="chip on" style="cursor:default">always in</span>' : '<button type="button" class="chip' + (inc ? ' on' : '') + '" data-class="' + i + '">' + (inc ? 'included' : 'include') + '</button>') +
          '<span class="elts">' + c.map(x => '<button type="button" class="elt t' + (i % 12 + 1) + (x === sel ? ' on' : '') + (cent && cent.has(x) ? ' mark' : '') + '" data-x="' + x + '"' + (small ? ' style="padding:4px 5px;font-size:11.5px"' : '') + '>' + G.names[x] + '</button>').join('') + '</span></div>';
      });
      pane.innerHTML = h;
      const center = cls.filter(c => c.length === 1).length, big = cls.filter(c => c.length > 1).map(c => c.length);
      const union = []; cls.forEach((c, i) => { if (i === idc || chosen.has(i)) c.forEach(x => union.push(x)); });
      const uset = new Set(union), closed = union.every(a => union.every(b => uset.has(G.m(a, b)))), divides = G.n % union.length === 0;
      const sizes = cls.map((c, i) => (i === idc || chosen.has(i) ? c.length : 0)).filter(Boolean);
      let verdict;
      if (closed) verdict = union.length === 1 ? 'the trivial subgroup' : union.length === G.n ? 'the whole group' : 'a normal subgroup ≅ ' + A.idGroup(A.restrict(G, union.slice().sort((a, b) => a - b)));
      else verdict = divides ? 'size divides ' + G.n + ', but the union is not closed under multiplication' : 'not a subgroup: ' + union.length + ' does not divide ' + G.n;
      box.stats([
        { k: 'class equation', v: G.n + ' = ' + center + (big.length ? ' + ' + big.join(' + ') : ''), s: '|G| = |Z(G)| + sizes of the other classes' },
        { k: 'number of classes', v: String(cls.length), s: G.abelian ? 'abelian: every class is a single element' : 'center of order ' + center },
        { k: 'union of included classes', v: sizes.join(' + ') + (sizes.length > 1 ? ' = ' + union.length : ''), s: verdict, state: closed ? 'good' : 'bad' }
      ]);
      if (sel == null) { box.say('<span class="dim">Click an element to see its centralizer and its class.</span>'); return; }
      const C = [...cent].sort((a, b) => a - b);
      box.say('<b>' + K.nm(G, sel) + '</b> commutes with ' + plural(C.length, 'element') + ': \\(C_G(x) = \\)' + (C.length <= 16 ? K.setOf(G, C) : 'a subgroup of order ' + C.length) + ' ≅ ' + A.idGroup(A.restrict(G, C)) + '.<br>' +
        'Its class has \\(|G : C_G(x)| = ' + G.n + ' / ' + C.length + ' = ' + cls[selClass].length + '\\) elements. The more elements commute with \\(x\\), the fewer conjugates it has.');
    };
  });

  /* ---------- cyclic: Z/nZ as a clock ---------- */
  function cyclic(box, autMode) {
    let n = K.clampInt(box.opts.n, 2, 36, 12), a = autMode ? 5 : 8;
    const sn = box.slider('n', { min: 2, max: 36, value: n, onInput: v => { n = v; if (a >= n) a = a % n; sa.setMax(n - 1); sa.value = a; fix(); } });
    const sa = box.slider(autMode ? 'multiplier a' : 'element a', { min: 0, max: n - 1, value: a, onInput: v => { a = v; } });
    const fix = () => { if (autMode && A.gcd(a, n) !== 1) { a = 1; sa.value = 1; } };
    const set = (N, x) => { n = N; sn.value = N; sa.setMax(N - 1); a = x; sa.value = x; };
    const svg = box.svg('', 360, 330);
    const lat = autMode ? null : box.svg('subgroups of Z/nZ: one for each divisor of n (click one)', 320, 300);
    if (autMode) box.tries([
      { label: 'Multiply by 5 on Z/12Z', note: 'The map \\(x \\mapsto 5x\\) is a bijection because \\(\\gcd(5, 12) = 1\\). It fixes 0, 3, 6, 9 and swaps the other elements in pairs, so it has order 2: indeed \\(5^2 = 25 \\equiv 1\\).', go: () => set(12, 5) },
      { label: 'Not an automorphism', note: 'Multiplication by 4 on \\(\\Z/12\\Z\\) is a homomorphism but it is not injective: 0, 3, 6, 9 all go to 0. Only the \\(\\varphi(12) = 4\\) units give automorphisms.', go: () => set(12, 4) },
      { label: 'A cyclic automorphism group', note: 'For \\(n = 7\\), multiplication by 3 has order 6 in \\((\\Z/7\\Z)^\\times\\): one fixed point and a single 6-cycle. \\(\\Aut(\\Z/7\\Z)\\) is cyclic of order 6.', go: () => set(7, 3) },
      { label: 'A non-cyclic one', note: '\\((\\Z/8\\Z)^\\times = \\{1, 3, 5, 7\\}\\) and every element squares to 1: \\(\\Aut(\\Z/8\\Z) \\cong V_4\\), not cyclic.', go: () => set(8, 3) }
    ]);
    else box.tries([
      { label: 'The gcd decides', note: '\\(\\gcd(12, 8) = 4\\), so 8 generates the same subgroup as 4: \\(\\{0, 4, 8\\}\\), of order \\(12/4 = 3\\).', go: () => set(12, 8) },
      { label: 'A generator', note: '\\(\\gcd(12, 5) = 1\\): the jumps of size 5 visit every hour before returning, so 5 generates all of \\(\\Z/12\\Z\\). There are \\(\\varphi(12) = 4\\) generators: 1, 5, 7, 11.', go: () => set(12, 5) },
      { label: 'Prime order', note: 'When \\(n\\) is prime every nonzero element is a generator, and the only subgroups are \\(0\\) and the whole group.', go: () => set(7, 3) },
      { label: 'Many divisors', note: '\\(\\Z/36\\Z\\) has exactly one subgroup for each of the 9 divisors of 36, and the subgroup lattice is the divisibility lattice turned into containment.', go: () => set(36, 15) }
    ]);
    const cx = 180, cy = 166, R = 128;
    box.draw = () => {
      svg.clear();
      const pts = K.ngon(n, cx, cy, R), d = A.gcd(a, n) || n, ord = n / d;
      S('circle', { cx, cy, r: R, class: 'fn sl', 'stroke-width': 1.2 }, svg);
      const arrow = K.arrowDef(svg, box.id + '-ar', 'f2');
      const fs = n > 24 ? 10 : 12.5, rr = n > 24 ? 9 : 12;
      if (autMode) {
        const unit = A.gcd(a, n) === 1;
        for (let x = 0; x < n; x++) { const y = (a * x) % n; if (y === x) continue; const p = pts[x], q = pts[y], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); S('line', { x1: p[0] + dx / L * rr, y1: p[1] + dy / L * rr, x2: q[0] - dx / L * (rr + 2), y2: q[1] - dy / L * (rr + 2), class: unit ? 's2' : 's1', 'stroke-width': 1.5, 'marker-end': arrow, opacity: 0.85 }, svg); }
        const img = new Set(A.range(n).map(x => (a * x) % n));
        pts.forEach((p, x) => { S('circle', { cx: p[0], cy: p[1], r: rr, class: ((a * x) % n === x ? 'fx sa' : img.has(x) ? 'fb sx' : 'fg sn'), 'stroke-width': 1.4 }, svg); S('text', { x: p[0], y: p[1] + fs * 0.36, 'text-anchor': 'middle', 'font-size': fs, class: 'mono' }, svg, String(x)); });
        const seen = new Set(), cyc = [];
        if (unit) for (let x = 0; x < n; x++) { if (seen.has(x)) continue; const c = []; let y = x; while (!seen.has(y)) { seen.add(y); c.push(y); y = (a * y) % n; } cyc.push(c); }
        const units = A.range(n).filter(x => A.gcd(x, n) === 1);
        let o = 1; if (unit) { let y = a % n; while (y !== 1 % n) { y = (y * a) % n; o++; } }
        const cyclicUnits = units.some(u => { let y = u, k = 1; while (y !== 1 % n) { y = (y * u) % n; k++; } return k === units.length; });
        box.stats([
          { k: 'x ↦ ' + a + 'x on Z/' + n + 'Z', v: unit ? 'automorphism' : 'not injective', state: unit ? 'good' : 'bad', s: 'gcd(' + a + ', ' + n + ') = ' + A.gcd(a, n) },
          { k: 'order of this automorphism', v: unit ? String(o) : '—', s: unit ? 'the order of ' + a + ' in (Z/' + n + 'Z)×' : 'kernel has ' + A.gcd(a, n) + ' elements' },
          { k: 'Aut(Z/' + n + 'Z) ≅ (Z/' + n + 'Z)×', v: 'order ' + units.length, s: (cyclicUnits ? 'cyclic' : 'not cyclic') + ': {' + units.join(', ') + '}' }
        ]);
        box.say(unit ? 'As a permutation of Z/' + n + 'Z: <span class="mono">' + cyc.filter(c => c.length > 1).map(c => '(' + c.join(' ') + ')').join('') + '</span>' + (cyc.some(c => c.length === 1) ? ', fixing ' + cyc.filter(c => c.length === 1).map(c => c[0]).join(', ') : '') + '. An automorphism of a cyclic group is determined by where it sends the generator 1, and 1 must go to another generator.' : 'A homomorphism \\(\\Z/n\\Z \\to \\Z/n\\Z\\) is always "multiply by \\(a\\)" for \\(a = \\varphi(1)\\). It is an automorphism exactly when \\(a\\) is a generator, that is, when \\(\\gcd(a, n) = 1\\).');
        return;
      }
      const inH = x => x % d === 0;
      if (ord > 1) { const path = []; for (let k = 0; k <= ord; k++) path.push(pts[(k * a) % n].join(',')); S('polyline', { points: path.join(' '), class: 'fn s2', 'stroke-width': 1.8, 'stroke-linejoin': 'round', opacity: 0.9 }, svg); }
      pts.forEach((p, x) => {
        S('circle', { cx: p[0], cy: p[1], r: rr, class: x === a % n && ord > 1 ? 'f1' : inH(x) ? 'f2' : 'fb sx', 'stroke-width': 1.3 }, svg);
        S('text', { x: p[0], y: p[1] + fs * 0.36, 'text-anchor': 'middle', 'font-size': fs, class: 'mono ' + (inH(x) ? 'fs' : '') }, svg, String(x));
      });
      const Gn = DF.group('Z' + n), subs = A.subgroups(Gn), lay = A.latticeLayout(subs);
      const mine = subs.find(H => H.order === ord);
      const sz = { w: Math.max(300, lay.widest * 78), h: Math.max(200, lay.rows.length * 66) };
      lat.setAttribute('viewBox', '0 0 ' + sz.w + ' ' + sz.h);
      K.hasse(lat, subs.map(H => ({ label: H.order === 1 ? '⟨0⟩' : '⟨' + (n / H.order) + '⟩', sub: 'order ' + H.order, up: H.up })), lay.pos, {
        h: 32, cls: i => (subs[i] === mine ? 'on' : ''), onClick: i => { a = subs[i].order === 1 ? 0 : n / subs[i].order; sa.value = a; box.redraw(); }
      });
      const gens = A.range(n).filter(x => A.gcd(x, n) === 1);
      box.stats([
        { k: 'gcd(n, a)', v: 'gcd(' + n + ', ' + a + ') = ' + d },
        { k: 'order of a', v: n + ' / ' + d + ' = ' + ord, c: 'big', state: ord === n ? 'good' : '', s: ord === n ? 'a generates the whole group' : 'a generates a proper subgroup' },
        { k: 'subgroup generated', v: '⟨' + a + '⟩ = ⟨' + (d % n) + '⟩', s: ord <= 12 ? '{' + A.range(ord).map(k => k * d).join(', ') + '}' : 'the multiples of ' + d },
        { k: 'generators of Z/' + n + 'Z', v: 'φ(' + n + ') = ' + gens.length, s: gens.length <= 12 ? gens.join(', ') : 'the residues prime to ' + n }
      ]);
      box.say('The blue path follows \\(0, a, 2a, 3a, \\dots\\) until it closes. It closes after \\(n / \\gcd(n, a)\\) steps, and the set of points it visits is exactly the multiples of \\(\\gcd(n, a)\\).');
    };
  }
  DF.demo('cyclic', {
    title: 'A cyclic group is a clock',
    caption: 'The elements of \\(\\Z/n\\Z\\) sit on a circle. Stepping by \\(a\\) repeatedly traces the subgroup \\(\\gen{a}\\). Its size depends only on \\(\\gcd(n, a)\\), so there is exactly one subgroup for each divisor of \\(n\\), and the subgroups are ordered the way the divisors are.'
  }, box => cyclic(box, false));
  DF.demo('aut-cyclic', {
    title: 'The automorphisms of a cyclic group',
    caption: 'Every homomorphism from \\(\\Z/n\\Z\\) to itself is multiplication by some \\(a\\). The arrows show \\(x \\mapsto ax\\). It is an automorphism exactly when \\(a\\) is a unit mod \\(n\\), and composing two of them multiplies the multipliers, so \\(\\Aut(\\Z/n\\Z) \\cong (\\Z/n\\Z)^\\times\\), an abelian group of order \\(\\varphi(n)\\).'
  }, box => cyclic(box, true));

  /* ---------- generate: the subgroup generated by a subset ---------- */
  DF.demo('generate', {
    title: 'The subgroup generated by a few elements',
    caption: 'Click up to three elements to use as generators. The subgroup \\(\\gen{A}\\) is built from the inside: start with the identity and keep multiplying by generators until nothing new appears. Each row shows the elements that first appear as words of that length, with one word that produces them. In a finite group inverses come for free, because \\(a^{-1}\\) is a power of \\(a\\).'
  }, box => {
    const KEYS = ['Z12', 'Z2xZ4', 'S3', 'D8', 'Q8', 'D12', 'A4', 'S4'];
    let gens = [];
    const defaults = { D8: [1, 4], S3: [1, 4], Q8: [2, 4], Z12: [8], A4: [1, 4], S4: [1, 18], D12: [2, 6], Z2xZ4: [1, 4] };
    const gs = K.groupSelect(box, KEYS, 'D8', G => { gens = (defaults[G.key] || [1]).filter(x => x < G.n); });
    gens = (defaults[gs.key] || [1]).slice();
    box.button('Clear', () => { gens = []; }, 'ghost');
    const pick = box.pane('the group: click elements to choose generators');
    const out = box.pane('what they generate');
    K.onPick(pick, x => { const i = gens.indexOf(x); if (i >= 0) gens.splice(i, 1); else { if (gens.length >= 3) gens.shift(); gens.push(x); } box.redraw(); });
    const byName = (G, names) => names.map(nm => G.names.indexOf(nm)).filter(i => i >= 0);
    box.tries([
      { label: 'r and s give everything', note: 'Every symmetry of the square is a word in \\(r\\) and \\(s\\): \\(D_8 = \\gen{r, s}\\). The longest words needed have length 3.', go: () => { gs.set('D8'); gens = byName(gs.G, ['r', 's']); } },
      { label: 'Two reflections', note: 'The reflections \\(s\\) and \\(sr^2\\) commute, and together they generate only four elements: a copy of the Klein four-group inside \\(D_8\\).', go: () => { gs.set('D8'); gens = byName(gs.G, ['s', 'sr²']); } },
      { label: 'A transposition and a 4-cycle', note: '\\((1\\,2)\\) and \\((1\\,2\\,3\\,4)\\) generate all 24 elements of \\(S_4\\). Two elements are enough for every symmetric group.', go: () => { gs.set('S4'); gens = byName(gs.G, ['(1 2)', '(1 2 3 4)']); } },
      { label: 'One generator', note: 'A single element generates a cyclic subgroup, whose size is the order of the element.', go: () => { gs.set('Z12'); gens = [8]; } }
    ]);
    box.draw = () => {
      const G = gs.G; gens = gens.filter(x => x < G.n);
      const res = A.layers(G, gens, false), H = new Set([].concat.apply([], res.layers));
      const small = G.n > 16 ? ' style="padding:4px 5px;font-size:11.5px"' : '';
      pick.innerHTML = '<div class="elts">' + A.range(G.n).map(x => '<button type="button" class="elt' + (gens.indexOf(x) >= 0 ? ' on' : H.has(x) ? ' t2' : '') + '" data-x="' + x + '"' + small + '>' + G.names[x] + '</button>').join('') + '</div>';
      const op = G.additive ? ' + ' : ' · ';
      const word = x => { const w = res.word.get(x); return w.length ? w.map(i => G.names[gens[i]]).join(op) : (G.additive ? '0' : '1'); };
      let h = '';
      res.layers.forEach((layer, len) => {
        h += '<div class="group-row"><span class="row-label">' + (len === 0 ? 'the identity' : 'words of length ' + len) + '</span><span class="elts">' +
          layer.map(x => '<span class="elt t' + (len % 12 + 1) + '" title="' + K.esc(word(x)) + '">' + G.names[x] + (len > 1 && G.n <= 12 ? ' <span class="dim">= ' + word(x) + '</span>' : '') + '</span>').join('') + '</span></div>';
      });
      out.innerHTML = gens.length ? h : '<p class="dim">No generators chosen: the empty set generates the trivial subgroup.</p>';
      const Hs = [...H].sort((x, y) => x - y);
      box.stats([
        { k: 'generators', v: gens.length ? gens.map(x => G.names[x]).join(', ') : '(none)' },
        { k: 'order of the subgroup', v: String(H.size), c: 'big', s: H.size === G.n ? 'all of ' + G.name : 'index ' + (G.n / H.size) + ' in ' + G.name, state: H.size === G.n ? 'good' : '' },
        { k: 'isomorphism type', v: H.size === G.n ? G.name : A.idGroup(A.restrict(G, Hs)), s: 'longest word needed: ' + (res.layers.length - 1) }
      ]);
      box.say('The order of \\(\\gen{A}\\) divides ' + G.n + ' whatever you pick (Lagrange). Equivalently, \\(\\gen{A}\\) is the smallest subgroup containing \\(A\\): the intersection of all subgroups that contain it.');
    };
  });

  /* ---------- lattice: the subgroup lattice ---------- */
  DF.demo('lattice', {
    title: 'The lattice of subgroups',
    caption: 'Every subgroup of the group, computed from its multiplication table. A line goes up from \\(H\\) to \\(K\\) when \\(H \\le K\\) with nothing in between. Solid outlines are normal subgroups, dashed ones are not. Click a subgroup for its elements, normalizer, centralizer and conjugates. With "show what lies above it" switched on, the subgroups containing the selected one are highlighted: when it is a normal subgroup \\(N\\), that upper part <em>is</em> the lattice of \\(G/N\\).'
  }, box => {
    const KEYS = ['Z8', 'Z12', 'V4', 'Z2xZ4', 'Z3xZ3', 'S3', 'D8', 'Q8', 'D10', 'D12', 'A4', 'D16'];
    let sel = null;
    const gs = K.groupSelect(box, KEYS, 'D8', () => { sel = null; });
    const above = box.check('show what lies above it', false);
    const svg = box.svg('', 480, 300);
    const byLabel = l => { const H = A.subgroups(gs.G).find(h => h.label === l); return H ? H.id : null; };
    box.tries([
      { label: 'Conjugate subgroups', note: 'In \\(D_8\\) the subgroup \\(\\gen{s}\\) is not normal: conjugating by \\(r\\) moves it to \\(\\gen{sr^2}\\) (tinted). Its normalizer is the four-group \\(\\gen{r^2, s}\\), of index 2, which is why there are exactly 2 conjugates.', go: () => { gs.set('D8'); above.value = false; sel = byLabel('⟨s⟩'); } },
      { label: 'The lattice of a quotient', note: 'Select the center \\(N = \\gen{r^2}\\) of \\(D_8\\) and look only at what lies above it: one group on top, three in the middle, \\(N\\) at the bottom. That is the lattice of the Klein four-group, and \\(D_8/N \\cong V_4\\).', go: () => { gs.set('D8'); above.value = true; sel = byLabel('⟨r²⟩'); } },
      { label: 'Every subgroup normal', note: '\\(Q_8\\) is not abelian, yet all of its subgroups are normal. It has a unique element of order 2, and every nontrivial subgroup contains it.', go: () => { gs.set('Q8'); above.value = false; sel = byLabel('⟨−1⟩'); } },
      { label: 'No subgroup of order 6', note: '\\(A_4\\) has order 12 but no subgroup of order 6: the converse of Lagrange’s Theorem fails. Its only proper nontrivial normal subgroup is \\(V_4\\).', go: () => { gs.set('A4'); above.value = false; sel = null; } }
    ]);
    box.draw = () => {
      const G = gs.G, subs = A.subgroups(G), sz = K.latticeSize(G);
      svg.setAttribute('viewBox', '0 0 ' + sz.w + ' ' + sz.h); svg.style.maxWidth = Math.max(440, sz.w * 1.15) + 'px';
      if (sel != null && sel >= subs.length) sel = null;
      const H = sel == null ? null : subs[sel];
      const conj = new Set();
      if (H) for (let g = 0; g < G.n; g++) conj.add(A.keyOf(A.conjugateSet(G, g, H.elts)));
      const isAbove = Kk => H && Kk.order % H.order === 0 && H.elts.every(x => Kk.set.has(x));
      K.subgroupLattice(svg, G, {
        w: sz.node, h: 34, sub: Hh => (Hh.order === 1 ? null : Hh.order === G.n ? 'order ' + Hh.order : Hh.type),
        cls: i => { const Kk = subs[i]; let c = Kk.normal ? 'normal' : 'dashed'; if (H) { if (i === sel) c += ' on'; else if (above.value) c += isAbove(Kk) ? ' mark' : ' dim'; else if (conj.has(Kk.key)) c += ' mark2'; } return c; },
        edgeCls: (i, j) => (H && above.value ? (isAbove(subs[i]) && isAbove(subs[j]) ? 'on' : 'dim') : ''),
        onClick: i => { sel = sel === i ? null : i; box.redraw(); }
      });
      box.stats([
        { k: 'group', v: G.name, s: 'order ' + G.n },
        { k: 'subgroups', v: String(subs.length), s: subs.filter(x => x.normal).length + ' of them normal' },
        { k: 'orders that occur', v: [...new Set(subs.map(x => x.order))].join(', '), s: 'each divides ' + G.n }
      ]);
      if (!H) { box.say('<span class="dim">Click a subgroup.</span>'); return; }
      const lab = elts => { const k = A.keyOf(elts), f = subs.find(x => x.key === k); return f ? f.label : '?'; };
      const N = A.normalizer(G, H.elts), C = A.centralizer(G, H.elts);
      const conjLabels = subs.filter(x => conj.has(x.key)).map(x => x.label);
      let h = '<b>' + H.label + '</b> = ' + K.setOf(G, H.elts) + ' ≅ ' + H.type + ', of order ' + H.order + ' and index ' + (G.n / H.order) + '.<br>';
      h += 'Normalizer \\(N_G(H) = \\)' + lab(N) + ' (order ' + N.length + '); centralizer \\(C_G(H) = \\)' + lab(C) + ' (order ' + C.length + ').<br>';
      if (H.normal) {
        const Q = A.quotient(G, H.elts), up = subs.filter(isAbove).length;
        h += '<span class="ok">Normal.</span> ' + (H.order > 1 && H.order < G.n ? 'The quotient \\(G/H\\) has order ' + Q.n + ' and is isomorphic to ' + A.idGroup(Q) + '. Exactly ' + plural(up, 'subgroup') + ' contain \\(H\\), matching the ' + plural(up, 'subgroup') + ' of \\(G/H\\).' : '');
      } else h += '<span class="no">Not normal:</span> it has ' + conjLabels.length + ' conjugates, ' + conjLabels.join(', ') + ' (the index of the normalizer, ' + G.n + ' / ' + N.length + ').';
      box.say(h);
    };
  });

  /* ---------- cosets: the group table sorted by cosets ---------- */
  function blockify(table, size) {
    [...table.rows].forEach((tr, i) => [...tr.cells].forEach((c, j) => { if (j > 1 && (j - 1) % size === 0) c.classList.add('bl'); if (i > 1 && (i - 1) % size === 0) c.classList.add('bt'); }));
  }
  DF.demo('cosets', {
    title: 'Cosets, and when they can be multiplied',
    caption: 'The cosets of \\(H\\) cut the group into pieces of equal size, one color each. The table lists the elements coset by coset and colors each product by the coset it lands in. If every block is a single color, then "coset times coset" has one answer and the blocks form a multiplication table of their own: the quotient group \\(G/H\\). That happens exactly when \\(H\\) is normal, which is the same as saying that the left cosets and the right cosets are the same pieces.'
  }, box => {
    const KEYS = ['Z6', 'S3', 'D8', 'Q8', 'Z2xZ4', 'D10', 'Z12', 'D12', 'A4'];
    let hid = null, side = 'left';
    const fill = (G, want) => {
      const subs = A.subgroups(G).filter(H => H.order > 1 && H.order < G.n);
      let H = want != null ? subs.find(x => x.label === want) : null;
      if (!H) H = subs.find(x => x.normal) || subs[0];
      hid = H.id;
      hs.setOptions(subs.map(x => [x.id, x.label + '   ' + x.type + (x.normal ? ', normal' : ', not normal')]), hid);
    };
    const gs = K.groupSelect(box, KEYS, 'D8', G => fill(G));
    const hs = box.select('subgroup H', [], null, v => { hid = +v; });
    const ss = box.select('sort by', [['left', 'left cosets gH'], ['right', 'right cosets Hg']], 'left', v => { side = v; });
    fill(gs.G);
    const tpane = box.pane('the group table, sorted by cosets of H');
    const cpane = box.pane('the two ways to cut G into cosets');
    const go = (key, label) => { gs.set(key); fill(gs.G, label); side = 'left'; ss.value = 'left'; };
    box.tries([
      { label: 'A normal subgroup', note: 'With \\(H = \\gen{r^2}\\) in \\(D_8\\) every \\(2 \\times 2\\) block is one color. The four blocks multiply like the Klein four-group: \\(D_8/\\gen{r^2} \\cong V_4\\).', go: () => go('D8', '⟨r²⟩') },
      { label: 'A subgroup that is not normal', note: 'With \\(H = \\gen{s}\\) some blocks contain two colors: multiplying a coset by a coset gives different cosets depending on the representatives. The list on the right shows the reason: the right cosets are not the left cosets.', go: () => go('D8', '⟨s⟩') },
      { label: 'Index 2 is always normal', note: 'A subgroup of index 2 has only two cosets, itself and everything else, on either side. So left and right cosets must agree. Here \\(S_3/\\gen{(1\\,2\\,3)} \\cong Z_2\\): the blocks say "even · odd = odd".', go: () => go('S3', '⟨(1 2 3)⟩') },
      { label: 'Lagrange at a glance', note: 'The cosets all have \\(|H|\\) elements and they tile the group, so \\(|G| = |H| \\cdot |G : H|\\). In \\(A_4\\) the four-group has 3 cosets of 4 elements each.', go: () => go('A4', '⟨(1 2)(3 4), (1 3)(2 4)⟩') }
    ]);
    box.draw = () => {
      const G = gs.G, subs = A.subgroups(G);
      const H = subs[hid] && subs[hid].order > 1 && subs[hid].order < G.n ? subs[hid] : subs.find(x => x.order > 1 && x.order < G.n);
      const left = A.cosets(G, H.elts, 'left'), right = A.cosets(G, H.elts, 'right');
      const cs = side === 'left' ? left : right, which = new Int16Array(G.n), wl = new Int16Array(G.n);
      cs.forEach((c, i) => c.forEach(x => { which[x] = i; })); left.forEach((c, i) => c.forEach(x => { wl[x] = i; }));
      const order = [].concat.apply([], cs);
      tpane.innerHTML = K.tableHTML(G, { order, cell: (a, b, k) => 't' + (which[k] % 12 + 1) });
      blockify(tpane.querySelector('table'), H.order);
      const chips = (c, w) => '<span class="elts">' + c.map(x => '<span class="elt t' + (w[x] % 12 + 1) + '">' + G.names[x] + '</span>').join('') + '</span>';
      const nameL = c => (G.additive ? G.names[c[0]] + ' + H' : (c[0] === G.e ? '' : G.names[c[0]]) + 'H'), nameR = c => (G.additive ? 'H + ' + G.names[c[0]] : 'H' + (c[0] === G.e ? '' : G.names[c[0]]));
      cpane.innerHTML = '<p class="pane-label" style="margin:0 0 2px"><b>Left cosets</b> \\(gH\\)</p>' + left.map(c => '<div class="group-row"><span class="row-label mono">' + nameL(c) + '</span>' + chips(c, wl) + '</div>').join('') +
        '<p class="pane-label" style="margin:12px 0 2px"><b>Right cosets</b> \\(Hg\\), colored by the left coset of each element</p>' + right.map(c => '<div class="group-row"><span class="row-label mono">' + nameR(c) + '</span>' + chips(c, wl) + '</div>').join('');
      DF.typeset(cpane);
      box.stats([
        { k: 'H', v: H.label, s: '≅ ' + H.type + ', order ' + H.order },
        { k: 'index |G : H|', v: G.n + ' / ' + H.order + ' = ' + cs.length, s: plural(cs.length, 'coset') + ' of ' + H.order + ' elements' },
        { k: 'left cosets = right cosets?', v: H.normal ? 'yes' : 'no', state: H.normal ? 'good' : 'bad', s: H.normal ? 'H is normal in G' : 'H is not normal in G' }
      ]);
      if (H.normal) {
        const Q = A.quotient(G, H.elts);
        const names = Q.cosets.map(nameL);
        let t = '<table class="gt"><thead><tr><th>' + (G.additive ? '+' : '·') + '</th>' + names.map(nm => '<th>' + nm + '</th>').join('') + '</tr></thead><tbody>';
        names.forEach((nm, i) => { t += '<tr><th>' + nm + '</th>' + names.map((x, j) => { const k = Q.m(i, j); return '<td class="t' + (k % 12 + 1) + '">' + names[k] + '</td>'; }).join('') + '</tr>'; });
        box.say('Every block is one color, so the product of two cosets is a coset. The blocks multiply like this, a group of order ' + Q.n + ' isomorphic to <b>' + A.idGroup(Q) + '</b>:<div style="margin-top:8px">' + t + '</tbody></table></div>');
        return;
      }
      /* a witness: two representatives of one coset whose products with x land in different cosets */
      let wit = null;
      for (const c of cs) { for (const x of order) { const img = new Set(c.map(g => which[side === 'left' ? G.m(g, x) : G.m(x, g)])); if (img.size > 1) { const g1 = c[0], g2 = c.find(g => which[side === 'left' ? G.m(g, x) : G.m(x, g)] !== which[side === 'left' ? G.m(g1, x) : G.m(x, g1)]); wit = { g1, g2, x }; break; } } if (wit) break; }
      const pr = (g, x) => (side === 'left' ? G.m(g, x) : G.m(x, g));
      const nameOf = side === 'left' ? nameL : nameR;
      box.say('<span class="no">Coset multiplication is not well defined.</span> ' + K.nm(G, wit.g1) + ' and ' + K.nm(G, wit.g2) + ' lie in the same coset, but ' +
        (side === 'left' ? K.nm(G, wit.g1) + ' · ' + K.nm(G, wit.x) : K.nm(G, wit.x) + ' · ' + K.nm(G, wit.g1)) + ' = ' + K.nm(G, pr(wit.g1, wit.x)) + ' lies in <span class="mono">' + nameOf(cs[which[pr(wit.g1, wit.x)]]) + '</span> while ' +
        (side === 'left' ? K.nm(G, wit.g2) + ' · ' + K.nm(G, wit.x) : K.nm(G, wit.x) + ' · ' + K.nm(G, wit.g2)) + ' = ' + K.nm(G, pr(wit.g2, wit.x)) + ' lies in <span class="mono">' + nameOf(cs[which[pr(wit.g2, wit.x)]]) + '</span>. The answer depends on the representative, so there is no quotient group.');
    };
  });
})();
