/* Chapter 8, full details, part C: conformal mappings onto polygons. The three examples, the
   Schwarz-Christoffel integral, boundary behaviour, the mapping formula, elliptic integrals. */
(function () {
  'use strict';
  const CA = window.CA;

  CA.detail('c8-polygons', [
    { k: 'rem', t: 'The aim of the section', h: String.raw`
<p>The Riemann mapping theorem guarantees the existence of a conformal map from any proper, simply connected open set to the disc, or equivalently to the upper half-plane, but it gives little insight as to the exact form of this map. It is unreasonable to ask for an explicit formula in general. There is, however, a class of open sets for which there are nice formulas: the polygons. The aim is to prove the <b>Schwarz–Christoffel formula</b>, which describes the conformal maps from the disc (or upper half-plane) to polygons.</p>` },

    { k: 'ex', n: 'Example 1', t: 'The sector, written as an integral', h: String.raw`
<p>The conformal map from the upper half-plane to the sector \(\{z : 0 < \arg z < \alpha\pi\}\), with \(0 < \alpha < 2\), is \(f(z) = z^\alpha\). Anticipating the Schwarz–Christoffel formula, write
\[ z^\alpha = f(z) = \int_0^z f'(\zeta)\dzeta = \alpha\int_0^z \zeta^{-\beta}\dzeta, \qquad \alpha + \beta = 1, \]
where the integral is taken along any path in the upper half-plane (by continuity and Cauchy's theorem, the path may lie in the closure of the upper half-plane).</p>`,
      pl: 'Reading the boundary behaviour off the integral',
      p: String.raw`
<p>The behaviour of \(f\) is clear from the definition, but studying it through the integral shows what will happen in general.</p>
<p>First, \(\zeta^{-\beta}\) is integrable near \(0\) since \(\beta < 1\); therefore \(f(0) = 0\). When \(z = x\) is real and positive, \(f'(x) = \alpha x^{\alpha - 1}\) is positive, and it is not integrable at \(\infty\). Therefore, as \(x\) travels from \(0\) to \(\infty\), \(f(x)\) increases from \(0\) to \(\infty\): \(f\) maps \([0, \infty)\) to \([0, \infty)\).</p>
<p>On the other hand, when \(z = x\) is negative,
\[ f'(x) = \alpha|x|^{\alpha - 1}e^{i\pi(\alpha - 1)} = -\alpha|x|^{\alpha - 1}e^{i\pi\alpha}, \]
so \(f\) maps the segment \((-\infty, 0]\) to \((e^{i\pi\alpha}\infty, 0]\). The point is that \(f'\) has <i>constant argument</i> on each of the two half-lines, so each is mapped to a straight ray, and the argument of \(f'\) jumps by \(\beta\pi\) at the origin, so the two rays meet at the interior angle \(\pi - \beta\pi = \alpha\pi\).</p>` },

    { k: 'ex', n: 'Example 2', t: 'The half-strip: an arcsine', h: String.raw`
<p>For \(z \in \H\) consider
\[ f(z) = \int_0^z \frac{d\zeta}{(1 - \zeta^2)^{1/2}}, \]
where the integral is taken from \(0\) to \(z\) along any path in the closed upper half-plane, and the branch of \((1 - \zeta^2)^{1/2}\) is the one that is holomorphic in the upper half-plane and positive when \(-1 < \zeta < 1\). Then \(f\) maps the real line to the boundary of the half-strip \(\{w : -\pi/2 < \re(w) < \pi/2,\ \im(w) > 0\}\). In fact \(f\) is the inverse of \(\sin z\), and takes \(\H\) conformally to the interior of that half-strip.</p>`,
      pl: 'Verification',
      p: String.raw`
<p><span class="step">The branch on the real axis.</span> For \(\zeta\) slightly above the real axis with \(\re\zeta > 1\), the number \(1 - \zeta\) is just below the negative real axis, so its argument is close to \(-\pi\) and \((1 - \zeta)^{1/2} \approx -i|\zeta - 1|^{1/2}\), while \((1 + \zeta)^{1/2} > 0\). As a result
\[ \begin{aligned} (1 - \zeta^2)^{-1/2} &= i(\zeta^2 - 1)^{-1/2} && \text{when } \zeta > 1, \\ (1 - \zeta^2)^{-1/2} &= -i(\zeta^2 - 1)^{-1/2} && \text{when } \zeta < -1 . \end{aligned} \]</p>
<p><span class="step">The three pieces of the real line.</span> Since \(\int_0^1 (1 - x^2)^{-1/2}dx = \pi/2\), we have \(f(\pm1) = \pm\pi/2\), and since \(f'(x) > 0\) for \(-1 < x < 1\), \(f\) maps the segment \([-1, 1]\) to \([-\pi/2, \pi/2]\). Moreover
\[ \begin{gathered} f(x) = \frac\pi2 + \int_1^x f'(y)\,dy = \frac\pi2 + i\int_1^x \frac{dy}{(y^2 - 1)^{1/2}} \quad\text{when } x > 1, \\ \text{and}\quad \int_1^\infty \frac{dx}{(x^2 - 1)^{1/2}} = \infty . \end{gathered} \]
Thus, as \(x\) travels along \([1, \infty)\), the image traverses the infinite vertical half-line going up from \(\pi/2\). Similarly \((-\infty, -1]\) is mapped to the vertical half-line above \(-\pi/2\).</p>
<p><span class="step">Why f is the inverse of the sine.</span> By Example 8 of <a href="#c8-conformal">Section 8.1</a>, \(\sin\) maps the half-strip conformally onto \(\H\); let \(g : \H \to\) half-strip be its inverse. Differentiating \(\sin(g(z)) = z\) gives \(g'(z)\cos(g(z)) = 1\), and \(\cos^2(g(z)) = 1 - \sin^2(g(z)) = 1 - z^2\). So \(g'(z)^2 = 1/(1 - z^2) = f'(z)^2\) on \(\H\), and \(g'/f'\) is a continuous function with values \(\pm1\) on the connected set \(\H\), hence constant. As \(z \to 0\), \(g(z) \to 0\) and \(\cos(g(z)) \to 1\), so \(g'(z) \to 1 = f'(0)\); the constant is \(+1\). Thus \(g - f\) is constant, and it tends to \(0\) at the origin. Hence \(f = g\).</p>` },

    { k: 'ex', n: 'Example 3', t: 'The rectangle: an elliptic integral', h: String.raw`
<p>For \(z \in \H\) take
\[ f(z) = \int_0^z \frac{d\zeta}{[(1 - \zeta^2)(1 - k^2\zeta^2)]^{1/2}}, \]
where \(k\) is a fixed real number with \(0 < k < 1\), and the branch of \([(1 - \zeta^2)(1 - k^2\zeta^2)]^{1/2}\) in the upper half-plane is the one that is positive when \(\zeta\) is real and \(-1 < \zeta < 1\). Integrals of this kind are called <b>elliptic integrals</b>, because variants of these arise in the calculation of the arc-length of an ellipse. Then \(f\) maps the real axis onto the rectangle with vertices \(-K,\ K,\ K + iK',\ -K + iK'\), where
\[ K = \int_0^1 \frac{dx}{[(1 - x^2)(1 - k^2x^2)]^{1/2}}, \qquad K' = \int_1^{1/k} \frac{dx}{[(x^2 - 1)(1 - k^2x^2)]^{1/2}} . \]
The point at infinity corresponds to the mid-point \(iK'\) of the upper side.</p>`,
      pl: 'Verification',
      p: String.raw`
<p>Divide the real axis into four "segments" with division points \(-1/k, -1, 1, 1/k\): the segments are \([-1/k, -1]\), \([-1, 1]\), \([1, 1/k]\), and the union of the two half-lines \([1/k, \infty)\) and \((-\infty, -1/k]\).</p>
<p><span class="step">The segment [−1, 1].</span> It is clear from the definitions that \(f(\pm1) = \pm K\), and since \(f'(x) > 0\) when \(-1 < x < 1\), \(f\) maps \([-1, 1]\) to \([-K, K]\).</p>
<p><span class="step">The segment [1, 1/k].</span> As in Example 2, passing \(\zeta = 1\) in the upper half-plane multiplies the integrand by \(i\):
\[ f(x) = K + i\int_1^x \frac{d\zeta}{[(\zeta^2 - 1)(1 - k^2\zeta^2)]^{1/2}} \qquad\text{if } 1 < x < 1/k, \]
so \(f\) maps \([1, 1/k]\) to \([K, K + iK']\). Similarly \(f\) maps \([-1/k, -1]\) to \([-K + iK', -K]\).</p>
<p><span class="step">The half-line beyond 1/k.</span> Passing \(\zeta = 1/k\) multiplies the integrand by \(i\) once more, so when \(x > 1/k\)
\[ f'(x) = -\frac1{[(x^2 - 1)(k^2x^2 - 1)]^{1/2}}, \qquad f(x) = K + iK' - \int_{1/k}^x \frac{dx}{[(x^2 - 1)(k^2x^2 - 1)]^{1/2}} . \]
However,
\[ \int_{1/k}^\infty \frac{dx}{[(x^2 - 1)(k^2x^2 - 1)]^{1/2}} = \int_0^1 \frac{du}{[(1 - u^2)(1 - k^2u^2)]^{1/2}} = K, \]
as can be seen by the change of variables \(x = 1/(ku)\): then \(x^2 - 1 = \frac{1 - k^2u^2}{k^2u^2}\), \(k^2x^2 - 1 = \frac{1 - u^2}{u^2}\) and \(dx = -\frac{du}{ku^2}\). Thus \(f\) maps \([1/k, \infty)\) to the segment \([K + iK', iK')\). Similarly \(f\) maps \((-\infty, -1/k]\) to \([-K + iK', iK')\).</p>
<p>Altogether \(f\) maps the real axis onto the rectangle. That \(f\) maps \(\H\) conformally onto the interior is proved at the end of this page.</p>` },

    { k: 'rem', t: 'Two problems raised by the examples', h: String.raw`
<p>First, generalise the examples: define the Schwarz–Christoffel integral and prove that it maps the real line to a polygonal line (Proposition 4.1).</p>
<p>Second, in the examples little was inferred about the behaviour of \(f\) in \(\H\) itself; in particular it was not shown from the integral that \(f\) maps \(\H\) conformally to the interior of the corresponding polygon. After a careful study of the boundary behaviour of conformal maps (Theorem 4.2), one proves that the conformal map from the upper half-plane to a simply connected region bounded by a polygonal line is essentially given by a Schwarz–Christoffel integral (Theorems 4.6 and 4.7).</p>` },

    { k: 'def', t: 'The Schwarz–Christoffel integral', h: String.raw`
<p>The general <b>Schwarz–Christoffel integral</b> is
\[ S(z) = \int_0^z \frac{d\zeta}{(\zeta - A_1)^{\beta_1}\cdots(\zeta - A_n)^{\beta_n}} . \tag{5} \]
Here \(A_1 < A_2 < \dots < A_n\) are \(n\) distinct points on the real axis arranged in increasing order. The exponents \(\beta_k\) are assumed to satisfy
\[ \beta_k < 1 \ \text{ for each } k, \qquad\text{and}\qquad 1 < \sum_{k=1}^n \beta_k . \]
(The case \(\sum\beta_k \le 1\), which occurs in Examples 1 and 2, is excluded; it can be handled, but then \(S\) is no longer bounded in the upper half-plane.)</p>
<p><b>The branch.</b> \((z - A_k)^{\beta_k}\) is that branch, defined in the complex plane slit along the infinite ray \(\{A_k + iy : y \le 0\}\), which is positive when \(z = x\) is real and \(x > A_k\). As a result
\[ (z - A_k)^{\beta_k} = \begin{cases} (x - A_k)^{\beta_k} & \text{if } x \text{ is real and } x > A_k, \\ |x - A_k|^{\beta_k}e^{i\pi\beta_k} & \text{if } x \text{ is real and } x < A_k . \end{cases} \]</p>
<p><b>Where S is defined.</b> The complex plane slit along the union of the rays \(\bigcup_{k=1}^n \{A_k + iy : y \le 0\}\) is simply connected (Exercise 19), so the integral defines a holomorphic function \(S\) in this open set. Since \(\beta_k < 1\), the singularities \((\zeta - A_k)^{-\beta_k}\) are integrable near \(A_k\), so \(S\) is continuous up to the real line, including the points \(A_k\). The integral can be taken along any path that avoids the open slits.</p>
<p><b>At infinity.</b> For \(|\zeta|\) large,
\[ \left|\prod_{k=1}^n (\zeta - A_k)^{-\beta_k}\right| \le c\,|\zeta|^{-\sum\beta_k}, \]
so the assumption \(\sum\beta_k > 1\) guarantees the convergence of the integral (5) at infinity. This fact and Cauchy's theorem imply that \(\lim_{r \to \infty} S(re^{i\theta})\) exists and is independent of the angle \(\theta\), \(0 \le \theta \le \pi\): the integral over an arc of the circle of radius \(r\) is at most \(c\,r^{-\sum\beta_k}\cdot\pi r \to 0\). Call this limit \(a_\infty\), and let \(a_k = S(A_k)\) for \(k = 1, \dots, n\).</p>` },

    { k: 'prop', n: 'Proposition 4.1', t: 'The integral maps the real line onto a polygon', h: String.raw`
<p>Suppose \(S(z)\) is given by (5).</p>
<ul><li>(i) If \(\sum_{k=1}^n \beta_k = 2\), and \(\mathfrak p\) denotes the polygon whose vertices are given (in order) by \(a_1, \dots, a_n\), then \(S\) maps the real axis onto \(\mathfrak p - \{a_\infty\}\). The point \(a_\infty\) lies on the segment \([a_n, a_1]\) and is the image of the point at infinity. Moreover, the (interior) angle at the vertex \(a_k\) is \(\alpha_k\pi\) where \(\alpha_k = 1 - \beta_k\).</li>
<li>(ii) There is a similar conclusion when \(1 < \sum_{k=1}^n \beta_k < 2\), except now the image of the extended line is the polygon of \(n + 1\) sides with vertices \(a_1, a_2, \dots, a_n, a_\infty\). The angle at the vertex \(a_\infty\) is \(\alpha_\infty\pi\) with \(\alpha_\infty = 1 - \beta_\infty\), where \(\beta_\infty = 2 - \sum_{k=1}^n \beta_k\).</li></ul>`,
      p: String.raw`
<p><span class="step">Each interval goes to a straight segment.</span> Assume \(\sum\beta_k = 2\). If \(A_k < x < A_{k+1}\) with \(1 \le k \le n - 1\), then
\[ S'(x) = \prod_{j \le k}(x - A_j)^{-\beta_j}\prod_{j > k}(x - A_j)^{-\beta_j} . \]
The factors with \(j \le k\) are positive, and those with \(j > k\) equal \(|x - A_j|^{-\beta_j}e^{-i\pi\beta_j}\). Hence
\[ \arg S'(x) = -\pi\sum_{j > k}\beta_j, \]
which is constant when \(x\) traverses the interval \((A_k, A_{k+1})\). Since
\[ S(x) = S(A_k) + \int_{A_k}^x S'(y)\,dy, \]
as \(x\) varies from \(A_k\) to \(A_{k+1}\), \(S(x)\) varies from \(a_k\) to \(a_{k+1}\) along the straight line segment \([a_k, a_{k+1}]\), which makes an angle of \(-\pi\sum_{j > k}\beta_j\) with the real axis.</p>
<p><span class="step">The two unbounded intervals.</span> When \(A_n < x\), \(S'(x)\) is positive. If \(x < A_1\), the argument of \(S'(x)\) is \(-\pi\sum_{k=1}^n \beta_k = -2\pi\), and so \(S'(x)\) is again positive. Thus as \(x\) varies in \([A_n, +\infty)\), \(S(x)\) varies along a straight line parallel to the \(x\)-axis between \(a_n\) and \(a_\infty\); similarly \(S(x)\) varies along a straight line parallel to that axis between \(a_\infty\) and \(a_1\) as \(x\) varies in \((-\infty, A_1]\). The union of \([a_n, a_\infty)\) and \((a_\infty, a_1]\) is the segment \([a_n, a_1]\) with the point \(a_\infty\) removed.</p>
<p><span class="step">The angles.</span> The direction of travel along \([a_{k-1}, a_k]\) is \(-\pi\sum_{j \ge k}\beta_j\) and along \([a_k, a_{k+1}]\) it is \(-\pi\sum_{j > k}\beta_j\). The increase is \(\beta_k\pi\): at \(a_k\) the path turns to the left by \(\beta_k\pi\). So the exterior angle at \(a_k\) is \(\beta_k\pi\) and the interior angle is \(\pi - \beta_k\pi = \alpha_k\pi\). The total turning is \(\pi\sum\beta_k = 2\pi\), as it must be for a closed polygon traversed once.</p>
<p><span class="step">Case (ii).</span> When \(1 < \sum\beta_k < 2\), everything is the same on the bounded intervals and on \([A_n, \infty)\), where the direction of travel is \(0\). For \(x < A_1\) the direction of travel is \(-\pi\sum\beta_k\), which is the same direction as \(2\pi - \pi\sum\beta_k = \beta_\infty\pi\). So the two unbounded intervals are mapped to two segments \([a_n, a_\infty)\) and \((a_\infty, a_1]\) that are no longer parallel: the path turns by \(\beta_\infty\pi\) at \(a_\infty\), which is therefore a genuine vertex with interior angle \(\pi - \beta_\infty\pi = \alpha_\infty\pi\).</p>` },

    { k: 'rem', t: 'Why the proposition does not settle the mapping problem', h: String.raw`
<p>As elegant as this proposition is, it does not solve the problem of finding a conformal map from the half-plane to a given region \(P\) bounded by a polygon, for two reasons.</p>
<ul><li>It is not true for general \(n\) and generic choices of \(A_1, \dots, A_n\) that the polygon (the image of the real axis under \(S\)) is simple, that is, does not cross itself. Nor is it true in general that the mapping \(S\) is conformal on the upper half-plane.</li>
<li>Neither does the proposition show that, starting with a simply connected region \(P\) whose boundary is a polygonal line \(\mathfrak p\), the mapping \(S\) is, for certain choices of \(A_1, \dots, A_n\) and simple modifications, a conformal map from \(\H\) to \(P\). That however is the case; it is the content of Theorem 4.6.</li></ul>` },

    { k: 'def', t: 'Polygonal regions', h: String.raw`
<p>A <b>polygonal region</b> \(P\) is a bounded, simply connected open set whose boundary is a polygonal line \(\mathfrak p\). The polygonal line is always assumed to be closed, and \(\mathfrak p\) is sometimes called a <b>polygon</b>. For complex numbers \(z, w\) the closed segment is \([z, w] = \{(1 - t)z + tw : t \in [0, 1]\}\); restricting \(t\) gives the open and half-open segments \((z, w)\), \([z, w)\), \((z, w]\).</p>` },

    { k: 'fact', t: 'The area of a conformal image', h: String.raw`
<p>If \(f : U \to f(U)\) is conformal, then
\[ \operatorname{Area}(f(U)) = \iint_U |f'(z)|^2\,dx\,dy . \]</p>`,
      p: String.raw`
<p>By definition \(\operatorname{Area}(f(U)) = \iint_{f(U)} dx\,dy\). In the change of variables \(w = f(z)\), the determinant of the Jacobian is \(|f'(z)|^2\) (<a href="#c1-holomorphic/i-proposition-2-3">Proposition 2.3 of Chapter 1</a>), and \(f\) is a bijection.</p>` },

    { k: 'thm', n: 'Theorem 4.2', t: 'A conformal map onto a polygon extends continuously to the boundary', h: String.raw`
<p>If \(F : \D \to P\) is a conformal map, then \(F\) extends to a continuous bijection from the closure \(\conj\D\) of the disc to the closure \(\conj P\) of the polygonal region. In particular, \(F\) gives rise to a bijection from the boundary of the disc to the boundary polygon \(\mathfrak p\).</p>`,
      pl: 'Proof, given Lemmas 4.3 to 4.5 below',
      p: String.raw`
<p>The main point is that if \(z_0\) belongs to the unit circle, then \(\lim_{z \to z_0} F(z)\) exists; this is Lemma 4.4, and Lemma 4.5 shows that the resulting extension of \(F\) to \(\conj\D\) is continuous, with values in \(\conj P\).</p>
<p>The same arguments can be applied to the inverse \(G\) of \(F\). Indeed, the key geometric property of the unit disc that was used is that if \(z_0\) belongs to the boundary of \(\D\), and \(C\) is any small circle centred at \(z_0\), then \(C \cap \D\) consists of an arc. This property also holds at every boundary point of the polygonal region \(P\). (The other ingredient, finiteness of the area of the image, holds for \(G\) since the disc has finite area.) Therefore \(G\) also extends to a continuous function from \(\conj P\) to \(\conj\D\).</p>
<p>It remains to prove that the extensions of \(F\) and \(G\) are inverses of each other. If \(z \in \partial\D\) and \(\{z_k\}\) is a sequence in the disc that converges to \(z\), then \(G(F(z_k)) = z_k\), so after taking the limit and using the continuity of the extensions, \(G(F(z)) = z\) for all \(z \in \conj\D\). Similarly \(F(G(w)) = w\) for all \(w \in \conj P\).</p>` },

    { k: 'lem', n: 'Lemma 4.3', t: 'On some small circles the two image points are close', h: String.raw`
<p>Let \(z_0\) be a point of the unit circle. For each \(0 < r < 1/2\), let \(C_r\) denote the circle centred at \(z_0\) of radius \(r\). Suppose that for all sufficiently small \(r\) we are given two points \(z_r\) and \(z_r'\) in the unit disc that also lie on \(C_r\). If we let \(\rho(r) = |F(z_r) - F(z_r')|\), then there exists a sequence \(\{r_n\}\) of radii that tends to zero, and such that \(\lim_{n \to \infty}\rho(r_n) = 0\).</p>`,
      p: String.raw`
<p>If not, there exist \(0 < c\) and \(0 < R < 1/2\) such that \(c \le \rho(r)\) for all \(0 < r \le R\). Observe that
\[ F(z_r) - F(z_r') = \int_\alpha F'(\zeta)\dzeta, \]
where the integral is taken over the arc \(\alpha\) on \(C_r\) that joins \(z_r\) and \(z_r'\) in \(\D\). If we parametrize this arc by \(z_0 + re^{i\theta}\) with \(\theta_1(r) \le \theta \le \theta_2(r)\), then
\[ \rho(r) \le \int_{\theta_1(r)}^{\theta_2(r)} |F'(z)|\,r\,d\theta . \]
Apply the Cauchy–Schwarz inequality:
\[ \rho(r) \le \left(\int_{\theta_1(r)}^{\theta_2(r)} |F'(z)|^2\,r\,d\theta\right)^{1/2}\left(\int_{\theta_1(r)}^{\theta_2(r)} r\,d\theta\right)^{1/2} . \]
Squaring both sides and dividing by \(r\) yields, since \(\theta_2 - \theta_1 \le 2\pi\),
\[ \frac{\rho(r)^2}{r} \le 2\pi\int_{\theta_1(r)}^{\theta_2(r)} |F'(z)|^2\,r\,d\theta . \]
Integrate both sides from \(0\) to \(R\). Since \(c \le \rho(r)\) there,
\[ c^2\int_0^R \frac{dr}{r} \le 2\pi\int_0^R\!\!\int_{\theta_1(r)}^{\theta_2(r)} |F'(z)|^2\,r\,d\theta\,dr \le 2\pi\iint_\D |F'|^2\,dx\,dy . \]
The left-hand side is infinite because \(1/r\) is not integrable near the origin, and the right-hand side is \(2\pi\operatorname{Area}(P)\), which is finite because the polygonal region is bounded. This is the desired contradiction.</p>` },

    { k: 'lem', n: 'Lemma 4.4', t: 'The limit at a boundary point exists', h: String.raw`
<p>Let \(z_0\) be a point on the unit circle. Then \(F(z)\) tends to a limit as \(z\) approaches \(z_0\) within the unit disc.</p>`,
      p: String.raw`
<p>If not, there are two sequences \(\{z_1, z_2, \dots\}\) and \(\{z_1', z_2', \dots\}\) in the unit disc that converge to \(z_0\) and are such that \(F(z_n)\) and \(F(z_n')\) converge to two distinct points \(\zeta\) and \(\zeta'\) in the closure of \(P\) (the closure is compact, so convergent subsequences exist).</p>
<p><span class="step">The two limits are on the boundary.</span> If \(\zeta\) were in \(P\), then by continuity of \(F^{-1}\) we would have \(z_n = F^{-1}(F(z_n)) \to F^{-1}(\zeta) \in \D\), contradicting \(z_n \to z_0 \in \partial\D\). So \(\zeta\) and \(\zeta'\) lie on the boundary \(\mathfrak p\) of \(P\).</p>
<p><span class="step">Two curves.</span> Choose two disjoint discs \(D\) and \(D'\) centred at \(\zeta\) and \(\zeta'\), at a distance \(d > 0\) from each other. For all large \(n\), \(F(z_n) \in D\) and \(F(z_n') \in D'\). If the discs are small, \(D \cap P\) is a sector of the disc \(D\), and any two of its points can be joined inside it. Joining \(F(z_n)\) to \(F(z_{n+1})\) successively, inside smaller and smaller sectors, gives a continuous curve \(\Lambda\) in \(D \cap P\) that passes through \(F(z_n)\) for all large \(n\) and ends at \(\zeta\). In the same way there is a continuous curve \(\Lambda'\) in \(D' \cap P\) through the points \(F(z_n')\) ending at \(\zeta'\). (A continuous curve means the image of a continuous, not necessarily piecewise-smooth, function on an interval.)</p>
<p><span class="step">Pull back and intersect with small circles.</span> Define \(\lambda = F^{-1}(\Lambda)\) and \(\lambda' = F^{-1}(\Lambda')\). These are two continuous curves in \(\D\); \(\lambda\) contains infinitely many points of the sequence \(\{z_n\}\) and \(\lambda'\) infinitely many of \(\{z_n'\}\), and both sequences converge to \(z_0\). By continuity, the circle \(C_r\) centred at \(z_0\) and of radius \(r\) will intersect \(\lambda\) and \(\lambda'\) for all small \(r\), say at some points \(z_r \in \lambda\) and \(z_r' \in \lambda'\). But \(F(z_r) \in D\) and \(F(z_r') \in D'\), so \(|F(z_r) - F(z_r')| > d\) for all small \(r\). This contradicts Lemma 4.3.</p>
<p>Therefore \(F(z)\) converges to a limit on \(\mathfrak p\) as \(z\) approaches \(z_0\) from within the unit disc.</p>` },

    { k: 'lem', n: 'Lemma 4.5', t: 'The extension is continuous', h: String.raw`
<p>The conformal map \(F\) extends to a continuous function from the closure of the disc to the closure of the polygon.</p>`,
      p: String.raw`
<p>By the previous lemma the limit \(\lim_{z \to z_0} F(z)\) exists for each \(z_0\) on the circle, and we define \(F(z_0)\) to be the value of this limit. It remains to prove that \(F\) is continuous on the closure of the unit disc. Given \(\eps\), there exists \(\delta\) such that whenever \(z \in \D\) and \(|z - z_0| < \delta\), then \(|F(z) - F(z_0)| < \eps\). Now if \(z\) belongs to the boundary of \(\D\) and \(|z - z_0| < \delta\), then, by the definition of \(F(z)\) as a limit, we may choose \(w \in \D\) such that \(|F(z) - F(w)| < \eps\) and \(|w - z_0| < \delta\). Therefore
\[ |F(z) - F(z_0)| \le |F(z) - F(w)| + |F(w) - F(z_0)| < 2\eps . \]</p>` },

    { k: 'note', t: 'Set-up for the mapping formula', h: String.raw`
<p>Suppose \(P\) is a polygonal region bounded by a polygon \(\mathfrak p\) whose vertices are ordered consecutively \(a_1, a_2, \dots, a_n\), with \(n \ge 3\). Denote by \(\alpha_k\pi\) the interior angle at \(a_k\), and define the exterior angle \(\beta_k\pi\) by \(\alpha_k + \beta_k = 1\). The interior angles of an \(n\)-gon add up to \((n - 2)\pi\), so
\[ \sum_{k=1}^n \beta_k = n - (n - 2) = 2 . \]</p>
<p>The standard correspondences \(w = (i - z)/(i + z)\), \(z = i(1 - w)/(1 + w)\) allow us to go back and forth between \(z \in \H\) and \(w \in \D\). The boundary point \(w = -1\) of the circle corresponds to the point at infinity on the line, so the conformal map of \(\H\) to \(\D\) extends to a continuous bijection of the boundary of \(\H\), which for this discussion includes the point at infinity.</p>
<p>Let \(F\) be a conformal map from \(\H\) to \(P\); it exists by the Riemann mapping theorem, and by Theorem 4.2 it extends to a continuous bijection of the boundaries. Assume first that none of the vertices of \(\mathfrak p\) corresponds to the point at infinity. Then there are real numbers \(A_1, \dots, A_n\) with \(F(A_k) = a_k\) for all \(k\). Since \(F\) is continuous and injective, and the vertices are numbered consecutively, the \(A_k\) are in either increasing or decreasing order; after relabelling, \(A_1 < A_2 < \dots < A_n\). These points divide the real line into the \(n - 1\) segments \([A_k, A_{k+1}]\), mapped bijectively onto the sides \([a_k, a_{k+1}]\), and the union \((-\infty, A_1] \cup [A_n, \infty)\), mapped onto \([a_n, a_1]\).</p>` },

    { k: 'thm', n: 'Theorem 4.6', t: 'The Schwarz–Christoffel formula', h: String.raw`
<p>There exist complex numbers \(c_1\) and \(c_2\) so that the conformal map \(F\) of \(\H\) to \(P\) is given by
\[ F(z) = c_1S(z) + c_2, \]
where \(S\) is the Schwarz–Christoffel integral (5), with the points \(A_k\) and the exponents \(\beta_k\) of the set-up above.</p>`,
      p: String.raw`
<p><span class="step">Step 1: straighten the corner.</span> Consider \(z\) in the upper half-plane lying above the two adjacent segments \([A_{k-1}, A_k]\) and \([A_k, A_{k+1}]\), where \(1 < k < n\). \(F\) maps these two segments to two segments that intersect at \(a_k = F(A_k)\) at an angle \(\alpha_k\pi\). By choosing a branch of the logarithm we can define
\[ h_k(z) = \big(F(z) - a_k\big)^{1/\alpha_k} \]
for all \(z\) in the half-strip in the upper half-plane bounded by the lines \(\re(z) = A_{k-1}\) and \(\re(z) = A_{k+1}\) (the half-strip is simply connected and \(F - a_k\) does not vanish in it). Since \(F\) continues to the boundary of \(\H\), the map \(h_k\) is continuous up to the segment \((A_{k-1}, A_{k+1})\) on the real line. Raising to the power \(1/\alpha_k\) multiplies angles at \(a_k\) by \(1/\alpha_k\), so the angle \(\alpha_k\pi\) is opened to \(\pi\): by construction \(h_k\) maps the segment \([A_{k-1}, A_{k+1}]\) to a <i>straight</i> segment \(L_k\) in the complex plane, with \(A_k\) mapped to \(0\).</p>
<p><span class="step">Step 2: reflect.</span> After multiplying \(h_k\) by a constant of modulus \(1\), \(L_k\) lies on the real axis, and the Schwarz reflection principle shows that \(h_k\) is analytically continuable to a holomorphic function in the two-way infinite strip \(A_{k-1} < \re(z) < A_{k+1}\).</p>
<p><span class="step">Step 3: the derivative of \(h_k\) never vanishes in that strip.</span> First, if \(z\) belongs to the open upper half-strip, then from \(F - a_k = h_k^{\alpha_k}\),
\[ \frac{F'(z)}{F(z) - F(A_k)} = \alpha_k\,\frac{h_k'(z)}{h_k(z)}, \]
and since \(F\) is conformal, \(F'(z) \ne 0\) (Proposition 1.1), so \(h_k'(z) \ne 0\). By reflection this also holds in the lower half-strip. It remains to investigate points \(x\) on the segment \((A_{k-1}, A_{k+1})\). The image under \(h_k\) of a small half-disc centred at \(x\) and contained in \(\H\) lies on one side of the straight line segment \(L_k\). Since \(h_k\) is injective up to \(L_k\) (because \(F\) is), the symmetry in the Schwarz reflection principle guarantees that \(h_k\) is injective in the whole disc centred at \(x\): the upper half-disc, the diameter and the lower half-disc go to one side of \(L_k\), to \(L_k\), and to the other side. An injective holomorphic function has non-vanishing derivative, whence \(h_k'(x) \ne 0\).</p>
<p><span class="step">Step 4: the logarithmic derivative of \(F'\) near \(A_k\).</span> Since \(\alpha_k - 1 = -\beta_k\),
\[ \begin{gathered} F' = \alpha_kh_k^{-\beta_k}h_k', \qquad F'' = -\beta_k\alpha_kh_k^{-\beta_k - 1}(h_k')^2 + \alpha_kh_k^{-\beta_k}h_k'', \\ \text{so}\qquad \frac{F''}{F'} = -\beta_k\frac{h_k'}{h_k} + \frac{h_k''}{h_k'} . \end{gathered} \]
In the strip, \(h_k'\) never vanishes, and \(h_k\) vanishes only at \(A_k\), where it has a simple zero; so \(h_k'/h_k = 1/(z - A_k) + \text{holomorphic}\) and \(h_k''/h_k'\) is holomorphic. This implies
\[ \frac{F''(z)}{F'(z)} = \frac{-\beta_k}{z - A_k} + E_k(z), \]
where \(E_k\) is holomorphic in the strip \(A_{k-1} < \re(z) < A_{k+1}\). A similar result holds for \(k = 1\) and \(k = n\): \(F''/F' = -\beta_1/(z - A_1) + E_1\) with \(E_1\) holomorphic in the strip \(-\infty < \re(z) < A_2\), and \(F''/F' = -\beta_n/(z - A_n) + E_n\) with \(E_n\) holomorphic in the strip \(A_{n-1} < \re(z) < \infty\).</p>
<p><span class="step">Step 5: at infinity.</span> Another application of the reflection principle shows that \(F\) is continuable in the exterior of a disc \(|z| \le R\), for large \(R\) (say \(R > \max_{1 \le k \le n}|A_k|\)): we may continue \(F\) across the union of the segments \((-\infty, A_1) \cup (A_n, \infty)\), since their image under \(F\) is a straight line segment. Since \(F\) maps the upper half-plane to a bounded region, the analytic continuation of \(F\) outside a large disc is also bounded, hence holomorphic at infinity. Expanding at \(z = \infty\),
\[ F(z) = c_0 + \frac{c_1}{z} + \frac{c_2}{z^2} + \cdots . \]
If \(c_m\) is the first non-zero coefficient with \(m \ge 1\), differentiation gives \(F'(z) \sim -mc_mz^{-m-1}\) and \(F''(z) \sim m(m+1)c_mz^{-m-2}\), so \(F''/F'\) decays like \(1/z\) as \(|z|\) becomes large.</p>
<p><span class="step">Step 6: Liouville.</span> Because the various strips overlap and cover the entire complex plane,
\[ \frac{F''(z)}{F'(z)} + \sum_{k=1}^n \frac{\beta_k}{z - A_k} \]
is holomorphic in the entire plane and vanishes at infinity; thus, by Liouville's theorem, it is zero. Hence
\[ \frac{F''(z)}{F'(z)} = -\sum_{k=1}^n \frac{\beta_k}{z - A_k} . \]</p>
<p><span class="step">Step 7: integrate twice.</span> Let \(Q(z) = (z - A_1)^{-\beta_1}\cdots(z - A_n)^{-\beta_n}\). Then
\[ \begin{gathered} \frac{Q'(z)}{Q(z)} = -\sum_{k=1}^n \frac{\beta_k}{z - A_k}, \qquad\text{therefore} \\ \frac{d}{dz}\left(\frac{F'(z)}{Q(z)}\right) = \frac{F'}{Q}\left(\frac{F''}{F'} - \frac{Q'}{Q}\right) = 0 . \end{gathered} \]
So \(F'(z) = c\,Q(z)\) in \(\H\) for a constant \(c\), and a final integration yields \(F(z) = c\,S(z) + c'\).</p>` },

    { k: 'thm', n: 'Theorem 4.7', t: 'The formula when a vertex corresponds to infinity', h: String.raw`
<p>If \(F\) is a conformal map from the upper half-plane to the polygonal region \(P\) and maps the points \(A_1, \dots, A_{n-1}, \infty\) to the vertices of \(\mathfrak p\), then there exist constants \(C_1\) and \(C_2\) such that
\[ F(z) = C_1\int_0^z \frac{d\zeta}{(\zeta - A_1)^{\beta_1}\cdots(\zeta - A_{n-1})^{\beta_{n-1}}} + C_2 . \]
In other words, the formula is obtained by deleting the last term in the Schwarz–Christoffel integral (5).</p>`,
      p: String.raw`
<p>After a preliminary translation, we may assume that \(A_j \ne 0\) for \(j = 1, \dots, n - 1\). Choose a point \(A_n^* > 0\) on the real line, and consider the fractional linear map
\[ \Phi(z) = A_n^* - \frac1z . \]
Then \(\Phi\) is an automorphism of the upper half-plane (it is \(f_M\) with \(M = \begin{pmatrix} A_n^* & -1 \\ 1 & 0\end{pmatrix}\), of determinant \(1\)). Let \(A_k^* = \Phi(A_k)\) for \(k = 1, \dots, n - 1\), and note that \(A_n^* = \Phi(\infty)\). Then
\[ (F \circ \Phi^{-1})(A_k^*) = a_k \qquad\text{for all } k = 1, 2, \dots, n, \]
and no vertex corresponds to infinity. By the Schwarz–Christoffel formula just proved,
\[ (F \circ \Phi^{-1})(z') = C_1\int_0^{z'} \frac{d\zeta}{(\zeta - A_1^*)^{\beta_1}\cdots(\zeta - A_n^*)^{\beta_n}} + C_2' . \]
Make the change of variables \(\zeta = \Phi(w)\), which satisfies \(d\zeta = dw/w^2\). For \(k \le n - 1\),
\[ \zeta - A_k^* = \Phi(w) - \Phi(A_k) = \frac1{A_k} - \frac1w = \frac{w - A_k}{A_kw}, \qquad\text{and}\qquad \zeta - A_n^* = -\frac1w . \]
Since \(\beta_1 + \dots + \beta_n = 2\), we can write \(w^2 = w^{\beta_1}\cdots w^{\beta_n}\), and all the powers of \(w\) cancel: up to a constant factor, which is absorbed in \(C_1\),
\[ \frac{d\zeta}{(\zeta - A_1^*)^{\beta_1}\cdots(\zeta - A_n^*)^{\beta_n}} = \text{const}\cdot\frac{dw}{(w - A_1)^{\beta_1}\cdots(w - A_{n-1})^{\beta_{n-1}}} . \]
The lower limit \(\zeta = 0\) corresponds to \(w = \Phi^{-1}(0) = 1/A_n^*\); replacing it by \(w = 0\) changes the integral by a constant, which is absorbed in \(C_2\). Setting \(\Phi^{-1}(z') = z\), we conclude that
\[ F(z) = C_1\int_0^z \frac{dw}{(w - A_1)^{\beta_1}\cdots(w - A_{n-1})^{\beta_{n-1}}} + C_2 . \]</p>` },

    { k: 'thm', n: 'Section 4.5', t: 'The elliptic integral maps the half-plane conformally onto the rectangle', h: String.raw`
<p>Consider again, with \(0 < k < 1\), the elliptic integral
\[ I(z) = \int_0^z \frac{d\zeta}{[(1 - \zeta^2)(1 - k^2\zeta^2)]^{1/2}}, \]
which maps the real axis to the rectangle \(R\) with vertices \(-K, K, K + iK', -K + iK'\) (Example 3). This mapping is a conformal mapping of \(\H\) to the interior of \(R\).</p>`,
      p: String.raw`
<p><span class="step">A conformal map with the right normalisation.</span> There is a conformal map \(F\) of \(\H\) to the interior of the rectangle, and it maps four points on the real axis to the vertices of \(R\). By preceding this map with a suitable automorphism of \(\H\) we may assume that \(F\) maps \(-1, 0, 1\) to \(-K, 0, K\), respectively: an automorphism of \(\H\) can take any three boundary points to any three others in the same order, and one fixing three boundary points is the identity. <span class="src">Exercise 15</span></p>
<p><span class="step">Symmetry.</span> Let \(\ell\) be chosen with \(0 < \ell < 1\), so that \(1/\ell\) is the point on the real line mapped by \(F\) to the vertex \(K + iK'\), which is the vertex next in order after \(-K\) and \(K\). We claim that \(F(-1/\ell)\) is the vertex \(-K + iK'\). Indeed, if
\[ F^*(z) = -\conj{F(-\conj z)}, \]
then by the symmetry of \(R\) about the imaginary axis, \(F^*\) is also a conformal map of \(\H\) to \(R\); moreover \(F^*(0) = 0\) and \(F^*(\pm1) = \pm K\). Thus \(F^{-1} \circ F^*\) is an automorphism of \(\H\) that fixes the points \(-1, 0\) and \(1\). Hence \(F^{-1} \circ F^*\) is the identity, and \(F = F^*\), from which it follows that
\[ F(-1/\ell) = -\conj{F(1/\ell)} = -K + iK' . \]</p>
<p><span class="step">Schwarz–Christoffel.</span> The four vertices have exterior angles \(\beta_k\pi = \pi/2\), and they correspond to \(-1/\ell, -1, 1, 1/\ell\). By Theorem 4.6, absorbing constants into \(c_1\),
\[ F(z) = c_1\int_0^z \frac{d\zeta}{[(1 - \zeta^2)(1 - \ell^2\zeta^2)]^{1/2}} + c_2 . \]
Setting \(z = 0\) gives \(c_2 = 0\), and letting \(z = 1\), \(z = 1/\ell\) yields
\[ K(k) = c_1K(\ell) \qquad\text{and}\qquad K'(k) = c_1K'(\ell), \]
where
\[ K(k) = \int_0^1 \frac{dx}{[(1 - x^2)(1 - k^2x^2)]^{1/2}}, \qquad K'(k) = \int_1^{1/k} \frac{dx}{[(x^2 - 1)(1 - k^2x^2)]^{1/2}} . \]</p>
<p><span class="step">The modulus is determined by the shape.</span> \(K(k)\) is clearly strictly increasing as \(k\) varies in \((0, 1)\). Moreover the change of variables \(x = (1 - \tilde k^2t^2)^{-1/2}\) establishes the identity
\[ K'(k) = K(\tilde k) \qquad\text{where } \tilde k^2 = 1 - k^2 \text{ and } \tilde k > 0, \]
and this shows that \(K'(k)\) is strictly decreasing. <span class="src">Exercise 24</span> Hence \(K(k)/K'(k)\) is strictly increasing. Since \(K(k)/K'(k) = K(\ell)/K'(\ell)\), we must have \(k = \ell\), and finally \(c_1 = 1\). This shows that \(I(z) = F(z)\), and hence \(I\) is conformal.</p>
<p><span class="step">The change of variables.</span> With \(x^2 = 1/(1 - \tilde k^2t^2)\): \(x^2 - 1 = \dfrac{\tilde k^2t^2}{1 - \tilde k^2t^2}\), \(1 - k^2x^2 = \dfrac{\tilde k^2(1 - t^2)}{1 - \tilde k^2t^2}\), and \(dx = \tilde k^2t\,(1 - \tilde k^2t^2)^{-3/2}dt\). As \(t\) goes from \(0\) to \(1\), \(x\) goes from \(1\) to \(1/k\), and the integrand becomes \(dt/[(1 - t^2)(1 - \tilde k^2t^2)]^{1/2}\).</p>` },

    { k: 'def', t: 'The inverse function sn and its two periods', h: String.raw`
<p>A basic insight into elliptic integrals is obtained by passing to their inverse functions. Let \(z \mapsto \operatorname{sn}(z)\) be the inverse map of \(z \mapsto I(z)\). (The notation, in somewhat different form, is due to Jacobi, and was adopted because of the analogy with \(\sin z\): for \(k = 0\) the integral is the arcsine of Example 2.) It transforms the closed rectangle \(R\) into the closed upper half-plane.</p>
<p>The function \(\operatorname{sn}\) extends to a meromorphic function in the whole complex plane, and it is <b>doubly periodic</b>:
\[ \operatorname{sn}(z + 4K) = \operatorname{sn}(z), \qquad \operatorname{sn}(z + 2iK') = \operatorname{sn}(z) . \]
Its only singularities are poles. Functions of this type, called <b>elliptic functions</b>, are the subject of the book's next chapter.</p>`,
      pl: 'How the reflection principle gives the periods',
      p: String.raw`
<p><span class="step">Vertical direction.</span> Consider the series of rectangles \(R = R_0, R_1, R_2, \dots\) obtained by reflecting successively across the lower sides. On the lower side \([-K, K]\) of \(R_0\), \(\operatorname{sn}\) is real. By the reflection principle we can extend it to \(R_1\), the mirror image of \(R_0\) in the real axis, by setting
\[ \operatorname{sn}(z) = \conj{\operatorname{sn}(\conj z)} \qquad\text{whenever } z \in R_1 \]
(note that then \(\conj z \in R_0\)). On the lower side of \(R_1\), the line \(\im z = -K'\), the extended function is again real, being the conjugate of the real values of \(\operatorname{sn}\) on the upper side of \(R_0\). Reflection in that line is \(z \mapsto \conj z - 2iK'\), so we can extend \(\operatorname{sn}\) to \(R_2\) by
\[ \operatorname{sn}(z) = \conj{\operatorname{sn}(\conj z - 2iK')} \qquad\text{if } z \in R_2, \]
noting that then \(\conj z - 2iK' \in R_1\). Combining the two reflections, for \(z \in R_2\) we get \(\operatorname{sn}(z) = \operatorname{sn}(z + 2iK')\). Continuing this way, \(\operatorname{sn}\) extends to the entire strip \(-K < \re(z) < K\), with \(\operatorname{sn}(z) = \operatorname{sn}(z + 2iK')\).</p>
<p><span class="step">Horizontal direction.</span> On the vertical sides \(\re z = \pm K\) of \(R\) the function \(\operatorname{sn}\) is also real (its values there are the real numbers between \(1\) and \(1/k\), or \(-1/k\) and \(-1\)). Reflecting in a series of rectangles placed side by side, and combining with the previous reflections, \(\operatorname{sn}\) can be continued to the complex plane. Two successive reflections in the parallel lines \(\re z = K\) and \(\re z = 3K\), which are \(2K\) apart, compose to the translation by \(4K\), so \(\operatorname{sn}(z) = \operatorname{sn}(z + 4K)\).</p>
<p><span class="step">Poles.</span> The point \(iK'\), the mid-point of the upper side of \(R\), corresponds to the point at infinity, so \(\operatorname{sn}\) has a pole there, and at all its translates by periods and their mirror images.</p>` }
  ]);
})();
