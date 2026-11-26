/* Chapter 8, full details, part A: conformal equivalence and the standard examples,
   the Dirichlet problem in a strip. */
(function () {
  'use strict';
  const CA = window.CA;

  /* ------------------------------------------------------------------ 8.1 */
  CA.detail('c8-conformal', [
    { k: 'def', t: 'Conformal maps and conformal equivalence', h: String.raw`
<p>A bijective holomorphic function \(f : U \to V\) is called a <b>conformal map</b> or <b>biholomorphism</b>. Given such a mapping \(f\), we say that \(U\) and \(V\) are <b>conformally equivalent</b> or simply <b>biholomorphic</b>. An important fact is that the inverse of \(f\) is then automatically holomorphic (Proposition 1.1).</p>
<p>The two basic problems of the chapter: given two open sets \(U\) and \(V\), does there exist a conformal map between them? And, more specifically, for which \(\Om\) is there a conformal map \(\Om \to \D\)? Conformally equivalent sets carry the same holomorphic function theory: \(g \mapsto g \circ f\) transports holomorphic functions on \(V\) to holomorphic functions on \(U\).</p>` },

    { k: 'prop', n: 'Proposition 1.1', t: 'An injective holomorphic map has non-vanishing derivative and holomorphic inverse', h: String.raw`
<p>If \(f : U \to V\) is holomorphic and injective, then \(f'(z) \ne 0\) for all \(z \in U\). In particular, the inverse of \(f\) defined on its range is holomorphic, and thus the inverse of a conformal map is also holomorphic.</p>`,
      p: String.raw`
<p><span class="step">The derivative does not vanish.</span> We argue by contradiction, and suppose that \(f'(z_0) = 0\) for some \(z_0 \in U\). Since \(f\) is injective it is not constant, so the power series of \(f\) at \(z_0\) gives
\[ f(z) - f(z_0) = a(z - z_0)^k + G(z) \qquad\text{for all } z \text{ near } z_0, \]
with \(a \ne 0\), \(k \ge 2\) and \(G\) vanishing to order \(k + 1\) at \(z_0\), so that \(|G(z)| \le C|z - z_0|^{k+1}\) near \(z_0\).</p>
<p>Choose \(\delta > 0\) so small that on the closed disc \(|z - z_0| \le \delta\) we have \(|G(z)| \le \frac12|a|\,|z - z_0|^k\), and \(f'(z) \ne 0\) for \(0 < |z - z_0| \le \delta\) (the zeros of \(f'\) are isolated, since \(f'\) is not identically zero). Now take \(w\) with \(0 < |w| < \frac12|a|\delta^k\) and write
\[ f(z) - f(z_0) - w = F(z) + G(z), \qquad\text{where } F(z) = a(z - z_0)^k - w . \]
On the circle \(|z - z_0| = \delta\),
\[ |F(z)| \ge |a|\delta^k - |w| > \tfrac12|a|\delta^k \ge |G(z)| . \]
The function \(F\) has \(k \ge 2\) zeros inside that circle, namely the points with \((z - z_0)^k = w/a\). By Rouché's theorem, \(f(z) - f(z_0) - w\) has at least two zeros inside the circle, counted with multiplicity. None of them is \(z_0\), because \(w \ne 0\), and at every other point of the disc \(f' \ne 0\), so all these zeros are simple. Hence there are at least two <i>distinct</i> points where \(f\) takes the value \(f(z_0) + w\), and \(f\) is not injective. Contradiction.</p>
<p><span class="step">The inverse is holomorphic.</span> Let \(g = f^{-1}\) denote the inverse of \(f\) on its range, which we can assume is \(V\). By the open mapping theorem \(f\) maps open sets to open sets, so \(V\) is open and \(g\) is continuous. Suppose \(w_0 \in V\) and \(w\) is close to \(w_0\). Write \(w = f(z)\) and \(w_0 = f(z_0)\). If \(w \ne w_0\), then
\[ \frac{g(w) - g(w_0)}{w - w_0} = \frac1{\dfrac{w - w_0}{g(w) - g(w_0)}} = \frac1{\dfrac{f(z) - f(z_0)}{z - z_0}} . \]
As \(w \to w_0\) we have \(z \to z_0\) by continuity of \(g\), and since \(f'(z_0) \ne 0\) the right side tends to \(1/f'(z_0)\). So \(g\) is holomorphic at \(w_0\) with \(g'(w_0) = 1/f'(g(w_0))\).</p>` },

    { k: 'rem', t: 'Terminology, local bijections, and angles', h: String.raw`
<p>From the proposition, two open sets \(U\) and \(V\) are conformally equivalent if and only if there exist holomorphic functions \(f : U \to V\) and \(g : V \to U\) such that \(g(f(z)) = z\) and \(f(g(w)) = w\) for all \(z \in U\) and \(w \in V\).</p>
<p>The terminology is not universal. Some authors call a holomorphic map \(f : U \to V\) conformal if \(f'(z) \ne 0\) for all \(z \in U\). This is less restrictive: \(f(z) = z^2\) on the punctured plane \(\C - \{0\}\) satisfies \(f'(z) \ne 0\) but is not injective. The condition \(f'(z) \ne 0\) is tantamount to \(f\) being a local bijection. <span class="src">Exercise 1</span></p>
<p>The geometric meaning of \(f'(z_0) \ne 0\) is that \(f\) <b>preserves angles</b> at \(z_0\): if two curves \(\gamma\) and \(\eta\) intersect at \(z_0\), and \(\alpha\) is the oriented angle between their tangent vectors, then the image curves \(f \circ \gamma\) and \(f \circ \eta\) intersect at \(f(z_0)\) and their tangent vectors form the same angle \(\alpha\). <span class="src">Problem 2</span></p>`,
      pl: 'Why angles are preserved',
      p: String.raw`
<p>Let \(\gamma(t)\) be a curve with \(\gamma(t_0) = z_0\) and tangent vector \(\gamma'(t_0) \ne 0\). By the chain rule, the tangent vector of the image curve is
\[ (f \circ \gamma)'(t_0) = f'(z_0)\,\gamma'(t_0) . \]
Multiplication by the non-zero complex number \(f'(z_0)\) is a rotation by \(\arg f'(z_0)\) composed with a dilation by \(|f'(z_0)|\). So the tangent vectors of all curves through \(z_0\) are rotated by the same angle, and the oriented angle between any two of them is unchanged.</p>` },

    { k: 'def', t: 'The upper half-plane', h: String.raw`
<p>The <b>upper half-plane</b>, denoted \(\H\), consists of those complex numbers with positive imaginary part:
\[ \H = \{z \in \C : \im(z) > 0\} . \]</p>` },

    { k: 'thm', n: 'Theorem 1.2', t: 'The half-plane and the disc are conformally equivalent', h: String.raw`
<p>Let
\[ F(z) = \frac{i - z}{i + z} \qquad\text{and}\qquad G(w) = i\,\frac{1 - w}{1 + w} . \]
The map \(F : \H \to \D\) is a conformal map with inverse \(G : \D \to \H\).</p>
<p>A remarkable fact, which at first seems surprising: the unbounded set \(\H\) is conformally equivalent to the unit disc, by an explicit formula.</p>`,
      p: String.raw`
<p><span class="step">Both maps are holomorphic in their domains.</span> The denominator \(i + z\) vanishes only at \(-i \notin \H\), and \(1 + w\) only at \(-1 \notin \D\).</p>
<p><span class="step">F maps the half-plane into the disc.</span> Any point \(z\) in the upper half-plane is closer to \(i\) than to \(-i\), so \(|i - z| < |i + z|\), that is, \(|F(z)| < 1\).</p>
<p><span class="step">G maps the disc into the half-plane.</span> Write \(w = u + iv\). Then
\[ \begin{aligned} \im\big(G(w)\big) = \re\left(\frac{1 - u - iv}{1 + u + iv}\right) &= \re\left(\frac{(1 - u - iv)(1 + u - iv)}{(1 + u)^2 + v^2}\right) \\ &= \frac{1 - u^2 - v^2}{(1 + u)^2 + v^2} > 0 \end{aligned} \]
since \(|w| < 1\).</p>
<p><span class="step">They are inverse to each other.</span>
\[ \begin{aligned} F(G(w)) &= \frac{i - i\frac{1 - w}{1 + w}}{i + i\frac{1 - w}{1 + w}} = \frac{1 + w - 1 + w}{1 + w + 1 - w} = w, \\ G(F(z)) &= i\,\frac{1 - \frac{i - z}{i + z}}{1 + \frac{i - z}{i + z}} = i\,\frac{i + z - i + z}{i + z + i - z} = z . \end{aligned} \]</p>` },

    { k: 'rem', t: 'How F behaves on the boundary', h: String.raw`
<p>\(F\) is holomorphic everywhere in \(\C\) except at \(z = -i\), and in particular it is continuous on the boundary of \(\H\), the real line. If \(z = x\) is real, the distance from \(x\) to \(i\) equals the distance from \(x\) to \(-i\), so \(|F(x)| = 1\): \(F\) maps \(\R\) into the unit circle. More precisely,
\[ F(x) = \frac{i - x}{i + x} = \frac{1 - x^2}{1 + x^2} + i\,\frac{2x}{1 + x^2}, \]
and with \(x = \tan t\), \(t \in (-\pi/2, \pi/2)\), the identities \(\cos 2t = \frac{1 - \tan^2t}{1 + \tan^2t}\) and \(\sin 2t = \frac{2\tan t}{1 + \tan^2t}\) give
\[ F(x) = \cos 2t + i\sin 2t = e^{i2t} . \]
Hence the image of the real line is the arc consisting of the circle with the point \(-1\) omitted. As \(x\) travels from \(-\infty\) to \(\infty\), \(F(x)\) travels along that arc starting from \(-1\), first through the lower half of the circle (\(F(-1) = -i\), \(F(0) = 1\)), then through the upper half (\(F(1) = i\)). The point \(-1\) on the circle corresponds to the "point at infinity" of the upper half-plane.</p>` },

    { k: 'def', t: 'Fractional linear transformations', h: String.raw`
<p>Mappings of the form
\[ z \mapsto \frac{az + b}{cz + d}, \]
where \(a, b, c, d\) are complex numbers and the denominator is not a multiple of the numerator (that is, \(ad - bc \ne 0\)), are called <b>fractional linear transformations</b>. The maps \(F\) and \(G\) above are of this kind, and so are the automorphisms of the disc and of the upper half-plane in <a href="#c8-schwarz">Section 8.3</a>.</p>` },

    { k: 'ex', n: 'Examples 1 and 2', t: 'Translations, dilations, rotations and powers', h: String.raw`
<p><b>Example 1.</b> If \(h \in \C\), the translation \(z \mapsto z + h\) is a conformal map from \(\C\) to itself, with inverse \(w \mapsto w - h\). If \(h\) is real it is also a conformal map from the upper half-plane to itself. For any non-zero complex number \(c\), the map \(z \mapsto cz\) is a conformal map of \(\C\) to itself with inverse \(w \mapsto c^{-1}w\). If \(c = e^{i\varphi}\) it is a <b>rotation</b> by \(\varphi\); if \(c > 0\) it is a <b>dilation</b>; if \(c < 0\) it is a dilation by \(|c|\) followed by a rotation by \(\pi\).</p>
<p><b>Example 2.</b> If \(n\) is a positive integer, then \(z \mapsto z^n\) is conformal from the sector \(S = \{z \in \C : 0 < \arg(z) < \pi/n\}\) to the upper half-plane. The inverse is \(w \mapsto w^{1/n}\), defined in terms of the principal branch of the logarithm.</p>
<p>More generally, if \(0 < \alpha < 2\), the map \(f(z) = z^\alpha\) takes the upper half-plane to the sector \(S = \{w \in \C : 0 < \arg(w) < \alpha\pi\}\). Composing with translations and rotations, the upper half-plane can be mapped conformally to any infinite sector in \(\C\).</p>`,
      pl: 'Verification and boundary behaviour',
      p: String.raw`
<p>In polar coordinates \(z = re^{i\theta}\), the map \(z \mapsto z^n\) is \((r, \theta) \mapsto (r^n, n\theta)\), a bijection of \((0, \infty) \times (0, \pi/n)\) onto \((0, \infty) \times (0, \pi)\). A bijective holomorphic map is conformal.</p>
<p>For \(z^\alpha\), use the branch of the logarithm on \(\H\) with \(0 < \arg z < \pi\). If \(z = re^{i\theta}\) with \(r > 0\) and \(0 < \theta < \pi\), then
\[ f(z) = z^\alpha = e^{\alpha(\log r + i\theta)} = r^\alpha e^{i\alpha\theta}, \]
so \(f\) maps \(\H\) into \(S\), bijectively, since \((r, \theta) \mapsto (r^\alpha, \alpha\theta)\) is a bijection onto \((0, \infty) \times (0, \alpha\pi)\). The inverse is \(g(w) = w^{1/\alpha}\) with the branch \(0 < \arg w < \alpha\pi\). The condition \(\alpha < 2\) is what keeps the image from overlapping itself.</p>
<p><span class="step">Boundary.</span> If \(x\) travels from \(-\infty\) to \(0\) on the real line, then \(f(x) = |x|^\alpha e^{i\alpha\pi}\) travels from \(\infty e^{i\alpha\pi}\) to \(0\) on the half-line \(\arg z = \alpha\pi\). As \(x\) goes from \(0\) to \(\infty\), the image \(f(x)\) goes from \(0\) to \(\infty\) on the real line as well. The straight boundary is bent at the origin into a corner of angle \(\alpha\pi\).</p>` },

    { k: 'ex', n: 'Example 3', t: 'The upper half-disc to the first quadrant', h: String.raw`
<p>The map \(f(z) = \dfrac{1 + z}{1 - z}\) takes the upper half-disc \(\{z = x + iy : |z| < 1 \text{ and } y > 0\}\) conformally to the first quadrant \(\{w = u + iv : u > 0 \text{ and } v > 0\}\).</p>`,
      pl: 'Verification and boundary behaviour',
      p: String.raw`
<p>If \(z = x + iy\), then multiplying numerator and denominator by \(1 - \conj z\),
\[ f(z) = \frac{1 - (x^2 + y^2)}{(1 - x)^2 + y^2} + i\,\frac{2y}{(1 - x)^2 + y^2}, \]
so \(f\) maps the half-disc in the upper half-plane into the first quadrant.</p>
<p>The inverse map, \(g(w) = \dfrac{w - 1}{w + 1}\), is holomorphic in the first quadrant. Moreover \(|w + 1| > |w - 1|\) for all \(w\) in the first quadrant, because the distance from \(w\) to \(-1\) is greater than the distance from \(w\) to \(1\); thus \(g\) maps into the unit disc. Finally,
\[ \im\,g(w) = \im\frac{(w - 1)(\conj w + 1)}{|w + 1|^2} = \frac{2\,\im(w)}{|w + 1|^2} > 0 . \]
So \(g\) transforms the first quadrant into the half-disc, and \(f\) is conformal because \(g\) is its inverse.</p>
<p><span class="step">Boundary.</span> If \(z = e^{i\theta}\) belongs to the upper half-circle, then
\[ f(z) = \frac{1 + e^{i\theta}}{1 - e^{i\theta}} = \frac{e^{-i\theta/2} + e^{i\theta/2}}{e^{-i\theta/2} - e^{i\theta/2}} = \frac{i}{\tan(\theta/2)} . \]
As \(\theta\) travels from \(0\) to \(\pi\), \(f(e^{i\theta})\) travels along the imaginary axis from infinity to \(0\). If \(z = x\) is real, \(f(x) = \frac{1 + x}{1 - x}\) is real, increasing from \(0\) to infinity as \(x\) travels from \(-1\) to \(1\), and \(f(0) = 1\). The two right angles of the half-disc at \(\pm1\) go to the corner \(0\) and to infinity.</p>` },

    { k: 'ex', n: 'Examples 4 and 5', t: 'The logarithm: half-plane to strip, half-disc to half-strip', h: String.raw`
<p><b>Example 4.</b> The map \(z \mapsto \log z\), defined as the branch of the logarithm obtained by deleting the negative imaginary axis, takes the upper half-plane to the strip \(\{w = u + iv : u \in \R,\ 0 < v < \pi\}\). The inverse map is \(w \mapsto e^w\).</p>
<p><b>Example 5.</b> The same map \(z \mapsto \log z\) is a conformal map from the half-disc \(\{z = x + iy : |z| < 1,\ y > 0\}\) to the half-strip \(\{w = u + iv : u < 0,\ 0 < v < \pi\}\).</p>`,
      pl: 'Verification and boundary behaviour',
      p: String.raw`
<p>If \(z = re^{i\theta}\) with \(-\pi/2 < \theta < 3\pi/2\), then by definition \(\log z = \log r + i\theta\). For \(z \in \H\) we have \(0 < \theta < \pi\) and \(r > 0\), and \((r, \theta) \mapsto (\log r, \theta)\) is a bijection of \((0, \infty) \times (0, \pi)\) onto \(\R \times (0, \pi)\). For the half-disc, \(0 < r < 1\) corresponds to \(\log r < 0\).</p>
<p><span class="step">Boundary, Example 4.</span> As \(x\) travels from \(-\infty\) to \(0\), the point \(\log x = \log|x| + i\pi\) travels from \(\infty + i\pi\) to \(-\infty + i\pi\) on the line \(\{u + i\pi\}\). When \(x\) travels from \(0\) to \(\infty\) on the real line, its image goes from \(-\infty\) to \(\infty\) along the reals.</p>
<p><span class="step">Boundary, Example 5.</span> As \(x\) travels from \(0\) to \(1\) on the real line, \(\log x\) goes from \(-\infty\) to \(0\). On the half-circle from \(1\) to \(-1\), \(\log e^{i\theta} = i\theta\) travels from \(0\) to \(\pi i\) on the vertical segment. As \(x\) goes from \(-1\) to \(0\), \(\log x\) goes from \(\pi i\) to \(-\infty + i\pi\) on the top half-line of the strip.</p>` },

    { k: 'ex', n: 'Examples 6, 7 and 8', t: 'The exponential, the map −½(z + 1/z), and the sine', h: String.raw`
<p><b>Example 6.</b> The map \(f(z) = e^{iz}\) takes the half-strip \(\{z = x + iy : -\pi/2 < x < \pi/2,\ y > 0\}\) conformally to the half-disc \(\{w = u + iv : |w| < 1,\ u > 0\}\).</p>
<p><b>Example 7.</b> The function \(f(z) = -\dfrac12\left(z + \dfrac1z\right)\) is a conformal map from the half-disc \(\{z = x + iy : |z| < 1,\ y > 0\}\) to the upper half-plane. <span class="src">Exercise 5</span></p>
<p><b>Example 8.</b> The map \(f(z) = \sin z\) takes the half-strip \(\{z = x + iy : -\pi/2 < x < \pi/2,\ y > 0\}\) conformally onto the upper half-plane. (The printed text names the two regions in the opposite order; the boundary description that follows it in the book, and the computation below, show that this is the direction intended.)</p>`,
      pl: 'Verification and boundary behaviour',
      p: String.raw`
<p><span class="step">Example 6.</span> If \(z = x + iy\), then \(e^{iz} = e^{-y}e^{ix}\). The modulus \(e^{-y}\) runs over \((0, 1)\) as \(y\) runs over \((0, \infty)\), and the argument is \(x \in (-\pi/2, \pi/2)\). So \(f\) is a bijection of the half-strip onto the right half of the unit disc. On the boundary: as \(z\) goes from \(\pi/2 + i\infty\) down to \(\pi/2\), \(f(z)\) goes from \(0\) to \(i\); as \(z\) goes from \(\pi/2\) to \(-\pi/2\), \(f(z)\) travels from \(i\) to \(-i\) on the half-circle; as \(z\) goes from \(-\pi/2\) up to \(-\pi/2 + i\infty\), \(f(z)\) travels from \(-i\) back to \(0\).</p>
<p><span class="step">Example 7.</span> For \(z = re^{i\theta}\) with \(0 < r < 1\) and \(0 < \theta < \pi\),
\[ \im f(z) = -\frac12\left(r - \frac1r\right)\sin\theta = \frac12\left(\frac1r - r\right)\sin\theta > 0, \]
so \(f\) maps the half-disc into \(\H\). Given \(w \in \H\), the equation \(f(z) = w\) is \(z^2 + 2wz + 1 = 0\). Its two roots have product \(1\). Neither lies on the unit circle, since \(f(e^{i\theta}) = -\cos\theta\) is real. So exactly one root has modulus less than \(1\), and for that root the formula for \(\im f\) forces \(\sin\theta > 0\). Thus every \(w \in \H\) has exactly one preimage in the half-disc, and \(f\) is a conformal map. On the boundary: as \(x\) travels from \(0\) to \(1\), \(f(x)\) goes from \(-\infty\) to \(-1\) on the real axis; on the half-circle from \(1\) to \(-1\), \(f(e^{i\theta}) = -\cos\theta\) goes from \(-1\) to \(1\); as \(x\) goes from \(-1\) to \(0\), \(f(x)\) goes from \(1\) to \(\infty\).</p>
<p><span class="step">Example 8.</span> If \(\zeta = e^{iz}\), then
\[ \sin z = \frac{e^{iz} - e^{-iz}}{2i} = -\frac12\left(i\zeta + \frac1{i\zeta}\right) . \]
Therefore \(\sin\) is obtained by first applying the map of Example 6 (half-strip to right half-disc), then multiplying by \(i\) (rotating by \(\pi/2\), which takes the right half-disc to the upper half-disc), and finally applying the map of Example 7 (upper half-disc to \(\H\)). A composition of conformal maps is conformal. On the boundary: as \(z\) travels from \(-\pi/2 + i\infty\) to \(-\pi/2\), \(\sin z\) goes from \(-\infty\) to \(-1\); for real \(z\) between \(-\pi/2\) and \(\pi/2\), \(\sin z\) is real between \(-1\) and \(1\); as \(z\) goes from \(\pi/2\) to \(\pi/2 + i\infty\), \(\sin z\) travels from \(1\) to \(\infty\).</p>` }
  ]);

  /* ------------------------------------------------------------------ 8.2 */
  CA.detail('c8-dirichlet', [
    { k: 'def', t: 'The Dirichlet problem', h: String.raw`
<p>The <b>Dirichlet problem</b> in the open set \(\Om\) consists of solving
\[ \begin{cases} \Delta u = 0 & \text{in } \Om, \\ u = f & \text{on } \partial\Om, \end{cases} \]
where \(\Delta = \partial^2/\partial x^2 + \partial^2/\partial y^2\) denotes the <b>Laplacian</b>, and \(f\) is a given function on the boundary of \(\Om\). In other words, we wish to find a harmonic function in \(\Om\) with prescribed boundary values \(f\). The problem arises, for instance, as the steady-state heat equation: \(u\) is the equilibrium temperature of a plate whose edge is held at temperature \(f\).</p>` },

    { k: 'fact', t: 'The solution in the unit disc: the Poisson integral', h: String.raw`
<p>If \(\tilde f\) is a continuous function on the unit circle, the solution of the Dirichlet problem in \(\D\) with boundary data \(\tilde f\) is the <b>Poisson integral</b>
\[ \tilde u(w) = \frac1{2\pi}\int_{-\pi}^{\pi} P_r(\theta - \varphi)\,\tilde f(\varphi)\,d\varphi, \qquad w = re^{i\theta}, \]
where
\[ P_r(\gamma) = \frac{1 - r^2}{1 - 2r\cos\gamma + r^2} \]
is the <b>Poisson kernel</b>. That is, \(\tilde u\) is harmonic in \(\D\), and \(\tilde u(w) \to \tilde f(\varphi_0)\) as \(w \to e^{i\varphi_0}\). The solution is unique among functions continuous on the closed disc. (The book takes this from Chapter 2 of Book I; see also Exercise 12 of Chapter 2 and Problem 2 in Chapter 3.)</p>`,
      pl: 'Why the Poisson integral is harmonic, and why the solution is unique',
      p: String.raw`
<p><span class="step">Harmonic.</span> For \(w = re^{i\theta}\) and \(\zeta = e^{i\varphi}\),
\[ \begin{aligned} \re\left(\frac{\zeta + w}{\zeta - w}\right) = \re\frac{(\zeta + w)(\conj\zeta - \conj w)}{|\zeta - w|^2} &= \frac{1 - |w|^2}{|\zeta - w|^2} \\ &= \frac{1 - r^2}{1 - 2r\cos(\theta - \varphi) + r^2} = P_r(\theta - \varphi) . \end{aligned} \]
For real-valued \(\tilde f\), therefore, \(\tilde u\) is the real part of
\[ H(w) = \frac1{2\pi}\int_{-\pi}^\pi \frac{e^{i\varphi} + w}{e^{i\varphi} - w}\,\tilde f(\varphi)\,d\varphi, \]
which is holomorphic in \(\D\) by <a href="#c2-sequences/i-theorem-5-4">Theorem 5.4 of Chapter 2</a>. The real part of a holomorphic function is harmonic.</p>
<p><span class="step">Boundary values.</span> The kernels \(P_r\) are positive, have average \(1\) over the circle, and concentrate at \(\gamma = 0\) as \(r \to 1\): they form a family of good kernels. This gives the convergence to \(\tilde f\) at the boundary; the details are in Book I.</p>
<p><span class="step">Uniqueness.</span> If \(u_1, u_2\) are two solutions continuous on the closed disc, then \(u_1 - u_2\) is harmonic and vanishes on the circle. A harmonic function in a disc is the real part of a holomorphic function \(h\), and \(e^{h}\) has modulus \(e^{u_1 - u_2}\); the maximum principle applied to \(e^{h}\) and \(e^{-h}\) on discs of radius \(r \to 1\) gives \(u_1 - u_2 \le 0\) and \(\ge 0\).</p>` },

    { k: 'lem', n: 'Lemma 1.3', t: 'Harmonic composed with holomorphic is harmonic', h: String.raw`
<p>Let \(V\) and \(U\) be open sets in \(\C\) and \(F : V \to U\) a holomorphic function. If \(u : U \to \C\) is a harmonic function, then \(u \circ F\) is harmonic on \(V\).</p>`,
      p: String.raw`
<p>Applying the argument to the real and imaginary parts, we may assume \(u\) is real-valued. The thrust of the lemma is purely local, so we may assume that \(U\) is an open disc. Let \(G\) be a holomorphic function in \(U\) whose real part is \(u\); such a \(G\) exists by <a href="#c3-fourier">Exercise 12 in Chapter 2</a> (proved at the end of Section 3.7), and is determined up to an additive constant. Let \(H = G \circ F\), and note that \(u \circ F\) is the real part of \(H\). Hence \(u \circ F\) is harmonic, because \(H\) is holomorphic.</p>
<p>(To reduce to a disc: given \(z_0 \in V\), choose a disc \(U' \subset U\) around \(F(z_0)\), and restrict \(F\) to the open set \(F^{-1}(U')\), which contains \(z_0\).)</p>
<p>A computational proof is also possible and gives the formula \(\Delta(u \circ F) = |F'|^2\,(\Delta u) \circ F\). <span class="src">Exercise 6</span></p>` },

    { k: 'def', t: 'The strip, its boundary data, and the two conformal maps', h: String.raw`
<p>Let \(\Om\) be the horizontal strip
\[ \Om = \{x + iy : x \in \R,\ 0 < y < 1\}, \]
whose boundary is the union of the two horizontal lines \(\R\) and \(i + \R\). The boundary data are two functions \(f_0\) and \(f_1\) on \(\R\), and we ask for a solution of \(\Delta u = 0\) in \(\Om\) with
\[ u(x, 0) = f_0(x) \qquad\text{and}\qquad u(x, 1) = f_1(x) . \]
We assume \(f_0\) and \(f_1\) are continuous and vanish at infinity: \(\lim_{|x| \to \infty} f_j(x) = 0\) for \(j = 0, 1\).</p>
<p>The method: move the problem to the unit disc by a conformal map, solve it there by the Poisson integral, and move the solution back. The maps are \(F : \D \to \Om\) and \(G : \Om \to \D\),
\[ F(w) = \frac1\pi\log\left(i\,\frac{1 - w}{1 + w}\right) \qquad\text{and}\qquad G(z) = \frac{i - e^{\pi z}}{i + e^{\pi z}} . \]</p>`,
      pl: 'Why F and G are conformal inverses, and what F does on the circle',
      p: String.raw`
<p><span class="step">Conformal and inverse to each other.</span> \(G\) is the composition of \(z \mapsto \pi z\) (the strip \(0 < y < 1\) to the strip \(0 < y < \pi\)), the exponential (that strip to \(\H\), the inverse of Example 4), and the map \(\zeta \mapsto \frac{i - \zeta}{i + \zeta}\) of Theorem 1.2 (\(\H\) to \(\D\)). \(F\) is the composition of the inverses in the reverse order.</p>
<p><span class="step">Boundary behaviour.</span> For \(w = e^{i\varphi}\),
\[ i\,\frac{1 - e^{i\varphi}}{1 + e^{i\varphi}} = i\,\frac{e^{-i\varphi/2} - e^{i\varphi/2}}{e^{-i\varphi/2} + e^{i\varphi/2}} = i\,\frac{-2i\sin(\varphi/2)}{2\cos(\varphi/2)} = \tan(\varphi/2) . \]
If \(0 < \varphi < \pi\) this is a positive real number, and \(F(e^{i\varphi}) = \frac1\pi\log\tan(\varphi/2)\) is real; it goes from \(-\infty\) to \(\infty\) as \(\varphi\) travels from \(0\) to \(\pi\). If \(-\pi < \varphi < 0\) it is a negative real number, whose logarithm is \(\log|\tan(\varphi/2)| + i\pi\), so \(F(e^{i\varphi}) = \frac1\pi\log|\tan(\varphi/2)| + i\); it goes from \(i + \infty\) to \(i - \infty\) as \(\varphi\) travels from \(-\pi\) to \(0\).</p>
<p>So \(F\) maps the upper half-circle to \(\R\) and the lower half-circle to the line \(i + \R\), and the two points \(w = \pm1\) correspond to the two ends of the strip.</p>` },

    { k: 'thm', n: 'Formula', t: 'Solution of the Dirichlet problem in the strip', h: String.raw`
<p>With \(f_0\) and \(f_1\) continuous and vanishing at infinity, a solution to the Dirichlet problem in the strip is
\[ u(x, y) = \frac{\sin\pi y}{2}\left(\int_{-\infty}^\infty \frac{f_0(x - t)}{\cosh\pi t - \cos\pi y}\,dt + \int_{-\infty}^\infty \frac{f_1(x - t)}{\cosh\pi t + \cos\pi y}\,dt\right) . \]
The solution is given by convolutions of \(f_0\) and \(f_1\) with two explicit kernels.</p>`,
      p: String.raw`
<p><span class="step">Step 1: transfer the data to the circle.</span> Define
\[ \tilde f_0(\varphi) = f_0\big(F(e^{i\varphi})\big) \ \text{ for } 0 < \varphi < \pi, \qquad \tilde f_1(\varphi) = f_1\big(F(e^{i\varphi}) - i\big) \ \text{ for } -\pi < \varphi < 0 . \]
Since \(f_0\) and \(f_1\) vanish at infinity, the function \(\tilde f\) that equals \(\tilde f_1\) on the lower semicircle, \(\tilde f_0\) on the upper semicircle, and \(0\) at the points \(\varphi = \pm\pi, 0\), is continuous on the whole circle.</p>
<p><span class="step">Step 2: solve in the disc and pull back.</span> Let \(\tilde u\) be the Poisson integral of \(\tilde f\),
\[ \tilde u(re^{i\theta}) = \frac1{2\pi}\int_{-\pi}^0 P_r(\theta - \varphi)\,\tilde f_1(\varphi)\,d\varphi + \frac1{2\pi}\int_0^\pi P_r(\theta - \varphi)\,\tilde f_0(\varphi)\,d\varphi, \]
and set \(u(z) = \tilde u(G(z))\). By Lemma 1.3, \(u\) is harmonic in the strip. It has the correct boundary values: if \(z\) tends to a point \(x_0\) of the lower edge \(\R\), then \(G(z) \to G(x_0) = e^{i\varphi_0}\) with \(0 < \varphi_0 < \pi\) and \(F(e^{i\varphi_0}) = x_0\), so \(u(z) \to \tilde f_0(\varphi_0) = f_0(x_0)\); similarly on the upper edge.</p>
<p><span class="step">Step 3: the point G(iy).</span> Put \(a = \pi y\), \(0 < a < \pi\). Multiplying numerator and denominator by the conjugate of the denominator,
\[ G(iy) = \frac{i - e^{ia}}{i + e^{ia}} = \frac{(i - e^{ia})(-i + e^{-ia})}{|i + e^{ia}|^2} = \frac{2i\cos a}{2 + 2\sin a} = i\rho, \qquad \rho = \frac{\cos a}{1 + \sin a} \in (-1, 1) . \]
So \(G(iy)\) lies on the imaginary axis. For \(w = i\rho\) and \(\zeta = e^{i\varphi}\), the Poisson kernel is
\[ \frac{1 - |w|^2}{|\zeta - w|^2} = \frac{1 - \rho^2}{1 - 2\rho\sin\varphi + \rho^2} . \]</p>
<p><span class="step">Step 4: change variables in the upper semicircle.</span> For \(0 < \varphi < \pi\) set \(t = F(e^{i\varphi}) = \frac1\pi\log\tan(\varphi/2)\), so that \(\tan(\varphi/2) = e^{\pi t}\), \(t\) runs over \(\R\), and \(\tilde f_0(\varphi) = f_0(t)\). Then
\[ \begin{aligned} \sin\varphi &= \frac{2\tan(\varphi/2)}{1 + \tan^2(\varphi/2)} = \frac{2e^{\pi t}}{1 + e^{2\pi t}} = \frac1{\cosh\pi t}, \\ d\varphi &= \frac{2\pi e^{\pi t}}{1 + e^{2\pi t}}\,dt = \frac{\pi}{\cosh\pi t}\,dt . \end{aligned} \]
Hence
\[ \frac1{2\pi}\int_0^\pi \frac{1 - \rho^2}{1 - 2\rho\sin\varphi + \rho^2}\,\tilde f_0(\varphi)\,d\varphi = \frac12\int_{-\infty}^\infty \frac{(1 - \rho^2)\,f_0(t)}{(1 + \rho^2)\cosh\pi t - 2\rho}\,dt . \]
With \(\rho = \cos a/(1 + \sin a)\) one computes
\[ 1 - \rho^2 = \frac{2\sin a}{1 + \sin a}, \qquad 1 + \rho^2 = \frac{2}{1 + \sin a}, \qquad 2\rho = \frac{2\cos a}{1 + \sin a}, \]
so the integral becomes
\[ \frac{\sin\pi y}{2}\int_{-\infty}^\infty \frac{f_0(t)}{\cosh\pi t - \cos\pi y}\,dt . \]</p>
<p><span class="step">Step 5: the lower semicircle.</span> For \(-\pi < \varphi < 0\) set \(t = \frac1\pi\log\tan(-\varphi/2)\). Now \(\sin\varphi = -1/\cosh\pi t\), and the same computation with \(\rho\) replaced by \(-\rho\) in the denominator gives
\[ \frac1{2\pi}\int_{-\pi}^0 P_r(\theta - \varphi)\,\tilde f_1(\varphi)\,d\varphi = \frac{\sin\pi y}{2}\int_{-\infty}^\infty \frac{f_1(t)}{\cosh\pi t + \cos\pi y}\,dt . \]
Adding the two integrals gives the formula for \(u(0, y)\).</p>
<p><span class="step">Step 6: general x.</span> Fix \(x\) and repeat the argument with the conformal map \(z \mapsto G(z - x)\) of \(\Om\) onto \(\D\), which sends \(x + iy\) to \(G(iy)\) and whose inverse is \(w \mapsto F(w) + x\). The boundary data on the circle are now \(f_0(x + t)\) and \(f_1(x + t)\) in the variable \(t\), and the same computation gives the formula with \(f_j(x + t)\); replacing \(t\) by \(-t\) (both kernels are even) gives \(f_j(x - t)\). The harmonic function obtained is the same \(u\): the two disc problems differ by the automorphism \(w \mapsto G(F(w) + x)\) of the disc, and the solution of the Dirichlet problem in the disc is unique. (The book argues instead from the uniqueness of solutions vanishing at infinity in the strip, Exercise 13 in Chapter 5 of Book I.)</p>` },

    { k: 'rem', t: 'The mid-line of the strip', h: String.raw`
<p>At the mid-point of the strip, \(y = \frac12\), we have \(\sin\pi y = 1\) and \(\cos\pi y = 0\), so
\[ u(x, \tfrac12) = \frac12\int_{-\infty}^\infty \frac{f_0(x - t) + f_1(x - t)}{\cosh\pi t}\,dt . \]
The solution is given by integration against the function \(1/\cosh\pi t\), which happens to be its own Fourier transform (<a href="#c3-residues">Example 3 of Chapter 3, Section 2</a>). Since \(\int 1/\cosh\pi t\,dt = 1\), the temperature on the mid-line is a weighted average of the mean of the two boundary temperatures.</p>` },

    { k: 'rem', t: 'The general Dirichlet problem and Riemann’s original idea', h: String.raw`
<p>The example suggests how to solve the Dirichlet problem for a general region \(\Om\) if we know a conformal map \(F\) from the disc \(\D\) to \(\Om\). Assuming \(F\) extends to a continuous bijection of the boundary of the disc to the boundary of \(\Om\), the function \(\tilde f = f \circ F\) is defined on the circle; solve the Dirichlet problem for the disc with boundary data \(\tilde f\) by the Poisson integral formula, and expect the solution of the original problem to be \(u = \tilde u \circ F^{-1}\). Success requires an affirmative answer to two questions:</p>
<ul><li>Does there exist a conformal map \(\Phi = F^{-1}\) from \(\Om\) to \(\D\)?</li>
<li>If so, does this map extend to a continuous bijection from the boundary of \(\Om\) to the boundary of \(\D\)?</li></ul>
<p>The first question is settled by the Riemann mapping theorem (<a href="#c8-riemann">Section 8.4</a>), which is completely general: it assumes only that \(\Om\) is a proper simply connected subset of \(\C\), and needs no regularity of the boundary. The second requires some regularity of \(\partial\Om\); the case of polygons is treated in <a href="#c8-polygons">Section 8.5</a>.</p>
<p>In Riemann's original approach the chain of implications was reversed: the existence of the conformal map \(\Phi\) was to be a consequence of the solvability of the Dirichlet problem. If \(\Phi\) maps \(z_0\) to \(0\), then \(\Phi(z) = (z - z_0)G(z)\) with \(G\) holomorphic and non-vanishing, so \(\Phi(z) = (z - z_0)e^{H(z)}\) for a suitable \(H\). If \(u = \re(H)\), the condition \(|\Phi(z)| = 1\) on \(\partial\Om\) means that \(u\) must satisfy the boundary condition \(u(z) = \log(1/|z - z_0|)\) for \(z \in \partial\Om\). A solution \(u\) of this Dirichlet problem yields \(H\), and from it \(\Phi\). (This \(u\) is, up to the term \(\log|z - z_0|\), the <b>Green's function</b> with source \(z_0\) for \(\Om\).) The shortcomings: one must verify that \(\Phi\) is a bijection, the method needs some regularity of the boundary, and one still has to solve the Dirichlet problem, for which Riemann proposed the "Dirichlet principle", itself a source of difficulties.</p>` }
  ]);
})();
