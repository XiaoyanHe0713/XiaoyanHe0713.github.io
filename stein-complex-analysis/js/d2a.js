/* Chapter 2, full details, part A: Goursat's theorem, primitives and Cauchy's theorem in a disc,
   the two integrals evaluated in the text. */
(function () {
  'use strict';
  const CA = window.CA;

  /* ------------------------------------------------------------------ 2.1 */
  CA.detail('c2-goursat', [
    { k: 'note', t: 'Triangles, their boundaries, and the question being asked', h: String.raw`
<p>Corollary 3.3 of Chapter 1 says: if \(f\) has a primitive in an open set \(\Om\), then \(\int_\gamma f(z)\dz = 0\) for every closed curve \(\gamma\) in \(\Om\). Conversely, if these integrals vanish for a suitable family of closed curves, a primitive can be built (next section). Goursat's theorem supplies the first family of curves for which the integrals are known to vanish: triangles.</p>
<p>A <b>triangle</b> \(T \subset \Om\) means the closed curve made of three line segments. Its <b>interior</b> is the open region it bounds, and the hypothesis is always that the interior lies in \(\Om\) too. Write \(d\) for the diameter and \(p\) for the perimeter of \(T\). The orientation is counterclockwise, although for a statement "the integral is zero" this plays no role.</p>` },

    { k: 'thm', n: 'Theorem 1.1', t: 'Goursat’s theorem', h: String.raw`
<p>If \(\Om\) is an open set in \(\C\), and \(T \subset \Om\) a triangle whose interior is also contained in \(\Om\), then
\[ \int_T f(z)\dz = 0 \]
whenever \(f\) is holomorphic in \(\Om\).</p>`,
      p: String.raw`
<p><span class="step">Step 1: subdivide.</span> Call the original triangle \(T^{(0)}\), with diameter \(d^{(0)}\) and perimeter \(p^{(0)}\). Join the midpoints of its three sides. This cuts it into four triangles \(T^{(1)}_1, \dots, T^{(1)}_4\), each similar to \(T^{(0)}\) with ratio \(\frac12\). Orient all of them counterclockwise. Each of the three new segments is a side of two of the small triangles and is traversed in opposite directions by them, so those contributions cancel and
\[ \int_{T^{(0)}} f(z)\dz = \sum_{j=1}^4 \int_{T^{(1)}_j} f(z)\dz . \]
Hence for at least one \(j\),
\[ \left|\int_{T^{(0)}} f(z)\dz\right| \le 4\left|\int_{T^{(1)}_j} f(z)\dz\right| . \]
Choose such a triangle and call it \(T^{(1)}\). Its diameter and perimeter are \(d^{(1)} = \frac12d^{(0)}\) and \(p^{(1)} = \frac12p^{(0)}\).</p>
<p><span class="step">Step 2: repeat.</span> Applying the same process to \(T^{(1)}\), then to the triangle it produces, and so on, we obtain triangles \(T^{(0)}, T^{(1)}, \dots, T^{(n)}, \dots\) with
\[ \left|\int_{T^{(0)}} f(z)\dz\right| \le 4^n\left|\int_{T^{(n)}} f(z)\dz\right|, \qquad d^{(n)} = 2^{-n}d^{(0)}, \qquad p^{(n)} = 2^{-n}p^{(0)} . \]</p>
<p><span class="step">Step 3: a limit point.</span> Let \(\mathcal T^{(n)}\) be the solid closed triangle with boundary \(T^{(n)}\). These are non-empty compact sets, \(\mathcal T^{(0)} \supset \mathcal T^{(1)} \supset \cdots\), and their diameters tend to \(0\). By <a href="#c1-topology/i-proposition-1-4">Proposition 1.4 of Chapter 1</a> there is a unique point \(z_0\) that belongs to all of them. In particular \(z_0 \in \Om\).</p>
<p><span class="step">Step 4: use the derivative at that one point.</span> Since \(f\) is holomorphic at \(z_0\),
\[ f(z) = f(z_0) + f'(z_0)(z - z_0) + \psi(z)(z - z_0), \qquad \psi(z) \to 0 \text{ as } z \to z_0 . \]
The constant \(f(z_0)\) and the linear function \(f'(z_0)(z - z_0)\) have primitives (namely \(f(z_0)z\) and \(\frac12f'(z_0)(z - z_0)^2\)), so their integrals over the closed curve \(T^{(n)}\) vanish. Therefore
\[ \int_{T^{(n)}} f(z)\dz = \int_{T^{(n)}} \psi(z)(z - z_0)\dz . \]</p>
<p><span class="step">Step 5: estimate.</span> Both \(z_0\) and every \(z\) on \(T^{(n)}\) lie in \(\mathcal T^{(n)}\), so \(|z - z_0| \le d^{(n)}\). With \(\eps_n = \sup_{z \in \mathcal T^{(n)}}|\psi(z)|\), which tends to \(0\) because the triangles shrink to \(z_0\), the estimate (iii) of Proposition 3.1 gives
\[ \left|\int_{T^{(n)}} f(z)\dz\right| \le \eps_n\,d^{(n)}\,p^{(n)} = 4^{-n}\,\eps_n\,d^{(0)}\,p^{(0)} . \]
Combining with Step 2,
\[ \left|\int_{T^{(0)}} f(z)\dz\right| \le 4^n \cdot 4^{-n}\,\eps_n\,d^{(0)}p^{(0)} = \eps_n\,d^{(0)}p^{(0)} \longrightarrow 0 . \]
The left side does not depend on \(n\), so it is \(0\). The factor \(4^n\) lost in the subdivision is exactly regained from the product (diameter) × (perimeter), and the little that is left over, \(\eps_n\), comes from differentiability.</p>` },

    { k: 'cor', n: 'Corollary 1.2', t: 'Goursat’s theorem for rectangles', h: String.raw`
<p>If \(f\) is holomorphic in an open set \(\Om\) that contains a rectangle \(R\) and its interior, then
\[ \int_R f(z)\dz = 0 . \]</p>`,
      p: String.raw`
<p>Draw a diagonal of the rectangle. It cuts \(R\) into two triangles \(T_1\) and \(T_2\), which we orient counterclockwise. The diagonal is traversed once in each direction, so
\[ \int_R f(z)\dz = \int_{T_1} f(z)\dz + \int_{T_2} f(z)\dz = 0 + 0 \]
by Theorem 1.1. The same works for any polygon that can be cut into triangles.</p>` },

    { k: 'rem', t: 'Why not use Green’s theorem?', h: String.raw`
<p>If one assumes in addition that \(f'\) is continuous, Goursat's theorem follows in two lines from Green's theorem. The point of Goursat's argument is that it needs only the <i>existence</i> of the complex derivative at each point. This matters for the logic of the subject: the continuity of \(f'\), and indeed the existence of all higher derivatives, will be <i>deduced</i> from Cauchy's theorem (<a href="#c2-cauchy-formula/i-corollary-4-2">Corollary 4.2</a>), so it cannot be assumed here. <span class="src">Exercise 5</span></p>`,
      pl: 'The Green’s theorem argument',
      p: String.raw`
<p>Write \(f = u + iv\) and \(dz = dx + i\,dy\). Then
\[ \int_T f\dz = \int_T (u\,dx - v\,dy) + i\int_T (v\,dx + u\,dy) . \]
If the partial derivatives are continuous, Green's theorem \(\int_T (F\,dx + G\,dy) = \iint_{\text{interior}} \big(\frac{\partial G}{\partial x} - \frac{\partial F}{\partial y}\big)\,dx\,dy\) turns this into
\[ \iint \left(-\pd{v}{x} - \pd{u}{y}\right)dx\,dy + i\iint \left(\pd{u}{x} - \pd{v}{y}\right)dx\,dy, \]
and both integrands vanish by the Cauchy–Riemann equations.</p>` }
  ]);

  /* ------------------------------------------------------------------ 2.2 */
  CA.detail('c2-primitives', [
    { k: 'thm', n: 'Theorem 2.1', t: 'Local existence of primitives', h: String.raw`
<p>A holomorphic function in an open disc has a primitive in that disc.</p>`,
      p: String.raw`
<p>After a translation we may assume the disc \(D\) is centred at the origin.</p>
<p><span class="step">Step 1: define F.</span> For \(z \in D\), let \(\gamma_z\) be the path that goes first horizontally from \(0\) to \(\re(z)\), then vertically from \(\re(z)\) to \(z\). It lies in \(D\), since each of its points \(w\) has \(|w| \le |z|\). Define
\[ F(z) = \int_{\gamma_z} f(w)\,dw . \]
We shall show that \(F\) is holomorphic in \(D\) with \(F' = f\).</p>
<p><span class="step">Step 2: the increment of F is an integral over a segment.</span> Fix \(z = x + iy \in D\) and let \(h = h_1 + ih_2\) be so small that \(|h| < r - |z|\), where \(r\) is the radius of \(D\); then \(z + h\) and \(z + h_1\) are in \(D\). The paths \(\gamma_z\) and \(\gamma_{z+h}\) share the segment from \(0\) to \(x\). Consider the rectangle with vertices \(x,\ x + h_1,\ x + h_1 + iy,\ x + iy\). It lies in \(D\) together with its interior, so by Goursat's theorem for rectangles,
\[ \int_{[x,\,x+h_1]} f + \int_{[x+h_1,\,x+h_1+iy]} f = \int_{[x,\,x+iy]} f + \int_{[x+iy,\,x+h_1+iy]} f . \]
The left side is what \(\gamma_{z+h}\) does before it reaches the height of \(z\); the first term on the right is the vertical part of \(\gamma_z\). Subtracting,
\[ F(z + h) - F(z) = \int_{[z,\,z+h_1]} f(w)\,dw + \int_{[z+h_1,\,z+h]} f(w)\,dw . \]
Finally, Goursat's theorem for the triangle with vertices \(z,\ z + h_1,\ z + h\) (also inside \(D\)) replaces the two legs by the hypotenuse:
\[ F(z + h) - F(z) = \int_\eta f(w)\,dw, \qquad \eta = \text{the straight segment from } z \text{ to } z + h . \]
(If \(h_1 = 0\) or \(h_2 = 0\) some of these figures degenerate to segments and the identities are trivial.)</p>
<p><span class="step">Step 3: differentiate.</span> Since \(f\) is continuous at \(z\), write \(f(w) = f(z) + \psi(w)\) with \(\psi(w) \to 0\) as \(w \to z\). The constant \(f(z)\) has the primitive \(f(z)w\), so \(\int_\eta f(z)\,dw = f(z)h\). Hence
\[ F(z + h) - F(z) = f(z)\,h + \int_\eta \psi(w)\,dw, \qquad \left|\int_\eta \psi(w)\,dw\right| \le \sup_{w \in \eta}|\psi(w)| \cdot |h| . \]
Dividing by \(h\) and letting \(h \to 0\), the supremum tends to \(0\), and
\[ \lim_{h \to 0}\frac{F(z + h) - F(z)}{h} = f(z) . \]</p>
<p>Notice what was used about \(f\): continuity, and the vanishing of its integrals over rectangles and triangles inside \(D\). This observation is the proof of Morera's theorem in <a href="#c2-sequences">Section 2.5</a>.</p>` },

    { k: 'thm', n: 'Theorem 2.2', t: 'Cauchy’s theorem for a disc', h: String.raw`
<p>If \(f\) is holomorphic in a disc, then
\[ \int_\gamma f(z)\dz = 0 \]
for any closed curve \(\gamma\) in that disc.</p>`,
      p: String.raw`
<p>By Theorem 2.1, \(f\) has a primitive in the disc. By <a href="#c1-integration/i-corollary-3-3">Corollary 3.3 of Chapter 1</a>, the integral of a function with a primitive over any closed curve is zero.</p>` },

    { k: 'cor', n: 'Corollary 2.3', t: 'Cauchy’s theorem for a circle', h: String.raw`
<p>Suppose \(f\) is holomorphic in an open set containing the circle \(C\) and its interior. Then
\[ \int_C f(z)\dz = 0 . \]</p>`,
      p: String.raw`
<p>Let \(D\) be the disc with boundary circle \(C\), with centre \(z_0\) and radius \(r\), and let \(\Om\) be the open set in which \(f\) is holomorphic. The closed disc \(\conj D\) is compact and contained in \(\Om\), so it stays a positive distance \(\delta\) away from the closed set \(\Om^c\). (Otherwise there would be \(z_n \in \conj D\) and \(w_n \in \Om^c\) with \(|z_n - w_n| \to 0\); a subsequence of \(z_n\) converges to some \(z \in \conj D\), then \(w_n \to z\) along it, and \(z \in \Om^c\) because \(\Om^c\) is closed, a contradiction.) Hence \(f\) is holomorphic in the slightly larger disc \(D' = D_{r + \delta}(z_0)\). Apply Cauchy's theorem in \(D'\) to the closed curve \(C \subset D'\).</p>` },

    { k: 'def', t: 'Toy contours', h: String.raw`
<p>The following definition is loosely stated on purpose, but in each application it is clear and unambiguous. A <b>toy contour</b> is any closed curve where the notion of interior is obvious, and for which a construction like that of Theorem 2.1 is possible in a neighbourhood of the curve and its interior. Its <b>positive orientation</b> is the one for which the interior is to the left as we travel along the contour, in agreement with the positive orientation of a circle.</p>
<p>Circles, triangles and rectangles are toy contours. So are the <b>keyhole</b> (two almost complete circles, one large and one small, joined by a narrow corridor), semicircles, indented semicircles, sectors, parallelograms, and "multiple keyholes" with several small circles. These are the contours used for every computation in the book.</p>` },

    { k: 'fact', t: 'Cauchy’s theorem for toy contours', h: String.raw`
<p>If \(f\) is holomorphic in an open set that contains a toy contour \(\gamma\) and its interior, then
\[ \int_\gamma f(z)\dz = 0 . \]</p>`,
      pl: 'Proof for the keyhole (the other contours are handled the same way)',
      p: String.raw`
<p>Let \(\Gamma\) be a keyhole with interior \(\Gamma_{\text{int}}\). As in Corollary 2.3, \(f\) is holomorphic inside a slightly larger keyhole \(\Lambda\) whose interior \(\Lambda_{\text{int}}\) contains \(\Gamma \cup \Gamma_{\text{int}}\). Fix a point \(z_0 \in \Lambda_{\text{int}}\).</p>
<p>For \(z \in \Lambda_{\text{int}}\) let \(\gamma_z\) be any curve inside \(\Lambda_{\text{int}}\) that connects \(z_0\) to \(z\) and consists of finitely many horizontal or vertical segments. If \(\mu_z\) is another such curve, then
\[ \int_{\gamma_z} f(w)\,dw = \int_{\mu_z} f(w)\,dw . \]
The reason is that the region between the two staircase paths lies in \(\Lambda_{\text{int}}\) (the keyhole region has no hole, so nothing is enclosed that is not in the region) and can be cut into finitely many rectangles; the rectangle version of Goursat's theorem (Corollary 1.2) applied to each, with the interior sides cancelling, gives the equality. So
\[ F(z) = \int_{\gamma_z} f(w)\,dw \]
is defined unambiguously in \(\Lambda_{\text{int}}\).</p>
<p>Now argue exactly as in Step 2 and Step 3 of Theorem 2.1: for small \(h\), a path to \(z + h\) is obtained from a path to \(z\) by adding one horizontal and one vertical segment near \(z\), a small triangle reduces these to the segment \(\eta\) from \(z\) to \(z + h\), and \(\big(F(z + h) - F(z)\big)/h \to f(z)\). Hence \(F\) is a primitive of \(f\) in \(\Lambda_{\text{int}}\), and \(\int_\Gamma f(z)\dz = 0\) by Corollary 3.3 of Chapter 1.</p>
<p>What makes a contour a "toy" contour is precisely that this staircase construction can be carried out by inspection.</p>` },

    { k: 'rem', t: 'General curves', h: String.raw`
<p>Cauchy's theorem for toy contours is sufficient for most applications. For general curves the book proves, in Appendix B, Jordan's theorem for piecewise-smooth curves: a simple closed piecewise-smooth curve has a well-defined interior, and that interior is "simply connected". As a consequence Cauchy's theorem holds in that generality too. The homotopy form of the theorem, which needs no Jordan curve theorem, is in <a href="#c3-homotopy">Section 3.5</a>.</p>` }
  ]);

  /* ------------------------------------------------------------------ 2.3 */
  CA.detail('c2-integrals', [
    { k: 'rem', t: 'The method', h: String.raw`
<p>To evaluate a real integral with Cauchy's theorem one chooses (1) a holomorphic function \(f\) whose restriction to the real axis is, or contains, the integrand, and (2) a closed toy contour \(\gamma\), one piece of which is a long interval of the real axis. Then \(\int_\gamma f = 0\), and the art is to choose \(f\) and \(\gamma\) so that the other pieces can be computed or shown to tend to \(0\). No general recipe exists; the two examples of the text show the two most common patterns, a rectangle and an indented semicircle. The residue formula of <a href="#c3-residues">Section 3.2</a> will add a third ingredient: singularities inside the contour.</p>` },

    { k: 'ex', n: 'Example 1', t: 'The Gaussian is its own Fourier transform', h: String.raw`
<p>If \(\xi \in \R\), then
\[ e^{-\pi\xi^2} = \int_{-\infty}^\infty e^{-\pi x^2}e^{-2\pi ix\xi}\,dx . \]
This gives a new proof of the fact that \(e^{-\pi x^2}\) is its own Fourier transform (Theorem 1.4 in Chapter 5 of Book I).</p>`,
      pl: 'Full computation',
      p: String.raw`
<p><span class="step">The case ξ = 0.</span> This is the known integral \(\int_{-\infty}^\infty e^{-\pi x^2}dx = 1\). To see it, square the integral and use polar coordinates:
\[ \left(\int_{-\infty}^\infty e^{-\pi x^2}dx\right)^2 = \iint_{\R^2} e^{-\pi(x^2 + y^2)}\,dx\,dy = \int_0^{2\pi}\!\!\int_0^\infty e^{-\pi r^2}\,r\,dr\,d\theta = 2\pi\cdot\frac1{2\pi} = 1 . \]</p>
<p><span class="step">Set-up for ξ > 0.</span> Take \(f(z) = e^{-\pi z^2}\), which is entire, and let \(\gamma_R\) be the rectangle with vertices \(R,\ R + i\xi,\ -R + i\xi,\ -R\), with the positive orientation. By Cauchy's theorem
\[ \int_{\gamma_R} f(z)\dz = 0 . \]</p>
<p><span class="step">The bottom side.</span> This is \(\int_{-R}^R e^{-\pi x^2}dx\), which tends to \(1\) as \(R \to \infty\).</p>
<p><span class="step">The vertical sides.</span> On the right side \(z = R + iy\), \(0 \le y \le \xi\), and
\[ I(R) = \int_0^\xi f(R + iy)\,i\,dy = \int_0^\xi e^{-\pi(R^2 + 2iRy - y^2)}\,i\,dy . \]
Since \(|e^{-2\pi iRy}| = 1\) and \(e^{\pi y^2} \le e^{\pi\xi^2}\),
\[ |I(R)| \le \xi\,e^{\pi\xi^2}\,e^{-\pi R^2} \longrightarrow 0 \quad\text{as } R \to \infty . \]
The left side is estimated in the same way.</p>
<p><span class="step">The top side.</span> Here \(z = x + i\xi\) with \(x\) going from \(R\) to \(-R\), and \((x + i\xi)^2 = x^2 + 2ix\xi - \xi^2\):
\[ \int_R^{-R} e^{-\pi(x + i\xi)^2}\,dx = -e^{\pi\xi^2}\int_{-R}^R e^{-\pi x^2}e^{-2\pi ix\xi}\,dx . \]</p>
<p><span class="step">Conclusion.</span> Letting \(R \to \infty\) in \(\int_{\gamma_R} f = 0\):
\[ 0 = 1 - e^{\pi\xi^2}\int_{-\infty}^\infty e^{-\pi x^2}e^{-2\pi ix\xi}\,dx, \]
which is the formula. For \(\xi < 0\) use the symmetric rectangle in the lower half-plane, or simply replace \(x\) by \(-x\) in the integral, which shows that the right side is an even function of \(\xi\).</p>
<p>The idea in one sentence: moving the line of integration from \(\im z = 0\) to \(\im z = \xi\) costs nothing because \(f\) is entire and decays at the two ends, and on the new line the integrand is the original Gaussian times an explicit factor.</p>` },

    { k: 'ex', n: 'Example 2', t: 'An integral that needs an indentation', h: String.raw`
<p>\[ \int_0^\infty \frac{1 - \cos x}{x^2}\,dx = \frac\pi2 . \]</p>`,
      pl: 'Full computation',
      p: String.raw`
<p><span class="step">Set-up.</span> Take \(f(z) = \dfrac{1 - e^{iz}}{z^2}\), holomorphic away from the origin, and integrate over the indented semicircle in the upper half-plane: the segment \([-R, -\eps]\), the small semicircle \(\gamma_\eps^+\) of radius \(\eps\) from \(-\eps\) to \(\eps\) (traversed clockwise), the segment \([\eps, R]\), and the large semicircle \(\gamma_R^+\) of radius \(R\) from \(R\) to \(-R\) (counterclockwise). The origin is outside this contour, so by Cauchy's theorem
\[ \int_{-R}^{-\eps}\frac{1 - e^{ix}}{x^2}\,dx + \int_{\gamma_\eps^+}\frac{1 - e^{iz}}{z^2}\dz + \int_\eps^R \frac{1 - e^{ix}}{x^2}\,dx + \int_{\gamma_R^+}\frac{1 - e^{iz}}{z^2}\dz = 0 . \]</p>
<p><span class="step">The large semicircle.</span> For \(z = x + iy\) with \(y \ge 0\) we have \(|e^{iz}| = e^{-y} \le 1\), so
\[ \left|\frac{1 - e^{iz}}{z^2}\right| \le \frac2{|z|^2}, \qquad \left|\int_{\gamma_R^+}\frac{1 - e^{iz}}{z^2}\dz\right| \le \frac2{R^2}\cdot\pi R \longrightarrow 0 . \]
This is why \(e^{iz}\) is used rather than \(\cos z\): \(\cos z\) grows exponentially in the upper half-plane, \(e^{iz}\) is bounded there. Letting \(R \to \infty\),
\[ \int_{|x| \ge \eps}\frac{1 - e^{ix}}{x^2}\,dx = -\int_{\gamma_\eps^+}\frac{1 - e^{iz}}{z^2}\dz . \]</p>
<p><span class="step">The small semicircle.</span> From the power series of the exponential, \(1 - e^{iz} = -iz + \frac{z^2}{2} + \cdots\), so
\[ f(z) = \frac{-i}{z} + E(z), \qquad E(z) = \frac{1 + iz - e^{iz}}{z^2} \ \text{ bounded as } z \to 0 . \]
On \(\gamma_\eps^+\), \(z = \eps e^{i\theta}\) with \(\theta\) going from \(\pi\) to \(0\) and \(dz = i\eps e^{i\theta}d\theta\). Hence
\[ \int_{\gamma_\eps^+}\frac{-i}{z}\dz = \int_\pi^0 (-i)(i)\,d\theta = \int_\pi^0 d\theta = -\pi, \qquad \left|\int_{\gamma_\eps^+}E(z)\dz\right| \le \sup|E| \cdot \pi\eps \longrightarrow 0 . \]
So \(\int_{\gamma_\eps^+} f \to -\pi\) as \(\eps \to 0\).</p>
<p><span class="step">Conclusion.</span> Letting \(\eps \to 0\),
\[ \int_{-\infty}^\infty \frac{1 - e^{ix}}{x^2}\,dx = \pi . \]
Taking real parts, \(\int_{-\infty}^\infty \frac{1 - \cos x}{x^2}\,dx = \pi\) (the integrand is bounded near \(0\), so this is an ordinary convergent integral), and since the integrand is even, the integral over \((0, \infty)\) is \(\pi/2\).</p>
<p>The half circle around a simple "\(1/z\)" term picks up half of \(2\pi i\) times its coefficient. This is the first appearance of a residue.</p>` }
  ]);
})();
