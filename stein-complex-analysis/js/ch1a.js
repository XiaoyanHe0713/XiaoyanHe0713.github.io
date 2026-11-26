/* Chapter 1, part A: complex numbers, topology of the plane, holomorphic functions */
(function () {
  'use strict';
  const CA = window.CA, C = CA.C, TAU = CA.TAU, fmt = CA.fmt, fz = CA.fz;
  const deg = a => fmt(a * 180 / Math.PI, 1) + '°';

  CA.chapter({
    id: 'c1', num: 1, title: 'Preliminaries to Complex Analysis', page: 1,
    blurb: 'The plane, its topology, the complex derivative, power series, and integrals along curves.',
    intro: String.raw`<p class="lede">Chapter 1 sets up the three objects everything else is built from: the complex derivative, power series, and the integral of a function along a curve. None of the deep theorems appear yet, but each later proof leans on a tool introduced here.</p>
<p>The thread to watch is how much stronger complex differentiability is than its real counterpart. A real-differentiable map of the plane can stretch a small square into any parallelogram. A holomorphic map can only rotate and scale it. The demos in Section 1.3 let you see that difference directly.</p>`
  });

  /* ------------------------------------------------------------------ 1.1 */
  CA.section('c1', {
    id: 'c1-numbers', num: '1.1', title: 'Complex numbers and the plane', ref: '§1.1 Basic properties', page: 1,
    blurb: 'Addition is translation, multiplication is rotation and scaling. Roots of unity.',
    html: String.raw`
<p class="lede">A complex number \(z = x + iy\) is a point of the plane. Addition is the parallelogram law for vectors. Multiplication is the new ingredient: multiplying by \(w\) rotates the plane by \(\arg w\) and scales it by \(|w|\).</p>

<div class="thm" data-label="The facts used constantly">
<p><b>Modulus and conjugate.</b> \(|z|^2 = z\conj{z}\), \(\ \re z = \tfrac12(z + \conj z)\), \(\ \im z = \tfrac1{2i}(z - \conj z)\), and \(1/z = \conj z/|z|^2\) for \(z \ne 0\).</p>
<p><b>Triangle inequality.</b> \(|z + w| \le |z| + |w|\), hence also \(\big||z| - |w|\big| \le |z - w|\). Moreover \(|\re z| \le |z|\) and \(|\im z| \le |z|\).</p>
<p><b>Polar form.</b> Every \(z \neq 0\) is \(z = re^{i\theta}\) with \(r = |z|\) and \(\theta = \arg z\) defined up to multiples of \(2\pi\), and
\[ re^{i\theta}\cdot se^{i\varphi} = rs\,e^{i(\theta + \varphi)} . \]</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="arith" data-title="Arithmetic as geometry">In product mode the two shaded triangles, \((0, 1, z)\) and \((0, w, zw)\), are similar. That is the whole content of "moduli multiply, arguments add": multiplying by \(w\) is the similarity of the plane that fixes \(0\) and sends \(1\) to \(w\).</div>

<div class="demo" data-demo="roots" data-title="The n solutions of zⁿ = w">Writing \(w = se^{i\varphi}\), the equation \(z^n = w\) forces \(|z| = s^{1/n}\) and \(n\arg z = \varphi + 2\pi k\). The \(n\) values \(k = 0, \dots, n-1\) give distinct points, the vertices of a regular \(n\)-gon. Drag \(w\) once around the origin and watch each root move only one \(n\)-th of the way: the roots are permuted, which is the first sign that \(z^{1/n}\) cannot be a single continuous function on \(\C \setminus \{0\}\).</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Reading a locus from an equation.</b> Describe \(\{|z - z_1| = |z - z_2|\}\) and \(\{|z| = \re z + 1\}\). <span class="src">Exercise 1</span></summary><div class="sol">
<p>The first set is the points equidistant from \(z_1\) and \(z_2\): the perpendicular bisector of the segment joining them.</p>
<p>For the second, square both sides (both are non-negative on the set): \(x^2 + y^2 = x^2 + 2x + 1\), that is \(y^2 = 2x + 1\), a parabola with focus at the origin and directrix \(x = -1\). The habit to keep: translate a statement about \(|\cdot|\) into one about distances first, and compute only if that fails.</p>
</div></details>

<details class="ex"><summary><b>A lower bound from the reverse triangle inequality.</b> Show \(z^4 - 6z + 3\) has no zero on the circle \(|z| = 2\).</summary><div class="sol">
<p>On \(|z| = 2\), \(|z^4 - 6z + 3| \ge |z|^4 - 6|z| - 3 = 16 - 12 - 3 = 1 > 0\). The dominant term keeps the sum away from zero.</p>
<p>The same estimate, read as "\(|z^4| > |{-6z + 3}|\) on the circle", is exactly the hypothesis of Rouché's theorem in <a href="#c3-argument">Section 3.4</a>, which then counts four zeros inside.</p>
</div></details>

<details class="ex"><summary><b>Squaring to prove an inequality: Blaschke factors.</b> If \(|z| < 1\) and \(|w| < 1\) then \(\left|\dfrac{w - z}{1 - \conj w z}\right| < 1\), with equality when \(|z| = 1\) or \(|w| = 1\). <span class="src">Exercise 7</span></summary><div class="sol">
<p>Compare squares using \(|a|^2 = a\conj a\):
\[ |1 - \conj w z|^2 - |w - z|^2 = 1 + |w|^2|z|^2 - |w|^2 - |z|^2 = (1 - |w|^2)(1 - |z|^2). \]
The cross terms cancel. The right side is positive when both points are in the disc and vanishes when either is on the circle.</p>
<p>So \(z \mapsto (w - z)/(1 - \conj w z)\) maps the disc to itself, swaps \(0\) and \(w\), and is its own inverse. These maps return in <a href="#c8-schwarz">Section 8.3</a> as the automorphisms of the disc, and the identity above is what makes the Schwarz–Pick lemma work.</p>
</div></details>

<details class="ex"><summary><b>No ordering.</b> There is no total order on \(\C\) compatible with addition and multiplication. <span class="src">Exercise 4</span></summary><div class="sol">
<p>Suppose there were. If \(i \succ 0\), multiplying by \(i\) gives \(-1 \succ 0\), and multiplying \(-1 \succ 0\) by \(i\) twice more gives \(-i \succ 0\) and then \(1 \succ 0\). Adding \(1\) to \(-1 \succ 0\) gives \(0 \succ 1\), a contradiction. If instead \(0 \succ i\), add \(-i\) to get \(-i \succ 0\) and repeat with \(-i\). Inequalities between complex numbers only ever make sense for moduli or real parts.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>To compare two moduli, square them and expand with \(|a|^2 = a\conj a\). To bound a sum from below, isolate the largest term and subtract the rest.</p>
</div>`
  });

  CA.demo('arith', box => {
    box.tries([
      { label: 'Multiply by i', note: 'Multiplying by i turns z a quarter turn and keeps its length: the two triangles are congruent.', go: async a => { a.pick(op, 'prod'); await a.move(hw, [0, 1]); } },
      { label: 'Equality in the triangle inequality', note: 'With z and w on the same ray the parallelogram collapses and |z + w| = |z| + |w|.', go: async a => { a.pick(op, 'sum'); await a.move(hz, [1.6, 0.8]); await a.move(hw, [0.8, 0.4]); } },
      { label: 'z on the unit circle', note: 'When |z| = 1 the inverse 1/z lands exactly on the conjugate.', go: async a => { a.pick(op, 'conj'); await a.move(hz, [0.6, 0.8]); } }
    ]);
    const P = box.plane({ span: 3.2, label: 'drag z and w' });
    const hz = P.handle({ z: [1.5, 0.7], c: 'p1', label: 'z' });
    const hw = P.handle({ z: [0.6, 1.4], c: 'p2', label: 'w' });
    const op = box.select('show', [['prod', 'product z·w'], ['sum', 'sum z + w'], ['quot', 'quotient z / w'], ['conj', 'conjugate and inverse of z']], 'prod');
    box.draw = () => {
      const z = hz.z, w = hw.z, O = [0, 0], one = [1, 0];
      hw.hidden = op.value === 'conj';
      P.begin();
      P.circle(O, 1, { c: 'plot-axis', dash: [4, 4], w: 1 });
      let html = '';
      if (op.value === 'sum') {
        const r = C.add(z, w);
        P.poly([O, z, r, w], { close: true, fill: 'p3', fa: 0.08, c: 'muted', w: 1, dash: [4, 3] });
        P.arrow(O, z, { c: 'p1' }).arrow(O, w, { c: 'p2' }).arrow(O, r, { c: 'p3', w: 2.2 });
        P.dot(r, { c: 'p3', label: 'z + w' });
        html = '<span class="c3">|z + w|</span> = ' + fmt(C.abs(r)) + ' ≤ <span class="c1">|z|</span> + <span class="c2">|w|</span> = ' + fmt(C.abs(z) + C.abs(w)) +
          '. Equality needs z and w on the same ray from 0.';
      } else if (op.value === 'prod') {
        const r = C.mul(z, w);
        P.poly([O, one, z], { close: true, fill: 'p1', fa: 0.14, c: 'p1', w: 1 });
        P.poly([O, w, r], { close: true, fill: 'p3', fa: 0.14, c: 'p3', w: 1 });
        P.arrow(O, z, { c: 'p1' }).arrow(O, w, { c: 'p2' }).arrow(O, r, { c: 'p3', w: 2.2 });
        P.dot(one, { c: 'muted', r: 3, label: '1', dy: 16 }).dot(r, { c: 'p3', label: 'zw' });
        html = '<span class="c1">|z|</span> · <span class="c2">|w|</span> = ' + fmt(C.abs(z)) + ' · ' + fmt(C.abs(w)) + ' = <span class="c3">' + fmt(C.abs(r)) + '</span> = |zw|' +
          '<br>arg z + arg w = ' + deg(C.arg(z)) + ' + ' + deg(C.arg(w)) + ' ≡ <span class="c3">' + deg(C.arg(r)) + '</span> = arg zw (mod 360°)';
      } else if (op.value === 'quot') {
        const r = C.div(z, w);
        P.poly([O, w, z], { close: true, fill: 'p1', fa: 0.14, c: 'p1', w: 1 });
        P.poly([O, one, r], { close: true, fill: 'p3', fa: 0.14, c: 'p3', w: 1 });
        P.arrow(O, z, { c: 'p1' }).arrow(O, w, { c: 'p2' }).arrow(O, r, { c: 'p3', w: 2.2 });
        P.dot(one, { c: 'muted', r: 3, label: '1', dy: 16 }).dot(r, { c: 'p3', label: 'z/w' });
        html = '|z/w| = ' + fmt(C.abs(z)) + ' / ' + fmt(C.abs(w)) + ' = <span class="c3">' + fmt(C.abs(r)) + '</span>, &nbsp; arg(z/w) = ' + deg(C.arg(z)) + ' − ' + deg(C.arg(w)) + ' ≡ <span class="c3">' + deg(C.arg(r)) + '</span>. The triangle (0, w, z) is similar to (0, 1, z/w).';
      } else {
        const zb = C.conj(z), zi = C.inv(z);
        P.seg(z, zb, { c: 'muted', w: 1, dash: [3, 3] });
        P.seg(O, C.sc(zb, 4 / Math.max(C.abs(zb), 1e-9)), { c: 'p4', w: 1, alpha: 0.5 });
        P.arrow(O, z, { c: 'p1' });
        P.dot(zb, { c: 'p2', label: 'z̄' }).dot(zi, { c: 'p4', label: '1/z' }).dot(C.neg(z), { c: 'p5', label: '−z' });
        html = '<span class="c2">z̄</span> = ' + fz(zb) + ' is the mirror image in the real axis. <span class="c4">1/z</span> = z̄/|z|² = ' + fz(zi) + ' lies on the ray through z̄ at distance 1/|z| = ' + fmt(1 / C.abs(z)) + ': inversion in the unit circle followed by reflection.';
      }
      P.end();
      box.say('z = ' + fz(z) + (hw.hidden ? '' : ', &nbsp; w = ' + fz(w)) + '<br>' + html);
    };
  });

  CA.demo('roots', box => {
    box.tries([
      { label: 'Carry w once around 0', note: 'Each root moved only one n-th of a turn, so the roots have traded places. The green root z₀ jumped when w crossed the negative axis.', go: a => { const r = Math.max(0.6, Math.min(2, C.abs(hw.z))), t0 = C.arg(hw.z); return a.path(hw, e => C.polar(r, t0 + TAU * e), 5); } },
      { label: 'Square roots', note: 'n = 2: the two roots are opposite points, ±√w.', go: a => a.slide(n, 2) },
      { label: 'Twelfth roots of 1', note: 'w = 1: the roots of unity, a regular 12-gon with a vertex at 1.', go: async a => { await a.slide(n, 12); await a.move(hw, [1, 0]); } }
    ]);
    const P = box.plane({ span: 2.4, label: 'drag w around the origin' });
    const hw = P.handle({ z: [1.3, 1.1], c: 'p1', label: 'w' });
    const n = box.slider('n', { min: 2, max: 12, step: 1, value: 5 });
    box.draw = () => {
      const w = hw.z, N = n.value, r = Math.pow(C.abs(w), 1 / N), th = C.arg(w), O = [0, 0];
      P.begin();
      P.circle(O, 1, { c: 'plot-axis', dash: [4, 4], w: 1 });
      P.circle(O, r, { c: 'p2', w: 1, alpha: 0.5 });
      const pts = [];
      for (let k = 0; k < N; k++) pts.push(C.polar(r, (th + TAU * k) / N));
      P.poly(pts, { close: true, c: 'p2', w: 1.2, fill: 'p2', fa: 0.07 });
      P.seg(O, w, { c: 'p1', w: 1, dash: [3, 3] }).seg(O, pts[0], { c: 'p3', w: 1.4 });
      pts.forEach((p, k) => P.dot(p, { c: k ? 'p2' : 'p3', r: k ? 4 : 5.5, label: k ? '' : 'z₀' }));
      P.end();
      box.say('w = ' + fmt(C.abs(w)) + ' · e<sup>i·' + deg(th) + '</sup> &nbsp;→&nbsp; z<sub>k</sub> = ' + fmt(r) + ' · e<sup>i(' + deg(th / N) + ' + k·' + deg(TAU / N) + ')</sup>, k = 0, …, ' + (N - 1) +
        '<br><span class="c3">z₀</span> uses the argument of w in (−180°, 180°]. When w crosses the negative real axis, z₀ jumps to a different vertex.');
    };
  });

  /* ------------------------------------------------------------------ 1.2 */
  CA.section('c1', {
    id: 'c1-topology', num: '1.2', title: 'Convergence and sets in the plane', ref: '§1.2 Convergence, §1.3 Sets in the complex plane', page: 5,
    blurb: 'Completeness, open and closed sets, compactness, connectedness, and why each one is needed later.',
    html: String.raw`
<p class="lede">A sequence \(z_n\) converges to \(w\) when \(|z_n - w| \to 0\), which happens exactly when the real and imaginary parts converge. Everything about limits in \(\C\) is therefore inherited from \(\R^2\). The value of this section is the vocabulary, because each word marks a hypothesis that later theorems cannot do without.</p>

<div class="thm" data-label="Theorems 1.1 to 1.3 and Proposition 1.4">
<p><b>Completeness.</b> Every Cauchy sequence in \(\C\) converges.</p>
<p><b>Compactness.</b> For \(\Om \subset \C\) the following are equivalent: \(\Om\) is closed and bounded; every sequence in \(\Om\) has a subsequence converging to a point of \(\Om\); every open cover of \(\Om\) has a finite subcover.</p>
<p><b>Nested sets.</b> If \(\Om_1 \supset \Om_2 \supset \cdots\) are non-empty compact sets with \(\operatorname{diam}(\Om_n) \to 0\), there is exactly one point \(w\) in all of them.</p>
<p><b>Region.</b> An open set is connected when it is not a union of two disjoint non-empty open sets. For open sets this is the same as being able to join any two points by a curve inside the set. A connected open set is called a <i>region</i>.</p>
</div>

<div class="idea" data-label="Why the nested-sets statement holds">
<p>Pick \(z_n \in \Om_n\). Because the diameters shrink, \(|z_n - z_m| \le \operatorname{diam}(\Om_{\min(n,m)})\), so the sequence is Cauchy and converges by completeness. Its limit lies in every \(\Om_n\) because each is closed and contains the tail of the sequence. Two common points would be at distance at most \(\operatorname{diam}(\Om_n)\) for all \(n\), so they coincide.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="geomseries" data-title="A convergent series is a path that settles down">The partial sums \(S_N = 1 + z + \cdots + z^N\) are joined in order. Each step is the previous step multiplied by \(z\): turned by \(\arg z\) and scaled by \(|z|\). Inside the unit circle the steps shrink geometrically and the path spirals in to \(1/(1-z)\). On or outside the circle the steps do not tend to \(0\) and the path never settles. The error after \(N\) terms is exactly \(|z|^{N+1}/|1 - z|\).</div>

<div class="demo" data-demo="sets" data-title="Interior points and boundary points">A point \(z\) is an <i>interior point</i> of \(\Om\) if some disc \(D_r(z)\) lies inside \(\Om\), and \(\Om\) is <i>open</i> if all its points are interior. A <i>boundary point</i> is one whose every disc meets both \(\Om\) and its complement. Drag the probe and shrink the radius. A dashed edge is not part of the set, a solid edge is.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Completeness turns absolute convergence into convergence.</b> If \(\sum |a_n| < \infty\) then \(\sum a_n\) converges.</summary><div class="sol">
<p>For \(N > M\), \(|S_N - S_M| \le \sum_{n = M+1}^{N} |a_n|\), which is small for large \(M\) because the real series converges. So \((S_N)\) is Cauchy and has a limit. This is the only reason \(e^z = \sum z^n/n!\) is defined for every \(z\), and it is the step inside every radius-of-convergence argument in <a href="#c1-series">Section 1.4</a>.</p>
</div></details>

<details class="ex"><summary><b>The nested-sets proposition is the engine of Goursat's theorem.</b></summary><div class="sol">
<p>In <a href="#c2-goursat">Section 2.1</a> a triangle is cut into four, the worst quarter is kept, and the process repeats. The triangles are compact, nested, and their diameters halve each time, so they close down on a single point \(z_0\). All the analysis then happens at \(z_0\), where the function is differentiable. Any time you see "subdivide and keep the bad piece", this proposition is what produces the point at the end.</p>
</div></details>

<details class="ex"><summary><b>Compactness gives room.</b> If \(K\) is compact, \(F\) is closed and \(K \cap F = \varnothing\), then \(\operatorname{dist}(K, F) > 0\).</summary><div class="sol">
<p>If not, choose \(z_n \in K\) and \(w_n \in F\) with \(|z_n - w_n| \to 0\). A subsequence \(z_{n_k}\) converges to some \(z \in K\), and then \(w_{n_k} \to z\) too. Since \(F\) is closed, \(z \in F\), contradicting disjointness.</p>
<p>This is used whenever a contour or a compact set sits inside an open set \(\Om\): it stays a definite distance \(\delta\) from the complement, so discs of radius \(\delta\) around its points remain in \(\Om\). The Cauchy inequalities on compact sets (<a href="#c2-sequences">Section 2.5</a>) and Runge's theorem (<a href="#c2-runge">Section 2.7</a>) both start with this sentence.</p>
</div></details>

<details class="ex"><summary><b>The open-and-closed argument.</b> A property that holds at one point of a region, and whose set of validity is both open and closed in the region, holds everywhere.</summary><div class="sol">
<p>Let \(\Om\) be a region and \(U \subset \Om\) the set where the property holds. If \(U\) is open and \(\Om \setminus U\) is open, then \(\Om = U \cup (\Om \setminus U)\) splits \(\Om\) into disjoint open sets, so one of them is empty. If \(U \neq \varnothing\) then \(U = \Om\).</p>
<p>Example: a holomorphic \(f\) on a region with \(f' = 0\) is constant. Fix \(w_0\) and let \(U = \{z : f(z) = f(w_0)\}\). It is closed in \(\Om\) by continuity, and open because \(f\) is constant on each small disc (integrate \(f' = 0\) along radii). The identity theorem in <a href="#c2-cauchy-formula">Section 2.4</a> is proved by the same three lines.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>Completeness produces a limit. Compactness produces uniform constants and convergent subsequences. Connectedness spreads a local fact over the whole region. When a theorem lists one of these as a hypothesis, find the line in the proof where it is spent.</p>
</div>`
  });

  CA.demo('geomseries', box => {
    box.tries([
      { label: 'Close to the circle', note: 'Still convergent, but the steps shrink slowly and the path makes a long spiral.', go: async a => { await a.slide(N, 80); await a.move(hz, [0.9, 0.36], 1.6); } },
      { label: 'Step outside', note: 'For |z| > 1 the steps grow and the path spirals away.', go: a => a.move(hz, [0.95, 0.55], 1.6) },
      { label: 'z = −1/2', note: 'A negative real ratio: the partial sums hop back and forth around the limit 2/3.', go: a => a.move(hz, [-0.5, 0], 1.6) }
    ]);
    const P = box.plane({ center: [1, 0], span: 2.7, label: 'drag z; the blue path joins the partial sums' });
    const hz = P.handle({ z: [0.55, 0.62], c: 'p1', label: 'z' });
    const N = box.slider('terms', { min: 1, max: 80, step: 1, value: 30 });
    box.draw = () => {
      const z = hz.z;
      P.begin();
      P.circle([0, 0], 1, { c: 'plot-axis', dash: [5, 4], w: 1.3 });
      const pts = [[0, 0]];
      let s = [0, 0], t = [1, 0];
      for (let k = 0; k <= N.value; k++) { s = C.add(s, t); pts.push(s); t = C.mul(t, z); }
      P.poly(pts, { c: 'p2', w: 1.4 });
      pts.slice(1).forEach(p => P.dot(p, { c: 'p2', r: 2.3 }));
      const r = C.abs(z), lim = C.inv(C.sub([1, 0], z));
      if (r < 1) P.cross(lim, { c: 'p3', label: '1/(1 − z)' });
      P.end();
      box.say('|z| = ' + fmt(r) + ' &nbsp; S<sub>' + N.value + '</sub> = ' + fz(s) + (r < 1 ?
        '<br><span class="ok">converges</span> to <span class="c3">1/(1 − z)</span> = ' + fz(lim) + ' &nbsp; error |z|<sup>N+1</sup>/|1 − z| = ' + CA.fsci(Math.pow(r, N.value + 1) / C.abs(C.sub([1, 0], z))) :
        '<br><span class="no">diverges</span>: the terms zⁿ have modulus ' + fmt(r) + 'ⁿ, which does not tend to 0.'));
    };
  });

  CA.demo('sets', box => {
    box.tries([
      { label: 'A boundary point', note: 'On the outer circle of the annulus every disc, however small, meets both the set and its complement.', go: async a => { a.pick(sel, 'ann'); await a.move(hp, [1.5, 0]); await a.slide(rad, 0.05, 1.6); } },
      { label: 'The missing centre', note: 'The centre of the punctured disc is not in the set, yet every disc around it meets the set: it is a boundary point.', go: async a => { a.pick(sel, 'punct'); await a.move(hp, [0, 0]); await a.slide(rad, 0.1); } },
      { label: 'An interior point', note: 'Deep inside the open disc a whole small disc fits, which is what “open” asks of every point.', go: async a => { a.pick(sel, 'disc'); await a.move(hp, [0.3, 0.2]); await a.slide(rad, 0.3); } }
    ]);
    const P = box.plane({ span: 2.2, label: 'drag the probe' });
    const SETS = {
      disc: { name: 'open disc |z| < 1', inn: z => C.abs(z) < 1, facts: 'open · not closed · bounded · connected' },
      cdisc: { name: 'closed disc |z| ≤ 1', inn: z => C.abs(z) <= 1, facts: 'closed · bounded, so compact · not open' },
      punct: { name: 'punctured disc 0 < |z| < 1', inn: z => { const a = C.abs(z); return a > 0 && a < 1; }, facts: 'open · connected · the boundary is the circle together with the point 0' },
      ann: { name: 'annulus ½ < |z| ≤ 3/2', inn: z => { const a = C.abs(z); return a > 0.5 && a <= 1.5; }, facts: 'neither open nor closed' },
      two: { name: 'two discs |z ∓ 1| < ¾', inn: z => C.dist(z, [1, 0]) < 0.75 || C.dist(z, [-1, 0]) < 0.75, facts: 'open · not connected, so not a region' },
      half: { name: 'upper half-plane Im z > 0', inn: z => z[1] > 0, facts: 'open · connected · unbounded' }
    };
    const sel = box.select('set Ω', Object.keys(SETS).map(k => [k, SETS[k].name]), 'ann');
    const rad = box.slider('radius r', { min: 0.02, max: 0.8, step: 0.01, value: 0.3 });
    const hp = P.handle({ z: [1.05, 0.95], c: 'p1', label: 'z' });
    box.draw = () => {
      const S = SETS[sel.value], O = [0, 0], dash = [5, 4];
      P.begin();
      const fill = { fill: 'p2', fa: 0.2, c: null };
      if (sel.value === 'disc') P.circle(O, 1, fill).circle(O, 1, { c: 'p2', dash });
      if (sel.value === 'cdisc') P.circle(O, 1, fill).circle(O, 1, { c: 'p2', w: 2.2 });
      if (sel.value === 'punct') { P.circle(O, 1, fill).circle(O, 1, { c: 'p2', dash }); P.dot(O, { c: 'p2', hollow: true, r: 4 }); }
      if (sel.value === 'ann') { P.circle(O, 1.5, fill).circle(O, 0.5, { fill: 'plot-bg', fa: 1, c: null }); P.circle(O, 1.5, { c: 'p2', w: 2.2 }).circle(O, 0.5, { c: 'p2', dash }); }
      if (sel.value === 'two') [[1, 0], [-1, 0]].forEach(c => P.circle(c, 0.75, fill).circle(c, 0.75, { c: 'p2', dash }));
      if (sel.value === 'half') { P.poly([[-9, 0], [9, 0], [9, 9], [-9, 9]], { close: true, fill: 'p2', fa: 0.2, c: null }); P.seg([-9, 0], [9, 0], { c: 'p2', dash, w: 2 }); }
      const z = hp.z, r = rad.value;
      let inside = 0, total = 0;
      for (let i = 1; i <= 14; i++) for (let j = 0; j < 40; j++) { total++; if (S.inn(C.add(z, C.polar(r * i / 14.0001, TAU * j / 40 + i)))) inside++; }
      const kind = inside === total ? 'in' : inside === 0 ? 'out' : 'mix';
      P.circle(z, r, { c: kind === 'in' ? 'p3' : kind === 'out' ? 'muted' : 'p4', w: 2, fill: kind === 'in' ? 'p3' : kind === 'out' ? 'muted' : 'p4', fa: 0.18 });
      P.end();
      const msg = kind === 'in' ? '<span class="ok">D<sub>r</sub>(z) ⊂ Ω.</span> This disc is a witness that z is an interior point.' :
        kind === 'out' ? 'D<sub>r</sub>(z) misses Ω entirely, so z is an interior point of the complement.' :
          '<span class="c4">D<sub>r</sub>(z) meets both Ω and its complement.</span> If that stays true for every r, z is a boundary point.';
      box.say((S.inn(z) ? 'z ∈ Ω. ' : 'z ∉ Ω. ') + msg + '<br><span class="tagline">this set</span> &nbsp;' + S.facts);
    };
  });

  /* ------------------------------------------------------------------ 1.3 */
  CA.section('c1', {
    id: 'c1-holomorphic', num: '1.3', title: 'Holomorphic functions', ref: '§2.1 Continuous functions, §2.2 Holomorphic functions', page: 8,
    blurb: 'The complex derivative, the Cauchy–Riemann equations, and what they mean geometrically.',
    html: String.raw`
<p class="lede">A function \(f\) on an open set \(\Om\) is <b>holomorphic at \(z_0\)</b> if the limit
\[ f'(z_0) = \lim_{h \to 0} \frac{f(z_0 + h) - f(z_0)}{h} \]
exists, where \(h\) is a <i>complex</i> number tending to \(0\) from any direction. The formula looks like the one from calculus. The requirement that one number works for all directions of \(h\) is what makes the theory different.</p>

<p>Equivalently, \(f(z_0 + h) = f(z_0) + a\,h + h\,\psi(h)\) with \(\psi(h) \to 0\), and then \(a = f'(z_0)\). Near \(z_0\) the function behaves like multiplication by the complex number \(a\): a rotation by \(\arg a\) and a scaling by \(|a|\). Polynomials are holomorphic on \(\C\), \(1/z\) is holomorphic on \(\C \setminus \{0\}\), and \(\conj z\) is holomorphic nowhere.</p>

<div class="thm" data-label="Propositions 2.2, 2.3 and Theorem 2.4">
<p><b>Rules.</b> Sums, products, quotients (where the denominator is non-zero) and compositions of holomorphic functions are holomorphic, with the usual formulas for the derivative.</p>
<p><b>Cauchy–Riemann equations.</b> Write \(f = u + iv\). If \(f\) is holomorphic at \(z_0\) then
\[ \pd{u}{x} = \pd{v}{y}, \qquad \pd{u}{y} = -\pd{v}{x} \quad\text{at } z_0 . \]
With \(\pd{}{z} = \tfrac12\Big(\pd{}{x} + \tfrac1i\pd{}{y}\Big)\) and \(\pd{}{\conj z} = \tfrac12\Big(\pd{}{x} - \tfrac1i\pd{}{y}\Big)\) this reads
\[ \pd{f}{\conj z}(z_0) = 0, \qquad f'(z_0) = \pd{f}{z}(z_0) = 2\pd{u}{z}(z_0), \]
and the real Jacobian of \((x, y) \mapsto (u, v)\) has determinant \(|f'(z_0)|^2\).</p>
<p><b>Converse.</b> If \(u\) and \(v\) are continuously differentiable on \(\Om\) and satisfy the Cauchy–Riemann equations there, then \(f\) is holomorphic on \(\Om\) and \(f' = \partial f/\partial z\).</p>
</div>

<div class="idea" data-label="Why it is true">
<p>Let \(h\) tend to \(0\) along the real axis: the quotient tends to \(\partial f/\partial x\). Let \(h = ik\) tend to \(0\) along the imaginary axis: it tends to \(\frac1i \partial f/\partial y\). Holomorphy forces these to agree, and separating real and imaginary parts gives the two equations.</p>
<p>For the converse, expand \(u\) and \(v\) to first order in \((h_1, h_2)\). The Cauchy–Riemann equations are exactly the condition that the first-order part of \(f(z + h) - f(z)\) collapses to \(\big(\pd ux - i\pd uy\big)(h_1 + ih_2)\), a complex multiple of \(h\).</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="diffquot" data-title="The difference quotient, one direction at a time">The right panel plots \(\big(f(z_0 + h) - f(z_0)\big)/h\) for every \(h\) on the small circle. For a holomorphic \(f\) the loop is tiny and collapses to the single point \(f'(z_0)\) as \(|h| \to 0\). For \(\conj z\) the quotient is \(\conj h/h = e^{-2i\theta}\): a full unit circle that never shrinks. Try \(|z|^2\) and drag \(z_0\) onto the origin, the one point where it is complex differentiable. Then try \(\sqrt{|xy|}\) at the origin: the quotient is \(0\) along both axes, so the Cauchy–Riemann equations hold there, yet the loop does not collapse.</div>

<div class="demo" data-demo="amplitwist" data-title="A holomorphic map rotates and scales; nothing else">A small square grid around \(z_0\) and its image. The dashed outline is the image under the real-linear approximation. When \(\partial f/\partial\conj z = 0\) that approximation is multiplication by \(f'(z_0)\), so the square stays a square and the red and blue lines still cross at right angles. Compare \(\conj z\), which preserves angles but reverses orientation, and \(x + 2iy\), which shears. At a point with \(f'(z_0) = 0\), such as the origin for \(z^2\), the picture degenerates and angles double.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Rigidity from Cauchy–Riemann.</b> If \(f\) is holomorphic on a region and \(\re f\), or \(\im f\), or \(|f|\) is constant, then \(f\) is constant. <span class="src">Exercise 13</span></summary><div class="sol">
<p>If \(u = \re f\) is constant then \(u_x = u_y = 0\). The Cauchy–Riemann equations give \(v_y = u_x = 0\) and \(v_x = -u_y = 0\), so \(f' = u_x + iv_x = 0\) and \(f\) is constant on the region. The case of \(\im f\) is the same applied to \(-if\).</p>
<p>If \(|f|^2 = c\) with \(c = 0\), then \(f = 0\). Otherwise \(f\) never vanishes and \(\conj f = c/f\) is holomorphic. Then \(g = \tfrac12(f + \conj f) = \re f\) is holomorphic and real-valued, so \(\im g = 0\) is constant and \(g\) is constant by the previous case. Now \(\re f\) is constant, so \(f\) is. The moral: a holomorphic function cannot have a one-dimensional image.</p>
</div></details>

<details class="ex"><summary><b>Cauchy–Riemann at a single point is not enough.</b> \(f(x + iy) = \sqrt{|x||y|}\) satisfies the equations at \(0\) but is not holomorphic there. <span class="src">Exercise 12</span></summary><div class="sol">
<p>\(f\) vanishes on both axes, so \(u_x = u_y = 0\) at the origin, and \(v \equiv 0\). The equations hold trivially. But along \(h = t(1 + i)\) with \(t > 0\), the quotient is \(t/(t(1+i)) = \tfrac{1}{1+i} \ne 0\), while along the real axis it is \(0\). No limit exists.</p>
<p>There is no conflict with the converse theorem, which needs \(u, v\) continuously differentiable on an open set. Select this function in the first demo above and place \(z_0\) at the origin to see the loop.</p>
</div></details>

<details class="ex"><summary><b>Finding the partner of a harmonic function.</b> Find a holomorphic \(f\) with \(\re f = x^2 - y^2 + x\).</summary><div class="sol">
<p>From \(v_y = u_x = 2x + 1\), \(v = 2xy + y + g(x)\). From \(v_x = -u_y = 2y\), \(g' = 0\). So \(v = 2xy + y + c\) and \(f = (x^2 - y^2 + 2ixy) + (x + iy) + ic = z^2 + z + ic\).</p>
<p>Behind this is the identity \(4\,\pd{}{z}\pd{}{\conj z} = \Delta\) (Exercise 10): since \(\partial f/\partial \conj z = 0\), the real and imaginary parts of a holomorphic function are harmonic (Exercise 11). The converse on a disc, that every harmonic \(u\) is the real part of a holomorphic function, is Exercise 12 of Chapter 2.</p>
</div></details>

<details class="ex"><summary><b>Polar form of the equations and the logarithm.</b> <span class="src">Exercise 9</span></summary><div class="sol">
<p>In polar coordinates the equations become \(\pd ur = \dfrac1r\pd v\theta\) and \(\dfrac1r\pd u\theta = -\pd vr\). For \(\log z = \log r + i\theta\) on \(r > 0\), \(-\pi < \theta < \pi\), we have \(u = \log r\), \(v = \theta\): \(u_r = 1/r = \tfrac1r v_\theta\) and \(u_\theta = 0 = -v_r\). So the principal logarithm is holomorphic on the slit plane. Its derivative is \(1/z\), as <a href="#c3-log">Section 3.6</a> shows by a different route.</p>
</div></details>

<details class="ex"><summary><b>A quick test.</b> Is \(f(z) = |z|^2 z\) holomorphic anywhere?</summary><div class="sol">
<p>Write \(f = z^2\conj z\) and treat \(z, \conj z\) as independent: \(\partial f/\partial\conj z = z^2\), which vanishes only at \(z = 0\). So \(f\) is complex differentiable at the origin alone and holomorphic on no open set. A formula that genuinely contains \(\conj z\) is never holomorphic.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>Holomorphic means the real derivative is a rotation and scaling. To test a formula, compute \(\partial/\partial\conj z\). To exploit holomorphy, compare the limit along two directions.</p>
</div>`
  });

  const HF = {
    z2: ['z²', z => C.mul(z, z), true],
    z3: ['z³', z => C.powi(z, 3), true],
    exp: ['eᶻ', C.exp, true],
    inv: ['1/z', C.inv, true],
    conj: ['z̄ (conjugate)', C.conj, false],
    abs2: ['|z|²', z => [C.abs2(z), 0], false],
    re: ['Re z', z => [z[0], 0], false],
    sxy: ['√|xy|', z => [Math.sqrt(Math.abs(z[0] * z[1])), 0], false]
  };

  CA.demo('diffquot', box => {
    box.tries([
      { label: 'Shrink h for z²', note: 'The loop collapses onto the single value f ′(z₀) = 2z₀.', go: async a => { a.pick(fsel, 'z2'); await a.slide(rad, 0.02, 2.5); } },
      { label: 'The conjugate never settles', note: 'For z̄ the quotient is always on the unit circle. No limit exists at any point.', go: async a => { a.pick(fsel, 'conj'); await a.slide(rad, 0.6); await a.slide(rad, 0.02, 2.5); } },
      { label: '√|xy| at the origin', note: 'The quotient is 0 along both axes, so Cauchy–Riemann holds at 0, but along the diagonals it is not 0.', go: async a => { a.pick(fsel, 'sxy'); await a.move(h0, [0, 0]); await a.slide(rad, 0.05, 1.5); } }
    ]);
    const P = box.plane({ span: 2, label: 'z-plane: h runs around the small circle' });
    const Q = box.plane({ span: 2.2, label: 'the quotient (f(z₀+h) − f(z₀))/h for every direction of h' });
    const h0 = P.handle({ z: [0.8, 0.5], c: 'p1', label: 'z₀', constrain: z => C.abs(z) < 0.1 ? [0, 0] : z });
    const fsel = box.select('f(z)', Object.keys(HF).map(k => [k, HF[k][0]]), 'z2');
    const rad = box.slider('|h|', { min: 0.01, max: 0.8, step: 0.01, value: 0.5 });
    let th = 0.7;
    box.player('rotate h', dt => { th += dt * 1.3; });
    box.draw = () => {
      const F = HF[fsel.value], f = F[1], z0 = h0.z, r = rad.value, f0 = f(z0);
      const q = t => { const h = C.polar(r, t); return C.div(C.sub(f(C.add(z0, h)), f0), h); };
      const n = 240, pts = [];
      let mean = [0, 0];
      for (let k = 0; k < n; k++) { const v = q(TAU * k / n); pts.push(v); mean = C.add(mean, v); }
      mean = C.sc(mean, 1 / n);
      if (!isFinite(mean[0]) || !isFinite(mean[1])) mean = [0, 0];
      let spread = 0;
      pts.forEach(p => { const d = C.dist(p, mean); if (d > spread) spread = d; });
      P.begin();
      P.circle(z0, r, { c: 'p2', w: 1.2, dash: [4, 3] });
      const zh = C.add(z0, C.polar(r, th));
      P.arrow(z0, zh, { c: 'p2' }).dot(zh, { c: 'p2', label: 'z₀ + h' });
      P.end();
      Q.view(mean, 2.2).begin();
      Q.poly(pts, { close: true, c: 'p2', w: 1.6, jump: 300 });
      Q.cross(mean, { c: 'p3', label: F[2] ? "f ′(z₀)" : 'average' });
      Q.dot(q(th), { c: 'p2', r: 5 });
      Q.end();
      box.say('centre of the loop: ' + fz(mean) + ' &nbsp; largest deviation over all directions: <b>' + CA.fsci(spread) + '</b><br>' +
        (F[2] ? '<span class="ok">Holomorphic near z₀.</span> Shrink |h| and the deviation goes to 0: one number serves every direction.' :
          '<span class="no">Not holomorphic on any open set.</span> Shrink |h|: the loop does not collapse, except at special points.'));
    };
  });

  CA.demo('amplitwist', box => {
    box.tries([
      { label: 'A critical point', note: 'At the origin z² has derivative 0: the square is crushed and the right angle between red and blue becomes a straight angle.', go: async a => { a.pick(fsel, 'z2'); await a.move(h0, [0, 0], 1.6); } },
      { label: 'Orientation reversed', note: 'z̄ keeps right angles but flips the square: going from red to blue now turns clockwise.', go: async a => { a.pick(fsel, 'conj'); await a.move(h0, [0.9, 0.6]); } },
      { label: 'A shear', note: 'x + 2iy stretches one direction only. Angles are not preserved and ∂f/∂z̄ is not 0.', go: a => { a.pick(fsel, 'shear'); } }
    ]);
    const P = box.plane({ span: 2, label: 'z-plane' });
    const Q = box.plane({ span: 3.2, label: 'w = f(z)' });
    const h0 = P.handle({ z: [0.9, 0.6], c: 'p3', label: 'z₀', constrain: z => C.abs(z) < 0.08 ? [0, 0] : z });
    const FN = {
      z2: ['z²', z => C.mul(z, z)], z3: ['z³', z => C.powi(z, 3)], exp: ['eᶻ', C.exp], inv: ['1/z', C.inv], sin: ['sin z', C.sin],
      conj: ['z̄ (conjugate)', C.conj], shear: ['x + 2iy', z => [z[0], 2 * z[1]]]
    };
    const fsel = box.select('f(z)', Object.keys(FN).map(k => [k, FN[k][0]]), 'z2');
    const size = box.slider('half-width of the square', { min: 0.05, max: 0.6, step: 0.01, value: 0.3 });
    box.draw = () => {
      const f = FN[fsel.value][1], z0 = h0.z, a = size.value, e = 1e-5, I = [0, 1];
      const fx = C.sc(C.sub(f([z0[0] + e, z0[1]]), f([z0[0] - e, z0[1]])), 1 / (2 * e));
      const fy = C.sc(C.sub(f([z0[0], z0[1] + e]), f([z0[0], z0[1] - e])), 1 / (2 * e));
      const dz = C.sc(C.sub(fx, C.mul(I, fy)), 0.5), dzb = C.sc(C.add(fx, C.mul(I, fy)), 0.5);
      const w0 = f(z0), lin = (s, t) => [w0[0] + fx[0] * s + fy[0] * t, w0[1] + fx[1] * s + fy[1] * t];
      P.begin(); Q.begin();
      const m = 4;
      for (let j = -m; j <= m; j++) {
        const u = a * j / m, H = [], V = [], fH = [], fV = [];
        for (let k = 0; k <= 40; k++) {
          const s = -a + 2 * a * k / 40, p1 = [z0[0] + s, z0[1] + u], p2 = [z0[0] + u, z0[1] + s];
          H.push(p1); V.push(p2); fH.push(f(p1)); fV.push(f(p2));
        }
        const st1 = { c: 'p1', w: j ? 1 : 2.2, alpha: j ? 0.55 : 1, jump: 250 }, st2 = { c: 'p2', w: j ? 1 : 2.2, alpha: j ? 0.55 : 1, jump: 250 };
        P.poly(H, st1).poly(V, st2); Q.poly(fH, st1).poly(fV, st2);
        if (j === 0) { P.arrows(H, { c: 'p1' }, [1]).arrows(V, { c: 'p2' }, [1]); Q.arrows(fH, { c: 'p1' }, [1]).arrows(fV, { c: 'p2' }, [1]); }
      }
      Q.poly([lin(-a, -a), lin(a, -a), lin(a, a), lin(-a, a)], { close: true, c: 'ink', w: 1.2, dash: [5, 4] });
      Q.dot(w0, { c: 'p3', label: 'f(z₀)' });
      P.end(); Q.end();
      const holo = C.abs(dzb) < 1e-4;
      box.say('∂f/∂z = ' + fz(dz) + ' &nbsp; ∂f/∂z̄ = ' + fz(dzb) + '<br>' + (holo ?
        '<span class="ok">Cauchy–Riemann holds.</span> Locally f multiplies by f ′(z₀): scale by |f ′| = ' + fmt(C.abs(dz)) + ', rotate by ' + deg(C.arg(dz)) + '. Area scales by |f ′|² = ' + fmt(C.abs2(dz)) + '.' :
        '<span class="no">Cauchy–Riemann fails.</span> The linear approximation is not multiplication by a complex number. Jacobian determinant |∂f/∂z|² − |∂f/∂z̄|² = ' + fmt(C.abs2(dz) - C.abs2(dzb)) + '.'));
    };
  });
})();
