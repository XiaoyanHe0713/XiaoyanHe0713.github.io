/* Chapter 2, part A: Goursat, primitives and Cauchy's theorem in a disc, evaluation of integrals.
   Also defines two reusable demos: a free-form phase portrait and the "contour pieces" engine. */
(function () {
  'use strict';
  const CA = window.CA, C = CA.C, TAU = CA.TAU, fmt = CA.fmt, fz = CA.fz;
  const WHITE = 'rgba(255,255,255,.85)';
  CA.WHITE = WHITE;

  /* generic phase portrait configured from data attributes */
  CA.demo('phase', box => {
    const d = box.host.dataset;
    const P = box.plane({ span: +d.span || 2, center: [+(d.cx || 0), +(d.cy || 0)], ratio: +d.ratio || 0.7, label: d.label || 'phase portrait' });
    const f = box.formula('f(z) =', d.f || 'z');
    if (d.presets) {
      const ops = d.presets.split('||').map(s => s.split('::'));
      box.select('examples', [['', '— choose —']].concat(ops.map(o => [o[1], o[0]])), '', v => { if (v) f.set(v); });
    }
    const mask = d.mask === 'disc' ? (x, y) => x * x + y * y < 1 : d.mask === 'upper' ? (x, y) => y > 0 : null;
    box.draw = () => {
      P.begin({ grid: false }).domain(f.f, { res: 2, mask });
      P.grid({ axesOnly: true, axisColor: WHITE });
      if (d.mask === 'disc') P.circle([0, 0], 1, { c: '#fff', w: 1.6 });
      else if (CA.wheel) CA.wheel(P);
      P.end();
    };
  });

  /* contour-pieces engine: draws a contour made of named pieces and tabulates the integral over each */
  CA.pieces = function (box, spec) {
    box.stage.dataset.layout = 'wide';
    const P = box.plane(Object.assign({ ratio: 0.6 }, spec.view));
    const Q = box.plane({ span: 1, ratio: 1.05, label: 'the same integrals as arrows, added head to tail', cls: 'sum' });
    const par = {};
    (spec.params || []).forEach(p => { par[p.key] = box.slider(p.label, p); });
    if (spec.tries) box.tries(spec.tries(par));
    box.animated = true;
    let cache = { key: null };
    box.draw = () => {
      const v = {};
      Object.keys(par).forEach(k => { v[k] = par[k].value; });
      const key = JSON.stringify(v);
      if (cache.key !== key) {
        const f = spec.f(v), pcs = spec.pieces(v), vals = [], paths = [];
        let total = [0, 0];
        pcs.forEach(pc => {
          const pts = [];
          for (let k = 0; k <= 90; k++) pts.push(pc.z(k / 90));
          paths.push(pts);
          const I = CA.curveInt(f, pc.z, 0, 1, pc.m || 160);
          vals.push(I); total = C.add(total, I);
        });
        cache = { key, f, pcs, vals, paths, total, target: spec.target ? spec.target(v) : null, marks: spec.marks ? spec.marks(v) : [] };
      }
      const f = cache.f, pcs = cache.pcs, vals = cache.vals, paths = cache.paths, total = cache.total, target = cache.target;
      if (spec.viewOf) { const vw = spec.viewOf(v); P.view(vw.center, vw.span); }
      P.begin({ grid: !spec.bg });
      if (spec.bg) { P.domain(f, { mode: spec.bg, key: 'pieces' + key }); P.grid({ axesOnly: true, axisColor: WHITE }); }
      pcs.forEach((pc, i) => {
        if (spec.bg) P.poly(paths[i], { c: '#fff', w: 5.5 });
        P.poly(paths[i], { c: pc.c, w: 2.8 }).arrows(paths[i], { c: spec.bg ? '#fff' : pc.c, size: 10 }, [0.55]);
        P.flow(paths[i], { c: spec.bg ? '#fff' : pc.c }, box.t);
      });
      cache.marks.forEach(m => P.cross(m.z, { c: m.c || (spec.bg ? '#fff' : 'p1'), label: m.label, w: 2.4 }));
      P.end();
      /* the same numbers as a chain of arrows */
      const chain = [[0, 0]];
      vals.forEach(I => chain.push(C.add(chain[chain.length - 1], I)));
      let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
      chain.concat(target ? [target] : []).forEach(p => { if (isFinite(p[0]) && isFinite(p[1])) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } });
      const span = Math.max(0.5, 0.68 * Math.max(x1 - x0, (y1 - y0) / 1.05));
      Q.view([(x0 + x1) / 2, (y0 + y1) / 2], span).begin();
      pcs.forEach((pc, i) => Q.arrow(chain[i], chain[i + 1], { c: pc.c, w: 2.6, size: 10 }));
      Q.dot([0, 0], { c: 'muted', r: 3.5, label: 'start', dy: 16 });
      if (target) Q.circle(target, span * 0.075, { c: 'p3', w: 1.6, dash: [4, 3] });
      Q.dot(total, { c: 'ink', r: 4.5, label: 'total' });
      if (target) Q.note('dashed ring: the value the theorem predicts', 'bl');
      Q.end();
      let html = '<table><tr><th>piece of the contour</th><th>integral over it</th><th>what happens in the limit</th></tr>';
      pcs.forEach((pc, i) => { html += '<tr><td><span class="swatch" style="background:var(--' + pc.c + ')"></span>' + pc.name + '</td><td class="num">' + fz(vals[i], 4) + '</td><td>' + (pc.note || '') + '</td></tr>'; });
      html += '<tr><td><b>whole closed contour</b></td><td class="num"><b>' + fz(total, 4) + '</b></td><td>' + (spec.totalNote ? spec.totalNote(v) : '') + '</td></tr></table>';
      if (spec.summary) html += '<p style="margin:8px 0 0">' + spec.summary(v, vals, total) + '</p>';
      box.say(html);
    };
  };

  CA.chapter({
    id: 'c2', num: 2, title: 'Cauchy’s Theorem and Its Applications', page: 32,
    blurb: 'From one triangle to the integral formula, and everything that follows from it.',
    intro: String.raw`<p class="lede">The chapter has a single engine: if \(f\) is holomorphic inside and on a closed curve, then \(\int_\gamma f(z)\dz = 0\). Goursat proves it for a triangle, the construction of a primitive extends it to discs and to simple "toy" contours, and the Cauchy integral formula turns it into a representation of \(f\) by its boundary values.</p>
<p>From the formula the consequences fall out in a few lines each: holomorphic functions are infinitely differentiable and equal to their Taylor series, bounded entire functions are constant, zeros are isolated, and uniform limits of holomorphic functions are holomorphic. The last three sections apply the same tools to reflection across a boundary and to approximation by polynomials.</p>`
  });

  /* ------------------------------------------------------------------ 2.1 */
  CA.section('c2', {
    id: 'c2-goursat', num: '2.1', title: 'Goursat’s theorem', ref: '§1 Goursat’s theorem', page: 34,
    blurb: 'The integral around a triangle vanishes. Subdivide, localise, linearise.',
    html: String.raw`
<p class="lede">If \(f\) had a primitive, its integral around every closed curve would vanish. Goursat's theorem starts from the other end: assuming only that \(f'\) exists at each point, with no continuity, it proves that the integral around every triangle vanishes. The primitive is then built from this.</p>

<div class="thm" data-label="Theorem 1.1 (Goursat) and Corollary 1.2">
<p>Let \(\Om\) be open and \(T \subset \Om\) a triangle whose interior is also contained in \(\Om\). If \(f\) is holomorphic in \(\Om\), then
\[ \int_T f(z)\dz = 0 . \]
The same holds for a rectangle, by cutting it into two triangles.</p>
</div>

<div class="idea" data-label="Why it is true: three moves">
<p><b>1. Subdivide and keep the worst piece.</b> Join the midpoints of the sides to get four triangles. The integrals over the interior edges cancel, so \(\int_{T} = \sum_{j=1}^{4}\int_{T_j}\), and one of them satisfies \(\big|\int_T f\big| \le 4\big|\int_{T_j} f\big|\). Repeating gives nested triangles \(T^{(n)}\) with
\[ \Big|\int_{T} f\Big| \le 4^n\Big|\int_{T^{(n)}} f\Big|, \qquad d^{(n)} = 2^{-n}d, \quad p^{(n)} = 2^{-n}p \]
for the diameters and perimeters.</p>
<p><b>2. Localise.</b> The nested triangles shrink to one point \(z_0\) (<a href="#c1-topology">nested compact sets</a>).</p>
<p><b>3. Linearise.</b> At \(z_0\), \(f(z) = f(z_0) + f'(z_0)(z - z_0) + \psi(z)(z - z_0)\) with \(\psi(z) \to 0\). The first two terms have primitives, so they integrate to \(0\) around any triangle. What remains is at most \(\eps_n\, d^{(n)} p^{(n)} = \eps_n 4^{-n} dp\), where \(\eps_n = \sup_{T^{(n)}}|\psi| \to 0\). The factor \(4^{-n}\) exactly cancels the \(4^n\) from step 1: \(\big|\int_T f\big| \le \eps_n\,dp \to 0\).</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="goursat" data-title="Run the subdivision yourself">Press <b>Subdivide</b> to cut the current triangle and keep the quarter with the largest integral. Watch the column \(4^n|\int_{T^{(n)}}|\), which is the bound on the original integral. For a holomorphic \(f\) every entry is zero up to rounding. For \(\conj z\) the column is constant, equal to twice the area of \(T\): the linear part of \(\conj z\) at any point is \(\conj z\) itself, which has no primitive, so step 3 fails. For \(1/z\) with the origin inside, the chosen triangles chase the origin, the one point where \(f\) is not differentiable, and the bound \(4^n \cdot 2\pi\) is true but useless.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>What Goursat adds to Green's theorem.</b> If \(f'\) is continuous, the result is one line of vector calculus. <span class="src">Exercise 5</span></summary><div class="sol">
<p>Write \(f\dz = (u + iv)(dx + i\,dy)\). Green's theorem turns \(\int_T (u\,dx - v\,dy) + i\int_T (v\,dx + u\,dy)\) into
\[ \iint (-v_x - u_y)\,dx\,dy + i\iint (u_x - v_y)\,dx\,dy, \]
and both integrands vanish by the Cauchy–Riemann equations. Green's theorem needs continuous partial derivatives. Goursat's argument needs only that \(f'\) exists, and that weaker hypothesis is what later lets Morera's theorem and the removable singularity theorem work.</p>
</div></details>

<details class="ex"><summary><b>The same subdivision handles one bad point.</b> If \(f\) is holomorphic in \(\Om\) except possibly at a point \(w\) inside \(T\), and \(f\) is bounded near \(w\), then \(\int_T f = 0\). <span class="src">Exercise 6</span></summary><div class="sol">
<p>Cut \(T\) into smaller triangles so that \(w\) lies in one small triangle \(T_\eps\) of perimeter at most \(\eps\) (first make \(w\) a vertex by joining it to the corners, then cut off a small corner triangle at \(w\) in each piece). Every triangle not touching \(w\) integrates to \(0\) by Goursat. For the ones at \(w\), the crude length estimate gives \(|\int_{T_\eps} f| \le M \cdot \operatorname{perimeter} \le M\eps\). Let \(\eps \to 0\).</p>
<p>This "isolate the bad point in a tiny piece, then estimate it crudely" is how the Cauchy integral formula treats \(\frac{f(\zeta) - f(z)}{\zeta - z}\), and how Riemann's removable singularity theorem is proved in <a href="#c3-singularities">Section 3.3</a>.</p>
</div></details>

<details class="ex"><summary><b>Cancellation along shared edges.</b> Why does a rectangle, or any polygon, inherit the result?</summary><div class="sol">
<p>Cut the polygon into triangles. Each interior edge belongs to two triangles and is traversed in opposite directions, so its two contributions cancel. The sum of the triangle integrals is the integral around the outer boundary. Each triangle gives \(0\), hence so does the polygon.</p>
<p>Every "deform the contour" argument in the subject is this cancellation in disguise, including the keyhole of <a href="#c2-cauchy-formula">Section 2.4</a>, where the two sides of the corridor play the role of the shared edge.</p>
</div></details>

<details class="ex"><summary><b>Running the linearisation backwards.</b> If \(f\) is continuously real-differentiable and \(\int_C f\dz = 0\) for all small circles, then \(f\) is holomorphic. <span class="src">Problem 3</span></summary><div class="sol">
<p>Near \(z_0\), \(f(z) = f(z_0) + a(z - z_0) + b\,\conj{(z - z_0)} + o(|z - z_0|)\) with \(a = \partial f/\partial z\), \(b = \partial f/\partial\conj z\). Integrating around \(|z - z_0| = r\): the constant and the \(a\)-term give \(0\), the \(b\)-term gives \(2\pi i\,b\,r^2\), and the error is \(o(r^2)\). So \(0 = 2\pi i\, b\, r^2 + o(r^2)\), which forces \(b = 0\). The integral around a small loop measures \(\partial f/\partial\conj z\) times the area. That is the constant column you saw for \(\conj z\) in the demo.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>To prove an integral identity for a holomorphic function, cut the region until the function is nearly linear on each piece, and use the fact that constants and linear functions have primitives.</p>
</div>`
  });

  CA.demo('goursat', box => {
    box.tries([
      { label: 'Subdivide six times', note: 'For 1/z with 0 inside, the kept triangle always contains the origin, and the bound 4ⁿ·2π explodes.', go: async a => { a.pick(fsel, 'inv'); depth = 0; box.redraw(); for (let k = 0; k < 6; k++) { if (!(await a.wait(520))) return; depth++; box.redraw(); } } },
      { label: 'The same for z̄', note: 'The bound column stays constant at twice the area: no cancellation at any scale.', go: async a => { a.pick(fsel, 'conj'); depth = 0; box.redraw(); for (let k = 0; k < 6; k++) { if (!(await a.wait(420))) return; depth++; box.redraw(); } } },
      { label: 'Move 0 outside', note: 'With the origin outside the triangle, 1/z is holomorphic on it and every entry is zero.', go: async a => { a.pick(fsel, 'inv'); depth = 3; await a.move(hs[2], [0.2, -0.25], 1.8); } }
    ]);
    const P = box.plane({ span: 2.2, label: 'drag the corners of T' });
    const hs = [P.handle({ z: [-1.6, -1.1], c: 'p2' }), P.handle({ z: [1.7, -0.8], c: 'p2' }), P.handle({ z: [0.2, 1.7], c: 'p2' })];
    const F = {
      inv: ['1/z (holomorphic except at 0)', C.inv], z2: ['z² (holomorphic)', z => C.mul(z, z)], exp: ['eᶻ (holomorphic)', C.exp],
      conj: ['z̄ (not holomorphic)', C.conj], abs2: ['|z|² (not holomorphic)', z => [C.abs2(z), 0]]
    };
    const fsel = box.select('f(z)', Object.keys(F).map(k => [k, F[k][0]]), 'inv');
    let depth = 0;
    box.button('Subdivide', () => { depth = Math.min(depth + 1, 9); });
    const rst = box.button('Reset', () => { depth = 0; });
    rst.classList.add('ghost');
    const mid = (a, b) => C.lerp(a, b, 0.5);
    box.draw = () => {
      const f = F[fsel.value][1];
      let T = hs.map(h => h.z);
      const area = t => ((t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[2][0] - t[0][0]) * (t[1][1] - t[0][1])) / 2;
      const A = area(T);
      if (A < 0) T = [T[0], T[2], T[1]];
      const tri = t => CA.polyInt(f, t, true, 14);
      P.begin();
      if (fsel.value === 'inv') P.cross([0, 0], { c: 'p1', r: 4 });
      const rows = [];
      let cur = T;
      for (let n = 0; n <= depth; n++) {
        const m = C.abs(tri(cur));
        const s = [C.dist(cur[0], cur[1]), C.dist(cur[1], cur[2]), C.dist(cur[2], cur[0])];
        rows.push([n, m, m * Math.pow(4, n), Math.max(s[0], s[1], s[2]) * (s[0] + s[1] + s[2])]);
        const last = n === depth;
        P.poly(cur, { close: true, c: last ? 'p1' : 'p2', w: last ? 2.2 : 1.3, fill: last ? 'p1' : 'p2', fa: last ? 0.3 : 0.04 });
        if (!last) {
          const a = cur[0], b = cur[1], c = cur[2], ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
          P.poly([ab, bc, ca], { close: true, c: 'muted', w: 1, dash: [3, 3] });
          let best = null, bm = -1;
          [[a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]].forEach(sub => { const v = C.abs(tri(sub)); if (v > bm) { bm = v; best = sub; } });
          cur = best;
        }
      }
      P.end();
      const z = v => v < 1e-12 ? '0 <span class="tagline">(rounding)</span>' : CA.fsci(v);
      let html = '<table><tr><th>n</th><th>|∫ over T⁽ⁿ⁾|</th><th>4ⁿ · |∫ over T⁽ⁿ⁾|</th><th>d⁽ⁿ⁾ · p⁽ⁿ⁾</th></tr>';
      rows.slice(-6).forEach(r => { html += '<tr><td class="num">' + r[0] + '</td><td class="num">' + z(r[1]) + '</td><td class="num"><b>' + z(r[2]) + '</b></td><td class="num">' + CA.fsci(r[3]) + '</td></tr>'; });
      html += '</table>area of T = ' + fmt(Math.abs(A)) + (depth === 0 ? ' &nbsp; Press <b>Subdivide</b>.' : ' &nbsp; The red triangle is T⁽' + depth + '⁾.');
      box.say(html);
    };
  });

  /* ------------------------------------------------------------------ 2.2 */
  CA.section('c2', {
    id: 'c2-primitives', num: '2.2', title: 'Primitives and Cauchy’s theorem in a disc', ref: '§2 Local existence of primitives and Cauchy’s theorem in a disc', page: 37,
    blurb: 'A holomorphic function on a disc has a primitive, so closed curves integrate to zero. Toy contours.',
    html: String.raw`
<p class="lede">Goursat's theorem is about triangles. To reach arbitrary closed curves in a disc, the book builds a primitive by integrating along a fixed type of path, and Goursat is what shows the construction does not depend on choices.</p>

<div class="thm" data-label="Theorems 2.1, 2.2 and Corollary 2.3">
<p><b>Local primitive.</b> A holomorphic function in an open disc has a primitive in that disc.</p>
<p><b>Cauchy's theorem for a disc.</b> If \(f\) is holomorphic in a disc, then \(\int_\gamma f(z)\dz = 0\) for every closed curve \(\gamma\) in that disc.</p>
<p><b>Circles and toy contours.</b> If \(f\) is holomorphic in an open set containing a circle \(C\) and its interior, then \(\int_C f(z)\dz = 0\). The same proof works for any contour whose interior is simple enough that the path construction below can be carried out: semicircles, sectors, rectangles, indented semicircles, keyholes.</p>
</div>

<div class="idea" data-label="Why it is true">
<p>Centre the disc at \(0\). For \(z\) in the disc let \(\gamma_z\) go horizontally from \(0\) to \(\re z\), then vertically to \(z\), and define \(F(z) = \int_{\gamma_z} f(w)\,dw\).</p>
<p>Compare \(\gamma_{z+h}\) with \(\gamma_z\). Their difference closes up into a rectangle and a triangle plus the straight segment \(\eta\) from \(z\) to \(z + h\). By Goursat the rectangle and triangle contribute nothing, so
\[ F(z + h) - F(z) = \int_\eta f(w)\,dw = f(z)\,h + \int_\eta \big(f(w) - f(z)\big)\,dw , \]
and the last integral is at most \(\sup_{w \in \eta}|f(w) - f(z)| \cdot |h|\), which is \(o(|h|)\) by continuity. Hence \(F' = f\).</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="primitive" data-title="Why F(z + h) − F(z) is an integral over a short segment">The blue path defines \(F(z)\), the gold path \(F(z + h)\). The shaded rectangle and triangle are where Goursat's theorem is applied; once their boundaries are removed, only the red segment is left. Switch to \(\conj z\): the two sides of the first line no longer agree, because the shaded pieces contribute \(2i\) times their area.</div>

<div class="demo" data-demo="deform" data-title="Cauchy's theorem by hand">A closed polygon over the phase portrait of \(f\). Drag its corners. The integral is \(0\) and stays \(0\) as long as no singularity is enclosed. Pull a corner across a pole and the value jumps by \(2\pi i\) times a number attached to that pole, its residue, times the number of times the polygon winds around it. For \(\conj z\) nothing is stable: the integral is \(2i\) times the signed area.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>The outer circle equals the inner circles.</b> Compute \(\displaystyle\int_{|z| = 3}\frac{dz}{z(z - 1)}\).</summary><div class="sol">
<p>The integrand is holomorphic between the big circle and two small circles around \(0\) and \(1\). Join them by corridors as in a keyhole: the integral over the big circle equals the sum over the small ones. Near \(0\), \(\frac1{z(z-1)} = -\frac1z\,(1 + z + \cdots)\), giving \(-2\pi i\). Near \(1\), \(\frac1{z(z-1)} = \frac1{z - 1}\big(1 - (z-1) + \cdots\big)\), giving \(+2\pi i\). Total: \(0\).</p>
<p>A quicker check: for \(|z| = R\) large the integrand is \(O(R^{-2})\) and the length is \(2\pi R\), and the value does not depend on \(R\), so it must be \(0\).</p>
</div></details>

<details class="ex"><summary><b>Where the construction needs the disc.</b> Why does the proof fail in an annulus?</summary><div class="sol">
<p>The path \(\gamma_z\) must stay inside the domain, and so must the rectangle and triangle used to compare \(\gamma_z\) with \(\gamma_{z+h}\). In \(\{1 < |z| < 2\}\) a horizontal-then-vertical path from a base point cannot reach every point without leaving the annulus, and paths on opposite sides of the hole differ by a loop around it that Goursat cannot fill in. Indeed \(1/z\) has no primitive there.</p>
<p>The construction does work on any convex set, and with radial paths on any star-shaped set (Exercise 21 of Chapter 3). The general statement, for simply connected regions, is <a href="#c3-homotopy">Section 3.5</a>.</p>
</div></details>

<details class="ex"><summary><b>Primitive, path independence and vanishing closed integrals are the same thing.</b></summary><div class="sol">
<p>For a continuous \(f\) on a region \(\Om\) the following are equivalent: \(f\) has a primitive; \(\int_\gamma f\) depends only on the endpoints of \(\gamma\); \(\int_\gamma f = 0\) for all closed \(\gamma\). The first implies the others by <a href="#c1-integration">Theorem 3.2 of Chapter 1</a>. Conversely, path independence lets you define \(F(z) = \int_{z_0}^{z} f\), and the estimate in the proof above shows \(F' = f\).</p>
<p>Use: to build a logarithm on a disc \(D\) not containing \(0\), set \(F(z) = \int_{z_0}^{z} \frac{dw}{w}\). Cauchy's theorem in \(D\) makes it well defined, and \(F' = 1/z\).</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>To prove a function has a primitive on a region, define it by integrating from a base point and show the value does not depend on the path. Cauchy's theorem is precisely the statement that it does not.</p>
</div>`
  });

  CA.demo('primitive', box => {
    box.tries([
      { label: 'Let h shrink', note: 'The quotient (F(z + h) − F(z))/h closes in on f(z): that is F ′ = f.', go: a => a.move(hw, [hz.z[0] + 0.03, hz.z[1] + 0.02], 2.6) },
      { label: 'Try z̄', note: 'Now the two sides differ by 2i times the shaded area. Goursat was essential.', go: async a => { a.pick(fsel, 'conj'); await a.move(hw, [0.7, 0.62]); } }
    ]);
    const P = box.plane({ span: 1.2, label: 'drag z and z + h inside the disc' });
    const inDisc = z => { const a = C.abs(z); return a > 0.96 ? C.sc(z, 0.96 / a) : z; };
    const hz = P.handle({ z: [0.42, 0.38], c: 'p2', label: 'z', constrain: inDisc });
    const hw = P.handle({ z: [0.68, 0.6], c: 'p4', label: 'z + h', constrain: inDisc });
    const F = { exp: ['eᶻ', C.exp], z2: ['z²', z => C.mul(z, z)], inv2: ['1/(z − 2)', z => C.inv(C.sub(z, [2, 0]))], conj: ['z̄ (not holomorphic)', C.conj] };
    const fsel = box.select('f(z)', Object.keys(F).map(k => [k, F[k][0]]), 'exp');
    box.draw = () => {
      const f = F[fsel.value][1], z = hz.z, w = hw.z;
      const path = q => [[0, 0], [q[0], 0], q];
      const Fz = CA.polyInt(f, path(z), false, 16), Fw = CA.polyInt(f, path(w), false, 16), eta = CA.segInt(f, z, w, 16);
      const corner = [w[0], z[1]];
      P.begin();
      P.circle([0, 0], 1, { c: 'plot-axis', w: 1.5, fill: 'p6', fa: 0.06 });
      P.poly([[z[0], 0], [w[0], 0], corner, z], { close: true, fill: 'p5', fa: 0.2, c: 'p5', w: 1, dash: [3, 3] });
      P.poly([z, corner, w], { close: true, fill: 'p3', fa: 0.25, c: 'p3', w: 1, dash: [3, 3] });
      P.poly(path(z), { c: 'p2', w: 2.4 }).poly(path(w), { c: 'p4', w: 2.4 });
      P.arrow(z, w, { c: 'p1', w: 2.6 });
      P.dot([0, 0], { c: 'ink', r: 3.5, label: '0', dy: 15 });
      P.end();
      const h = C.sub(w, z), diff = C.sub(Fw, Fz), gap = C.dist(diff, eta);
      const bad = C.abs(corner) > 1;
      box.say('<span class="c4">F(z + h)</span> − <span class="c2">F(z)</span> = ' + fz(diff, 4) + ' &nbsp; <span class="c1">∫<sub>η</sub> f</span> = ' + fz(eta, 4) + ' &nbsp; difference: <b>' + CA.fsci(gap) + '</b>' +
        '<br>(F(z + h) − F(z)) / h = ' + fz(C.div(diff, h), 4) + ' &nbsp; f(z) = ' + fz(f(z), 4) + ' &nbsp; |h| = ' + fmt(C.abs(h)) +
        '<br>' + (fsel.value === 'conj' ? '<span class="no">The two sides differ</span> by 2i × (signed area of the shaded pieces): Goursat fails for z̄.' :
          bad ? '<span class="c4">A corner of the rectangle has left the disc.</span> The argument is for small h, where the shaded pieces stay inside.' :
            '<span class="ok">Equal.</span> Move z + h towards z: the quotient tends to f(z), so F′ = f.'));
    };
  });

  CA.demo('deform', box => {
    box.animated = true;
    box.tries([
      { label: 'Drag a side across the pole', note: 'The value was π with the pole at i inside, and it dropped to 0 the moment the polygon let go of it.', go: async a => { a.pick(fsel, 'two'); await a.move(hs[2], [0.2, 1.7]); await a.move(hs[2], [0.2, 0.45], 2.6); } },
      { label: 'Enclose both poles', note: 'The residues −i/2 and i/2 cancel: the integral is 0 although two poles are inside.', go: async a => { a.pick(fsel, 'two'); await a.move(hs[2], [0.2, 1.7]); await a.move(hs[4], [-1.3, -1.7], 1.4); await a.move(hs[0], [1.6, -1.7], 1.4); } },
      { label: 'An entire function', note: 'For eᶻ there is nothing to enclose. Every closed polygon gives 0.', go: a => { a.pick(fsel, 'exp'); } }
    ]);
    const P = box.plane({ span: 2.7, ratio: 0.72, label: 'drag the corners of the closed polygon' });
    const half = [0, 0.5];
    const S = {
      two: { name: '1/(z² + 1)', f: z => C.inv(C.add(C.mul(z, z), [1, 0])), poles: [{ z: [0, 1], res: C.neg(half) }, { z: [0, -1], res: half }] },
      inv: { name: '1/z', f: C.inv, poles: [{ z: [0, 0], res: [1, 0] }] },
      dbl: { name: 'eᶻ/z²', f: z => C.div(C.exp(z), C.mul(z, z)), poles: [{ z: [0, 0], res: [1, 0] }] },
      exp: { name: 'eᶻ (entire)', f: C.exp, poles: [] },
      conj: { name: 'z̄ (not holomorphic)', f: C.conj, poles: [], conj: true }
    };
    const start = [[1.6, -0.4], [1.3, 0.6], [0.2, 1.7], [-1.4, 0.7], [-1.2, -0.6]];
    const hs = start.map(z => P.handle({ z, c: 'p4' }));
    const fsel = box.select('f(z)', Object.keys(S).map(k => [k, S[k].name]), 'two');
    box.draw = () => {
      const s = S[fsel.value], pts = hs.map(h => h.z);
      P.begin({ grid: false }).domain(s.f, { key: fsel.value });
      P.grid({ axesOnly: true, axisColor: WHITE });
      const closed = pts.concat([pts[0]]);
      P.poly(closed, { c: '#fff', w: 2.6 }).arrows(closed, { c: '#fff', size: 10 }, [0.1, 0.3, 0.5, 0.7, 0.9]).flow(closed, { c: '#fff' }, box.t);
      P.end();
      const I = CA.polyInt(s.f, pts, true, 60);
      let pred = [0, 0], parts = [];
      s.poles.forEach(p => { const w = Math.round(CA.winding(pts, p.z)); pred = C.add(pred, C.sc(C.mul([0, TAU], p.res), w)); parts.push('pole at ' + fz(p.z, 0) + ': residue ' + fz(p.res, 2) + ', winding number <b>' + w + '</b>'); });
      let html = '∮ f dz = <b>' + fz(I, 4) + '</b>';
      if (s.conj) { let a = 0; for (let k = 0; k < pts.length; k++) { const p = pts[k], q = pts[(k + 1) % pts.length]; a += (p[0] * q[1] - q[0] * p[1]) / 2; } html += ' &nbsp; 2<i>i</i> × signed area = ' + fz([0, 2 * a], 4) + '<br><span class="no">No stability at all</span>: every move of a corner changes the value.'; }
      else html += ' &nbsp; 2π<i>i</i> × Σ (residue × winding) = ' + fz(pred, 4) + '<br>' + (parts.length ? parts.join(' &nbsp;·&nbsp; ') : 'No singularities: the integral is 0 for every closed polygon.');
      box.say(html);
    };
  });

  /* ------------------------------------------------------------------ 2.3 */
  CA.section('c2', {
    id: 'c2-integrals', num: '2.3', title: 'Evaluation of some integrals', ref: '§3 Evaluation of some integrals', page: 41,
    blurb: 'Cauchy’s theorem as a calculator: the Gaussian, an indented semicircle, the Fresnel integrals.',
    html: String.raw`
<p class="lede">Cauchy's theorem says the integral over a closed toy contour is zero. If the contour is chosen so that one piece is the integral you want, another piece is something you know, and the rest tend to zero, the theorem hands you the answer. The skill is choosing the contour.</p>

<h2>Example 1: the Gaussian is its own Fourier transform</h2>
<div class="thm" data-label="Claim">
<p>For every real \(\xi\), \(\quad\displaystyle e^{-\pi\xi^2} = \int_{-\infty}^{\infty} e^{-\pi x^2}e^{-2\pi i x\xi}\,dx .\)</p>
</div>
<div class="idea" data-label="How">
<p>Take \(f(z) = e^{-\pi z^2}\), which is entire, and the rectangle with vertices \(R\), \(R + i\xi\), \(-R + i\xi\), \(-R\) (for \(\xi > 0\)). The bottom side tends to \(\int e^{-\pi x^2}dx = 1\). On the vertical sides \(|f(\pm R + iy)| = e^{-\pi(R^2 - y^2)} \le e^{-\pi R^2 + \pi\xi^2}\), which tends to \(0\). On the top, \(z = x + i\xi\) and
\[ e^{-\pi(x + i\xi)^2} = e^{\pi\xi^2}\,e^{-\pi x^2}e^{-2\pi i x\xi}, \]
traversed right to left. So \(0 = 1 - e^{\pi\xi^2}\int e^{-\pi x^2}e^{-2\pi i x\xi}dx\).</p>
</div>
<div class="demo" data-demo="gaussft" data-title="The four sides of the rectangle">Raise \(R\): the two vertical sides die off extremely fast and the bottom tends to \(1\), so the top must tend to \(-1\). Dividing the top by \(-e^{\pi\xi^2}\) gives the Fourier transform at \(\xi\). The background is the phase of \(e^{-\pi z^2}\).</div>

<h2>Example 2: an indented semicircle</h2>
<div class="thm" data-label="Claim">
<p>\(\displaystyle\int_0^\infty \frac{1 - \cos x}{x^2}\,dx = \frac\pi2 .\)</p>
</div>
<div class="idea" data-label="How">
<p>Use \(f(z) = \dfrac{1 - e^{iz}}{z^2}\) on the upper semicircle of radius \(R\), indented by a small semicircle of radius \(\eps\) to avoid the origin. On the big arc \(|e^{iz}| \le 1\), so \(|f| \le 2/R^2\) and that piece is at most \(2\pi/R\). Near \(0\), \(f(z) = \dfrac{-iz}{z^2} + E(z)\) with \(E\) bounded, and the small arc, traversed clockwise from \(-\eps\) to \(\eps\), gives \(\int \frac{-i}{z}\dz = (-i)(-i\pi) = -\pi\) in the limit. Hence \(\int_{-\infty}^{\infty}\frac{1 - e^{ix}}{x^2}dx = \pi\). Take real parts and use evenness.</p>
</div>
<div class="demo" data-demo="indent" data-title="Where the value π comes from">Shrink \(\eps\) and grow \(R\). The small arc contributes \(-\pi\): half of \(-2\pi i\) times the coefficient of \(1/z\), because it is half a clockwise circle. The big arc contributes nothing. The two real segments must therefore add up to \(+\pi\).</div>

<h2>Use it elsewhere</h2>
<details class="ex" open><summary><b>Fresnel integrals: rotate the ray.</b> \(\displaystyle\int_0^\infty \sin(x^2)\,dx = \int_0^\infty\cos(x^2)\,dx = \frac{\sqrt{2\pi}}{4}\). <span class="src">Exercise 1</span></summary><div class="sol">
<p>Integrate \(e^{-z^2}\) around the sector \(0 \le \arg z \le \pi/4\) of radius \(R\). On the ray \(z = te^{i\pi/4}\) we have \(z^2 = it^2\), so that side is \(-e^{i\pi/4}\int_0^R e^{-it^2}dt\). On the arc, \(|e^{-z^2}| = e^{-R^2\cos 2\theta}\), and since \(\cos 2\theta \ge 1 - 4\theta/\pi\) on \([0, \pi/4]\), the arc is bounded by \(R\int_0^{\pi/4} e^{-R^2(1 - 4\theta/\pi)}d\theta \le \dfrac{\pi}{4R}\). So
\[ \int_0^\infty e^{-it^2}dt = e^{-i\pi/4}\int_0^\infty e^{-x^2}dx = \frac{\sqrt\pi}{2}\cdot\frac{1 - i}{\sqrt2}, \]
and the real and imaginary parts give both integrals.</p>
<div class="demo" data-demo="fresnel" data-title="The sector contour">The arc decays slowly, like \(1/R\), because \(e^{-z^2}\) has modulus \(1\) along the ray at \(45°\). It still tends to zero.</div>
</div></details>

<details class="ex"><summary><b>The same indentation gives the Dirichlet integral.</b> \(\displaystyle\int_0^\infty \frac{\sin x}{x}\,dx = \frac\pi2\). <span class="src">Exercise 2</span></summary><div class="sol">
<p>Use \(f(z) = e^{iz}/z\) on the indented semicircle. Near \(0\), \(f = \frac1z + \text{bounded}\), so the small clockwise arc gives \(-i\pi\). On the big arc the crude bound \(|f| \le 1/R\) is not enough, since the length is \(\pi R\). Use instead \(|e^{iz}| = e^{-R\sin\theta}\) and \(\sin\theta \ge 2\theta/\pi\) on \([0, \pi/2]\): the arc is at most \(\int_0^\pi e^{-R\sin\theta}d\theta \le \pi/R\). Therefore the principal value of \(\int \frac{e^{ix}}{x}dx\) is \(i\pi\), and its imaginary part is \(\int_{-\infty}^\infty \frac{\sin x}{x}dx = \pi\).</p>
</div></details>

<details class="ex"><summary><b>From real \(\xi\) to complex \(\xi\) with no further work.</b> \(\displaystyle e^{-\pi\xi^2} = \int e^{-\pi x^2}e^{2\pi i x\xi}dx\) for all \(\xi \in \C\). <span class="src">Exercise 4</span></summary><div class="sol">
<p>Both sides are entire functions of \(\xi\): the left obviously, the right because it is an integral of functions entire in \(\xi\) converging uniformly on compact sets (<a href="#c2-sequences">Theorem 5.4</a>). They agree for real \(\xi\) by Example 1. Two holomorphic functions on a region that agree on a set with a limit point agree everywhere (<a href="#c2-cauchy-formula">Theorem 4.8</a>). The contour argument only had to be done on the real line.</p>
</div></details>

<div class="pattern" data-label="Choosing the contour">
<div class="scroll-x"><table class="tbl">
<tr><th>Integrand</th><th>Contour</th><th>Why the extra pieces vanish</th></tr>
<tr><td>Gaussian times \(e^{-2\pi i x\xi}\)</td><td>rectangle of height \(\xi\)</td><td>Gaussian decay on the vertical sides</td></tr>
<tr><td>\(e^{ix}\) times a rational function, singular at \(0\)</td><td>semicircle indented at \(0\)</td><td>\(|e^{iz}| \le 1\) in the upper half-plane; the indentation gives half a residue</td></tr>
<tr><td>\(e^{-x^2}\) with the variable rotated</td><td>sector of angle \(\pi/4\)</td><td>\(\cos 2\theta \ge 1 - 4\theta/\pi\) on the arc</td></tr>
<tr><td>rational, denominator degree at least numerator degree \(+2\)</td><td>semicircle</td><td>length estimate: \(O(R^{-2}) \cdot \pi R\). See <a href="#c3-residues">Section 3.2</a></td></tr>
</table></div>
</div>`
  });

  CA.demo('gaussft', box => CA.pieces(box, {
    target: () => [0, 0],
    tries: par => [
      { label: 'Let R grow', note: 'The two gold arrows shrink to nothing. Blue and red are left exactly opposite: the top side is minus the bottom side.', go: a => a.slide(par.R, 3, 2.5) },
      { label: 'Raise ξ', note: 'The rectangle gets taller. The top integral keeps its size −1, but only after dividing by the growing factor e^{πξ²} does it give the transform.', go: async a => { await a.slide(par.R, 2.4); await a.slide(par.xi, 1.4, 2.5); } }
    ],
    view: { center: [0, 0.55], span: 3.6, ratio: 0.5, label: 'the rectangle on the phase portrait of exp(−πz²)' },
    params: [{ key: 'R', label: 'R', min: 0.5, max: 3, step: 0.05, value: 1.3 }, { key: 'xi', label: 'ξ', min: 0.1, max: 1.5, step: 0.05, value: 0.7 }],
    f: () => z => C.exp(C.sc(C.mul(z, z), -Math.PI)), bg: 'plain',
    pieces: v => [
      { name: 'bottom, −R → R', c: 'p2', z: t => [-v.R + 2 * v.R * t, 0], note: '→ ∫ e<sup>−πx²</sup> dx = 1' },
      { name: 'right side', c: 'p4', z: t => [v.R, v.xi * t], note: '→ 0, at most ξ·e<sup>−π(R² − ξ²)</sup>' },
      { name: 'top, R + iξ → −R + iξ', c: 'p1', z: t => [v.R - 2 * v.R * t, v.xi], note: '= −e<sup>πξ²</sup> ∫ e<sup>−πx²</sup> e<sup>−2πixξ</sup> dx' },
      { name: 'left side', c: 'p4', z: t => [-v.R, v.xi * (1 - t)], note: '→ 0' }],
    totalNote: () => 'exactly 0 by Cauchy’s theorem',
    summary: (v, I) => 'Fourier transform at ξ from the top side: −(top)·e<sup>−πξ²</sup> = <b>' + fz(C.sc(I[2], -Math.exp(-Math.PI * v.xi * v.xi)), 5) + '</b> &nbsp; target e<sup>−πξ²</sup> = <b>' + fmt(Math.exp(-Math.PI * v.xi * v.xi), 5) + '</b>'
  }));

  CA.demo('indent', box => CA.pieces(box, {
    target: () => [0, 0],
    tries: par => [
      { label: 'Shrink ε', note: 'The red arrow, from the small arc, settles at −π. That is half of −2πi times the residue −i.', go: a => a.slide(par.e, 0.02, 2.5) },
      { label: 'Grow R', note: 'The gold arrow from the big arc dies away, so the two blue arrows together must reach +π.', go: a => a.slide(par.R, 6, 2.5) }
    ],
    view: { center: [0, 2.2], span: 6.6, ratio: 0.56, label: 'indented semicircle for (1 − e^{iz})/z²' },
    params: [{ key: 'R', label: 'R', min: 1.5, max: 6, step: 0.1, value: 4 }, { key: 'e', label: 'ε', min: 0.02, max: 1, step: 0.01, value: 0.5 }],
    f: () => z => C.div(C.sub([1, 0], C.exp([-z[1], z[0]])), C.mul(z, z)),
    pieces: v => [
      { name: 'segment −R → −ε', c: 'p2', z: t => [-v.R + (v.R - v.e) * t, 0] },
      { name: 'small arc, clockwise', c: 'p1', z: t => C.polar(v.e, Math.PI * (1 - t)), note: '→ −π as ε → 0' },
      { name: 'segment ε → R', c: 'p2', z: t => [v.e + (v.R - v.e) * t, 0] },
      { name: 'big arc', c: 'p4', z: t => C.polar(v.R, Math.PI * t), note: '→ 0, at most 2π/R = ' + fmt(TAU / v.R) }],
    marks: () => [{ z: [0, 0], label: 'pole', c: 'p1' }],
    totalNote: () => '0 by Cauchy’s theorem',
    summary: (v, I) => { const s = C.add(I[0], I[2]); return 'the two segments together: <b>' + fz(s, 4) + '</b> = 2∫<sub>ε</sub><sup>R</sup> (1 − cos x)/x² dx &nbsp;→&nbsp; π = 3.1416. So ∫<sub>0</sub><sup>∞</sup> (1 − cos x)/x² dx = π/2.'; }
  }));

  CA.demo('fresnel', box => CA.pieces(box, {
    target: () => [0, 0],
    tries: par => [
      { label: 'Grow R', note: 'The gold arrow from the arc shrinks, slowly, like 1/R. The triangle of arrows always closes.', go: async a => { await a.slide(par.R, 1, 0.6); await a.slide(par.R, 4.5, 4); } }
    ],
    view: { center: [1.8, 1.2], span: 3.2, ratio: 0.62, label: 'sector of angle π/4 for exp(−z²)' },
    params: [{ key: 'R', label: 'R', min: 1, max: 4.5, step: 0.05, value: 3 }],
    f: () => z => C.exp(C.neg(C.mul(z, z))), bg: 'plain',
    pieces: v => [
      { name: 'real axis, 0 → R', c: 'p2', z: t => [v.R * t, 0], note: '→ √π/2 = 0.8862' },
      { name: 'arc', c: 'p4', z: t => C.polar(v.R, Math.PI * t / 4), m: 400, note: '→ 0, at most π/(4R) = ' + fmt(Math.PI / (4 * v.R)) },
      { name: 'ray, back to 0', c: 'p1', z: t => C.polar(v.R * (1 - t), Math.PI / 4), m: 400, note: '= −e<sup>iπ/4</sup> ∫<sub>0</sub><sup>R</sup> e<sup>−it²</sup> dt' }],
    totalNote: () => '0 by Cauchy’s theorem',
    summary: (v, I) => { const w = C.mul(C.neg(I[2]), C.polar(1, -Math.PI / 4)); return '∫<sub>0</sub><sup>R</sup> cos(t²) dt = <b>' + fmt(w[0], 4) + '</b> &nbsp; ∫<sub>0</sub><sup>R</sup> sin(t²) dt = <b>' + fmt(-w[1], 4) + '</b> &nbsp; both → √(2π)/4 = 0.6267 (slowly, with oscillation)'; }
  }));
})();
