/* Chapter 8, full details, part B: the Schwarz lemma, automorphisms of the disc and of the upper
   half-plane, Montel's theorem, and the proof of the Riemann mapping theorem. */
(function () {
  'use strict';
  const CA = window.CA;

  /* ------------------------------------------------------------------ 8.3 */
  CA.detail('c8-schwarz', [
    { k: 'lem', n: 'Lemma 2.1', t: 'The Schwarz lemma', h: String.raw`
<p>Let \(f : \D \to \D\) be holomorphic with \(f(0) = 0\). Then</p>
<ul><li>(i) \(|f(z)| \le |z|\) for all \(z \in \D\).</li>
<li>(ii) If for some \(z_0 \ne 0\) we have \(|f(z_0)| = |z_0|\), then \(f\) is a rotation.</li>
<li>(iii) \(|f'(0)| \le 1\), and if equality holds, then \(f\) is a rotation.</li></ul>
<p>Here a <b>rotation</b> is a map \(z \mapsto e^{i\theta}z\) with \(\theta \in \R\).</p>`,
      p: String.raw`
<p>Expand \(f\) in a power series centred at \(0\) and convergent in all of \(\D\):
\[ f(z) = a_0 + a_1z + a_2z^2 + \cdots . \]
Since \(f(0) = 0\) we have \(a_0 = 0\), and therefore \(f(z)/z = a_1 + a_2z + \cdots\) is holomorphic in \(\D\) (it has a removable singularity at \(0\)).</p>
<p><span class="step">(i)</span> If \(|z| = r < 1\), then since \(|f(z)| \le 1\) we have
\[ \left|\frac{f(z)}{z}\right| \le \frac1r, \]
and by the maximum modulus principle this is true whenever \(|z| \le r\). Letting \(r \to 1\) gives \(|f(z)/z| \le 1\) for all \(z \in \D\).</p>
<p><span class="step">(ii)</span> If \(|f(z_0)| = |z_0|\) with \(z_0 \ne 0\), then \(f(z)/z\) attains its maximum in the interior of \(\D\) and must therefore be constant, say \(f(z) = cz\). Evaluating at \(z_0\) and taking absolute values, \(|c| = 1\). So there exists \(\theta \in \R\) such that \(c = e^{i\theta}\), and \(f\) is a rotation.</p>
<p><span class="step">(iii)</span> Let \(g(z) = f(z)/z\). Then \(|g(z)| \le 1\) throughout \(\D\) by (i), and moreover
\[ g(0) = \lim_{z \to 0}\frac{f(z) - f(0)}{z} = f'(0) . \]
Hence \(|f'(0)| \le 1\). If \(|f'(0)| = 1\), then \(|g(0)| = 1\), and by the maximum principle \(g\) is constant, which implies \(f(z) = cz\) with \(|c| = 1\).</p>` },

    { k: 'def', t: 'Automorphisms', h: String.raw`
<p>A conformal map from an open set \(\Om\) to itself is called an <b>automorphism</b> of \(\Om\). The set of all automorphisms of \(\Om\) is denoted by \(\Aut(\Om)\), and carries the structure of a <b>group</b>: the group operation is composition of maps, the identity element is the map \(z \mapsto z\), and the inverses are simply the inverse functions. If \(f\) and \(g\) are automorphisms of \(\Om\), then \(f \circ g\) is also an automorphism, and in fact its inverse is \((f \circ g)^{-1} = g^{-1} \circ f^{-1}\).</p>` },

    { k: 'ex', t: 'Two families of automorphisms of the disc: rotations and Blaschke factors', h: String.raw`
<p><b>Rotations.</b> Any rotation by an angle \(\theta \in \R\), that is, \(r_\theta : z \mapsto e^{i\theta}z\), is an automorphism of the unit disc whose inverse is the rotation by the angle \(-\theta\), \(r_{-\theta} : z \mapsto e^{-i\theta}z\).</p>
<p><b>Blaschke factors.</b> For \(\alpha \in \C\) with \(|\alpha| < 1\), the map
\[ \psi_\alpha(z) = \frac{\alpha - z}{1 - \conj\alpha z} \]
is an automorphism of the unit disc. It interchanges \(0\) and \(\alpha\), namely \(\psi_\alpha(0) = \alpha\) and \(\psi_\alpha(\alpha) = 0\), and it is its own inverse: \(\psi_\alpha \circ \psi_\alpha\) is the identity.</p>`,
      pl: 'Verification',
      p: String.raw`
<p><span class="step">It maps the disc into itself.</span> Since \(|\alpha| < 1\), \(\psi_\alpha\) is holomorphic in a neighbourhood of the closed unit disc (its pole \(1/\conj\alpha\) is outside). If \(|z| = 1\), then \(z = e^{i\theta}\) and
\[ \psi_\alpha(e^{i\theta}) = \frac{\alpha - e^{i\theta}}{e^{i\theta}(e^{-i\theta} - \conj\alpha)} = e^{-i\theta}\,\frac{w}{-\conj w}, \qquad w = \alpha - e^{i\theta}, \]
therefore \(|\psi_\alpha(z)| = 1\). By the maximum modulus principle, \(|\psi_\alpha(z)| < 1\) for all \(z \in \D\).</p>
<p><span class="step">It is its own inverse.</span>
\[ \begin{aligned} (\psi_\alpha \circ \psi_\alpha)(z) = \frac{\alpha - \dfrac{\alpha - z}{1 - \conj\alpha z}}{1 - \conj\alpha\,\dfrac{\alpha - z}{1 - \conj\alpha z}} &= \frac{\alpha - |\alpha|^2z - \alpha + z}{1 - \conj\alpha z - |\alpha|^2 + \conj\alpha z} \\ &= \frac{(1 - |\alpha|^2)z}{1 - |\alpha|^2} = z . \end{aligned} \]
So \(\psi_\alpha\) is a bijection of \(\D\) onto itself with holomorphic inverse \(\psi_\alpha\).</p>` },

    { k: 'thm', n: 'Theorem 2.2', t: 'All automorphisms of the disc', h: String.raw`
<p>If \(f\) is an automorphism of the disc, then there exist \(\theta \in \R\) and \(\alpha \in \D\) such that
\[ f(z) = e^{i\theta}\,\frac{\alpha - z}{1 - \conj\alpha z} . \]</p>`,
      p: String.raw`
<p>Since \(f\) is an automorphism of the disc, there exists a unique complex number \(\alpha \in \D\) such that \(f(\alpha) = 0\). Consider the automorphism \(g\) defined by \(g = f \circ \psi_\alpha\). Then \(g(0) = f(\alpha) = 0\), and the Schwarz lemma gives
\[ |g(z)| \le |z| \qquad\text{for all } z \in \D . \tag{2} \]
Moreover \(g^{-1}(0) = 0\), so applying the Schwarz lemma to \(g^{-1}\),
\[ |g^{-1}(w)| \le |w| \qquad\text{for all } w \in \D . \]
Using this last inequality for \(w = g(z)\), for each \(z \in \D\),
\[ |z| \le |g(z)| \qquad\text{for all } z \in \D . \tag{3} \]
Combining (2) and (3), \(|g(z)| = |z|\) for all \(z \in \D\), and by the Schwarz lemma \(g(z) = e^{i\theta}z\) for some \(\theta \in \R\). Replacing \(z\) by \(\psi_\alpha(z)\) and using \(\psi_\alpha \circ \psi_\alpha = \text{identity}\), we deduce
\[ f(z) = e^{i\theta}\psi_\alpha(z) . \]</p>` },

    { k: 'cor', n: 'Corollary 2.3', t: 'Automorphisms fixing the origin', h: String.raw`
<p>The only automorphisms of the unit disc that fix the origin are the rotations.</p>`,
      p: String.raw`
<p>Set \(\alpha = 0\) in Theorem 2.2: \(f(z) = -e^{i\theta}z = e^{i(\theta + \pi)}z\). (Directly: this is the map \(g\) in the proof above.)</p>` },

    { k: 'fact', t: 'The automorphism group acts transitively on the disc', h: String.raw`
<p>Given any pair of points \(\alpha\) and \(\beta\) in the disc, there is an automorphism \(\psi\) mapping \(\alpha\) to \(\beta\). One such \(\psi\) is given by \(\psi = \psi_\beta \circ \psi_\alpha\). So from the point of view of complex analysis, no point of the disc is distinguished: the origin is like any other point.</p>
<p>The explicit formulas for the automorphisms of \(\D\) also give a description of the group in terms of matrices: each automorphism can be written as \(z \mapsto \dfrac{az + b}{\conj bz + \conj a}\) with \(|a|^2 - |b|^2 = 1\), and the matrices \(\begin{pmatrix} a & b \\ \conj b & \conj a\end{pmatrix}\) form the group \(\mathrm{SU}(1, 1)\). <span class="src">Problem 4</span></p>`,
      p: String.raw`
<p>\(\psi_\alpha(\alpha) = 0\) and \(\psi_\beta(0) = \beta\), so \((\psi_\beta \circ \psi_\alpha)(\alpha) = \beta\), and a composition of automorphisms is an automorphism.</p>` },

    { k: 'fact', t: 'Conjugation by F identifies Aut(D) with Aut(H)', h: String.raw`
<p>Let \(F : \H \to \D\) be the conformal map of <a href="#c8-conformal/i-theorem-1-2">Theorem 1.2</a>. The map
\[ \Gamma : \Aut(\D) \to \Aut(\H), \qquad \Gamma(\varphi) = F^{-1} \circ \varphi \circ F, \]
"conjugation by \(F\)", is an isomorphism of groups. So the two groups \(\Aut(\D)\) and \(\Aut(\H)\) are "the same".</p>`,
      p: String.raw`
<p>\(\Gamma(\varphi)\) is an automorphism of \(\H\) whenever \(\varphi\) is an automorphism of \(\D\), being a composition of conformal maps \(\H \to \D \to \D \to \H\). \(\Gamma\) is a bijection whose inverse is given by \(\Gamma^{-1}(\psi) = F \circ \psi \circ F^{-1}\). Finally \(\Gamma\) preserves the group operations: since \(F \circ F^{-1}\) is the identity on \(\D\),
\[ \Gamma(\varphi_1 \circ \varphi_2) = F^{-1} \circ \varphi_1 \circ \varphi_2 \circ F = F^{-1} \circ \varphi_1 \circ F \circ F^{-1} \circ \varphi_2 \circ F = \Gamma(\varphi_1) \circ \Gamma(\varphi_2) . \]</p>` },

    { k: 'def', t: 'The group SL₂(R) and the maps \(f_M\)', h: String.raw`
<p>Let \(\mathrm{SL}_2(\R)\) denote the group of all \(2 \times 2\) matrices with real entries and determinant \(1\),
\[ \mathrm{SL}_2(\R) = \left\{M = \begin{pmatrix} a & b \\ c & d\end{pmatrix} : a, b, c, d \in \R \text{ and } \det(M) = ad - bc = 1\right\} . \]
This group is called the <b>special linear group</b>. Given a matrix \(M \in \mathrm{SL}_2(\R)\), define the mapping \(f_M\) by
\[ f_M(z) = \frac{az + b}{cz + d} . \]</p>` },

    { k: 'thm', n: 'Theorem 2.4', t: 'All automorphisms of the upper half-plane', h: String.raw`
<p>Every automorphism of \(\H\) takes the form \(f_M\) for some \(M \in \mathrm{SL}_2(\R)\). Conversely, every map of this form is an automorphism of \(\H\).</p>`,
      p: String.raw`
<p>The proof consists of a sequence of steps. For brevity, denote the group \(\mathrm{SL}_2(\R)\) by \(\mathcal G\).</p>
<p><span class="step">Step 1: every map \(f_M\) sends the half-plane to itself.</span> Multiplying numerator and denominator by \(c\conj z + d\),
\[ \im\big(f_M(z)\big) = \frac{\im\big((az + b)(c\conj z + d)\big)}{|cz + d|^2} = \frac{(ad - bc)\,\im(z)}{|cz + d|^2} = \frac{\im(z)}{|cz + d|^2} > 0 \quad (z \in \H), \tag{4} \]
because \(ac|z|^2\) and \(bd\) are real, \(\im(adz) = ad\,\im(z)\) and \(\im(bc\conj z) = -bc\,\im(z)\).</p>
<p><span class="step">Step 2: composition corresponds to matrix multiplication.</span> If \(M\) and \(M'\) are two matrices in \(\mathcal G\), then \(f_M \circ f_{M'} = f_{MM'}\). Indeed,
\[ f_M\big(f_{M'}(z)\big) = \frac{a\,\dfrac{a'z + b'}{c'z + d'} + b}{c\,\dfrac{a'z + b'}{c'z + d'} + d} = \frac{(aa' + bc')z + (ab' + bd')}{(ca' + dc')z + (cb' + dd')}, \]
and the four coefficients are the entries of the product \(MM'\). As a consequence, each \(f_M\) is an automorphism, because it has a holomorphic inverse \((f_M)^{-1}\), which is simply \(f_{M^{-1}}\): if \(I\) is the identity matrix,
\[ (f_M \circ f_{M^{-1}})(z) = f_{MM^{-1}}(z) = f_I(z) = z . \]
This proves the second half of the theorem.</p>
<p><span class="step">Step 3: the group acts transitively.</span> Given any two points \(z\) and \(w\) in \(\H\), there exists \(M \in \mathcal G\) such that \(f_M(z) = w\). It suffices to show that we can map any \(z \in \H\) to \(i\). Setting \(d = 0\) in (4) gives
\[ \im\big(f_M(z)\big) = \frac{\im(z)}{|cz|^2}, \]
and we may choose a real number \(c\) so that \(\im(f_M(z)) = 1\). Take
\[ M_1 = \begin{pmatrix} 0 & -c^{-1} \\ c & 0\end{pmatrix}, \]
so that \(f_{M_1}(z)\) has imaginary part equal to \(1\). Then translate by a matrix of the form
\[ M_2 = \begin{pmatrix} 1 & b \\ 0 & 1\end{pmatrix} \quad\text{with } b \in \R, \]
to bring \(f_{M_1}(z)\) to \(i\). The map \(f_M\) with \(M = M_2M_1\) takes \(z\) to \(i\).</p>
<p><span class="step">Step 4: rotations.</span> If \(\theta\) is real, then the matrix
\[ M_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix} \]
belongs to \(\mathcal G\), and \(F \circ f_{M_\theta} \circ F^{-1}\) is the rotation of angle \(-2\theta\) in the disc. This follows from \(F \circ f_{M_\theta} = e^{-2i\theta}F\), which is verified directly:
\[ \begin{aligned} F\big(f_{M_\theta}(z)\big) &= \frac{i(z\sin\theta + \cos\theta) - (z\cos\theta - \sin\theta)}{i(z\sin\theta + \cos\theta) + (z\cos\theta - \sin\theta)} \\ &= \frac{e^{-i\theta}(i - z)}{e^{i\theta}(i + z)} = e^{-2i\theta}F(z), \end{aligned} \]
using \(i\sin\theta - \cos\theta = -e^{-i\theta}\), \(i\cos\theta + \sin\theta = ie^{-i\theta}\), \(i\sin\theta + \cos\theta = e^{i\theta}\) and \(i\cos\theta - \sin\theta = ie^{i\theta}\).</p>
<p><span class="step">Step 5: conclusion.</span> Suppose \(f\) is an automorphism of \(\H\) with \(f(\beta) = i\), and consider a matrix \(N \in \mathcal G\) such that \(f_N(i) = \beta\) (Step 3). Then \(g = f \circ f_N\) satisfies \(g(i) = i\), and therefore \(F \circ g \circ F^{-1}\) is an automorphism of the disc that fixes the origin, since \(F(i) = 0\). So \(F \circ g \circ F^{-1}\) is a rotation (Corollary 2.3), and by Step 4 there exists \(\theta \in \R\) such that
\[ F \circ g \circ F^{-1} = F \circ f_{M_\theta} \circ F^{-1} . \]
Hence \(g = f_{M_\theta}\), and we conclude that \(f = f_{M_\theta} \circ f_N^{-1} = f_{M_\theta N^{-1}}\), which is of the desired form.</p>` },

    { k: 'rem', t: 'The group is PSL₂(R)', h: String.raw`
<p>The group \(\Aut(\H)\) is not quite isomorphic with \(\mathrm{SL}_2(\R)\), because the two matrices \(M\) and \(-M\) give rise to the same function, \(f_M = f_{-M}\). If we identify the two matrices \(M\) and \(-M\), we obtain a new group \(\mathrm{PSL}_2(\R)\), called the <b>projective special linear group</b>; this group is isomorphic with \(\Aut(\H)\).</p>` }
  ]);

  /* ------------------------------------------------------------------ 8.4 */
  CA.detail('c8-riemann', [
    { k: 'rem', t: 'Necessary conditions', h: String.raw`
<p>We look for conditions on an open set \(\Om\) that guarantee the existence of a conformal map \(F : \Om \to \D\). A series of simple observations gives necessary conditions.</p>
<ul><li>If \(\Om = \C\) there can be no conformal map \(F : \Om \to \D\), since by Liouville's theorem \(F\) would have to be a constant. So \(\Om \ne \C\) is necessary.</li>
<li>Since \(\D\) is connected, \(\Om\) must be connected.</li>
<li>Since \(\D\) is simply connected, the same must be true of \(\Om\): a conformal map carries homotopies of curves in \(\D\) to homotopies of curves in \(\Om\).</li></ul>
<p>It is remarkable that these conditions are also sufficient. For brevity, a subset \(\Om\) of \(\C\) is called <b>proper</b> if it is non-empty and not the whole of \(\C\).</p>` },

    { k: 'thm', n: 'Theorem 3.1', t: 'Riemann mapping theorem', h: String.raw`
<p>Suppose \(\Om\) is proper and simply connected. If \(z_0 \in \Om\), then there exists a unique conformal map \(F : \Om \to \D\) such that
\[ F(z_0) = 0 \qquad\text{and}\qquad F'(z_0) > 0 . \]</p>`,
      pl: 'Proof of uniqueness (existence is the last entry on this page)',
      p: String.raw`
<p>If \(F\) and \(G\) are conformal maps from \(\Om\) to \(\D\) that satisfy these two conditions, then \(H = F \circ G^{-1}\) is an automorphism of the disc that fixes the origin. Therefore \(H(z) = e^{i\theta}z\) (<a href="#c8-schwarz/i-corollary-2-3">Corollary 2.3</a>). By the chain rule and the formula for the derivative of an inverse,
\[ H'(0) = \frac{F'(z_0)}{G'(z_0)} > 0, \]
so \(e^{i\theta} = 1\), from which we conclude that \(F = G\).</p>` },

    { k: 'cor', n: 'Corollary 3.2', t: 'All proper simply connected regions look alike', h: String.raw`
<p>Any two proper simply connected open subsets in \(\C\) are conformally equivalent.</p>`,
      p: String.raw`
<p>If \(\Om_1\) and \(\Om_2\) are two such sets, Theorem 3.1 gives conformal maps \(F_1 : \Om_1 \to \D\) and \(F_2 : \Om_2 \to \D\). Then \(F_2^{-1} \circ F_1 : \Om_1 \to \Om_2\) is a conformal map; we can use the unit disc as an intermediate step.</p>` },

    { k: 'def', t: 'Normal families, uniform boundedness, equicontinuity', h: String.raw`
<p>Let \(\Om\) be an open subset of \(\C\). A family \(\mathcal F\) of holomorphic functions on \(\Om\) is said to be <b>normal</b> if every sequence in \(\mathcal F\) has a subsequence that converges uniformly on every compact subset of \(\Om\) (the limit need not be in \(\mathcal F\)).</p>
<p>The family \(\mathcal F\) is <b>uniformly bounded on compact subsets</b> of \(\Om\) if for each compact set \(K \subset \Om\) there exists \(B > 0\) such that
\[ |f(z)| \le B \qquad\text{for all } z \in K \text{ and } f \in \mathcal F . \]</p>
<p>The family \(\mathcal F\) is <b>equicontinuous</b> on a compact set \(K\) if for every \(\eps > 0\) there exists \(\delta > 0\) such that whenever \(z, w \in K\) and \(|z - w| < \delta\), then
\[ |f(z) - f(w)| < \eps \qquad\text{for all } f \in \mathcal F . \]
Equicontinuity is a strong condition: uniform continuity, uniformly in the family. For instance, any family of differentiable functions on \([0, 1]\) whose derivatives are uniformly bounded is equicontinuous, by the mean value theorem. On the other hand the family \(f_n(x) = x^n\) on \([0, 1]\) is not equicontinuous, since for any fixed \(0 < x_0 < 1\) we have \(|f_n(1) - f_n(x_0)| \to 1\) as \(n\) tends to infinity.</p>` },

    { k: 'thm', n: 'Theorem 3.3', t: 'Montel’s theorem', h: String.raw`
<p>Suppose \(\mathcal F\) is a family of holomorphic functions on \(\Om\) that is uniformly bounded on compact subsets of \(\Om\). Then:</p>
<ul><li>(i) \(\mathcal F\) is equicontinuous on every compact subset of \(\Om\).</li>
<li>(ii) \(\mathcal F\) is a normal family.</li></ul>
<p>The first part uses the Cauchy integral formula, and is false for real functions: the family \(f_n(x) = \sin(nx)\) on \((0, 1)\) is uniformly bounded, yet it is not equicontinuous and has no convergent subsequence on any compact subinterval. The second part is not complex-analytic in nature: it follows from uniform boundedness and equicontinuity alone (the <b>Arzelà–Ascoli theorem</b>), by a diagonalization argument.</p>`,
      p: String.raw`
<p><span class="step">Part (i).</span> Let \(K\) be a compact subset of \(\Om\) and choose \(r > 0\) so small that \(D_{3r}(z)\) is contained in \(\Om\) for all \(z \in K\); it suffices that \(3r\) be less than the distance from \(K\) to the boundary of \(\Om\). Let \(z, w \in K\) with \(|z - w| < r\), and let \(\gamma\) denote the boundary circle of the disc \(D_{2r}(w)\). By Cauchy's integral formula,
\[ f(z) - f(w) = \frac1{2\pi i}\int_\gamma f(\zeta)\left[\frac1{\zeta - z} - \frac1{\zeta - w}\right]\dzeta . \]
Observe that
\[ \left|\frac1{\zeta - z} - \frac1{\zeta - w}\right| = \frac{|z - w|}{|\zeta - z|\,|\zeta - w|} \le \frac{|z - w|}{r^2}, \]
since \(\zeta \in \gamma\) gives \(|\zeta - w| = 2r\), and \(|z - w| < r\) gives \(|\zeta - z| > r\). Therefore
\[ |f(z) - f(w)| \le \frac1{2\pi}\cdot\frac{2\pi\cdot 2r}{r^2}\,B\,|z - w| = \frac{2B}{r}\,|z - w|, \]
where \(B\) denotes the uniform bound for the family \(\mathcal F\) on the compact set of all points of \(\Om\) at distance \(\le 2r\) from \(K\). This estimate holds for all \(z, w \in K\) with \(|z - w| < r\) and all \(f \in \mathcal F\); thus the family is equicontinuous on \(K\).</p>
<p><span class="step">Part (ii), first diagonal argument: convergence on a dense sequence.</span> Let \(\{f_n\}_{n=1}^\infty\) be a sequence in \(\mathcal F\) and \(K\) a compact subset of \(\Om\). Choose a sequence of points \(\{w_j\}_{j=1}^\infty\) that is dense in \(\Om\) (for instance the points of \(\Om\) with rational coordinates). Since \(\{f_n\}\) is uniformly bounded at \(w_1\), there exists a subsequence \(\{f_{n,1}\} = \{f_{1,1}, f_{2,1}, f_{3,1}, \dots\}\) of \(\{f_n\}\) such that \(f_{n,1}(w_1)\) converges. From \(\{f_{n,1}\}\) we can extract a subsequence \(\{f_{n,2}\}\) so that \(f_{n,2}(w_2)\) converges. Continuing, we extract a subsequence \(\{f_{n,j}\}\) of \(\{f_{n,j-1}\}\) such that \(f_{n,j}(w_j)\) converges. Let \(g_n = f_{n,n}\), the diagonal subsequence. By construction \(g_n(w_j)\) converges for each \(j\), since from the \(j\)-th term on \(\{g_n\}\) is a subsequence of \(\{f_{n,j}\}\).</p>
<p><span class="step">Equicontinuity upgrades this to uniform convergence on K.</span> Given \(\eps > 0\), choose \(\delta\) as in the definition of equicontinuity (on a compact set slightly larger than \(K\)), and note that for some \(J\) the set \(K\) is contained in the union of the discs \(D_\delta(w_1), \dots, D_\delta(w_J)\), by density and compactness. Pick \(N\) so large that if \(n, m > N\), then
\[ |g_m(w_j) - g_n(w_j)| < \eps \qquad\text{for all } j = 1, \dots, J . \]
If \(z \in K\), then \(z \in D_\delta(w_j)\) for some \(1 \le j \le J\). Therefore
\[ |g_n(z) - g_m(z)| \le |g_n(z) - g_n(w_j)| + |g_n(w_j) - g_m(w_j)| + |g_m(w_j) - g_m(z)| < 3\eps \]
whenever \(n, m > N\). Hence \(\{g_n\}\) is uniformly Cauchy on \(K\), and converges uniformly on \(K\).</p>
<p><span class="step">Second diagonal argument: all compact sets at once.</span> Let \(K_1 \subset K_2 \subset \cdots \subset K_\ell \subset \cdots\) be an exhaustion of \(\Om\) (Lemma 3.4), and suppose \(\{g_{n,1}\}\) is a subsequence of the original sequence \(\{f_n\}\) that converges uniformly on \(K_1\). Extract from \(\{g_{n,1}\}\) a subsequence \(\{g_{n,2}\}\) that converges uniformly on \(K_2\), and so on. Then \(\{g_{n,n}\}\) is a subsequence of \(\{f_n\}\) that converges uniformly on every \(K_\ell\), and since the \(K_\ell\) exhaust \(\Om\), the sequence \(\{g_{n,n}\}\) converges uniformly on any compact subset of \(\Om\).</p>` },

    { k: 'lem', n: 'Lemma 3.4', t: 'Exhaustions exist', h: String.raw`
<p>A sequence \(\{K_\ell\}_{\ell=1}^\infty\) of compact subsets of \(\Om\) is called an <b>exhaustion</b> if</p>
<ul><li>(a) \(K_\ell\) is contained in the interior of \(K_{\ell+1}\) for all \(\ell = 1, 2, \dots\);</li>
<li>(b) any compact set \(K \subset \Om\) is contained in \(K_\ell\) for some \(\ell\). In particular \(\Om = \bigcup_{\ell=1}^\infty K_\ell\).</li></ul>
<p><b>Lemma.</b> Any open set \(\Om\) in the complex plane has an exhaustion.</p>`,
      p: String.raw`
<p>If \(\Om\) is bounded, let \(K_\ell\) denote the set of all points in \(\Om\) at distance \(\ge 1/\ell\) from the boundary of \(\Om\). If \(\Om\) is not bounded, let \(K_\ell\) denote the same set, except that we also require \(|z| \le \ell\) for all \(z \in K_\ell\). (Finitely many of the first \(K_\ell\) may be empty; discard them.)</p>
<p>Each \(K_\ell\) is closed and bounded, hence compact, and lies in \(\Om\).</p>
<p><span class="step">(a)</span> If \(z \in K_\ell\) and \(|z' - z| < \frac1\ell - \frac1{\ell+1}\), then \(z'\) is at distance at least \(\frac1{\ell+1}\) from the boundary of \(\Om\), and \(|z'| \le \ell + 1\). So a whole disc around \(z\) lies in \(K_{\ell+1}\).</p>
<p><span class="step">(b)</span> A compact set \(K \subset \Om\) is bounded and at a positive distance from the complement of \(\Om\), so it is contained in \(K_\ell\) once \(\ell\) is large.</p>` },

    { k: 'prop', n: 'Proposition 3.5', t: 'A limit of injective holomorphic functions is injective or constant', h: String.raw`
<p>If \(\Om\) is a connected open subset of \(\C\) and \(\{f_n\}\) a sequence of injective holomorphic functions on \(\Om\) that converges uniformly on every compact subset of \(\Om\) to a holomorphic function \(f\), then \(f\) is either injective or constant.</p>`,
      p: String.raw`
<p>We argue by contradiction and suppose that \(f\) is not injective, so there exist distinct complex numbers \(z_1\) and \(z_2\) in \(\Om\) such that \(f(z_1) = f(z_2)\). Define a new sequence by
\[ g_n(z) = f_n(z) - f_n(z_1), \]
so that \(g_n\) has no other zero besides \(z_1\) (because \(f_n\) is injective), and the sequence \(\{g_n\}\) converges uniformly on compact subsets of \(\Om\) to \(g(z) = f(z) - f(z_1)\).</p>
<p>If \(g\) is not identically zero, then \(z_2\) is an isolated zero of \(g\) (because \(\Om\) is connected). Choose a small circle \(\gamma\) centred at \(z_2\), with \(z_1\) outside it, such that \(g\) does not vanish on \(\gamma\) or at any point of its interior besides \(z_2\). By the argument principle,
\[ \frac1{2\pi i}\int_\gamma \frac{g'(\zeta)}{g(\zeta)}\dzeta = \text{the order of the zero of } g \text{ at } z_2 \ \ge 1 . \]
Since \(|g|\) is bounded below by a positive constant on \(\gamma\), \(1/g_n\) converges uniformly to \(1/g\) on \(\gamma\), and since \(g_n' \to g'\) uniformly on \(\gamma\) (<a href="#c2-sequences/i-theorem-5-3">Theorem 5.3 of Chapter 2</a>), we have
\[ \frac1{2\pi i}\int_\gamma \frac{g_n'(\zeta)}{g_n(\zeta)}\dzeta \longrightarrow \frac1{2\pi i}\int_\gamma \frac{g'(\zeta)}{g(\zeta)}\dzeta . \]
But this is a contradiction, since \(g_n\) has no zeros inside \(\gamma\), and hence
\[ \frac1{2\pi i}\int_\gamma \frac{g_n'(\zeta)}{g_n(\zeta)}\dzeta = 0 \qquad\text{for all } n . \]
Therefore \(g\) is identically zero, that is, \(f\) is constant.</p>` },

    { k: 'thm', n: 'Theorem 3.1, existence', t: 'Proof of the Riemann mapping theorem in three steps', h: String.raw`
<p>Let \(\Om\) be a proper simply connected open subset of \(\C\) and \(z_0 \in \Om\). There is a conformal map \(F : \Om \to \D\) with \(F(z_0) = 0\) and \(F'(z_0) > 0\).</p>
<p><b>Plan.</b> Step 1 moves \(\Om\) inside the disc. Step 2 finds, among all injective maps of \(\Om\) into the disc fixing the origin, one whose derivative at the origin is as large as possible; Montel's theorem supplies it. Step 3 shows that this extremal map is onto: if it missed a point, a square root would produce a competitor with a larger derivative.</p>`,
      p: String.raw`
<p><span class="step">Step 1: Ω is conformally equivalent to an open subset of the unit disc that contains the origin.</span> Choose a complex number \(\alpha\) that does not belong to \(\Om\) (recall that \(\Om\) is proper), and observe that \(z - \alpha\) never vanishes on the simply connected set \(\Om\). Therefore we can define a holomorphic function
\[ f(z) = \log(z - \alpha) \]
with the desired properties of the logarithm (<a href="#c3-log/i-theorem-6-2">Theorem 6.2 of Chapter 3</a>). As a consequence \(e^{f(z)} = z - \alpha\), which proves in particular that \(f\) is injective. Pick a point \(w \in \Om\), and observe that
\[ f(z) \ne f(w) + 2\pi i \qquad\text{for all } z \in \Om, \]
for otherwise, exponentiating this relation gives \(z = w\), hence \(f(z) = f(w)\), a contradiction. In fact \(f(z)\) stays strictly away from \(f(w) + 2\pi i\): there exists a disc centred at \(f(w) + 2\pi i\) that contains no points of the image \(f(\Om)\). Otherwise there is a sequence \(\{z_n\}\) in \(\Om\) with \(f(z_n) \to f(w) + 2\pi i\). Exponentiating, since the exponential function is continuous, we must have \(z_n \to w\). But this implies \(f(z_n) \to f(w)\), a contradiction.</p>
<p>Finally consider the map
\[ F(z) = \frac1{f(z) - \big(f(w) + 2\pi i\big)} . \]
Since \(f\) is injective, so is \(F\), hence \(F : \Om \to F(\Om)\) is a conformal map. Moreover, by our analysis, \(F(\Om)\) is bounded. We may therefore translate and rescale \(F\) to obtain a conformal map from \(\Om\) to an open subset of \(\D\) that contains the origin; translating by \(F(z_0)\), we can arrange that \(z_0\) is sent to the origin.</p>
<p><span class="step">Step 2: an extremal problem.</span> By the first step we may assume that \(\Om\) is an open subset of \(\D\) with \(0 \in \Om\), and \(z_0 = 0\). Consider the family \(\mathcal F\) of all injective holomorphic functions on \(\Om\) that map into the unit disc and fix the origin:
\[ \mathcal F = \{f : \Om \to \D \text{ holomorphic, injective and } f(0) = 0\} . \]
\(\mathcal F\) is non-empty since it contains the identity, and it is uniformly bounded by construction. The quantities \(|f'(0)|\) are uniformly bounded as \(f\) ranges in \(\mathcal F\), by the Cauchy inequality for \(f'\) applied to a small disc centred at the origin. Let
\[ s = \sup_{f \in \mathcal F}|f'(0)|, \]
and choose a sequence \(\{f_n\} \subset \mathcal F\) such that \(|f_n'(0)| \to s\). By Montel's theorem this sequence has a subsequence that converges uniformly on compact sets to a holomorphic function \(f\) on \(\Om\), and then \(|f'(0)| = s\), because derivatives converge too. Since \(s \ge 1\) (because \(z \mapsto z\) belongs to \(\mathcal F\)), \(f\) is non-constant, hence injective by Proposition 3.5. Also, by continuity \(|f(z)| \le 1\) for all \(z \in \Om\), and from the maximum modulus principle \(|f(z)| < 1\). Since clearly \(f(0) = 0\), we conclude that \(f \in \mathcal F\) with \(|f'(0)| = s\).</p>
<p><span class="step">Step 3: the extremal function is onto.</span> Since \(f\) is already injective, it suffices to prove that \(f\) is also surjective onto \(\D\). If this were not true, we could construct a function in \(\mathcal F\) with derivative at \(0\) greater than \(s\). Indeed, suppose there exists \(\alpha \in \D\) such that \(f(z) \ne \alpha\) for all \(z\), and consider the automorphism \(\psi_\alpha\) of the disc that interchanges \(0\) and \(\alpha\),
\[ \psi_\alpha(z) = \frac{\alpha - z}{1 - \conj\alpha z} . \]
Since \(\Om\) is simply connected, so is \(U = (\psi_\alpha \circ f)(\Om)\), and moreover \(U\) does not contain the origin. It is therefore possible to define a square root function on \(U\) by
\[ g(w) = e^{\frac12\log w} . \]
Next, consider the function
\[ F = \psi_{g(\alpha)} \circ g \circ \psi_\alpha \circ f . \]
We claim that \(F \in \mathcal F\). Clearly \(F\) is holomorphic, and it maps \(0\) to \(0\): \(\psi_\alpha(f(0)) = \alpha\), and \(\psi_{g(\alpha)}\) sends \(g(\alpha)\) to \(0\). Also \(F\) maps into the unit disc, since this is true of each function in the composition (\(|g(w)|^2 = |w| < 1\)). Finally \(F\) is injective: this is clear for the automorphisms \(\psi_\alpha\) and \(\psi_{g(\alpha)}\); it is true for the square root \(g\) because \(g(w)^2 = w\); and \(f\) is injective by assumption.</p>
<p>If \(h\) denotes the square function \(h(w) = w^2\), then we must have
\[ f = \psi_\alpha^{-1} \circ h \circ \psi_{g(\alpha)}^{-1} \circ F = \Phi \circ F . \]
But \(\Phi\) maps \(\D\) into \(\D\) with \(\Phi(0) = 0\), and is not injective because \(h\) is not and the two automorphisms are bijections of \(\D\). So \(\Phi\) is not a rotation, and by the last part of the Schwarz lemma \(|\Phi'(0)| < 1\). The proof is complete once we observe that
\[ f'(0) = \Phi'(0)\,F'(0), \qquad\text{and thus}\qquad |f'(0)| < |F'(0)|, \]
contradicting the maximality of \(|f'(0)|\) in \(\mathcal F\).</p>
<p><span class="step">Normalisation.</span> Finally, multiply \(f\) by a complex number of absolute value \(1\) so that \(f'(0) > 0\). Composing with the map of Step 1, and adjusting the rotation so that the derivative of the composition at \(z_0\) is positive, gives the conformal map \(\Om \to \D\) of the theorem.</p>` },

    { k: 'rem', t: 'Where simple connectivity was used', h: String.raw`
<p>The only places where the hypothesis of simple connectivity entered the proof were the uses of the logarithm (Step 1) and of the square root (Step 3). Thus it would have sufficed to assume, in addition to \(\Om\) being proper, that \(\Om\) is <b>holomorphically simply connected</b>: for any holomorphic function \(f\) in \(\Om\) and any closed curve \(\gamma\) in \(\Om\), \(\int_\gamma f(z)\dz = 0\). This and various equivalent properties of simple connectivity are discussed in the book's Appendix B. A variant of the proof is in Problem 7.</p>` }
  ]);
})();
