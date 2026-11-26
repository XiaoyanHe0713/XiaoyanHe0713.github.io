/* Chapter 1, full details, part B: power series, integration along curves. */
(function () {
  'use strict';
  const CA = window.CA;

  /* ------------------------------------------------------------------ 1.4 */
  CA.detail('c1-series', [
    { k: 'def', t: 'Series of complex numbers', h: String.raw`
<p>A series \(\sum_{n=0}^\infty c_n\) of complex numbers <b>converges</b> if its partial sums \(S_N = \sum_{n=0}^N c_n\) converge, and it <b>converges absolutely</b> if \(\sum |c_n|\) converges. Absolute convergence implies convergence, and the terms of a convergent series tend to \(0\).</p>`,
      p: String.raw`
<p>If \(\sum|c_n|\) converges and \(N > M\), then \(|S_N - S_M| \le \sum_{n = M+1}^N |c_n|\), which is as small as we like once \(M\) is large. So \(\{S_N\}\) is a Cauchy sequence and converges because \(\C\) is complete (Theorem 1.1). If a series converges, then \(c_N = S_N - S_{N-1} \to 0\).</p>` },

    { k: 'def', t: 'Power series', h: String.raw`
<p>A <b>power series</b> is an expansion of the form
\[ \sum_{n=0}^\infty a_nz^n, \qquad a_n \in \C . \]
To test absolute convergence one looks at \(\sum |a_n|\,|z|^n\). If the series converges absolutely at some \(z_0\), then it converges absolutely for all \(z\) in the closed disc \(|z| \le |z_0|\), since there \(|a_nz^n| \le |a_nz_0^n|\).</p>` },

    { k: 'ex', t: 'The geometric series', h: String.raw`
<p>The series \(\sum_{n=0}^\infty z^n\) converges absolutely exactly in the unit disc \(|z| < 1\), and there
\[ \sum_{n=0}^\infty z^n = \frac1{1 - z} . \]</p>`,
      pl: 'Verification',
      p: String.raw`
<p>For \(z \ne 1\) the partial sums are \(\sum_{n=0}^N z^n = \dfrac{1 - z^{N+1}}{1 - z}\) (multiply out \((1 - z)(1 + z + \dots + z^N)\)). If \(|z| < 1\) then \(z^{N+1} \to 0\) and the sum is \(1/(1 - z)\); also \(\sum|z|^n\) converges, by the same formula. If \(|z| \ge 1\) the terms do not tend to \(0\), so the series diverges.</p>` },

    { k: 'def', t: 'The exponential function', h: String.raw`
<p>The <b>complex exponential function</b> is defined for every \(z \in \C\) by
\[ e^z = \sum_{n=0}^\infty \frac{z^n}{n!} . \]
When \(z\) is real this is the usual exponential. The series converges absolutely for every \(z\), and uniformly in every disc.</p>`,
      pl: 'Why it converges',
      p: String.raw`
<p>Since \(\left|\dfrac{z^n}{n!}\right| = \dfrac{|z|^n}{n!}\), comparison with the real series \(\sum |z|^n/n! = e^{|z|}\) gives absolute convergence. On the disc \(|z| \le r\) the tail is bounded by \(\sum_{n > N} r^n/n!\), which does not depend on \(z\) and tends to \(0\), so the convergence is uniform there.</p>` },

    { k: 'thm', n: 'Theorem 2.5', t: 'Radius of convergence and Hadamard’s formula', h: String.raw`
<p>Given a power series \(\sum_{n=0}^\infty a_nz^n\), there exists \(0 \le R \le \infty\) such that:</p>
<ul><li>(i) if \(|z| < R\) the series converges absolutely;</li>
<li>(ii) if \(|z| > R\) the series diverges.</li></ul>
<p>Moreover, with the convention \(1/0 = \infty\) and \(1/\infty = 0\), \(R\) is given by <b>Hadamard's formula</b>
\[ \frac1R = \limsup_{n \to \infty}|a_n|^{1/n} . \]</p>`,
      p: String.raw`
<p>Let \(L = \limsup|a_n|^{1/n}\) and \(R = 1/L\). Recall what the upper limit means: for every \(\eps > 0\), \(|a_n|^{1/n} \le L + \eps\) for all large \(n\), and \(|a_n|^{1/n} \ge L - \eps\) for infinitely many \(n\).</p>
<p><span class="step">Case 0 < L < ∞, |z| < R.</span> Since \(L|z| < 1\), choose \(\eps > 0\) so small that \(r = (L + \eps)|z| < 1\). For all large \(n\), \(|a_n| \le (L + \eps)^n\), hence
\[ |a_n|\,|z|^n \le \big((L + \eps)|z|\big)^n = r^n . \]
Comparison with the geometric series \(\sum r^n\) shows that \(\sum a_nz^n\) converges absolutely.</p>
<p><span class="step">Case 0 < L < ∞, |z| > R.</span> Now \(L|z| > 1\); choose \(\eps > 0\) with \((L - \eps)|z| > 1\). For infinitely many \(n\) we have \(|a_n|^{1/n} \ge L - \eps\), and for those \(n\)
\[ |a_nz^n| \ge \big((L - \eps)|z|\big)^n > 1 . \]
The terms do not tend to \(0\), so the series diverges.</p>
<p><span class="step">Case L = 0.</span> Given any \(z\), choose \(\eps\) with \(\eps|z| < \frac12\). Then \(|a_nz^n| \le (\eps|z|)^n < 2^{-n}\) for large \(n\): the series converges absolutely for every \(z\), so \(R = \infty\).</p>
<p><span class="step">Case L = ∞.</span> If \(z \ne 0\), then \(|a_n|^{1/n} \ge 1/|z|\) for infinitely many \(n\), so \(|a_nz^n| \ge 1\) infinitely often and the series diverges. So \(R = 0\).</p>` },

    { k: 'def', t: 'Radius and disc of convergence', h: String.raw`
<p>The number \(R\) of Theorem 2.5 is the <b>radius of convergence</b> of the power series, and the region \(|z| < R\) is its <b>disc of convergence</b>. For the exponential \(R = \infty\); for the geometric series \(R = 1\).</p>
<p>On the boundary circle \(|z| = R\) the theorem says nothing, and anything can happen: \(\sum nz^n\) diverges at every point of \(|z| = 1\), \(\sum z^n/n^2\) converges at every point, and \(\sum z^n/n\) converges at every point of the circle except \(z = 1\). <span class="src">Exercise 19</span></p>` },

    { k: 'rem', t: 'The ratio form of the radius', h: String.raw`
<p>If the \(a_n\) are non-zero and \(\lim_{n \to \infty}|a_{n+1}|/|a_n| = L\) exists, then \(\lim|a_n|^{1/n} = L\) as well, so \(1/R = L\). The ratio is usually the easier one to compute. <span class="src">Exercise 17</span></p>`,
      p: String.raw`
<p>Suppose \(0 < L < \infty\) and let \(0 < \eps < L\). There is \(N\) with \(L - \eps \le |a_{n+1}|/|a_n| \le L + \eps\) for \(n \ge N\). Multiplying these inequalities from \(N\) to \(n - 1\),
\[ |a_N|(L - \eps)^{n - N} \le |a_n| \le |a_N|(L + \eps)^{n - N} . \]
Take \(n\)-th roots and let \(n \to \infty\). Since \(c^{1/n} \to 1\) for every constant \(c > 0\), we get \(L - \eps \le \liminf|a_n|^{1/n} \le \limsup|a_n|^{1/n} \le L + \eps\). As \(\eps\) is arbitrary, the limit is \(L\). The cases \(L = 0\) and \(L = \infty\) use only one of the two bounds.</p>` },

    { k: 'def', t: 'The trigonometric functions', h: String.raw`
<p>The <b>cosine</b> and <b>sine</b> of a complex number are defined by the power series
\[ \cos z = \sum_{n=0}^\infty (-1)^n\frac{z^{2n}}{(2n)!}, \qquad \sin z = \sum_{n=0}^\infty (-1)^n\frac{z^{2n+1}}{(2n+1)!}, \]
which converge for all \(z\) and agree with the usual functions for real \(z\). They are tied to the exponential by the <b>Euler formulas</b>
\[ \cos z = \frac{e^{iz} + e^{-iz}}{2}, \qquad \sin z = \frac{e^{iz} - e^{-iz}}{2i}, \qquad e^{iz} = \cos z + i\sin z . \]</p>`,
      pl: 'Verification',
      p: String.raw`
<p>Both series are dominated term by term by \(\sum|z|^n/n!\), so they converge absolutely for every \(z\). In the series \(e^{iz} = \sum i^nz^n/n!\) separate the even terms, where \(i^{2n} = (-1)^n\), from the odd terms, where \(i^{2n+1} = (-1)^ni\). This is allowed because the series converges absolutely, and it gives \(e^{iz} = \cos z + i\sin z\). Replacing \(z\) by \(-z\) gives \(e^{-iz} = \cos z - i\sin z\). Adding and subtracting the two identities gives the Euler formulas. For real \(z = \theta\) this is the identity \(e^{i\theta} = \cos\theta + i\sin\theta\) that was used as a definition in <a href="#c1-numbers">Section 1.1</a>.</p>` },

    { k: 'thm', n: 'Theorem 2.6', t: 'A power series is holomorphic and can be differentiated term by term', h: String.raw`
<p>The power series \(f(z) = \sum_{n=0}^\infty a_nz^n\) defines a holomorphic function in its disc of convergence. The derivative of \(f\) is also a power series, obtained by differentiating term by term:
\[ f'(z) = \sum_{n=0}^\infty na_nz^{n-1} . \]
Moreover, \(f'\) has the same radius of convergence as \(f\).</p>`,
      p: String.raw`
<p><span class="step">Same radius.</span> Since \(\lim_{n\to\infty}n^{1/n} = 1\), we have \(\limsup|na_n|^{1/n} = \limsup|a_n|^{1/n}\). So \(\sum na_nz^n\) has the same radius of convergence \(R\) as \(\sum a_nz^n\), and so does \(\sum na_nz^{n-1}\), which for \(z \ne 0\) is the previous series divided by \(z\).</p>
<p><span class="step">Set-up.</span> Let \(g(z) = \sum_{n=0}^\infty na_nz^{n-1}\). We must show \(f' = g\) on \(|z| < R\). Fix \(z_0\) and \(r\) with \(|z_0| < r < R\), and split
\[ f(z) = S_N(z) + E_N(z), \qquad S_N(z) = \sum_{n=0}^N a_nz^n, \quad E_N(z) = \sum_{n=N+1}^\infty a_nz^n . \]
For \(h\) so small that \(|z_0 + h| < r\), write
\[ \begin{aligned} \frac{f(z_0 + h) - f(z_0)}{h} - g(z_0) ={} & \left(\frac{S_N(z_0 + h) - S_N(z_0)}{h} - S_N'(z_0)\right) \\ & + \big(S_N'(z_0) - g(z_0)\big) + \frac{E_N(z_0 + h) - E_N(z_0)}{h} . \end{aligned} \]</p>
<p><span class="step">The tail.</span> From \(a^n - b^n = (a - b)(a^{n-1} + a^{n-2}b + \dots + ab^{n-2} + b^{n-1})\), with \(|a|, |b| < r\),
\[ \begin{gathered} \left|\frac{(z_0 + h)^n - z_0^n}{h}\right| \le nr^{n-1}, \\ \text{so}\qquad \left|\frac{E_N(z_0 + h) - E_N(z_0)}{h}\right| \le \sum_{n=N+1}^\infty |a_n|\,nr^{n-1} . \end{gathered} \]
The right side is the tail of a convergent series, because \(g\) converges absolutely at \(r < R\). Given \(\eps > 0\) there is \(N_1\) such that this tail is less than \(\eps\) for all \(N > N_1\), whatever \(h\) is.</p>
<p><span class="step">The middle term.</span> Since \(S_N'(z_0) \to g(z_0)\), there is \(N_2\) with \(|S_N'(z_0) - g(z_0)| < \eps\) for \(N > N_2\).</p>
<p><span class="step">The polynomial.</span> Fix one \(N > \max(N_1, N_2)\). The polynomial \(S_N\) is differentiable, so there is \(\delta > 0\) such that the first term has modulus less than \(\eps\) whenever \(|h| < \delta\).</p>
<p>Altogether \(\left|\dfrac{f(z_0 + h) - f(z_0)}{h} - g(z_0)\right| < 3\eps\) for \(|h| < \delta\). So \(f'(z_0) = g(z_0)\). The order of the choices matters: \(N\) is fixed first, using estimates uniform in \(h\), and only then is \(h\) made small.</p>` },

    { k: 'cor', n: 'Corollary 2.7', t: 'Power series are infinitely differentiable', h: String.raw`
<p>A power series is infinitely complex differentiable in its disc of convergence, and the higher derivatives are also power series obtained by termwise differentiation.</p>`,
      p: String.raw`
<p>By Theorem 2.6, \(f'\) is again a power series with the same disc of convergence. Apply the theorem to \(f'\), then to \(f''\), and so on. Explicitly,
\[ f^{(k)}(z) = \sum_{n=k}^\infty n(n-1)\cdots(n-k+1)\,a_nz^{n-k} . \]</p>` },

    { k: 'def', t: 'Power series centred at a point', h: String.raw`
<p>A power series <b>centred at</b> \(z_0 \in \C\) is an expression
\[ f(z) = \sum_{n=0}^\infty a_n(z - z_0)^n . \]
Its disc of convergence is centred at \(z_0\) and its radius is still given by Hadamard's formula. Indeed, if \(g(w) = \sum a_nw^n\), then \(f(z) = g(z - z_0)\) is a translate of \(g\), and everything said so far applies. By the chain rule,
\[ f'(z) = \sum_{n=0}^\infty na_n(z - z_0)^{n-1} . \]</p>` },

    { k: 'def', t: 'Analytic functions', h: String.raw`
<p>A function \(f\) defined on an open set \(\Om\) is <b>analytic</b> (or has a <b>power series expansion</b>) at a point \(z_0 \in \Om\) if there is a power series \(\sum a_n(z - z_0)^n\) centred at \(z_0\), with positive radius of convergence, such that
\[ f(z) = \sum_{n=0}^\infty a_n(z - z_0)^n \qquad\text{for all } z \text{ in a neighbourhood of } z_0 . \]
If \(f\) has a power series expansion at every point of \(\Om\), we say \(f\) is <b>analytic on</b> \(\Om\).</p>
<p>By Theorem 2.6 an analytic function on \(\Om\) is holomorphic. The converse is true and is one of the deep theorems of the subject: every holomorphic function is analytic (<a href="#c2-cauchy-formula/i-theorem-4-4">Chapter 2, Theorem 4.4</a>). For that reason the two words are used interchangeably.</p>` },

    { k: 'fact', t: 'The coefficients are determined by the function', h: String.raw`
<p>If \(f(z) = \sum_{n=0}^\infty a_n(z - z_0)^n\) near \(z_0\), then
\[ a_n = \frac{f^{(n)}(z_0)}{n!} \qquad\text{for all } n \ge 0 . \]
In particular a function has at most one power series expansion at a given point.</p>`,
      p: String.raw`
<p>Differentiate \(k\) times term by term (Corollary 2.7): \(f^{(k)}(z) = \sum_{n \ge k} n(n-1)\cdots(n-k+1)\,a_n(z - z_0)^{n-k}\). At \(z = z_0\) only the term \(n = k\) survives, and it equals \(k!\,a_k\).</p>` },

    { k: 'fact', t: 'Basic properties of the exponential', h: String.raw`
<p>The function \(e^z\) is entire and equals its own derivative, \((e^z)' = e^z\). For all \(z, w \in \C\),
\[ e^{z + w} = e^ze^w, \]
and \(e^z\) is never zero.</p>`,
      p: String.raw`
<p><span class="step">Derivative.</span> By Theorem 2.6, differentiate term by term: \(\sum_{n \ge 1} n\,z^{n-1}/n! = \sum_{n \ge 1} z^{n-1}/(n-1)! = e^z\).</p>
<p><span class="step">Addition formula.</span> Fix \(c \in \C\) and consider \(F(z) = e^ze^{c - z}\). By the product and chain rules, \(F'(z) = e^ze^{c-z} - e^ze^{c-z} = 0\) for all \(z\). A holomorphic function on \(\C\) with zero derivative is constant (Corollary 3.4 in <a href="#c1-integration">Section 1.5</a>, which does not use the exponential). So \(F(z) = F(0) = e^c\), that is, \(e^ze^{c-z} = e^c\). Take \(c = z + w\).</p>
<p><span class="step">No zeros.</span> With \(w = -z\): \(e^ze^{-z} = e^0 = 1\).</p>` }
  ]);

  /* ------------------------------------------------------------------ 1.5 */
  CA.detail('c1-integration', [
    { k: 'def', t: 'Parametrized curves: smooth and piecewise-smooth', h: String.raw`
<p>A <b>parametrized curve</b> is a function \(z(t)\) mapping a closed interval \([a, b] \subset \R\) to the complex plane.</p>
<p>It is <b>smooth</b> if \(z'(t)\) exists and is continuous on \([a, b]\), and \(z'(t) \ne 0\) for \(t \in [a, b]\). At the end-points \(t = a\) and \(t = b\), the quantities \(z'(a)\) and \(z'(b)\) are the one-sided limits
\[ z'(a) = \lim_{h \to 0,\ h > 0}\frac{z(a + h) - z(a)}{h}, \qquad z'(b) = \lim_{h \to 0,\ h < 0}\frac{z(b + h) - z(b)}{h} . \]</p>
<p>It is <b>piecewise-smooth</b> if \(z\) is continuous on \([a, b]\) and there are points \(a = a_0 < a_1 < \dots < a_n = b\) such that \(z(t)\) is smooth on each interval \([a_k, a_{k+1}]\). The right-hand and left-hand derivatives at the points \(a_k\) may differ, so the curve may have corners.</p>` },

    { k: 'def', t: 'Equivalent parametrizations, curves, orientation', h: String.raw`
<p>Two parametrizations \(z : [a, b] \to \C\) and \(\tilde z : [c, d] \to \C\) are <b>equivalent</b> if there is a continuously differentiable bijection \(s \mapsto t(s)\) from \([c, d]\) to \([a, b]\) with \(t'(s) > 0\) and
\[ \tilde z(s) = z(t(s)) . \]
The condition \(t'(s) > 0\) says the orientation is preserved: as \(s\) goes from \(c\) to \(d\), \(t(s)\) goes from \(a\) to \(b\).</p>
<p>The family of all parametrizations equivalent to \(z(t)\) determines a <b>smooth curve</b> \(\gamma \subset \C\): the image of \([a, b]\) under \(z\), together with the orientation given by \(z\) as \(t\) goes from \(a\) to \(b\). The curve \(\gamma^-\) is the same set of points with the <b>reverse orientation</b>; one parametrization of it is \(z^-(t) = z(b + a - t)\) on \([a, b]\).</p>
<p>The points \(z(a)\) and \(z(b)\) are the <b>end-points</b>; they do not depend on the parametrization. We say \(\gamma\) begins at \(z(a)\) and ends at \(z(b)\). Piecewise-smooth curves are defined in the same way.</p>` },

    { k: 'def', t: 'Closed and simple curves', h: String.raw`
<p>A smooth or piecewise-smooth curve is <b>closed</b> if \(z(a) = z(b)\) for any of its parametrizations. It is <b>simple</b> if it does not intersect itself: \(z(t) \ne z(s)\) unless \(s = t\). For a closed curve the exception \(s = a,\ t = b\) is allowed.</p>
<p>From here on, the word <b>curve</b> means a piecewise-smooth curve.</p>` },

    { k: 'ex', t: 'The circle and its two orientations', h: String.raw`
<p>The circle \(C_r(z_0) = \{z : |z - z_0| = r\}\) has the <b>positive orientation</b> (counterclockwise), given by
\[ z(t) = z_0 + re^{it}, \qquad t \in [0, 2\pi], \]
and the <b>negative orientation</b> (clockwise), given by \(z(t) = z_0 + re^{-it}\), \(t \in [0, 2\pi]\). Unless stated otherwise, \(C\) denotes a circle with the positive orientation.</p>` },

    { k: 'def', t: 'The integral of a function along a curve', h: String.raw`
<p>Let \(\gamma\) be a smooth curve in \(\C\) parametrized by \(z : [a, b] \to \C\), and let \(f\) be a continuous function on \(\gamma\). The <b>integral of \(f\) along \(\gamma\)</b> is
\[ \int_\gamma f(z)\dz = \int_a^b f(z(t))\,z'(t)\,dt . \]
The right side is the integral of a continuous complex-valued function on \([a, b]\), computed by integrating its real and imaginary parts.</p>
<p>If \(\gamma\) is piecewise-smooth with break points \(a_0 < \dots < a_n\), the integral is the sum over the smooth pieces:
\[ \int_\gamma f(z)\dz = \sum_{k=0}^{n-1}\int_{a_k}^{a_{k+1}} f(z(t))\,z'(t)\,dt . \]</p>` },

    { k: 'fact', t: 'The integral does not depend on the parametrization', h: String.raw`
<p>If \(\tilde z : [c, d] \to \C\) is a parametrization equivalent to \(z : [a, b] \to \C\), then
\[ \int_a^b f(z(t))\,z'(t)\,dt = \int_c^d f(\tilde z(s))\,\tilde z'(s)\,ds . \]</p>`,
      p: String.raw`
<p>Let \(t(s)\) be the change of parameter, so \(\tilde z(s) = z(t(s))\) and, by the chain rule, \(\tilde z'(s) = z'(t(s))\,t'(s)\). The change of variables formula for real integrals (applied to real and imaginary parts) gives
\[ \int_a^b f(z(t))\,z'(t)\,dt = \int_c^d f(z(t(s)))\,z'(t(s))\,t'(s)\,ds = \int_c^d f(\tilde z(s))\,\tilde z'(s)\,ds . \]</p>` },

    { k: 'def', t: 'Length of a curve', h: String.raw`
<p>The <b>length</b> of a smooth curve \(\gamma\) is
\[ \operatorname{length}(\gamma) = \int_a^b |z'(t)|\,dt . \]
By the same change of variables it is independent of the parametrization. For a piecewise-smooth curve the length is the sum of the lengths of its smooth parts.</p>` },

    { k: 'prop', n: 'Proposition 3.1', t: 'Three properties of the integral', h: String.raw`
<p>Integration of continuous functions over curves satisfies:</p>
<ul><li>(i) It is linear: if \(\alpha, \beta \in \C\), then \(\displaystyle\int_\gamma \big(\alpha f(z) + \beta g(z)\big)\dz = \alpha\int_\gamma f(z)\dz + \beta\int_\gamma g(z)\dz\).</li>
<li>(ii) If \(\gamma^-\) is \(\gamma\) with the reverse orientation, then \(\displaystyle\int_\gamma f(z)\dz = -\int_{\gamma^-} f(z)\dz\).</li>
<li>(iii) One has the inequality \(\displaystyle\left|\int_\gamma f(z)\dz\right| \le \sup_{z \in \gamma}|f(z)| \cdot \operatorname{length}(\gamma)\).</li></ul>`,
      p: String.raw`
<p><span class="step">(i)</span> follows from the definition and the linearity of the Riemann integral.</p>
<p><span class="step">(ii)</span> Parametrize \(\gamma^-\) by \(z^-(t) = z(a + b - t)\), so \((z^-)'(t) = -z'(a + b - t)\). With the substitution \(s = a + b - t\),
\[ \int_{\gamma^-} f(z)\dz = -\int_a^b f(z(a + b - t))\,z'(a + b - t)\,dt = -\int_a^b f(z(s))\,z'(s)\,ds . \]</p>
<p><span class="step">(iii)</span> First, for a continuous complex-valued \(g\) on \([a, b]\) one has \(\left|\int_a^b g\right| \le \int_a^b |g|\). Indeed, write \(\int_a^b g = Re^{i\varphi}\) with \(R \ge 0\). Then
\[ R = e^{-i\varphi}\int_a^b g(t)\,dt = \int_a^b \re\big(e^{-i\varphi}g(t)\big)\,dt \le \int_a^b |g(t)|\,dt, \]
where the middle equality holds because the left side is real. Applying this to \(g(t) = f(z(t))z'(t)\),
\[ \left|\int_a^b f(z(t))\,z'(t)\,dt\right| \le \int_a^b |f(z(t))|\,|z'(t)|\,dt \le \sup_{t \in [a, b]}|f(z(t))|\int_a^b |z'(t)|\,dt . \]
For piecewise-smooth curves, add the inequalities for the smooth pieces.</p>` },

    { k: 'def', t: 'Primitives', h: String.raw`
<p>Let \(f\) be a function on an open set \(\Om\). A <b>primitive</b> for \(f\) on \(\Om\) is a function \(F\) that is holomorphic on \(\Om\) and such that \(F'(z) = f(z)\) for all \(z \in \Om\).</p>` },

    { k: 'thm', n: 'Theorem 3.2', t: 'The fundamental theorem for integrals along curves', h: String.raw`
<p>If a continuous function \(f\) has a primitive \(F\) in \(\Om\), and \(\gamma\) is a curve in \(\Om\) that begins at \(w_1\) and ends at \(w_2\), then
\[ \int_\gamma f(z)\dz = F(w_2) - F(w_1) . \]</p>`,
      p: String.raw`
<p><span class="step">Smooth curves.</span> Let \(z : [a, b] \to \C\) parametrize \(\gamma\), so \(z(a) = w_1\) and \(z(b) = w_2\). The function \(t \mapsto F(z(t))\) is differentiable with
\[ \frac{d}{dt}F(z(t)) = F'(z(t))\,z'(t) . \]
This is the chain rule argument of Proposition 2.2 with a real increment: \(F(z(t + s)) - F(z(t)) = \big(F'(z(t)) + \psi(k)\big)k\) with \(k = z(t + s) - z(t)\) and \(\psi(k) \to 0\); divide by \(s\) and let \(s \to 0\). Therefore, by the fundamental theorem of calculus applied to real and imaginary parts,
\[ \int_\gamma f(z)\dz = \int_a^b F'(z(t))\,z'(t)\,dt = \int_a^b \frac{d}{dt}F(z(t))\,dt = F(z(b)) - F(z(a)) . \]</p>
<p><span class="step">Piecewise-smooth curves.</span> Apply the smooth case on each interval \([a_k, a_{k+1}]\). The sum telescopes:
\[ \int_\gamma f(z)\dz = \sum_{k=0}^{n-1}\big(F(z(a_{k+1})) - F(z(a_k))\big) = F(z(a_n)) - F(z(a_0)) = F(w_2) - F(w_1) . \]</p>` },

    { k: 'cor', n: 'Corollary 3.3', t: 'A function with a primitive integrates to zero around closed curves', h: String.raw`
<p>If \(\gamma\) is a closed curve in an open set \(\Om\), and \(f\) is continuous and has a primitive in \(\Om\), then
\[ \int_\gamma f(z)\dz = 0 . \]</p>`,
      p: String.raw`
<p>The end-points of a closed curve coincide, so Theorem 3.2 gives \(F(w_1) - F(w_1) = 0\).</p>` },

    { k: 'ex', t: 'The function 1/z has no primitive in the punctured plane', h: String.raw`
<p>For the unit circle \(C\) with the positive orientation,
\[ \int_C \frac{dz}{z} = 2\pi i \ne 0, \]
so by Corollary 3.3 the function \(f(z) = 1/z\) does not have a primitive in the open set \(\C - \{0\}\). More generally, for an integer \(n\) and the circle \(C_r(z_0)\),
\[ \int_{C_r(z_0)} (z - z_0)^n\dz = \begin{cases} 2\pi i & \text{if } n = -1, \\ 0 & \text{if } n \ne -1 . \end{cases} \]</p>`,
      pl: 'Computation',
      p: String.raw`
<p>Parametrize by \(z(t) = z_0 + re^{it}\), \(0 \le t \le 2\pi\), so \(z'(t) = ire^{it}\). Then
\[ \int_{C_r(z_0)} (z - z_0)^n\dz = \int_0^{2\pi} r^ne^{int}\,ire^{it}\,dt = ir^{n+1}\int_0^{2\pi} e^{i(n+1)t}\,dt . \]
If \(n = -1\) the integrand is \(1\) and the result is \(2\pi i\). If \(n \ne -1\), the integral of \(\cos((n+1)t) + i\sin((n+1)t)\) over a full period is \(0\). This agrees with Corollary 3.3: for \(n \ne -1\) the function \((z - z_0)^n\) has the primitive \((z - z_0)^{n+1}/(n+1)\) on \(\C - \{z_0\}\).</p>` },

    { k: 'cor', n: 'Corollary 3.4', t: 'Zero derivative on a region means constant', h: String.raw`
<p>If \(f\) is holomorphic in a region \(\Om\) and \(f' = 0\), then \(f\) is constant.</p>`,
      p: String.raw`
<p>Fix a point \(w_0 \in \Om\). It suffices to show \(f(w) = f(w_0)\) for every \(w \in \Om\). Since \(\Om\) is open and connected, there is a curve \(\gamma\) in \(\Om\) that joins \(w_0\) to \(w\) (see <a href="#c1-topology">Section 1.2</a>; a polygonal line will do). The function \(f\) is a primitive of \(f'\), so by Theorem 3.2
\[ f(w) - f(w_0) = \int_\gamma f'(z)\dz = 0 . \]
Connectedness is essential: on a union of two disjoint discs a function can take a different constant value on each.</p>` }
  ]);
})();
