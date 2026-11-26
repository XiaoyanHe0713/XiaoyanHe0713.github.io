/* Chapter 2, full details, part C: Morera, sequences of holomorphic functions, integrals with a
   parameter, the reflection principle, Runge's theorem. */
(function () {
  'use strict';
  const CA = window.CA;

  /* ------------------------------------------------------------------ 2.5 */
  CA.detail('c2-sequences', [
    { k: 'thm', n: 'Theorem 5.1', t: 'Morera’s theorem', h: String.raw`
<p>Suppose \(f\) is a continuous function in the open disc \(D\) such that for any triangle \(T\) contained in \(D\)
\[ \int_T f(z)\dz = 0 . \]
Then \(f\) is holomorphic.</p>
<p>This is a converse of Cauchy's theorem.</p>`,
      p: String.raw`
<p>Look again at the proof of <a href="#c2-primitives/i-theorem-2-1">Theorem 2.1</a>. It used two properties of \(f\) only: continuity, and the vanishing of its integrals over triangles and rectangles in \(D\) (a rectangle is two triangles). Both hold here. So that proof produces a function \(F\), holomorphic in \(D\), with \(F' = f\).</p>
<p>By the regularity theorem (<a href="#c2-cauchy-formula/i-corollary-4-2">Corollary 4.2</a>), \(F\) is indefinitely complex differentiable. Hence \(f = F'\) is itself holomorphic.</p>` },

    { k: 'def', t: 'Uniform convergence on compact subsets', h: String.raw`
<p>A sequence of functions \(\{f_n\}\) on an open set \(\Om\) <b>converges uniformly on every compact subset</b> of \(\Om\) to \(f\) if, for each compact \(K \subset \Om\),
\[ \sup_{z \in K}|f_n(z) - f(z)| \to 0 \quad\text{as } n \to \infty . \]
It is enough to check this for closed discs contained in \(\Om\), since every compact subset of \(\Om\) is covered by finitely many of them.</p>` },

    { k: 'thm', n: 'Theorem 5.2', t: 'A uniform limit of holomorphic functions is holomorphic', h: String.raw`
<p>If \(\{f_n\}_{n=1}^\infty\) is a sequence of holomorphic functions that converges uniformly to a function \(f\) in every compact subset of \(\Om\), then \(f\) is holomorphic in \(\Om\).</p>`,
      p: String.raw`
<p>Let \(D\) be any disc whose closure is contained in \(\Om\), and let \(T\) be any triangle in that disc. Since each \(f_n\) is holomorphic, Goursat's theorem gives
\[ \int_T f_n(z)\dz = 0 \qquad\text{for all } n . \]
By assumption \(f_n \to f\) uniformly on the closure of \(D\). So \(f\) is continuous there (a uniform limit of continuous functions), and
\[ \left|\int_T f_n(z)\dz - \int_T f(z)\dz\right| \le \sup_{z \in T}|f_n(z) - f(z)| \cdot \operatorname{length}(T) \longrightarrow 0 . \]
As a result \(\int_T f(z)\dz = 0\), and by Morera's theorem \(f\) is holomorphic in \(D\). Since this holds for every such disc, \(f\) is holomorphic in all of \(\Om\).</p>` },

    { k: 'rem', t: 'Nothing like this is true for real functions', h: String.raw`
<p>Every continuous function on \([0, 1]\) can be approximated uniformly by polynomials (Weierstrass's theorem), and there are continuous functions that are nowhere differentiable. So a uniform limit of infinitely differentiable real functions need not be differentiable anywhere. In the complex setting, differentiability survives uniform limits because it is equivalent to an integral condition, and integrals pass to uniform limits.</p>` },

    { k: 'thm', n: 'Theorem 5.3', t: 'The derivatives converge too', h: String.raw`
<p>Under the hypotheses of the previous theorem, the sequence of derivatives \(\{f_n'\}_{n=1}^\infty\) converges uniformly to \(f'\) on every compact subset of \(\Om\).</p>`,
      p: String.raw`
<p><span class="step">A general inequality.</span> Let \(F\) be holomorphic in an open set containing a closed disc \(\conj{D}_\delta(z)\). By the Cauchy integral formula for the derivative,
\[ \begin{gathered} F'(z) = \frac1{2\pi i}\int_{C_\delta(z)}\frac{F(\zeta)}{(\zeta - z)^2}\dzeta, \qquad\text{hence} \\ |F'(z)| \le \frac1{2\pi}\cdot\frac{\sup_{C_\delta(z)}|F|}{\delta^2}\cdot 2\pi\delta = \frac1\delta\sup_{\zeta \in C_\delta(z)}|F(\zeta)| . \end{gathered} \]</p>
<p><span class="step">Apply it.</span> Let \(K \subset \Om\) be compact. As in <a href="#c2-primitives/i-corollary-2-3">Corollary 2.3</a>, \(K\) is at a positive distance from \(\Om^c\); choose \(\delta > 0\) smaller than that distance and let
\[ K' = \{z : |z - w| \le \delta \text{ for some } w \in K\} . \]
Then \(K'\) is a compact subset of \(\Om\) and contains the closed disc \(\conj{D}_\delta(z)\) for every \(z \in K\). Applying the inequality to \(F = f_n - f\), which is holomorphic by Theorem 5.2,
\[ \sup_{z \in K}|f_n'(z) - f'(z)| \le \frac1\delta\sup_{\zeta \in K'}|f_n(\zeta) - f(\zeta)| \longrightarrow 0 . \]</p>
<p>Repeating the argument with \(f_n'\) in place of \(f_n\) shows that the derivatives of every order converge uniformly on compact subsets: \(f_n^{(k)} \to f^{(k)}\).</p>` },

    { k: 'rem', t: 'How this is used: functions defined by series', h: String.raw`
<p>In practice Theorem 5.2 is used to construct holomorphic functions as series
\[ F(z) = \sum_{n=1}^\infty f_n(z) . \]
If each \(f_n\) is holomorphic in \(\Om\) and the series converges uniformly on compact subsets of \(\Om\), then \(F\) is holomorphic in \(\Om\), and by Theorem 5.3 it may be differentiated term by term, \(F' = \sum f_n'\). Power series are the special case \(f_n(z) = a_nz^n\). Many special functions, such as the zeta function \(\sum n^{-s}\), are defined this way.</p>` },

    { k: 'thm', n: 'Theorem 5.4', t: 'Holomorphic functions defined by integrals', h: String.raw`
<p>Let \(F(z, s)\) be defined for \((z, s) \in \Om \times [0, 1]\), where \(\Om\) is an open set in \(\C\). Suppose \(F\) satisfies the following properties:</p>
<ul><li>(i) \(F(z, s)\) is holomorphic in \(z\) for each \(s\);</li>
<li>(ii) \(F\) is continuous on \(\Om \times [0, 1]\).</li></ul>
<p>Then the function \(f\) defined on \(\Om\) by
\[ f(z) = \int_0^1 F(z, s)\,ds \]
is holomorphic.</p>
<p>Condition (ii) says \(F\) is jointly continuous in both arguments. The interval \([0, 1]\) may be replaced by any bounded interval \([a, b]\) by a change of variables.</p>`,
      p: String.raw`
<p>It suffices to prove that \(f\) is holomorphic in any disc \(D\) whose closure is contained in \(\Om\). By Morera's theorem and Theorem 5.2, it is enough to exhibit \(f\) as a uniform limit on \(\conj D\) of holomorphic functions. Consider the Riemann sums
\[ f_n(z) = \frac1n\sum_{k=1}^n F(z, k/n) . \]
Each \(f_n\) is holomorphic in \(\Om\) by (i).</p>
<p><span class="step">Uniform convergence on the closed disc.</span> The set \(\conj D \times [0, 1]\) is compact, so the continuous function \(F\) is uniformly continuous on it: given \(\eps > 0\) there is \(\delta > 0\) such that
\[ \sup_{z \in \conj D}|F(z, s_1) - F(z, s_2)| < \eps \qquad\text{whenever } |s_1 - s_2| < \delta . \]
If \(n > 1/\delta\) and \(z \in \conj D\), then
\[ \begin{aligned} |f_n(z) - f(z)| &= \left|\sum_{k=1}^n \int_{(k-1)/n}^{k/n}\big(F(z, k/n) - F(z, s)\big)\,ds\right| \\ &\le \sum_{k=1}^n \int_{(k-1)/n}^{k/n}\big|F(z, k/n) - F(z, s)\big|\,ds < \sum_{k=1}^n \frac{\eps}{n} = \eps . \end{aligned} \]
So \(f_n \to f\) uniformly on \(\conj D\), and by Theorem 5.2 \(f\) is holomorphic in \(D\).</p>` },

    { k: 'rem', t: 'A second proof, by Morera and Fubini', h: String.raw`
<p>One can also argue directly: \(f\) is continuous, and for a triangle \(T\) in a disc inside \(\Om\),
\[ \int_T f(z)\dz = \int_T\int_0^1 F(z, s)\,ds\dz = \int_0^1\left(\int_T F(z, s)\dz\right)ds = \int_0^1 0\,ds = 0, \]
where the interchange of the integrals is justified because \(F\) is continuous on the compact set \(T \times [0, 1]\), and the inner integral vanishes by Goursat's theorem. Morera's theorem then gives the result. Differentiation under the integral sign also holds: \(f'(z) = \int_0^1 \frac{\partial F}{\partial z}(z, s)\,ds\), by Theorem 5.3 applied to the Riemann sums.</p>` }
  ]);

  /* ------------------------------------------------------------------ 2.6 */
  CA.detail('c2-reflection', [
    { k: 'def', t: 'Sets symmetric with respect to the real line', h: String.raw`
<p>Let \(\Om\) be an open subset of \(\C\) that is <b>symmetric with respect to the real line</b>, that is,
\[ z \in \Om \quad\text{if and only if}\quad \conj z \in \Om . \]
Let \(\Om^+\) denote the part of \(\Om\) that lies in the upper half-plane and \(\Om^-\) the part that lies in the lower half-plane. Let \(I = \Om \cap \R\), so that \(I\) is the interior of the part of the boundaries of \(\Om^+\) and \(\Om^-\) that lies on the real axis. Thus
\[ \Om^+ \cup I \cup \Om^- = \Om . \]
The only interesting case is when \(I\) is non-empty.</p>` },

    { k: 'thm', n: 'Theorem 5.5', t: 'Symmetry principle', h: String.raw`
<p>If \(f^+\) and \(f^-\) are holomorphic functions in \(\Om^+\) and \(\Om^-\) respectively, that extend continuously to \(I\) and
\[ f^+(x) = f^-(x) \qquad\text{for all } x \in I, \]
then the function \(f\) defined on \(\Om\) by
\[ f(z) = \begin{cases} f^+(z) & \text{if } z \in \Om^+, \\ f^+(z) = f^-(z) & \text{if } z \in I, \\ f^-(z) & \text{if } z \in \Om^-, \end{cases} \]
is holomorphic on all of \(\Om\).</p>`,
      p: String.raw`
<p>First, \(f\) is continuous throughout \(\Om\), by the hypothesis on the boundary values. The only difficulty is to prove that \(f\) is holomorphic at the points of \(I\). Let \(D\) be a disc centred at a point of \(I\) and entirely contained in \(\Om\). By Morera's theorem it is enough to show that \(\int_T f(z)\dz = 0\) for every triangle \(T\) in \(D\).</p>
<p><span class="step">Case 1: T does not meet I.</span> Then the solid triangle lies in \(\Om^+\) or in \(\Om^-\), where \(f\) is holomorphic, and the integral vanishes by Goursat's theorem.</p>
<p><span class="step">Case 2: one side or one vertex of T lies on I, and the rest of T is in, say, the upper half-disc.</span> Let \(T_\eps\) be the triangle obtained from \(T\) by raising slightly the side or vertex that lies on \(I\) (for instance, translate \(T\) upward by \(\eps\)). Then \(T_\eps\) lies entirely in \(\Om^+\), so \(\int_{T_\eps} f = 0\) by Case 1. Since \(f\) is continuous, hence uniformly continuous on a compact neighbourhood of \(T\), letting \(\eps \to 0\) gives
\[ \int_T f(z)\dz = \lim_{\eps \to 0}\int_{T_\eps} f(z)\dz = 0 . \]</p>
<p><span class="step">Case 3: the interior of T meets I.</span> The line \(\R\) cuts the solid triangle into a triangle and a quadrilateral (or two triangles), one on each side. Cutting the quadrilateral by a diagonal, \(T\) is the union of triangles each of which has a side or a vertex on \(I\) and lies on one side of it. The integral over \(T\) is the sum of the integrals over these pieces (the cuts cancel), and each vanishes by Case 2.</p>
<p>So Morera's theorem applies in \(D\), and \(f\) is holomorphic there.</p>` },

    { k: 'thm', n: 'Theorem 5.6', t: 'Schwarz reflection principle', h: String.raw`
<p>Suppose that \(f\) is a holomorphic function in \(\Om^+\) that extends continuously to \(I\) and such that \(f\) is real-valued on \(I\). Then there exists a function \(F\) holomorphic in all of \(\Om\) such that \(F = f\) on \(\Om^+\).</p>`,
      p: String.raw`
<p>The idea is simply to define \(F(z)\) for \(z \in \Om^-\) by
\[ F(z) = \conj{f(\conj z)} . \]</p>
<p><span class="step">F is holomorphic in the lower part.</span> If \(z, z_0 \in \Om^-\), then \(\conj z, \conj{z_0} \in \Om^+\), and so the power series expansion of \(f\) near \(\conj{z_0}\) gives
\[ f(\conj z) = \sum_{n=0}^\infty a_n(\conj z - \conj{z_0})^n . \]
Taking conjugates of both sides,
\[ F(z) = \sum_{n=0}^\infty \conj{a_n}\,(z - z_0)^n, \]
a convergent power series in \(z - z_0\). So \(F\) is holomorphic in \(\Om^-\). (Equivalently, the difference quotient of \(F\) at \(z\) with increment \(h\) is the conjugate of the difference quotient of \(f\) at \(\conj z\) with increment \(\conj h\), so \(F'(z) = \conj{f'(\conj z)}\).)</p>
<p><span class="step">The boundary values match.</span> If \(z \in \Om^-\) tends to \(x \in I\), then \(\conj z \in \Om^+\) tends to \(x\), so \(F(z) = \conj{f(\conj z)} \to \conj{f(x)} = f(x)\), because \(f\) is real-valued on \(I\). Thus \(F\) extends continuously to \(I\) with the same boundary values as \(f\).</p>
<p>The symmetry principle (Theorem 5.5), applied to \(f^+ = f\) and \(f^- = F\), shows that the combined function is holomorphic in all of \(\Om\).</p>` },

    { k: 'rem', t: 'What the theorem is for', h: String.raw`
<p>The reflection principle is the basic tool for extending a holomorphic function across a piece of the boundary where it is real. Composing with conformal maps replaces the real line by a circular arc on both the domain and the target side: a function that maps an arc of a circle into an arc of a circle extends by "reflection in the circles". It is used in <a href="#c8-polygons">Section 8.5</a> to continue conformal maps onto polygons across the sides, and it is what makes the inverse of an elliptic integral doubly periodic.</p>` }
  ]);

  /* ------------------------------------------------------------------ 2.7 */
  CA.detail('c2-runge', [
    { k: 'rem', t: 'The question', h: String.raw`
<p>By Weierstrass's theorem every continuous function on a compact interval of \(\R\) is a uniform limit of polynomials. Is there an analogue on a compact set \(K \subset \C\)? A uniform limit of polynomials on a set with interior is holomorphic there (Theorem 5.2), so the natural candidates are functions holomorphic near \(K\). But even for those the answer can be no.</p>
<p>Take \(K\) to be the unit circle \(C\) and \(f(z) = 1/z\). If a polynomial \(p\) satisfied \(|p(z) - 1/z| < \eps\) on \(C\), then
\[ \left|\int_C p(z)\dz - \int_C \frac{dz}{z}\right| \le 2\pi\eps . \]
But \(\int_C p = 0\) by Cauchy's theorem and \(\int_C dz/z = 2\pi i\), so \(2\pi \le 2\pi\eps\), which fails for \(\eps < 1\). The obstruction is the hole in \(K\): the complement \(K^c\) is not connected. The restriction that guarantees polynomial approximation is that \(K^c\) be connected, and this condition is also necessary. <span class="src">Problem 4</span></p>` },

    { k: 'thm', n: 'Theorem 5.7', t: 'Runge’s approximation theorem', h: String.raw`
<p>Any function holomorphic in a neighbourhood of a compact set \(K\) can be approximated uniformly on \(K\) by rational functions whose singularities are in \(K^c\).</p>
<p>If \(K^c\) is connected, any function holomorphic in a neighbourhood of \(K\) can be approximated uniformly on \(K\) by polynomials.</p>
<p>(A "singularity" of a rational function is a point where its denominator vanishes; these are poles, defined in the next chapter.) The result is remarkable because rational functions are globally defined, while \(f\) is given only near \(K\), and may even be defined independently on different components of \(K\).</p>`,
      pl: 'Proof, given Lemmas 5.8 to 5.10 below',
      p: String.raw`
<p>Let \(f\) be holomorphic in an open set \(\Om \supset K\).</p>
<p><span class="step">First part.</span> By Lemma 5.8 there are finitely many segments \(\gamma_1, \dots, \gamma_N\) in \(\Om - K\) with
\[ f(z) = \sum_{n=1}^N \frac1{2\pi i}\int_{\gamma_n}\frac{f(\zeta)}{\zeta - z}\dzeta \qquad\text{for all } z \in K . \]
By Lemma 5.9 each of the \(N\) integrals can be approximated uniformly on \(K\), as closely as we wish, by rational functions whose singularities lie on \(\gamma_n \subset K^c\). Adding the \(N\) approximations gives a rational function with singularities in \(K^c\) that approximates \(f\) uniformly on \(K\).</p>
<p><span class="step">Second part.</span> The rational functions produced by Lemma 5.9 are finite sums of terms \(c/(z - z_0)\) with \(z_0 \in K^c\). If \(K^c\) is connected, Lemma 5.10 says that each function \(1/(z - z_0)\) is a uniform limit on \(K\) of polynomials. Replacing every term by a polynomial that is close enough to it gives a polynomial approximating \(f\) uniformly on \(K\). This is the process of "pushing the poles to infinity".</p>` },

    { k: 'lem', n: 'Lemma 5.8', t: 'An integral formula over finitely many segments', h: String.raw`
<p>Suppose \(f\) is holomorphic in an open set \(\Om\), and \(K \subset \Om\) is compact. Then there exist finitely many segments \(\gamma_1, \dots, \gamma_N\) in \(\Om - K\) such that
\[ f(z) = \sum_{n=1}^N \frac1{2\pi i}\int_{\gamma_n}\frac{f(\zeta)}{\zeta - z}\dzeta \qquad\text{for all } z \in K . \]</p>`,
      p: String.raw`
<p><span class="step">A grid.</span> Let \(d = c \cdot d(K, \Om^c)\), where \(c\) is any constant less than \(1/\sqrt2\), and consider a grid formed by solid closed squares with sides parallel to the axes and of length \(d\). (If \(\Om = \C\), take any \(d > 0\).) Let \(\mathcal Q = \{Q_1, \dots, Q_M\}\) be the finite collection of squares of the grid that intersect \(K\), the boundary \(\partial Q_m\) of each being given the positive orientation. A square of side \(d\) has diameter \(\sqrt2\,d < d(K, \Om^c)\), so every \(Q_m\) is contained in \(\Om\).</p>
<p>Let \(\gamma_1, \dots, \gamma_N\) be the sides of squares in \(\mathcal Q\) that do <i>not</i> belong to two adjacent squares in \(\mathcal Q\). Each \(\gamma_n\) lies in \(\Om\). Moreover \(\gamma_n\) does not intersect \(K\): if a point of \(K\) were on a side, both squares of the grid that share that side would intersect \(K\), so the side would belong to two adjacent squares in \(\mathcal Q\).</p>
<p><span class="step">The formula off the grid lines.</span> Let \(z\) be a point of the union of the squares in \(\mathcal Q\) that is not on the boundary of any of them. Then \(z\) is in the interior of exactly one square \(Q_j\), and by the Cauchy integral formula for a square and Cauchy's theorem,
\[ \frac1{2\pi i}\int_{\partial Q_m}\frac{f(\zeta)}{\zeta - z}\dzeta = \begin{cases} f(z) & \text{if } m = j, \\ 0 & \text{if } m \ne j . \end{cases} \]
Summing over \(m\),
\[ f(z) = \sum_{m=1}^M \frac1{2\pi i}\int_{\partial Q_m}\frac{f(\zeta)}{\zeta - z}\dzeta . \]
If \(Q_m\) and \(Q_{m'}\) are adjacent, the integral over their common side is taken once in each direction, and the two cancel. What is left is exactly the sum over the sides \(\gamma_n\). This proves the formula for such \(z\).</p>
<p><span class="step">All of K.</span> A point \(z \in K\) that lies on a grid line lies on a side (or at a corner) shared by squares all of which meet \(K\), hence in the interior of the union of the squares of \(\mathcal Q\); so it is a limit of points for which the formula has been proved. Both sides of the formula are continuous at \(z\): the left side because \(f\) is, the right side because the \(\gamma_n\) stay away from \(z\). So the formula holds for all \(z \in K\).</p>` },

    { k: 'lem', n: 'Lemma 5.9', t: 'Each segment integral is a limit of rational functions', h: String.raw`
<p>For any line segment \(\gamma\) entirely contained in \(\Om - K\), there exists a sequence of rational functions with singularities on \(\gamma\) that approximate the integral \(\displaystyle\int_\gamma \frac{f(\zeta)}{\zeta - z}\dzeta\) uniformly on \(K\).</p>`,
      p: String.raw`
<p>If \(\gamma(t) : [0, 1] \to \C\) is a parametrization of \(\gamma\), then
\[ \int_\gamma \frac{f(\zeta)}{\zeta - z}\dzeta = \int_0^1 \frac{f(\gamma(t))}{\gamma(t) - z}\,\gamma'(t)\,dt = \int_0^1 F(z, t)\,dt . \]
Since \(\gamma\) does not intersect \(K\), the integrand \(F(z, t)\) is jointly continuous on \(K \times [0, 1]\), and since this set is compact, given \(\eps > 0\) there is \(\delta > 0\) such that
\[ \sup_{z \in K}|F(z, t_1) - F(z, t_2)| < \eps \qquad\text{whenever } |t_1 - t_2| < \delta . \]
Arguing as in the proof of Theorem 5.4, the Riemann sums
\[ \frac1n\sum_{k=1}^n F(z, k/n) = \frac1n\sum_{k=1}^n \frac{f(\gamma(k/n))\,\gamma'(k/n)}{\gamma(k/n) - z} \]
approximate the integral uniformly on \(K\): the error is less than \(\eps\) as soon as \(n > 1/\delta\). Each Riemann sum is a rational function of \(z\), a sum of constants times \(1/(z - \gamma(k/n))\), with singularities at the points \(\gamma(k/n)\) on \(\gamma\).</p>` },

    { k: 'lem', n: 'Lemma 5.10', t: 'Pushing a pole to infinity', h: String.raw`
<p>If \(K^c\) is connected and \(z_0 \notin K\), then the function \(1/(z - z_0)\) can be approximated uniformly on \(K\) by polynomials.</p>`,
      p: String.raw`
<p><span class="step">Step 1: a pole far away.</span> Choose a point \(z_1\) outside a large open disc \(D_R(0)\) that contains \(K\). Then
\[ \frac1{z - z_1} = -\frac1{z_1}\cdot\frac1{1 - z/z_1} = -\sum_{n=0}^\infty \frac{z^n}{z_1^{n+1}}, \]
where the series converges uniformly for \(z \in K\), because \(|z/z_1| \le R/|z_1| < 1\) there. The partial sums are polynomials that approximate \(1/(z - z_1)\) uniformly on \(K\). Consequently every power \(1/(z - z_1)^k\) can also be approximated uniformly on \(K\) by polynomials (if \(p_j \to g\) uniformly and \(g\) is bounded, then \(p_j^k \to g^k\) uniformly), and so can every polynomial in \(1/(z - z_1)\).</p>
<p><span class="step">Step 2: it suffices to move the pole from one point to a nearby one.</span> It remains to show that \(1/(z - z_0)\) can be approximated uniformly on \(K\) by polynomials in \(1/(z - z_1)\). Since \(K^c\) is open and connected, there is a curve \(\gamma\) in \(K^c\), parametrized by \(\gamma(t)\) on \([0, 1]\), with \(\gamma(0) = z_0\) and \(\gamma(1) = z_1\). Let
\[ \rho = \tfrac12\,d(K, \gamma) > 0, \]
positive because \(\gamma\) and \(K\) are disjoint compact sets. Choose points \(w_0 = z_0, w_1, \dots, w_\ell = z_1\) on \(\gamma\) with \(|w_j - w_{j+1}| < \rho\) for all \(j\); this is possible because \(\gamma(t)\) is uniformly continuous.</p>
<p><span class="step">Step 3: the claim.</span> If \(w\) and \(w'\) are points of \(\gamma\) with \(|w - w'| < \rho\), then \(1/(z - w)\) can be approximated uniformly on \(K\) by polynomials in \(1/(z - w')\). Indeed,
\[ \frac1{z - w} = \frac1{z - w'}\cdot\frac1{1 - \dfrac{w - w'}{z - w'}} = \sum_{n=0}^\infty \frac{(w - w')^n}{(z - w')^{n+1}}, \]
and for \(z \in K\) we have \(|z - w'| \ge 2\rho\), so \(\left|\dfrac{w - w'}{z - w'}\right| < \dfrac12\). The series therefore converges uniformly on \(K\), and its partial sums are polynomials in \(1/(z - w')\).</p>
<p><span class="step">Step 4: travel along the curve.</span> By the claim, \(1/(z - w_0)\) is approximated uniformly on \(K\) by polynomials in \(1/(z - w_1)\). Each power of \(1/(z - w_1)\) is in turn approximated by polynomials in \(1/(z - w_2)\), and so on. After \(\ell\) steps, \(1/(z - z_0)\) is approximated uniformly on \(K\) by polynomials in \(1/(z - z_1)\), and by Step 1 these are approximated by polynomials in \(z\).</p>` }
  ]);
})();
