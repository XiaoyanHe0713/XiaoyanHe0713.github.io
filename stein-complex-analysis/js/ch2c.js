/* Chapter 2, part C: Morera and sequences, Schwarz reflection, Runge */
(function () {
  'use strict';
  const CA = window.CA, C = CA.C, TAU = CA.TAU, fmt = CA.fmt;
  const WHITE = CA.WHITE;

  /* ------------------------------------------------------------------ 2.5 */
  CA.section('c2', {
    id: 'c2-sequences', num: '2.5', title: 'Morera, sequences, and functions defined by integrals', ref: '§5.1 Morera’s theorem, §5.2 Sequences of holomorphic functions, §5.3 Holomorphic functions defined in terms of integrals', page: 53,
    blurb: 'A converse to Cauchy, and why uniform limits and parameter integrals stay holomorphic.',
    html: String.raw`
<p class="lede">Cauchy's theorem has a converse, and the converse is a practical tool: to show a function is holomorphic you do not need to differentiate it, you only need its integrals around triangles to vanish. Limits and integrals pass through that test easily.</p>

<div class="thm" data-label="Theorems 5.1 to 5.4">
<p><b>Morera.</b> If \(f\) is continuous in an open disc \(D\) and \(\int_T f(z)\dz = 0\) for every triangle \(T\) in \(D\), then \(f\) is holomorphic.</p>
<p><b>Uniform limits.</b> If \(f_n\) are holomorphic in \(\Om\) and \(f_n \to f\) uniformly on every compact subset of \(\Om\), then \(f\) is holomorphic in \(\Om\). Moreover \(f_n' \to f'\) uniformly on compact subsets.</p>
<p><b>Integrals with a parameter.</b> If \(F(z, s)\) is continuous on \(\Om \times [0, 1]\) and holomorphic in \(z\) for each \(s\), then \(f(z) = \int_0^1 F(z, s)\,ds\) is holomorphic in \(\Om\).</p>
</div>

<div class="idea" data-label="Why it is true">
<p><b>Morera.</b> The construction of <a href="#c2-primitives">Section 2.2</a> only used that triangle integrals vanish, so it produces \(F\) with \(F' = f\). Then \(F\) is holomorphic, hence infinitely differentiable, hence \(f = F'\) is holomorphic.</p>
<p><b>Limits.</b> For a triangle \(T\) in a disc inside \(\Om\): \(\int_T f_n = 0\) by Goursat, and \(\int_T f_n \to \int_T f\) by uniform convergence on \(T\). So \(\int_T f = 0\) and Morera applies.</p>
<p><b>Derivatives.</b> If \(\Om_\delta\) is the set of points at distance more than \(\delta\) from the complement of \(\Om\), Cauchy's formula for the derivative on circles of radius \(\delta\) gives \(\sup_{\Om_\delta}|G'| \le \frac1\delta\sup_\Om|G|\). Apply it to \(G = f_n - f\).</p>
<p><b>Parameter integrals.</b> The Riemann sums \(f_n(z) = \frac1n\sum_{k=1}^n F(z, k/n)\) are holomorphic and converge uniformly on closed discs, by uniform continuity of \(F\) on compact sets.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="riemannsum" data-title="A holomorphic function assembled from Riemann sums">Take \(F(z, s) = e^{zs}\). The Riemann sums \(f_N(z) = \frac1N\sum_{k=1}^N e^{zk/N}\) are entire, and they converge to \(\int_0^1 e^{zs}ds = (e^z - 1)/z\), which is therefore entire too, including at \(z = 0\) where the formula has a removable singularity. The error is uniform on each disc but grows with the radius: convergence is uniform on compact sets and not on \(\C\).</div>

<div class="demo" data-demo="weier" data-title="Why real polynomial approximation can break smoothness and complex cannot">The polynomials \(S_N(x) = \sum_{k \le N} c_k(1 - x^2)^k\), from the binomial series of \(\sqrt{1 - t}\), converge uniformly on \([-1, 1]\) to \(|x| = \sqrt{x^2}\), which has a corner. In the plane the same polynomials converge exactly on the figure-eight \(|1 - z^2| \le 1\). Inside the right lobe the limit is \(z\), inside the left lobe it is \(-z\): holomorphic in each open lobe, as the theorem demands. The corner of \(|x|\) sits at the pinch point, where no neighbourhood lies in the region of convergence.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Series of holomorphic functions.</b> \(\zeta(s) = \sum_{n \ge 1} n^{-s}\) is holomorphic in \(\re s > 1\).</summary><div class="sol">
<p>Each term \(n^{-s} = e^{-s\log n}\) is entire and \(|n^{-s}| = n^{-\re s}\). On \(\re s \ge 1 + \delta\) the series is dominated by \(\sum n^{-1-\delta}\), so it converges uniformly there, and every compact subset of the half-plane lies in such a set. By the limit theorem \(\zeta\) is holomorphic and \(\zeta'(s) = -\sum (\log n)\,n^{-s}\). The same Weierstrass M-test pattern defines \(\wp\), theta functions and infinite products later in the book.</p>
</div></details>

<details class="ex"><summary><b>An improper parameter integral.</b> \(\Gamma(s) = \int_0^\infty e^{-t}t^{s-1}\,dt\) is holomorphic in \(\re s > 0\).</summary><div class="sol">
<p>For \(\eps > 0\) the truncated integral \(F_\eps(s) = \int_\eps^{1/\eps}e^{-t}t^{s-1}dt\) is holomorphic by the parameter-integral theorem (after rescaling the interval to \([0, 1]\)). On a strip \(\delta \le \re s \le M\), \(|\Gamma(s) - F_\eps(s)| \le \int_0^\eps t^{\delta - 1}dt + \int_{1/\eps}^\infty e^{-t}t^{M-1}dt \to 0\) uniformly. So \(\Gamma\) is a locally uniform limit of holomorphic functions. Truncate, apply Theorem 5.4, then pass to the limit with Theorem 5.2: this two-step pattern handles every improper integral in Chapters 4 to 7.</p>
</div></details>

<details class="ex"><summary><b>Morera removes a line.</b> If \(f\) is continuous on an open set \(\Om\) and holomorphic off the real axis, it is holomorphic on \(\Om\).</summary><div class="sol">
<p>Check triangles. One that misses the axis integrates to \(0\) by Goursat. One with an edge on the axis is the limit of the triangle pushed off the axis by \(\eps\), and the integrals converge by uniform continuity. One that crosses the axis is cut into pieces of the previous kinds. This is the symmetry principle of <a href="#c2-reflection">the next section</a>, and the reason continuity across a curve is enough to glue holomorphic functions.</p>
</div></details>

<details class="ex"><summary><b>Weierstrass's approximation theorem fails in the disc.</b> Can every continuous function on \(\overline{\D}\) be uniformly approximated by polynomials in \(z\)? <span class="src">Exercise 10</span></summary><div class="sol">
<p>No. A uniform limit of polynomials on the closed disc is holomorphic in the open disc. So \(\conj z\), or any continuous function that is not holomorphic inside, cannot be approximated. A direct check for \(\conj z\): \(\int_{|z| = 1}p(z)\dz = 0\) for every polynomial, while \(\int_{|z| = 1}\conj z\dz = 2\pi i\), so \(\sup|p - \conj z| \ge 1\). The functions that can be approximated are exactly those continuous on the closed disc and holomorphic inside.</p>
</div></details>

<details class="ex"><summary><b>Interior control of derivatives.</b> The estimate \(\sup_{\Om_\delta}|G'| \le \delta^{-1}\sup_\Om|G|\) is the seed of Montel's theorem.</summary><div class="sol">
<p>For a family of holomorphic functions bounded by \(M\) on \(\Om\), every member has \(|f'| \le M/\delta\) on \(\Om_\delta\), so the family is uniformly Lipschitz, hence equicontinuous, on each compact subset. Arzelà–Ascoli then extracts convergent subsequences. This is how <a href="#c8-riemann">Section 8.4</a> produces the Riemann map as a limit. Nothing of the sort holds for real-differentiable functions: \(\sin(nx)\) is bounded by \(1\) with unbounded derivatives.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>To prove holomorphy of something defined by a limit, a series or an integral, do not differentiate it. Show the convergence is uniform on compact sets and quote Theorem 5.2, or check triangles and quote Morera.</p>
</div>`
  });

  CA.demo('riemannsum', box => {
    box.tries([
      { label: 'Refine the sum', note: 'The two portraits become indistinguishable on the disc, and the error falls like 1/N.', go: a => a.slide(N, 40, 3.5) },
      { label: 'Widen the disc', note: 'On a larger disc the same N does worse: the convergence is uniform on each compact set, not on the plane.', go: a => a.slide(rho, 8, 2.5) }
    ]);
    const P = box.plane({ span: 8, label: 'Riemann sum f_N(z)' });
    const Q = box.plane({ span: 8, label: 'the limit (eᶻ − 1)/z' });
    const N = box.slider('N', { min: 1, max: 40, step: 1, value: 6 });
    const rho = box.slider('radius ρ for the error', { min: 1, max: 8, step: 0.5, value: 4 });
    const lim = z => C.abs(z) < 1e-6 ? [1, 0] : C.div(C.sub(C.exp(z), [1, 0]), z);
    box.draw = () => {
      const n = N.value;
      const fN = z => { let sr = 0, si = 0; for (let k = 1; k <= n; k++) { const e = Math.exp(z[0] * k / n), a = z[1] * k / n; sr += e * Math.cos(a); si += e * Math.sin(a); } return [sr / n, si / n]; };
      [[P, fN], [Q, lim]].forEach(([pl, f]) => {
        pl.begin({ grid: false }).domain(f, { res: 2 });
        pl.grid({ axesOnly: true, axisColor: WHITE });
        pl.circle([0, 0], rho.value, { c: '#fff', w: 1.6, dash: [6, 5] });
        pl.end();
      });
      let err = 0;
      for (let k = 0; k < 240; k++) { const z = C.polar(rho.value, TAU * k / 240); err = Math.max(err, C.dist(fN(z), lim(z))); }
      box.say('largest error on the disc |z| ≤ ' + rho.value + ': <b>' + CA.fsci(err) + '</b> &nbsp; (it is attained on the dashed circle). Raise N and it falls like 1/N. Raise ρ and it grows: uniform on compact sets only.');
    };
  });

  CA.demo('weier', box => {
    box.tries([
      { label: 'Raise N to 80', note: 'On the real line the corner sharpens. In the plane the polynomial settles inside the two lobes and blows up outside them.', go: a => a.slide(N, 80, 4) },
      { label: 'Back to N = 2', note: 'A parabola: smooth everywhere, and far from |x| near 0.', go: a => a.slide(N, 2, 1.8) }
    ]);
    const ch = box.chart({ ratio: 0.8, label: 'on the real line: S_N(x) and |x|' });
    const P = box.plane({ span: 1.7, ratio: 0.8, label: 'in the plane: phase of S_N(z), and the curve |1 − z²| = 1' });
    const N = box.slider('N', { min: 1, max: 80, step: 1, value: 12 });
    const co = [1];
    for (let k = 1; k <= 80; k++) co.push(co[k - 1] * (2 * k - 3) / (2 * k));
    box.draw = () => {
      const n = N.value;
      const S = z => { const t = C.sub([1, 0], C.mul(z, z)); let re = 0, im = 0; for (let k = n; k >= 0; k--) { const u = re * t[0] - im * t[1] + co[k]; im = re * t[1] + im * t[0]; re = u; } return [re, im]; };
      const pts = [], abs = [];
      for (let i = 0; i <= 260; i++) { const x = -1.3 + 2.6 * i / 260; pts.push([x, S([x, 0])[0]]); abs.push([x, Math.abs(x)]); }
      ch.begin({ x0: -1.3, x1: 1.3, y0: -0.2, y1: 1.5, xlabel: 'x' });
      ch.line(abs, { c: 'p1', w: 1.5, dash: [5, 4] }).line(pts, { c: 'p2', w: 2.2 });
      ch.legend([{ c: 'p2', text: 'S_N(x)' }, { c: 'p1', text: '|x|' }]);
      ch.end();
      P.begin({ grid: false }).domain(S, { res: 2 });
      P.grid({ axesOnly: true, axisColor: WHITE });
      const lobe = [];
      for (let k = 0; k <= 200; k++) lobe.push(C.sqrt(C.sub([1, 0], C.polar(1, TAU * k / 200))));
      P.poly(lobe, { c: '#fff', w: 2 }).poly(lobe.map(C.neg), { c: '#fff', w: 2 });
      P.end();
      const e1 = C.dist(S([0.7, 0.2]), [0.7, 0.2]), e2 = C.dist(S([-0.7, 0.2]), [0.7, -0.2]), e3 = C.abs(S([0, 0.6]));
      box.say('at z = 0.7 + 0.2i (right lobe): |S<sub>N</sub>(z) − z| = <b>' + CA.fsci(e1) + '</b> &nbsp; at z = −0.7 + 0.2i (left lobe): |S<sub>N</sub>(z) + z| = <b>' + CA.fsci(e2) + '</b>' +
        '<br>at z = 0.6i (outside both lobes): |S<sub>N</sub>(z)| = <b>' + CA.fsci(e3) + '</b>, which grows without bound. On the real line the largest error is at x = 0: S<sub>N</sub>(0) = ' + fmt(S([0, 0])[0], 4) + '.');
    };
  });

  /* ------------------------------------------------------------------ 2.6 */
  CA.section('c2', {
    id: 'c2-reflection', num: '2.6', title: 'Schwarz reflection principle', ref: '§5.4 Schwarz reflection principle', page: 57,
    blurb: 'Extending a holomorphic function across a boundary segment on which it is real.',
    html: String.raw`
<p class="lede">Let \(\Om\) be an open set symmetric about the real axis, \(\Om^+\) and \(\Om^-\) its upper and lower parts, and \(I = \Om \cap \R\). Reflection gives a way to continue a function from \(\Om^+\) to all of \(\Om\), and it is the cleanest example of analytic continuation in the book.</p>

<div class="thm" data-label="Theorems 5.5 and 5.6">
<p><b>Symmetry principle.</b> If \(f^+\) and \(f^-\) are holomorphic in \(\Om^+\) and \(\Om^-\), extend continuously to \(I\), and agree there, then the function equal to \(f^\pm\) on \(\Om^\pm\) and to their common value on \(I\) is holomorphic on \(\Om\).</p>
<p><b>Schwarz reflection.</b> If \(f\) is holomorphic in \(\Om^+\), extends continuously to \(I\), and is <i>real-valued</i> on \(I\), then
\[ F(z) = \begin{cases} f(z), & z \in \Om^+ \cup I \\ \conj{f(\conj z)}, & z \in \Om^- \end{cases} \]
is holomorphic on all of \(\Om\).</p>
</div>

<div class="idea" data-label="Why it is true">
<p><b>The reflected function is holomorphic.</b> Near \(z_0 \in \Om^-\), expand \(f\) about \(\conj{z_0}\): \(f(w) = \sum a_n(w - \conj{z_0})^n\). Then \(\conj{f(\conj z)} = \sum\conj{a_n}(z - z_0)^n\), a convergent power series. Two conjugations cancel.</p>
<p><b>The seam disappears.</b> On \(I\) the two pieces agree because \(\conj{f(x)} = f(x)\) when \(f(x)\) is real. Continuity across \(I\) plus holomorphy on each side is all Morera needs: a triangle crossing \(I\) is cut along \(I\), and a triangle with a side on \(I\) is a limit of triangles pushed slightly off it.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="reflection" data-title="Glue f to its reflection and look at the seam">The picture shows \(f\) on one side and its reflection on the other. Along the mirror, green marks where the two halves match and red where they jump. For reflection in the real axis the match requires \(f\) real on the axis. Try \(\sqrt z\): it is real on the positive axis only, so the extension works across \((0, \infty)\) and fails across \((-\infty, 0)\). In circle mode the reflection is \(z \mapsto 1/\conj{f(1/\conj z)}\) and the condition becomes \(|f| = 1\) on the circle.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Reflection in a circle, then Liouville.</b> If \(f\) is continuous and non-vanishing on \(\overline{\D}\), holomorphic in \(\D\), and \(|f| = 1\) on the unit circle, then \(f\) is constant. <span class="src">Exercise 15</span></summary><div class="sol">
<p>Define \(F(z) = f(z)\) for \(|z| \le 1\) and \(F(z) = 1/\conj{f(1/\conj z)}\) for \(|z| > 1\). The outside piece is holomorphic (two conjugations, and \(f \neq 0\)), and on \(|z| = 1\) it equals \(1/\conj{f(z)} = f(z)\) because \(|f(z)| = 1\). By the symmetry principle, applied across the circle exactly as across a line, \(F\) is entire. It is bounded: \(|f| \le M\) inside, and outside \(|F| = 1/|f(1/\conj z)| \le 1/m\) where \(m = \min_{\overline{\D}}|f| > 0\). Liouville: \(F\) is constant.</p>
<p>If \(f\) is allowed zeros, the reflected function has poles and the same argument shows \(f\) is a finite Blaschke product. In the demo, the Blaschke examples extend to rational functions with poles at the reflected zeros.</p>
</div></details>

<details class="ex"><summary><b>Symmetry from boundary behaviour.</b> An entire function that is real on the real axis and purely imaginary on the imaginary axis is odd.</summary><div class="sol">
<p>Real on \(\R\) gives \(f(\conj z) = \conj{f(z)}\): both sides are entire and agree on \(\R\). Imaginary on \(i\R\) gives, in the same way, \(f(-\conj z) = -\conj{f(z)}\), since \(z \mapsto -\conj{f(-\conj z)}\) is entire and equals \(f\) on the imaginary axis. Combining, \(f(-z) = -\conj{f(\conj z)} = -f(z)\). Each line of symmetry of the values becomes a functional equation.</p>
</div></details>

<details class="ex"><summary><b>Reflection manufactures periodicity.</b> How the elliptic integral becomes a doubly periodic function.</summary><div class="sol">
<p>In <a href="#c8-polygons">Section 8.5</a> the map \(z \mapsto \int_0^z\frac{d\zeta}{\sqrt{(1 - \zeta^2)(1 - k^2\zeta^2)}}\) sends the upper half-plane to a rectangle, with each piece of the real axis going to a side. Its inverse is real on a side (after rotating), so it reflects across that side into the adjacent rectangle. Reflecting twice in parallel sides is a translation, and the inverse function returns to its original values: it is periodic. Two pairs of sides give two periods.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>When a holomorphic function has real values (or values on a circle) along a straight or circular piece of the boundary, reflect. The extended function lives on a bigger domain, where Liouville, the identity theorem or periodicity can finish the job.</p>
</div>`
  });

  CA.demo('reflection', box => {
    box.tries([
      { label: '√z: half a seam', note: 'Green on the positive axis, where √z is real, and red on the negative axis, where it is imaginary.', go: a => { a.pick(mode, 'line'); f.set('sqrt(z)'); } },
      { label: 'Not real on the axis', note: 'e^{iz} has modulus 1 on the real axis but is not real there: the two halves clash everywhere.', go: a => { a.pick(mode, 'line'); f.set('exp(i z)'); } },
      { label: 'Reflect in the circle', note: 'A Blaschke factor has |f| = 1 on the circle. Its reflection is the same rational function, pole included.', go: a => { a.pick(mode, 'circle'); f.set('(z - 0.5)/(1 - 0.5z)'); } }
    ]);
    const P = box.plane({ span: 3, ratio: 0.7, label: 'f on one side, its reflection on the other' });
    const PRE = [
      ['line', 'sin(z)', 'sin z (real on ℝ)'], ['line', 'z^3 - 2z + 1', 'z³ − 2z + 1 (real coefficients)'], ['line', 'exp(i z)', 'e^{iz} (not real on ℝ)'],
      ['line', 'sqrt(z)', '√z (real on the positive axis only)'], ['line', '1/(z + i)', '1/(z + i) (not real on ℝ)'],
      ['circle', '(z - 0.5)/(1 - 0.5z)', 'Blaschke factor (|f| = 1 on the circle)'], ['circle', 'z^2 (z - 0.4i)/(1 + 0.4i z)', 'Blaschke product of degree 3'],
      ['circle', 'z + 0.3', 'z + 0.3 (|f| ≠ 1 on the circle)'], ['circle', 'exp(z - 1)', 'e^{z−1} (|f| ≠ 1 on the circle)']
    ];
    const mode = box.select('mirror', [['line', 'the real axis'], ['circle', 'the unit circle']], 'line');
    const f = box.formula('f(z) =', 'sin(z)');
    box.select('examples', [['', '— choose —']].concat(PRE.map((p, i) => [String(i), p[2]])), '', v => { if (v !== '') { mode.value = PRE[+v][0]; f.set(PRE[+v][1]); } });
    box.draw = () => {
      const line = mode.value === 'line', g = f.f;
      const G = line ? (z => z[1] >= 0 ? g(z) : C.conj(g(C.conj(z)))) : (z => C.abs2(z) <= 1 ? g(z) : C.inv(C.conj(g(C.inv(C.conj(z))))));
      P.begin({ grid: false }).domain(G, { res: 2 });
      let worst = 0, bad = 0;
      const n = 240, segs = [];
      for (let k = 0; k < n; k++) {
        let a, b, j;
        if (line) { const x0 = -3 + 6 * k / n, x1 = -3 + 6 * (k + 1) / n; a = [x0, 0]; b = [x1, 0]; const v = g([(x0 + x1) / 2, 1e-9]); j = 2 * Math.abs(v[1]); }
        else { const t0 = TAU * k / n, t1 = TAU * (k + 1) / n; a = C.polar(1, t0); b = C.polar(1, t1); const v = g(C.polar(1 - 1e-9, (t0 + t1) / 2)), m = C.abs(v); j = Math.abs(m * m - 1) / m; }
        if (!isFinite(j)) j = 1;
        if (j > 1e-5) bad++;
        worst = Math.max(worst, j);
        segs.push([a, b, j > 1e-5]);
      }
      if (line) P.seg([-3, 0], [3, 0], { c: '#fff', w: 7 }); else P.circle([0, 0], 1, { c: '#fff', w: 7 });
      const ctx = P.ctx;
      segs.forEach(sg => { const p = P.px(sg[0]), q = P.px(sg[1]); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.lineWidth = 3.5; ctx.lineCap = 'butt'; ctx.strokeStyle = CA.col(sg[2] ? 'p1' : 'p3'); ctx.stroke(); });
      P.end();
      box.say('largest jump across the mirror: <b>' + CA.fsci(worst) + '</b> &nbsp; ' + (bad === 0 ? '<span class="ok">Seamless.</span> The glued function is holomorphic across the mirror.' :
        bad === n ? '<span class="no">The two halves disagree everywhere on the mirror.</span> ' + (line ? 'f is not real on the axis.' : '|f| is not 1 on the circle.') :
          '<span class="c4">The halves match on part of the mirror only</span> (green), and the extension is holomorphic across that part.'));
    };
  });

  /* ------------------------------------------------------------------ 2.7 */
  CA.section('c2', {
    id: 'c2-runge', num: '2.7', title: 'Runge’s approximation theorem', ref: '§5.5 Runge’s approximation theorem', page: 60,
    blurb: 'When polynomials can approximate a holomorphic function, and the topological reason when they cannot.',
    html: String.raw`
<p class="lede">On a disc, a holomorphic function is a uniform limit of polynomials: its Taylor sums. On a general compact set \(K\) the question is whether \(K\) has holes. The function \(1/z\) on the unit circle cannot be approximated by polynomials at all, because polynomials integrate to \(0\) around the circle and \(1/z\) does not.</p>

<div class="thm" data-label="Theorem 5.7 (Runge)">
<p>Any function holomorphic in a neighbourhood of a compact set \(K\) can be approximated uniformly on \(K\) by rational functions whose singularities lie in \(K^c\). If \(K^c\) is connected, it can be approximated uniformly on \(K\) by polynomials.</p>
</div>

<div class="idea" data-label="Why it is true: three lemmas">
<p><b>A Cauchy formula on a grid (Lemma 5.8).</b> Cover \(K\) by small squares inside \(\Om\). Summing the Cauchy formula over the squares that meet \(K\), interior edges cancel and \(f(z) = \sum_n\frac{1}{2\pi i}\int_{\gamma_n}\frac{f(\zeta)}{\zeta - z}\dzeta\) for \(z \in K\), where the \(\gamma_n\) are finitely many segments that do not meet \(K\).</p>
<p><b>Integrals become rational functions (Lemma 5.9).</b> Each segment integral is a uniform limit on \(K\) of its Riemann sums \(\sum_j\frac{f(\zeta_j)}{\zeta_j - z}\Delta\zeta_j\), which are rational in \(z\) with poles \(\zeta_j\) on \(\gamma_n\), away from \(K\).</p>
<p><b>Poles can be pushed (Lemma 5.10).</b> If \(K^c\) is connected, join a pole \(z_0\) to a far-away point \(z_1\) by a path in \(K^c\). For \(w, w'\) on the path closer together than their distance to \(K\),
\[ \frac{1}{z - w} = \frac{1}{z - w'}\cdot\frac{1}{1 - \frac{w - w'}{z - w'}} = \sum_{n \ge 0}\frac{(w - w')^n}{(z - w')^{n+1}} \]
uniformly on \(K\), so a pole at \(w\) can be traded for poles at \(w'\). Step along the path to \(z_1\). Once \(|z_1|\) exceeds every \(|z|\) in \(K\), \(\frac{1}{z - z_1} = -\frac{1}{z_1}\sum (z/z_1)^n\) is a uniform limit of polynomials.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="runge" data-title="Approximating 1/z by polynomials on a broken circle">\(K\) is the unit circle with an arc removed. The left panel shows a near-best polynomial of degree \(N\) on \(K\) (a least-squares fit). The right panel plots its maximum error on \(K\) for every degree. With a gap, \(K^c\) is connected, the pole at \(0\) can be pushed out through the gap, and the error decays geometrically, by a factor of about \(\cos(\text{gap}/4)\) per degree. Close the gap and the error stops improving at all: \(K\) then surrounds the origin and Runge's hypothesis fails. A narrow gap still works, only slowly.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>The obstruction, by integration.</b> On the unit circle every polynomial satisfies \(\sup|p(z) - 1/z| \ge 1\).</summary><div class="sol">
<p>\(\int_{|z| = 1}p(z)\dz = 0\) and \(\int_{|z| = 1}\frac{dz}{z} = 2\pi i\). So \(2\pi = \big|\int (1/z - p)\dz\big| \le 2\pi\sup|1/z - p|\). The best polynomial approximation to \(1/z\) on the circle is \(p = 0\). In the demo this is the flat line at gap \(0\).</p>
</div></details>

<details class="ex"><summary><b>The converse.</b> If \(K^c\) is not connected, some function holomorphic near \(K\) is not a uniform limit of polynomials on \(K\). <span class="src">Problem 4</span></summary><div class="sol">
<p>Pick \(z_0\) in a bounded component \(U\) of \(K^c\) and let \(f(z) = 1/(z - z_0)\). If a polynomial \(p\) had \(|p - f| < \eps\) on \(K\), then \(|(z - z_0)p(z) - 1| < \eps\operatorname{diam}\) on \(K\), in particular on \(\partial U \subset K\). Choose \(\eps\) so the right side is below \(1\). The polynomial \((z - z_0)p(z) - 1\) is holomorphic on the bounded set \(U\), so by the maximum modulus principle (<a href="#c3-argument">Section 3.4</a>) the bound holds inside \(U\), at \(z_0\): \(|0 - 1| < 1\). Contradiction.</p>
</div></details>

<details class="ex"><summary><b>Runge builds strange sequences.</b> There are polynomials \(p_n\) with \(p_n(z) \to 1\) for \(\im z > 0\) and \(p_n(z) \to 0\) for \(\im z \le 0\).</summary><div class="sol">
<p>Let \(K_n\) be the union of two disjoint compact pieces: \(A_n = \{|z| \le n, \im z \ge 1/n\}\) and \(B_n = \{|z| \le n, \im z \le 0\}\). The complement of \(K_n\) is connected, and the function equal to \(1\) near \(A_n\) and \(0\) near \(B_n\) is holomorphic in a neighbourhood of \(K_n\). Runge gives a polynomial \(p_n\) within \(1/n\) of it on \(K_n\). Every point of the plane is eventually in some \(A_n\) or \(B_n\), so \(p_n\) converges pointwise to a discontinuous limit. The convergence is not uniform near the real axis, as it could not be: the limit is not holomorphic.</p>
</div></details>

<details class="ex"><summary><b>Why the Riemann-sum step is uniform.</b></summary><div class="sol">
<p>For \(\zeta\) on a segment \(\gamma\) and \(z \in K\), the function \((\zeta, z) \mapsto f(\zeta)/(\zeta - z)\) is continuous on the compact set \(\gamma \times K\) (the denominator stays at least \(\operatorname{dist}(\gamma, K) > 0\)), hence uniformly continuous. So Riemann sums in \(\zeta\) converge at a rate independent of \(z\). This is the same compactness argument as in the parameter-integral theorem of <a href="#c2-sequences">Section 2.5</a>, and the distance is positive by <a href="#c1-topology">Section 1.2</a>.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>Approximation questions in complex analysis are topological. Before trying to approximate by polynomials, ask what the complement of the set looks like. A hole is detected by a single contour integral.</p>
</div>`
  });

  /* least-squares polynomial fitting by Arnoldi orthogonalisation (stable Vandermonde) */
  function arnoldiFit(zs, fs, N) {
    const M = zs.length, Qr = [new Float64Array(M).fill(1)], Qi = [new Float64Array(M)], H = [];
    for (let k = 0; k < N; k++) {
      const vr = new Float64Array(M), vi = new Float64Array(M), qr = Qr[k], qi = Qi[k];
      for (let m = 0; m < M; m++) { vr[m] = zs[m][0] * qr[m] - zs[m][1] * qi[m]; vi[m] = zs[m][0] * qi[m] + zs[m][1] * qr[m]; }
      const hr = [], hi = [];
      for (let j = 0; j <= k; j++) {
        const ar = Qr[j], ai = Qi[j];
        let sr = 0, si = 0;
        for (let m = 0; m < M; m++) { sr += ar[m] * vr[m] + ai[m] * vi[m]; si += ar[m] * vi[m] - ai[m] * vr[m]; }
        sr /= M; si /= M; hr.push(sr); hi.push(si);
        for (let m = 0; m < M; m++) { vr[m] -= sr * ar[m] - si * ai[m]; vi[m] -= sr * ai[m] + si * ar[m]; }
      }
      let nrm = 0;
      for (let m = 0; m < M; m++) nrm += vr[m] * vr[m] + vi[m] * vi[m];
      nrm = Math.sqrt(nrm / M) || 1e-300;
      for (let m = 0; m < M; m++) { vr[m] /= nrm; vi[m] /= nrm; }
      hr.push(nrm); hi.push(0);
      Qr.push(vr); Qi.push(vi); H.push({ re: hr, im: hi });
    }
    const dr = [], di = [], errs = [], rr = fs.map(v => v[0]), ri = fs.map(v => v[1]);
    for (let k = 0; k <= N; k++) {
      const ar = Qr[k], ai = Qi[k];
      let sr = 0, si = 0;
      for (let m = 0; m < M; m++) { sr += ar[m] * rr[m] + ai[m] * ri[m]; si += ar[m] * ri[m] - ai[m] * rr[m]; }
      sr /= M; si /= M; dr.push(sr); di.push(si);
      let e = 0;
      for (let m = 0; m < M; m++) { rr[m] -= sr * ar[m] - si * ai[m]; ri[m] -= sr * ai[m] + si * ar[m]; const h = Math.hypot(rr[m], ri[m]); if (h > e) e = h; }
      errs.push(e);
    }
    return { H, dr, di, errs };
  }
  const bufR = new Float64Array(64), bufI = new Float64Array(64);
  function arnoldiEval(fit, n, s) {
    bufR[0] = 1; bufI[0] = 0;
    let pr = fit.dr[0], pi = fit.di[0];
    for (let k = 0; k < n; k++) {
      let vr = s[0] * bufR[k] - s[1] * bufI[k], vi = s[0] * bufI[k] + s[1] * bufR[k];
      const h = fit.H[k], hr = h.re, hi = h.im;
      for (let j = 0; j <= k; j++) { vr -= hr[j] * bufR[j] - hi[j] * bufI[j]; vi -= hr[j] * bufI[j] + hi[j] * bufR[j]; }
      vr /= hr[k + 1]; vi /= hr[k + 1];
      bufR[k + 1] = vr; bufI[k + 1] = vi;
      pr += fit.dr[k + 1] * vr - fit.di[k + 1] * vi; pi += fit.dr[k + 1] * vi + fit.di[k + 1] * vr;
    }
    return [pr, pi];
  }

  CA.demo('runge', box => {
    box.tries([
      { label: 'Close the gap', note: 'The error curve flattens as the gap narrows and, at 0°, stops falling altogether: the circle surrounds the pole.', go: a => a.slide(gap, 0, 4.5) },
      { label: 'Open it wide', note: 'A wide gap gives the pole an easy way out, and the error drops fast.', go: a => a.slide(gap, 240, 3) },
      { label: 'Raise the degree', note: 'The polynomial imitates 1/z on the arc while its own zeros crowd into the gap.', go: async a => { await a.slide(gap, 120); await a.slide(N, 0, 0.5); await a.slide(N, 36, 4.5); } }
    ]);
    const P = box.plane({ span: 1.9, label: 'phase of the degree-N polynomial; K is the white arc' });
    const ch = box.chart({ ratio: 1, label: 'max error on K against degree (log scale)' });
    const gap = box.slider('gap in the circle', { min: 0, max: 240, step: 5, value: 150, fmt: v => v + '°' });
    const N = box.slider('degree N', { min: 0, max: 36, step: 1, value: 10 });
    const target = box.check('show the target 1/z instead', false);
    const NMAX = 36;
    let cache = { gap: -1, fit: null };
    box.draw = () => {
      const g = gap.value * Math.PI / 180, half = Math.PI - g / 2;
      if (cache.gap !== gap.value) {
        // sample points on the arc, clustered at its ends like Chebyshev nodes so least squares is close to best uniform
        const zs = [], M = 420;
        for (let j = 0; j < M; j++) zs.push(C.polar(1, g === 0 ? TAU * j / M : Math.PI + half * Math.cos(Math.PI * (j + 0.5) / M)));
        cache = { gap: gap.value, fit: arnoldiFit(zs, zs.map(C.inv), NMAX) };
      }
      const fit = cache.fit, n = N.value;
      P.begin({ grid: false }).domain(target.value ? C.inv : (z => arnoldiEval(fit, n, z)), { res: 3 });
      P.grid({ axesOnly: true, axisColor: WHITE });
      const arc = [];
      for (let k = 0; k <= 200; k++) arc.push(C.polar(1, Math.PI - half + 2 * half * k / 200));
      P.poly(arc, { c: 'rgba(0,0,0,.55)', w: 6 }).poly(arc, { c: '#fff', w: 3 });
      if (g > 0) P.dot(arc[0], { c: '#fff', r: 4.5 }).dot(arc[200], { c: '#fff', r: 4.5 });
      P.end();
      const rho = Math.cos(g / 4), floor = 1e-13;
      const pts = fit.errs.map((e, k) => [k, Math.max(e, floor)]), theory = fit.errs.map((e, k) => [k, Math.max(fit.errs[0] * Math.pow(rho, k), floor)]);
      ch.begin({ x0: -0.5, x1: NMAX + 0.5, y0: Math.max(floor, Math.min.apply(null, fit.errs) * 0.3), y1: 10, logy: true, xlabel: 'degree', xint: true });
      ch.line(theory, { c: 'p3', w: 1.5, dash: [5, 4] }).line(pts, { c: 'p2', w: 1.5 }).dots(pts, { c: 'p2', r: 2.8 }).vline(n, { c: 'p1' }, 'N = ' + n);
      ch.legend([{ c: 'p2', text: 'measured error' }, { c: 'p3', text: 'cos(gap/4)ⁿ' }]);
      ch.end();
      box.say('error of the degree-' + n + ' fit on K: <b>' + CA.fsci(fit.errs[n]) + '</b> &nbsp; ' + (gap.value === 0 ?
        '<span class="no">K is the whole circle and surrounds the origin.</span> No polynomial does better than the zero polynomial: the error stays at 1.' :
        '<span class="ok">Kᶜ is connected.</span> Each extra degree multiplies the error by about cos(gap/4) = <b>' + fmt(rho, 3) + '</b>. Narrow the gap and this factor creeps up to 1.'));
    };
  });
})();
