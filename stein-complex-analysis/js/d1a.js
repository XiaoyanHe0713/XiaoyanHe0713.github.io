/* Chapter 1, full details, part A: complex numbers, topology of the plane, holomorphic functions.
   Every definition and result of the book's sections, in order, with complete proofs. */
(function () {
  'use strict';
  const CA = window.CA;

  /* ------------------------------------------------------------------ 1.1 */
  CA.detail('c1-numbers', [
    { k: 'def', t: 'Complex numbers and the complex plane', h: String.raw`
<p>A <b>complex number</b> is an expression \(z = x + iy\) with \(x, y \in \R\), where \(i\) satisfies \(i^2 = -1\). The number \(x = \re(z)\) is the <b>real part</b> and \(y = \im(z)\) is the <b>imaginary part</b>. The real numbers are the complex numbers with \(\im(z) = 0\); a number with \(\re(z) = 0\) is called <b>purely imaginary</b>.</p>
<p>Identifying \(x + iy\) with the point \((x, y)\) turns the set \(\C\) of complex numbers into the plane \(\R^2\), then called the <b>complex plane</b>. The \(x\)-axis is the <b>real axis</b> and the \(y\)-axis is the <b>imaginary axis</b>.</p>
<p>Addition and multiplication are defined by treating \(i\) as a symbol with \(i^2 = -1\):
\[ \begin{aligned} (x_1 + iy_1) + (x_2 + iy_2) &= (x_1 + x_2) + i(y_1 + y_2), \\ (x_1 + iy_1)(x_2 + iy_2) &= (x_1x_2 - y_1y_2) + i(x_1y_2 + y_1x_2). \end{aligned} \]</p>` },

    { k: 'fact', t: 'The field laws', h: String.raw`
<p>For all \(z_1, z_2, z_3 \in \C\):</p>
<ul><li><b>Commutativity:</b> \(z_1 + z_2 = z_2 + z_1\) and \(z_1z_2 = z_2z_1\).</li>
<li><b>Associativity:</b> \((z_1 + z_2) + z_3 = z_1 + (z_2 + z_3)\) and \((z_1z_2)z_3 = z_1(z_2z_3)\).</li>
<li><b>Distributivity:</b> \(z_1(z_2 + z_3) = z_1z_2 + z_1z_3\).</li>
<li><b>Inverses:</b> every \(z = x + iy \ne 0\) has the inverse \(\dfrac1z = \dfrac{x - iy}{x^2 + y^2}\).</li></ul>`,
      p: String.raw`
<p>The laws for addition are those of vector addition in \(\R^2\). Commutativity of the product is visible in the formula, which is symmetric in the two factors. For associativity and distributivity, expand both sides with the definition; each side is a polynomial in the six real numbers \(x_k, y_k\), and the two polynomials agree. For example, the real part of both \((z_1z_2)z_3\) and \(z_1(z_2z_3)\) is
\[ x_1x_2x_3 - y_1y_2x_3 - x_1y_2y_3 - y_1x_2y_3 . \]</p>
<p>For the inverse, \((x + iy)(x - iy) = x^2 + y^2\), which is a positive real number when \(z \ne 0\). Dividing by it gives \(z \cdot \dfrac{x - iy}{x^2 + y^2} = 1\).</p>` },

    { k: 'def', t: 'Absolute value', h: String.raw`
<p>The <b>absolute value</b> (or modulus, or length) of \(z = x + iy\) is
\[ |z| = (x^2 + y^2)^{1/2}, \]
the Euclidean distance from the origin to the point \((x, y)\). The distance between two points \(z\) and \(w\) is \(|z - w|\).</p>` },

    { k: 'def', t: 'Complex conjugate', h: String.raw`
<p>The <b>complex conjugate</b> of \(z = x + iy\) is \(\conj z = x - iy\), the reflection of \(z\) in the real axis. A number is real exactly when \(z = \conj z\), and purely imaginary exactly when \(z = -\conj z\). Moreover
\[ \begin{gathered} \re(z) = \frac{z + \conj z}{2}, \qquad \im(z) = \frac{z - \conj z}{2i}, \\ |z|^2 = z\conj z, \qquad \frac1z = \frac{\conj z}{|z|^2}\ \ (z \ne 0), \end{gathered} \]
and conjugation respects both operations: \(\conj{z + w} = \conj z + \conj w\) and \(\conj{zw} = \conj z\,\conj w\).</p>`,
      p: String.raw`
<p>With \(z = x + iy\): \(z + \conj z = 2x\) and \(z - \conj z = 2iy\), which gives the formulas for the real and imaginary parts and the two characterisations (\(z = \conj z\) means \(y = 0\); \(z = -\conj z\) means \(x = 0\)). Next \(z\conj z = (x + iy)(x - iy) = x^2 + y^2 = |z|^2\), and dividing by \(|z|^2 \ne 0\) gives \(z \cdot \conj z/|z|^2 = 1\).</p>
<p>Additivity of conjugation is clear. For the product, with \(w = a + ib\),
\[ \conj z\,\conj w = (x - iy)(a - ib) = (xa - yb) - i(xb + ya) = \conj{zw}. \]</p>` },

    { k: 'fact', t: 'The basic inequalities', h: String.raw`
<p>For all \(z, w \in \C\):</p>
<ul><li>\(|zw| = |z|\,|w|\);</li>
<li>\(|\re(z)| \le |z|\) and \(|\im(z)| \le |z|\), and also \(|z| \le |\re(z)| + |\im(z)|\);</li>
<li><b>triangle inequality:</b> \(|z + w| \le |z| + |w|\);</li>
<li><b>reverse triangle inequality:</b> \(\big||z| - |w|\big| \le |z - w|\).</li></ul>`,
      p: String.raw`
<p><span class="step">Products.</span> \(|zw|^2 = zw\,\conj{zw} = z\conj z\,w\conj w = |z|^2|w|^2\).</p>
<p><span class="step">Real and imaginary parts.</span> \(x^2 \le x^2 + y^2\) and \(y^2 \le x^2 + y^2\) give the first two. For the third, \(x^2 + y^2 \le (|x| + |y|)^2\).</p>
<p><span class="step">Triangle inequality.</span> Expand using \(|a|^2 = a\conj a\), and note that \(\conj z w\) is the conjugate of \(z\conj w\), so their sum is \(2\re(z\conj w)\):
\[ \begin{aligned} |z + w|^2 = (z + w)(\conj z + \conj w) &= |z|^2 + 2\re(z\conj w) + |w|^2 \\ &\le |z|^2 + 2|z|\,|w| + |w|^2 = (|z| + |w|)^2 . \end{aligned} \]
The inequality used \(\re(z\conj w) \le |z\conj w| = |z|\,|w|\). Take square roots.</p>
<p><span class="step">Reverse triangle inequality.</span> Apply the triangle inequality twice: \(|z| = |(z - w) + w| \le |z - w| + |w|\) and \(|w| \le |z - w| + |z|\). Hence both \(|z| - |w|\) and \(|w| - |z|\) are at most \(|z - w|\).</p>` },

    { k: 'def', t: 'Polar form and argument', h: String.raw`
<p>Every non-zero complex number can be written in <b>polar form</b>
\[ z = re^{i\theta}, \qquad r > 0,\ \theta \in \R, \qquad\text{where}\quad e^{i\theta} = \cos\theta + i\sin\theta . \]
Since \(|e^{i\theta}| = 1\), necessarily \(r = |z|\). The number \(\theta\) is an <b>argument</b> of \(z\), written \(\arg z\). It is the angle, counted counterclockwise, from the positive real axis to the half-line from \(0\) through \(z\), and it is determined only up to adding integer multiples of \(2\pi\).</p>
<p>At this stage \(e^{i\theta}\) is just a name for \(\cos\theta + i\sin\theta\). It becomes a theorem once \(e^z\) is defined by its power series in <a href="#c1-series">Section 1.4</a>.</p>`,
      pl: 'Why every non-zero z has this form',
      p: String.raw`
<p>If \(z = x + iy \ne 0\), put \(r = |z| > 0\). The point \((x/r, y/r)\) lies on the unit circle, so there is a real \(\theta\) with \(x/r = \cos\theta\) and \(y/r = \sin\theta\). Then \(z = r(\cos\theta + i\sin\theta)\). Two angles give the same point of the unit circle exactly when they differ by a multiple of \(2\pi\).</p>` },

    { k: 'fact', t: 'Multiplication is a rotation composed with a dilation', h: String.raw`
<p>If \(z = re^{i\theta}\) and \(w = se^{i\varphi}\), then
\[ zw = rs\,e^{i(\theta + \varphi)} . \]
So multiplying by \(w\) rotates the plane about the origin by the angle \(\arg w\) and scales it by \(|w|\), a <b>homothety</b>. In particular multiplying by \(i = e^{i\pi/2}\) is a quarter turn, and for every integer \(n\),
\[ (\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta . \]</p>`,
      p: String.raw`
<p>Multiply out and use the addition formulas for cosine and sine:
\[ \begin{aligned} e^{i\theta}e^{i\varphi} &= (\cos\theta\cos\varphi - \sin\theta\sin\varphi) + i(\sin\theta\cos\varphi + \cos\theta\sin\varphi) \\ &= \cos(\theta + \varphi) + i\sin(\theta + \varphi) = e^{i(\theta + \varphi)} . \end{aligned} \]
Multiplying by \(rs\) gives the formula. The statement about powers follows by induction for \(n \ge 0\), and for negative \(n\) from \(1/e^{i\theta} = \conj{e^{i\theta}} = e^{-i\theta}\).</p>` },

    { k: 'fact', t: 'The n-th roots of a complex number', h: String.raw`
<p>Let \(w = se^{i\varphi} \ne 0\) and let \(n \ge 1\) be an integer. The equation \(z^n = w\) has exactly \(n\) solutions,
\[ z_k = s^{1/n}\,e^{i(\varphi + 2\pi k)/n}, \qquad k = 0, 1, \dots, n - 1, \]
the vertices of a regular \(n\)-gon centred at the origin. <span class="src">Exercise 3</span></p>`,
      p: String.raw`
<p>Write \(z = re^{i\theta}\). By the multiplication rule \(z^n = r^ne^{in\theta}\). This equals \(se^{i\varphi}\) exactly when the moduli agree, \(r^n = s\), and the arguments agree up to a multiple of \(2\pi\), \(n\theta = \varphi + 2\pi k\) with \(k \in \Z\). So \(r = s^{1/n}\) and \(\theta = (\varphi + 2\pi k)/n\). Two integers \(k, k'\) give the same point exactly when \((k - k')/n\) is an integer, so \(k = 0, \dots, n - 1\) lists each solution once.</p>` }
  ]);

  /* ------------------------------------------------------------------ 1.2 */
  CA.detail('c1-topology', [
    { k: 'def', t: 'Convergence of a sequence', h: String.raw`
<p>A sequence \(\{z_1, z_2, \dots\}\) of complex numbers <b>converges</b> to \(w \in \C\) if
\[ \lim_{n \to \infty} |z_n - w| = 0, \qquad\text{written}\quad w = \lim_{n\to\infty} z_n . \]
This is convergence of the points \(z_n\) to the point \(w\) in \(\R^2\).</p>` },

    { k: 'fact', t: 'Convergence can be checked on real and imaginary parts', h: String.raw`
<p>\(z_n \to w\) if and only if \(\re(z_n) \to \re(w)\) and \(\im(z_n) \to \im(w)\).</p>`,
      p: String.raw`
<p>Apply the inequalities \(|\re(a)| \le |a|\), \(|\im(a)| \le |a|\) and \(|a| \le |\re(a)| + |\im(a)|\) to \(a = z_n - w\):
\[ \begin{aligned} \max\big(|\re(z_n) - \re(w)|,\ |\im(z_n) - \im(w)|\big) &\le |z_n - w| \\ &\le |\re(z_n) - \re(w)| + |\im(z_n) - \im(w)| . \end{aligned} \]
The left inequality gives one direction and the right inequality the other.</p>` },

    { k: 'def', t: 'Cauchy sequence', h: String.raw`
<p>A sequence \(\{z_n\}\) is a <b>Cauchy sequence</b> if \(|z_n - z_m| \to 0\) as \(n, m \to \infty\): for every \(\eps > 0\) there is an integer \(N\) such that \(|z_n - z_m| < \eps\) whenever \(n, m > N\).</p>` },

    { k: 'thm', n: 'Theorem 1.1', t: 'The complex numbers are complete', h: String.raw`
<p>\(\C\) is complete: every Cauchy sequence of complex numbers converges to a complex number.</p>`,
      p: String.raw`
<p>Let \(\{z_n\}\) be Cauchy and write \(z_n = x_n + iy_n\). Since \(|x_n - x_m| \le |z_n - z_m|\) and \(|y_n - y_m| \le |z_n - z_m|\), the real sequences \(\{x_n\}\) and \(\{y_n\}\) are Cauchy. The real numbers are complete, so \(x_n \to x\) and \(y_n \to y\) for some real \(x, y\). By the previous fact \(z_n \to x + iy\).</p>
<p>Conversely every convergent sequence is Cauchy, because \(|z_n - z_m| \le |z_n - w| + |w - z_m|\). So in \(\C\) a sequence converges exactly when it is Cauchy.</p>` },

    { k: 'def', t: 'Discs and circles', h: String.raw`
<p>For \(z_0 \in \C\) and \(r > 0\):</p>
<ul><li>the <b>open disc</b> is \(D_r(z_0) = \{z \in \C : |z - z_0| < r\}\);</li>
<li>the <b>closed disc</b> is \(\conj{D}_r(z_0) = \{z \in \C : |z - z_0| \le r\}\);</li>
<li>their common boundary is the <b>circle</b> \(C_r(z_0) = \{z \in \C : |z - z_0| = r\}\);</li>
<li>the <b>unit disc</b> is \(\D = \{z \in \C : |z| < 1\}\).</li></ul>` },

    { k: 'def', t: 'Interior points and open sets', h: String.raw`
<p>Let \(\Om \subset \C\). A point \(z_0\) is an <b>interior point</b> of \(\Om\) if there is \(r > 0\) with \(D_r(z_0) \subset \Om\). The <b>interior</b> of \(\Om\) is the set of all its interior points. The set \(\Om\) is <b>open</b> if every one of its points is an interior point. This is the usual notion of an open set in \(\R^2\).</p>
<p>An open disc is open: if \(|z - z_0| < r\), then \(D_\rho(z) \subset D_r(z_0)\) for \(\rho = r - |z - z_0|\), by the triangle inequality.</p>` },

    { k: 'def', t: 'Closed sets, limit points, closure, boundary', h: String.raw`
<p>A set \(\Om\) is <b>closed</b> if its complement \(\Om^c = \C - \Om\) is open.</p>
<p>A point \(z \in \C\) is a <b>limit point</b> of \(\Om\) if there is a sequence of points \(z_n \in \Om\) with \(z_n \ne z\) and \(\lim z_n = z\).</p>
<p>The <b>closure</b> \(\conj{\Om}\) is the union of \(\Om\) and its limit points. The <b>boundary</b> \(\partial\Om\) is the closure minus the interior.</p>` },

    { k: 'fact', t: 'Closed means: contains all its limit points', h: String.raw`
<p>A set \(\Om \subset \C\) is closed if and only if it contains all of its limit points.</p>`,
      p: String.raw`
<p><span class="step">Closed implies the property.</span> Let \(\Om\) be closed and let \(z\) be a limit point, \(z_n \to z\) with \(z_n \in \Om\). If \(z\) were not in \(\Om\), then, \(\Om^c\) being open, some disc \(D_r(z)\) would lie in \(\Om^c\). But \(z_n \in D_r(z)\) for all large \(n\), and \(z_n \in \Om\). Contradiction.</p>
<p><span class="step">The property implies closed.</span> Suppose \(\Om\) contains its limit points and let \(z \in \Om^c\). If no disc \(D_{1/n}(z)\) were contained in \(\Om^c\), we could choose \(z_n \in \Om \cap D_{1/n}(z)\) for each \(n\). Then \(z_n \to z\) and \(z_n \ne z\) because \(z \notin \Om\), so \(z\) would be a limit point of \(\Om\) outside \(\Om\). Hence some disc about \(z\) lies in \(\Om^c\), and \(\Om^c\) is open.</p>` },

    { k: 'def', t: 'Bounded sets and diameter', h: String.raw`
<p>A set \(\Om\) is <b>bounded</b> if there is \(M > 0\) with \(|z| < M\) for all \(z \in \Om\), that is, \(\Om\) lies in some large disc. The <b>diameter</b> of a bounded set is
\[ \operatorname{diam}(\Om) = \sup_{z, w \in \Om} |z - w| . \]</p>` },

    { k: 'def', t: 'Compact sets', h: String.raw`
<p>A set \(\Om \subset \C\) is <b>compact</b> if it is closed and bounded.</p>` },

    { k: 'thm', n: 'Theorem 1.2', t: 'Compactness in terms of sequences', h: String.raw`
<p>A set \(\Om \subset \C\) is compact if and only if every sequence \(\{z_n\} \subset \Om\) has a subsequence that converges to a point of \(\Om\).</p>
<p>This is sometimes called the Bolzano–Weierstrass theorem. The book leaves the proof to the reader, "arguing as in the case of real variables".</p>`,
      p: String.raw`
<p><span class="step">Compact implies the sequence property.</span> Let \(\Om\) be closed and bounded and let \(z_n = x_n + iy_n \in \Om\). The real sequence \(\{x_n\}\) is bounded, so by the Bolzano–Weierstrass theorem on \(\R\) it has a convergent subsequence \(x_{n_k} \to x\). The sequence \(\{y_{n_k}\}\) is bounded too, so a further subsequence has \(y_{n_{k_j}} \to y\). Along this subsequence \(z_{n_{k_j}} \to w = x + iy\). If \(w\) were not in \(\Om\), then some disc about \(w\) would lie in the open set \(\Om^c\), which is impossible since points of \(\Om\) converge to \(w\). So \(w \in \Om\).</p>
<p><span class="step">The sequence property implies bounded.</span> If \(\Om\) were unbounded we could pick \(z_n \in \Om\) with \(|z_n| > n\). Every subsequence is unbounded, so none converges.</p>
<p><span class="step">The sequence property implies closed.</span> Let \(w\) be a limit point of \(\Om\), \(z_n \to w\) with \(z_n \in \Om\). Some subsequence converges to a point of \(\Om\); but every subsequence converges to \(w\). So \(w \in \Om\), and \(\Om\) is closed by the previous fact.</p>` },

    { k: 'def', t: 'Open covering', h: String.raw`
<p>An <b>open covering</b> of \(\Om\) is a family of open sets \(\{U_\alpha\}\), not necessarily countable, with \(\Om \subset \bigcup_\alpha U_\alpha\). A <b>finite subcovering</b> is a choice of finitely many of the \(U_\alpha\) that still cover \(\Om\).</p>` },

    { k: 'thm', n: 'Theorem 1.3', t: 'Compactness in terms of coverings', h: String.raw`
<p>A set \(\Om\) is compact if and only if every open covering of \(\Om\) has a finite subcovering.</p>
<p>This is the Heine–Borel property. The book states it "in analogy with the situation in \(\R\)"; here is a complete argument.</p>`,
      p: String.raw`
<p><span class="step">Compact implies finite subcoverings.</span> Suppose \(\Om\) is closed and bounded, and that some open covering \(\{U_\alpha\}\) has no finite subcovering. Enclose \(\Om\) in a closed square \(Q_0\) of side \(L\). Cut \(Q_0\) into four closed squares of side \(L/2\). If each of the four pieces of \(\Om\) could be covered by finitely many \(U_\alpha\), so could \(\Om\). So for at least one of them, call it \(Q_1\), the set \(\Om \cap Q_1\) has no finite subcovering. Repeat: we obtain squares \(Q_0 \supset Q_1 \supset Q_2 \supset \cdots\) of side \(L/2^n\) such that \(\Om \cap Q_n\) has no finite subcovering. In particular \(\Om \cap Q_n\) is non-empty.</p>
<p>The sets \(\Om \cap Q_n\) are non-empty, compact, nested, and \(\operatorname{diam}(\Om \cap Q_n) \le \sqrt2\,L/2^n \to 0\). By Proposition 1.4 below (whose proof uses only completeness) there is a point \(w\) in all of them. Now \(w \in \Om\), so \(w \in U_{\alpha_0}\) for some \(\alpha_0\), and since \(U_{\alpha_0}\) is open, \(D_r(w) \subset U_{\alpha_0}\) for some \(r > 0\). When \(\sqrt2\,L/2^n < r\), the square \(Q_n\) contains \(w\) and has diameter less than \(r\), so \(Q_n \subset D_r(w) \subset U_{\alpha_0}\). Then the single set \(U_{\alpha_0}\) covers \(\Om \cap Q_n\), a contradiction.</p>
<p><span class="step">Finite subcoverings imply bounded.</span> The discs \(D_n(0)\), \(n = 1, 2, \dots\), cover \(\C\), hence \(\Om\). Finitely many suffice, so \(\Om \subset D_N(0)\) for some \(N\).</p>
<p><span class="step">Finite subcoverings imply closed.</span> Let \(w \notin \Om\). The open sets \(U_n = \{z : |z - w| > 1/n\}\) cover \(\C - \{w\}\), hence \(\Om\). They increase with \(n\), so a finite subcovering means \(\Om \subset U_N\) for some \(N\). Then \(D_{1/N}(w) \subset \Om^c\). So \(\Om^c\) is open.</p>` },

    { k: 'prop', n: 'Proposition 1.4', t: 'Nested compact sets shrink to a point', h: String.raw`
<p>If \(\Om_1 \supset \Om_2 \supset \cdots \supset \Om_n \supset \cdots\) is a sequence of non-empty compact sets in \(\C\) with
\[ \operatorname{diam}(\Om_n) \to 0 \quad\text{as } n \to \infty, \]
then there is a unique point \(w \in \C\) such that \(w \in \Om_n\) for all \(n\).</p>`,
      p: String.raw`
<p>Choose a point \(z_n\) in each \(\Om_n\). If \(n, m \ge N\), both \(z_n\) and \(z_m\) lie in \(\Om_N\), so \(|z_n - z_m| \le \operatorname{diam}(\Om_N)\), which tends to \(0\). So \(\{z_n\}\) is a Cauchy sequence, and by Theorem 1.1 it converges to some \(w\).</p>
<p>Fix \(n\). All the points \(z_m\) with \(m \ge n\) lie in \(\Om_n\), and they converge to \(w\). Since \(\Om_n\) is closed, \(w \in \Om_n\) (either \(w\) equals one of the \(z_m\), or it is a limit point of \(\Om_n\)).</p>
<p>If \(w'\) were another point lying in every \(\Om_n\), then \(\operatorname{diam}(\Om_n) \ge |w - w'| > 0\) for all \(n\), contradicting \(\operatorname{diam}(\Om_n) \to 0\).</p>` },

    { k: 'def', t: 'Connected sets and regions', h: String.raw`
<p>An open set \(\Om \subset \C\) is <b>connected</b> if it is not possible to find two disjoint non-empty open sets \(\Om_1\) and \(\Om_2\) with
\[ \Om = \Om_1 \cup \Om_2 . \]
A connected open set is called a <b>region</b>. Similarly, a closed set \(F\) is connected if one cannot write \(F = F_1 \cup F_2\) with \(F_1, F_2\) disjoint non-empty closed sets.</p>` },

    { k: 'fact', t: 'For open sets, connected means: any two points can be joined by a curve', h: String.raw`
<p>An open set \(\Om\) is connected if and only if any two points of \(\Om\) can be joined by a curve \(\gamma\) entirely contained in \(\Om\). The curve can always be taken to be a polygonal line. <span class="src">Exercise 5</span></p>`,
      p: String.raw`
<p><span class="step">Joined by curves implies connected.</span> Suppose \(\Om = \Om_1 \cup \Om_2\) with \(\Om_1, \Om_2\) disjoint, non-empty and open. Pick \(w_1 \in \Om_1\), \(w_2 \in \Om_2\), and a continuous \(z : [0, 1] \to \Om\) with \(z(0) = w_1\), \(z(1) = w_2\). Let
\[ t^* = \sup\{\,t \in [0, 1] : z(s) \in \Om_1 \text{ for all } 0 \le s < t\,\} . \]
Because \(\Om_1\) is open and \(z\) is continuous, \(t^* > 0\). The point \(z(t^*)\) lies in \(\Om_1\) or in \(\Om_2\). If \(z(t^*) \in \Om_1\), then \(t^* < 1\) and, by openness and continuity, \(z(s) \in \Om_1\) for \(s\) slightly larger than \(t^*\), contradicting the definition of the supremum. If \(z(t^*) \in \Om_2\), then \(z(s) \in \Om_2\) for \(s\) slightly smaller than \(t^*\), while by definition \(z(s) \in \Om_1\) for such \(s\). Both cases are impossible.</p>
<p><span class="step">Connected implies joined by curves.</span> Fix \(w \in \Om\). Let \(\Om_1\) be the set of points of \(\Om\) that can be joined to \(w\) by a polygonal line in \(\Om\), and \(\Om_2 = \Om - \Om_1\). If \(z \in \Om_1\) and \(D_r(z) \subset \Om\), every point of the disc is joined to \(z\) by a straight segment inside the disc, hence to \(w\); so \(\Om_1\) is open. If \(z \in \Om_2\) and \(D_r(z) \subset \Om\), no point of the disc can be in \(\Om_1\), since otherwise adding a segment would join \(z\) to \(w\); so \(\Om_2\) is open. The sets are disjoint and \(\Om_1\) contains \(w\). Connectedness forces \(\Om_2 = \emptyset\).</p>` }
  ]);

  /* ------------------------------------------------------------------ 1.3 */
  CA.detail('c1-holomorphic', [
    { k: 'def', t: 'Continuous functions', h: String.raw`
<p>Let \(f\) be a function defined on a set \(\Om \subset \C\). It is <b>continuous at</b> \(z_0 \in \Om\) if for every \(\eps > 0\) there is \(\delta > 0\) such that \(|f(z) - f(z_0)| < \eps\) whenever \(z \in \Om\) and \(|z - z_0| < \delta\). Equivalently: for every sequence \(z_n \in \Om\) with \(z_n \to z_0\), one has \(f(z_n) \to f(z_0)\).</p>
<p>\(f\) is <b>continuous on</b> \(\Om\) if it is continuous at every point of \(\Om\). Sums and products of continuous functions are continuous. Since convergence in \(\C\) is convergence in \(\R^2\), \(f\) is continuous in the complex variable \(z = x + iy\) exactly when it is continuous as a function of the two real variables \(x\) and \(y\).</p>
<p>If \(f\) is continuous, so is the real-valued function \(z \mapsto |f(z)|\), by the reverse triangle inequality \(\big||f(z)| - |f(z_0)|\big| \le |f(z) - f(z_0)|\).</p>` },

    { k: 'def', t: 'Maximum and minimum', h: String.raw`
<p>\(f\) <b>attains a maximum</b> at the point \(z_0 \in \Om\) if \(|f(z)| \le |f(z_0)|\) for all \(z \in \Om\). It <b>attains a minimum</b> at \(z_0\) if the inequality is reversed.</p>` },

    { k: 'thm', n: 'Theorem 2.1', t: 'Continuous functions on compact sets', h: String.raw`
<p>A continuous function on a compact set \(\Om\) is bounded and attains a maximum and a minimum on \(\Om\).</p>`,
      p: String.raw`
<p>Let \(M = \sup_{z \in \Om}|f(z)|\), allowing for the moment \(M = +\infty\). Choose \(z_n \in \Om\) with \(|f(z_n)| \to M\). By Theorem 1.2 a subsequence \(z_{n_k}\) converges to a point \(w \in \Om\). Since \(|f|\) is continuous, \(|f(z_{n_k})| \to |f(w)|\). So \(M = |f(w)|\): the supremum is finite and is attained at \(w\). The same argument with the infimum of \(|f|\) gives the minimum.</p>` },

    { k: 'def', t: 'Holomorphic functions and the complex derivative', h: String.raw`
<p>Let \(\Om\) be an open set in \(\C\) and \(f\) a complex-valued function on \(\Om\). The function \(f\) is <b>holomorphic at the point</b> \(z_0 \in \Om\) if the quotient
\[ \frac{f(z_0 + h) - f(z_0)}{h} \]
converges to a limit as \(h \to 0\). Here \(h \in \C\), \(h \ne 0\) and \(z_0 + h \in \Om\), and the point is that \(h\) may approach \(0\) from every direction. The limit is the <b>derivative</b> of \(f\) at \(z_0\):
\[ f'(z_0) = \lim_{h \to 0}\frac{f(z_0 + h) - f(z_0)}{h} . \]</p>
<p>\(f\) is <b>holomorphic on</b> \(\Om\) if it is holomorphic at every point of \(\Om\). If \(C\) is a closed subset of \(\C\), \(f\) is holomorphic on \(C\) if it is holomorphic in some open set containing \(C\). A function holomorphic in all of \(\C\) is called <b>entire</b>. The words <i>regular</i> and <i>complex differentiable</i> are used with the same meaning.</p>` },

    { k: 'ex', t: 'Three first examples', h: String.raw`
<p><b>1.</b> \(f(z) = z\) is holomorphic on any open set, with \(f'(z) = 1\). By Proposition 2.2 below, every polynomial \(p(z) = a_0 + a_1z + \dots + a_nz^n\) is entire, with \(p'(z) = a_1 + 2a_2z + \dots + na_nz^{n-1}\).</p>
<p><b>2.</b> \(f(z) = 1/z\) is holomorphic on any open set not containing the origin, with \(f'(z) = -1/z^2\).</p>
<p><b>3.</b> \(f(z) = \conj z\) is not holomorphic at any point.</p>`,
      pl: 'Verification',
      p: String.raw`
<p><b>1.</b> The quotient is \(\big((z + h) - z\big)/h = 1\).</p>
<p><b>2.</b> For \(z \ne 0\) and small \(h\),
\[ \frac1h\left(\frac1{z + h} - \frac1z\right) = \frac{-1}{z(z + h)} \longrightarrow -\frac1{z^2} . \]</p>
<p><b>3.</b> Here
\[ \frac{f(z_0 + h) - f(z_0)}{h} = \frac{\conj h}{h}, \]
which equals \(1\) when \(h\) is real and \(-1\) when \(h\) is purely imaginary. So it has no limit as \(h \to 0\). Yet as a map of \(\R^2\), \((x, y) \mapsto (x, -y)\) is linear and as smooth as possible. Complex differentiability is a much stronger demand than real differentiability.</p>` },

    { k: 'fact', t: 'The derivative as the best linear approximation', h: String.raw`
<p>\(f\) is holomorphic at \(z_0 \in \Om\) if and only if there is a complex number \(a\) such that
\[ f(z_0 + h) - f(z_0) - ah = h\,\psi(h), \]
where \(\psi\) is defined for all small \(h\) and \(\lim_{h \to 0}\psi(h) = 0\). In that case \(a = f'(z_0)\). In particular a holomorphic function is continuous.</p>`,
      p: String.raw`
<p>For \(h \ne 0\) the displayed identity says \(\psi(h) = \dfrac{f(z_0 + h) - f(z_0)}{h} - a\), and \(\psi(h) \to 0\) is the statement that the quotient tends to \(a\). For continuity, the identity gives \(|f(z_0 + h) - f(z_0)| \le |h|\,(|a| + |\psi(h)|) \to 0\).</p>` },

    { k: 'prop', n: 'Proposition 2.2', t: 'Rules of differentiation', h: String.raw`
<p>If \(f\) and \(g\) are holomorphic in \(\Om\), then:</p>
<ul><li>(i) \(f + g\) is holomorphic in \(\Om\) and \((f + g)' = f' + g'\);</li>
<li>(ii) \(fg\) is holomorphic in \(\Om\) and \((fg)' = f'g + fg'\);</li>
<li>(iii) if \(g(z_0) \ne 0\), then \(f/g\) is holomorphic at \(z_0\) and \((f/g)' = \dfrac{f'g - fg'}{g^2}\).</li></ul>
<p>Moreover, if \(f : \Om \to U\) and \(g : U \to \C\) are holomorphic, the <b>chain rule</b> holds:
\[ (g \circ f)'(z) = g'(f(z))\,f'(z) \qquad\text{for all } z \in \Om . \]</p>`,
      p: String.raw`
<p><span class="step">(i)</span> The difference quotient of \(f + g\) is the sum of the two difference quotients.</p>
<p><span class="step">(ii)</span> Write
\[ \frac{f(z + h)g(z + h) - f(z)g(z)}{h} = \frac{f(z + h) - f(z)}{h}\,g(z + h) + f(z)\,\frac{g(z + h) - g(z)}{h} . \]
As \(h \to 0\), \(g(z + h) \to g(z)\) because \(g\) is continuous, so the right side tends to \(f'(z)g(z) + f(z)g'(z)\).</p>
<p><span class="step">(iii)</span> Since \(g\) is continuous and \(g(z_0) \ne 0\), \(g(z_0 + h) \ne 0\) for small \(h\). Then
\[ \frac1h\left(\frac1{g(z_0 + h)} - \frac1{g(z_0)}\right) = -\frac{g(z_0 + h) - g(z_0)}{h}\cdot\frac1{g(z_0 + h)g(z_0)} \longrightarrow -\frac{g'(z_0)}{g(z_0)^2} . \]
So \(1/g\) is holomorphic at \(z_0\), and (ii) applied to \(f \cdot (1/g)\) gives \(f'/g - fg'/g^2 = (f'g - fg')/g^2\).</p>
<p><span class="step">Chain rule.</span> Fix \(z_0\) and put \(w_0 = f(z_0)\). By the linear approximation form,
\[ \begin{aligned} g(w_0 + k) - g(w_0) &= \big(g'(w_0) + \psi_g(k)\big)k, \\ f(z_0 + h) - f(z_0) &= \big(f'(z_0) + \psi_f(h)\big)h, \end{aligned} \]
with \(\psi_g(k) \to 0\) and \(\psi_f(h) \to 0\). Set \(\psi_g(0) = 0\), so the first identity also holds for \(k = 0\). Taking \(k = f(z_0 + h) - f(z_0)\),
\[ \frac{g(f(z_0 + h)) - g(f(z_0))}{h} = \big(g'(w_0) + \psi_g(k)\big)\big(f'(z_0) + \psi_f(h)\big) . \]
As \(h \to 0\) we have \(k \to 0\) by continuity of \(f\), so \(\psi_g(k) \to 0\), and the right side tends to \(g'(w_0)f'(z_0)\). Defining \(\psi_g(0) = 0\) is what lets the argument work even if \(f(z_0 + h) = f(z_0)\) for some small \(h\).</p>` },

    { k: 'def', t: 'The real mapping attached to f, and real differentiability', h: String.raw`
<p>Writing \(z = x + iy\) and \(f = u + iv\) with \(u, v\) real-valued, the function \(f\) becomes the mapping
\[ F : (x, y) \mapsto \big(u(x, y), v(x, y)\big) \]
of an open subset of \(\R^2\) into \(\R^2\). Such a mapping is <b>differentiable</b> at \(P_0 = (x_0, y_0)\) if there is a linear transformation \(J : \R^2 \to \R^2\) with
\[ \frac{|F(P_0 + H) - F(P_0) - J(H)|}{|H|} \to 0 \quad\text{as } |H| \to 0,\ H \in \R^2 . \]
Then \(J\) is unique. It is the derivative of \(F\) at \(P_0\), and in the standard basis it is the <b>Jacobian matrix</b>
\[ J_F(x, y) = \begin{pmatrix} \partial u/\partial x & \partial u/\partial y \\ \partial v/\partial x & \partial v/\partial y \end{pmatrix} . \]
For a holomorphic function the derivative is a single complex number; for a real-differentiable mapping it is a matrix of four real numbers. The Cauchy–Riemann equations describe exactly how the first sits inside the second.</p>` },

    { k: 'fact', t: 'The Cauchy–Riemann equations', h: String.raw`
<p>If \(f = u + iv\) is holomorphic at \(z_0\), then the partial derivatives of \(u\) and \(v\) exist at \(z_0\) and
\[ \pd{u}{x} = \pd{v}{y} \qquad\text{and}\qquad \pd{u}{y} = -\pd{v}{x} . \]
In complex form: \(\ \pd{f}{x} = \dfrac1i\,\pd{f}{y}\), and both sides equal \(f'(z_0)\).</p>`,
      p: String.raw`
<p>In the definition of \(f'(z_0)\) the increment \(h\) may tend to \(0\) in any way. Take first \(h = h_1\) real. Then, with \(z_0 = x_0 + iy_0\),
\[ f'(z_0) = \lim_{h_1 \to 0}\frac{f(x_0 + h_1, y_0) - f(x_0, y_0)}{h_1} = \pd{f}{x}(z_0) . \]
Take next \(h = ih_2\) purely imaginary:
\[ f'(z_0) = \lim_{h_2 \to 0}\frac{f(x_0, y_0 + h_2) - f(x_0, y_0)}{ih_2} = \frac1i\,\pd{f}{y}(z_0) . \]
The two expressions for the one number \(f'(z_0)\) must agree. Writing \(f = u + iv\) and using \(1/i = -i\),
\[ \pd{u}{x} + i\pd{v}{x} = -i\pd{u}{y} + \pd{v}{y}, \]
and comparing real and imaginary parts gives the two equations.</p>` },

    { k: 'def', t: 'The operators ∂/∂z and ∂/∂z̄', h: String.raw`
<p>Define two differential operators by
\[ \pd{}{z} = \frac12\left(\pd{}{x} + \frac1i\pd{}{y}\right), \qquad \pd{}{\conj z} = \frac12\left(\pd{}{x} - \frac1i\pd{}{y}\right) . \]
With them the Cauchy–Riemann equations become the single equation \(\partial f/\partial\conj z = 0\).</p>` },

    { k: 'prop', n: 'Proposition 2.3', t: 'What holomorphy says about the real mapping', h: String.raw`
<p>If \(f\) is holomorphic at \(z_0\), then
\[ \pd{f}{\conj z}(z_0) = 0 \qquad\text{and}\qquad f'(z_0) = \pd{f}{z}(z_0) = 2\,\pd{u}{z}(z_0) . \]
Also, if we write \(F(x, y) = f(z)\), then \(F\) is differentiable in the sense of real variables, and
\[ \det J_F(x_0, y_0) = |f'(z_0)|^2 . \]</p>`,
      p: String.raw`
<p><span class="step">The two identities.</span> By the previous fact \(\partial f/\partial x = \frac1i\,\partial f/\partial y = f'(z_0)\) at \(z_0\). Hence
\[ \pd{f}{\conj z} = \frac12\left(\pd{f}{x} - \frac1i\pd{f}{y}\right) = 0, \qquad \pd{f}{z} = \frac12\left(\pd{f}{x} + \frac1i\pd{f}{y}\right) = f'(z_0) . \]
Next, using \(1/i = -i\) and then the Cauchy–Riemann equation \(\partial u/\partial y = -\partial v/\partial x\),
\[ 2\,\pd{u}{z} = \pd{u}{x} - i\pd{u}{y} = \pd{u}{x} + i\pd{v}{x} = \pd{f}{x} = f'(z_0) . \]</p>
<p><span class="step">Real differentiability.</span> Let \(H = (h_1, h_2)\) and \(h = h_1 + ih_2\), so \(|H| = |h|\). Holomorphy says \(f(z_0 + h) - f(z_0) = f'(z_0)h + h\psi(h)\) with \(\psi(h) \to 0\). Write \(f'(z_0) = a + ib\). Then
\[ \begin{gathered} f'(z_0)h = (ah_1 - bh_2) + i(bh_1 + ah_2), \\ \text{that is,}\quad J(H) = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}\begin{pmatrix} h_1 \\ h_2 \end{pmatrix}, \end{gathered} \]
and \(|F(P_0 + H) - F(P_0) - J(H)|/|H| = |\psi(h)| \to 0\). So \(F\) is differentiable with derivative \(J\). Since \(a = \partial u/\partial x\) and \(b = -\partial u/\partial y = \partial v/\partial x\), the matrix \(J\) is the Jacobian matrix, as it must be.</p>
<p><span class="step">The determinant.</span> \(\det J = a^2 + b^2 = |f'(z_0)|^2\). A matrix of the form \(\begin{pmatrix} a & -b \\ b & a\end{pmatrix}\) is a rotation followed by a scaling by \(\sqrt{a^2 + b^2}\): this is the "amplitwist" shown in the demo above.</p>` },

    { k: 'thm', n: 'Theorem 2.4', t: 'The Cauchy–Riemann equations are sufficient', h: String.raw`
<p>Suppose \(f = u + iv\) is a complex-valued function defined on an open set \(\Om\). If \(u\) and \(v\) are continuously differentiable and satisfy the Cauchy–Riemann equations on \(\Om\), then \(f\) is holomorphic on \(\Om\) and \(f'(z) = \partial f/\partial z\).</p>`,
      p: String.raw`
<p>Fix \(z = x + iy \in \Om\) and let \(h = h_1 + ih_2\) be small.</p>
<p><span class="step">Step 1: u and v are differentiable.</span> Split the increment of \(u\) into a horizontal and a vertical move and apply the mean value theorem to each:
\[ \begin{gathered} u(x + h_1, y + h_2) - u(x, y) = \pd{u}{x}(x + \theta_1h_1, y + h_2)\,h_1 + \pd{u}{y}(x, y + \theta_2h_2)\,h_2, \\ 0 < \theta_1, \theta_2 < 1 . \end{gathered} \]
Since the partial derivatives are continuous, their values at the intermediate points differ from their values at \((x, y)\) by quantities tending to \(0\) with \(h\). Therefore
\[ u(x + h_1, y + h_2) - u(x, y) = \pd{u}{x}h_1 + \pd{u}{y}h_2 + |h|\,\psi_1(h), \qquad \psi_1(h) \to 0, \]
with the partial derivatives evaluated at \((x, y)\). In the same way \(v(x + h_1, y + h_2) - v(x, y) = \dfrac{\partial v}{\partial x}h_1 + \dfrac{\partial v}{\partial y}h_2 + |h|\,\psi_2(h)\) with \(\psi_2(h) \to 0\).</p>
<p><span class="step">Step 2: combine with Cauchy–Riemann.</span> Replace \(\partial v/\partial x\) by \(-\partial u/\partial y\) and \(\partial v/\partial y\) by \(\partial u/\partial x\):
\[ \begin{aligned} f(z + h) - f(z) &= \pd{u}{x}h_1 + \pd{u}{y}h_2 + i\left(-\pd{u}{y}h_1 + \pd{u}{x}h_2\right) + |h|\psi(h) \\ &= \left(\pd{u}{x} - i\pd{u}{y}\right)(h_1 + ih_2) + |h|\,\psi(h), \end{aligned} \]
where \(\psi = \psi_1 + i\psi_2 \to 0\). Dividing by \(h\) and letting \(h \to 0\), the last term has modulus \(|\psi(h)| \to 0\). So \(f\) is holomorphic at \(z\) and
\[ f'(z) = \pd{u}{x} - i\pd{u}{y} = 2\pd{u}{z} = \pd{f}{z} . \]
The last equality holds because \(\partial f/\partial z = \frac12\big(\partial f/\partial x - i\,\partial f/\partial y\big)\), and the Cauchy–Riemann equations give \(\partial f/\partial x = -i\,\partial f/\partial y = \partial u/\partial x - i\,\partial u/\partial y\).</p>` }
  ]);
})();
