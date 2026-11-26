/* Chapter 8, part C: conformal mappings onto polygons (Schwarz–Christoffel) and elliptic integrals */
(function () {
  'use strict';
  const CA = window.CA, C = CA.C, TAU = CA.TAU, fmt = CA.fmt;
  const PI = Math.PI;

  CA.section('c8', {
    id: 'c8-polygons', num: '8.5', title: 'Conformal mappings onto polygons', ref: '§4 Conformal mappings onto polygons (examples, the Schwarz–Christoffel integral, boundary behaviour, the mapping formula, elliptic integrals)', page: 231,
    blurb: 'The Schwarz–Christoffel formula: an explicit integral for the Riemann map of a polygon.',
    html: String.raw`
<p class="lede">The Riemann mapping theorem gives no formula. For polygons there is one. The conformal map from the upper half-plane to the inside of a polygon is an integral of a product of powers, and each factor is responsible for one corner.</p>

<h2>Three examples to build intuition</h2>
<div class="thm" data-label="Section 4.1">
<p><b>A sector.</b> For \(0 < \alpha < 2\) and \(\alpha + \beta = 1\), \(\ z^\alpha = \alpha\displaystyle\int_0^z\zeta^{-\beta}\,d\zeta\) maps \(\H\) onto the sector \(0 < \arg w < \alpha\pi\).</p>
<p><b>A half-strip.</b> \(\displaystyle\int_0^z\frac{d\zeta}{(1 - \zeta^2)^{1/2}}\) maps \(\H\) onto the half-strip \(-\tfrac\pi2 < \re w < \tfrac\pi2\), \(\im w > 0\). It is the inverse of \(\sin\) from <a href="#c8-conformal">Section 8.1</a>.</p>
<p><b>A rectangle.</b> For \(0 < k < 1\), \(\displaystyle\int_0^z\frac{d\zeta}{\big[(1 - \zeta^2)(1 - k^2\zeta^2)\big]^{1/2}}\) maps \(\H\) onto the rectangle with vertices \(\pm K\), \(\pm K + iK'\), where
\[ K = \int_0^1\frac{dx}{\sqrt{(1 - x^2)(1 - k^2x^2)}}, \qquad K' = \int_1^{1/k}\frac{dx}{\sqrt{(x^2 - 1)(1 - k^2x^2)}} . \]</p>
</div>

<h2>The general formula</h2>
<div class="thm" data-label="Proposition 4.1 and Theorems 4.2, 4.6, 4.7">
<p><b>The Schwarz–Christoffel integral.</b> For real \(A_1 < \cdots < A_n\) and exponents \(\beta_k < 1\) with \(1 < \sum\beta_k\), let
\[ S(z) = \int_0^z\frac{d\zeta}{(\zeta - A_1)^{\beta_1}\cdots(\zeta - A_n)^{\beta_n}} . \]
If \(\sum\beta_k = 2\), then \(S\) maps the real axis onto a closed polygon with vertices \(a_k = S(A_k)\) and interior angles \(\alpha_k\pi\), \(\alpha_k = 1 - \beta_k\); the point at infinity goes to a point on the side joining \(a_n\) to \(a_1\). If \(1 < \sum\beta_k < 2\), there is one more vertex \(a_\infty = S(\infty)\), with interior angle \(\big(\sum\beta_k - 1\big)\pi\).</p>
<p><b>Boundary behaviour.</b> A conformal map from \(\D\) (or \(\H\)) onto a polygonal region extends to a continuous bijection between the closures, so vertices have well-defined preimages on the boundary.</p>
<p><b>The mapping formula.</b> If \(F\) is a conformal map from \(\H\) onto a polygonal region \(P\) and \(A_1, \dots, A_n\) are the preimages of the vertices, then \(F(z) = c_1S(z) + c_2\) for some constants. If instead \(\infty\) is the preimage of one vertex, the same holds with that factor omitted from the product.</p>
</div>

<div class="idea" data-label="Why the image of the real axis is a polygon">
<p>Take \(x\) real with \(A_k < x < A_{k+1}\). Then \(x - A_j > 0\) for \(j \le k\), and \(x - A_j < 0\) for \(j > k\), so \((x - A_j)^{\beta_j} = |x - A_j|^{\beta_j}e^{i\pi\beta_j}\). Hence
\[ \arg S'(x) = -\pi\sum_{j > k}\beta_j \quad\text{is constant on } (A_k, A_{k+1}) . \]
A curve whose tangent has constant direction is a straight segment. When \(x\) passes \(A_k\) the direction turns left by \(\pi\beta_k\), so the interior angle is \(\pi - \pi\beta_k\). The condition \(\beta_k < 1\) makes \(S\) continuous at \(A_k\), \(\sum\beta_k > 1\) makes the integral converge at infinity, and \(\sum\beta_k = 2\) means the total turning is \(2\pi\): the path closes up.</p>
</div>
<div class="idea" data-label="Why every conformal map onto a polygon has this form">
<p>Let \(F : \H \to P\) be conformal. On each interval between prevertices \(F\) takes values on a straight side, so by <a href="#c2-reflection">Schwarz reflection</a> it continues across that interval, and the continuation is a rotation and translation of the reflected \(F\). Therefore \(F''/F'\), which does not notice such changes, is a single-valued function on the whole plane. Near \(A_k\) the map \((F(z) - a_k)^{1/\alpha_k}\) straightens the corner and is conformal, which shows \(F'(z) = (z - A_k)^{-\beta_k}\cdot(\text{non-vanishing})\) and hence that \(F''/F'\) has a simple pole with residue \(-\beta_k\). It also tends to \(0\) at infinity. A function meromorphic on the extended plane is rational (<a href="#c3-singularities">Section 3.3</a>), so
\[ \frac{F''(z)}{F'(z)} = -\sum_k\frac{\beta_k}{z - A_k}, \]
and integrating twice gives the formula.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="sc" data-title="A Schwarz–Christoffel workbench">Left: the upper half-plane with a coordinate grid and the prevertices \(A_k\). Right: its image under \(S\). Changing an exponent \(\beta_k\) changes one angle. Dragging a prevertex changes side lengths but no angle. For a triangle the positions do not matter at all, up to scale; for four or more vertices they decide the shape, and finding the \(A_k\) that produce a prescribed polygon is the hard part of using the formula in practice.</div>

<h2>Back to elliptic integrals</h2>
<p>For the rectangle, the inverse map \(R \to \H\) is real on each side of \(R\) (the sides go to pieces of the real axis). Reflect across a side: the function extends to the neighbouring rectangle. Two reflections in parallel sides make a translation, by \(4K\) horizontally or \(2iK'\) vertically, and return the original values. The inverse of the elliptic integral therefore extends to a meromorphic function on \(\C\) with two independent periods: Jacobi's \(\operatorname{sn}\). Chapter 9 of the book studies such functions.</p>
<div class="demo" data-demo="elliptic" data-title="The rectangle and the doubly periodic function it generates">The phase portrait of \(\operatorname{sn}(w, k)\). The bold rectangle is the image \(R\) of the upper half-plane under the elliptic integral; inside it \(\operatorname{sn}\) takes values in \(\H\), so only the colours of the upper half of the wheel appear. Each neighbouring rectangle is a mirror image. Zeros sit at \(2mK + 2niK'\) and poles at \(2mK + (2n + 1)iK'\). As \(k \to 1\) the rectangle becomes long and thin; as \(k \to 0\) it becomes tall and \(\operatorname{sn}\) tends to \(\sin\).</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Triangles and the Beta function.</b> \(\displaystyle\int_0^z\zeta^{-\beta_1}(1 - \zeta)^{-\beta_2}\,d\zeta\) maps \(\H\) to a triangle with angles \(\alpha_1\pi, \alpha_2\pi, \alpha_3\pi\). <span class="src">Exercise 21</span></summary><div class="sol">
<p>The prevertices are \(0\), \(1\), \(\infty\), with \(\alpha_j = 1 - \beta_j\) and \(\alpha_3 = \beta_1 + \beta_2 - 1\), so the angles add to \(\pi\). The side from \(a_1 = S(0)\) to \(a_2 = S(1)\) has length
\[ \int_0^1x^{\alpha_1 - 1}(1 - x)^{\alpha_2 - 1}dx = \frac{\Gamma(\alpha_1)\Gamma(\alpha_2)}{\Gamma(\alpha_1 + \alpha_2)} = \frac{\sin(\alpha_3\pi)}{\pi}\,\Gamma(\alpha_1)\Gamma(\alpha_2)\Gamma(\alpha_3), \]
using \(\Gamma(s)\Gamma(1 - s) = \pi/\sin\pi s\) with \(s = \alpha_3\). The side opposite the angle \(\alpha_3\pi\) is proportional to \(\sin(\alpha_3\pi)\): the law of sines. If \(\beta_1 + \beta_2 = 1\) the third angle is \(0\) and the triangle degenerates to a half-strip; if the sum is less than \(1\) the image is unbounded.</p>
</div></details>

<details class="ex"><summary><b>Recognising a known map.</b> Why the half-strip integral is \(\arcsin\).</summary><div class="sol">
<p>With \(A = \pm1\) and \(\beta = \tfrac12\) each, \(\sum\beta = 1\): the integral converges at each prevertex but not at infinity, so the image is unbounded. On \((-1, 1)\) the integrand is positive and \(S\) runs from \(-\tfrac\pi2\) to \(\tfrac\pi2\). Past \(x = 1\) the direction turns by \(\tfrac\pi2\): \(S(x) = \tfrac\pi2 + i\int_1^x\frac{dt}{\sqrt{t^2 - 1}}\), a vertical ray. Symmetrically on the left. Two right angles and two parallel infinite sides: a half-strip of width \(\pi\). Since \(\frac{d}{dz}\arcsin z = (1 - z^2)^{-1/2}\), the map is \(\arcsin\).</p>
</div></details>

<details class="ex"><summary><b>Counting parameters.</b> How many prevertices can be chosen freely?</summary><div class="sol">
<p>Pre-composing with an automorphism of \(\H\) gives another conformal map onto the same polygon, and \(\Aut(\H)\) has three real parameters (<a href="#c8-schwarz">Section 8.3</a>). So three prevertices can be placed anywhere, for instance at \(0, 1, \infty\), and the remaining \(n - 3\) are determined by the polygon. This matches geometry: with the angles fixed, an \(n\)-gon is determined up to similarity by \(n - 3\) ratios of side lengths. For triangles there is nothing to solve. For rectangles there is one parameter, the modulus \(k\), tied to the aspect ratio \(K'/2K\).</p>
</div></details>

<details class="ex"><summary><b>From the disc to a regular polygon.</b> <span class="src">Exercises 22 and 23</span></summary><div class="sol">
<p>Transplanting the formula to the disc by the Cayley map keeps its shape, with prevertices \(B_k\) on the unit circle. For a regular \(n\)-gon take the \(n\)-th roots of unity, all with \(\beta_k = 2/n\) (exterior angle \(2\pi/n\)); the product \(\prod(\zeta - B_k)\) is \(\zeta^n - 1\) and
\[ F(z) = \int_0^z\frac{d\zeta}{(1 - \zeta^n)^{2/n}} . \]
By symmetry \(F(0) = 0\) is the centre. Its Taylor series, obtained from the binomial series, is a practical way to compute the Riemann map of a square.</p>
</div></details>

<details class="ex"><summary><b>A symmetry of the periods.</b> \(K'(k) = K(\tilde k)\) where \(\tilde k^2 = 1 - k^2\). <span class="src">Exercise 24(a)</span></summary><div class="sol">
<p>In the integral for \(K'(k)\) substitute \(x = (1 - \tilde k^2y^2)^{-1/2}\), which runs from \(1\) to \(1/k\) as \(y\) runs from \(0\) to \(1\). One finds \(x^2 - 1 = \tilde k^2y^2x^2\), \(1 - k^2x^2 = \tilde k^2(1 - y^2)x^2\) and \(dx = \tilde k^2y\,x^3\,dy\), and the integrand collapses to \(\dfrac{dy}{\sqrt{(1 - y^2)(1 - \tilde k^2y^2)}}\). Geometrically, the rectangle for the complementary modulus is the same rectangle turned on its side.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>Read the integrand as a list of corners: a factor \((\zeta - A)^{-\beta}\) turns the boundary by \(\beta\pi\) at the image of \(A\). To understand any such map, follow the argument of the integrand along the real axis.</p>
</div>`
  });

  /* Schwarz–Christoffel computation: polygon vertices and images of grid lines */
  function scCompute(A, B) {
    const n = A.length;
    let sum = 0;
    B.forEach(b => { sum += b; });
    const f = z => {
      let lr = 0, li = 0;
      for (let k = 0; k < n; k++) { const dx = z[0] - A[k], dy = z[1]; lr -= B[k] * 0.5 * Math.log(dx * dx + dy * dy); li -= B[k] * Math.atan2(dy, dx); }
      const m = Math.exp(lr);
      return [m * Math.cos(li), m * Math.sin(li)];
    };
    const theta = i => { let s = 0; for (let j = i; j < n; j++) s += B[j]; return -PI * s; };
    const modOn = (lo, hi, iLo, iHi) => CA.deInt((x, da, db) => {
      let p = 1;
      for (let j = 0; j < n; j++) { const d = j === iLo ? da : j === iHi ? db : Math.abs(x - A[j]); p *= Math.pow(d, -B[j]); }
      return p;
    }, lo, hi);
    const a = [[0, 0]], lens = [];
    for (let i = 1; i < n; i++) { const L = modOn(A[i - 1], A[i], i - 1, i); lens.push(L); a.push(C.add(a[i - 1], C.polar(L, theta(i)))); }
    // the image of infinity
    let ainf = null;
    const t0 = theta(0), last = a[n - 1];
    if (Math.abs(sum - 2) > 1e-6 && Math.abs(Math.sin(t0)) > 1e-6) {
      const t = (a[0][1] - last[1]) / Math.sin(t0), s = a[0][0] - t * Math.cos(t0) - last[0];
      if (t > 1e-9 && s > 1e-9) ainf = [last[0] + s, last[1]];
    }
    const closed = Math.abs(sum - 2) < 1e-6;
    // interior grid
    const x0 = n >= 2 ? (A[0] + A[1]) / 2 : A[0] + 1;
    const S0 = C.add(a[0], C.polar(modOn(A[0], x0, 0, -1), theta(1)));
    const NX = 110, xs = [];
    for (let i = -NX; i <= NX; i++) xs.push(x0 + 4 * Math.tan(1.47 * i / NX));
    const NY = 16, ys = [];
    for (let j = 0; j < NY; j++) ys.push(0.03 * Math.pow(12 / 0.03, j / (NY - 1)));
    const grid = [];
    let base = S0, yprev = 0;
    for (let j = 0; j < NY; j++) {
      base = C.add(base, CA.segInt(f, [x0, yprev], [x0, ys[j]], 10));
      yprev = ys[j];
      const row = new Array(2 * NX + 1), y = ys[j];
      row[NX] = base;
      for (let dir = -1; dir <= 1; dir += 2) {
        let cur = base;
        for (let i = 1; i <= NX; i++) {
          const xa = xs[NX + dir * (i - 1)], xb = xs[NX + dir * i];
          const m = CA.clamp(Math.ceil(Math.abs(xb - xa) / (0.5 * y)), 1, 12);
          cur = C.add(cur, CA.segInt(f, [xa, y], [xb, y], m));
          row[NX + dir * i] = cur;
        }
      }
      grid.push(row);
    }
    return { a, ainf, closed, sum, lens, t0, xs, ys, grid, NX, NY };
  }

  CA.demo('sc', box => {
    box.tries([
      { label: 'Stretch the rectangle', note: 'Moving the two middle prevertices together changes the side lengths. All four angles stay 90°.', go: async a => { sel.value = 'rect'; load('rect'); box.redraw(); await a.move(hs[1], [-0.35, 0], 2.4); await a.move(hs[2], [0.35, 0], 2.4); } },
      { label: 'Change one angle', note: 'Lowering β₁ opens the corner at a₁. With Σβ below 2 the last side no longer closes the figure, and S(∞) becomes a corner.', go: async a => { sel.value = 'rect'; load('rect'); box.redraw(); await a.slide(sl[0], 0.2, 3); } },
      { label: 'A triangle', note: 'Two prevertices and the point at infinity. Dragging the prevertices only rescales the triangle.', go: async a => { sel.value = 'tri'; load('tri'); box.redraw(); await a.move(hs[1], [2.2, 0], 2.4); } }
    ]);
    const P = box.plane({ center: [0, 1.5], span: 3.4, ratio: 0.8, label: 'upper half-plane: drag the prevertices on the real axis' });
    const Q = box.plane({ span: 2, ratio: 0.8, label: 'the image under S' });
    const PRE = {
      rect: { name: 'rectangle (four right angles)', A: [-2, -1, 1, 2], B: [0.5, 0.5, 0.5, 0.5] },
      tri: { name: 'triangle (third vertex is S(∞))', A: [0, 1], B: [0.65, 0.7] },
      strip: { name: 'half-strip (arcsin)', A: [-1, 1], B: [0.5, 0.5] },
      sector: { name: 'sector (a power of z)', A: [0], B: [0.4] },
      quad: { name: 'general quadrilateral', A: [-1.5, -0.4, 0.6, 1.6], B: [0.6, 0.4, 0.7, 0.3] },
      L: { name: 'L-shaped hexagon (exponents fixed)', A: [-2.2, -1.3, -0.4, 0.3, 1.2, 2.2], B: [0.5, 0.5, 0.5, -0.5, 0.5, 0.5], fixed: true }
    };
    const cols = ['p1', 'p4', 'p3', 'p5', 'p6', 'p2'];
    const hs = [];
    for (let i = 0; i < 6; i++) {
      hs.push(P.handle({ z: [0, 0], c: cols[i], label: 'A' + '₁₂₃₄₅₆'[i], hidden: true, constrain: z => {
        let lo = -3.2, hi = 3.2;
        if (i > 0 && !hs[i - 1].hidden) lo = hs[i - 1].z[0] + 0.12;
        if (i < 5 && hs[i + 1] && !hs[i + 1].hidden) hi = hs[i + 1].z[0] - 0.12;
        return [CA.clamp(z[0], lo, hi), 0];
      } }));
    }
    let fixedB = null;
    const sel = box.select('shape', Object.keys(PRE).map(k => [k, PRE[k].name]), 'rect', v => load(v));
    const sl = [];
    for (let i = 0; i < 4; i++) sl.push(box.slider('β' + '₁₂₃₄'[i], { min: 0.05, max: 0.95, step: 0.05, value: 0.5 }));
    function load(key) {
      const p = PRE[key];
      hs.forEach((h, i) => { h.hidden = i >= p.A.length; if (!h.hidden) h.z = [p.A[i], 0]; });
      sl.forEach((s, i) => { s.wrap.hidden = !!p.fixed || i >= p.A.length; if (i < p.B.length && !p.fixed) s.value = p.B[i]; });
      fixedB = p.fixed ? p.B.slice() : null;
    }
    load('rect');
    box.draw = () => {
      const A = hs.filter(h => !h.hidden).map(h => h.z[0]), n = A.length;
      const B = fixedB || sl.slice(0, n).map(s => s.value);
      const R = scCompute(A, B);
      // domain
      P.begin();
      const every = 2;
      for (let j = 0; j < R.NY; j += every) P.poly(R.xs.map(x => [x, R.ys[j]]), { c: 'p2', w: 1, alpha: 0.7 });
      for (let i = 0; i <= 2 * R.NX; i += 10) P.poly(R.ys.map(y => [R.xs[i], y]), { c: 'p6', w: 1, alpha: 0.7 });
      P.seg([-99, 0], [99, 0], { c: 'ink', w: 2.2 });
      P.end();
      // image: fit the view
      const pts = R.a.slice(); if (R.ainf) pts.push(R.ainf);
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      pts.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
      const bounded = R.closed || !!R.ainf;
      const w = Math.max(x1 - x0, 0.6), h = Math.max(y1 - y0, 0.6);
      const span = Math.max(w * 0.5, h * 0.5 / 0.8) * (bounded ? 1.25 : 2.2);
      Q.view([(x0 + x1) / 2, (y0 + y1) / 2 + (bounded ? 0 : span * 0.25)], span).begin();
      for (let j = 0; j < R.NY; j += every) Q.poly(R.grid[j], { c: 'p2', w: 1, alpha: 0.7 });
      for (let i = 0; i <= 2 * R.NX; i += 10) Q.poly(R.grid.map(row => row[i]), { c: 'p6', w: 1, alpha: 0.7 });
      const far = span * 8, dirIn = C.polar(1, R.t0), lastV = R.a[n - 1];
      let outline;
      if (R.closed) outline = R.a.concat([R.a[0]]);
      else if (R.ainf) outline = [R.ainf].concat(R.a, [R.ainf]);
      else outline = [C.sub(R.a[0], C.sc(dirIn, far))].concat(R.a, [[lastV[0] + far, lastV[1]]]);
      Q.poly(outline, { c: 'ink', w: 2.4 });
      R.a.forEach((p, i) => Q.dot(p, { c: cols[i], r: 5.5, label: 'a' + '₁₂₃₄₅₆'[i] }));
      if (R.ainf) Q.dot(R.ainf, { c: 'ink', hollow: true, r: 5, label: 'S(∞)' });
      Q.end();
      const ang = B.map((b, i) => 'a' + '₁₂₃₄₅₆'[i] + ': ' + fmt((1 - b) * 180, 0) + '°').join(' &nbsp; ');
      box.say('Σβ = <b>' + fmt(R.sum, 2) + '</b> &nbsp; interior angles &nbsp; ' + ang + (R.ainf ? ' &nbsp; S(∞): ' + fmt((R.sum - 1) * 180, 0) + '°' : '') + '<br>' +
        (R.closed ? '<span class="ok">Σβ = 2: the boundary closes into an n-gon</span>, and S(∞) lies on the side from a' + '₁₂₃₄₅₆'[n - 1] + ' back to a₁.' :
          R.ainf ? '<span class="ok">1 < Σβ < 2: one extra vertex at S(∞).</span>' :
            R.sum <= 1 ? '<span class="c4">Σβ ≤ 1: the integral diverges at ∞ and the region is unbounded.</span>' : '<span class="c4">The two outer sides do not meet: the region is unbounded or overlaps itself.</span>') +
        (R.lens.length ? ' &nbsp; side lengths: ' + R.lens.map(L => fmt(L, 3)).join(', ') : ''));
    };
  });

  CA.demo('elliptic', box => {
    box.tries([
      { label: 'k → 1', note: 'K grows without bound and the rectangle becomes long and thin: sn turns into tanh, with a single period left.', go: a => a.slide(ks, 0.98, 4) },
      { label: 'k → 0', note: 'K′ grows instead: the rectangle becomes tall, the poles recede upwards, and sn tends to sin.', go: a => a.slide(ks, 0.05, 4) }
    ]);
    const P = box.plane({ span: 6, ratio: 0.62, label: 'phase portrait of sn(w, k)' });
    const ks = box.slider('modulus k', { min: 0.05, max: 0.98, step: 0.01, value: 0.6 });
    box.draw = () => {
      const k = ks.value, K = CA.ellipK(k), Kp = CA.ellipK(Math.sqrt(1 - k * k));
      const span = 3.15 * K, hh = 0.62 * span;
      P.view([0, Kp / 2], span).begin({ grid: false }).domain(z => CA.sn(z, k), { res: 2 });
      const W = 'rgba(255,255,255,.55)';
      for (let m = -5; m <= 5; m += 2) P.seg([m * K, -99], [m * K, 99], { c: W, w: 1 });
      for (let j = Math.ceil((Kp / 2 - hh) / Kp); j * Kp < Kp / 2 + hh; j++) P.seg([-99, j * Kp], [99, j * Kp], { c: W, w: 1 });
      P.poly([[-K, 0], [K, 0], [K, Kp], [-K, Kp]], { close: true, c: '#fff', w: 3 });
      const lab = (z, t, dx, dy) => P.label(z, t, { c: '#fff', dx, dy, bold: true });
      lab([-K, 0], '−K = S(−1)', 6, 16); lab([K, 0], 'K = S(1)', 6, 16); lab([K, Kp], 'K + iK′ = S(1/k)', 6, -8); lab([-K, Kp], '−K + iK′ = S(−1/k)', 6, -8);
      P.end();
      box.say('K = <b>' + fmt(K, 4) + '</b> &nbsp; K′ = <b>' + fmt(Kp, 4) + '</b> &nbsp; rectangle 2K × K′ = ' + fmt(2 * K, 3) + ' × ' + fmt(Kp, 3) + ' &nbsp; periods of sn: 4K = ' + fmt(4 * K, 3) + ' and 2iK′ = ' + fmt(2 * Kp, 3) + 'i' +
        '<br>check: sn(K) = ' + fmt(CA.sn([K, 0], k)[0], 4) + ' (should be 1) &nbsp; sn(K + iK′) = ' + fmt(CA.sn([K, Kp * 0.999999], k)[0], 3) + ' (should be 1/k = ' + fmt(1 / k, 3) + ')');
    };
  });
})();
