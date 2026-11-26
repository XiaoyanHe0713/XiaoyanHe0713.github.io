/* §7.6 The Chinese Remainder Theorem */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c7', {
    id: 's7-6', num: '7.6', title: 'The Chinese Remainder Theorem', page: 265,
    blurb: 'Pairwise comaximal ideals: residues can be prescribed independently, and the quotient by their product splits as a direct product.',
    html: String.raw`
<p class="lede">The Chinese Remainder Theorem says when an element of a ring can be recovered from its residues modulo several ideals, and when those residues can be prescribed independently: when the ideals are pairwise comaximal, the ring-theoretic form of "relatively prime". Then \(R/(A_1 \cdots A_k)\) splits as a direct product of the rings \(R/A_i\). Throughout this section rings are commutative with an identity \(1 \ne 0\).</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: two shadows of one element">
<p>The map \(r \mapsto (r + A,\ r + B)\) records two shadows of \(r\): what it looks like when \(A\) is set to zero, and what it looks like when \(B\) is set to zero. Two questions decide everything.</p>
<ul>
<li><b>What is lost?</b> The elements with both shadows zero: \(A \cap B\).</li>
<li><b>Which pairs of shadows occur?</b> All of them, provided \(A + B = R\).</li>
</ul>
<p>The reason is one equation. If \(x + y = 1\) with \(x \in A\) and \(y \in B\), then \(y = 1 - x\) has shadows \((1, 0)\) and \(x\) has shadows \((0, 1)\). These two elements work like coordinate switches: \(r_1 y + r_2 x\) has shadows \((r_1, r_2)\), for any \(r_1, r_2\) you like.</p>
<p>For \(\Z\) with \(A = 3\Z\) and \(B = 5\Z\): the residue of an integer mod \(15\) carries the same information as the pair (residue mod \(3\), residue mod \(5\)). A \(15\)-hour clock is a \(3\)-hour clock and a \(5\)-hour clock running side by side.</p>
</div>

<h2>Products of rings and comaximal ideals</h2>
<div class="def" data-label="Definition: direct product of rings">
<p>The <b>direct product</b> \(R_1 \times R_2\) of two rings is the set of ordered pairs \((r_1, r_2)\) with componentwise operations: \((r_1, r_2) + (s_1, s_2) = (r_1 + s_1, r_2 + s_2)\) and \((r_1, r_2)(s_1, s_2) = (r_1 s_1, r_2 s_2)\). The same definition works for any collection of rings. A map from a ring into a direct product is a ring homomorphism if and only if each of its component maps is.</p>
</div>
<div class="idea" data-label="How to recognize a product ring">
<p>In \(R_1 \times R_2\) the elements \(e_1 = (1, 0)\) and \(e_2 = (0, 1)\) satisfy \(e_1^2 = e_1\), \(e_2^2 = e_2\), \(e_1 e_2 = 0\) and \(e_1 + e_2 = 1\). So a product of two nonzero rings always has zero divisors and is never an integral domain. Conversely, such elements betray a hidden product. In \(\Z/6\Z\): \(\bar 3^2 = \bar 3\), \(\bar 4^2 = \bar 4\), \(\bar 3 \cdot \bar 4 = \bar 0\), \(\bar 3 + \bar 4 = \bar 1\). Under \(\Z/6\Z \cong \Z/2\Z \times \Z/3\Z\) they are exactly \((1, 0)\) and \((0, 1)\).</p>
</div>
<div class="def" data-label="Definition: comaximal ideals">
<p>The ideals \(A\) and \(B\) of the ring \(R\) are <b>comaximal</b> if \(A + B = R\). Since \(R\) has a \(1\), this says that \(x + y = 1\) for some \(x \in A\) and \(y \in B\).</p>
</div>
<div class="idea" data-label="Comaximal is relatively prime, without needing a gcd">
<p>In \(\Z\), \(m\Z + n\Z = \gcd(m, n)\Z\). So \(m\Z\) and \(n\Z\) are comaximal exactly when \(\gcd(m, n) = 1\), and the equation \(x + y = 1\) is the familiar \(ma + nb = 1\). The condition \(A + B = R\) makes sense in any ring, including rings where "greatest common divisor" has no meaning. Two distinct maximal ideals are always comaximal, since \(M_1 + M_2\) is an ideal strictly larger than \(M_1\).</p>
</div>

<h2>The theorem</h2>
<div class="thm" data-label="Theorem 17 (Chinese Remainder Theorem)">
<p>Let \(A_1, A_2, \dots, A_k\) be ideals in \(R\). The map</p>
\[\begin{gathered} R \to R/A_1 \times R/A_2 \times \cdots \times R/A_k \\ r \mapsto (r + A_1, r + A_2, \dots, r + A_k) \end{gathered}\]
<p>is a ring homomorphism with kernel \(A_1 \cap A_2 \cap \cdots \cap A_k\). If for each \(i, j \in \{1, 2, \dots, k\}\) with \(i \ne j\) the ideals \(A_i\) and \(A_j\) are comaximal, then this map is surjective and \(A_1 \cap A_2 \cap \cdots \cap A_k = A_1 A_2 \cdots A_k\), so</p>
\[R/(A_1 A_2 \cdots A_k) = R/(A_1 \cap A_2 \cap \cdots \cap A_k) \cong R/A_1 \times R/A_2 \times \cdots \times R/A_k .\]
</div>
<div class="idea" data-label="Why it is true">
<p>For two ideals the proof is the picture above. The kernel is \(A \cap B\) by definition. Surjectivity: with \(x + y = 1\), the element \(r_2 x + r_1 y\) maps to \((r_1 + A,\ r_2 + B)\). The equality \(A \cap B = AB\): the inclusion \(AB \subseteq A \cap B\) always holds, and if \(c \in A \cap B\) then \(c = c \cdot 1 = cx + cy\), where \(cx \in AB\) (as \(x \in A\), \(c \in B\)) and \(cy \in AB\) (as \(c \in A\), \(y \in B\)). Then quote the First Isomorphism Theorem (<a href="#s7-3/i-theorem-7">Theorem 7</a>).</p>
<p>For \(k\) ideals, induct, using that \(A_1\) is comaximal with the product \(A_2 \cdots A_k\). To see that, multiply out \(1 = (x_2 + y_2) \cdots (x_k + y_k)\) with \(x_i \in A_1\), \(y_i \in A_i\): every term except \(y_2 \cdots y_k\) lies in \(A_1\).</p>
</div>
<div class="eg" data-label="Example: solving two congruences by following the proof">
<p>Find \(r\) with \(r \equiv 2 \pmod{3}\) and \(r \equiv 1 \pmod{5}\). Here \(A = 3\Z\), \(B = 5\Z\), and \(1 = 6 + (-5)\) with \(x = 6 \in A\) and \(y = -5 \in B\). So \(y \equiv 1 \pmod{3}\) and \(y \equiv 0 \pmod{5}\), and \(x\) is the other way round. Take</p>
\[r = r_2 x + r_1 y = 1 \cdot 6 + 2 \cdot (-5) = -4 \equiv 11 \pmod{15} .\]
<p>Check: \(11 = 3 \cdot 3 + 2 = 2 \cdot 5 + 1\). Every other solution differs from \(11\) by an element of \(A \cap B = 15\Z\).</p>
</div>
<div class="warn" data-label="Pitfall: without comaximality only the kernel statement survives">
<p>Take \(A = 4\Z\) and \(B = 6\Z\), so \(A + B = 2\Z\). The map \(\Z \to \Z/4\Z \times \Z/6\Z\) still has kernel \(A \cap B = 12\Z\), so its image has \(12\) elements out of \(24\): it is not surjective. For instance \((\bar 1, \bar 0)\) is not hit, because no integer is both odd and divisible by \(6\). And \(AB = 24\Z \ne 12\Z = A \cap B\). For the same reason \(\Z/4\Z\) is <em>not</em> \(\Z/2\Z \times \Z/2\Z\): the theorem splits \(n\) into relatively prime factors only.</p>
</div>

<h2>Units and Euler's function</h2>
<div class="thm" data-label="Corollary 18">
<p>Let \(n\) be a positive integer and let \(p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_k^{\alpha_k}\) be its factorization into powers of distinct primes. Then</p>
\[\Z/n\Z \cong (\Z/p_1^{\alpha_1}\Z) \times (\Z/p_2^{\alpha_2}\Z) \times \cdots \times (\Z/p_k^{\alpha_k}\Z)\]
<p>as rings, so in particular there is an isomorphism of multiplicative groups</p>
\[(\Z/n\Z)^\times \cong (\Z/p_1^{\alpha_1}\Z)^\times \times (\Z/p_2^{\alpha_2}\Z)^\times \times \cdots \times (\Z/p_k^{\alpha_k}\Z)^\times .\]
</div>
<div class="idea" data-label="What the ring isomorphism adds to the group isomorphism of Chapter 5">
<p>Chapter 5 already showed that \(\Z/mn\Z \cong \Z/m\Z \times \Z/n\Z\) as additive groups when \(\gcd(m, n) = 1\) (<a href="#s5-2">§5.2</a>). The new information is that the same map respects multiplication, so it matches units with units. A tuple is a unit exactly when every coordinate is a unit, so the unit group of a product is the product of the unit groups.</p>
<p>Counting both sides gives \(\varphi(n) = \varphi(p_1^{\alpha_1}) \cdots \varphi(p_k^{\alpha_k})\) for Euler's function, hence \(\varphi(ab) = \varphi(a)\varphi(b)\) whenever \(\gcd(a, b) = 1\). Together with \(\varphi(p^\alpha) = p^{\alpha - 1}(p - 1)\) this computes \(\varphi\) everywhere: \(\varphi(72) = \varphi(8)\varphi(9) = 4 \cdot 6 = 24\).</p>
</div>

<h2>See it</h2>
<p>The walk \(k \mapsto (k \bmod m,\ k \bmod n)\) is the map of the theorem for \(R = \Z\). With \(m = 3\) and \(n = 5\) it visits every cell of the grid once before returning to \((0, 0)\). Change to \(m = 4\) and \(n = 6\): the walk closes up after \(12\) steps and misses half of the cells.</p>
<div class="demo" data-demo="crt" data-m="3" data-n="5"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Solve \(r \equiv 3 \pmod{4}\), \(r \equiv 4 \pmod{9}\).</summary><div class="sol">
<p>\(1 = (-8) + 9\) with \(x = -8 \in 4\Z\) and \(y = 9 \in 9\Z\). So \(y\) is \(1\) mod \(4\) and \(0\) mod \(9\), and \(x\) is \(0\) mod \(4\) and \(1\) mod \(9\). Take \(r = 3y + 4x = 27 - 32 = -5 \equiv 31 \pmod{36}\). Check: \(31 = 7 \cdot 4 + 3 = 3 \cdot 9 + 4\).</p>
</div></details>
<details class="ex"><summary>Which parts of Theorem 17 hold for arbitrary ideals \(A\) and \(B\)?</summary><div class="sol">
<p>The map \(r \mapsto (r + A, r + B)\) is always a ring homomorphism with kernel \(A \cap B\), so \(R/(A \cap B)\) is always isomorphic to a subring of \(R/A \times R/B\). And \(AB \subseteq A \cap B\) always. Surjectivity and \(A \cap B = AB\) are the two conclusions that need \(A + B = R\).</p>
</div></details>
<details class="ex"><summary>Let \(F\) be a field. Show that \((x)\) and \((x - 1)\) are comaximal in \(F[x]\), and identify \(F[x]/(x(x - 1))\).</summary><div class="sol">
<p>\(x - (x - 1) = 1\) with \(x \in (x)\) and \(-(x - 1) \in (x - 1)\), so the ideals are comaximal, and \((x)(x - 1) = (x(x - 1))\). Evaluation at \(0\) and at \(1\) identify \(F[x]/(x)\) and \(F[x]/(x - 1)\) with \(F\). Hence \(F[x]/(x(x - 1)) \cong F \times F\) by \(f \mapsto (f(0), f(1))\): a polynomial modulo \(x(x - 1)\) is known by its two values.</p>
</div></details>
<details class="ex"><summary>How many solutions does \(x^2 = \bar 1\) have in \(\Z/105\Z\)?</summary><div class="sol">
<p>Eight. \(\Z/105\Z \cong \Z/3\Z \times \Z/5\Z \times \Z/7\Z\) as rings, and \(x^2 = 1\) holds exactly when it holds in each coordinate. Each factor is a field in which \(1 \ne -1\), so it has exactly the two solutions \(\pm 1\). The choices are independent, giving \(2 \cdot 2 \cdot 2 = 8\).</p>
</div></details>
<details class="ex"><summary>Compute \(\varphi(360)\).</summary><div class="sol">
<p>\(360 = 2^3 \cdot 3^2 \cdot 5\), so \(\varphi(360) = \varphi(8)\varphi(9)\varphi(5) = 4 \cdot 6 \cdot 4 = 96\), using \(\varphi(p^\alpha) = p^{\alpha - 1}(p - 1)\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>The map \(r \mapsto (r + A_1, \dots, r + A_k)\) always has kernel \(A_1 \cap \cdots \cap A_k\). Pairwise comaximality (\(A_i + A_j = R\)) makes it surjective and makes the intersection equal the product. The engine is one equation \(x + y = 1\), which manufactures elements that are \(1\) in one coordinate and \(0\) in the others. A ring isomorphism restricts to an isomorphism of unit groups.</p>
</div>`
  });

  DF.detail('s7-6', [
    { k: 'note', t: 'Standing assumption', h: String.raw`
<p>Throughout this section, unless otherwise stated, all rings are commutative with an identity \(1 \ne 0\).</p>` },
    { k: 'def', t: 'Direct product of rings', h: String.raw`
<p>Given an arbitrary collection of rings (not necessarily commutative or with identity), their <b>(ring) direct product</b> is their direct product as abelian groups, made into a ring by defining multiplication componentwise. In particular, for two rings \(R_1\) and \(R_2\), \(R_1 \times R_2\) is the set of ordered pairs \((r_1, r_2)\) with \(r_1 \in R_1\), \(r_2 \in R_2\), and</p>
\[(r_1, r_2) + (s_1, s_2) = (r_1 + s_1, r_2 + s_2), \qquad (r_1, r_2)(s_1, s_2) = (r_1 s_1, r_2 s_2) .\]` },
    { k: 'rem', t: 'Homomorphisms into a direct product', h: String.raw`
<p>A map \(\varphi\) from a ring \(R\) into a direct product ring is a homomorphism if and only if the induced maps into each of the components are homomorphisms.</p>`, pl: 'Proof', p: String.raw`
<p>The operations in the product are componentwise, so \(\varphi(a + b) = \varphi(a) + \varphi(b)\) and \(\varphi(ab) = \varphi(a)\varphi(b)\) hold if and only if they hold in every coordinate, which is the statement that each component map preserves sums and products.</p>` },
    { k: 'def', t: 'Comaximal ideals', h: String.raw`
<p>The ideals \(A\) and \(B\) of the ring \(R\) are said to be <b>comaximal</b> if \(A + B = R\).</p>
<p>This generalizes "relatively prime": in \(\Z\), \(n\) and \(m\) are relatively prime if and only if \(nx + my = 1\) has a solution in integers \(x, y\) (stated in Chapter 0 of the book, proved in <a href="#s8-1">§8.1</a>), which is equivalent to \(n\Z + m\Z = \Z\). In general \(n\Z + m\Z = \gcd(m, n)\Z\). Since \(R\) has a \(1\), \(A + B = R\) if and only if \(x + y = 1\) for some \(x \in A\), \(y \in B\).</p>` },
    { k: 'note', t: 'Products of ideals (recalled)', h: String.raw`
<p>The <b>product</b> \(AB\) of the ideals \(A\) and \(B\) of \(R\) is the ideal consisting of all finite sums of elements \(xy\) with \(x \in A\) and \(y \in B\) (<a href="#s7-3">§7.3</a>). If \(A = (a)\) and \(B = (b)\), then \(AB = (ab)\). More generally the product of the ideals \(A_1, A_2, \dots, A_k\) is the ideal of all finite sums of elements \(x_1 x_2 \cdots x_k\) with \(x_i \in A_i\) for all \(i\). If \(A_i = (a_i)\), then \(A_1 \cdots A_k = (a_1 \cdots a_k)\).</p>` },
    { k: 'thm', n: 'Theorem 17', t: 'Chinese Remainder Theorem', h: String.raw`
<p>Let \(A_1, A_2, \dots, A_k\) be ideals in \(R\). The map</p>
\[\begin{gathered} R \to R/A_1 \times R/A_2 \times \cdots \times R/A_k \\ r \mapsto (r + A_1, r + A_2, \dots, r + A_k) \end{gathered}\]
<p>is a ring homomorphism with kernel \(A_1 \cap A_2 \cap \cdots \cap A_k\). If for each \(i, j \in \{1, 2, \dots, k\}\) with \(i \ne j\) the ideals \(A_i\) and \(A_j\) are comaximal, then this map is surjective and \(A_1 \cap A_2 \cap \cdots \cap A_k = A_1 A_2 \cdots A_k\), so</p>
\[R/(A_1 A_2 \cdots A_k) = R/(A_1 \cap A_2 \cap \cdots \cap A_k) \cong R/A_1 \times R/A_2 \times \cdots \times R/A_k .\]`, pl: 'Proof', p: String.raw`
<p><span class="step">Step 1: two ideals, homomorphism and kernel.</span> Let \(A = A_1\), \(B = A_2\) and \(\varphi(r) = (r + A, r + B)\). Each component is a natural projection, so \(\varphi\) is a ring homomorphism. Its kernel is the set of \(r\) lying in \(A\) and in \(B\), i.e. \(A \cap B\).</p>
<p><span class="step">Step 2: surjectivity.</span> Since \(A + B = R\) there are \(x \in A\), \(y \in B\) with \(x + y = 1\). Then \(\varphi(x) = (0, 1)\) and \(\varphi(y) = (1, 0)\), because \(x \in A\) and \(x = 1 - y \in 1 + B\), and symmetrically for \(y\). For an arbitrary element \((r_1 + A, r_2 + B)\),</p>
\[\begin{aligned} \varphi(r_2 x + r_1 y) & = \varphi(r_2)(0, 1) + \varphi(r_1)(1, 0) \\ & = (0, r_2 + B) + (r_1 + A, 0) = (r_1 + A, r_2 + B) . \end{aligned}\]
<p><span class="step">Step 3: \(A \cap B = AB\).</span> \(AB \subseteq A \cap B\) always. If \(c \in A \cap B\), then \(c = c1 = cx + cy \in AB\). By the First Isomorphism Theorem, \(R/AB = R/(A \cap B) \cong R/A \times R/B\).</p>
<p><span class="step">Step 4: induction.</span> Apply the case of two ideals to \(A = A_1\) and \(B = A_2 \cdots A_k\), which requires that these be comaximal. For each \(i \in \{2, \dots, k\}\) choose \(x_i \in A_1\), \(y_i \in A_i\) with \(x_i + y_i = 1\). Since \(x_i + y_i \equiv y_i \pmod{A_1}\), the product \(1 = (x_2 + y_2) \cdots (x_k + y_k)\) lies in \(A_1 + (A_2 \cdots A_k)\). The induction hypothesis applied to \(A_2, \dots, A_k\) then finishes the proof.</p>` },
    { k: 'ex', t: 'The classical case: simultaneous congruences', h: String.raw`
<p>The theorem takes its name from the special case of relatively prime integers \(m\) and \(n\), where it says that</p>
\[\Z/mn\Z \cong (\Z/m\Z) \times (\Z/n\Z) \quad \text{as rings.}\]
<p>(The isomorphism of additive groups was proved in Chapter 5.) In number-theoretic terms: two congruences \(r \equiv a \pmod{m}\), \(r \equiv b \pmod{n}\) with relatively prime moduli can always be solved, and the solution is unique modulo \(mn\).</p>
<p>The proof gives a method. Write \(1 = x + y\) with \(x \in m\Z\), \(y \in n\Z\) (the Euclidean Algorithm does this, <a href="#s8-1">§8.1</a>); then \(r = bx + ay\) is a solution. For \(r \equiv 2 \pmod{3}\), \(r \equiv 1 \pmod{5}\): \(1 = 6 + (-5)\), so \(r = 1 \cdot 6 + 2 \cdot (-5) = -4 \equiv 11 \pmod{15}\).</p>` },
    { k: 'ex', t: 'What fails without comaximality', h: String.raw`
<p>For \(A = 4\Z\) and \(B = 6\Z\) in \(\Z\), \(A + B = 2\Z \ne \Z\). The map \(\Z \to \Z/4\Z \times \Z/6\Z\) is a ring homomorphism with kernel \(A \cap B = 12\Z\), as always, but it is not surjective (its image has \(12\) of the \(24\) elements; \((\bar 1, \bar 0)\) is not in it), and \(AB = 24\Z\) is strictly smaller than \(A \cap B\). This example is not in the book; it marks which conclusions of Theorem 17 depend on the hypothesis.</p>` },
    { k: 'rem', t: 'Units of a direct product', h: String.raw`
<p>The units of a direct product of rings are the elements that have a unit in each coordinate: \((R_1 \times \cdots \times R_k)^\times = R_1^\times \times \cdots \times R_k^\times\). An isomorphism of rings restricts to an isomorphism of their groups of units. For relatively prime \(m\) and \(n\), the Chinese Remainder Theorem therefore gives</p>
\[(\Z/mn\Z)^\times \cong (\Z/m\Z)^\times \times (\Z/n\Z)^\times .\]`, pl: 'Proof', p: String.raw`
<p>If \((u_1, \dots, u_k)(v_1, \dots, v_k) = (1, \dots, 1)\) then \(u_i v_i = 1\) for every \(i\), so each \(u_i\) is a unit. Conversely if each \(u_i\) has an inverse \(v_i\), then \((v_1, \dots, v_k)\) is an inverse of \((u_1, \dots, u_k)\). A ring isomorphism \(\psi\) sends \(1\) to \(1\) and so sends an inverse pair \(uv = 1\) to an inverse pair \(\psi(u)\psi(v) = 1\); the same holds for \(\psi^{-1}\).</p>` },
    { k: 'cor', n: 'Corollary 18', t: String.raw`\(\Z/n\Z\) and its group of units split by prime powers`, h: String.raw`
<p>Let \(n\) be a positive integer and let \(p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_k^{\alpha_k}\) be its factorization into powers of distinct primes. Then</p>
\[\Z/n\Z \cong (\Z/p_1^{\alpha_1}\Z) \times (\Z/p_2^{\alpha_2}\Z) \times \cdots \times (\Z/p_k^{\alpha_k}\Z)\]
<p>as rings, so in particular we have the following isomorphism of multiplicative groups:</p>
\[(\Z/n\Z)^\times \cong (\Z/p_1^{\alpha_1}\Z)^\times \times (\Z/p_2^{\alpha_2}\Z)^\times \times \cdots \times (\Z/p_k^{\alpha_k}\Z)^\times .\]`, pl: 'Proof', p: String.raw`
<p>The ideals \(p_i^{\alpha_i}\Z\) are pairwise comaximal, because distinct prime powers are relatively prime, and their product is \((p_1^{\alpha_1} \cdots p_k^{\alpha_k}) = n\Z\). Theorem 17 gives the ring isomorphism. Restricting it to the groups of units, and using that the units of a product are the tuples of units, gives the second isomorphism.</p>` },
    { k: 'rem', t: String.raw`Euler's \(\varphi\)-function is multiplicative`, h: String.raw`
<p>Comparing orders on the two sides of the isomorphism of unit groups in Corollary 18 gives</p>
\[\varphi(n) = \varphi(p_1^{\alpha_1})\varphi(p_2^{\alpha_2}) \cdots \varphi(p_k^{\alpha_k})\]
<p>for the Euler \(\varphi\)-function. Hence \(\varphi\) is a <b>multiplicative function</b>: \(\varphi(ab) = \varphi(a)\varphi(b)\) whenever \(a\) and \(b\) are relatively prime positive integers. On prime powers, \(\varphi(p^\alpha) = p^{\alpha - 1}(p - 1)\), since exactly the \(p^{\alpha - 1}\) multiples of \(p\) among \(1, \dots, p^\alpha\) fail to be prime to \(p\). These two facts give the value of \(\varphi\) on every positive integer.</p>
<p>Corollary 18 is also a step toward decomposing the abelian group \((\Z/n\Z)^\times\) into a direct product of cyclic groups; the book completes this at the end of its §9.5.</p>` }
  ]);
})();
