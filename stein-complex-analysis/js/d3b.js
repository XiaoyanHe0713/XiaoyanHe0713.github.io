/* Chapter 3, full details, part B: singularities and meromorphic functions, the argument principle
   and its applications. */
(function () {
  'use strict';
  const CA = window.CA;

  /* ------------------------------------------------------------------ 3.3 */
  CA.detail('c3-singularities', [
    { k: 'def', t: 'Removable singularities', h: String.raw`
<p>Let \(f\) be a function holomorphic in an open set \(\Om\) except possibly at one point \(z_0\) in \(\Om\). If we can define \(f\) at \(z_0\) in such a way that \(f\) becomes holomorphic in all of \(\Om\), we say that \(z_0\) is a <b>removable singularity</b> for \(f\).</p>` },

    { k: 'thm', n: 'Theorem 3.1', t: 'Riemann’s theorem on removable singularities', h: String.raw`
<p>Suppose that \(f\) is holomorphic in an open set \(\Om\) except possibly at a point \(z_0\) in \(\Om\). If \(f\) is bounded on \(\Om - \{z_0\}\), then \(z_0\) is a removable singularity.</p>`,
      p: String.raw`
<p>Since the problem is local, we may consider a small disc \(D\) centred at \(z_0\) and whose closure is contained in \(\Om\). Let \(C\) denote the boundary circle of that disc with the usual positive orientation. We shall prove that if \(z \in D\) and \(z \ne z_0\), then
\[ f(z) = \frac1{2\pi i}\int_C \frac{f(\zeta)}{\zeta - z}\dzeta . \tag{1} \]</p>
<p><span class="step">Why (1) is enough.</span> The right side of (1) makes sense for every \(z \in D\), including \(z_0\), and defines a holomorphic function of \(z\) in all of \(D\): parametrizing \(C\), it is \(\int_0^1 F(z, s)\,ds\) with \(F\) continuous on \(D \times [0, 1]\) and holomorphic in \(z\), so <a href="#c2-sequences/i-theorem-5-4">Theorem 5.4 of Chapter 2</a> applies. This function agrees with \(f\) when \(z \ne z_0\), so it is the desired extension.</p>
<p><span class="step">Proof of (1).</span> Fix \(z \in D\) with \(z \ne z_0\), and use a multiple keyhole inside \(C\) that avoids the two points \(z\) and \(z_0\). Letting the sides of the corridors get closer to each other, and finally overlap, in the limit we get a cancellation:
\[ \int_C \frac{f(\zeta)}{\zeta - z}\dzeta + \int_{\gamma_\eps}\frac{f(\zeta)}{\zeta - z}\dzeta + \int_{\gamma_\eps'}\frac{f(\zeta)}{\zeta - z}\dzeta = 0, \]
where \(\gamma_\eps\) and \(\gamma_\eps'\) are small circles of radius \(\eps\) with negative orientation, centred at \(z\) and \(z_0\) respectively.</p>
<p>Copying the argument used in the proof of the Cauchy integral formula (<a href="#c2-cauchy-formula/i-theorem-4-1">Theorem 4.1 of Chapter 2</a>), since \(f\) is holomorphic near \(z\),
\[ \int_{\gamma_\eps}\frac{f(\zeta)}{\zeta - z}\dzeta = -2\pi i\,f(z) . \]
For the second small circle we use that \(f\) is bounded, say \(|f| \le B\), and that for small \(\eps\) the points \(\zeta\) of \(\gamma_\eps'\) stay away from \(z\): \(|\zeta - z| \ge \frac12|z - z_0|\). Hence
\[ \left|\int_{\gamma_\eps'}\frac{f(\zeta)}{\zeta - z}\dzeta\right| \le \frac{2B}{|z - z_0|}\cdot 2\pi\eps \longrightarrow 0 . \]
Letting \(\eps \to 0\) proves (1).</p>` },

    { k: 'cor', n: 'Corollary 3.2', t: 'Poles are the singularities where |f| tends to infinity', h: String.raw`
<p>Suppose that \(f\) has an isolated singularity at the point \(z_0\). Then \(z_0\) is a pole of \(f\) if and only if \(|f(z)| \to \infty\) as \(z \to z_0\).</p>`,
      p: String.raw`
<p>If \(z_0\) is a pole, then \(1/f\) has a zero at \(z_0\), and therefore \(|f(z)| \to \infty\) as \(z \to z_0\).</p>
<p>Conversely, suppose \(|f(z)| \to \infty\). Then \(f\) does not vanish near \(z_0\), and \(1/f\) is holomorphic and bounded in a deleted neighbourhood of \(z_0\); in fact \(1/|f(z)| \to 0\). By Theorem 3.1, \(1/f\) has a removable singularity at \(z_0\), and its value there must be \(\lim_{z \to z_0} 1/f(z) = 0\). So \(1/f\), defined to be zero at \(z_0\), is holomorphic near \(z_0\): by definition \(f\) has a pole at \(z_0\).</p>` },

    { k: 'def', t: 'Essential singularities, and the three kinds together', h: String.raw`
<p>Isolated singularities belong to one of three categories:</p>
<ul><li><b>removable singularities</b>: \(f\) is bounded near \(z_0\);</li>
<li><b>pole singularities</b>: \(|f(z)| \to \infty\) as \(z \to z_0\);</li>
<li><b>essential singularities</b>: by default, any isolated singularity that is neither removable nor a pole.</li></ul>
<p>For example \(e^{1/z}\) has an essential singularity at the origin. It grows indefinitely as \(z\) approaches \(0\) on the positive real line, it approaches \(0\) as \(z\) goes to \(0\) on the negative real axis, and it oscillates rapidly, yet remains bounded, as \(z\) approaches the origin on the imaginary axis (\(|e^{1/(iy)}| = 1\)). So it is neither bounded near \(0\) nor does \(|f| \to \infty\).</p>` },

    { k: 'thm', n: 'Theorem 3.3', t: 'Casorati–Weierstrass', h: String.raw`
<p>Suppose \(f\) is holomorphic in the punctured disc \(D_r(z_0) - \{z_0\}\) and has an essential singularity at \(z_0\). Then the image of \(D_r(z_0) - \{z_0\}\) under \(f\) is dense in the complex plane.</p>`,
      p: String.raw`
<p>We argue by contradiction. Assume that the range of \(f\) is not dense, so that there exist \(w \in \C\) and \(\delta > 0\) such that
\[ |f(z) - w| > \delta \qquad\text{for all } z \in D_r(z_0) - \{z_0\} . \]
We may therefore define a new function on \(D_r(z_0) - \{z_0\}\) by
\[ g(z) = \frac1{f(z) - w}, \]
which is holomorphic on the punctured disc and bounded by \(1/\delta\). Hence \(g\) has a removable singularity at \(z_0\) by Theorem 3.1.</p>
<p>If \(g(z_0) \ne 0\), then \(f(z) - w = 1/g(z)\) is holomorphic at \(z_0\), which contradicts the assumption that \(z_0\) is an essential singularity. If \(g(z_0) = 0\), then \(f(z) - w = 1/g(z)\) has a pole at \(z_0\), so \(f\) has a pole there, also contradicting the nature of the singularity at \(z_0\).</p>` },

    { k: 'rem', t: 'Picard’s theorem', h: String.raw`
<p>Much more is true. Picard proved that under the hypothesis of Theorem 3.3, the function \(f\) takes on every complex value infinitely many times, with at most one exception. The book does not prove this; a simpler version follows from the study of entire functions (Exercise 11 in Chapter 5). The example \(e^{1/z}\), which never takes the value \(0\), shows that one exception can occur.</p>` },

    { k: 'def', t: 'Meromorphic functions', h: String.raw`
<p>A function \(f\) on an open set \(\Om\) is <b>meromorphic</b> if there exists a sequence of points \(\{z_0, z_1, z_2, \dots\}\) that has no limit points in \(\Om\), and such that</p>
<ul><li>(i) the function \(f\) is holomorphic in \(\Om - \{z_0, z_1, z_2, \dots\}\), and</li>
<li>(ii) \(f\) has poles at the points \(\{z_0, z_1, z_2, \dots\}\).</li></ul>
<p>The sequence may be finite or empty, so holomorphic functions are meromorphic. A quotient \(g/h\) of holomorphic functions on a region, with \(h\) not identically zero, is meromorphic.</p>` },

    { k: 'def', t: 'Behaviour at infinity; the extended complex plane', h: String.raw`
<p>If a function \(f\) is holomorphic for all large values of \(z\), consider
\[ F(z) = f(1/z), \]
which is holomorphic in a deleted neighbourhood of the origin. We say that \(f\) has a <b>pole at infinity</b> if \(F\) has a pole at the origin. Similarly \(f\) has an <b>essential singularity at infinity</b>, or a <b>removable singularity</b> (hence is holomorphic) <b>at infinity</b>, according to the behaviour of \(F\) at \(0\).</p>
<p>A meromorphic function in the complex plane that is either holomorphic at infinity or has a pole at infinity is said to be <b>meromorphic in the extended complex plane</b>.</p>
<p>For example a polynomial of degree \(n \ge 1\) has a pole of order \(n\) at infinity, and \(e^z\) has an essential singularity at infinity.</p>` },

    { k: 'thm', n: 'Theorem 3.4', t: 'Meromorphic in the extended plane means rational', h: String.raw`
<p>The meromorphic functions in the extended complex plane are the rational functions.</p>`,
      p: String.raw`
<p><span class="step">Rational functions are of this type.</span> If \(f = P/Q\) with polynomials \(P, Q\), its only singularities in \(\C\) are poles (or removable singularities) at the finitely many roots of \(Q\), and \(f(1/z)\) is a rational function of \(z\), which has at worst a pole at \(0\).</p>
<p><span class="step">Finitely many poles.</span> Conversely, suppose that \(f\) is meromorphic in the extended plane. Then \(f(1/z)\) has either a pole or a removable singularity at \(0\), and in either case it is holomorphic in a deleted neighbourhood of the origin. So \(f\) is holomorphic for \(|z| > R\), for some \(R\). The poles of \(f\) have no limit point in \(\C\), so only finitely many lie in the compact disc \(|z| \le R\). Call them \(z_1, \dots, z_n\).</p>
<p><span class="step">Subtract the principal parts.</span> Near each pole \(z_k \in \C\) we can write
\[ f(z) = f_k(z) + g_k(z), \]
where \(f_k\) is the principal part of \(f\) at \(z_k\) and \(g_k\) is holomorphic in a full neighbourhood of \(z_k\). In particular \(f_k\) is a polynomial in \(1/(z - z_k)\) without constant term. Similarly, we can write
\[ f(1/z) = \tilde f_\infty(z) + \tilde g_\infty(z), \]
where \(\tilde g_\infty\) is holomorphic in a neighbourhood of the origin and \(\tilde f_\infty\) is the principal part of \(f(1/z)\) at \(0\), a polynomial in \(1/z\) (zero if there is no pole). Let \(f_\infty(z) = \tilde f_\infty(1/z)\), a polynomial in \(z\). Consider
\[ H = f - f_\infty - \sum_{k=1}^n f_k . \]</p>
<p><span class="step">H is entire and bounded.</span> Near the pole \(z_k\) we subtracted the principal part of \(f\), and the other terms are holomorphic there, so \(H\) has a removable singularity at \(z_k\). Thus \(H\) is entire. Next,
\[ H(1/z) = \big(f(1/z) - \tilde f_\infty(z)\big) - \sum_{k=1}^n f_k(1/z) = \tilde g_\infty(z) - \sum_{k=1}^n f_k(1/z) \]
is bounded for \(z\) near \(0\): \(\tilde g_\infty\) is holomorphic there, and \(f_k(1/z) \to 0\) as \(z \to 0\) since \(f_k(w) \to 0\) as \(|w| \to \infty\). So \(H\) is bounded outside a large disc, and it is bounded on that disc by continuity.</p>
<p><span class="step">Conclusion.</span> By Liouville's theorem \(H\) is constant. Hence \(f = \text{constant} + f_\infty + \sum_k f_k\) is a rational function.</p>` },

    { k: 'rem', t: 'A rational function is determined by its zeros and poles', h: String.raw`
<p>As a consequence, a rational function is determined up to a multiplicative constant by prescribing the locations and multiplicities of its zeros and poles.</p>`,
      p: String.raw`
<p>Let \(f_1, f_2\) be rational functions with the same zeros and poles in \(\C\), with the same multiplicities. By Theorems 1.1 and 1.2, near each such point \(f_j(z) = (z - z_0)^{m}g_j(z)\) with the same integer \(m\) and \(g_j(z_0) \ne 0\), so the quotient \(f_1/f_2\) has a removable singularity there with a non-zero value. Thus \(f_1/f_2\) is a rational function \(P/Q\) (in lowest terms) with no zeros and no poles in \(\C\). By the fundamental theorem of algebra, \(P\) and \(Q\) are then constants.</p>` },

    { k: 'def', t: 'The Riemann sphere and stereographic projection', h: String.raw`
<p>Consider \(\R^3\) with coordinates \((X, Y, Z)\), where the \(XY\)-plane is identified with \(\C\). Let \(\mathbb S\) be the sphere centred at \((0, 0, \frac12)\) and of radius \(\frac12\); it has unit diameter and sits on top of the origin of the complex plane. Let \(\mathcal N = (0, 0, 1)\) be its north pole.</p>
<p>Given a point \(W = (X, Y, Z)\) on \(\mathbb S\) other than the north pole, the line joining \(\mathcal N\) and \(W\) meets the \(XY\)-plane in a single point \(w = x + iy\), called the <b>stereographic projection</b> of \(W\). Conversely, for \(w \in \C\) the line joining \(\mathcal N\) and \((x, y, 0)\) meets the sphere at \(\mathcal N\) and at one other point \(W\). This is a bijective correspondence between \(\mathbb S - \{\mathcal N\}\) and \(\C\), given by
\[ \begin{gathered} x = \frac{X}{1 - Z}, \quad y = \frac{Y}{1 - Z}, \qquad\text{and} \\ X = \frac{x}{x^2 + y^2 + 1}, \quad Y = \frac{y}{x^2 + y^2 + 1}, \quad Z = \frac{x^2 + y^2}{x^2 + y^2 + 1} . \end{gathered} \]</p>
<p>As \(|w| \to \infty\), the point \(W\) comes arbitrarily close to \(\mathcal N\). Identifying infinity with \(\mathcal N\), the extended complex plane becomes the full sphere \(\mathbb S\), the <b>Riemann sphere</b>. Since this turns the unbounded set \(\C\) into the compact set \(\mathbb S\) by adding one point, the Riemann sphere is also called the <b>one-point compactification</b> of \(\C\).</p>
<p>On the sphere the point at infinity is on an equal footing with all other points. A meromorphic function on the extended complex plane can be thought of as a map from \(\mathbb S\) to itself, where the image of a pole is simply the point \(\mathcal N\).</p>`,
      pl: 'Derivation of the formulas',
      p: String.raw`
<p>The points of the line through \(\mathcal N = (0, 0, 1)\) and \(W = (X, Y, Z)\) are \(\big(tX,\ tY,\ 1 + t(Z - 1)\big)\), \(t \in \R\). The third coordinate vanishes when \(t = 1/(1 - Z)\), which gives \(x = X/(1 - Z)\) and \(y = Y/(1 - Z)\).</p>
<p>The equation of the sphere, \(X^2 + Y^2 + (Z - \frac12)^2 = \frac14\), can be written \(X^2 + Y^2 = Z(1 - Z)\). Therefore
\[ \begin{gathered} x^2 + y^2 = \frac{X^2 + Y^2}{(1 - Z)^2} = \frac{Z}{1 - Z}, \\ \text{so}\qquad Z = \frac{x^2 + y^2}{x^2 + y^2 + 1}, \quad 1 - Z = \frac1{x^2 + y^2 + 1}, \end{gathered} \]
and then \(X = x(1 - Z)\), \(Y = y(1 - Z)\) give the remaining two formulas.</p>` }
  ]);

  /* ------------------------------------------------------------------ 3.4 */
  CA.detail('c3-argument', [
    { k: 'rem', t: 'The logarithm of f and why its derivative behaves', h: String.raw`
<p>In general the function \(\log f(z)\) is "multiple-valued": it cannot be defined unambiguously on the set where \(f(z) \ne 0\). If it is to be defined, it must equal
\[ \log f(z) = \log|f(z)| + i\arg f(z), \]
where \(\log|f(z)|\) is the usual real logarithm of the positive quantity \(|f(z)|\) (and hence is defined unambiguously), while \(\arg f(z)\) is some determination of the argument, up to an additive integral multiple of \(2\pi\). In any case its derivative, the <b>logarithmic derivative</b> \(f'(z)/f(z)\), is single-valued, and the integral
\[ \int_\gamma \frac{f'(z)}{f(z)}\dz \]
can be interpreted as the change in the argument of \(f\) as \(z\) traverses the curve \(\gamma\). If the curve is closed, this change of argument is determined entirely by the zeros and poles of \(f\) inside \(\gamma\). That is the argument principle.</p>` },

    { k: 'fact', t: 'The logarithmic derivative turns products into sums', h: String.raw`
<p>While \(\log(f_1f_2) = \log f_1 + \log f_2\) fails in general, the additivity can be restored for the derivatives:
\[ \frac{(f_1f_2)'}{f_1f_2} = \frac{f_1'}{f_1} + \frac{f_2'}{f_2}, \qquad\text{and more generally}\qquad \frac{\big(\prod_{k=1}^N f_k\big)'}{\prod_{k=1}^N f_k} = \sum_{k=1}^N \frac{f_k'}{f_k} . \]</p>`,
      p: String.raw`
<p>By the product rule, \((f_1f_2)' = f_1'f_2 + f_1f_2'\); divide by \(f_1f_2\). The general case follows by induction on \(N\).</p>` },

    { k: 'fact', t: 'The logarithmic derivative near a zero or a pole', h: String.raw`
<p>If \(f\) is holomorphic and has a zero of order \(n\) at \(z_0\), then
\[ \frac{f'(z)}{f(z)} = \frac{n}{z - z_0} + G(z), \qquad G \text{ holomorphic near } z_0 . \]
If \(f\) has a pole of order \(n\) at \(z_0\), then
\[ \frac{f'(z)}{f(z)} = \frac{-n}{z - z_0} + H(z), \qquad H \text{ holomorphic near } z_0 . \]
So \(f'/f\) has a simple pole at each zero and each pole of \(f\), with residue the order of the zero, or minus the order of the pole.</p>`,
      p: String.raw`
<p>Near a zero of order \(n\), write \(f(z) = (z - z_0)^ng(z)\) with \(g\) holomorphic and nowhere vanishing near \(z_0\) (Theorem 1.1). By the additivity above,
\[ \frac{f'(z)}{f(z)} = \frac{n(z - z_0)^{n-1}}{(z - z_0)^n} + \frac{g'(z)}{g(z)} = \frac{n}{z - z_0} + G(z), \qquad G = \frac{g'}{g} . \]
Near a pole of order \(n\), write \(f(z) = (z - z_0)^{-n}h(z)\) (Theorem 1.2). The same computation with exponent \(-n\) gives \(-n/(z - z_0) + h'/h\).</p>` },

    { k: 'thm', n: 'Theorem 4.1', t: 'Argument principle', h: String.raw`
<p>Suppose \(f\) is meromorphic in an open set containing a circle \(C\) and its interior. If \(f\) has no poles and never vanishes on \(C\), then
\[ \frac1{2\pi i}\int_C \frac{f'(z)}{f(z)}\dz = (\text{number of zeros of } f \text{ inside } C) - (\text{number of poles of } f \text{ inside } C), \]
where the zeros and poles are counted with their multiplicities.</p>`,
      p: String.raw`
<p>The function \(f'/f\) is holomorphic wherever \(f\) is holomorphic and non-zero. Inside \(C\), \(f\) has only finitely many zeros and poles: both kinds of points are isolated, and the closed disc is compact, so infinitely many of them would accumulate at a point of the closed disc, which is impossible for the poles of a meromorphic function and for the zeros of a function that does not vanish identically. By the previous fact, \(f'/f\) has a simple pole at each of these points, with residue \(n\) at a zero of order \(n\) and \(-n\) at a pole of order \(n\). Apply the residue formula (Corollary 2.2) to \(f'/f\):
\[ \frac1{2\pi i}\int_C \frac{f'(z)}{f(z)}\dz = \sum_{\text{zeros}} (\text{order}) - \sum_{\text{poles}} (\text{order}) . \]</p>` },

    { k: 'cor', n: 'Corollary 4.2', t: 'The argument principle for toy contours', h: String.raw`
<p>The above theorem holds for toy contours.</p>`,
      p: String.raw`
<p>The proof used only the residue formula, which holds for toy contours (Corollary 2.3).</p>` },

    { k: 'thm', n: 'Theorem 4.3', t: 'Rouché’s theorem', h: String.raw`
<p>Suppose that \(f\) and \(g\) are holomorphic in an open set containing a circle \(C\) and its interior. If
\[ |f(z)| > |g(z)| \qquad\text{for all } z \in C, \]
then \(f\) and \(f + g\) have the same number of zeros inside the circle \(C\).</p>
<p>A holomorphic function can be perturbed slightly without changing the number of its zeros.</p>`,
      p: String.raw`
<p>For \(t \in [0, 1]\) define
\[ f_t(z) = f(z) + tg(z), \]
so that \(f_0 = f\) and \(f_1 = f + g\). Let \(n_t\) denote the number of zeros of \(f_t\) inside the circle counted with multiplicities, so that in particular \(n_t\) is an integer.</p>
<p><span class="step">No zeros on the circle.</span> The condition \(|f(z)| > |g(z)|\) for \(z \in C\) gives \(|f_t(z)| \ge |f(z)| - t|g(z)| > 0\) on \(C\). So the argument principle applies:
\[ n_t = \frac1{2\pi i}\int_C \frac{f_t'(z)}{f_t(z)}\dz . \]</p>
<p><span class="step">Continuity in t.</span> The function \(f_t'(z)/f_t(z)\) is jointly continuous for \(t \in [0, 1]\) and \(z \in C\): the numerator and denominator are jointly continuous and the denominator does not vanish. On the compact set \([0, 1] \times C\) it is therefore uniformly continuous, and it follows that \(n_t\) is a continuous function of \(t\).</p>
<p><span class="step">Conclusion.</span> A continuous integer-valued function on \([0, 1]\) is constant: if \(n_t\) were not constant, the intermediate value theorem would produce some \(t_0\) with \(n_{t_0}\) not an integer. Hence \(n_0 = n_1\).</p>` },

    { k: 'def', t: 'Open mappings', h: String.raw`
<p>A mapping is said to be <b>open</b> if it maps open sets to open sets.</p>` },

    { k: 'thm', n: 'Theorem 4.4', t: 'Open mapping theorem', h: String.raw`
<p>If \(f\) is holomorphic and non-constant in a region \(\Om\), then \(f\) is open.</p>`,
      p: String.raw`
<p>Let \(w_0\) belong to the image of \(f\), say \(w_0 = f(z_0)\). We must prove that all points \(w\) near \(w_0\) also belong to the image of \(f\). Define \(g(z) = f(z) - w\) and write
\[ g(z) = \big(f(z) - w_0\big) + (w_0 - w) = F(z) + G(z) . \]</p>
<p>Choose \(\delta > 0\) such that the disc \(|z - z_0| \le \delta\) is contained in \(\Om\) and \(f(z) \ne w_0\) on the circle \(|z - z_0| = \delta\). This is possible because the zeros of the non-constant function \(f - w_0\) are isolated. Then select \(\eps > 0\) so that
\[ |f(z) - w_0| \ge \eps \qquad\text{on the circle } |z - z_0| = \delta, \]
which is possible because a continuous positive function on a compact set has a positive minimum.</p>
<p>Now if \(|w - w_0| < \eps\), we have \(|F(z)| > |G(z)|\) on the circle \(|z - z_0| = \delta\). By Rouché's theorem, \(g = F + G\) has as many zeros inside the circle as \(F\) does, and \(F\) has at least one, namely \(z_0\). So \(f(z) = w\) for some \(z\) with \(|z - z_0| < \delta\). We have shown
\[ D_\eps(w_0) \subset f\big(D_\delta(z_0)\big) . \]</p>
<p>If \(U \subset \Om\) is open and \(z_0 \in U\), choose \(\delta\) in addition so small that the closed disc lies in \(U\). (The function \(f\) is not constant on any disc, by <a href="#c2-cauchy-formula/i-corollary-4-9">Corollary 4.9 of Chapter 2</a>.) Then \(f(U)\) contains a disc about each of its points, so it is open.</p>` },

    { k: 'def', t: 'Maximum of a holomorphic function', h: String.raw`
<p>We refer to the <b>maximum</b> of a holomorphic function \(f\) in an open set \(\Om\) as the maximum of its absolute value \(|f|\) in \(\Om\).</p>` },

    { k: 'thm', n: 'Theorem 4.5', t: 'Maximum modulus principle', h: String.raw`
<p>If \(f\) is a non-constant holomorphic function in a region \(\Om\), then \(f\) cannot attain a maximum in \(\Om\).</p>`,
      p: String.raw`
<p>Suppose that \(f\) did attain a maximum at \(z_0 \in \Om\). Since \(f\) is holomorphic and non-constant it is an open mapping, and therefore, if \(D \subset \Om\) is a small disc centred at \(z_0\), its image \(f(D)\) is open and contains \(f(z_0)\). So \(f(D)\) contains a whole disc centred at \(f(z_0)\), and such a disc contains points of absolute value larger than \(|f(z_0)|\). Thus there are points \(z \in D\) with \(|f(z)| > |f(z_0)|\), a contradiction.</p>` },

    { k: 'cor', n: 'Corollary 4.6', t: 'The maximum is on the boundary', h: String.raw`
<p>Suppose that \(\Om\) is a region with compact closure \(\conj\Om\). If \(f\) is holomorphic on \(\Om\) and continuous on \(\conj\Om\), then
\[ \sup_{z \in \Om}|f(z)| \le \sup_{z \in \conj\Om - \Om}|f(z)| . \]</p>`,
      p: String.raw`
<p>Since \(f\) is continuous on the compact set \(\conj\Om\), \(|f|\) attains its maximum in \(\conj\Om\) (<a href="#c1-holomorphic/i-theorem-2-1">Theorem 2.1 of Chapter 1</a>). If \(f\) is non-constant, this maximum cannot be attained in \(\Om\) by Theorem 4.5, so it is attained on \(\conj\Om - \Om\). If \(f\) is constant, the conclusion is trivial.</p>` },

    { k: 'rem', t: 'Boundedness of the region is essential', h: String.raw`
<p>The hypothesis that \(\conj\Om\) is compact (that is, bounded) is essential for the conclusion. Let \(\Om\) be the open first quadrant, bounded by the positive real half-line and the positive imaginary half-line, and consider the entire function
\[ F(z) = e^{-iz^2} . \]
It is continuous on \(\conj\Om\), and \(|F(z)| = 1\) on the two boundary lines \(z = x\) and \(z = iy\): there \(-iz^2\) equals \(-ix^2\) or \(iy^2\), which is purely imaginary. However, \(F\) is unbounded in \(\Om\): for \(z = re^{i\pi/4}\) we have \(z^2 = ir^2\) and \(F(z) = e^{r^2}\). The correct statements for unbounded regions are the Phragmén–Lindelöf theorems of the book's Chapter 4.</p>` }
  ]);
})();
