/* Chapter 3, full details, part C: homotopies and simply connected domains, the complex logarithm,
   Fourier series and harmonic functions. */
(function () {
  'use strict';
  const CA = window.CA;

  /* ------------------------------------------------------------------ 3.5 */
  CA.detail('c3-homotopy', [
    { k: 'rem', t: 'What is being generalised', h: String.raw`
<p>The key to Cauchy's theorem in a disc, and for toy contours, was the existence of primitives. The question now is to find the general form: for which regions does every holomorphic function have a primitive, and when do two curves with the same end-points give the same integral? The answer is in terms of deforming curves.</p>` },

    { k: 'def', t: 'Homotopic curves', h: String.raw`
<p>Let \(\gamma_0\) and \(\gamma_1\) be two curves in an open set \(\Om\) with common end-points. So if \(\gamma_0(t)\) and \(\gamma_1(t)\) are two parametrizations defined on \([a, b]\), we have
\[ \gamma_0(a) = \gamma_1(a) = \alpha \qquad\text{and}\qquad \gamma_0(b) = \gamma_1(b) = \beta . \]
These two curves are said to be <b>homotopic in \(\Om\)</b> if for each \(0 \le s \le 1\) there exists a curve \(\gamma_s \subset \Om\), parametrized by \(\gamma_s(t)\) defined on \([a, b]\), such that for every \(s\)
\[ \gamma_s(a) = \alpha \qquad\text{and}\qquad \gamma_s(b) = \beta, \]
and for all \(t \in [a, b]\)
\[ \gamma_s(t)\big|_{s=0} = \gamma_0(t) \qquad\text{and}\qquad \gamma_s(t)\big|_{s=1} = \gamma_1(t) . \]
Moreover, \(\gamma_s(t)\) should be jointly continuous in \(s \in [0, 1]\) and \(t \in [a, b]\).</p>
<p>Loosely speaking, two curves are homotopic if one can be deformed into the other by a continuous transformation without ever leaving \(\Om\).</p>` },

    { k: 'thm', n: 'Theorem 5.1', t: 'Homotopic curves give the same integral', h: String.raw`
<p>If \(f\) is holomorphic in \(\Om\), then
\[ \int_{\gamma_0} f(z)\dz = \int_{\gamma_1} f(z)\dz \]
whenever the two curves \(\gamma_0\) and \(\gamma_1\) are homotopic in \(\Om\).</p>`,
      p: String.raw`
<p>The key is to show that if two curves are close to each other and have the same end-points, then the integrals over these curves are equal.</p>
<p><span class="step">Step 1: room around the deformation.</span> The function \(F(s, t) = \gamma_s(t)\) is continuous on \([0, 1] \times [a, b]\), so its image \(K\) is compact. We claim there exists \(\eps > 0\) such that every disc of radius \(3\eps\) centred at a point of \(K\) is completely contained in \(\Om\). If not, for every \(\ell \ge 1\) there are points \(z_\ell \in K\) and \(w_\ell\) in the complement of \(\Om\) with \(|z_\ell - w_\ell| < 1/\ell\). By compactness of \(K\), a subsequence \(z_{\ell_k}\) converges to a point \(z \in K \subset \Om\). Then \(w_{\ell_k} \to z\) as well, and since the complement of \(\Om\) is closed, \(z \in \Om^c\). This is a contradiction.</p>
<p><span class="step">Step 2: nearby curves.</span> By the uniform continuity of \(F\), select \(\delta > 0\) so that
\[ \sup_{t \in [a, b]}|\gamma_{s_1}(t) - \gamma_{s_2}(t)| < \eps \qquad\text{whenever } |s_1 - s_2| < \delta . \]
Fix \(s_1\) and \(s_2\) with \(|s_1 - s_2| < \delta\).</p>
<p><span class="step">Step 3: a chain of discs.</span> Choose a partition \(a = t_0 < t_1 < \dots < t_{n+1} = b\) so fine that each of the two curves moves by less than \(\eps\) on each interval \([t_i, t_{i+1}]\) (uniform continuity again). Put
\[ z_i = \gamma_{s_1}(t_i), \qquad w_i = \gamma_{s_2}(t_i), \qquad D_i = D_{2\eps}(z_i), \qquad i = 0, \dots, n . \]
Then \(D_i \subset \Om\) by Step 1; the pieces of both curves for \(t \in [t_i, t_{i+1}]\) lie in \(D_i\); and
\[ z_i,\ z_{i+1},\ w_i,\ w_{i+1} \in D_i . \]
Indeed \(|w_{i+1} - z_i| \le |w_{i+1} - z_{i+1}| + |z_{i+1} - z_i| < 2\eps\), and the other cases are easier. Also \(z_0 = w_0 = \alpha\) is the common beginning point and \(z_{n+1} = w_{n+1} = \beta\) the common end-point.</p>
<p><span class="step">Step 4: local primitives fit together.</span> On each disc \(D_i\), let \(F_i\) denote a primitive of \(f\) (<a href="#c2-primitives/i-theorem-2-1">Theorem 2.1 of Chapter 2</a>). On the intersection of \(D_i\) and \(D_{i+1}\), which is connected, \(F_i\) and \(F_{i+1}\) are two primitives of the same function, so they differ by a constant. The points \(z_{i+1}\) and \(w_{i+1}\) both lie in \(D_i \cap D_{i+1}\). Therefore
\[ F_{i+1}(z_{i+1}) - F_i(z_{i+1}) = F_{i+1}(w_{i+1}) - F_i(w_{i+1}), \]
hence
\[ F_{i+1}(z_{i+1}) - F_{i+1}(w_{i+1}) = F_i(z_{i+1}) - F_i(w_{i+1}) . \tag{5} \]</p>
<p><span class="step">Step 5: telescoping.</span> Since the piece of \(\gamma_{s_1}\) from \(z_i\) to \(z_{i+1}\) lies in \(D_i\), where \(F_i\) is a primitive, its contribution is \(F_i(z_{i+1}) - F_i(z_i)\), and similarly for \(\gamma_{s_2}\). So
\[ \begin{aligned} \int_{\gamma_{s_1}} f - \int_{\gamma_{s_2}} f &= \sum_{i=0}^n \big[F_i(z_{i+1}) - F_i(z_i)\big] - \sum_{i=0}^n \big[F_i(w_{i+1}) - F_i(w_i)\big] \\ &= \sum_{i=0}^n \Big[\big(F_i(z_{i+1}) - F_i(w_{i+1})\big) - \big(F_i(z_i) - F_i(w_i)\big)\Big] . \end{aligned} \]
By (5), the first parenthesis of the \(i\)-th term equals \(F_{i+1}(z_{i+1}) - F_{i+1}(w_{i+1})\), which cancels the second parenthesis of the \((i+1)\)-st term. What remains is
\[ \big(F_n(z_{n+1}) - F_n(w_{n+1})\big) - \big(F_0(z_0) - F_0(w_0)\big) = 0, \]
because the two curves have the same beginning and end points. Thus \(\int_{\gamma_{s_1}} f = \int_{\gamma_{s_2}} f\).</p>
<p><span class="step">Step 6: from 0 to 1.</span> Subdivide \([0, 1]\) into subintervals \([s_i, s_{i+1}]\) of length less than \(\delta\). Finitely many applications of the above argument lead from \(\gamma_0\) to \(\gamma_1\).</p>` },

    { k: 'def', t: 'Simply connected regions', h: String.raw`
<p>A region \(\Om\) in the complex plane is <b>simply connected</b> if any two curves in \(\Om\) with the same end-points are homotopic.</p>` },

    { k: 'ex', t: 'Four examples', h: String.raw`
<p><b>1. A disc \(D\) is simply connected.</b> If \(\gamma_0(t)\) and \(\gamma_1(t)\) are two curves lying in \(D\), define \(\gamma_s(t) = (1 - s)\gamma_0(t) + s\gamma_1(t)\). The same argument works whenever \(D\) is replaced by a rectangle or, more generally, by any open <i>convex</i> set.</p>
<p><b>2. The slit plane \(\Om = \C - \{(-\infty, 0]\}\) is simply connected.</b></p>
<p><b>3.</b> With some effort one can show that the interior of a toy contour is simply connected. This requires that one divides the interior into several subregions. <span class="src">Exercise 4</span></p>
<p><b>4. The punctured plane \(\C - \{0\}\) is not simply connected.</b> Intuitively, the upper and lower unit half circles from \(1\) to \(-1\) cannot be deformed into each other without passing through the origin.</p>`,
      pl: 'Verification',
      p: String.raw`
<p><b>1.</b> For fixed \(t\), the point \(\gamma_s(t)\) lies on the segment joining \(\gamma_0(t)\) to \(\gamma_1(t)\), which is in \(D\) by convexity. The end-points stay fixed, and \(\gamma_s(t)\) is jointly continuous.</p>
<p><b>2.</b> For a pair of curves \(\gamma_0, \gamma_1\) in \(\Om\), write \(\gamma_j(t) = r_j(t)e^{i\theta_j(t)}\) with \(r_j(t)\) continuous and strictly positive, and \(\theta_j(t)\) continuous with \(|\theta_j(t)| < \pi\). Then define
\[ \gamma_s(t) = r_s(t)e^{i\theta_s(t)}, \qquad r_s(t) = (1 - s)r_0(t) + sr_1(t), \quad \theta_s(t) = (1 - s)\theta_0(t) + s\theta_1(t) . \]
Since \(r_s(t) > 0\) and \(|\theta_s(t)| < \pi\), we have \(\gamma_s(t) \in \Om\) whenever \(0 \le s \le 1\).</p>
<p><b>4.</b> A rigorous proof follows from Corollary 5.3 below: if \(\C - \{0\}\) were simply connected, the integral of \(1/z\) over the unit circle would be \(0\), but it is \(2\pi i\).</p>` },

    { k: 'thm', n: 'Theorem 5.2', t: 'Primitives exist in simply connected domains', h: String.raw`
<p>Any holomorphic function in a simply connected domain has a primitive.</p>`,
      p: String.raw`
<p>Fix a point \(z_0\) in \(\Om\) and define
\[ F(z) = \int_\gamma f(w)\,dw, \]
where the integral is taken over any curve in \(\Om\) joining \(z_0\) to \(z\). This definition is independent of the curve chosen: \(\Om\) is simply connected, so if \(\tilde\gamma\) is another curve in \(\Om\) joining \(z_0\) and \(z\), it is homotopic to \(\gamma\), and by Theorem 5.1 the two integrals agree.</p>
<p>Now let \(h\) be so small that the segment \(\eta\) from \(z\) to \(z + h\) lies in \(\Om\). A curve to \(z + h\) is obtained by following \(\gamma\) and then \(\eta\), so
\[ F(z + h) - F(z) = \int_\eta f(w)\,dw . \]
Arguing as in the proof of <a href="#c2-primitives/i-theorem-2-1">Theorem 2.1 of Chapter 2</a> (write \(f(w) = f(z) + \psi(w)\) with \(\psi(w) \to 0\) as \(w \to z\)),
\[ \lim_{h \to 0}\frac{F(z + h) - F(z)}{h} = f(z) . \]</p>` },

    { k: 'cor', n: 'Corollary 5.3', t: 'Cauchy’s theorem in simply connected regions', h: String.raw`
<p>If \(f\) is holomorphic in the simply connected region \(\Om\), then
\[ \int_\gamma f(z)\dz = 0 \]
for any closed curve \(\gamma\) in \(\Om\).</p>`,
      p: String.raw`
<p>By Theorem 5.2, \(f\) has a primitive in \(\Om\), and the integral of a function with a primitive over a closed curve vanishes (<a href="#c1-integration/i-corollary-3-3">Corollary 3.3 of Chapter 1</a>).</p>
<p>The fact that the punctured plane is not simply connected now follows rigorously: the integral of \(1/z\) over the unit circle is \(2\pi i\), and not \(0\).</p>` }
  ]);

  /* ------------------------------------------------------------------ 3.6 */
  CA.detail('c3-log', [
    { k: 'rem', t: 'The difficulty', h: String.raw`
<p>Suppose we wish to define the logarithm of a non-zero complex number. If \(z = re^{i\theta}\), and we want the logarithm to be the inverse of the exponential, then it is natural to set
\[ \log z = \log r + i\theta . \]
Here \(\log r\) denotes the standard logarithm of the positive number \(r\). The trouble with this definition is that \(\theta\) is unique only up to an integer multiple of \(2\pi\). For a given \(z\) we can fix a choice of \(\theta\), and if \(z\) varies only a little this determines the corresponding choice of \(\theta\) uniquely (assuming we require that \(\theta\) varies continuously with \(z\)). So "locally" the logarithm can be defined unambiguously, but this will not work "globally": if \(z\) goes around the origin and then returns to its original position, \(\theta\) does not return to its original value, but differs by \(2\pi\). The logarithm is therefore not single-valued.</p>
<p>To make sense of it as a single-valued function, we must restrict the set on which it is defined. This is the so-called choice of a <b>branch</b> or <b>sheet</b> of the logarithm. Simply connected domains lead to a natural global definition of a branch.</p>` },

    { k: 'thm', n: 'Theorem 6.1', t: 'Existence of a branch of the logarithm', h: String.raw`
<p>Suppose that \(\Om\) is simply connected with \(1 \in \Om\), and \(0 \notin \Om\). Then in \(\Om\) there is a branch of the logarithm \(F(z) = \log_\Om(z)\) so that</p>
<ul><li>(i) \(F\) is holomorphic in \(\Om\),</li>
<li>(ii) \(e^{F(z)} = z\) for all \(z \in \Om\),</li>
<li>(iii) \(F(r) = \log r\) whenever \(r\) is a real number near \(1\).</li></ul>
<p>In other words, each branch \(\log_\Om(z)\) is an extension of the standard logarithm defined for positive numbers.</p>`,
      p: String.raw`
<p>We shall construct \(F\) as a primitive of the function \(1/z\). Since \(0 \notin \Om\), the function \(f(z) = 1/z\) is holomorphic in \(\Om\). Define
\[ \log_\Om(z) = F(z) = \int_\gamma f(w)\,dw, \]
where \(\gamma\) is any curve in \(\Om\) connecting \(1\) to \(z\). Since \(\Om\) is simply connected, this definition does not depend on the path chosen.</p>
<p><span class="step">(i)</span> Arguing as in the proof of Theorem 5.2, \(F\) is holomorphic and \(F'(z) = 1/z\) for all \(z \in \Om\).</p>
<p><span class="step">(ii)</span> It suffices to show that \(ze^{-F(z)} = 1\). Differentiate the left side:
\[ \frac{d}{dz}\Big(ze^{-F(z)}\Big) = e^{-F(z)} - zF'(z)e^{-F(z)} = \big(1 - zF'(z)\big)e^{-F(z)} = 0 . \]
Since \(\Om\) is connected, \(ze^{-F(z)}\) is constant (<a href="#c1-integration/i-corollary-3-4">Corollary 3.4 of Chapter 1</a>). Evaluating at \(z = 1\), and noting that \(F(1) = 0\), this constant must be \(1\).</p>
<p><span class="step">(iii)</span> If \(r\) is real and close to \(1\), we can choose as a path from \(1\) to \(r\) a line segment on the real axis, so that
\[ F(r) = \int_1^r \frac{dx}{x} = \log r, \]
by the usual formula for the standard logarithm.</p>` },

    { k: 'def', t: 'The principal branch', h: String.raw`
<p>In the slit plane \(\Om = \C - \{(-\infty, 0]\}\) we have the <b>principal branch</b> of the logarithm
\[ \log z = \log r + i\theta, \qquad\text{where } z = re^{i\theta} \text{ with } |\theta| < \pi . \]
(Here the subscript \(\Om\) is dropped.)</p>`,
      pl: 'Why the branch of Theorem 6.1 is given by this formula',
      p: String.raw`
<p>The slit plane is simply connected and contains \(1\) but not \(0\), so Theorem 6.1 applies. If \(z = re^{i\theta}\) with \(|\theta| < \pi\), take as path of integration the line segment from \(1\) to \(r\) followed by the arc \(\eta\) of the circle of radius \(r\) from \(r\) to \(z\), parametrized by \(w = re^{it}\) with \(t\) from \(0\) to \(\theta\). Both pieces lie in \(\Om\). Then
\[ \log z = \int_1^r \frac{dx}{x} + \int_\eta \frac{dw}{w} = \log r + \int_0^\theta \frac{ire^{it}}{re^{it}}\,dt = \log r + i\theta . \]</p>` },

    { k: 'rem', t: 'The logarithm of a product is not the sum of the logarithms', h: String.raw`
<p>An important observation is that in general
\[ \log(z_1z_2) \ne \log z_1 + \log z_2 . \]
For example, if \(z_1 = e^{2\pi i/3} = z_2\), then for the principal branch
\[ \log z_1 = \log z_2 = \frac{2\pi i}{3}, \]
and since \(z_1z_2 = e^{4\pi i/3} = e^{-2\pi i/3}\), we have \(\log(z_1z_2) = -\dfrac{2\pi i}{3} \ne \dfrac{4\pi i}{3} = \log z_1 + \log z_2\). The two sides always agree up to an integer multiple of \(2\pi i\), since both are logarithms of \(z_1z_2\).</p>` },

    { k: 'fact', t: 'Taylor expansion of the principal branch', h: String.raw`
<p>For the principal branch of the logarithm,
\[ \log(1 + z) = z - \frac{z^2}{2} + \frac{z^3}{3} - \cdots = \sum_{n=1}^\infty \frac{(-1)^{n+1}}{n}\,z^n \qquad\text{for } |z| < 1 . \]</p>`,
      p: String.raw`
<p>If \(|z| < 1\) then \(\re(1 + z) > 0\), so \(1 + z\) lies in the slit plane and the left side is holomorphic in the unit disc, with derivative \(1/(1 + z)\) by the chain rule. The series on the right has radius of convergence \(1\), and differentiating it term by term gives
\[ \sum_{n=1}^\infty (-1)^{n+1}z^{n-1} = \frac1{1 + z} . \]
So the derivative of both sides equals \(1/(1 + z)\), and they differ by a constant. Since both sides are equal to \(0\) at \(z = 0\), this constant must be \(0\).</p>` },

    { k: 'def', t: 'Complex powers', h: String.raw`
<p>Having defined a logarithm on a simply connected domain, we can define the powers \(z^\alpha\) for any \(\alpha \in \C\). If \(\Om\) is simply connected with \(1 \in \Om\) and \(0 \notin \Om\), choose the branch of the logarithm with \(\log 1 = 0\) as above, and define
\[ z^\alpha = e^{\alpha\log z} . \]
Note that \(1^\alpha = 1\), and that if \(\alpha = 1/n\), then
\[ \big(z^{1/n}\big)^n = \prod_{k=1}^n e^{\frac1n\log z} = e^{\sum_{k=1}^n \frac1n\log z} = e^{\log z} = z . \]
So \(z^{1/n}\) is a holomorphic \(n\)-th root of \(z\) on \(\Om\). The function \(z^\alpha\) is holomorphic in \(\Om\) with derivative \(\alpha z^{\alpha - 1}\), by the chain rule.</p>` },

    { k: 'fact', t: 'Every non-zero number is an exponential', h: String.raw`
<p>Every non-zero complex number \(w\) can be written as \(w = e^z\). The solutions \(z\) differ from one another by integer multiples of \(2\pi i\).</p>`,
      p: String.raw`
<p>Write \(w = re^{i\theta}\) with \(r > 0\). Then \(e^{\log r + i\theta} = e^{\log r}e^{i\theta} = w\). If \(e^{z} = e^{z'}\) then \(e^{z - z'} = 1\); writing \(z - z' = a + ib\), this says \(e^a = 1\) and \(\cos b + i\sin b = 1\), that is, \(a = 0\) and \(b \in 2\pi\Z\).</p>` },

    { k: 'thm', n: 'Theorem 6.2', t: 'Logarithm of a nowhere vanishing function', h: String.raw`
<p>If \(f\) is a nowhere vanishing holomorphic function in a simply connected region \(\Om\), then there exists a holomorphic function \(g\) on \(\Om\) such that
\[ f(z) = e^{g(z)} . \]
The function \(g(z)\) in the theorem can be denoted by \(\log f(z)\), and determines a "branch" of that logarithm.</p>`,
      p: String.raw`
<p>Fix a point \(z_0\) in \(\Om\), and define
\[ g(z) = \int_\gamma \frac{f'(w)}{f(w)}\,dw + c_0, \]
where \(\gamma\) is any path in \(\Om\) connecting \(z_0\) to \(z\), and \(c_0\) is a complex number so that \(e^{c_0} = f(z_0)\) (it exists by the previous fact, since \(f(z_0) \ne 0\)). The function \(f'/f\) is holomorphic in \(\Om\) because \(f\) never vanishes, and the definition is independent of the path \(\gamma\) since \(\Om\) is simply connected.</p>
<p>Arguing as in the proof of Theorem 5.2, \(g\) is holomorphic with
\[ g'(z) = \frac{f'(z)}{f(z)}, \]
and a simple calculation gives
\[ \frac{d}{dz}\Big(f(z)e^{-g(z)}\Big) = \big(f'(z) - f(z)g'(z)\big)e^{-g(z)} = 0, \]
so that \(f(z)e^{-g(z)}\) is constant on the connected set \(\Om\). Evaluating at \(z_0\) we find \(f(z_0)e^{-c_0} = 1\), so that \(f(z) = e^{g(z)}\) for all \(z \in \Om\).</p>` },

    { k: 'rem', t: 'Roots of a nowhere vanishing function', h: String.raw`
<p>In the situation of Theorem 6.2, the function \(e^{g(z)/n}\) is a holomorphic \(n\)-th root of \(f\) on \(\Om\). In particular a nowhere vanishing holomorphic function on a simply connected region has a holomorphic square root. This is the form in which the theorem enters the proof of the Riemann mapping theorem (<a href="#c8-riemann">Section 8.4</a>). The function \(g\) is unique up to adding an integer multiple of \(2\pi i\): if \(e^{g_1} = e^{g_2}\), then \((g_1 - g_2)/2\pi i\) is a continuous integer-valued function on a connected set, hence constant.</p>` }
  ]);

  /* ------------------------------------------------------------------ 3.7 */
  CA.detail('c3-fourier', [
    { k: 'rem', t: 'The connection', h: String.raw`
<p>Suppose that \(f\) is holomorphic in a disc \(D_R(z_0)\), so that \(f\) has a power series expansion
\[ f(z) = \sum_{n=0}^\infty a_n(z - z_0)^n \]
that converges in that disc. On a circle \(|z - z_0| = r\) with \(0 < r < R\), that is, for \(z = z_0 + re^{i\theta}\), this reads
\[ f(z_0 + re^{i\theta}) = \sum_{n=0}^\infty a_nr^ne^{in\theta} . \]
This is a Fourier series in \(\theta\) in which only the frequencies \(n \ge 0\) occur. The theorem below says precisely that: the Fourier coefficients of the function \(\theta \mapsto f(z_0 + re^{i\theta})\) are \(a_nr^n\) for \(n \ge 0\) and vanish for \(n < 0\).</p>` },

    { k: 'thm', n: 'Theorem 7.1', t: 'Power series coefficients as Fourier coefficients', h: String.raw`
<p>The coefficients of the power series expansion of \(f\) are given by
\[ a_n = \frac1{2\pi r^n}\int_0^{2\pi} f(z_0 + re^{i\theta})\,e^{-in\theta}\,d\theta \]
for all \(n \ge 0\) and \(0 < r < R\). Moreover,
\[ 0 = \frac1{2\pi r^n}\int_0^{2\pi} f(z_0 + re^{i\theta})\,e^{-in\theta}\,d\theta \]
whenever \(n < 0\).</p>`,
      p: String.raw`
<p>Since \(f^{(n)}(z_0) = a_nn!\), the Cauchy integral formula for derivatives gives
\[ a_n = \frac1{2\pi i}\int_\gamma \frac{f(\zeta)}{(\zeta - z_0)^{n+1}}\dzeta, \]
where \(\gamma\) is a circle of radius \(0 < r < R\) centred at \(z_0\) and with the positive orientation. Choosing \(\zeta = z_0 + re^{i\theta}\) for the parametrization of this circle, so that \(d\zeta = rie^{i\theta}d\theta\), we find that for \(n \ge 0\)
\[ a_n = \frac1{2\pi i}\int_0^{2\pi}\frac{f(z_0 + re^{i\theta})}{(re^{i\theta})^{n+1}}\,rie^{i\theta}\,d\theta = \frac1{2\pi r^n}\int_0^{2\pi} f(z_0 + re^{i\theta})\,e^{-in\theta}\,d\theta . \]</p>
<p>Finally, even when \(n < 0\), the same calculation shows that we still have the identity
\[ \frac1{2\pi r^n}\int_0^{2\pi} f(z_0 + re^{i\theta})\,e^{-in\theta}\,d\theta = \frac1{2\pi i}\int_\gamma \frac{f(\zeta)}{(\zeta - z_0)^{n+1}}\dzeta . \]
Since \(-n - 1 \ge 0\), the function \(f(\zeta)(\zeta - z_0)^{-n-1}\) is holomorphic in the disc, and by Cauchy's theorem the last integral vanishes.</p>` },

    { k: 'cor', n: 'Corollary 7.2', t: 'Mean-value property', h: String.raw`
<p>If \(f\) is holomorphic in a disc \(D_R(z_0)\), then
\[ f(z_0) = \frac1{2\pi}\int_0^{2\pi} f(z_0 + re^{i\theta})\,d\theta \qquad\text{for any } 0 < r < R . \]
The value at the centre is the average of the values on any circle around it.</p>`,
      p: String.raw`
<p>Take \(n = 0\) in Theorem 7.1 and recall that \(a_0 = f(z_0)\).</p>` },

    { k: 'cor', n: 'Corollary 7.3', t: 'Mean-value property for the real part', h: String.raw`
<p>If \(f\) is holomorphic in a disc \(D_R(z_0)\), and \(u = \re(f)\), then
\[ u(z_0) = \frac1{2\pi}\int_0^{2\pi} u(z_0 + re^{i\theta})\,d\theta \qquad\text{for any } 0 < r < R . \]</p>`,
      p: String.raw`
<p>Take the real parts of both sides of Corollary 7.2. The real part of an integral of a complex-valued function over a real interval is the integral of its real part.</p>` },

    { k: 'def', t: 'Harmonic functions', h: String.raw`
<p>A real-valued function \(u\) on an open set is <b>harmonic</b> if it is twice continuously differentiable and satisfies Laplace's equation
\[ \Delta u = \frac{\partial^2u}{\partial x^2} + \frac{\partial^2u}{\partial y^2} = 0 . \]
If \(f = u + iv\) is holomorphic, then \(u\) and \(v\) are harmonic: \(f\) is infinitely differentiable, and by the Cauchy–Riemann equations \(u_{xx} = (v_y)_x = (v_x)_y = -u_{yy}\), and similarly for \(v\).</p>` },

    { k: 'fact', t: 'Every harmonic function in a disc is the real part of a holomorphic function', h: String.raw`
<p>If \(u\) is harmonic in a disc \(D\), there is a holomorphic function \(f\) in \(D\) with \(u = \re(f)\). Consequently harmonic functions have the mean-value property: if \(u\) is harmonic in \(D_R(z_0)\), then
\[ u(z_0) = \frac1{2\pi}\int_0^{2\pi} u(z_0 + re^{i\theta})\,d\theta \qquad\text{for } 0 < r < R . \]
<span class="src">Exercise 12 in Chapter 2</span></p>`,
      p: String.raw`
<p>Let
\[ g = 2\,\pd{u}{z} = \pd{u}{x} - i\pd{u}{y} . \]
Its real part \(U = u_x\) and imaginary part \(V = -u_y\) are continuously differentiable and satisfy the Cauchy–Riemann equations: \(U_x = u_{xx} = -u_{yy} = V_y\) because \(u\) is harmonic, and \(U_y = u_{xy} = u_{yx} = -V_x\) by the equality of mixed partial derivatives. By <a href="#c1-holomorphic/i-theorem-2-4">Theorem 2.4 of Chapter 1</a>, \(g\) is holomorphic in \(D\).</p>
<p>A holomorphic function in a disc has a primitive (Theorem 2.1 of Chapter 2): let \(F' = g\) and write \(F = A + iB\). By Proposition 2.3 of Chapter 1, \(F' = 2\,\partial A/\partial z = A_x - iA_y\). Comparing with \(g\) gives \(A_x = u_x\) and \(A_y = u_y\), so \(A - u\) has vanishing gradient in \(D\) and is a real constant \(c\). Then \(f = F - c\) is holomorphic with \(\re(f) = u\). The mean-value property now follows from Corollary 7.3.</p>` }
  ]);
})();
