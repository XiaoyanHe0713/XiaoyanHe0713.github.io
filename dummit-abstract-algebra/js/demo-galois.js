/* The Galois correspondence, computed: automorphisms are permutations of the roots, fixed fields are found numerically. */
(function () {
  'use strict';
  const DF = window.DF, A = DF.A, K = DF.K, S = DF.S, P = A.P;
  const TAU = 2 * Math.PI;
  const C = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1]], sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
    mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    div: (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; },
    dist: (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
  };
  const cis = (r, t) => [r * Math.cos(t), r * Math.sin(t)];
  const sum = (r, idx) => idx.reduce((s, i) => C.add(s, r[i]), [0, 0]);
  /* roots zeta^1 .. zeta^(n-1) of the n-th cyclotomic polynomial for a prime n; sigma raises zeta to the g-th power */
  const zeta = (n, g) => ({ roots: A.range(n - 1).map(k => cis(1, TAU * (k + 1) / n)), sigma: A.range(n - 1).map(k => ((g * (k + 1)) % n) - 1), names: A.range(n - 1).map(k => 'ζ' + (k ? A.sup(k + 1) : '')) });
  const z5 = zeta(5, 2), z7 = zeta(7, 3), r2 = Math.SQRT2, r3 = Math.sqrt(3), c2 = Math.cbrt(2), q2 = Math.pow(2, 0.25);

  /* Each extension K/Q: the roots that generate it, generators sigma (and tau) of the Galois group as permutations
     of those roots (sigma sends root i to root perm[i]), and for each intermediate field one or two generators written
     as functions of the roots. The fixed field of a subgroup is found by testing which of these every element fixes. */
  const EXT = {
    biquad: {
      label: 'Q(√2, √3)', K: 'Q(√2, √3)', what: 'the splitting field of (x² − 2)(x² − 3)',
      roots: [[r2, 0], [-r2, 0], [r3, 0], [-r3, 0]], names: ['√2', '−√2', '√3', '−√3'],
      sigma: [1, 0, 2, 3], tau: [0, 1, 3, 2], does: 'σ: √2 ↦ −√2, √3 ↦ √3.   τ: √2 ↦ √2, √3 ↦ −√3.',
      fields: [['Q(√2)', r => r[0]], ['Q(√3)', r => r[2]], ['Q(√6)', r => C.mul(r[0], r[2])]]
    },
    cubic: {
      label: 'Q(∛2, ω): the splitting field of x³ − 2', K: 'Q(∛2, ω)', what: 'the splitting field of x³ − 2, with ω = e^(2πi/3)',
      roots: [cis(c2, 0), cis(c2, TAU / 3), cis(c2, 2 * TAU / 3)], names: ['∛2', 'ω∛2', 'ω²∛2'],
      sigma: [1, 2, 0], tau: [0, 2, 1], does: 'σ: ∛2 ↦ ω∛2, ω ↦ ω.   τ: complex conjugation (∛2 ↦ ∛2, ω ↦ ω²).',
      fields: [['Q(∛2)', r => r[0]], ['Q(ω∛2)', r => r[1]], ['Q(ω²∛2)', r => r[2]], ['Q(ω)', r => C.div(r[1], r[0])]]
    },
    quartic: {
      label: 'Q(⁴√2, i): the splitting field of x⁴ − 2', K: 'Q(θ, i)', what: 'the splitting field of x⁴ − 2, with θ = ⁴√2',
      roots: [[q2, 0], [0, q2], [-q2, 0], [0, -q2]], names: ['θ', 'iθ', '−θ', '−iθ'],
      sigma: [1, 2, 3, 0], tau: [0, 3, 2, 1], does: 'σ: θ ↦ iθ, i ↦ i.   τ: complex conjugation (θ ↦ θ, i ↦ −i).',
      fields: [['Q(θ)', r => r[0]], ['Q(iθ)', r => r[1]], ['Q(√2)', r => C.mul(r[0], r[0])], ['Q(i)', r => C.div(r[1], r[0])], ['Q(i√2)', r => C.mul(r[0], r[1])],
        ['Q((1+i)θ)', r => C.add(r[0], r[1])], ['Q((1−i)θ)', r => C.sub(r[0], r[1])], ['Q(i, √2)', r => C.mul(r[0], r[0]), r => C.div(r[1], r[0])]]
    },
    zeta5: {
      label: 'Q(ζ₅): the 5th cyclotomic field', K: 'Q(ζ)', what: 'the splitting field of x⁴ + x³ + x² + x + 1, with ζ = e^(2πi/5)',
      roots: z5.roots, names: z5.names, sigma: z5.sigma, tau: null, does: 'σ: ζ ↦ ζ².',
      fields: [['Q(√5)', r => sum(r, [0, 3])]]
    },
    zeta7: {
      label: 'Q(ζ₇): the 7th cyclotomic field', K: 'Q(ζ)', what: 'the splitting field of x⁶ + x⁵ + ⋯ + x + 1, with ζ = e^(2πi/7)',
      roots: z7.roots, names: z7.names, sigma: z7.sigma, tau: null, does: 'σ: ζ ↦ ζ³.',
      fields: [['Q(ζ + ζ⁻¹)', r => sum(r, [0, 5])], ['Q(√−7)', r => sum(r, [0, 1, 3])]]
    }
  };
  function build(key) {
    const E = EXT[key];
    if (E.G) return E;
    const n = E.roots.length, os = P.order(E.sigma), ot = E.tau ? 2 : 1, perms = [], names = [];
    for (let j = 0; j < ot; j++) for (let i = 0; i < os; i++) {
      let p = P.id(n);
      if (j) p = P.mul(E.tau, p);
      for (let k = 0; k < i; k++) p = P.mul(E.sigma, p);
      perms.push(p); names.push((i ? 'σ' + (i > 1 ? A.sup(i) : '') : '') + (j ? 'τ' : '') || '1');
    }
    E.G = A.Group.fromPerms({ key: 'gal-' + key, name: 'G', names }, perms);
    E.subs = A.subgroups(E.G);
    const fixes = (p, f) => C.dist(f(E.roots.map((r, i) => E.roots[p[i]])), f(E.roots)) < 1e-9;
    const byKey = new Map();
    E.fields.forEach(fd => { const stab = A.range(perms.length).filter(g => fd.slice(1).every(f => fixes(perms[g], f))); byKey.set(A.keyOf(stab), fd[0]); });
    E.subs.forEach(H => { H.field = H.order === 1 ? E.K : H.order === E.G.n ? 'Q' : byKey.get(H.key) || 'Fix ' + H.label; });
    return E;
  }

  DF.demo('galois', {
    title: 'The Galois correspondence, side by side',
    caption: 'Left: every field between \\(\\Q\\) and \\(K\\). Right: every subgroup of \\(G = \\Gal(K/\\Q)\\), drawn upside down so that each subgroup sits where its fixed field sits. Click either diagram. A bigger subgroup fixes a smaller field, the degree \\([K : E]\\) is the order of the subgroup, and \\(E\\) is Galois over \\(\\Q\\) exactly when its subgroup is normal (solid outline). The third panel shows one automorphism at a time as what it really is: a permutation of the roots.'
  }, box => {
    let key = EXT[box.opts.ext] ? box.opts.ext : 'cubic', sel = null, gi = 1;
    const esel = box.select('extension K', Object.keys(EXT).map(k => [k, EXT[k].label]), key, v => { key = v; sel = null; gi = 1; fillAut(); });
    const asel = box.select('automorphism', [], null, v => { gi = +v; });
    const fillAut = () => { const E = build(key); asel.setOptions(E.G.names.map((nm, i) => [i, nm]), gi); };
    fillAut();
    box.stage.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
    const fsvg = box.svg('intermediate fields (K on top)', 400, 300);
    const gsvg = box.svg('subgroups of G (the trivial group on top)', 400, 300);
    const rsvg = box.svg('', 330, 330);
    const pick = (k, field, g) => { key = k; esel.value = k; const E = build(k); const H = E.subs.find(x => x.field === field); sel = H ? H.id : null; gi = g == null ? 1 : g; fillAut(); };
    box.tries([
      { label: 'A field that is not Galois', note: '\\(\\Q(\\sqrt[3]{2})\\) is the fixed field of \\(\\{1, \\tau\\}\\), which is not a normal subgroup of \\(S_3\\). Correspondingly \\(\\Q(\\sqrt[3]{2})/\\Q\\) is not Galois: it contains only one of the three roots of \\(x^3 - 2\\), and \\(\\sigma\\) carries it to the other two cubic fields (tinted).', go: () => pick('cubic', 'Q(∛2)', 1) },
      { label: 'A normal subgroup', note: 'The subgroup \\(\\{1, \\sigma, \\sigma^2\\}\\) has index 2, so it is normal. Its fixed field \\(\\Q(\\omega)\\) is Galois over \\(\\Q\\) of degree 2, and \\(\\Gal(\\Q(\\omega)/\\Q) \\cong G/H \\cong Z_2\\).', go: () => pick('cubic', 'Q(ω)', 1) },
      { label: 'Inclusions reverse', note: 'In \\(\\Q(\\sqrt2, \\sqrt3)\\) each of the three subgroups of order 2 fixes a quadratic field. Asking an automorphism to fix more numbers leaves fewer automorphisms: the dictionary turns the lattice upside down.', go: () => pick('biquad', 'Q(√2)', 2) },
      { label: 'The D₈ lattice', note: 'For \\(x^4 - 2\\) the group is dihedral of order 8: 10 subgroups, 10 fields. The center \\(\\{1, \\sigma^2\\}\\) fixes \\(\\Q(i, \\sqrt2)\\), which is Galois over \\(\\Q\\) with group \\(G/\\gen{\\sigma^2} \\cong V_4\\). The fields \\(\\Q(\\theta)\\) and \\(\\Q(i\\theta)\\) are not Galois: their subgroups are conjugate, not normal.', go: () => pick('quartic', 'Q(i, √2)', 2) },
      { label: 'A cyclic group', note: '\\(\\Gal(\\Q(\\zeta_7)/\\Q)\\) is cyclic of order 6, generated by \\(\\zeta \\mapsto \\zeta^3\\). A cyclic group has one subgroup for each divisor of its order, so there is exactly one subfield of each degree 1, 2, 3, 6, and all of them are Galois.', go: () => pick('zeta7', 'Q(ζ + ζ⁻¹)', 3) }
    ]);
    box.draw = () => {
      const E = build(key), G = E.G, subs = E.subs, lay = A.latticeLayout(subs);
      if (sel != null && sel >= subs.length) sel = null;
      if (gi >= G.n) gi = 1;
      const H = sel == null ? null : subs[sel];
      const longest = Math.max.apply(null, subs.map(x => Math.max(x.field.length, x.label.length)));
      const node = Math.max(62, 14 + 7.2 * longest), W = Math.max(330, lay.widest * (node + 12) + 12), Hh = Math.max(240, lay.rows.length * 76);
      const pos = lay.pos.map(p => ({ x: p.x, y: 1 - p.y })); /* trivial subgroup and K on top */
      const conj = new Set();
      if (H) for (let g = 0; g < G.n; g++) conj.add(A.keyOf(A.conjugateSet(G, g, H.elts)));
      const cls = i => { const X = subs[i]; let c = X.normal ? 'normal' : 'dashed'; if (H) { if (i === sel) c += ' on'; else if (conj.has(X.key)) c += ' mark2'; } return c; };
      const click = i => { sel = sel === i ? null : i; box.redraw(); };
      [fsvg, gsvg].forEach(s => { s.setAttribute('viewBox', '0 0 ' + W + ' ' + Hh); s.style.maxWidth = Math.max(380, W * 1.15) + 'px'; });
      K.hasse(fsvg, subs.map(X => ({ label: X.field, sub: X.order === G.n ? null : 'degree ' + (G.n / X.order), up: X.up })), pos, { w: node, h: 34, cls, onClick: click });
      K.hasse(gsvg, subs.map(X => ({ label: X.order === 1 ? '1' : X.order === G.n ? 'G' : X.label, sub: X.order === 1 ? null : 'order ' + X.order, up: X.up })), pos, { w: node, h: 34, cls, onClick: click });
      /* the roots and one automorphism */
      rsvg.clear();
      const arrow = K.arrowDef(rsvg, box.id + '-ar', 'f1');
      const big = Math.max.apply(null, E.roots.map(r => Math.hypot(r[0], r[1]))), sc = 108 / big, cx = 165, cy = 165;
      const XY = r => [cx + r[0] * sc, cy - r[1] * sc];
      S('line', { x1: 12, y1: cy, x2: 318, y2: cy, class: 'sg', 'stroke-width': 1.2 }, rsvg); S('line', { x1: cx, y1: 12, x2: cx, y2: 318, class: 'sg', 'stroke-width': 1.2 }, rsvg);
      if (key !== 'biquad') S('circle', { cx, cy, r: big * sc, class: 'fn sl', 'stroke-width': 1.2, 'stroke-dasharray': '3 4' }, rsvg);
      const p = G.perms[gi];
      p.forEach((j, i) => {
        if (i === j) return;
        const a = XY(E.roots[i]), b = XY(E.roots[j]), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, bend = Math.min(26, L * 0.18);
        const s = [a[0] + ux * 11, a[1] + uy * 11], e = [b[0] - ux * 13, b[1] - uy * 13], m = [(s[0] + e[0]) / 2 - uy * bend, (s[1] + e[1]) / 2 + ux * bend];
        S('path', { d: 'M' + s[0] + ' ' + s[1] + ' Q' + m[0] + ' ' + m[1] + ' ' + e[0] + ' ' + e[1], class: 'fn s1', 'stroke-width': 1.8, 'marker-end': arrow }, rsvg);
      });
      E.roots.forEach((r, i) => {
        const q = XY(r), fixed = p[i] === i, ang = Math.atan2(q[1] - cy, q[0] - cx), lx = q[0] + Math.cos(ang) * 24, ly = q[1] + Math.sin(ang) * 22 + 4.5;
        S('circle', { cx: q[0], cy: q[1], r: 8, class: fixed ? 'f2' : 'fb s1', 'stroke-width': 2 }, rsvg);
        S('text', { x: Math.max(18, Math.min(312, lx)), y: Math.max(14, Math.min(322, ly)), 'text-anchor': 'middle', 'font-size': 13 }, rsvg, E.names[i]);
      });
      rsvg.setLabel('the automorphism <b class="c1">' + G.names[gi] + '</b> as a permutation of the roots (solid dots are fixed)');
      box.stats([
        { k: 'K', v: E.K, s: E.what },
        { k: '|Gal(K/Q)| = [K : Q]', v: String(G.n), s: 'G ≅ ' + A.idGroup(G) },
        { k: 'intermediate fields = subgroups', v: String(subs.length), s: subs.filter(x => x.normal).length + ' of the fields are Galois over Q' }
      ]);
      const moves = p.map((j, i) => (i === j ? null : E.names[i] + ' ↦ ' + E.names[j])).filter(Boolean);
      let h = '<span class="dim">' + E.does + '  Products are read right to left, so στ means "first τ, then σ".</span><br><b class="c1">' + G.names[gi] + '</b>: ' + (moves.length ? moves.join(', ') : 'fixes every root') + '.<br>';
      if (!H) h += '<span class="dim">Click a field or a subgroup to see its partner.</span>';
      else {
        const fixedBy = H.elts.indexOf(gi) >= 0;
        h += '<b>' + (H.order === 1 ? 'The trivial subgroup' : H.order === G.n ? 'G' : H.label) + '</b> = ' + K.setOf(G, H.elts) + ' ≅ ' + (H.order === G.n ? A.idGroup(G) : H.type) + ' has fixed field <b>' + H.field + '</b>: \\([K : E] = |H| = ' + H.order + '\\) and \\([E : \\Q] = |G : H| = ' + (G.n / H.order) + '\\).<br>';
        if (H.order > 1 && H.order < G.n) {
          if (H.normal) h += '<span class="ok">H is normal</span>, so ' + H.field + ' is Galois over Q, with Galois group \\(G/H \\cong\\) ' + A.idGroup(A.quotient(G, H.elts)) + ' (restrict each automorphism of \\(K\\) to \\(E\\)).';
          else h += '<span class="no">H is not normal</span>, so ' + H.field + ' is not Galois over Q. The automorphisms of \\(K\\) carry it onto its conjugates ' + subs.filter(x => conj.has(x.key) && x !== H).map(x => x.field).join(', ') + ', the fixed fields of the conjugate subgroups.';
          h += '<br>The automorphism shown, ' + G.names[gi] + ', ' + (fixedBy ? 'lies in H: it fixes every element of ' + H.field + '.' : 'is not in H: it moves some element of ' + H.field + '.');
        }
      }
      box.say(h);
    };
  });
})();
