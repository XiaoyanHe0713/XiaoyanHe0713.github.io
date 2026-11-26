/* Chapter 3, part C: homotopies and simply connected domains, the logarithm, Fourier series and harmonic functions */
(function () {
  'use strict';
  const CA = window.CA, C = CA.C, TAU = CA.TAU, fmt = CA.fmt, fz = CA.fz;
  const PI = Math.PI;
  const deg = a => fmt(a * 180 / PI, 0) + '°';

  /* ------------------------------------------------------------------ 3.5 */
  CA.section('c3', {
    id: 'c3-homotopy', num: '3.5', title: 'Homotopies and simply connected domains', ref: '§5 Homotopies and simply connected domains', page: 93,
    blurb: 'Deforming a curve does not change the integral. Regions without holes.',
    html: String.raw`
<p class="lede">Chapter 2 proved Cauchy's theorem for discs and toy contours by building primitives by hand. The general statement replaces "disc" by a condition on the region itself: any curve can be continuously deformed into any other with the same endpoints.</p>

<div class="thm" data-label="Theorems 5.1, 5.2 and Corollary 5.3">
<p><b>Homotopy.</b> Two curves \(\gamma_0, \gamma_1\) in \(\Om\) with common endpoints are <i>homotopic in \(\Om\)</i> if there is a continuous family \(\gamma_s\), \(0 \le s \le 1\), of curves in \(\Om\) with those endpoints joining them. If \(f\) is holomorphic in \(\Om\) and \(\gamma_0, \gamma_1\) are homotopic in \(\Om\), then
\[ \int_{\gamma_0}f(z)\dz = \int_{\gamma_1}f(z)\dz . \]</p>
<p><b>Simply connected.</b> A region is simply connected if any two curves in it with the same endpoints are homotopic. Discs, convex sets, star-shaped sets and the slit plane \(\C \setminus (-\infty, 0]\) are simply connected. The punctured plane is not.</p>
<p><b>Consequences.</b> A holomorphic function on a simply connected region has a primitive, and its integral around every closed curve in the region is \(0\).</p>
</div>

<div class="idea" data-label="Why it is true">
<p>The image \(K\) of the whole family is compact, so it stays a distance \(3\eps\) from the complement of \(\Om\). By uniform continuity, curves \(\gamma_{s_1}, \gamma_{s_2}\) with \(|s_1 - s_2| < \delta\) are within \(\eps\) of each other. Cover two such neighbouring curves by a chain of discs \(D_0, \dots, D_n\) of radius \(2\eps\), each containing a stretch of both curves and overlapping the next.</p>
<p>On each disc \(f\) has a primitive \(F_i\) (<a href="#c2-primitives">Section 2.2</a>). On an overlap two primitives differ by a constant. Writing each integral as a telescoping sum of differences of the \(F_i\) at the division points, the constants cancel and the two integrals agree. So \(s \mapsto \int_{\gamma_s}f\) is locally constant on \([0, 1]\), hence constant.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="homotopy" data-title="Sweep a curve across a singularity">The curves \(\gamma_s\) all run from \(A\) to \(B\), from the upper arc (\(s = 0\)) to the lower arc (\(s = 1\)). The right panel plots the integral against \(s\). For \(1/(z - p)\): if \(p\) lies outside the lens the graph is flat, because the family is a homotopy in \(\C \setminus \{p\}\). If \(p\) is inside, the family must cross it and the integral jumps by \(2\pi i\) at that instant. For \(1/(z - p)^2\) there is no jump even then: this particular function has a primitive, although the region has a hole.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Straight-line homotopies.</b> Convex and star-shaped open sets are simply connected. <span class="src">Exercise 21</span></summary><div class="sol">
<p>In a convex set put \(\gamma_s(t) = (1 - s)\gamma_0(t) + s\gamma_1(t)\). Each point is on a segment between two points of the set, so the family stays inside, it is continuous, and the endpoints are fixed. For a set star-shaped about \(z_0\), first shrink any curve \(\gamma\) to the union of the two segments joining its endpoints to \(z_0\), using \(\gamma_s(t) = z_0 + (1 - s)(\gamma(t) - z_0)\) suitably reparametrised; any two curves with the same endpoints are then homotopic to the same broken line. The slit plane is star-shaped about \(1\), and so is any sector.</p>
</div></details>

<details class="ex"><summary><b>The Cauchy formula by deformation.</b> <span class="src">Exercise 18</span></summary><div class="sol">
<p>In \(\Om \setminus \{z\}\) the circle \(C\) is homotopic, as a closed curve, to a small circle \(C_\eps\) around \(z\): slide each point of \(C\) radially towards \(z\). The function \(\zeta \mapsto f(\zeta)/(\zeta - z)\) is holomorphic there, so \(\int_C = \int_{C_\eps}\). Then split off \(f(z)/(\zeta - z)\) exactly as before; the remainder \(\frac{f(\zeta) - f(z)}{\zeta - z}\) is bounded and contributes \(O(\eps)\). The keyhole of Chapter 2 was a way to do this deformation without the word homotopy.</p>
</div></details>

<details class="ex"><summary><b>Proving a region is not simply connected.</b> The punctured plane.</summary><div class="sol">
<p>The upper and lower unit semicircles from \(1\) to \(-1\) have the same endpoints. The integrals of \(1/z\) over them are \(i\pi\) and \(-i\pi\). If the punctured plane were simply connected the two would be equal. One function and two curves are enough to detect a hole. Conversely, by Theorem 6.2 of the next section, on a simply connected region no holomorphic function can detect anything.</p>
</div></details>

<details class="ex"><summary><b>Conformal maps preserve simple connectivity.</b> <span class="src">Exercise 3, Chapter 8</span></summary><div class="sol">
<p>If \(F : U \to V\) is a continuous bijection with continuous inverse and \(U\) is simply connected, take two curves in \(V\) with common endpoints, pull them back by \(F^{-1}\), deform one into the other in \(U\), and push the deformation forward by \(F\). This is why "simply connected" is a necessary condition in the Riemann mapping theorem (<a href="#c8-riemann">Section 8.4</a>).</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>Before computing an integral, ask what the contour can be deformed into without crossing a singularity. Before asking whether a primitive, a logarithm or a square root exists, ask whether the region has a hole.</p>
</div>`
  });

  CA.demo('homotopy', box => {
    box.tries([
      { label: 'Sweep the curve across', note: 'The imaginary part jumps by 2π at the instant the curve passes through p.', go: async a => { a.pick(fsel, 'pole'); await a.move(hp, [0.3, 0.35]); await a.slide(sl, 0, 0.6); await a.slide(sl, 1, 5); } },
      { label: 'Move p out of the way', note: 'With p outside the lens the family never meets it, and the integral does not change at all.', go: async a => { a.pick(fsel, 'pole'); await a.move(hp, [0.2, 1.95]); await a.slide(sl, 0, 0.6); await a.slide(sl, 1, 4); } },
      { label: 'A double pole instead', note: 'The curve crosses the pole of 1/(z − p)² and nothing jumps: this function has a primitive.', go: async a => { a.pick(fsel, 'pole2'); await a.move(hp, [0.3, 0.35]); await a.slide(sl, 0, 0.6); await a.slide(sl, 1, 4); } }
    ]);
    const P = box.plane({ span: 2.2, label: 'the family γ_s from A to B; drag the point p' });
    const ch = box.chart({ ratio: 1, label: 'real (blue) and imaginary (gold) parts of ∫ f dz along γ_s' });
    const hp = P.handle({ z: [0.3, 0.35], c: 'p1', label: 'p' });
    const fsel = box.select('f(z)', [['pole', '1/(z − p)'], ['pole2', '1/(z − p)²'], ['ent', 'cos z (entire)']], 'pole');
    const sl = box.slider('s', { min: 0, max: 1, step: 0.005, value: 0.2 });
    const discs = box.check('show the chain of discs from the proof', false);
    const g = (s, t) => [-1.5 * Math.cos(PI * t), 1.65 * (1 - 2 * s) * Math.sin(PI * t)];
    box.draw = () => {
      const p = hp.z, s = sl.value;
      const f = fsel.value === 'pole' ? (z => C.inv(C.sub(z, p))) : fsel.value === 'pole2' ? (z => { const d = C.sub(z, p); return C.inv(C.mul(d, d)); }) : C.cos;
      const I = s0 => CA.curveInt(f, t => g(s0, t), 0, 1, 240);
      P.begin();
      for (let k = 0; k <= 10; k++) P.curve(t => g(k / 10, t), 0, 1, 80, { c: 'p2', w: 1, alpha: 0.3 });
      const cur = []; for (let k = 0; k <= 120; k++) cur.push(g(s, k / 120));
      if (discs.value) {
        P.curve(t => g(Math.min(1, s + 0.06), t), 0, 1, 80, { c: 'p3', w: 1.6, dash: [4, 3] });
        for (let k = 0; k <= 12; k++) P.circle(g(s + 0.03, k / 12), 0.3, { c: 'p3', w: 1, fill: 'p3', fa: 0.1 });
      }
      P.poly(cur, { c: 'p2', w: 2.6 }).arrows(cur, { c: 'p2', size: 10 }, [0.5]);
      P.dot([-1.5, 0], { c: 'ink', r: 4, label: 'A', dx: -18, dy: -8, bold: true }).dot([1.5, 0], { c: 'ink', r: 4, label: 'B', dx: 9, dy: -8, bold: true });
      hp.hidden = fsel.value === 'ent';
      P.end();
      const re = [], im = [];
      for (let k = 0; k <= 100; k++) { const v = I(k / 100); re.push([k / 100, v[0]]); im.push([k / 100, v[1]]); }
      ch.begin({ x0: 0, x1: 1, y0: -5, y1: 5, xlabel: 's' });
      ch.line(re, { c: 'p2', w: 2 }).line(im, { c: 'p4', w: 2 }).vline(s, { c: 'p1' });
      ch.end();
      const inside = Math.abs(p[0]) < 1.5 && Math.abs(p[1]) < 1.65 * Math.sin(Math.acos(CA.clamp(-p[0] / 1.5, -1, 1)));
      box.say('∫<sub>γ<sub>s</sub></sub> f dz = <b>' + fz(I(s), 3) + '</b> at s = ' + fmt(s, 2) + '<br>' +
        (fsel.value === 'ent' ? 'cos z is entire: every deformation is allowed and the integral is sin B − sin A = ' + fmt(2 * Math.sin(1.5), 3) + ' throughout.' :
          !inside ? '<span class="ok">p is outside the lens</span>, so γ<sub>s</sub> is a homotopy in ℂ ∖ {p} and the integral is constant.' :
            fsel.value === 'pole' ? '<span class="no">p is inside the lens.</span> The family crosses p, and the imaginary part jumps by 2π: the two arcs are not homotopic in ℂ ∖ {p}.' :
              '<span class="c4">p is inside the lens, yet nothing jumps.</span> 1/(z − p)² = (−1/(z − p))′ has a primitive, so its integrals depend only on the endpoints.'));
    };
  });

  /* ------------------------------------------------------------------ 3.6 */
  CA.section('c3', {
    id: 'c3-log', num: '3.6', title: 'The complex logarithm', ref: '§6 The complex logarithm', page: 97,
    blurb: 'Why log z needs a branch, how to build one, and logarithms of non-vanishing functions.',
    html: String.raw`
<p class="lede">For \(z = re^{i\theta}\) we would like \(\log z = \log r + i\theta\). The trouble is that \(\theta\) is only defined up to multiples of \(2\pi\), and following \(z\) once around the origin changes it by \(2\pi\). A single-valued logarithm exists only after the region has been cut so that such loops are impossible.</p>

<div class="thm" data-label="Theorems 6.1 and 6.2">
<p><b>Branches of the logarithm.</b> If \(\Om\) is simply connected with \(1 \in \Om\) and \(0 \notin \Om\), there is a function \(F(z) = \log_\Om(z)\) such that \(F\) is holomorphic in \(\Om\), \(e^{F(z)} = z\) for all \(z \in \Om\), and \(F(r) = \log r\) for real \(r\) near \(1\).</p>
<p><b>Principal branch.</b> On the slit plane \(\C \setminus (-\infty, 0]\), \(\log z = \log r + i\theta\) with \(|\theta| < \pi\). For \(|z| < 1\), \(\log(1 + z) = \sum_{n \ge 1}(-1)^{n+1}z^n/n\). Powers are defined by \(z^\alpha = e^{\alpha\log z}\).</p>
<p><b>Logarithm of a function.</b> If \(f\) is holomorphic and nowhere zero on a simply connected region \(\Om\), there is a holomorphic \(g\) on \(\Om\) with \(f = e^g\).</p>
</div>

<div class="idea" data-label="Why it is true">
<p>Define \(F(z) = \int_\gamma\frac{dw}{w}\) along any curve in \(\Om\) from \(1\) to \(z\). Since \(0 \notin \Om\), \(1/w\) is holomorphic, and simple connectivity makes the integral independent of the path. So \(F' = 1/z\). Then
\[ \frac{d}{dz}\big(ze^{-F(z)}\big) = e^{-F(z)} - zF'(z)e^{-F(z)} = 0, \]
so \(ze^{-F(z)}\) is constant, equal to its value \(1\) at \(z = 1\). For a function, do the same with \(g(z) = \int_{z_0}^z\frac{f'(w)}{f(w)}dw + c_0\), where \(e^{c_0} = f(z_0)\), and differentiate \(f e^{-g}\).</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="logwalk" data-title="Carry the logarithm around the origin">Drag \(z\). The right panel shows \(\log z = \log|z| + i\theta\) with \(\theta\) followed continuously along your path. Each counter-clockwise loop around \(0\) raises the value by \(2\pi i\) into the next horizontal strip, while the principal value (hollow) snaps back whenever you cross the cut. In the left panel the green point is \(z^\alpha\) continued along the same path: a loop multiplies it by \(e^{2\pi i\alpha}\), so it returns to its start only when \(\alpha\) is an integer.</div>

<div class="demo" data-demo="logbranch" data-title="Choosing where to cut">A branch on the plane cut along a ray at angle \(\varphi\) takes \(\theta \in (\varphi - 2\pi, \varphi)\). Turn the cut: the function changes only in the region the ray sweeps over. The values on the two sides of the cut differ by the factor \(e^{2\pi i\alpha}\) for \(z^\alpha\), and by \(2\pi\) for the argument. With \(\alpha\) an integer the cut is invisible.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Roots of non-vanishing functions.</b> On a simply connected region, a nowhere-zero holomorphic \(f\) has a holomorphic square root.</summary><div class="sol">
<p>Write \(f = e^g\) and take \(h = e^{g/2}\). Then \(h^2 = f\). The same gives \(n\)-th roots. This is the step in the proof of the Riemann mapping theorem (<a href="#c8-riemann">Section 8.4</a>) where simple connectivity is used: to open up a region that omits a point \(\alpha\), one takes \(\sqrt{z - \alpha}\) on it.</p>
</div></details>

<details class="ex"><summary><b>A caution.</b> \(\log(z_1z_2) \neq \log z_1 + \log z_2\) in general.</summary><div class="sol">
<p>With the principal branch and \(z_1 = z_2 = e^{2\pi i/3}\): \(\log z_1 + \log z_2 = \tfrac{4\pi i}{3}\), but \(z_1z_2 = e^{4\pi i/3} = e^{-2\pi i/3}\) has principal logarithm \(-\tfrac{2\pi i}{3}\). The identity holds modulo \(2\pi i\), and exactly when the arguments add without leaving \((-\pi, \pi)\). The same care is needed with \((z_1z_2)^\alpha\).</p>
</div></details>

<details class="ex" open><summary><b>A branch chosen to fit the contour.</b> \(\displaystyle\int_0^\infty\frac{\log x}{x^2 + a^2}\,dx = \frac{\pi}{2a}\log a\) for \(a > 0\). <span class="src">Exercise 10</span></summary><div class="sol">
<p>Use the indented semicircle and the branch with \(-\tfrac\pi2 < \theta < \tfrac{3\pi}{2}\), whose cut points straight down, away from the contour. On the positive axis \(\log z = \log x\), and on the negative axis \(\log z = \log|x| + i\pi\). The two segments together give \(2I + i\pi\int_0^\infty\frac{dx}{x^2 + a^2}\). The pole inside is \(ia\), with residue \(\dfrac{\log a + i\pi/2}{2ia}\). Both arcs vanish in the limit (they are \(O(\eps|\log\eps|)\) and \(O(\log R/R)\)). So
\[ 2I + i\pi\cdot\frac{\pi}{2a} = \frac{\pi}{a}\Big(\log a + \frac{i\pi}{2}\Big), \]
and the real parts give the result. The imaginary parts confirm \(\int_0^\infty\frac{dx}{x^2 + a^2} = \frac{\pi}{2a}\) for free.</p>
<div class="demo" data-demo="logint" data-title="Indented semicircle with a downward cut"></div>
</div></details>

<details class="ex"><summary><b>A logarithm that integrates to zero.</b> \(\displaystyle\int_0^1\log(\sin\pi x)\,dx = -\log 2\). <span class="src">Exercise 9</span></summary><div class="sol">
<p>In the half-strip \(0 < \re z < 1\), \(\im z > 0\), we have \(|e^{2\pi i z}| < 1\), so \(1 - e^{2\pi i z}\) lies in the disc of radius 1 about 1 and \(f(z) = \log(1 - e^{2\pi i z})\) is holomorphic there with the principal branch. Integrate \(f\) around the rectangle with vertices \(0, 1, 1 + iY, iY\), indented at \(0\) and \(1\). The vertical sides cancel by periodicity, the top tends to \(0\) since \(f(z) \to 0\) as \(\im z \to \infty\), and the indentations vanish because \(\eps\log\eps \to 0\). So \(\int_0^1\log(1 - e^{2\pi i x})\,dx = 0\). Taking real parts, with \(|1 - e^{2\pi i x}| = 2\sin\pi x\), gives \(\int_0^1\log(2\sin\pi x)\,dx = 0\).</p>
</div></details>

<details class="ex"><summary><b>The argument principle is a statement about the logarithm.</b></summary><div class="sol">
<p>Along a closed curve \(\gamma\) avoiding the zeros and poles of \(f\), a continuous choice of \(\log f(\gamma(t))\) has derivative \(\frac{f'}{f}\gamma'\). So \(\int_\gamma f'/f\) is the total change of \(\log f\) around the curve: its real part \(\log|f|\) returns to the start, and its imaginary part changes by \(2\pi\) times the winding number of \(f \circ \gamma\) about \(0\). A single-valued \(\log f\) exists on a region exactly when that integral vanishes on every closed curve, which Theorem 6.2 guarantees when the region is simply connected and \(f\) has no zeros.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>A logarithm is an integral of \(dw/w\), and it exists on any region where that integral is path independent. When a contour integral involves \(\log z\) or \(z^\alpha\), place the cut where the contour does not go, and record what the branch equals on each piece.</p>
</div>`
  });

  CA.demo('logwalk', box => {
    box.tries([
      { label: 'Walk once around 0', note: 'log z ended 2πi higher than it started, in the next strip. The principal value snapped back at the cut.', go: a => { const r = Math.max(0.5, Math.min(1.8, C.abs(hz.z))), t0 = C.arg(hz.z); return a.path(hz, e => C.polar(r, t0 + TAU * e), 5); } },
      { label: 'Walk back', note: 'Going round the other way undoes it. The value depends on the net number of turns.', go: a => { const r = Math.max(0.5, Math.min(1.8, C.abs(hz.z))), t0 = C.arg(hz.z); return a.path(hz, e => C.polar(r, t0 - TAU * e), 5); } },
      { label: 'A loop that misses 0', note: 'A loop that does not enclose the origin brings log z back to where it began.', go: a => a.path(hz, e => C.add([1.2, 0.2], C.polar(0.5, TAU * e)), 4) }
    ]);
    const P = box.plane({ span: 2.3, label: 'z-plane: drag z around 0' });
    const Q = box.plane({ span: 8, center: [-0.5, 0], label: 'log z, continued along your path' });
    const start = [1.5, 0.4];
    const keep = z => { const a = C.abs(z); return a < 0.15 ? C.polar(0.15, C.arg(z)) : z; };
    const hz = P.handle({ z: start.slice(), c: 'p1', label: 'z', constrain: keep });
    let theta, trail, ztrail;
    const reset = () => { hz.z = start.slice(); theta = C.arg(start); trail = [[Math.log(C.abs(start)), theta]]; ztrail = [start.slice()]; };
    reset();
    hz.onMove = z => {
      let d = C.arg(z) - theta; d -= TAU * Math.round(d / TAU); theta += d;
      trail.push([Math.log(C.abs(z)), theta]); ztrail.push(z.slice());
      if (trail.length > 4000) { trail.shift(); ztrail.shift(); }
    };
    const alpha = box.slider('α', { min: 0.1, max: 2, step: 0.05, value: 0.5 });
    box.button('Reset the path', reset).classList.add('ghost');
    box.draw = () => {
      const z = hz.z, L = [Math.log(C.abs(z)), theta], pr = C.log(z), k = Math.round((theta - pr[1]) / TAU), a = alpha.value;
      const pw = C.exp(C.sc(L, a)), pw0 = C.exp(C.sc(pr, a));
      P.begin();
      P.circle([0, 0], 1, { c: 'plot-axis', dash: [4, 4], w: 1 });
      P.seg([-9, 0], [0, 0], { c: 'p4', w: 3 });
      P.poly(ztrail, { c: 'p1', w: 1.3, alpha: 0.55 });
      P.dot([0, 0], { c: 'p4', r: 4 });
      P.dot(pw0, { c: 'p3', hollow: true, r: 5 }).dot(pw, { c: 'p3', r: 5, label: 'z^α' });
      P.end();
      Q.begin();
      for (let j = -3; j <= 2; j++) Q.seg([-99, (2 * j + 1) * PI], [99, (2 * j + 1) * PI], { c: 'p4', w: 1.2, dash: [5, 4] });
      Q.poly(trail, { c: 'p1', w: 1.6 });
      Q.dot(pr, { c: 'p2', hollow: true, r: 5, label: 'Log z', dy: 16 });
      Q.dot(L, { c: 'p1', r: 5.5, label: 'log z' });
      Q.end();
      box.say('continued: log z = <span class="c1">' + fz(L, 3) + '</span> &nbsp; principal: Log z = <span class="c2">' + fz(pr, 3) + '</span> &nbsp; difference = <b>' + k + ' · 2π<i>i</i></b> (net loops around 0)' +
        '<br>z<sup>α</sup> continued = <span class="c3">' + fz(pw, 3) + '</span> &nbsp; principal value = ' + fz(pw0, 3) + ' &nbsp; ratio = e<sup>2π<i>i</i>αk</sup> = ' + fz(C.polar(1, TAU * a * k), 3) +
        '<br>The gold ray is the cut of the principal branch; the dashed lines on the right are the heights (2j + 1)π separating one branch from the next.');
    };
  });

  CA.demo('logbranch', box => {
    box.tries([
      { label: 'Turn the cut', note: 'The function changes only where the ray has swept. The jump always sits on the ray.', go: async a => { await a.slide(phi, 180, 0.6); await a.slide(phi, -90, 4.5); } },
      { label: 'Make α an integer', note: 'For α = 1 or 2 the jump factor e^{2πiα} is 1 and the cut disappears.', go: async a => { a.pick(what, 'pow'); await a.slide(alpha, 2, 3); } },
      { label: 'Show the argument', note: 'θ itself climbs by 2π around the origin and has to drop somewhere: on the cut.', go: a => { a.pick(what, 'arg'); } }
    ]);
    const P = box.plane({ span: 2.2, ratio: 0.72, label: 'the plane cut along a ray from 0' });
    const what = box.select('show', [['pow', 'phase of z^α'], ['arg', 'the argument θ = Im log z']], 'pow');
    const phi = box.slider('direction of the cut φ', { min: -180, max: 180, step: 1, value: 180, fmt: v => v + '°' });
    const alpha = box.slider('α', { min: -1, max: 2, step: 0.05, value: 0.5 });
    box.draw = () => {
      const c = phi.value * PI / 180, a = alpha.value, rot = c - PI, cr = Math.cos(rot), sr = Math.sin(rot);
      const th = (x, y) => Math.atan2(y * cr - x * sr, x * cr + y * sr) + rot;
      P.begin({ grid: false });
      if (what.value === 'pow') P.domain(z => { const m = Math.hypot(z[0], z[1]); if (m === 0) return [0, 0]; const t = a * th(z[0], z[1]), r = Math.pow(m, a); return [r * Math.cos(t), r * Math.sin(t)]; }, { res: 2 });
      else P.heat((x, y) => th(x, y), { res: 2, lo: c - TAU, hi: c, bands: 12 });
      P.grid({ axesOnly: true, axisColor: CA.WHITE });
      P.seg([0, 0], C.polar(9, c), { c: '#fff', w: 3.5 });
      P.end();
      const jump = 2 * Math.abs(Math.sin(PI * a));
      box.say('branch with θ ∈ (' + deg(c - TAU) + ', ' + deg(c) + ') &nbsp; ' + (what.value === 'pow' ?
        'across the cut z<sup>α</sup> is multiplied by e<sup>2π<i>i</i>α</sup>: |1 − e<sup>2π<i>i</i>α</sup>| = <b>' + fmt(jump, 3) + '</b>' + (jump < 1e-9 ? ' <span class="ok">no jump: α is an integer</span>' : '') :
        'across the cut θ jumps by 2π, from the blue end of the scale to the red end. Everywhere else it is harmonic and smooth.'));
    };
  });

  CA.demo('logint', box => CA.pieces(box, {
    target: v => [PI / v.a * Math.log(v.a), PI * PI / (2 * v.a)],
    tries: par => [
      { label: 'Grow R', note: 'The gold arc arrow shrinks only like (log R)/R, so the total approaches the ring slowly.', go: a => a.slide(par.R, 200, 4) },
      { label: 'Shrink ε', note: 'The small red arc contributes about ε·log ε, which fades quickly.', go: a => a.slide(par.e, 0.005, 2.5) }
    ],
    view: { center: [0, 5.6], span: 12.6, ratio: 0.55, label: 'indented semicircle for log z / (z² + a²), branch −π/2 < θ < 3π/2' },
    viewOf: v => ({ center: [0, 0.62 * v.R], span: 1.4 * v.R }),
    params: [{ key: 'a', label: 'a', min: 0.5, max: 2.5, step: 0.05, value: 2 }, { key: 'R', label: 'R', min: 4, max: 200, step: 1, value: 40 }, { key: 'e', label: 'ε', min: 0.005, max: 0.4, step: 0.005, value: 0.05, fmt: v => CA.fmt(v, 3) }],
    f: v => z => { let t = Math.atan2(z[1], z[0]); if (t < -PI / 2) t += TAU; return C.div([Math.log(C.abs(z)), t], C.add(C.mul(z, z), [v.a * v.a, 0])); },
    pieces: v => [
      { name: 'negative axis, −R → −ε', c: 'p2', z: t => [-v.R + (v.R - v.e) * t, 0], note: 'log z = log|x| + iπ here' },
      { name: 'small arc, clockwise', c: 'p1', z: t => C.polar(v.e, PI * (1 - t)), note: '→ 0 like ε|log ε|' },
      { name: 'positive axis, ε → R', c: 'p2', z: t => [v.e + (v.R - v.e) * t, 0], note: 'log z = log x here' },
      { name: 'big arc', c: 'p4', z: t => C.polar(v.R, PI * t), note: '→ 0 like (log R)/R, slowly' }],
    marks: v => [{ z: [0, v.a], label: 'pole ia', c: 'p1' }],
    totalNote: v => '= (π/a)(log a + iπ/2) = ' + fz([PI / v.a * Math.log(v.a), PI * PI / (2 * v.a)], 4),
    summary: (v, I) => { const s = C.add(I[0], I[2]); return 'real part of the two axis segments ÷ 2 = <b>' + fmt(s[0] / 2, 4) + '</b> &nbsp;→&nbsp; (π/2a) log a = <b>' + fmt(PI / (2 * v.a) * Math.log(v.a), 4) + '</b> &nbsp; (the arcs still carry ' + fz(C.add(I[1], I[3]), 3) + ' at this R and ε)'; }
  }));

  /* ------------------------------------------------------------------ 3.7 */
  CA.section('c3', {
    id: 'c3-fourier', num: '3.7', title: 'Fourier series and harmonic functions', ref: '§7 Fourier series and harmonic functions', page: 101,
    blurb: 'Taylor coefficients are Fourier coefficients on a circle. The mean-value property.',
    html: String.raw`
<p class="lede">Restrict a holomorphic function to a circle and it becomes a periodic function of the angle. Its Fourier series is then visible at once from the power series, and one fact stands out: there are no negative frequencies.</p>

<div class="thm" data-label="Theorem 7.1 and Corollaries 7.2, 7.3">
<p>Let \(f(z) = \sum_{n \ge 0}a_n(z - z_0)^n\) in the disc \(D_R(z_0)\). Then for \(0 < r < R\),
\[ a_n = \frac{1}{2\pi r^n}\int_0^{2\pi}f(z_0 + re^{i\theta})e^{-in\theta}\,d\theta \quad (n \ge 0), \qquad 0 = \int_0^{2\pi}f(z_0 + re^{i\theta})e^{-in\theta}\,d\theta \quad (n < 0). \]</p>
<p><b>Mean-value property.</b> \(\displaystyle f(z_0) = \frac{1}{2\pi}\int_0^{2\pi}f(z_0 + re^{i\theta})\,d\theta\), and taking real parts the same holds for \(u = \re f\). Since every harmonic function on a disc is the real part of a holomorphic function, <b>harmonic functions have the mean-value property</b>.</p>
</div>

<div class="idea" data-label="Why it is true">
<p>It is the Cauchy formula for the \(n\)-th derivative, \(a_n = \frac{1}{2\pi i}\int_\gamma\frac{f(\zeta)}{(\zeta - z_0)^{n+1}}\dzeta\), written with \(\zeta = z_0 + re^{i\theta}\). For \(n < 0\) the integrand \(f(\zeta)(\zeta - z_0)^{|n| - 1}\) is holomorphic and Cauchy's theorem gives \(0\). Equivalently, \(f(z_0 + re^{i\theta}) = \sum_{n \ge 0}a_nr^ne^{in\theta}\) is a Fourier series with coefficients \(a_nr^n\).</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="meanvalue" data-title="Averages on circles, and the one-sided spectrum">Left: \(u = \re f\) as a temperature map with a movable circle. Right: the sizes of the Fourier coefficients \(c_n\) of \(f\) around that circle. For holomorphic \(f\) the red side (\(n < 0\)) is empty and the average of \(u\) equals \(u\) at the centre. For \(\conj z^2 + z\) the function is not holomorphic, so negative frequencies appear, but its real part is still harmonic and the mean-value property survives. For \(|z|^2\) the real part is not harmonic and the average overshoots by exactly \(r^2\).</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Parseval gives a sharper Cauchy inequality.</b></summary><div class="sol">
<p>Since \(f(re^{i\theta}) = \sum a_nr^ne^{in\theta}\), Parseval's identity reads
\[ \frac{1}{2\pi}\int_0^{2\pi}|f(re^{i\theta})|^2d\theta = \sum_{n \ge 0}|a_n|^2r^{2n} . \]
The left side is at most \(M(r)^2\), so \(\sum|a_n|^2r^{2n} \le M(r)^2\): all coefficients are controlled at once, where Cauchy's inequality controls one at a time. If \(|f|\) attains its maximum over the disc at the centre, then \(|a_0|^2 = M^2 \ge |a_0|^2 + \sum_{n \ge 1}|a_n|^2r^{2n}\), so \(f\) is constant: the maximum modulus principle again.</p>
</div></details>

<details class="ex"><summary><b>An integral by the mean-value property.</b> \(\displaystyle\int_0^{2\pi}\log|1 - ae^{i\theta}|\,d\theta = 0\) for \(|a| < 1\). <span class="src">Exercise 11</span></summary><div class="sol">
<p>For \(|z| \le 1\), \(1 - az\) lies in the right half-plane, so \(g(z) = \log(1 - az)\) is holomorphic on a neighbourhood of the closed disc (principal branch, or <a href="#c3-log">Theorem 6.2</a>). Its real part is \(\log|1 - az|\). By the mean-value property the average over the unit circle is the value at the centre, \(\log 1 = 0\). For \(|a| = 1\) the integrand has an integrable logarithmic singularity and the result persists by letting \(|a| \to 1\).</p>
</div></details>

<details class="ex"><summary><b>Maximum principle for harmonic functions.</b> <span class="src">Exercise 19</span></summary><div class="sol">
<p>If a harmonic \(u\) attains a maximum \(M\) at \(z_0\), then on every small circle around \(z_0\) the average of \(u\) is \(M\) while \(u \le M\). So \(u = M\) on those circles, hence on a disc. The set where \(u = M\) is therefore open, and it is closed by continuity, so on a region \(u \equiv M\). Alternatively, near \(z_0\) write \(u = \re f\): if \(f\) is not constant its image is open and contains points with larger real part.</p>
</div></details>

<details class="ex"><summary><b>Mean square controls the supremum.</b> \(\displaystyle\sup_{D_s(z_0)}|f| \le C\|f\|_{L^2(D_r(z_0))}\) for \(s < r\). <span class="src">Exercise 20</span></summary><div class="sol">
<p>Multiply the mean-value identity by \(\rho\,d\rho\) and integrate: \(f(z) = \dfrac{1}{\pi\rho_0^2}\iint_{D_{\rho_0}(z)}f\,dx\,dy\), the average over a disc. For \(z \in D_s(z_0)\) take \(\rho_0 = r - s\) and apply Cauchy–Schwarz: \(|f(z)| \le \dfrac{1}{\sqrt\pi(r - s)}\|f\|_{L^2}\). So a sequence of holomorphic functions that is Cauchy in mean square is uniformly Cauchy on compact sets, and its limit is holomorphic. Averaging is what makes holomorphic functions so stable under weak forms of convergence.</p>
</div></details>

<details class="ex"><summary><b>From the mean value to the Poisson integral.</b> <span class="src">Exercises 11 and 12, Chapter 2</span></summary><div class="sol">
<p>The mean-value property recovers the value at the centre from the boundary values. To recover the value at another point \(z\) of the disc, move \(z\) to the centre by a disc automorphism, or equivalently add to the Cauchy formula the vanishing integral with \(z\) replaced by its reflection \(R^2/\conj z\). The result is
\[ u(re^{i\theta}) = \frac{1}{2\pi}\int_0^{2\pi}P_r(\theta - \varphi)\,u(e^{i\varphi})\,d\varphi, \qquad P_r(\theta) = \frac{1 - r^2}{1 - 2r\cos\theta + r^2}, \]
which solves the Dirichlet problem in the disc. <a href="#c8-dirichlet">Section 8.2</a> transplants it to other regions by conformal maps.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>The value of a holomorphic or harmonic function at a point is an average of its values nearby. Anything proved by averaging, such as maximum principles, bounds by integrals, and convergence, comes from this.</p>
</div>`
  });

  CA.demo('meanvalue', box => {
    box.tries([
      { label: 'Grow the circle', note: 'The average does not move, however large the circle, as long as f stays holomorphic inside.', go: async a => { a.pick(sel, 'z2'); await a.move(hr, [2.3, 0.3], 3); } },
      { label: 'Harmonic, not holomorphic', note: 'For z̄² + z red bars appear at negative n, yet the average still equals the centre value: the real part is harmonic.', go: a => { a.pick(sel, 'mix'); } },
      { label: 'Not harmonic', note: 'For |z|² the average exceeds the centre value by exactly r².', go: a => { a.pick(sel, 'abs2'); } }
    ]);
    const P = box.plane({ span: 2.4, label: 'u = Re f as a temperature map; drag the circle' });
    const ch = box.chart({ ratio: 1, label: 'sizes of the Fourier coefficients c_n on the circle' });
    const F = {
      z2: ['z² (holomorphic)', z => C.mul(z, z)], exp: ['eᶻ (holomorphic)', C.exp], inv: ['1/(z − 3) (holomorphic here)', z => C.inv(C.sub(z, [3, 0]))],
      mix: ['z̄² + z (real part harmonic)', z => C.add(C.conj(C.mul(z, z)), z)], abs2: ['|z|² (real part not harmonic)', z => [C.abs2(z), 0]]
    };
    const sel = box.select('f(z)', Object.keys(F).map(k => [k, F[k][0]]), 'z2');
    const hc = P.handle({ z: [0.4, 0.3], c: 'p3', label: 'z₀' });
    const hr = P.handle({ z: [1.5, 0.3], c: 'p5', label: 'radius' });
    box.draw = () => {
      const f = F[sel.value][1], c = hc.z, r = Math.max(0.05, C.dist(hc.z, hr.z));
      let lo = Infinity, hi = -Infinity;
      for (let i = 0; i <= 24; i++) for (let j = 0; j <= 24; j++) { const v = f([-2.4 + 4.8 * i / 24, -2.4 + 4.8 * j / 24])[0]; if (v < lo) lo = v; if (v > hi) hi = v; }
      P.begin({ grid: false }).heat((x, y) => f([x, y])[0], { res: 2, lo, hi, bands: 14 });
      P.grid({ axesOnly: true, axisColor: 'rgba(0,0,0,.45)' });
      P.circle(c, r, { c: '#111', w: 2.4 });
      P.end();
      const N = 256, K = 7, vals = [];
      let avg = 0;
      for (let k = 0; k < N; k++) { const v = f(C.add(c, C.polar(r, TAU * k / N))); vals.push(v); avg += v[0] / N; }
      const neg = [], pos = [];
      let mneg = 0, mx = 0;
      for (let n = -K; n <= K; n++) {
        let sr = 0, si = 0;
        for (let k = 0; k < N; k++) { const th = -TAU * k * n / N, cs = Math.cos(th), sn = Math.sin(th); sr += vals[k][0] * cs - vals[k][1] * sn; si += vals[k][0] * sn + vals[k][1] * cs; }
        const m = Math.hypot(sr, si) / N;
        (n < 0 ? neg : pos).push([n, m]); mx = Math.max(mx, m); if (n < 0) mneg = Math.max(mneg, m);
      }
      ch.begin({ x0: -K - 0.6, x1: K + 0.6, y0: 0, y1: mx * 1.12 || 1, xlabel: 'n', xint: true });
      ch.bars(neg, { c: 'p1' }).bars(pos, { c: 'p2' });
      ch.legend([{ c: 'p1', text: 'n < 0', bar: true }, { c: 'p2', text: 'n ≥ 0: c_n = aₙ rⁿ', bar: true }]);
      ch.end();
      const u0 = f(c)[0];
      box.say('average of u over the circle = <b>' + fmt(avg, 4) + '</b> &nbsp; u(z₀) = <b>' + fmt(u0, 4) + '</b> &nbsp; ' + (Math.abs(avg - u0) < 1e-6 ? '<span class="ok">equal</span>' : '<span class="no">different by ' + fmt(avg - u0, 4) + '</span>') +
        '<br>largest coefficient with n < 0: <b>' + CA.fsci(mneg < 1e-12 ? 0 : mneg) + '</b> ' + (mneg < 1e-9 ? '<span class="ok">(none: f is holomorphic on the disc)</span>' : '<span class="no">(f is not holomorphic)</span>'));
    };
  });
})();
