/* Chapter 2, full details, part B: Cauchy's integral formulas and their consequences. */
(function () {
  'use strict';
  const CA = window.CA;

  CA.detail('c2-cauchy-formula', [
    { k: 'thm', n: 'Theorem 4.1', t: 'Cauchy’s integral formula', h: String.raw`
<p>Suppose \(f\) is holomorphic in an open set that contains the closure of a disc \(D\). If \(C\) denotes the boundary circle of this disc with the positive orientation, then
\[ f(z) = \frac1{2\pi i}\int_C \frac{f(\zeta)}{\zeta - z}\dzeta \qquad\text{for any point } z \in D . \]</p>`,
      p: String.raw`
<p><span class="step">Step 1: a keyhole that avoids z.</span> Fix \(z \in D\). Let \(\Gamma_{\delta,\eps}\) be the keyhole contour inside \(D\) that omits the point \(z\): it follows almost all of \(C\), runs in along a corridor of width \(\delta\), goes around a small circle of radius \(\eps\) centred at \(z\) in the clockwise direction, and returns along the other side of the corridor. The function
\[ F(\zeta) = \frac{f(\zeta)}{\zeta - z} \]
is holomorphic away from the point \(\zeta = z\), which lies outside the keyhole. By Cauchy's theorem for toy contours,
\[ \int_{\Gamma_{\delta,\eps}} F(\zeta)\dzeta = 0 . \]</p>
<p><span class="step">Step 2: close the corridor.</span> Let \(\delta \to 0\). The two sides of the corridor are traversed in opposite directions, and \(F\) is continuous (uniformly so on the compact region between the circles), so the integrals over the two sides cancel in the limit. What remains is the full large circle \(C\) with the positive orientation and the full small circle \(C_\eps\) with the negative orientation. Writing \(C_\eps\) for the small circle positively oriented,
\[ \int_C F(\zeta)\dzeta = \int_{C_\eps} F(\zeta)\dzeta \qquad\text{for every small } \eps > 0 . \]</p>
<p><span class="step">Step 3: the small circle.</span> Write
\[ F(\zeta) = \frac{f(\zeta) - f(z)}{\zeta - z} + \frac{f(z)}{\zeta - z} . \]
Since \(f\) is holomorphic at \(z\), the first quotient tends to \(f'(z)\) as \(\zeta \to z\); in particular it is bounded, say by \(M\), near \(z\). Hence its integral over \(C_\eps\) is at most \(M \cdot 2\pi\eps\), which tends to \(0\). For the second term, parametrize \(C_\eps\) by \(\zeta = z + \eps e^{it}\), \(0 \le t \le 2\pi\):
\[ \int_{C_\eps}\frac{f(z)}{\zeta - z}\dzeta = f(z)\int_0^{2\pi}\frac{\eps ie^{it}}{\eps e^{it}}\,dt = 2\pi i\,f(z) . \]</p>
<p><span class="step">Conclusion.</span> The left side of Step 2 does not depend on \(\eps\). Letting \(\eps \to 0\) gives \(\int_C F(\zeta)\dzeta = 2\pi i\,f(z)\).</p>` },

    { k: 'rem', t: 'The same formula for other contours, and for points outside', h: String.raw`
<p>The argument used only Cauchy's theorem for a keyhole, so the formula holds for every toy contour \(\gamma\): if \(f\) is holomorphic in an open set containing \(\gamma\) and its interior, then
\[ \frac1{2\pi i}\int_\gamma \frac{f(\zeta)}{\zeta - z}\dzeta = \begin{cases} f(z) & \text{if } z \text{ is in the interior of } \gamma, \\ 0 & \text{if } z \text{ is outside } \gamma . \end{cases} \]
For \(z\) outside, \(\zeta \mapsto f(\zeta)/(\zeta - z)\) is holomorphic on and inside \(\gamma\), so the integral vanishes by Cauchy's theorem. For example, the formula holds for a rectangle \(R\) and any \(z\) in its interior.</p>
<p>The formula says that the values of a holomorphic function inside a disc are completely determined by its values on the boundary circle: a rigidity that has no counterpart for real-differentiable functions.</p>` },

    { k: 'cor', n: 'Corollary 4.2', t: 'Cauchy integral formulas for the derivatives', h: String.raw`
<p>If \(f\) is holomorphic in an open set \(\Om\), then \(f\) has infinitely many complex derivatives in \(\Om\). Moreover, if \(C \subset \Om\) is a circle whose interior is also contained in \(\Om\), then
\[ f^{(n)}(z) = \frac{n!}{2\pi i}\int_C \frac{f(\zeta)}{(\zeta - z)^{n+1}}\dzeta \qquad\text{for all } z \text{ in the interior of } C . \]</p>
<p>This is the <b>regularity theorem</b>: one complex derivative on an open set gives all of them.</p>`,
      p: String.raw`
<p>By induction on \(n\). The case \(n = 0\) is Theorem 4.1. Suppose \(f\) has \(n - 1\) complex derivatives and
\[ f^{(n-1)}(z) = \frac{(n-1)!}{2\pi i}\int_C \frac{f(\zeta)}{(\zeta - z)^n}\dzeta . \]
For small \(h\), the difference quotient of \(f^{(n-1)}\) is
\[ \frac{f^{(n-1)}(z + h) - f^{(n-1)}(z)}{h} = \frac{(n-1)!}{2\pi i}\int_C f(\zeta)\,\frac1h\left[\frac1{(\zeta - z - h)^n} - \frac1{(\zeta - z)^n}\right]\dzeta . \]
Put \(A = \dfrac1{\zeta - z - h}\) and \(B = \dfrac1{\zeta - z}\). Then
\[ \begin{gathered} A^n - B^n = (A - B)\big(A^{n-1} + A^{n-2}B + \dots + AB^{n-2} + B^{n-1}\big), \\ A - B = \frac{h}{(\zeta - z - h)(\zeta - z)}, \end{gathered} \]
so the bracket divided by \(h\) equals
\[ \frac1{(\zeta - z - h)(\zeta - z)}\big(A^{n-1} + A^{n-2}B + \dots + B^{n-1}\big) . \]
Let \(\rho > 0\) be the distance from \(z\) to \(C\). For \(|h| < \rho/2\) and \(\zeta \in C\) we have \(|\zeta - z| \ge \rho\) and \(|\zeta - z - h| \ge \rho/2\), so \(A \to B\) uniformly in \(\zeta \in C\) as \(h \to 0\). Therefore the expression above converges, uniformly on \(C\), to
\[ \frac1{(\zeta - z)^2}\cdot\frac{n}{(\zeta - z)^{n-1}} = \frac{n}{(\zeta - z)^{n+1}} . \]
Since \(f\) is bounded on \(C\), we may pass to the limit under the integral:
\[ \begin{aligned} \lim_{h \to 0}\frac{f^{(n-1)}(z + h) - f^{(n-1)}(z)}{h} &= \frac{(n-1)!}{2\pi i}\int_C f(\zeta)\,\frac{n}{(\zeta - z)^{n+1}}\dzeta \\ &= \frac{n!}{2\pi i}\int_C \frac{f(\zeta)}{(\zeta - z)^{n+1}}\dzeta . \end{aligned} \]
So \(f^{(n)}(z)\) exists and has the stated form. Every point of \(\Om\) is inside such a circle, hence \(f\) is infinitely differentiable throughout \(\Om\).</p>` },

    { k: 'cor', n: 'Corollary 4.3', t: 'Cauchy inequalities', h: String.raw`
<p>If \(f\) is holomorphic in an open set that contains the closure of a disc \(D\) centred at \(z_0\) and of radius \(R\), then
\[ |f^{(n)}(z_0)| \le \frac{n!\,\|f\|_C}{R^n}, \]
where \(\|f\|_C = \sup_{z \in C}|f(z)|\) denotes the supremum of \(|f|\) on the boundary circle \(C\).</p>`,
      p: String.raw`
<p>Apply the formula for \(f^{(n)}(z_0)\) and parametrize \(C\) by \(\zeta = z_0 + Re^{i\theta}\), so that \(d\zeta = Rie^{i\theta}d\theta\):
\[ |f^{(n)}(z_0)| = \left|\frac{n!}{2\pi i}\int_0^{2\pi}\frac{f(z_0 + Re^{i\theta})}{(Re^{i\theta})^{n+1}}\,Rie^{i\theta}\,d\theta\right| \le \frac{n!}{2\pi}\cdot\frac{\|f\|_C}{R^n}\cdot 2\pi . \]</p>` },

    { k: 'thm', n: 'Theorem 4.4', t: 'Holomorphic functions are analytic', h: String.raw`
<p>Suppose \(f\) is holomorphic in an open set \(\Om\). If \(D\) is a disc centred at \(z_0\) and whose closure is contained in \(\Om\), then \(f\) has a power series expansion at \(z_0\),
\[ f(z) = \sum_{n=0}^\infty a_n(z - z_0)^n \qquad\text{for all } z \in D, \]
and the coefficients are given by
\[ a_n = \frac{f^{(n)}(z_0)}{n!} \qquad\text{for all } n \ge 0 . \]</p>`,
      p: String.raw`
<p>Fix \(z \in D\) and let \(C\) be the boundary circle of \(D\), of radius \(R\). By the Cauchy integral formula,
\[ f(z) = \frac1{2\pi i}\int_C \frac{f(\zeta)}{\zeta - z}\dzeta . \]
The idea is to expand the kernel \(1/(\zeta - z)\) in powers of \(z - z_0\). Write
\[ \frac1{\zeta - z} = \frac1{\zeta - z_0 - (z - z_0)} = \frac1{\zeta - z_0}\cdot\frac1{1 - \dfrac{z - z_0}{\zeta - z_0}} . \]
For \(\zeta \in C\) and our fixed \(z\),
\[ \left|\frac{z - z_0}{\zeta - z_0}\right| = \frac{|z - z_0|}{R} = r < 1, \]
so the geometric series
\[ \frac1{1 - \dfrac{z - z_0}{\zeta - z_0}} = \sum_{n=0}^\infty \left(\frac{z - z_0}{\zeta - z_0}\right)^n \]
converges uniformly for \(\zeta \in C\) (its tail is bounded by \(\sum_{n > N} r^n\)). Since \(f\) is bounded on \(C\), we may multiply by \(f(\zeta)/(\zeta - z_0)\) and integrate term by term:
\[ f(z) = \sum_{n=0}^\infty \left(\frac1{2\pi i}\int_C \frac{f(\zeta)}{(\zeta - z_0)^{n+1}}\dzeta\right)(z - z_0)^n . \]
This is a power series expansion valid at every \(z \in D\), and by Corollary 4.2 the coefficient in parentheses is \(f^{(n)}(z_0)/n!\).</p>` },

    { k: 'rem', t: 'What the expansion tells us', h: String.raw`
<p><b>Holomorphic and analytic are the same.</b> Together with <a href="#c1-series/i-theorem-2-6">Theorem 2.6 of Chapter 1</a>, a function on an open set is holomorphic if and only if it is analytic.</p>
<p><b>The radius is as large as it can be.</b> The power series of \(f\) centred at \(z_0\) converges in every disc centred at \(z_0\) whose closure lies in \(\Om\), no matter how large. So its radius of convergence is at least the distance from \(z_0\) to the boundary of \(\Om\). In particular, if \(f\) is entire, then \(f(z) = \sum_{n=0}^\infty a_nz^n\) for all \(z \in \C\).</p>
<p><b>A second proof of regularity.</b> A power series is infinitely differentiable, so Theorem 4.4 proves again that a holomorphic function is. (Its proof used Corollary 4.2 only to identify the coefficients.)</p>` },

    { k: 'cor', n: 'Corollary 4.5', t: 'Liouville’s theorem', h: String.raw`
<p>If \(f\) is entire and bounded, then \(f\) is constant.</p>`,
      p: String.raw`
<p>Since \(\C\) is connected, it suffices to prove that \(f' = 0\) (<a href="#c1-integration/i-corollary-3-4">Corollary 3.4 of Chapter 1</a>). Let \(B\) be a bound for \(|f|\). For each \(z_0 \in \C\) and every \(R > 0\), the Cauchy inequality with \(n = 1\) gives
\[ |f'(z_0)| \le \frac{B}{R} . \]
Letting \(R \to \infty\) gives \(f'(z_0) = 0\).</p>` },

    { k: 'cor', n: 'Corollary 4.6', t: 'Every non-constant polynomial has a root', h: String.raw`
<p>Every non-constant polynomial \(P(z) = a_nz^n + \dots + a_0\) with complex coefficients has a root in \(\C\).</p>`,
      p: String.raw`
<p>Suppose \(P\) has no roots. Then \(1/P(z)\) is an entire function. We show it is bounded. We may assume \(a_n \ne 0\) with \(n \ge 1\). For \(z \ne 0\),
\[ \frac{P(z)}{z^n} = a_n + \left(\frac{a_{n-1}}{z} + \dots + \frac{a_0}{z^n}\right) . \]
Each term in the parentheses tends to \(0\) as \(|z| \to \infty\), so there is \(R > 0\) such that, with \(c = |a_n|/2\),
\[ |P(z)| \ge c\,|z|^n \qquad\text{whenever } |z| > R . \]
In particular \(|P|\) is bounded from below by \(cR^n\) when \(|z| > R\). On the compact disc \(|z| \le R\), \(P\) is continuous and has no roots, so \(|P|\) attains a minimum there, which is positive. Hence \(|P|\) is bounded from below on all of \(\C\), that is, \(1/P\) is bounded. By Liouville's theorem \(1/P\) is constant, so \(P\) is constant, contradicting the hypothesis.</p>` },

    { k: 'cor', n: 'Corollary 4.7', t: 'The fundamental theorem of algebra', h: String.raw`
<p>Every polynomial \(P(z) = a_nz^n + \dots + a_0\) of degree \(n \ge 1\) has precisely \(n\) roots in \(\C\). If these roots are denoted by \(w_1, \dots, w_n\) (repeated according to multiplicity), then \(P\) can be factored as
\[ P(z) = a_n(z - w_1)(z - w_2)\cdots(z - w_n) . \]</p>`,
      p: String.raw`
<p>By Corollary 4.6, \(P\) has a root, say \(w_1\). Writing \(z = (z - w_1) + w_1\), inserting this into \(P\) and expanding each power with the binomial formula gives
\[ P(z) = b_n(z - w_1)^n + \dots + b_1(z - w_1) + b_0, \]
with new coefficients \(b_0, \dots, b_n\) and \(b_n = a_n\). Since \(P(w_1) = 0\), we get \(b_0 = 0\). Therefore
\[ P(z) = (z - w_1)\big(b_n(z - w_1)^{n-1} + \dots + b_1\big) = (z - w_1)\,Q(z), \]
where \(Q\) is a polynomial of degree \(n - 1\) with leading coefficient \(a_n\). By induction on the degree, \(Q\) has \(n - 1\) roots and factors accordingly, which gives the factorisation of \(P\). A product vanishes only when a factor does, so \(P\) has no roots other than \(w_1, \dots, w_n\).</p>` },

    { k: 'thm', n: 'Theorem 4.8', t: 'Zeros cannot accumulate', h: String.raw`
<p>Suppose \(f\) is a holomorphic function in a region \(\Om\) that vanishes on a sequence of distinct points with a limit point in \(\Om\). Then \(f\) is identically \(0\).</p>
<p>In other words, if the zeros of a holomorphic function \(f\) in the connected open set \(\Om\) accumulate in \(\Om\), then \(f = 0\).</p>`,
      p: String.raw`
<p>Let \(z_0 \in \Om\) be a limit point of the sequence \(\{w_k\}\), with \(f(w_k) = 0\).</p>
<p><span class="step">Step 1: f vanishes in a small disc around the limit point.</span> Choose a disc \(D\) centred at \(z_0\) and contained in \(\Om\), and expand
\[ f(z) = \sum_{n=0}^\infty a_n(z - z_0)^n \qquad (z \in D) . \]
If \(f\) is not identically zero in \(D\), there is a smallest integer \(m\) with \(a_m \ne 0\). Then
\[ f(z) = a_m(z - z_0)^m\big(1 + g(z - z_0)\big), \qquad g(z - z_0) = \sum_{n > m}\frac{a_n}{a_m}(z - z_0)^{n-m}, \]
where \(g(z - z_0) \to 0\) as \(z \to z_0\), because \(g\) is a convergent power series without constant term. Take \(z = w_k \ne z_0\) with \(w_k \to z_0\). For large \(k\), \(a_m(w_k - z_0)^m \ne 0\) and \(1 + g(w_k - z_0) \ne 0\), yet \(f(w_k) = 0\). Contradiction. So \(f = 0\) on \(D\).</p>
<p><span class="step">Step 2: spread by connectedness.</span> Let \(U\) be the interior of the set \(\{z \in \Om : f(z) = 0\}\). It is open by definition and non-empty by Step 1. It is also closed in \(\Om\): if \(z_n \in U\) and \(z_n \to z \in \Om\), then \(f(z) = 0\) by continuity, and either \(z = z_n\) for some \(n\), or \(z\) is a limit point of zeros of \(f\), in which case Step 1 shows \(f\) vanishes in a neighbourhood of \(z\). Either way \(z \in U\).</p>
<p>Let \(V = \Om - U\). Since \(U\) is closed in \(\Om\), \(V\) is open. Thus \(\Om = U \cup V\) with \(U, V\) disjoint and open. As \(\Om\) is connected and \(U\) is non-empty, \(V\) must be empty. Hence \(U = \Om\) and \(f = 0\) on \(\Om\).</p>` },

    { k: 'cor', n: 'Corollary 4.9', t: 'Uniqueness of holomorphic functions', h: String.raw`
<p>Suppose \(f\) and \(g\) are holomorphic in a region \(\Om\) and \(f(z) = g(z)\) for all \(z\) in some non-empty open subset of \(\Om\) (or more generally for \(z\) in some sequence of distinct points with limit point in \(\Om\)). Then \(f(z) = g(z)\) throughout \(\Om\).</p>`,
      p: String.raw`
<p>Apply Theorem 4.8 to the holomorphic function \(f - g\). A non-empty open set contains a convergent sequence of distinct points together with its limit, so the first hypothesis is a special case of the second.</p>` },

    { k: 'def', t: 'Analytic continuation', h: String.raw`
<p>Suppose \(\Om \subset \Om'\) are regions, \(f\) is holomorphic in \(\Om\), \(F\) is holomorphic in \(\Om'\), and the two functions agree on the smaller set \(\Om\). Then \(F\) is called an <b>analytic continuation</b> of \(f\) into the region \(\Om'\).</p>
<p>By Corollary 4.9 there can be only one such analytic continuation: \(F\) is uniquely determined by \(f\).</p>` }
  ]);
})();
