/* Chapter 2, part B: Cauchy's integral formulas and their consequences */
(function () {
  'use strict';
  const CA = window.CA, C = CA.C, TAU = CA.TAU, fmt = CA.fmt, fz = CA.fz;

  CA.section('c2', {
    id: 'c2-cauchy-formula', num: '2.4', title: 'Cauchy’s integral formulas', ref: '§4 Cauchy’s integral formulas', page: 45,
    blurb: 'Boundary values determine everything inside: derivatives, Taylor series, Liouville, isolated zeros.',
    html: String.raw`
<p class="lede">A holomorphic function on a disc is completely determined by its values on the boundary circle, and the formula that recovers it is explicit. Almost every structural fact about holomorphic functions is a short corollary.</p>

<div class="thm" data-label="Theorem 4.1 (Cauchy integral formula)">
<p>Suppose \(f\) is holomorphic in an open set containing the closure of a disc \(D\), and let \(C\) be the boundary circle with positive orientation. Then for every \(z \in D\),
\[ f(z) = \frac{1}{2\pi i}\int_C \frac{f(\zeta)}{\zeta - z}\dzeta . \]</p>
</div>

<div class="idea" data-label="Why it is true: the keyhole">
<p>The function \(F(\zeta) = \dfrac{f(\zeta)}{\zeta - z}\) is holomorphic away from \(\zeta = z\). Integrate it around a keyhole: the circle \(C\), a narrow corridor to a small circle \(C_\eps\) around \(z\), and back. By Cauchy's theorem the total is \(0\). As the corridor narrows its two sides cancel, leaving \(\int_C F = \int_{C_\eps} F\) with both circles counter-clockwise.</p>
<p>On the small circle split
\[ F(\zeta) = \frac{f(\zeta) - f(z)}{\zeta - z} + \frac{f(z)}{\zeta - z} . \]
The first term is bounded near \(z\) (it tends to \(f'(z)\)), so its integral over \(C_\eps\) is \(O(\eps)\). The second integrates to \(f(z)\cdot 2\pi i\).</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="keyhole" data-title="The keyhole, piece by piece">Here \(f(\zeta) = e^\zeta\) and \(z = 0.8\). The total is \(0\) for every corridor width and every \(\eps\). Narrow the corridor: its two sides cancel. Shrink \(\eps\): the small clockwise circle tends to \(-2\pi i f(z)\), so the big arc must tend to \(+2\pi i f(z)\).</div>

<div class="demo" data-demo="cif" data-title="Rebuilding f(z) from samples on the circle">The formula is approximated by a sum over \(N\) equally spaced boundary points. Each gold stick shows how much weight that boundary point gets, \(|\zeta/(\zeta - z)|/N\): points of the circle near \(z\) count most. At the centre all weights are equal, which is the mean-value property. Drag \(z\) outside the circle and the answer is \(0\), because then \(\zeta \mapsto f(\zeta)/(\zeta - z)\) is holomorphic inside and Cauchy's theorem applies.</div>

<h2>What follows from the formula</h2>
<div class="thm" data-label="Corollaries 4.2, 4.3 and Theorem 4.4">
<p><b>Regularity.</b> A holomorphic function has infinitely many complex derivatives, and
\[ f^{(n)}(z) = \frac{n!}{2\pi i}\int_C\frac{f(\zeta)}{(\zeta - z)^{n+1}}\dzeta . \]</p>
<p><b>Cauchy inequalities.</b> If \(f\) is holomorphic in an open set containing the closed disc of radius \(R\) about \(z_0\), then \(\ |f^{(n)}(z_0)| \le \dfrac{n!\,\|f\|_C}{R^n}\), where \(\|f\|_C = \sup_{C}|f|\).</p>
<p><b>Power series.</b> If \(D\) is a disc centred at \(z_0\) whose closure lies in \(\Om\), then \(f(z) = \sum_{n \ge 0} a_n(z - z_0)^n\) for all \(z \in D\), with \(a_n = f^{(n)}(z_0)/n!\).</p>
</div>
<div class="idea" data-label="Why">
<p>Differentiate under the integral sign for the first statement, and bound the integrand by \(\|f\|_C/R^{n+1}\) on a circle of length \(2\pi R\) for the second. For the series, write
\[ \frac{1}{\zeta - z} = \frac{1}{\zeta - z_0}\cdot\frac{1}{1 - \frac{z - z_0}{\zeta - z_0}} = \sum_{n \ge 0}\frac{(z - z_0)^n}{(\zeta - z_0)^{n+1}} , \]
a geometric series converging uniformly for \(\zeta \in C\) because \(|z - z_0|/|\zeta - z_0| \le r < 1\). Integrate term by term.</p>
</div>

<div class="demo" data-demo="taylor" data-title="Cauchy’s inequalities and the radius of convergence">The dots are the sizes of the Taylor coefficients of \(f\) at \(0\). The line is the Cauchy bound \(M(r)/r^n\), with \(M(r) = \max_{|z| = r}|f|\). Every dot lies under the line for every admissible \(r\). On this log scale the line has slope \(-\log r\). The dots themselves fall with slope \(-\log R\), where \(R\) is the distance to the nearest singularity: that is Hadamard's formula again, now explained by geometry.</div>

<div class="thm" data-label="Corollaries 4.5 to 4.7, Theorem 4.8 and Corollary 4.9">
<p><b>Liouville.</b> A bounded entire function is constant.</p>
<p><b>Fundamental theorem of algebra.</b> Every non-constant polynomial has a root in \(\C\), hence a polynomial of degree \(n\) factors as \(a_n(z - w_1)\cdots(z - w_n)\).</p>
<p><b>Zeros are isolated.</b> If \(f\) is holomorphic on a region \(\Om\) and vanishes on a sequence of distinct points with a limit point in \(\Om\), then \(f \equiv 0\). Consequently two holomorphic functions on \(\Om\) that agree on a non-empty open set, or on such a sequence, agree everywhere. This is uniqueness of analytic continuation.</p>
</div>
<div class="idea" data-label="Why">
<p><b>Liouville:</b> \(|f'(z_0)| \le B/R\) for every \(R\). <b>Algebra:</b> if \(P\) had no root, \(1/P\) would be entire, and bounded since \(|P(z)| \ge c|z|^n\) for large \(|z|\). <b>Zeros:</b> at the limit point \(z_0\), expand \(f(z) = a_m(z - z_0)^m\big(1 + g(z)\big)\) with \(a_m \neq 0\) the first non-zero coefficient and \(g(z) \to 0\). That expression has no zero near \(z_0\) other than \(z_0\), contradicting the sequence. So all coefficients vanish and \(f = 0\) near \(z_0\). The set where \(f\) vanishes on a neighbourhood is then open, closed and non-empty in \(\Om\), so it is all of \(\Om\) (<a href="#c1-topology">the open-and-closed argument</a>).</p>
</div>

<div class="demo" data-demo="phase" data-title="Zeros may pile up, but only at the boundary" data-f="sin(pi/(1 - z))" data-span="1.32" data-ratio="0.8" data-mask="disc" data-label="phase portrait inside the unit disc" data-presets="zeros accumulate at 1::sin(pi/(1 - z))||one zero at 0::z||zeros accumulate at 1, slower::(1 - z)sin(1/(1 - z))">The function \(\sin\big(\pi/(1 - z)\big)\) is holomorphic in the unit disc and vanishes at \(z = 1 - 1/k\) for \(k = 1, 2, \dots\). The zeros accumulate at \(z = 1\), which is not in the disc, so the theorem is not contradicted. No holomorphic function other than \(0\) can do this at an interior point.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Integrals by inspection.</b> \(\displaystyle\int_{|z| = 2}\frac{e^z}{z - 1}\dz\) and \(\displaystyle\int_{|z| = 2}\frac{\sin z}{z^4}\dz\).</summary><div class="sol">
<p>The first is \(2\pi i\,f(1)\) with \(f = e^z\): \(2\pi i e\). The second is \(\dfrac{2\pi i}{3!}f'''(0)\) with \(f = \sin\): \(f''' = -\cos\), so the value is \(-\pi i/3\). Recognising a Cauchy formula in an integrand is the fastest evaluation method there is.</p>
</div></details>

<details class="ex"><summary><b>Polynomial growth forces a polynomial.</b> If \(f\) is entire and \(\sup_{|z| = R}|f| \le AR^k + B\) for all \(R\), then \(f\) is a polynomial of degree at most \(k\). <span class="src">Exercise 15(a), Ch. 3</span></summary><div class="sol">
<p>The Taylor coefficients at \(0\) satisfy \(|a_n| \le (AR^k + B)/R^n\) for every \(R\). For \(n > k\) the right side tends to \(0\) as \(R \to \infty\), so \(a_n = 0\). This is Liouville's proof with the radius limit taken on a higher coefficient. In the demo above, choose \(e^z\) and note that no single line bounds all coefficients by zero: the growth of \(M(r)\) pays for each decrease in \(r^{-n}\).</p>
</div></details>

<details class="ex"><summary><b>Choosing what to integrate.</b> If \(f : \D \to \C\) is holomorphic and \(d\) is the diameter of its image, then \(2|f'(0)| \le d\). <span class="src">Exercise 7</span></summary><div class="sol">
<p>Apply the formula for \(f'(0)\) to \(f(\zeta)\) and to \(f(-\zeta)\) on \(|\zeta| = r < 1\) and subtract:
\[ 2f'(0) = \frac{1}{2\pi i}\int_{|\zeta| = r}\frac{f(\zeta) - f(-\zeta)}{\zeta^2}\dzeta . \]
The numerator is at most \(d\) in modulus, so \(2|f'(0)| \le \frac{1}{2\pi}\cdot\frac{d}{r^2}\cdot 2\pi r = d/r\). Let \(r \to 1\). The trick is that the Cauchy formula is linear, so you may feed it a combination of \(f\) that you can bound.</p>
</div></details>

<details class="ex"><summary><b>Derivative bounds from function bounds.</b> If \(f\) is holomorphic in the strip \(|\im z| < 1\) with \(|f(z)| \le A(1 + |z|)^\eta\), then \(|f^{(n)}(x)| \le A_n(1 + |x|)^\eta\) on the real line. <span class="src">Exercise 8</span></summary><div class="sol">
<p>For real \(x\) the closed disc of radius \(\tfrac12\) about \(x\) lies in the strip. The Cauchy inequality there gives \(|f^{(n)}(x)| \le n!\,2^n\sup_{|z - x| = 1/2}|f| \le n!\,2^n A\,(\tfrac32 + |x|)^\eta\), and \((\tfrac32 + |x|)^\eta \le c_\eta(1 + |x|)^\eta\). Holomorphy in a slightly larger set turns a bound on \(f\) into the same bound on all its derivatives, with no loss in the growth rate. This is the estimate that makes Chapter 4's Fourier analysis work.</p>
</div></details>

<details class="ex"><summary><b>Iterating a map and using Cauchy's inequality on the iterates.</b> If \(\Om\) is bounded, \(\varphi : \Om \to \Om\) is holomorphic, \(\varphi(z_0) = z_0\) and \(\varphi'(z_0) = 1\), then \(\varphi(z) = z\). <span class="src">Exercise 9</span></summary><div class="sol">
<p>Take \(z_0 = 0\). If \(\varphi\) is not the identity, \(\varphi(z) = z + a_nz^n + O(z^{n+1})\) with \(a_n \neq 0\), \(n \ge 2\). By induction the \(k\)-fold composite is \(\varphi_k(z) = z + k\,a_nz^n + O(z^{n+1})\). Every \(\varphi_k\) maps \(\Om\) into \(\Om\), which is bounded, say by \(M\). The Cauchy inequality on a fixed circle of radius \(r\) gives \(k|a_n| \le M/r^n\) for all \(k\). Hence \(a_n = 0\), a contradiction.</p>
</div></details>

<details class="ex"><summary><b>Countability plus isolated zeros.</b> If \(f\) is entire and at every \(z_0\) some Taylor coefficient vanishes, then \(f\) is a polynomial. <span class="src">Exercise 13</span></summary><div class="sol">
<p>The hypothesis says \(\C = \bigcup_n Z_n\) with \(Z_n = \{z : f^{(n)}(z) = 0\}\). A countable union of countable sets is countable, and \(\C\) is not, so some \(Z_n\) is uncountable. An uncountable subset of \(\C\) has a limit point (each disc \(|z| \le m\) can hold only finitely many points of a set with no limit point). So \(f^{(n)}\) has a non-isolated zero and \(f^{(n)} \equiv 0\): \(f\) is a polynomial of degree less than \(n\).</p>
</div></details>

<details class="ex"><summary><b>Reading a boundary pole from the coefficients.</b> If \(f\) is holomorphic on a neighbourhood of \(\overline{\D}\) except for a pole at \(z_0\) on the unit circle, then \(a_n/a_{n+1} \to z_0\). <span class="src">Exercise 14</span></summary><div class="sol">
<p>Subtract the principal part: \(f(z) = \sum_{j=1}^{m}\dfrac{c_j}{(z - z_0)^j} + g(z)\) with \(g\) holomorphic on a disc of radius \(R > 1\). The coefficients of \(g\) are \(O(\rho^{-n})\) for some \(\rho > 1\) by Cauchy's inequality. The coefficients of \((z - z_0)^{-j}\) are, from <a href="#c1-series">the expansion of \((1 - z)^{-m}\)</a>, a constant times \(n^{j-1}z_0^{-n}(1 + o(1))\). The term \(j = m\) dominates, so \(a_n = c\,n^{m-1}z_0^{-n}(1 + o(1))\) and \(a_n/a_{n+1} \to z_0\).</p>
</div></details>

<details class="ex"><summary><b>Identities extend from the real line.</b> Why is \(\sin^2 z + \cos^2 z = 1\) for all complex \(z\)?</summary><div class="sol">
<p>\(\sin^2 z + \cos^2 z - 1\) is entire and vanishes on \(\R\), a set with limit points. By the identity theorem it vanishes on \(\C\). Any analytic identity valid on an interval is valid on the whole region where both sides are holomorphic. Exercise 4 of this chapter (the Gaussian for complex \(\xi\)) is the same argument.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>Three standard moves. <b>Radius limit:</b> apply a Cauchy inequality on a circle of radius \(R\) and let \(R \to \infty\), or \(R\) to the boundary. <b>Factor the first non-zero term:</b> near a zero, \(f(z) = (z - z_0)^m \cdot (\text{non-vanishing})\). <b>Agreement spreads:</b> to prove an identity on a region, prove it on a small set with a limit point.</p>
</div>`
  });

  CA.demo('keyhole', box => {
    const z0 = [0.8, 0], R = 2;
    CA.pieces(box, {
      view: { center: [0, 0], span: 3.4, ratio: 0.66, label: 'keyhole around z = 0.8 for F(ζ) = e^ζ / (ζ − z)' },
      params: [{ key: 'd', label: 'corridor half-width δ', min: 0.004, max: 0.11, step: 0.002, value: 0.08, fmt: v => fmt(v, 3) }, { key: 'e', label: 'ε', min: 0.12, max: 0.7, step: 0.01, value: 0.45 }],
      f: () => z => C.div(C.exp(z), C.sub(z, z0)),
      pieces: v => {
        const a = Math.asin(v.d / R), b = Math.asin(v.d / v.e);
        const xo = R * Math.cos(a), xi = z0[0] + v.e * Math.cos(b);
        return [
          { name: 'big arc, counter-clockwise', c: 'p2', z: t => C.polar(R, a + (TAU - 2 * a) * t), m: 300, note: '→ ∫<sub>C</sub> F as δ → 0' },
          { name: 'lower side of the corridor, inwards', c: 'p4', z: t => [xo + (xi - xo) * t, -v.d], note: 'cancels the upper side as δ → 0' },
          { name: 'small arc, clockwise', c: 'p1', z: t => C.add(z0, C.polar(v.e, -b - (TAU - 2 * b) * t)), m: 300, note: '→ −2π<i>i</i> f(z) as ε → 0' },
          { name: 'upper side of the corridor, outwards', c: 'p4', z: t => [xi + (xo - xi) * t, v.d] }];
      },
      marks: () => [{ z: z0, label: 'z', c: 'p1' }],
      totalNote: () => '0 by Cauchy’s theorem, for every δ and ε',
      target: () => [0, 0],
      tries: par => [
        { label: 'Narrow the corridor', note: 'The two gold arrows become exactly opposite and cancel. What is left: big arc plus small arc equals 0.', go: a => a.slide(par.d, 0.004, 2.5) },
        { label: 'Shrink the inner circle', note: 'The red arrow settles at −2πi·f(z), so the blue one, from the big arc, is +2πi·f(z).', go: a => a.slide(par.e, 0.12, 2.5) }
      ],
      summary: (v, I) => 'big arc / 2π<i>i</i> = <b>' + fz(C.div(I[0], [0, TAU]), 4) + '</b> &nbsp; f(z) = e<sup>0.8</sup> = <b>' + fmt(Math.exp(0.8), 4) + '</b> &nbsp; the two corridor sides together: ' + fz(C.add(I[1], I[3]), 4)
    });
  });

  CA.demo('cif', box => {
    box.tries([
      { label: 'Go to the centre', note: 'All boundary points get the same weight: f(centre) is the plain average over the circle.', go: a => a.move(hz, [0, 0], 1.4) },
      { label: 'Approach the circle', note: 'The weights pile up on the nearest arc, and more samples are needed for the same accuracy.', go: async a => { await a.move(hz, [1.25, 0.45], 1.8); await a.slide(N, 96, 2.5); } },
      { label: 'Step outside', note: 'Outside the circle the integrand is holomorphic inside it, so the formula returns 0, not f(z).', go: a => a.move(hz, [1.9, 0.7], 1.8) }
    ]);
    const R = 1.5;
    const P = box.plane({ span: 2.4, label: 'drag z; sticks show the weight of each boundary sample' });
    const hz = P.handle({ z: [0.7, 0.4], c: 'p1', label: 'z' });
    const F = {
      exp: ['eᶻ', C.exp], poly: ['z³ − 2z + 1', z => C.add(C.sub(C.powi(z, 3), C.sc(z, 2)), [1, 0])],
      inv: ['1/(z − 2.2)', z => C.inv(C.sub(z, [2.2, 0]))], sin: ['sin 2z', z => C.sin(C.sc(z, 2))]
    };
    const fsel = box.select('f(z)', Object.keys(F).map(k => [k, F[k][0]]), 'exp');
    const N = box.slider('boundary samples N', { min: 3, max: 96, step: 1, value: 16 });
    box.draw = () => {
      const f = F[fsel.value][1], z = hz.z, n = N.value;
      P.begin();
      P.circle([0, 0], R, { c: 'p2', w: 2, fill: 'p2', fa: 0.06 });
      let s = [0, 0];
      for (let k = 0; k < n; k++) {
        const zeta = C.polar(R, TAU * k / n), w = C.div(zeta, C.sub(zeta, z));
        s = C.add(s, C.sc(C.mul(f(zeta), w), 1 / n));
        P.seg(zeta, C.sc(zeta, 1 + Math.min(C.abs(w), 5) * 0.11), { c: 'p4', w: 3 });
        P.dot(zeta, { c: 'p2', r: 2.6 });
      }
      P.end();
      const inside = C.abs(z) < R, exact = inside ? f(z) : [0, 0];
      box.say('(1/2π<i>i</i>) Σ f(ζ<sub>k</sub>) Δζ<sub>k</sub> / (ζ<sub>k</sub> − z) = <b>' + fz(s, 5) + '</b><br>' +
        (inside ? 'f(z) = <b>' + fz(exact, 5) + '</b>' : 'z is outside the circle: the exact integral is <b>0</b>') + ' &nbsp; error ' + CA.fsci(C.dist(s, exact)) +
        '<br>' + (inside ? 'The error of the N-point sum behaves like (|z|/R)<sup>N</sup> = ' + CA.fsci(Math.pow(C.abs(z) / R, n)) + ': it is tiny in the middle and slow near the circle.' : 'Outside, the sum converges to 0 like (R/|z|)<sup>N</sup>.'));
    };
  });

  CA.demo('taylor', box => {
    box.tries([
      { label: 'Push r to the singularity', note: 'M(r) blows up at the pole and the bound line turns parallel to the dots: the best bounds come from circles that almost touch the singularity.', go: a => a.slide(frac, 0.98, 3) },
      { label: 'A small circle', note: 'With r small the bound M(r)/rⁿ is far above the coefficients for large n.', go: a => a.slide(frac, 0.15, 1.8) },
      { label: 'An entire function', note: 'For eᶻ no single r is best: each coefficient has its own optimal circle, r ≈ n.', go: async a => { a.pick(fsel, 'exp'); await a.slide(frac, 0.2); await a.slide(frac, 0.98, 3.5); } }
    ]);
    const P = box.plane({ span: 3.6, label: 'the circle |z| = r and the singularities of f' });
    const ch = box.chart({ ratio: 1, label: 'log scale: |aₙ| (dots) and the Cauchy bound M(r)/rⁿ (line)' });
    const one = [1, 0];
    const fact = n => { let f = 1; for (let k = 2; k <= n; k++) f *= k; return f; };
    const F = {
      two: { name: '1/((z − 2)(z + 3i))', f: z => C.inv(C.mul(C.sub(z, [2, 0]), C.add(z, [0, 3]))), sing: [[2, 0], [0, -3]], R: 2, span: 3.8 },
      geo: { name: '1/(1 − z)', f: z => C.inv(C.sub(one, z)), sing: [[1, 0]], R: 1, span: 1.7 },
      run: { name: '1/(1 + z²)', f: z => C.inv(C.add(one, C.mul(z, z))), sing: [[0, 1], [0, -1]], R: 1, span: 1.7 },
      bern: { name: 'z/(eᶻ − 1)', f: z => C.abs(z) < 1e-7 ? [1, 0] : C.div(z, C.sub(C.exp(z), one)), sing: [[0, TAU], [0, -TAU]], R: TAU, span: 8 },
      exp: { name: 'eᶻ (entire)', f: C.exp, sing: [], R: Infinity, span: 9, coef: n => 1 / fact(n) }
    };
    const fsel = box.select('f(z)', Object.keys(F).map(k => [k, F[k].name]), 'two');
    const frac = box.slider('r / R', { min: 0.05, max: 0.98, step: 0.01, value: 0.6 });
    const NN = 30;
    box.draw = () => {
      const S = F[fsel.value], Rr = isFinite(S.R) ? S.R : 8, r = frac.value * Rr;
      const a = [];
      if (S.coef) for (let n = 0; n <= NN; n++) a.push(S.coef(n));
      else {
        const rho = 0.5 * Rr, M = 256, vals = [];
        for (let k = 0; k < M; k++) vals.push(S.f(C.polar(rho, TAU * k / M)));
        for (let n = 0; n <= NN; n++) {
          let sr = 0, si = 0;
          for (let k = 0; k < M; k++) { const th = -TAU * k * n / M, c = Math.cos(th), s = Math.sin(th); sr += vals[k][0] * c - vals[k][1] * s; si += vals[k][0] * s + vals[k][1] * c; }
          const m = Math.hypot(sr, si) / M / Math.pow(rho, n);
          a.push(m < 1e-13 / Math.pow(rho, n) ? 0 : m);
        }
      }
      let Mr = 0;
      for (let k = 0; k < 360; k++) Mr = Math.max(Mr, C.abs(S.f(C.polar(r, TAU * (k + 0.5) / 360))));
      P.view([0, 0], S.span).begin();
      if (isFinite(S.R)) P.circle([0, 0], S.R, { c: 'p1', w: 1.3, dash: [5, 4] });
      P.circle([0, 0], r, { c: 'p2', w: 2.2, fill: 'p2', fa: 0.08 });
      S.sing.forEach(p => P.cross(p, { c: 'p1', r: 5 }));
      P.dot([0, 0], { c: 'ink', r: 3 });
      P.note(isFinite(S.R) ? 'dashed: distance to the nearest singularity, R = ' + fmt(S.R, 3) : 'no singularities: R = ∞ (r is measured against 8)', 'tl');
      P.end();
      const pos = a.filter(v => v > 0), amax = Math.max.apply(null, pos), amin = Math.min.apply(null, pos);
      ch.begin({ x0: -0.5, x1: NN + 0.5, y0: amin * 0.05, y1: Math.max(amax, Mr) * 1e3, logy: true, xlabel: 'n', xint: true });
      const line = [], dots = [];
      for (let n = 0; n <= NN; n++) { line.push([n, Mr / Math.pow(r, n)]); dots.push([n, a[n]]); }
      ch.line(line, { c: 'p1', w: 2 }).dots(dots, { c: 'p2', r: 3.2 });
      ch.legend([{ c: 'p2', text: '|aₙ|', bar: true }, { c: 'p1', text: 'M(r) / rⁿ' }]);
      ch.end();
      let worst = 0;
      for (let n = 0; n <= NN; n++) if (a[n] > 0) worst = Math.max(worst, a[n] * Math.pow(r, n) / Mr);
      box.say('r = ' + fmt(r, 3) + ' &nbsp; M(r) = max<sub>|z|=r</sub> |f| = <b>' + CA.fsci(Mr) + '</b> &nbsp; largest ratio |a<sub>n</sub>| rⁿ / M(r) over n ≤ ' + NN + ': <b>' + fmt(worst, 4) + '</b> ≤ 1' +
        '<br>Slide r towards R: M(r) blows up at a pole, the line flattens, and it hugs the dots for large n.');
    };
  });
})();
