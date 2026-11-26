/* Chapter 3, full details, part A: zeros and poles, the residue formula and the three examples. */
(function () {
  'use strict';
  const CA = window.CA;

  /* ------------------------------------------------------------------ 3.1 */
  CA.detail('c3-zeros-poles', [
    { k: 'rem', t: 'The guiding principle of the chapter', h: String.raw`
<p>Analytic functions are in an essential way characterised by their singularities. Globally analytic functions are "effectively" determined by their zeros, and meromorphic functions by their zeros and poles. Singularities come, in order of increasing severity, in three kinds: <b>removable singularities</b>, <b>poles</b>, and <b>essential singularities</b>. This section treats zeros and poles; the other two kinds are in <a href="#c3-singularities">Section 3.3</a>.</p>` },

    { k: 'def', t: 'Point singularities and zeros', h: String.raw`
<p>A <b>point singularity</b> (or <b>isolated singularity</b>) of a function \(f\) is a complex number \(z_0\) such that \(f\) is defined in a neighbourhood of \(z_0\) but not at the point \(z_0\) itself.</p>
<p>A complex number \(z_0\) is a <b>zero</b> of the holomorphic function \(f\) if \(f(z_0) = 0\).</p>` },

    { k: 'fact', t: 'Zeros are isolated', h: String.raw`
<p>If \(f\) is holomorphic in a connected open set \(\Om\), \(f(z_0) = 0\) for some \(z_0 \in \Om\), and \(f\) is not identically zero in \(\Om\), then there exists an open neighbourhood \(U \subset \Om\) of \(z_0\) such that \(f(z) \ne 0\) for all \(z \in U - \{z_0\}\).</p>`,
      p: String.raw`
<p>Otherwise there would be zeros \(w_k \ne z_0\) of \(f\) with \(w_k \to z_0\); passing to a subsequence, they are distinct. Then \(f\) vanishes on a sequence of distinct points with a limit point in \(\Om\), and by <a href="#c2-cauchy-formula/i-theorem-4-8">Theorem 4.8 of Chapter 2</a> \(f\) is identically zero, contrary to the hypothesis.</p>` },

    { k: 'thm', n: 'Theorem 1.1', t: 'Local form of a function near a zero', h: String.raw`
<p>Suppose that \(f\) is holomorphic in a connected open set \(\Om\), has a zero at a point \(z_0 \in \Om\), and does not vanish identically in \(\Om\). Then there exists a neighbourhood \(U \subset \Om\) of \(z_0\), a non-vanishing holomorphic function \(g\) on \(U\), and a unique positive integer \(n\) such that
\[ f(z) = (z - z_0)^ng(z) \qquad\text{for all } z \in U . \]</p>`,
      p: String.raw`
<p><span class="step">Existence.</span> Since \(\Om\) is connected and \(f\) is not identically zero, \(f\) is not identically zero in any neighbourhood of \(z_0\) (again by Theorem 4.8 of Chapter 2). In a small disc centred at \(z_0\) the function \(f\) has a power series expansion
\[ f(z) = \sum_{k=0}^\infty a_k(z - z_0)^k . \]
Since \(f\) is not identically zero near \(z_0\), there is a smallest integer \(n\) with \(a_n \ne 0\), and \(n \ge 1\) because \(a_0 = f(z_0) = 0\). Then
\[ f(z) = (z - z_0)^n\big[a_n + a_{n+1}(z - z_0) + \cdots\big] = (z - z_0)^ng(z), \]
where \(g\) is defined by the series in brackets. That series has the same radius of convergence as the original one, so \(g\) is holomorphic, and \(g(z_0) = a_n \ne 0\). By continuity \(g\) is nowhere vanishing in a neighbourhood \(U\) of \(z_0\).</p>
<p><span class="step">Uniqueness of n.</span> Suppose also \(f(z) = (z - z_0)^mh(z)\) with \(h(z_0) \ne 0\). If \(m > n\), divide by \((z - z_0)^n\) to get
\[ g(z) = (z - z_0)^{m-n}h(z), \]
and letting \(z \to z_0\) gives \(g(z_0) = 0\), a contradiction. If \(m < n\) the same argument gives \(h(z_0) = 0\). So \(m = n\), and then \(h = g\).</p>` },

    { k: 'def', t: 'Order of a zero', h: String.raw`
<p>In the situation of Theorem 1.1 we say that \(f\) has a <b>zero of order \(n\)</b> (or <b>multiplicity \(n\)</b>) at \(z_0\). If the zero is of order one, it is <b>simple</b>. Quantitatively, the order describes the rate at which the function vanishes: \(|f(z)|\) is comparable to \(|z - z_0|^n\) near \(z_0\). Equivalently, \(n\) is the first index with \(f^{(n)}(z_0) \ne 0\).</p>` },

    { k: 'def', t: 'Deleted neighbourhoods and poles', h: String.raw`
<p>A <b>deleted neighbourhood</b> of \(z_0\) is an open disc centred at \(z_0\), minus the point \(z_0\), that is, a set \(\{z : 0 < |z - z_0| < r\}\) for some \(r > 0\).</p>
<p>A function \(f\) defined in a deleted neighbourhood of \(z_0\) has a <b>pole</b> at \(z_0\) if the function \(1/f\), defined to be zero at \(z_0\), is holomorphic in a full neighbourhood of \(z_0\).</p>` },

    { k: 'thm', n: 'Theorem 1.2', t: 'Local form of a function near a pole', h: String.raw`
<p>If \(f\) has a pole at \(z_0 \in \Om\), then in a neighbourhood of that point there exist a non-vanishing holomorphic function \(h\) and a unique positive integer \(n\) such that
\[ f(z) = (z - z_0)^{-n}h(z) . \]</p>`,
      p: String.raw`
<p>By definition \(1/f\) is holomorphic near \(z_0\) with a zero at \(z_0\), and it is not identically zero there since \(f\) is defined (so \(1/f \ne 0\)) in a deleted neighbourhood. By Theorem 1.1,
\[ \frac1{f(z)} = (z - z_0)^ng(z), \]
where \(g\) is holomorphic and non-vanishing in a neighbourhood of \(z_0\), and \(n\) is unique. The result follows with \(h(z) = 1/g(z)\).</p>` },

    { k: 'def', t: 'Order of a pole', h: String.raw`
<p>The integer \(n\) of Theorem 1.2 is the <b>order</b> (or <b>multiplicity</b>) of the pole. It describes the rate at which the function grows near \(z_0\). If the pole is of order \(1\), it is <b>simple</b>.</p>` },

    { k: 'thm', n: 'Theorem 1.3', t: 'The expansion at a pole', h: String.raw`
<p>If \(f\) has a pole of order \(n\) at \(z_0\), then
\[ f(z) = \frac{a_{-n}}{(z - z_0)^n} + \frac{a_{-n+1}}{(z - z_0)^{n-1}} + \dots + \frac{a_{-1}}{(z - z_0)} + G(z), \]
where \(G\) is a holomorphic function in a neighbourhood of \(z_0\).</p>`,
      p: String.raw`
<p>By Theorem 1.2, \(f(z) = (z - z_0)^{-n}h(z)\) with \(h\) holomorphic near \(z_0\). Expand \(h\) in its power series
\[ h(z) = A_0 + A_1(z - z_0) + A_2(z - z_0)^2 + \cdots . \]
Dividing by \((z - z_0)^n\),
\[ f(z) = \frac{A_0}{(z - z_0)^n} + \frac{A_1}{(z - z_0)^{n-1}} + \dots + \frac{A_{n-1}}{z - z_0} + \underbrace{\big[A_n + A_{n+1}(z - z_0) + \cdots\big]}_{G(z)} . \]
The bracket is a convergent power series, so \(G\) is holomorphic near \(z_0\). Here \(a_{-n} = A_0 = h(z_0) \ne 0\).</p>` },

    { k: 'def', t: 'Principal part and residue', h: String.raw`
<p>In the expansion of Theorem 1.3, the sum
\[ P(z) = \frac{a_{-n}}{(z - z_0)^n} + \frac{a_{-n+1}}{(z - z_0)^{n-1}} + \dots + \frac{a_{-1}}{(z - z_0)} \]
is called the <b>principal part</b> of \(f\) at the pole \(z_0\), and the coefficient \(a_{-1}\) is the <b>residue</b> of \(f\) at that pole. We write
\[ \res_{z_0}f = a_{-1} . \]</p>
<p>The residue matters because every other term of the principal part, \(a_{-k}/(z - z_0)^k\) with \(k > 1\), has a primitive \(\dfrac{a_{-k}}{(1 - k)(z - z_0)^{k-1}}\) in a deleted neighbourhood of \(z_0\). Hence, if \(C\) is any circle centred at \(z_0\),
\[ \frac1{2\pi i}\int_C P(z)\dz = a_{-1} . \]</p>` },

    { k: 'fact', t: 'Residue at a simple pole', h: String.raw`
<p>If \(f\) has a simple pole at \(z_0\), then
\[ \res_{z_0}f = \lim_{z \to z_0}(z - z_0)f(z) . \]
In particular, if \(f = g/h\) where \(g\) and \(h\) are holomorphic near \(z_0\), \(g(z_0) \ne 0\), and \(h\) has a simple zero at \(z_0\), then
\[ \res_{z_0}\frac{g}{h} = \frac{g(z_0)}{h'(z_0)} . \]</p>`,
      p: String.raw`
<p>For a simple pole, \(f(z) = \dfrac{a_{-1}}{z - z_0} + G(z)\), so \((z - z_0)f(z) = a_{-1} + (z - z_0)G(z) \to a_{-1}\).</p>
<p>For the quotient, since \(h(z_0) = 0\),
\[ (z - z_0)\frac{g(z)}{h(z)} = g(z)\cdot\frac{z - z_0}{h(z) - h(z_0)} \longrightarrow \frac{g(z_0)}{h'(z_0)}, \]
and \(h'(z_0) \ne 0\) because the zero is simple.</p>` },

    { k: 'thm', n: 'Theorem 1.4', t: 'Residue at a pole of order n', h: String.raw`
<p>If \(f\) has a pole of order \(n\) at \(z_0\), then
\[ \res_{z_0}f = \lim_{z \to z_0}\frac1{(n-1)!}\left(\frac{d}{dz}\right)^{n-1}(z - z_0)^nf(z) . \]</p>`,
      p: String.raw`
<p>Multiply the expansion of Theorem 1.3 by \((z - z_0)^n\):
\[ (z - z_0)^nf(z) = a_{-n} + a_{-n+1}(z - z_0) + \dots + a_{-1}(z - z_0)^{n-1} + G(z)(z - z_0)^n . \]
Differentiate \(n - 1\) times. The terms of degree less than \(n - 1\) disappear, the term \(a_{-1}(z - z_0)^{n-1}\) becomes \((n-1)!\,a_{-1}\), and every term coming from \(G(z)(z - z_0)^n\) still contains a factor \((z - z_0)\), by the product rule. Letting \(z \to z_0\) leaves \((n-1)!\,a_{-1}\).</p>` }
  ]);

  /* ------------------------------------------------------------------ 3.2 */
  CA.detail('c3-residues', [
    { k: 'thm', n: 'Theorem 2.1', t: 'One pole inside a circle', h: String.raw`
<p>Suppose that \(f\) is holomorphic in an open set containing a circle \(C\) and its interior, except for a pole at \(z_0\) inside \(C\). Then
\[ \int_C f(z)\dz = 2\pi i\,\res_{z_0}f . \]</p>`,
      p: String.raw`
<p><span class="step">Step 1: shrink to a small circle.</span> Choose a keyhole contour that avoids the pole, with a corridor of width \(\delta\) and a small circle of radius \(\eps\) around \(z_0\). The function \(f\) is holomorphic on and inside the keyhole, so its integral over it is \(0\). Letting the width of the corridor go to \(0\), the two sides cancel in the limit (as in the proof of the Cauchy integral formula), and
\[ \int_C f(z)\dz = \int_{C_\eps} f(z)\dz, \]
where \(C_\eps\) is the small circle centred at \(z_0\) of radius \(\eps\), with the positive orientation.</p>
<p><span class="step">Step 2: the principal part.</span> In a neighbourhood of \(z_0\), by Theorem 1.3,
\[ f(z) = \frac{a_{-n}}{(z - z_0)^n} + \dots + \frac{a_{-1}}{z - z_0} + G(z), \qquad G \text{ holomorphic} . \]
The Cauchy integral formula applied to the constant function \(a_{-1}\) gives
\[ \frac1{2\pi i}\int_{C_\eps}\frac{a_{-1}}{z - z_0}\dz = a_{-1} . \]
The Cauchy integral formulas for derivatives, applied to the constant function \(a_{-k}\), give for \(k > 1\)
\[ \frac1{2\pi i}\int_{C_\eps}\frac{a_{-k}}{(z - z_0)^k}\dz = \frac{1}{(k-1)!}\,\frac{d^{k-1}}{dz^{k-1}}\big(a_{-k}\big) = 0 . \]
Finally \(\int_{C_\eps} G(z)\dz = 0\) by Cauchy's theorem. Adding up, \(\int_{C_\eps} f(z)\dz = 2\pi i\,a_{-1}\).</p>` },

    { k: 'cor', n: 'Corollary 2.2', t: 'Several poles inside a circle', h: String.raw`
<p>Suppose that \(f\) is holomorphic in an open set containing a circle \(C\) and its interior, except for poles at the points \(z_1, \dots, z_N\) inside \(C\). Then
\[ \int_C f(z)\dz = 2\pi i\sum_{k=1}^N \res_{z_k}f . \]</p>`,
      p: String.raw`
<p>Use a <b>multiple keyhole</b>: a contour that follows \(C\) and has one corridor and one small loop avoiding each of the poles. The function is holomorphic on and inside it, so the integral over it is \(0\). Let the widths of the corridors tend to \(0\). In the limit, the integral over the large circle equals the sum of the integrals over the small circles \(C_k\) around the poles, each positively oriented, and Theorem 2.1 (Step 2) applies to each:
\[ \int_C f(z)\dz = \sum_{k=1}^N \int_{C_k} f(z)\dz = 2\pi i\sum_{k=1}^N \res_{z_k}f . \]</p>` },

    { k: 'cor', n: 'Corollary 2.3', t: 'The residue formula', h: String.raw`
<p>Suppose that \(f\) is holomorphic in an open set containing a toy contour \(\gamma\) and its interior, except for poles at the points \(z_1, \dots, z_N\) inside \(\gamma\). Then
\[ \int_\gamma f(z)\dz = 2\pi i\sum_{k=1}^N \res_{z_k}f . \]</p>`,
      p: String.raw`
<p>The proof of Corollary 2.2 used only that the contour with corridors and small loops is again a toy contour, for which Cauchy's theorem holds. The same construction can be made inside any toy contour \(\gamma\) (a rectangle, a semicircle, and so on). The identity above is referred to as the <b>residue formula</b>.</p>` },

    { k: 'rem', t: 'How the formula is used to compute integrals', h: String.raw`
<p>To evaluate \(\int_{-\infty}^\infty f(x)\,dx\): extend \(f\) to the complex plane, choose a family of toy contours \(\gamma_R\) with
\[ \lim_{R \to \infty}\int_{\gamma_R} f(z)\dz = \int_{-\infty}^\infty f(x)\,dx + (\text{pieces that are known or vanish}), \]
and compute the residues at the poles inside. The choice of \(\gamma_R\) is suggested by the decay of \(f\) (a semicircle when \(f\) decays in a half-plane) or by its periodicity (a rectangle whose height is a period, as in Examples 2 and 3).</p>` },

    { k: 'ex', n: 'Example 1', t: 'A rational integrand and a semicircle', h: String.raw`
<p>\[ \int_{-\infty}^\infty \frac{dx}{1 + x^2} = \pi . \]
This is of course \(\arctan x\) evaluated at \(\pm\infty\); the point is the method, which works for integrands with no elementary primitive.</p>`,
      pl: 'Full computation',
      p: String.raw`
<p>Consider
\[ f(z) = \frac1{1 + z^2} = \frac1{(z - i)(z + i)}, \]
holomorphic in the complex plane except for simple poles at \(i\) and \(-i\). Let \(\gamma_R\) be the contour consisting of the segment \([-R, R]\) and the large half circle \(C_R^+\) of radius \(R\) in the upper half-plane, positively oriented, with \(R > 1\). Only the pole \(i\) is inside. Its residue is
\[ \res_if = \lim_{z \to i}(z - i)f(z) = \frac1{2i}, \qquad\text{so}\qquad \int_{\gamma_R} f(z)\dz = \frac{2\pi i}{2i} = \pi . \]
On the half circle, \(|1 + z^2| \ge |z|^2 - 1 \ge \frac12|z|^2\) once \(|z| \ge \sqrt2\), so \(|f(z)| \le 2/|z|^2\) and
\[ \left|\int_{C_R^+} f(z)\dz\right| \le \pi R\cdot\frac2{R^2} = \frac{2\pi}{R} \longrightarrow 0 . \]
Letting \(R \to \infty\) in \(\int_{-R}^R f(x)\,dx + \int_{C_R^+} f(z)\dz = \pi\) gives the result.</p>` },

    { k: 'ex', n: 'Example 2', t: 'A rectangle whose height is a period', h: String.raw`
<p>\[ \int_{-\infty}^\infty \frac{e^{ax}}{1 + e^x}\,dx = \frac{\pi}{\sin\pi a}, \qquad 0 < a < 1 . \]
This integral plays an important role in the book's Chapter 6 (the gamma function).</p>`,
      pl: 'Full computation',
      p: String.raw`
<p><span class="step">Set-up.</span> Let \(f(z) = \dfrac{e^{az}}{1 + e^z}\), and let \(\gamma_R\) be the rectangle with vertices \(-R,\ R,\ R + 2\pi i,\ -R + 2\pi i\), positively oriented. The denominator vanishes when \(e^z = -1\), that is, at \(z = \pi i + 2\pi ik\). The only such point inside the rectangle is \(z = \pi i\).</p>
<p><span class="step">The residue.</span> Since \(e^{\pi i} = -1\),
\[ (z - \pi i)f(z) = e^{az}\,\frac{z - \pi i}{e^z - e^{\pi i}} . \]
The quotient is the inverse of a difference quotient of \(e^z\) at \(\pi i\), so it tends to \(1/e^{\pi i} = -1\). The pole is simple and
\[ \res_{\pi i}f = -e^{a\pi i}, \qquad \int_{\gamma_R} f(z)\dz = -2\pi i\,e^{a\pi i} . \]</p>
<p><span class="step">The four sides.</span> Let \(I_R = \int_{-R}^R f(x)\,dx\) be the integral over the bottom side, and \(I\) the integral we want, so \(I_R \to I\). On the top side \(z = x + 2\pi i\) with \(x\) going from \(R\) to \(-R\), and \(e^{x + 2\pi i} = e^x\):
\[ \int_{\text{top}} f = -\int_{-R}^R \frac{e^{a(x + 2\pi i)}}{1 + e^{x + 2\pi i}}\,dx = -e^{2\pi ia}\,I_R . \]
On the right side \(z = R + it\), \(0 \le t \le 2\pi\). For \(R \ge 1\), \(|1 + e^{R + it}| \ge e^R - 1 \ge \frac12e^R\), hence
\[ \left|\int_{\text{right}} f\right| \le \int_0^{2\pi}\left|\frac{e^{a(R + it)}}{1 + e^{R + it}}\right|dt \le 4\pi\,e^{(a - 1)R} \longrightarrow 0 \quad\text{because } a < 1 . \]
On the left side \(|1 + e^{-R + it}| \ge 1 - e^{-R} \ge \frac12\), hence
\[ \left|\int_{\text{left}} f\right| \le 4\pi\,e^{-aR} \longrightarrow 0 \quad\text{because } a > 0 . \]</p>
<p><span class="step">Conclusion.</span> In the limit \(R \to \infty\),
\[ I - e^{2\pi ia}I = -2\pi i\,e^{a\pi i}, \qquad\text{so}\qquad I = -2\pi i\,\frac{e^{a\pi i}}{1 - e^{2\pi ia}} = \frac{2\pi i}{e^{\pi ia} - e^{-\pi ia}} = \frac{\pi}{\sin\pi a} . \]
The rectangle works because the denominator has period \(2\pi i\): the top side reproduces the integral we want, times a constant different from \(1\).</p>` },

    { k: 'ex', n: 'Example 3', t: 'The function 1/cosh πx is its own Fourier transform', h: String.raw`
<p>\[ \int_{-\infty}^\infty \frac{e^{-2\pi ix\xi}}{\cosh\pi x}\,dx = \frac1{\cosh\pi\xi}, \qquad\text{where}\quad \cosh z = \frac{e^z + e^{-z}}{2} . \]
So, like \(e^{-\pi x^2}\), the function \(1/\cosh\pi x\) is its own Fourier transform.</p>`,
      pl: 'Full computation',
      p: String.raw`
<p><span class="step">Set-up.</span> Let \(f(z) = \dfrac{e^{-2\pi iz\xi}}{\cosh\pi z}\), and let \(\gamma_R\) be the rectangle with vertices \(-R,\ R,\ R + 2i,\ -R + 2i\). The denominator vanishes when \(e^{\pi z} = -e^{-\pi z}\), that is, when \(e^{2\pi z} = -1\). Inside the rectangle this happens exactly at
\[ \alpha = \frac{i}{2} \qquad\text{and}\qquad \beta = \frac{3i}{2} . \]</p>
<p><span class="step">The residues.</span> Write
\[ (z - \alpha)f(z) = e^{-2\pi iz\xi}\,\frac{2(z - \alpha)}{e^{\pi z} + e^{-\pi z}} = 2e^{-2\pi iz\xi}\,e^{\pi z}\,\frac{z - \alpha}{e^{2\pi z} - e^{2\pi\alpha}} . \]
The last quotient is the inverse of a difference quotient of \(e^{2\pi z}\) at \(\alpha\), so it tends to \(1/(2\pi e^{2\pi\alpha}) = -1/(2\pi)\). With \(e^{-2\pi i\alpha\xi} = e^{\pi\xi}\) and \(e^{\pi\alpha} = i\),
\[ \res_\alpha f = 2e^{\pi\xi}\cdot i\cdot\frac{-1}{2\pi} = \frac{e^{\pi\xi}}{\pi i} . \]
The same computation at \(\beta\), where \(e^{-2\pi i\beta\xi} = e^{3\pi\xi}\), \(e^{\pi\beta} = -i\) and \(e^{2\pi\beta} = -1\), gives
\[ \res_\beta f = -\frac{e^{3\pi\xi}}{\pi i} . \]</p>
<p><span class="step">The vertical sides.</span> If \(z = R + iy\) with \(0 \le y \le 2\), then \(|e^{-2\pi iz\xi}| = e^{2\pi y\xi} \le e^{4\pi|\xi|}\), and
\[ |\cosh\pi z| = \frac12\big|e^{\pi z} + e^{-\pi z}\big| \ge \frac12\Big|\,|e^{\pi z}| - |e^{-\pi z}|\,\Big| = \frac12\big(e^{\pi R} - e^{-\pi R}\big) \longrightarrow \infty . \]
So the integral over the right side tends to \(0\) as \(R \to \infty\), and the same estimate holds on the left side.</p>
<p><span class="step">The top side.</span> Here \(z = x + 2i\) with \(x\) from \(R\) to \(-R\). Since \(\cosh\) has period \(2\pi i\), \(\cosh\pi(x + 2i) = \cosh\pi x\), and \(e^{-2\pi i(x + 2i)\xi} = e^{4\pi\xi}e^{-2\pi ix\xi}\). So the top side contributes \(-e^{4\pi\xi}I_R\), where \(I_R\) is the integral over \([-R, R]\).</p>
<p><span class="step">Conclusion.</span> Let \(I\) denote the integral we want. In the limit, the residue formula gives
\[ I - e^{4\pi\xi}I = 2\pi i\left(\frac{e^{\pi\xi}}{\pi i} - \frac{e^{3\pi\xi}}{\pi i}\right) = -2e^{2\pi\xi}\big(e^{\pi\xi} - e^{-\pi\xi}\big) . \]
Since \(1 - e^{4\pi\xi} = -e^{2\pi\xi}\big(e^{2\pi\xi} - e^{-2\pi\xi}\big) = -e^{2\pi\xi}\big(e^{\pi\xi} - e^{-\pi\xi}\big)\big(e^{\pi\xi} + e^{-\pi\xi}\big)\), dividing gives, for \(\xi \ne 0\),
\[ I = \frac2{e^{\pi\xi} + e^{-\pi\xi}} = \frac1{\cosh\pi\xi} . \]
For \(\xi = 0\) both sides of the identity before the division vanish, and the value \(I = 1\) follows by continuity in \(\xi\), or directly: \(\int_{-\infty}^\infty \frac{dx}{\cosh\pi x} = \frac2\pi\arctan(e^{\pi x})\Big|_{-\infty}^{\infty} = 1\).</p>` }
  ]);
})();
