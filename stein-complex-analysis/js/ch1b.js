/* Chapter 1, part B: power series and integration along curves */
(function () {
  'use strict';
  const CA = window.CA, C = CA.C, TAU = CA.TAU, fmt = CA.fmt, fz = CA.fz;
  const WHITE = 'rgba(255,255,255,.85)';

  /* ------------------------------------------------------------------ 1.4 */
  CA.section('c1', {
    id: 'c1-series', num: '1.4', title: 'Power series', ref: '§2.3 Power series', page: 14,
    blurb: 'Radius of convergence, Hadamard’s formula, and why a power series is holomorphic.',
    html: String.raw`
<p class="lede">A power series \(\sum_{n \ge 0} a_n z^n\) is the simplest way to write down a holomorphic function that is not a polynomial. The exponential, sine and cosine are defined this way. Chapter 2 will show the converse: every holomorphic function is locally a power series.</p>

<div class="thm" data-label="Theorems 2.5, 2.6 and Corollary 2.7">
<p><b>Radius of convergence.</b> For any power series there is \(0 \le R \le \infty\) such that the series converges absolutely for \(|z| < R\) and diverges for \(|z| > R\). It is given by Hadamard's formula
\[ \frac1R = \limsup_{n \to \infty} |a_n|^{1/n} . \]</p>
<p><b>Holomorphy.</b> In the disc \(|z| < R\) the sum \(f(z) = \sum a_n z^n\) is holomorphic, and
\[ f'(z) = \sum_{n \ge 1} n a_n z^{n-1}, \]
a series with the same radius of convergence. Repeating, \(f\) is infinitely complex differentiable and all derivatives are obtained term by term.</p>
</div>

<div class="idea" data-label="Why it is true">
<p><b>Compare with a geometric series.</b> Put \(L = 1/R\). If \(|z| < R\), choose \(\eps > 0\) with \((L + \eps)|z| = r < 1\). For large \(n\), \(|a_n|^{1/n} \le L + \eps\), so \(|a_n z^n| \le r^n\). If \(|z| > R\), infinitely many terms satisfy \(|a_n z^n| \ge 1\).</p>
<p><b>Differentiate term by term.</b> Since \(n^{1/n} \to 1\), the differentiated series has the same \(R\). To show it really is \(f'\), split \(f = S_N + E_N\). The polynomial part \(S_N\) has the right derivative. For the tail, the factorisation \(a^n - b^n = (a - b)(a^{n-1} + \cdots + b^{n-1})\) gives \(\left|\frac{(z+h)^n - z^n}{h}\right| \le n r^{n-1}\) for \(|z|, |z+h| \le r < R\), so the tail's difference quotient is bounded by \(\sum_{n > N} |a_n| n r^{n-1}\), which is small uniformly in \(h\).</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="powerseries" data-title="Partial sums against the function they approximate">Left: the polynomial \(S_N(z) = \sum_{n \le N} a_n z^n\). Right: the function it is the Taylor series of. Inside the dashed circle the two pictures agree more and more as \(N\) grows. Outside, the polynomial's \(N\) zeros crowd along the circle and the pictures have nothing to do with each other. Select \(1/(1 + z^2)\): on the real line this function is perfectly smooth, yet its series has radius \(1\) because of the poles at \(\pm i\).</div>

<div class="demo" data-demo="hadamard" data-title="Hadamard’s formula: watch |aₙ|^(1/n)">The dots are \(|a_n|^{1/n}\). Their limit superior is \(1/R\). For \((2 + (-1)^n)^n\) the dots alternate between \(1\) and \(3\): the ratio \(|a_{n+1}/a_n|\) has no limit, so the ratio test says nothing, but the limsup is \(3\) and \(R = 1/3\).</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Computing radii.</b> Find \(R\) for \(a_n = (\log n)^2\), \(a_n = n!\), \(a_n = \dfrac{n^2}{4^n + 3n}\), \(a_n = \dfrac{(n!)^3}{(3n)!}\). <span class="src">Exercise 16</span></summary><div class="sol">
<p>\((\log n)^{2/n} \to 1\), so \(R = 1\). For \(n!\): \((n!)^{1/n} \to \infty\), so \(R = 0\). For the third, \(|a_n|^{1/n} = n^{2/n}/(4^n + 3n)^{1/n} \to 1/4\), so \(R = 4\).</p>
<p>For the last one the ratio is easier: \(\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)^3}{(3n+1)(3n+2)(3n+3)} \to \dfrac1{27}\). When the ratio has a limit, the \(n\)-th root has the same limit (Exercise 17), so \(R = 27\).</p>
</div></details>

<details class="ex"><summary><b>Nothing can be said in general on the circle of convergence.</b> <span class="src">Exercise 19</span></summary><div class="sol">
<p>All three series have \(R = 1\). \(\sum n z^n\) diverges at every point of \(|z| = 1\) because its terms have modulus \(n\). \(\sum z^n/n^2\) converges at every such point, absolutely. \(\sum z^n/n\) diverges at \(z = 1\) and converges at every other point of the circle: with \(B_N = \sum_{n \le N} z^n\) bounded by \(2/|1 - z|\), summation by parts (Exercise 14) writes the partial sums as \(B_N/N + \sum B_n\big(\tfrac1n - \tfrac1{n+1}\big)\), which converges.</p>
</div></details>

<details class="ex"><summary><b>New series from the geometric series.</b> Expand \((1 - z)^{-m}\) and find the growth of its coefficients. <span class="src">Exercise 20</span></summary><div class="sol">
<p>Differentiate \(\frac1{1 - z} = \sum z^n\) term by term \(m - 1\) times, which is legitimate inside the disc:
\[ \frac{(m-1)!}{(1 - z)^m} = \sum_{n \ge 0} (n + m - 1)(n + m - 2)\cdots(n + 1)\, z^n, \qquad a_n = \binom{n + m - 1}{m - 1} \sim \frac{n^{m-1}}{(m-1)!}. \]
A pole of order \(m\) on the circle of convergence makes the coefficients grow like \(n^{m-1}\). Reading the nearest singularity from coefficient growth is a recurring idea; Exercise 14 of Chapter 2 is another instance.</p>
</div></details>

<details class="ex"><summary><b>The real line hides the reason.</b> Why does the Taylor series of \(1/(1 + x^2)\) at \(0\) stop converging at \(|x| = 1\)?</summary><div class="sol">
<p>The series is \(\sum (-1)^k x^{2k}\), with \(|a_n|^{1/n}\) equal to \(1\) for even \(n\), so \(R = 1\). On the real axis the function is smooth and bounded, and nothing happens at \(x = \pm 1\). In the plane the function has poles at \(\pm i\), at distance exactly \(1\) from the origin, and a power series cannot converge past a point where its sum blows up. After <a href="#c2-cauchy-formula">Theorem 4.4 of Chapter 2</a> this becomes a rule: the radius of convergence at \(z_0\) is the distance to the nearest singularity.</p>
</div></details>

<details class="ex"><summary><b>Smooth is not analytic on the real line.</b> <span class="src">Exercise 23</span></summary><div class="sol">
<p>\(f(x) = e^{-1/x^2}\) for \(x > 0\) and \(0\) for \(x \le 0\) is infinitely differentiable with \(f^{(n)}(0) = 0\) for all \(n\) (each derivative is a polynomial in \(1/x\) times \(e^{-1/x^2}\)). Its Taylor series at \(0\) is identically zero and does not represent \(f\) on any interval. In the complex setting this cannot happen: one complex derivative already forces a convergent power series.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>Convergence of a power series is always decided by comparison with a geometric series. To get a new expansion, differentiate, integrate or substitute into one you already know, staying inside the disc.</p>
</div>`
  });

  const fact = n => { let f = 1; for (let k = 2; k <= n; k++) f *= k; return f; };
  const SER = {
    geo: { name: 'Σ zⁿ = 1/(1 − z)', a: () => 1, f: z => C.inv(C.sub([1, 0], z)), R: 1, span: 2 },
    run: { name: 'Σ (−1)ᵏ z²ᵏ = 1/(1 + z²)', a: n => n % 2 ? 0 : (n % 4 ? -1 : 1), f: z => C.inv(C.add([1, 0], C.mul(z, z))), R: 1, span: 2 },
    log: { name: 'Σ (−1)ⁿ⁺¹ zⁿ/n = log(1 + z)', a: n => n ? (n % 2 ? 1 : -1) / n : 0, f: z => C.log(C.add([1, 0], z)), R: 1, span: 2 },
    exp: { name: 'Σ zⁿ/n! = eᶻ', a: n => 1 / fact(n), f: C.exp, R: Infinity, span: 9 },
    sin: { name: 'Σ (−1)ᵏ z²ᵏ⁺¹/(2k+1)! = sin z', a: n => n % 2 ? (n % 4 === 1 ? 1 : -1) / fact(n) : 0, f: C.sin, R: Infinity, span: 9 }
  };

  CA.demo('powerseries', box => {
    box.tries([
      { label: 'Raise N to 40', note: 'Inside the dashed circle the two pictures become identical, and the zeros of the polynomial line up along the circle.', go: a => a.slide(N, 40, 3.5) },
      { label: 'The poles at ±i', note: '1/(1 + z²) is smooth on the real line, but its poles at ±i sit on the circle and stop the series there.', go: async a => { a.pick(sel, 'run'); await a.slide(N, 4, 0.5); await a.slide(N, 36, 3.5); } },
      { label: 'No circle at all', note: 'For eᶻ the radius is infinite: the agreement spreads outward without limit as N grows.', go: async a => { a.pick(sel, 'exp'); await a.slide(N, 2, 0.5); await a.slide(N, 40, 3.5); } }
    ]);
    const P = box.plane({ span: 2, label: 'partial sum S_N(z)' });
    const Q = box.plane({ span: 2, label: 'the function f(z)' });
    const sel = box.select('series', Object.keys(SER).map(k => [k, SER[k].name]), 'geo');
    const N = box.slider('N', { min: 1, max: 40, step: 1, value: 12 });
    box.draw = () => {
      const S = SER[sel.value], n = N.value, co = [];
      for (let k = 0; k <= n; k++) co.push(S.a(k));
      const SN = z => { let re = 0, im = 0; for (let k = n; k >= 0; k--) { const t = re * z[0] - im * z[1] + co[k]; im = re * z[1] + im * z[0]; re = t; } return [re, im]; };
      [[P, SN], [Q, S.f]].forEach(([pl, f]) => {
        pl.view([0, 0], S.span).begin({ grid: false }).domain(f, { res: 2 });
        pl.grid({ axesOnly: true, axisColor: WHITE });
        if (isFinite(S.R)) pl.circle([0, 0], S.R, { c: '#fff', dash: [6, 5], w: 1.8 });
        pl.end();
      });
      const err = rho => { let m = 0; for (let k = 0; k < 180; k++) { const z = C.polar(rho, TAU * (k + 0.37) / 180); m = Math.max(m, C.dist(SN(z), S.f(z))); } return m; };
      const radii = isFinite(S.R) ? [0.5, 0.9, 1.1] : [2, 5, 8];
      box.say('largest error |S<sub>N</sub> − f| on the circle |z| = ρ: &nbsp; ' + radii.map(r => 'ρ = ' + r + ': <b>' + CA.fsci(err(r)) + '</b>').join(' &nbsp;·&nbsp; ') +
        '<br>' + (isFinite(S.R) ? 'Radius of convergence R = 1 (dashed). Raise N: the error falls inside and explodes outside.' : 'R = ∞. For any fixed ρ the error eventually falls, but larger ρ needs larger N.'));
    };
  });

  CA.demo('hadamard', box => {
    box.tries([
      { label: 'limsup, not limit', note: 'The dots alternate between 1 and 3. Only the upper envelope matters.', go: a => { a.pick(sel, 'alt'); } },
      { label: 'n!/nⁿ', note: 'The dots sink towards 1/e, so the radius is e.', go: a => { a.pick(sel, 'nn'); } },
      { label: 'Mostly zero coefficients', note: 'A lacunary series: the n-th root is 1 only at powers of 2, and that is enough for R = 1.', go: a => { a.pick(sel, 'lac'); } }
    ]);
    const ch = box.chart({ ratio: 0.5, label: '|aₙ|^(1/n) against n' });
    const lf = n => { let s = 0; for (let k = 2; k <= n; k++) s += Math.log(k); return s; };
    const SEQ = {
      alt: { name: 'aₙ = (2 + (−1)ⁿ)ⁿ', l: n => n * Math.log(2 + (n % 2 ? -1 : 1)), L: 3, R: '1/3' },
      n: { name: 'aₙ = n', l: n => Math.log(n), L: 1, R: '1' },
      pw: { name: 'aₙ = 2ⁿ + 3ⁿ', l: n => n * Math.log(3) + Math.log(1 + Math.pow(2 / 3, n)), L: 3, R: '1/3' },
      nn: { name: 'aₙ = n!/nⁿ', l: n => lf(n) - n * Math.log(n), L: 1 / Math.E, R: 'e' },
      inv: { name: 'aₙ = 1/n!', l: n => -lf(n), L: 0, R: '∞' },
      fac: { name: 'aₙ = n!', l: n => lf(n), L: Infinity, R: '0' },
      lac: { name: 'aₙ = 1 if n is a power of 2, else 0', l: n => (n & (n - 1)) === 0 ? 0 : -Infinity, L: 1, R: '1' }
    };
    const sel = box.select('coefficients', Object.keys(SEQ).map(k => [k, SEQ[k].name]), 'alt');
    box.draw = () => {
      const S = SEQ[sel.value], pts = [];
      for (let n = 1; n <= 64; n++) pts.push([n, Math.exp(S.l(n) / n)]);
      ch.begin({ x0: 0, x1: 65, y0: 0, y1: 4, xlabel: 'n', xint: true });
      ch.line(pts.filter(p => p[1] > 0), { c: 'p2', w: 1 }).dots(pts, { c: 'p2', r: 2.8 });
      if (isFinite(S.L)) ch.hline(S.L, { c: 'p1' }, 'limsup = ' + fmt(S.L, 3));
      ch.end();
      box.say('lim sup |a<sub>n</sub>|<sup>1/n</sup> = ' + (isFinite(S.L) ? fmt(S.L, 4) : '∞') + ' &nbsp;⟹&nbsp; radius of convergence <b>R = ' + S.R + '</b>');
    };
  });

  /* ------------------------------------------------------------------ 1.5 */
  CA.section('c1', {
    id: 'c1-integration', num: '1.5', title: 'Integration along curves', ref: '§3 Integration along curves', page: 18,
    blurb: 'The contour integral, the length estimate, and what a primitive buys you.',
    html: String.raw`
<p class="lede">For a smooth curve \(\gamma\) parametrised by \(z : [a, b] \to \C\) and a continuous \(f\),
\[ \int_\gamma f(z)\dz = \int_a^b f(z(t))\,z'(t)\,dt . \]
The value does not depend on the parametrisation, only on the curve and its direction. For a piecewise-smooth curve, add the pieces.</p>

<div class="thm" data-label="Proposition 3.1, Theorem 3.2 and its corollaries">
<p><b>Basic properties.</b> The integral is linear in \(f\); reversing the curve changes the sign; and
\[ \Big|\int_\gamma f(z)\dz\Big| \le \sup_{z \in \gamma}|f(z)| \cdot \operatorname{length}(\gamma). \]</p>
<p><b>Primitives.</b> If \(f\) is continuous on \(\Om\) and \(F' = f\) there, then for any curve in \(\Om\) from \(w_1\) to \(w_2\),
\[ \int_\gamma f(z)\dz = F(w_2) - F(w_1). \]
In particular \(\int_\gamma f = 0\) for every closed curve in \(\Om\). And if \(f' = 0\) on a region, \(f\) is constant.</p>
</div>

<div class="idea" data-label="Why it is true">
<p>By the chain rule \(\frac{d}{dt}F(z(t)) = f(z(t))z'(t)\), so the integral is \(\int_a^b \frac{d}{dt}F(z(t))\,dt\) and the fundamental theorem of calculus finishes it. The length estimate is \(\big|\int_a^b g\big| \le \int_a^b |g|\) with \(g = f(z(t))z'(t)\).</p>
<p>The corollary is used in reverse all the time: <b>one closed curve with non-zero integral proves there is no primitive</b>. Since \(\int_{|z| = 1} dz/z = 2\pi i\), the function \(1/z\) has no primitive on \(\C \setminus \{0\}\).</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="lineint" data-title="Does the integral depend on the path?">Drag the two middle points to bend the path while the endpoints \(A\) and \(B\) stay put. For \(z^2\) or \(e^z\) the value never changes, because a primitive exists. For \(\conj z\) every deformation changes it. For \(1/z\) the value is constant until the path is pulled across the origin, and then it jumps by exactly \(2\pi i\). The right panel adds the Riemann sum \(\sum f(z_k)\,\Delta z_k\) head to tail: the integral is where that chain of small complex numbers ends.</div>

<div class="demo" data-demo="circlepowers" data-title="Integrating zⁿ around a circle">Move the circle and change \(n\). Only \(n = -1\) with the origin inside gives a non-zero answer. For every other \(n\) the function \(z^n\) has the primitive \(z^{n+1}/(n+1)\) on \(\C \setminus \{0\}\), so even when the circle surrounds the pole of \(z^{-2}\) the integral vanishes.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>The basic computation.</b> \(\displaystyle\int_{|z| = r} z^n\dz\) for every integer \(n\). <span class="src">Exercise 25(a)</span></summary><div class="sol">
<p>With \(z = re^{i\theta}\): \(\int_0^{2\pi} r^n e^{in\theta}\, ire^{i\theta}\,d\theta = ir^{n+1}\int_0^{2\pi} e^{i(n+1)\theta}\,d\theta\), which is \(2\pi i\) when \(n = -1\) and \(0\) otherwise. Every residue calculation in Chapter 3 reduces to this one line after expanding the integrand in powers of \(z - z_0\).</p>
</div></details>

<details class="ex"><summary><b>Partial fractions plus the basic computation.</b> If \(|a| < r < |b|\) then \(\displaystyle\int_{|z| = r}\frac{dz}{(z - a)(z - b)} = \frac{2\pi i}{a - b}\). <span class="src">Exercise 25(c)</span></summary><div class="sol">
<p>\(\dfrac1{(z - a)(z - b)} = \dfrac1{a - b}\Big(\dfrac1{z - a} - \dfrac1{z - b}\Big)\). On the circle \(|a/z| < 1\), so \(\frac1{z - a} = \frac1z\sum_{n \ge 0}(a/z)^n\) converges uniformly and integrating term by term leaves only the \(1/z\) term: \(2\pi i\). And \(|z/b| < 1\), so \(\frac1{z - b} = -\frac1b\sum (z/b)^n\) is a power series in \(z\), each term of which integrates to \(0\). This is a residue computation done by hand before the theorem exists.</p>
</div></details>

<details class="ex"><summary><b>The length estimate at work.</b> Show \(\displaystyle\int_{C_R}\frac{e^{iz}}{z^2}\dz \to 0\), where \(C_R\) is the upper half of \(|z| = R\).</summary><div class="sol">
<p>For \(z = x + iy\) with \(y \ge 0\), \(|e^{iz}| = e^{-y} \le 1\). So the integrand is at most \(1/R^2\) on \(C_R\), whose length is \(\pi R\), and the integral is at most \(\pi/R\). Almost every contour evaluation in Chapters 2 and 3 ends with an estimate of this shape; the two examples of <a href="#c2-integrals">Section 2.3</a> show it twice.</p>
</div></details>

<details class="ex"><summary><b>Proving that no primitive exists.</b> \(\conj z\) has no primitive on any open set.</summary><div class="sol">
<p>Take a small circle \(|z - z_0| = r\) inside the set. Then \(\int \conj z\dz = \int_0^{2\pi}(\conj{z_0} + re^{-i\theta})\,ire^{i\theta}\,d\theta = 2\pi i r^2\), which is \(2i\) times the enclosed area and not zero. A function with a primitive would give \(0\).</p>
</div></details>

<details class="ex"><summary><b>Primitives are unique up to a constant.</b> <span class="src">Exercise 26</span></summary><div class="sol">
<p>If \(F' = G' = f\) on a region then \((F - G)' = 0\), so \(F - G\) is constant: join any two points by a curve and apply the primitive theorem to \(F - G\), whose derivative is \(0\). Connectedness is essential; on two disjoint discs the constants can differ.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>Three questions to ask of any contour integral. Is there a primitive on a region containing the curve? If so, the answer is a difference of endpoint values. Can the integrand be bounded on a piece of the contour? If so, the length estimate may kill that piece. Is the only obstruction a \(1/(z - z_0)\) term? Then the answer is a multiple of \(2\pi i\).</p>
</div>`
  });

  const FI = {
    z2: { name: 'z²', f: z => C.mul(z, z), F: z => C.sc(C.powi(z, 3), 1 / 3), note: 'primitive z³/3 on all of ℂ' },
    exp: { name: 'eᶻ', f: C.exp, F: C.exp, note: 'primitive eᶻ on all of ℂ' },
    inv: { name: '1/z', f: C.inv, note: 'no primitive on ℂ ∖ {0}' },
    conj: { name: 'z̄', f: C.conj, note: 'not holomorphic; no primitive anywhere' },
    abs2: { name: '|z|²', f: z => [C.abs2(z), 0], note: 'not holomorphic; no primitive anywhere' }
  };

  CA.demo('lineint', box => {
    box.animated = true;
    box.tries([
      { label: 'Pull the path across 0', note: 'For 1/z the value jumped by exactly 2πi as the path crossed the origin.', go: async a => { a.pick(fsel, 'inv'); await a.move(hs[1], [-0.6, 1.3]); await a.move(hs[2], [0.9, 1.1]); await a.move(hs[1], [-0.6, -1.4], 2); await a.move(hs[2], [0.9, -1.5], 2); } },
      { label: 'The same move for z²', note: 'Nothing happens: z² has a primitive, so only the endpoints matter.', go: async a => { a.pick(fsel, 'z2'); await a.move(hs[1], [-0.6, 1.3]); await a.move(hs[2], [0.9, 1.1]); await a.move(hs[1], [-0.6, -1.4], 2); await a.move(hs[2], [0.9, -1.5], 2); } },
      { label: 'Refine the Riemann sum', note: 'With few pieces the chain of arrows misses the red cross. Refine it and it closes in.', go: async a => { await a.slide(N, 4, 0.6); await a.slide(N, 120, 3.5); } }
    ]);
    const P = box.plane({ span: 2.4, label: 'the path γ from A to B' });
    const Q = box.plane({ span: 2, label: 'Riemann sum Σ f(z_k) Δz_k, added head to tail' });
    const hs = [P.handle({ z: [-1.6, -0.8], c: 'p3', label: 'A' }), P.handle({ z: [-0.6, 1.3], c: 'p4' }), P.handle({ z: [0.9, 1.1], c: 'p4' }), P.handle({ z: [1.6, -0.6], c: 'p1', label: 'B' })];
    const fsel = box.select('f(z)', Object.keys(FI).map(k => [k, FI[k].name]), 'inv');
    const N = box.slider('pieces', { min: 3, max: 120, step: 1, value: 24 });
    box.draw = () => {
      const S = FI[fsel.value], f = S.f, pts = hs.map(h => h.z);
      const I = CA.polyInt(f, pts, false, 30);
      // equal-arclength sample of the polyline
      const lens = [0]; for (let k = 1; k < pts.length; k++) lens.push(lens[k - 1] + C.dist(pts[k - 1], pts[k]));
      const at = s => { let k = 1; while (k < pts.length - 1 && lens[k] < s) k++; const u = (s - lens[k - 1]) / Math.max(lens[k] - lens[k - 1], 1e-12); return C.lerp(pts[k - 1], pts[k], u); };
      const n = N.value, L = lens[lens.length - 1], zs = [];
      for (let k = 0; k <= n; k++) zs.push(at(L * k / n));
      const chain = [[0, 0]];
      let s = [0, 0];
      for (let k = 0; k < n; k++) { s = C.add(s, C.mul(f(zs[k]), C.sub(zs[k + 1], zs[k]))); chain.push(s); }
      P.begin();
      if (fsel.value === 'inv') P.cross([0, 0], { c: 'p1', r: 5 });
      P.poly(pts, { c: 'p2', w: 2.2 }).arrows(zs, { c: 'p2' }, [0.2, 0.5, 0.8]).flow(pts, { c: 'p2' }, box.t);
      zs.forEach(z => P.dot(z, { c: 'p2', r: 1.8 }));
      P.end();
      let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
      chain.concat([I]).forEach(p => { if (isFinite(p[0]) && isFinite(p[1])) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } });
      Q.view([(x0 + x1) / 2, (y0 + y1) / 2], Math.max(0.8, 0.62 * Math.max(x1 - x0, y1 - y0))).begin();
      Q.poly(chain, { c: 'p2', w: 1.5 });
      chain.forEach(p => Q.dot(p, { c: 'p2', r: 1.8 }));
      Q.dot([0, 0], { c: 'muted', r: 3 });
      Q.cross(I, { c: 'p1', label: '∫γ f dz' });
      Q.end();
      let extra = '';
      if (S.F) { const d = C.sub(S.F(pts[3]), S.F(pts[0])); extra = '<br>F(B) − F(A) = ' + fz(d) + ' &nbsp;<span class="ok">same for every path</span>'; }
      else if (fsel.value === 'inv') { const d = C.sub(C.log(pts[3]), C.log(pts[0])); const k = Math.round((I[1] - d[1]) / TAU); extra = '<br>Log B − Log A = ' + fz(d) + ' &nbsp; integral − that = <b>' + k + ' · 2π<i>i</i></b> &nbsp;(changes when the path crosses the negative real axis or passes around 0)'; }
      else extra = '<br><span class="no">path dependent</span>: bend the path and the value moves.';
      box.say('∫<sub>γ</sub> f dz = <span class="c1">' + fz(I) + '</span> &nbsp; Riemann sum with ' + n + ' pieces = ' + fz(s) + extra + '<br><span class="tagline">' + S.note + '</span>');
    };
  });

  CA.demo('circlepowers', box => {
    box.animated = true;
    box.tries([
      { label: 'Slide off the origin', note: 'Once 0 is outside the circle the integral of 1/z drops to 0.', go: async a => { await a.slide(n, -1); await a.move(hc, [1.8, 0.6], 1.6); await a.move(hr, [2.7, 0.6]); } },
      { label: 'Circle a double pole', note: 'n = −2: the circle surrounds a pole, yet the integral is 0 because z⁻² has the primitive −1/z.', go: async a => { await a.move(hc, [0.3, 0.2]); await a.move(hr, [1.9, 0.2]); await a.slide(n, -2); } },
      { label: 'Run through all n', note: 'Only n = −1 ever gives a non-zero value.', go: async a => { await a.move(hc, [0.3, 0.2]); await a.move(hr, [1.9, 0.2]); await a.slide(n, -5, 0.6); await a.slide(n, 5, 5); await a.slide(n, -1); } }
    ]);
    const P = box.plane({ span: 3, ratio: 0.7, label: 'phase portrait of zⁿ with the circle of integration' });
    const hc = P.handle({ z: [0.6, 0.3], c: 'p1', label: 'centre' });
    const hr = P.handle({ z: [2.2, 0.3], c: 'p4', label: 'radius' });
    const n = box.slider('n', { min: -5, max: 5, step: 1, value: -1 });
    box.draw = () => {
      const c = hc.z, r = Math.max(0.05, C.dist(hc.z, hr.z)), N = n.value, f = z => C.powi(z, N);
      P.begin({ grid: false }).domain(f, { key: 'zn' + N });
      P.grid({ axesOnly: true, axisColor: WHITE });
      const pts = []; for (let k = 0; k <= 120; k++) pts.push(C.add(c, C.polar(r, TAU * k / 120)));
      P.poly(pts, { c: '#fff', w: 2.4 }).arrows(pts, { c: '#fff' }, [0.12, 0.62]).flow(pts, { c: '#fff' }, box.t);
      if (CA.wheel) CA.wheel(P);
      P.end();
      const I = CA.circInt(f, c, r, 720), inside = C.abs(c) < r;
      const exact = (N === -1 && inside) ? '2π<i>i</i>' : '0';
      const why = N >= 0 ? 'zⁿ is a polynomial with a primitive on ℂ.' : N === -1 ? (inside ? 'The origin is inside and 1/z has no primitive around it.' : 'The origin is outside; on a disc avoiding 0, 1/z has a primitive (a branch of the logarithm).') :
        'zⁿ has the primitive zⁿ⁺¹/(n+1) on ℂ ∖ {0}, so every closed curve gives 0, even around the pole.';
      box.say('∮ z<sup>' + String(N).replace('-', '−') + '</sup> dz = ' + fz(I, 4) + ' &nbsp; exact value: <b>' + exact + '</b><br>' + why);
    };
  });
})();
