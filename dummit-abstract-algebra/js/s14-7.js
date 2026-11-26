/* §14.7 Solvable and Radical Extensions: Insolvability of the Quintic */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c14', {
    id: 's14-7', num: '14.7', title: 'Solvable and Radical Extensions: Insolvability of the Quintic', page: 625,
    blurb: 'An n-th root is a cyclic step, so solvable by radicals means solvable Galois group; Cardano’s formulas; no quintic formula.',
    html: String.raw`
<p class="lede">A formula "by radicals" builds the roots of a polynomial from its coefficients using \(+, -, \times, \div\) and \(n\)th roots. Each \(n\)th root is one step up a tower of fields, and once the right roots of unity are present, each such step is a Galois extension with <em>cyclic</em> group. So a polynomial can be solved by radicals exactly when its Galois group can be taken apart into cyclic pieces, that is, when it is a solvable group. \(S_2, S_3, S_4\) are solvable, which is why the quadratic, cubic and quartic formulas exist. \(S_5\) is not.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: a radical formula is a staircase, and the Galois group must have the same steps">
<p>The quadratic formula uses one square root: one step \(F \subset F(\sqrt D)\), with group \(Z_2\). Cardano's formula for the cubic uses a square root and then a cube root. That is the shape of the group \(S_3\): the chain \(1 \nsub A_3 \nsub S_3\) has quotients \(S_3/A_3 \cong Z_2\) (the square root, \(\sqrt D\)) and \(A_3 \cong Z_3\) (the cube root).</p>
<p>In general a radical formula is a tower \(F = K_0 \subset K_1 \subset \cdots \subset K_s\) with \(K_{i+1} = K_i(\sqrt[n_i]{a_i})\). The Galois correspondence turns a tower of fields upside down into a chain of subgroups \(G = G_0 \ge G_1 \ge \cdots \ge G_s = 1\), and "each step is a cyclic extension" becomes "each \(G_{i+1}\) is normal in \(G_i\) with cyclic quotient". A group with such a chain is called <b>solvable</b> (<a href="#s3-4">§3.4</a>); the word was chosen for this theorem.</p>
<p>For the quintic the staircase cannot be built. The only normal subgroup of \(S_5\) to step down to is \(A_5\), and \(A_5\) is simple and not abelian: it has no normal subgroup to continue with, and it is not itself a cyclic step.</p>
</div>

<h2>One radical is one cyclic step</h2>
<div class="def" data-label="Definitions: simple radical extension, cyclic extension">
<p>A <b>simple radical extension</b> of \(F\) is \(F(\sqrt[n]{a})\), where \(a \in F\) and \(\sqrt[n]{a}\) denotes any root of \(x^n - a\). An extension \(K/F\) is <b>cyclic</b> if it is Galois with cyclic Galois group.</p>
</div>
<div class="thm" data-label="Propositions 36 and 37 (the core of Kummer theory)">
<p>Let \(F\) be a field of characteristic not dividing \(n\) which contains the \(n\)th roots of unity.</p>
<p><b>Proposition 36.</b> For \(a \in F\), the extension \(F(\sqrt[n]{a})/F\) is cyclic of degree dividing \(n\).</p>
<p><b>Proposition 37.</b> Conversely, every cyclic extension of \(F\) of degree \(n\) is of the form \(F(\sqrt[n]{a})\) for some \(a \in F\).</p>
</div>
<div class="idea" data-label="What the roots of unity are for">
<p>The roots of \(x^n - a\) are \(\sqrt[n]{a}\,\zeta^i\), where \(\zeta\) runs over the \(n\)th roots of unity. If these \(\zeta\) already lie in \(F\), then adjoining one root adjoins all of them, the extension is Galois, and an automorphism can only multiply \(\sqrt[n]{a}\) by a root of unity. So \(\sigma \mapsto \sigma(\sqrt[n]{a})/\sqrt[n]{a}\) embeds the Galois group in the cyclic group \(\mu_n\).</p>
<p>Without the roots of unity this fails at once: \(\Q(\sqrt[3]{2})/\Q\) is not even Galois, and its Galois closure has group \(S_3\). This is why every proof below first adjoins roots of unity. It costs nothing, because roots of unity are themselves radicals and generate abelian extensions (<a href="#s14-5">§14.5</a>).</p>
</div>
<div class="idea" data-label="Why Proposition 37 is true: the Lagrange resolvent is an eigenvector">
<p>Let \(\sigma\) generate \(\Gal(K/F)\), of order \(n\). Think of \(\sigma\) as an \(F\)-linear map on the vector space \(K\). If \(\theta \ne 0\) satisfies \(\sigma(\theta) = \zeta^{-1}\theta\) for a primitive \(n\)th root of unity \(\zeta \in F\), then \(\sigma(\theta^n) = \theta^n\), so \(a = \theta^n\) lies in \(F\); and no power \(\sigma^i\) with \(0 \lt i \lt n\) fixes \(\theta\), so \(\theta\) lies in no proper subfield. Hence \(K = F(\theta) = F(\sqrt[n]{a})\).</p>
<p>The <b>Lagrange resolvent</b> \((\alpha, \zeta) = \alpha + \zeta\sigma(\alpha) + \zeta^2\sigma^2(\alpha) + \cdots + \zeta^{n-1}\sigma^{n-1}(\alpha)\) is built to be such an eigenvector: applying \(\sigma\) shifts the sum and multiplies it by \(\zeta^{-1}\). Linear independence of the automorphisms \(1, \sigma, \dots, \sigma^{n-1}\) guarantees it is nonzero for some \(\alpha\). Smallest case: \(K = \Q(\sqrt 2)\), \(\zeta = -1\), \(\alpha = 1 + \sqrt 2\) gives \((\alpha, -1) = \alpha - \sigma(\alpha) = 2\sqrt 2\), whose square \(8\) is rational.</p>
</div>

<h2>Solvable by radicals</h2>
<div class="def" data-label="Definition: root extension, solvable by radicals (characteristic 0)">
<p>An element \(\alpha\) algebraic over \(F\) can be <b>expressed by radicals</b> if it lies in a field \(K\) obtained by a succession of simple radical extensions</p>
\[ F = K_0 \subset K_1 \subset \cdots \subset K_s = K, \qquad K_{i+1} = K_i(\sqrt[n_i]{a_i}),\ a_i \in K_i . \]
<p>Such a \(K\) is a <b>root extension</b> of \(F\). A polynomial \(f(x) \in F[x]\) can be <b>solved by radicals</b> if all its roots can be expressed by radicals.</p>
</div>
<div class="thm" data-label="Theorem 39 and Corollary 40">
<p><b>Theorem 39.</b> The polynomial \(f(x)\) can be solved by radicals if and only if its Galois group is a solvable group.</p>
<p><b>Corollary 40.</b> The general equation of degree \(n\) cannot be solved by radicals for \(n \ge 5\).</p>
</div>
<div class="idea" data-label="Why it is true: translate the tower, in both directions">
<p><b>Radicals give a solvable group.</b> Enlarge the root extension until it is Galois over \(F\) and contains the needed roots of unity (Lemma 38). Now every step is cyclic by Proposition 36, so the big Galois group has a chain with cyclic quotients. The Galois group of \(f\) is a quotient of it, and quotients of solvable groups are solvable.</p>
<p><b>A solvable group gives radicals.</b> Take a chain in the Galois group with cyclic quotients and pass to fixed fields: a tower with cyclic steps. Adjoin roots of unity to everything; the steps stay cyclic, and by Proposition 37 each is now a simple radical extension.</p>
<p>The corollary follows because the general polynomial has group \(S_n\) (<a href="#s14-6/i-theorem-32">Theorem 32</a>), which is not solvable for \(n \ge 5\) (<a href="#s4-6">§4.6</a>).</p>
</div>
<div class="eg" data-label="Example: a specific quintic that cannot be solved">
<p>\(f(x) = x^5 - 6x + 3\) is irreducible over \(\Q\) (Eisenstein at \(3\)), so \(5\) divides the order of its Galois group \(G \le S_5\), and \(G\) contains an element of order \(5\), a \(5\)-cycle. Since \(f(-2) \lt 0 \lt f(0)\), \(f(1) \lt 0 \lt f(2)\) and \(f'(x) = 5x^4 - 6\) has only two real zeros, \(f\) has exactly three real roots. Complex conjugation therefore fixes three roots and swaps the other two: it is a transposition in \(G\). A \(5\)-cycle and a transposition generate \(S_5\). So \(G = S_5\) and the roots of \(x^5 - 6x + 3\) cannot be expressed by radicals.</p>
</div>
<div class="warn" data-label="Pitfall: what insolvability does and does not say">
<p>The roots of \(x^5 - 6x + 3\) exist in \(\C\) and can be computed to any accuracy. The theorem says no expression built from rational numbers by field operations and radicals equals them. Nor is degree \(5\) the obstruction by itself: \(x^5 - 2\) has roots \(\sqrt[5]{2}\,\zeta_5^k\), visibly radicals, and its Galois group has order \(20\) and is solvable. What fails is the existence of one formula for all quintics, and solvability of particular quintics with group \(A_5\) or \(S_5\).</p>
</div>

<h2>The cubic and quartic formulas</h2>
<div class="thm" data-label="Cardano's Formulas (characteristic not 2 or 3)">
<p>For \(y^3 + py + q = 0\) with discriminant \(D = -4p^3 - 27q^2\), let</p>
\[ A = \sqrt[3]{-\frac{27}{2}q + \frac32\sqrt{-3D}}, \qquad B = \sqrt[3]{-\frac{27}{2}q - \frac32\sqrt{-3D}}, \]
<p>with the cube roots chosen so that \(AB = -3p\). Then the roots are</p>
\[ \alpha = \frac{A + B}{3}, \qquad \beta = \frac{\rho^2 A + \rho B}{3}, \qquad \gamma = \frac{\rho A + \rho^2 B}{3}, \qquad \rho = -\frac12 + \frac12\sqrt{-3}. \]
</div>
<div class="idea" data-label="Where the formula comes from: run the proof of Theorem 39 on the cubic">
<p>Over \(\Q(\sqrt D)\) the Galois group of the cubic is \(A_3\), cyclic of order \(3\). After adjoining \(\rho\), Proposition 37 says the splitting field is generated by a cube root, and its proof says which: a Lagrange resolvent. With \(\alpha + \beta + \gamma = 0\), set \(\theta_1 = \alpha + \rho\beta + \rho^2\gamma\) and \(\theta_2 = \alpha + \rho^2\beta + \rho\gamma\). Their cubes are fixed by the cyclic group, so they lie in \(\Q(\sqrt D, \rho)\); a computation with symmetric functions gives \(\theta_1^3 = -\tfrac{27}{2}q + \tfrac32\sqrt{-3D}\) and \(\theta_1\theta_2 = -3p\). Three linear equations then return the roots, for instance \(\theta_1 + \theta_2 = 3\alpha\).</p>
<p>The quartic formula has the shape of \(1 \nsub V \nsub A_4 \nsub S_4\): a square root (\(\sqrt D\)) and a cube root solve the resolvent cubic, then two more square roots handle \(V \cong Z_2 \times Z_2\): \(2\alpha_1 = \sqrt{-\theta_1} + \sqrt{-\theta_2} + \sqrt{-\theta_3}\), where the \(\theta_i\) are the roots of the resolvent cubic of <a href="#s14-6">§14.6</a>.</p>
</div>
<div class="eg" data-label="Example">
<p>\(y^3 - 6y - 9 = 0\): \(p = -6\), \(q = -9\), \(D = 864 - 2187 = -1323\), \(-3D = 63^2\). So \(A^3 = \tfrac{243}{2} + \tfrac{189}{2} = 216\) and \(B^3 = \tfrac{243}{2} - \tfrac{189}{2} = 27\). Take \(A = 6\), \(B = 3\); indeed \(AB = 18 = -3p\). The roots are \(\alpha = 3\) and \(\beta, \gamma = 2\rho^2 + \rho,\ 2\rho + \rho^2 = \tfrac{-3 \mp \sqrt{-3}}{2}\), in agreement with \(y^3 - 6y - 9 = (y - 3)(y^2 + 3y + 3)\).</p>
</div>
<div class="warn" data-label="Pitfall: three real roots force complex numbers (casus irreducibilis)">
<p>If \(D \gt 0\) the cubic has three real roots, yet \(\sqrt{-3D}\) is imaginary. For \(x^3 - 3x + 1\) (\(D = 81\)) the formula gives \(A^3 = 27\rho\), so \(A = 3e^{2\pi i/9}\), \(B = 3e^{-2\pi i/9}\), and the real root \(\alpha = e^{2\pi i/9} + e^{-2\pi i/9} = 2\cos 40^\circ\) appears as a sum of two non-real numbers. This cannot be repaired: the book proves that the roots of an irreducible cubic with three real roots can never be expressed using real radicals only.</p>
</div>

<h2>See it</h2>
<p>Every composition factor of \(S_4\) is cyclic of prime order, in the order \(Z_2, Z_3, Z_2, Z_2\) from the top: a square root, a cube root, two square roots. For \(S_5\) the factor \(A_5\) appears and the staircase stops.</p>
<div class="demo" data-demo="series" data-group="S4"></div>
<div class="demo" data-demo="series" data-group="S5"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Is \(x^5 - 4x + 2\) solvable by radicals over \(\Q\)?</summary><div class="sol">
<p>No. It is irreducible (Eisenstein at \(2\)), so its group contains a \(5\)-cycle. \(f(-2) = -22\), \(f(0) = 2\), \(f(1) = -1\), \(f(2) = 26\) give three real roots, and \(f' = 5x^4 - 4\) has two real zeros, so there are no more. Complex conjugation is a transposition, the group is \(S_5\), and \(S_5\) is not solvable.</p>
</div></details>
<details class="ex"><summary>The argument "an \(n\)-cycle and a transposition generate \(S_n\)" was used for \(n = 5\). Does it work for \(n = 4\)?</summary><div class="sol">
<p>No. \((1\,2\,3\,4)\) and \((1\,3)\) generate only a dihedral group of order \(8\): label the corners of a square \(1, 2, 3, 4\) in order; the first is a rotation and the second a reflection. The statement needs \(n\) prime: then some power of the \(n\)-cycle carries one point of the transposition to the other and is still an \(n\)-cycle, so after relabeling the two generators are \((1\,2\,\dots\,n)\) and \((1\,2)\), whose conjugates give every adjacent transposition.</p>
</div></details>
<details class="ex"><summary>Cardano's formula gives \(\sqrt[3]{2 + \sqrt 5} + \sqrt[3]{2 - \sqrt 5}\) for the real root of \(y^3 + 3y - 4\). Which number is this?</summary><div class="sol">
<p>It is \(1\), since \(y = 1\) is visibly a root and the cubic has only one real root (\(D = -540 \lt 0\)). Directly: \(\big(\tfrac{1 \pm \sqrt 5}{2}\big)^3 = 2 \pm \sqrt 5\), so the two real cube roots are \(\tfrac{1 + \sqrt 5}{2}\) and \(\tfrac{1 - \sqrt 5}{2}\), with sum \(1\). A radical expression need not look like the number it equals.</p>
</div></details>
<details class="ex"><summary>\(F = \Q(i)\) contains the 4th roots of unity. What is the degree of \(F(\sqrt[4]{4})/F\)? Does this contradict Proposition 36?</summary><div class="sol">
<p>The degree is \(2\): \(x^4 - 4 = (x^2 - 2)(x^2 + 2)\) and \(\sqrt[4]{4} = \pm\sqrt 2\) or \(\pm i\sqrt 2\), each generating \(F(\sqrt 2)\). Proposition 36 promises a cyclic extension of degree <em>dividing</em> \(n\), not equal to \(n\). The degree is the order of \(a\) in \(F^\times/(F^\times)^n\): here \(4\) is a square but not a fourth power in \(\Q(i)\).</p>
</div></details>
<details class="ex"><summary>Why is every polynomial of degree at most \(4\) solvable by radicals (in characteristic \(0\))?</summary><div class="sol">
<p>Its Galois group is a subgroup of \(S_4\). \(S_4\) is solvable (\(1 \nsub V \nsub A_4 \nsub S_4\) with abelian quotients), and subgroups of solvable groups are solvable. Theorem 39 then gives a solution by radicals; Cardano's formulas and the quartic formulas make it explicit.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>With the \(n\)th roots of unity in the base field, "adjoin an \(n\)th root" and "cyclic extension of degree dividing \(n\)" are the same thing (Lagrange resolvents give the radical). Hence solvable by radicals \(\Leftrightarrow\) solvable Galois group. To show a quintic over \(\Q\) is not solvable: irreducible gives a \(5\)-cycle, exactly two non-real roots give a transposition, together they give \(S_5\).</p>
</div>`
  });

  DF.detail('s14-7', [
    { k: 'def', t: String.raw`Simple radical extension; the symbol \(\sqrt[n]{a}\)`, h: String.raw`
<p>A <b>simple radical extension</b> of a field \(F\) is an extension obtained by adjoining to \(F\) an \(n\)th root of an element \(a \in F\). The symbol \(\sqrt[n]{a}\), for \(a \in F\), denotes <em>any</em> root of the polynomial \(x^n - a \in F[x]\).</p>
<p>All the roots of \(x^n - a\) differ by factors of the \(n\)th roots of unity, so adjoining one root gives a Galois extension if and only if the resulting field contains the \(n\)th roots of unity. Simple radical extensions are best behaved when the base field already contains them.</p>` },
    { k: 'def', t: 'Cyclic extension', h: String.raw`
<p>The extension \(K/F\) is said to be <b>cyclic</b> if it is Galois with a cyclic Galois group.</p>` },
    { k: 'prop', n: 'Proposition 36', t: 'With roots of unity present, a simple radical extension is cyclic', h: String.raw`
<p>Let \(F\) be a field of characteristic not dividing \(n\) which contains the \(n\)th roots of unity. Then the extension \(F(\sqrt[n]{a})\) for \(a \in F\) is cyclic over \(F\) of degree dividing \(n\).</p>`, pl: 'Proof', p: String.raw`
<p>\(K = F(\sqrt[n]{a})\) is the splitting field of \(x^n - a\) over \(F\), because \(F\) contains the \(n\)th roots of unity; the polynomial is separable since the characteristic does not divide \(n\) (we may assume \(a \ne 0\)). So \(K/F\) is Galois. For \(\sigma \in \Gal(K/F)\), \(\sigma(\sqrt[n]{a})\) is another root, so \(\sigma(\sqrt[n]{a}) = \zeta_\sigma \sqrt[n]{a}\) for some \(n\)th root of unity \(\zeta_\sigma\). This defines a map \(\Gal(K/F) \to \mu_n\), \(\sigma \mapsto \zeta_\sigma\), where \(\mu_n\) is the group of \(n\)th roots of unity.</p>
<p>Since \(\mu_n \subseteq F\) is fixed by every automorphism,</p>
\[ \sigma\tau(\sqrt[n]{a}) = \sigma(\zeta_\tau \sqrt[n]{a}) = \zeta_\tau\,\sigma(\sqrt[n]{a}) = \zeta_\sigma\zeta_\tau \sqrt[n]{a}, \]
<p>so \(\zeta_{\sigma\tau} = \zeta_\sigma\zeta_\tau\) and the map is a homomorphism. Its kernel consists of the automorphisms fixing \(\sqrt[n]{a}\), that is, only the identity. So \(\Gal(K/F)\) is isomorphic to a subgroup of the cyclic group \(\mu_n\) of order \(n\).</p>` },
    { k: 'def', t: 'Lagrange resolvent', h: String.raw`
<p>Let \(K\) be a cyclic extension of degree \(n\) of a field \(F\) of characteristic not dividing \(n\) which contains the \(n\)th roots of unity, and let \(\sigma\) be a generator of \(\Gal(K/F)\). For \(\alpha \in K\) and any \(n\)th root of unity \(\zeta\), the <b>Lagrange resolvent</b> \((\alpha, \zeta) \in K\) is</p>
\[ (\alpha, \zeta) = \alpha + \zeta\sigma(\alpha) + \zeta^2\sigma^2(\alpha) + \cdots + \zeta^{n-1}\sigma^{n-1}(\alpha). \]
<p>Since \(\zeta \in F\) is fixed by \(\sigma\), and \(\zeta^n = 1\), \(\sigma^n = 1\),</p>
\[ \sigma(\alpha, \zeta) = \sigma\alpha + \zeta\sigma^2(\alpha) + \cdots + \zeta^{n-1}\sigma^n(\alpha) = \zeta^{-1}(\alpha, \zeta). \]
<p>Hence \(\sigma\big((\alpha, \zeta)^n\big) = (\zeta^{-1})^n(\alpha, \zeta)^n = (\alpha, \zeta)^n\): the \(n\)th power of a Lagrange resolvent lies in \(F\), for every \(\alpha \in K\).</p>` },
    { k: 'prop', n: 'Proposition 37', t: 'With roots of unity present, a cyclic extension is a simple radical extension', h: String.raw`
<p>Any cyclic extension of degree \(n\) over a field \(F\) of characteristic not dividing \(n\) which contains the \(n\)th roots of unity is of the form \(F(\sqrt[n]{a})\) for some \(a \in F\).</p>`, pl: 'Proof', p: String.raw`
<p>Let \(\sigma\) generate \(\Gal(K/F)\) and let \(\zeta\) be a <em>primitive</em> \(n\)th root of unity. The automorphisms \(1, \sigma, \dots, \sigma^{n-1}\) are linearly independent (<a href="#s14-2/i-theorem-7">Theorem 7</a>), so the combination \(\sum \zeta^i\sigma^i\) is not the zero map: there is \(\alpha \in K\) with \((\alpha, \zeta) \ne 0\).</p>
<p>Iterating \(\sigma(\alpha, \zeta) = \zeta^{-1}(\alpha, \zeta)\) gives \(\sigma^i(\alpha, \zeta) = \zeta^{-i}(\alpha, \zeta)\). Because \(\zeta\) is primitive, \(\zeta^{-i} \ne 1\) for \(0 \lt i \lt n\), so no nontrivial element of the Galois group fixes \((\alpha, \zeta)\). Therefore \((\alpha, \zeta)\) lies in no proper subfield of \(K\) containing \(F\), and \(K = F((\alpha, \zeta))\).</p>
<p>Finally \(a = (\alpha, \zeta)^n \in F\) by the computation above, so \(K = F(\sqrt[n]{a})\).</p>` },
    { k: 'rem', t: 'Kummer theory', h: String.raw`
<p>Propositions 36 and 37 are part of <b>Kummer theory</b>. A group \(G\) has <b>exponent \(n\)</b> if \(g^n = 1\) for every \(g \in G\). Let \(F\) have characteristic not dividing \(n\) and contain the \(n\)th roots of unity. For \(a_1, \dots, a_k \in F^\times\), the extension</p>
\[ F(\sqrt[n]{a_1}, \sqrt[n]{a_2}, \dots, \sqrt[n]{a_k}) \]
<p>is an abelian extension of \(F\) whose Galois group has exponent \(n\); conversely every abelian extension of exponent \(n\) is of this form. Such extensions are called <b>Kummer extensions</b>.</p>
<p>Let \((F^\times)^n\) be the subgroup of \(n\)th powers in \(F^\times\). The Galois group of the extension above is isomorphic to the subgroup of \(F^\times/(F^\times)^n\) generated by \(a_1, \dots, a_k\), and two such extensions are equal if and only if these subgroups are equal. So the finitely generated subgroups of \(F^\times/(F^\times)^n\) classify the abelian extensions of exponent \(n\) of \(F\). The proofs are similar to the case \(k = 1\) above (the book omits them).</p>` },
    { k: 'def', t: 'Expressed by radicals; root extension; solved by radicals', h: String.raw`
<p>Let \(F\) be a field of characteristic \(0\).</p>
<p>(1) An element \(\alpha\) which is algebraic over \(F\) can be <b>expressed by radicals</b>, or <b>solved for in terms of radicals</b>, if \(\alpha\) is an element of a field \(K\) which can be obtained by a succession of simple radical extensions</p>
\[ F = K_0 \subset K_1 \subset \cdots \subset K_i \subset K_{i+1} \subset \cdots \subset K_s = K, \]
<p>where \(K_{i+1} = K_i(\sqrt[n_i]{a_i})\) for some \(a_i \in K_i\), \(i = 0, 1, \dots, s-1\). Such a field \(K\) is called a <b>root extension</b> of \(F\).</p>
<p>(2) A polynomial \(f(x) \in F[x]\) can be <b>solved by radicals</b> if all its roots can be solved for in terms of radicals.</p>
<p>The results hold over any field whose characteristic does not divide the orders of the roots taken.</p>` },
    { k: 'ex', t: 'A number expressed by radicals: the 17-gon', h: String.raw`
<p>The number</p>
\[ -1 + \sqrt{17} + \sqrt{2(17 - \sqrt{17})} + 2\sqrt{17 + 3\sqrt{17} - \sqrt{2(17 - \sqrt{17})} - 2\sqrt{2(17 + \sqrt{17})}} \]
<p>from <a href="#s14-5">§14.5</a> lies in \(K_4\), where \(K_0 = \Q\) and \(K_{i+1} = K_i(\sqrt{a_i})\) with</p>
\[ a_0 = 17, \quad a_1 = 2(17 - \sqrt{17}), \quad a_2 = 2(17 + \sqrt{17}), \quad a_3 = 17 + 3\sqrt{17} - \sqrt{2(17 - \sqrt{17})} - 2\sqrt{2(17 + \sqrt{17})} . \]
<p>That only square roots are needed reflects the constructibility of the regular 17-gon.</p>` },
    { k: 'lem', n: 'Lemma 38', t: 'A root extension can be made Galois with cyclic steps', h: String.raw`
<p>If \(\alpha\) is contained in a root extension \(K\) of \(F\), then \(\alpha\) is contained in a root extension which is Galois over \(F\) and in which each extension \(K_{i+1}/K_i\) is cyclic.</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: make it Galois.</span> Let \(L\) be the Galois closure of \(K\) over \(F\). For \(\sigma \in \Gal(L/F)\), the chain \(F = \sigma K_0 \subset \sigma K_1 \subset \cdots \subset \sigma K_s = \sigma K\) is again a chain of simple radical extensions, since \(\sigma K_{i+1}\) is generated over \(\sigma K_i\) by \(\sigma(\sqrt[n_i]{a_i})\), a root of \(x^{n_i} - \sigma(a_i)\). The composite of two root extensions is a root extension (adjoin the radicals of the second one at a time to the first). So the composite of all the conjugate fields \(\sigma(K)\) is a root extension, and this composite is \(L\).</p>
<p><span class="step">Step 2: adjoin roots of unity.</span> Now let \(K/F\) be a Galois root extension. Let \(F'\) be obtained from \(F\) by adjoining the \(n_i\)th roots of unity for all the radicals involved, and form \(F \subseteq F' = F'K_0 \subseteq F'K_1 \subseteq \cdots \subseteq F'K_s = F'K\). The field \(F'K\) is Galois over \(F\) as a composite of Galois extensions.</p>
<p><span class="step">Step 3: every step is cyclic.</span> \(F'/F\) is abelian, so it can be refined to a chain of cyclic extensions. Each \(F'K_{i+1}/F'K_i\) is a simple radical extension whose base field contains the appropriate roots of unity, hence is cyclic by Proposition 36. So \(F'K/F\) is a root extension, Galois over \(F\), with cyclic intermediate steps.</p>` },
    { k: 'def', t: 'Solvable group (recalled)', h: String.raw`
<p>A finite group \(G\) is <b>solvable</b> if there is a chain of subgroups</p>
\[ 1 = G_s \le G_{s-1} \le \cdots \le G_{i+1} \le G_i \le \cdots \le G_0 = G \]
<p>with \(G_{i+1} \nsub G_i\) and \(G_i/G_{i+1}\) cyclic for \(i = 0, 1, \dots, s-1\) (<a href="#s3-4">§3.4</a>). Subgroups and quotient groups of solvable groups are solvable, and if \(H \nsub G\) with \(H\) and \(G/H\) both solvable, then \(G\) is solvable.</p>` },
    { k: 'thm', n: 'Theorem 39', t: 'Solvable by radicals if and only if the Galois group is solvable', h: String.raw`
<p>Let \(F\) be a field of characteristic \(0\). The polynomial \(f(x) \in F[x]\) can be solved by radicals if and only if its Galois group is a solvable group.</p>
<p>(The proof is valid over any field of characteristic not dividing the order of the Galois group or the orders of the radicals involved.)</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: radicals imply solvable.</span> Each root of \(f\) lies in a Galois root extension with cyclic steps (Lemma 38). The composite \(L\) of these extensions is again of this type. Let \(G_i\) be the subgroup of \(G = \Gal(L/F)\) corresponding to \(K_i\). Then \(\Gal(K_{i+1}/K_i) = G_i/G_{i+1}\) is cyclic, so \(G\) is solvable. \(L\) contains the splitting field of \(f\), so the Galois group of \(f\) is a quotient of \(G\), hence solvable.</p>
<p><span class="step">Step 2: solvable implies a tower with cyclic steps.</span> Let \(K\) be the splitting field of \(f\) and suppose \(G = \Gal(K/F)\) is solvable. The fixed fields of a chain as in the definition give \(F = K_0 \subset K_1 \subset \cdots \subset K_s = K\) with \(K_{i+1}/K_i\) cyclic of degree \(n_i\).</p>
<p><span class="step">Step 3: adjoin roots of unity and apply Proposition 37.</span> Let \(F'\) be the cyclotomic field over \(F\) of all roots of unity of orders \(n_0, \dots, n_{s-1}\). In \(F \subseteq F' = F'K_0 \subseteq F'K_1 \subseteq \cdots \subseteq F'K_s = F'K\), each \(F'K_{i+1}/F'K_i\) is cyclic of degree dividing \(n_i\) (<a href="#s14-4/i-proposition-19">Proposition 19</a>). The base fields now contain the needed roots of unity, so each step is a simple radical extension by Proposition 37. The roots of \(f\) lie in the root extension \(F'K\).</p>` },
    { k: 'cor', n: 'Corollary 40', t: 'Abel’s Theorem: the general equation of degree at least 5', h: String.raw`
<p>The general equation of degree \(n\) cannot be solved by radicals for \(n \ge 5\).</p>`, pl: 'Proof', p: String.raw`
<p>For \(n \ge 5\) the group \(S_n\) is not solvable (its subgroup \(A_n\) is a nonabelian simple group, <a href="#s4-6">§4.6</a>). The general polynomial of degree \(n\) has Galois group \(S_n\) by <a href="#s14-6/i-theorem-32">Theorem 32</a>, so by Theorem 39 it cannot be solved by radicals.</p>
<p>So there is no formula in radicals, analogous to the quadratic formula, for the roots of a polynomial of degree \(5\) in terms of its coefficients.</p>` },
    { k: 'ex', t: String.raw`\(x^5 - 6x + 3\) has Galois group \(S_5\)`, h: String.raw`
<p>To exhibit a <em>specific</em> polynomial over \(\Q\) whose roots cannot be expressed by radicals, one needs a quintic with Galois group \(S_5\) or \(A_5\). Let \(f(x) = x^5 - 6x + 3 \in \Q[x]\).</p>
<ul>
<li>\(f\) is irreducible (Eisenstein at \(3\)). A root generates an extension of degree \(5\), so \(5\) divides the order of the Galois group \(G \le S_5\); \(G\) contains an element of order \(5\), and the only such elements of \(S_5\) are \(5\)-cycles.</li>
<li>\(f(-2) = -17\), \(f(0) = 3\), \(f(1) = -2\), \(f(2) = 23\), so there is a real root in each of \((-2, 0)\), \((0, 1)\), \((1, 2)\). A fourth real root would force \(f'(x) = 5x^4 - 6\) to have at least three real zeros, and it has two. So \(f\) has exactly three real roots and two non-real complex roots.</li>
<li>Complex conjugation \(\tau\) fixes the three real roots and interchanges the other two, so \(\tau|_K\) is a transposition in \(G\).</li>
<li>Any \(5\)-cycle together with any transposition generates \(S_5\).</li>
</ul>
<p>Hence \(G = S_5\) and the roots of \(x^5 - 6x + 3\) cannot be expressed by radicals. The method (find the cycle types of elements of \(G\)) is developed in <a href="#s14-8">§14.8</a>.</p>` },
    { k: 'thm', t: 'Cardano’s Formulas for the cubic', h: String.raw`
<p>Over \(\Q\) (or any field of characteristic \(\ne 2, 3\)), the cubic \(f(x) = x^3 + ax^2 + bx + c\) becomes, under \(x = y - a/3\),</p>
\[ g(y) = y^3 + py + q, \qquad p = \tfrac13(3b - a^2), \quad q = \tfrac1{27}(2a^3 - 9ab + 27c), \]
<p>with discriminant \(D = -4p^3 - 27q^2\). Let</p>
\[ A = \sqrt[3]{-\frac{27}{2}q + \frac32\sqrt{-3D}}, \qquad B = \sqrt[3]{-\frac{27}{2}q - \frac32\sqrt{-3D}}, \]
<p>where the cube roots are chosen so that \(AB = -3p\). Then the roots of \(y^3 + py + q = 0\) are</p>
\[ \alpha = \frac{A + B}{3}, \qquad \beta = \frac{\rho^2A + \rho B}{3}, \qquad \gamma = \frac{\rho A + \rho^2 B}{3}, \qquad \rho = -\frac12 + \frac12\sqrt{-3}. \]`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: resolvents.</span> Let \(\alpha, \beta, \gamma\) be the roots of \(g\), so \(\alpha + \beta + \gamma = 0\). Over \(\Q(\sqrt D)\) the Galois group is \(A_3\); after adjoining \(\rho\) the extension is radical of degree \(3\), generated by a Lagrange resolvent. Put \(\theta_1 = (\alpha, \rho) = \alpha + \rho\beta + \rho^2\gamma\) and \(\theta_2 = (\alpha, \rho^2) = \alpha + \rho^2\beta + \rho\gamma\); also \((\alpha, 1) = 0\). Using \(1 + \rho + \rho^2 = 0\),</p>
\[ \theta_1 + \theta_2 = 3\alpha, \qquad \rho^2\theta_1 + \rho\theta_2 = 3\beta, \qquad \rho\theta_1 + \rho^2\theta_2 = 3\gamma . \]
<p><span class="step">Step 2: the cubes lie in \(\Q(\sqrt D, \rho)\).</span> Expanding, \(\theta_1^3 = \alpha^3 + \beta^3 + \gamma^3 + 3\rho(\alpha^2\beta + \beta^2\gamma + \alpha\gamma^2) + 3\rho^2(\alpha\beta^2 + \beta\gamma^2 + \alpha^2\gamma) + 6\alpha\beta\gamma\). The two bracketed sums have difference \(\sqrt D = (\alpha - \beta)(\alpha - \gamma)(\beta - \gamma)\) and symmetric sum \(S\). With \(s_1 = 0\), \(s_2 = p\), \(s_3 = -q\) one finds \(\alpha^3 + \beta^3 + \gamma^3 = -3q\) and \(S = 3q\). Using \(\rho + \rho^2 = -1\), \(\rho - \rho^2 = \sqrt{-3}\),</p>
\[ \theta_1^3 = -\frac{27}{2}q + \frac32\sqrt{-3D}, \qquad \theta_2^3 = -\frac{27}{2}q - \frac32\sqrt{-3D}. \]
<p><span class="step">Step 3: matching the cube roots.</span> There are three cube roots of each expression, but \(\theta_1\) and \(\theta_2\) are not independent: a similar computation gives \(\theta_1\theta_2 = -3p\). So the choice of \(A = \theta_1\) determines \(B = \theta_2\), and Step 1 gives the roots.</p>` },
    { k: 'ex', t: 'Cardano’s formulas on two cubics', h: String.raw`
<p>(1) \(x^3 - x + 1 = 0\): \(D = -4(-1)^3 - 27 = -23\), not a square, so the Galois group is \(S_3\). Here</p>
\[ A = \sqrt[3]{-\frac{27}{2} + \frac32\sqrt{69}}, \qquad B = \sqrt[3]{-\frac{27}{2} - \frac32\sqrt{69}}, \]
<p>with \(A\) the real cube root; then \(AB = 3\) shows \(B\) is real too. There is one real root \((A + B)/3\) and two complex conjugate roots.</p>
<p>(2) \(x^3 + x^2 - 2x - 1 = 0\): putting \(x = s - 1/3\) and \(y = 3s\) gives \(y^3 - 21y - 7 = 0\), with \(D = -4(-21)^3 - 27(-7)^2 = 3^6 7^2\), a square. So the Galois group is \(A_3\) (the cubic is irreducible, Eisenstein at \(7\)). Here</p>
\[ A = 3\sqrt[3]{\frac72 + \frac{21}{2}\sqrt{-3}}, \qquad B = 3\sqrt[3]{\frac72 - \frac{21}{2}\sqrt{-3}} . \]
<p>This cubic has three real roots (\(g(-5) \lt 0 \lt g(-1)\), \(g(0) \lt 0 \lt g(5)\)), yet the formulas express them as sums of conjugate non-real numbers. The cubic arises when expressing a primitive 7th root of unity by radicals: \(\zeta_7 + \zeta_7^{-1}\) is a root.</p>` },
    { k: 'note', t: 'Real roots and the sign of the discriminant', h: String.raw`
<p>A cubic with rational coefficients has either one real root and two complex conjugate roots, or three real roots.</p>
<ul>
<li>If the roots are \(a\) and \(b \pm ic\) with \(a, b, c\) real, \(c \ne 0\), then \(\sqrt D = 2ic\,[(a - b)^2 + c^2]\) is purely imaginary, so \(D \lt 0\). In Cardano's formulas \(A\) and \(B\) may both be chosen real; then \(\alpha\) is real and \(\beta, \gamma\) are complex conjugates.</li>
<li>If all three roots are real, then \(\sqrt D\) is real and \(D \ge 0\); \(D = 0\) means a repeated root. For \(D \gt 0\) (the <b>casus irreducibilis</b>) the formulas involve radicals of non-real numbers.</li>
</ul>` },
    { k: 'thm', t: 'Casus irreducibilis: real radicals cannot solve a cubic with three real roots', h: String.raw`
<p>Suppose the irreducible cubic \(f(x) \in \Q[x]\) has three real roots. Then it is impossible to express a root of \(f\) by radicals involving only real numbers. (Unnumbered in the book.)</p>
<p>More generally (exercises of the book): if all the roots of an irreducible \(f(x) \in \Q[x]\) are real and one of them can be expressed by real radicals, then the degree of \(f\) is a power of \(2\), its Galois group is a \(2\)-group, and its roots are constructible by straightedge and compass.</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: prime exponents.</span> \(F(\sqrt[mn]{a}) = F_1(\sqrt[m]{b})\) with \(F_1 = F(\sqrt[n]{a})\) and \(b = \sqrt[n]{a}\). So every radical extension can be refined to steps of the form \(F(\sqrt[p]{a})\) with \(p\) prime.</p>
<p><span class="step">Step 2: a real \(p\)th root has degree 1 or \(p\).</span> Let \(F \subseteq \R\), \(a \in F\), and \(\alpha\) a real \(p\)th root of \(a\). The conjugates of \(\alpha\) over \(F\) are \(\alpha\) times \(p\)th roots of unity, so the constant term of its minimal polynomial is \(\pm\alpha^d\zeta\), where \(d\) is the degree and \(\zeta\) a \(p\)th root of unity. As \(\alpha^d\zeta\) and \(\alpha\) are real, \(\zeta = \pm 1\) and \(\alpha^d \in F\). If \(d \ne p\), then \(\alpha^d \in F\) and \(\alpha^p \in F\) with \(\gcd(d, p) = 1\) give \(\alpha \in F\), so \(d = 1\).</p>
<p><span class="step">Step 3: the last step is a Galois cubic step.</span> Suppose a root lies in a tower \(\Q = K_0 \subset K_1 = \Q(\sqrt D) \subset \cdots \subset K_s\) of real fields with \(K_{i+1} = K_i(\sqrt[p_i]{a_i})\) of prime degree \(p_i\). A field containing \(\sqrt D\) and one root contains the splitting field. Choose \(s\) so that \(K_{s-1}\) contains no root; then \(f\) is irreducible over \(K_{s-1}\), so \(3\) divides the prime \([K_s : K_{s-1}]\), which is therefore \(3\), and \(K_s\) is the splitting field of \(f\) over \(K_{s-1}\), hence Galois.</p>
<p><span class="step">Step 4: contradiction.</span> \(K_s = K_{s-1}(\sqrt[3]{a})\) is Galois over \(K_{s-1}\), so it contains all cube roots of \(a\) and therefore a primitive cube root of unity \(\rho\). But \(K_s \subseteq \R\).</p>` },
    { k: 'thm', t: 'Solution of the quartic by radicals', h: String.raw`
<p>Under \(x = y - a/4\) the quartic \(x^4 + ax^3 + bx^2 + cx + d\) becomes \(g(y) = y^4 + py^2 + qy + r\) (formulas for \(p, q, r\) in <a href="#s14-6">§14.6</a>), with roots \(\alpha_1, \dots, \alpha_4\). Let \(\theta_1, \theta_2, \theta_3\) be the roots of the resolvent cubic \(h(x) = x^3 - 2px^2 + (p^2 - 4r)x + q^2\), found by Cardano's formulas. Choose square roots with \(\sqrt{-\theta_1}\sqrt{-\theta_2}\sqrt{-\theta_3} = -q\). Then</p>
\[ \begin{aligned}
2\alpha_1 & = \sqrt{-\theta_1} + \sqrt{-\theta_2} + \sqrt{-\theta_3}, \\
2\alpha_2 & = \sqrt{-\theta_1} - \sqrt{-\theta_2} - \sqrt{-\theta_3}, \\
2\alpha_3 & = -\sqrt{-\theta_1} + \sqrt{-\theta_2} - \sqrt{-\theta_3}, \\
2\alpha_4 & = -\sqrt{-\theta_1} - \sqrt{-\theta_2} + \sqrt{-\theta_3}.
\end{aligned} \]
<p>(Unnumbered in the book.) Check on \(y^4 - 5y^2 + 4 = (y^2 - 1)(y^2 - 4)\): \(h(x) = x(x + 1)(x + 9)\), the square roots are \(0, 1, 3\), and the formulas return \(2, -2, -1, 1\).</p>`, pl: 'Proof', p: String.raw`
<p>The Galois group of the splitting field of \(g\) over the splitting field of \(h\) is contained in the Klein group \(V\), so that extension is obtained by adjoining square roots. Explicitly, \(\theta_1 = (\alpha_1 + \alpha_2)(\alpha_3 + \alpha_4)\) and \((\alpha_1 + \alpha_2) + (\alpha_3 + \alpha_4) = 0\), so \(\alpha_1 + \alpha_2 = \sqrt{-\theta_1}\) and \(\alpha_3 + \alpha_4 = -\sqrt{-\theta_1}\). Similarly \(\alpha_1 + \alpha_3 = \sqrt{-\theta_2}\), \(\alpha_2 + \alpha_4 = -\sqrt{-\theta_2}\), \(\alpha_1 + \alpha_4 = \sqrt{-\theta_3}\), \(\alpha_2 + \alpha_3 = -\sqrt{-\theta_3}\).</p>
<p>The product \((\alpha_1 + \alpha_2)(\alpha_1 + \alpha_3)(\alpha_1 + \alpha_4) = \alpha_1^2(\alpha_1 + \alpha_2 + \alpha_3 + \alpha_4) + s_3 = -q\), so the choice of two of the square roots determines the third. Adding the three equations with \(\alpha_1\) and using \(\alpha_1 + \alpha_2 + \alpha_3 + \alpha_4 = 0\) gives \(2\alpha_1\); the other roots are found the same way.</p>` }
  ]);
})();
