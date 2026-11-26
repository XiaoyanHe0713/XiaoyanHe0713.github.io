/* §7.3 Ring Homomorphisms and Quotient Rings */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c7', {
    id: 's7-3', num: '7.3', title: 'Ring Homomorphisms and Quotient Rings', page: 239,
    blurb: 'Homomorphisms, kernels, ideals as exactly the subsets you can set to zero, quotient rings, and the isomorphism theorems.',
    html: String.raw`
<p class="lede">A ring homomorphism respects both operations. Its kernel turns out to be more than a subring: it swallows every product with an element of the ring. That absorbing property is exactly what is needed to multiply cosets, so ideals do for rings what normal subgroups do for groups, and the quotient ring \(R/I\) is \(R\) with the elements of \(I\) set equal to zero.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: an ideal is a set you may consistently call zero">
<p>Suppose you decide to treat every element of a subset \(I \subseteq R\) as \(0\). For the arithmetic to stay consistent, \(I\) must behave the way \(0\) does:</p>
<ul>
<li>\(0 + 0 = 0\) and \(-0 = 0\), so \(I\) must be closed under addition and negatives: an additive subgroup;</li>
<li>\(r \cdot 0 = 0 \cdot r = 0\) for <em>every</em> \(r\), so \(I\) must contain \(ra\) and \(ar\) for all \(a \in I\) and all \(r \in R\).</li>
</ul>
<p>The second condition is the new one, and it is the definition of an ideal. The quotient \(R/I\) is what the arithmetic of \(R\) looks like after the decision. \(\Z/n\Z\) is \(\Z\) with \(n = 0\). The quotient of \(\R[x]\) by the multiples of \(x^2 + 1\) is \(\R[x]\) with \(x^2 = -1\), which is \(\C\).</p>
</div>
<div class="scroll-x"><table class="tbl">
<tr><th>Groups (Chapter 3)</th><th>Rings</th></tr>
<tr><td>homomorphism: respects the one operation</td><td>ring homomorphism: respects \(+\) and \(\times\)</td></tr>
<tr><td>kernel \(\{g : \varphi(g) = 1\}\), a normal subgroup</td><td>kernel \(\{r : \varphi(r) = 0\}\), an ideal</td></tr>
<tr><td>cosets \(gN\) multiply consistently exactly when \(N \nsub G\)</td><td>cosets \(r + I\) multiply consistently exactly when \(I\) is an ideal</td></tr>
<tr><td>\(G/\ker\varphi \cong \varphi(G)\)</td><td>\(R/\ker\varphi \cong \varphi(R)\)</td></tr>
<tr><td>subgroups of \(G/N\) are the subgroups of \(G\) containing \(N\)</td><td>ideals of \(R/I\) are the ideals of \(R\) containing \(I\)</td></tr>
</table></div>

<h2>Homomorphisms and kernels</h2>
<div class="def" data-label="Definition: ring homomorphism">
<p>Let \(R\) and \(S\) be rings. A <b>ring homomorphism</b> is a map \(\varphi : R \to S\) satisfying \(\varphi(a + b) = \varphi(a) + \varphi(b)\) and \(\varphi(ab) = \varphi(a)\varphi(b)\) for all \(a, b \in R\). Its <b>kernel</b> is \(\ker\varphi = \{r \in R : \varphi(r) = 0_S\}\). A bijective ring homomorphism is an <b>isomorphism</b>, and one writes \(R \cong S\).</p>
</div>
<div class="eg" data-label="Examples">
<p>Reduction \(\Z \to \Z/n\Z\), \(a \mapsto \bar a\), is a ring homomorphism with kernel \(n\Z\). Evaluation \(\Q[x] \to \Q\), \(p(x) \mapsto p(0)\), is a ring homomorphism whose kernel is the set of polynomials with constant term \(0\). But \(\varphi_n : \Z \to \Z\), \(x \mapsto nx\), respects addition and not multiplication: \(\varphi_n(xy) = nxy\) while \(\varphi_n(x)\varphi_n(y) = n^2 xy\). It is a ring homomorphism only for \(n = 0\) and \(n = 1\).</p>
</div>
<div class="thm" data-label="Proposition 5">
<p>Let \(R\) and \(S\) be rings and let \(\varphi : R \to S\) be a homomorphism. (1) The image of \(\varphi\) is a subring of \(S\). (2) The kernel of \(\varphi\) is a subring of \(R\). Furthermore, if \(\alpha \in \ker\varphi\) then \(r\alpha\) and \(\alpha r \in \ker\varphi\) for every \(r \in R\).</p>
</div>
<div class="warn" data-label="Pitfall: a homomorphism need not send 1 to 1">
<p>The book's definition asks nothing about identities. The map \(\Z/2\Z \to \Z/6\Z\), \(\bar a \mapsto \overline{3a}\), is a ring homomorphism, because \(\bar 3 \cdot \bar 3 = \bar 3\) in \(\Z/6\Z\), and it sends \(\bar 1\) to \(\bar 3\). What is automatic is everything about addition: \(\varphi(0) = 0\), \(\varphi(-a) = -\varphi(a)\), and \(\varphi\) is injective exactly when \(\ker\varphi = 0\).</p>
</div>

<h2>From kernels to ideals to quotient rings</h2>
<div class="idea" data-label="The computation that produces the definition">
<p>Let \(I\) be an additive subgroup of \(R\). The cosets \(r + I\) already form an abelian group. We want \((r + I)(s + I) = rs + I\). Replace the representatives by \(r + \alpha\) and \(s + \beta\) with \(\alpha, \beta \in I\):</p>
\[(r + \alpha)(s + \beta) = rs + (\alpha s + r\beta + \alpha\beta) .\]
<p>The product of cosets is well defined exactly when the error term \(\alpha s + r\beta + \alpha\beta\) always lies in \(I\). Taking \(r = s = 0\) shows \(I\) must be closed under multiplication; taking \(\alpha = 0\), then \(\beta = 0\), shows \(r\beta \in I\) and \(\alpha s \in I\) for all \(r, s \in R\). Conversely those conditions put all three terms in \(I\). Nothing else is needed.</p>
<p>A mere subring fails. \(\Z\) is a subring of \(\Q\), and \(\tfrac12 + \Z = \tfrac32 + \Z\), but \(\tfrac12 \cdot \tfrac12 = \tfrac14\) and \(\tfrac32 \cdot \tfrac12 = \tfrac34\) lie in different cosets of \(\Z\). So \(\Q/\Z\) is a group and not a ring.</p>
</div>
<div class="def" data-label="Definition: ideal">
<p>Let \(R\) be a ring and \(I\) a subset of \(R\). Write \(rI = \{ra : a \in I\}\) and \(Ir = \{ar : a \in I\}\). \(I\) is a <b>left ideal</b> of \(R\) if it is a subring and \(rI \subseteq I\) for all \(r \in R\); a <b>right ideal</b> if it is a subring and \(Ir \subseteq I\) for all \(r \in R\); an <b>ideal</b> (or two-sided ideal) if it is both. In a commutative ring the three notions coincide.</p>
</div>
<div class="thm" data-label="Proposition 6 and Theorem 7">
<p><b>Quotient ring.</b> Let \(I\) be an ideal of \(R\). Then the additive quotient group \(R/I\) is a ring under \((r + I) + (s + I) = (r + s) + I\) and \((r + I) \times (s + I) = (rs) + I\). Conversely, if \(I\) is any subgroup such that these operations are well defined, then \(I\) is an ideal of \(R\).</p>
<p><b>First Isomorphism Theorem for Rings.</b> If \(\varphi : R \to S\) is a homomorphism of rings, then \(\ker\varphi\) is an ideal of \(R\), the image of \(\varphi\) is a subring of \(S\), and \(R/\ker\varphi \cong \varphi(R)\) as rings. If \(I\) is any ideal of \(R\), the <b>natural projection</b> \(R \to R/I\), \(r \mapsto r + I\), is a surjective ring homomorphism with kernel \(I\). So the ideals of \(R\) are exactly the kernels of ring homomorphisms out of \(R\).</p>
</div>
<div class="idea" data-label="How to use it: to identify a quotient, find a map">
<p>You almost never study \(R/I\) by staring at cosets. You look for a surjective homomorphism \(\varphi : R \to S\) onto a ring you know, with kernel exactly \(I\); then \(R/I \cong S\). Evaluation at \(0\) is a surjection \(\Z[x] \to \Z\) whose kernel \(I\) is the set of polynomials with zero constant term, so \(\Z[x]/I \cong \Z\). Following it with reduction mod \(2\) gives a surjection \(\Z[x] \to \Z/2\Z\) whose kernel is the set of polynomials with even constant term, so that quotient has just two elements. Evaluation at a point \(c\) shows that functions modulo "those vanishing at \(c\)" are just the possible values at \(c\).</p>
</div>
<div class="eg" data-label="Example: a quotient with a nilpotent element">
<p>In \(\Z[x]\) let \(I\) be the set of polynomials all of whose terms have degree at least \(2\), together with \(0\). It is an ideal. Two polynomials lie in the same coset exactly when they have the same constant and first-degree terms, so every coset is \(\overline{a + bx}\) for unique \(a, b \in \Z\). Multiply as usual and discard the terms of degree at least \(2\):</p>
\[\overline{1 + 3x} \cdot \overline{-4 + 5x} = \overline{-4 - 7x + 15x^2} = \overline{-4 - 7x} .\]
<p>Here \(\bar x \ne \bar 0\) but \(\bar x \cdot \bar x = \overline{x^2} = \bar 0\). A quotient of an integral domain can have zero divisors. Which ideals avoid this is the subject of <a href="#s7-4">§7.4</a>.</p>
</div>

<h2>The other isomorphism theorems, and arithmetic of ideals</h2>
<div class="thm" data-label="Theorem 8 (Second, Third and Fourth Isomorphism Theorems)">
<p>Let \(R\) be a ring.</p>
<ol>
<li>Let \(A\) be a subring and \(B\) an ideal of \(R\). Then \(A + B = \{a + b : a \in A,\ b \in B\}\) is a subring of \(R\), \(A \cap B\) is an ideal of \(A\), and \((A + B)/B \cong A/(A \cap B)\).</li>
<li>Let \(I \subseteq J\) be ideals of \(R\). Then \(J/I\) is an ideal of \(R/I\) and \((R/I)/(J/I) \cong R/J\).</li>
<li>Let \(I\) be an ideal of \(R\). The correspondence \(A \leftrightarrow A/I\) is an inclusion-preserving bijection between the subrings \(A\) of \(R\) that contain \(I\) and the subrings of \(R/I\). Furthermore \(A\) is an ideal of \(R\) if and only if \(A/I\) is an ideal of \(R/I\).</li>
</ol>
</div>
<div class="idea" data-label="Why it is true, and the part you will use">
<p>Each statement is already true for the additive groups by Chapter 3 (<a href="#s3-3">§3.3</a>). The same maps, such as \(r + I \mapsto r + J\), respect multiplication because multiplication of cosets is computed on representatives. So each part needs one extra line.</p>
<p>The part used constantly is (3): <b>the ideals of \(R/I\) are the ideals of \(R\) that contain \(I\)</b>. For \(\Z/12\Z\) these are \(\Z, 2\Z, 3\Z, 4\Z, 6\Z, 12\Z\), one for each divisor of \(12\).</p>
</div>
<div class="def" data-label="Definition: sum and product of ideals">
<p>Let \(I\) and \(J\) be ideals of \(R\). Their <b>sum</b> is \(I + J = \{a + b : a \in I,\ b \in J\}\). Their <b>product</b> \(IJ\) is the set of all <em>finite sums</em> of elements \(ab\) with \(a \in I\), \(b \in J\). For \(n \ge 1\), \(I^n\) is the set of finite sums of products \(a_1 a_2 \cdots a_n\) with all \(a_i \in I\). Then \(I + J\) is the smallest ideal containing \(I\) and \(J\), and \(IJ\) is an ideal contained in \(I \cap J\).</p>
</div>
<div class="eg" data-label="Example: ideal arithmetic in the integers is gcd and lcm">
<p>\(6\Z + 10\Z = 2\Z\): every \(6x + 10y\) is even, and \(2 = 6 \cdot 2 + 10 \cdot (-1)\). Also \((6\Z)(10\Z) = 60\Z\), while \(6\Z \cap 10\Z = 30\Z\). In general \(m\Z + n\Z = \gcd(m, n)\Z\), \(m\Z \cap n\Z = \lcm(m, n)\Z\) and \((m\Z)(n\Z) = mn\Z\). The product can be strictly smaller than the intersection. They agree when \(\gcd(m, n) = 1\), and that is the seed of the Chinese Remainder Theorem (<a href="#s7-6">§7.6</a>).</p>
</div>
<div class="eg" data-label="Example: a homomorphism that shows an equation has no solutions">
<p>Reduction mod \(4\) is a ring homomorphism, so an integer solution of \(x^2 + y^2 = 3z^2\) gives a solution in \(\Z/4\Z\). Squares mod \(4\) are \(\bar 0\) or \(\bar 1\). If \(z\) were odd the right side would be \(\bar 3\), which is not a sum of two squares; so \(z\) is even, the right side is \(\bar 0\), and then \(x\) and \(y\) are even too. But a nonzero solution can be divided by the common factor of \(x, y, z\) until they are not all even. So the only integer solution is \(x = y = z = 0\).</p>
</div>

<h2>See it</h2>
<p>The figure does arithmetic in a quotient of a polynomial ring: multiply two classes as polynomials, then use the relation to reduce. In the quotient of \(\R[x]\) by the multiples of \(x^2 + 1\), the class of \(x\) squares to \(-1\), and the rule you see is multiplication of complex numbers.</p>
<div class="demo" data-demo="quotring" data-ring="complex"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Is \(\Z\) an ideal of \(\Q\)? What are all the ideals of \(\Q\)?</summary><div class="sol">
<p>\(\Z\) is a subring of \(\Q\) and not an ideal: \(1 \in \Z\) but \(\tfrac12 \cdot 1 \notin \Z\). If an ideal \(I\) of \(\Q\) contains some \(a \ne 0\), then it contains \(r = (ra^{-1})a\) for every \(r \in \Q\). So the only ideals of \(\Q\) are \(0\) and \(\Q\), and the same argument works in any field.</p>
</div></details>
<details class="ex"><summary>Let \(\varphi : \Z[x] \to \Z/5\Z\) send \(p(x)\) to \(\overline{p(0)}\). Describe the kernel and the quotient.</summary><div class="sol">
<p>\(\varphi\) is evaluation at \(0\) followed by reduction mod \(5\), a composite of ring homomorphisms, and it is surjective (use constants). Its kernel is the set of polynomials whose constant term is divisible by \(5\). By the First Isomorphism Theorem, \(\Z[x]/\ker\varphi \cong \Z/5\Z\).</p>
</div></details>
<details class="ex"><summary>Find all ring homomorphisms \(\Z \to \Z/6\Z\).</summary><div class="sol">
<p>An additive homomorphism from \(\Z\) is \(n \mapsto ne\) with \(e = \varphi(1)\). It respects multiplication exactly when \(mne = (me)(ne) = mne^2\) for all \(m, n\), that is, when \(e^2 = e\). In \(\Z/6\Z\) this holds for \(e = \bar 0, \bar 1, \bar 3, \bar 4\). So there are four ring homomorphisms, and only one of them sends \(1\) to \(1\).</p>
</div></details>
<details class="ex"><summary>In \(M_2(\R)\), let \(L\) be the set of matrices whose second column is zero. Is \(L\) a left ideal? A right ideal?</summary><div class="sol">
<p>A left ideal and not a right ideal. The columns of \(TA\) are \(T\) applied to the columns of \(A\), so a zero column stays zero under left multiplication. But \(\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}\) leaves \(L\). In a noncommutative ring you must say which side.</p>
</div></details>
<details class="ex"><summary>Every additive subgroup of \(R\) gives a quotient group. Why does multiplying cosets need more?</summary><div class="sol">
<p>\((R, +)\) is abelian, so every subgroup is normal and addition of cosets is always well defined. For multiplication, changing representatives changes \(rs\) by \(\alpha s + r\beta + \alpha\beta\) with \(\alpha, \beta \in I\). These land in \(I\) for all choices exactly when \(I\) absorbs multiplication by \(R\) on both sides.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>Ideal = kernel = something you may set to zero: an additive subgroup that absorbs multiplication by <em>all</em> of \(R\), on both sides. To compute in \(R/I\), compute in \(R\) and discard elements of \(I\). To identify \(R/I\), build a surjective homomorphism with kernel \(I\) and quote the First Isomorphism Theorem. The ideals of \(R/I\) are the ideals of \(R\) containing \(I\).</p>
</div>`
  });

  DF.detail('s7-3', [
    { k: 'def', t: 'Ring homomorphism; kernel; isomorphism', h: String.raw`
<p>Let \(R\) and \(S\) be rings.</p>
<p>(1) A <b>ring homomorphism</b> is a map \(\varphi : R \to S\) satisfying</p>
<ol>
<li>\(\varphi(a + b) = \varphi(a) + \varphi(b)\) for all \(a, b \in R\) (so \(\varphi\) is a group homomorphism on the additive groups), and</li>
<li>\(\varphi(ab) = \varphi(a)\varphi(b)\) for all \(a, b \in R\).</li>
</ol>
<p>(2) The <b>kernel</b> of the ring homomorphism \(\varphi\), denoted \(\ker\varphi\), is the set of elements of \(R\) that map to \(0\) in \(S\) (the kernel of \(\varphi\) viewed as a homomorphism of additive groups).</p>
<p>(3) A bijective ring homomorphism is called an <b>isomorphism</b>. If one exists, \(R\) and \(S\) are isomorphic, written \(R \cong S\).</p>
<p>Nothing is required of \(\varphi(1)\), even when \(R\) and \(S\) both have an identity.</p>` },
    { k: 'ex', t: String.raw`Three maps: parity, multiplication by \(n\), evaluation at \(0\)`, h: String.raw`
<p>(1) The map \(\varphi : \Z \to \Z/2\Z\) sending an even integer to \(\bar 0\) and an odd integer to \(\bar 1\) is a ring homomorphism: the parity of a sum and of a product is determined by the parities of the terms. Its kernel is the set of even integers, and the fiber above \(\bar 1\) is the set of odd integers.</p>
<p>(2) For \(n \in \Z\) the maps \(\varphi_n : \Z \to \Z\), \(\varphi_n(x) = nx\), are in general <em>not</em> ring homomorphisms: \(\varphi_n(xy) = nxy\) whereas \(\varphi_n(x)\varphi_n(y) = n^2 xy\). So \(\varphi_n\) is a ring homomorphism only when \(n^2 = n\), i.e. \(n = 0, 1\) (the zero and identity homomorphisms). Each \(\varphi_n\) is a homomorphism of the additive groups, so both operations must be checked.</p>
<p>(3) The map \(\varphi : \Q[x] \to \Q\), \(\varphi(p(x)) = p(0)\), which sends a polynomial to its constant term, is a ring homomorphism. The fiber above \(a \in \Q\) is the set of polynomials with constant term \(a\); the kernel is the set of polynomials with constant term \(0\).</p>` },
    { k: 'prop', n: 'Proposition 5', t: 'The image is a subring; the kernel is a subring that absorbs multiplication', h: String.raw`
<p>Let \(R\) and \(S\) be rings and let \(\varphi : R \to S\) be a homomorphism.</p>
<ol>
<li>The image of \(\varphi\) is a subring of \(S\).</li>
<li>The kernel of \(\varphi\) is a subring of \(R\). Furthermore, if \(\alpha \in \ker\varphi\) then \(r\alpha\) and \(\alpha r \in \ker\varphi\) for every \(r \in R\), i.e., \(\ker\varphi\) is closed under multiplication by elements from \(R\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p><span class="step">(1)</span> If \(s_1 = \varphi(r_1)\) and \(s_2 = \varphi(r_2)\) lie in the image, then \(s_1 - s_2 = \varphi(r_1 - r_2)\) and \(s_1 s_2 = \varphi(r_1 r_2)\) do too. The image is nonempty and closed under subtraction and multiplication, hence a subring.</p>
<p><span class="step">(2)</span> If \(\alpha, \beta \in \ker\varphi\) then \(\varphi(\alpha - \beta) = 0 - 0 = 0\) and \(\varphi(\alpha\beta) = 0 \cdot 0 = 0\), so \(\ker\varphi\) is a subring. For any \(r \in R\), \(\varphi(r\alpha) = \varphi(r)\varphi(\alpha) = \varphi(r)0 = 0\) and \(\varphi(\alpha r) = \varphi(\alpha)\varphi(r) = 0\varphi(r) = 0\), so \(r\alpha, \alpha r \in \ker\varphi\).</p>` },
    { k: 'def', t: 'Left ideal; right ideal; ideal', h: String.raw`
<p>Let \(R\) be a ring, let \(I\) be a subset of \(R\) and let \(r \in R\).</p>
<p>(1) \(rI = \{ra : a \in I\}\) and \(Ir = \{ar : a \in I\}\).</p>
<p>(2) A subset \(I\) of \(R\) is a <b>left ideal</b> of \(R\) if (i) \(I\) is a subring of \(R\), and (ii) \(I\) is closed under left multiplication by elements from \(R\), i.e., \(rI \subseteq I\) for all \(r \in R\). Similarly \(I\) is a <b>right ideal</b> if (i) holds and \(Ir \subseteq I\) for all \(r \in R\).</p>
<p>(3) A subset \(I\) that is both a left ideal and a right ideal is called an <b>ideal</b> (or, for added emphasis, a <b>two-sided ideal</b>) of \(R\).</p>
<p>For commutative rings the notions of left, right and two-sided ideal coincide.</p>` },
    { k: 'rem', t: 'How to check that a subset is an ideal', h: String.raw`
<p>To prove a subset \(I\) of a ring \(R\) is an ideal, show that \(I\) is nonempty, closed under subtraction, and closed under multiplication by <em>all</em> the elements of \(R\) on both sides (not just by elements of \(I\)). If \(R\) has a \(1\), then \((-1)a = -a\), so it suffices that \(I\) is nonempty, closed under addition, and closed under multiplication by all the elements of \(R\).</p>
<p>The last part of Proposition 5 says that the kernel of any ring homomorphism is an ideal.</p>` },
    { k: 'prop', n: 'Proposition 6', t: String.raw`The cosets of \(I\) form a ring exactly when \(I\) is an ideal`, h: String.raw`
<p>Let \(R\) be a ring and let \(I\) be an ideal of \(R\). Then the (additive) quotient group \(R/I\) is a ring under the binary operations</p>
\[(r + I) + (s + I) = (r + s) + I \qquad \text{and} \qquad (r + I) \times (s + I) = (rs) + I\]
<p>for all \(r, s \in R\). Conversely, if \(I\) is any subgroup such that the above operations are well defined, then \(I\) is an ideal of \(R\).</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Addition.</span> \((R, +)\) is abelian, so the subgroup \(I\) is normal and \(R/I\) is an abelian group under addition of cosets.</p>
<p><span class="step">Multiplication is well defined exactly for ideals.</span> Other representatives of \(r + I\) and \(s + I\) are \(r + \alpha\) and \(s + \beta\) with \(\alpha, \beta \in I\), and \((r + \alpha)(s + \beta) = rs + (\alpha s + r\beta + \alpha\beta)\). The product coset is independent of the choices if and only if \(\alpha s + r\beta + \alpha\beta \in I\) for all \(r, s \in R\) and \(\alpha, \beta \in I\). Taking \(r = s = 0\) gives \(\alpha\beta \in I\); taking \(\alpha = 0\) gives \(r\beta \in I\); taking \(\beta = 0\) gives \(\alpha s \in I\). So \(I\) is a subring closed under left and right multiplication by \(R\): an ideal. Conversely, for an ideal all three terms lie in \(I\).</p>
<p><span class="step">Ring axioms.</span> Each axiom in \(R/I\) follows from the same axiom in \(R\). For example \((r + I)[(s + I) + (t + I)] = r(s + t) + I = (rs + rt) + I = (r + I)(s + I) + (r + I)(t + I)\).</p>` },
    { k: 'def', t: 'Quotient ring', h: String.raw`
<p>When \(I\) is an ideal of \(R\), the ring \(R/I\) with the operations of Proposition 6 is called the <b>quotient ring</b> of \(R\) by \(I\).</p>` },
    { k: 'thm', n: 'Theorem 7', t: 'The First Isomorphism Theorem for Rings; the natural projection', h: String.raw`
<p>(1) (<b>The First Isomorphism Theorem for Rings</b>) If \(\varphi : R \to S\) is a homomorphism of rings, then the kernel of \(\varphi\) is an ideal of \(R\), the image of \(\varphi\) is a subring of \(S\), and \(R/\ker\varphi\) is isomorphic as a ring to \(\varphi(R)\).</p>
<p>(2) If \(I\) is any ideal of \(R\), then the map</p>
\[R \to R/I \qquad \text{defined by} \qquad r \mapsto r + I\]
<p>is a surjective ring homomorphism with kernel \(I\) (the <b>natural projection</b> of \(R\) onto \(R/I\)). Thus every ideal is the kernel of a ring homomorphism and vice versa.</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">(1)</span> Let \(I = \ker\varphi\); it is an ideal and \(\varphi(R)\) is a subring by Proposition 5. The First Isomorphism Theorem for the additive groups says that \(r + I \mapsto \varphi(r)\) is a well defined bijective additive homomorphism \(R/I \to \varphi(R)\). It is multiplicative: \((r + I)(s + I) = rs + I \mapsto \varphi(rs) = \varphi(r)\varphi(s)\). So it is a ring isomorphism.</p>
<p><span class="step">(2)</span> The map \(\pi : r \mapsto r + I\) is a surjective homomorphism of additive groups with kernel \(I\). It is a ring homomorphism by the definition of multiplication in \(R/I\): \(\pi(rs) = rs + I = (r + I)(s + I) = \pi(r)\pi(s)\).</p>` },
    { k: 'note', t: String.raw`Bar notation for reduction mod \(I\)`, h: String.raw`
<p>As with groups, write \(\bar r = r + I\) for the image of \(r\) in \(R/I\). Then the operations in the quotient ring are simply \(\bar r + \bar s = \overline{r + s}\) and \(\bar r\,\bar s = \overline{rs}\). In this notation \(\bar r = \bar 0\) means \(r \in I\).</p>` },
    { k: 'ex', t: String.raw`Ideals (1), (2): \(0\), \(R\), and the ideals \(n\Z\) of \(\Z\)`, h: String.raw`
<p>(1) In any ring \(R\), the subrings \(R\) and \(\{0\}\) are ideals. An ideal \(I\) is <b>proper</b> if \(I \ne R\). The ideal \(\{0\}\) is called the <b>trivial ideal</b> and is denoted \(0\).</p>
<p>(2) \(n\Z\) is an ideal of \(\Z\) for every \(n \in \Z\), and these are the only ideals of \(\Z\), since they are the only subgroups of \(\Z\). The quotient ring is \(\Z/n\Z\), which is now proved to be a ring. To add or multiply in the quotient, choose representatives, add or multiply them in \(\Z\), and take the coset of the result: in \(\Z/15\Z\), \(\bar 7 + \overline{11} = \overline{18} = \bar 3\) and \(\bar 7 \cdot \overline{11} = \overline{77} = \bar 2\).</p>
<p>The natural projection \(\Z \to \Z/n\Z\) is called <b>reduction mod \(n\)</b>.</p>` },
    { k: 'ex', t: String.raw`Ideals (3): \(\Z[x]\) modulo the polynomials with no terms of degree 0 or 1`, h: String.raw`
<p>Let \(R = \Z[x]\) and let \(I\) be the collection of polynomials whose terms are all of degree at least \(2\), together with the zero polynomial. Then \(I\) is an ideal: it is closed under sums, and the product of such a polynomial with <em>any</em> polynomial again has only terms of degree at least \(2\).</p>
<p>Two polynomials are in the same coset of \(I\) if and only if they have the same constant and first degree terms; for example \(3 + 5x + x^3 + x^5\) and \(3 + 5x - x^4\). A complete set of representatives for \(R/I\) is given by the polynomials \(a + bx\) of degree at most \(1\). Computing with representatives,</p>
\[\begin{aligned} \overline{1 + 3x} + \overline{-4 + 5x} & = \overline{-3 + 8x}, \\ \overline{1 + 3x}\;\overline{-4 + 5x} & = \overline{-4 - 7x + 15x^2} = \overline{-4 - 7x} . \end{aligned}\]
<p>In \(R/I\) we have \(\bar x\,\bar x = \overline{x^2} = \bar 0\), so \(R/I\) has zero divisors even though \(R = \Z[x]\) does not.</p>` },
    { k: 'ex', t: 'Ideals (4), (5): kernels of evaluation maps', h: String.raw`
<p>(4) Let \(A\) be a ring, \(X\) a nonempty set and \(R\) the ring of all functions from \(X\) to \(A\). For each fixed \(c \in X\) the map \(E_c : R \to A\), \(E_c(f) = f(c)\) (<b>evaluation at \(c\)</b>), is a ring homomorphism, because the operations of \(R\) are pointwise. Its kernel is \(\{f \in R : f(c) = 0\}\), and it is surjective (use constant functions). Thus \(R/\ker E_c \cong A\).</p>
<p>Similarly, for the ring \(R\) of all continuous real valued functions on \([0, 1]\) and \(c \in [0, 1]\), evaluation at \(c\) is a surjective ring homomorphism and \(R/\ker E_c \cong \R\). The fiber of \(E_c\) above \(y_0\) is the set of continuous functions whose graph passes through \((c, y_0)\).</p>
<p>(5) The map \(R[x] \to R\), \(p(x) \mapsto p(0)\) (evaluation at \(0\)), is a ring homomorphism whose kernel is the set of polynomials with constant term zero. Composing it with a homomorphism from \(R\) to another ring \(S\) gives a homomorphism \(R[x] \to S\). For example \(\Z[x] \to \Z/2\Z\), \(p(x) \mapsto p(0) \bmod 2\), is surjective with kernel \(\{p(x) \in \Z[x] : p(0) \in 2\Z\}\), the polynomials with even constant term; the other fiber is the coset of polynomials with odd constant term, and the quotient ring is \(\Z/2\Z\).</p>` },
    { k: 'ex', t: 'Ideals (6): matrices with entries in an ideal', h: String.raw`
<p>Fix \(n \ge 2\) and consider the noncommutative ring \(M_n(R)\). If \(J\) is any ideal of \(R\), then \(M_n(J)\), the \(n \times n\) matrices whose entries come from \(J\), is a two-sided ideal of \(M_n(R)\). It is the kernel of the surjective homomorphism \(M_n(R) \to M_n(R/J)\) that reduces each entry mod \(J\). Hence</p>
\[M_n(R)/M_n(J) \cong M_n(R/J) .\]
<p>For instance \(M_3(\Z)/M_3(2\Z) \cong M_3(\Z/2\Z)\). If \(R\) has an identity, then every two-sided ideal of \(M_n(R)\) is of the form \(M_n(J)\) for some two-sided ideal \(J\) of \(R\) (an exercise in the book).</p>` },
    { k: 'ex', t: 'Ideals (7): the augmentation ideal of a group ring', h: String.raw`
<p>Let \(R\) be a commutative ring with \(1\) and let \(G = \{g_1, \dots, g_n\}\) be a finite group. The map \(RG \to R\) defined by</p>
\[\sum_{i=1}^{n} a_i g_i \mapsto \sum_{i=1}^{n} a_i\]
<p>is a surjective ring homomorphism, called the <b>augmentation map</b>. Its kernel, the <b>augmentation ideal</b>, is the set of elements of \(RG\) whose coefficients sum to \(0\); for example \(g_i - g_j\) lies in it for all \(i, j\). The quotient of \(RG\) by the augmentation ideal is isomorphic to \(R\).</p>
<p>Another ideal of \(RG\) is \(\{\sum_{i=1}^{n} a g_i : a \in R\}\), the formal sums whose coefficients are all equal, i.e. the \(R\)-multiples of \(g_1 + \cdots + g_n\).</p>` },
    { k: 'ex', t: 'Ideals (8): one-sided ideals in matrix rings', h: String.raw`
<p>Let \(R\) be a commutative ring with identity \(1 \ne 0\) and let \(n \ge 2\). For each \(j \in \{1, \dots, n\}\) let \(L_j\) be the set of all \(n \times n\) matrices in \(M_n(R)\) with arbitrary entries in the \(j\)th column and zeros in all other columns. Then \(L_j\) is closed under subtraction, and for any \(T \in M_n(R)\) and \(A \in L_j\) the product \(TA\) has zero entries outside the \(j\)th column. So \(L_j\) is a <b>left ideal</b> of \(M_n(R)\).</p>
<p>\(L_j\) is not a right ideal. Let \(E_{pq}\) be the matrix with \(1\) in row \(p\), column \(q\) and zeros elsewhere. Then \(E_{1j} \in L_j\) but \(E_{1j}E_{ji} = E_{1i} \notin L_j\) if \(i \ne j\).</p>
<p>In the same way the set \(R_j\) of matrices with arbitrary entries in the \(j\)th row and zeros in all other rows is a right ideal that is not a left ideal.</p>` },
    { k: 'ex', t: 'The reduction homomorphism and a Diophantine equation', h: String.raw`
<p>Reducing modulo \(n\) is a ring homomorphism \(\Z \to \Z/n\Z\), so an equation among integers remains true in every quotient \(\Z/n\Z\). Consider</p>
\[x^2 + y^2 = 3z^2\]
<p>in integers. If a nonzero solution exists, dividing by common factors gives one in which \(x, y, z\) have no common factor. Read the equation in \(\Z/4\Z\), where the squares are \(\bar 0\) and \(\bar 1\): the left side is \(\bar 0, \bar 1\) or \(\bar 2\) and the right side is \(\bar 0\) or \(\bar 3\). The only possibility is that \(x^2, y^2, z^2\) are all \(\bar 0\), so \(x, y, z\) are all even, a contradiction. Hence the equation has no solutions in nonzero integers.</p>
<p>For each \(n\) the reduced problem is finite. The method has limits: there are equations with solutions modulo every integer but no nonzero integer solutions; the book cites \(3x^3 + 4y^3 + 5z^3 = 0\) (without proof).</p>
<p>Reducing the coefficients of a polynomial modulo a prime \(p\) is likewise a ring homomorphism \(\Z[x] \to (\Z/p\Z)[x]\), used in Chapter 9 of the book to study factorization.</p>` },
    { k: 'thm', n: 'Theorem 8', t: 'The Second, Third and Fourth (Lattice) Isomorphism Theorems for Rings', h: String.raw`
<p>Let \(R\) be a ring.</p>
<p>(1) (<b>The Second Isomorphism Theorem for Rings</b>) Let \(A\) be a subring and let \(B\) be an ideal of \(R\). Then \(A + B = \{a + b : a \in A,\ b \in B\}\) is a subring of \(R\), \(A \cap B\) is an ideal of \(A\) and \((A + B)/B \cong A/(A \cap B)\).</p>
<p>(2) (<b>The Third Isomorphism Theorem for Rings</b>) Let \(I\) and \(J\) be ideals of \(R\) with \(I \subseteq J\). Then \(J/I\) is an ideal of \(R/I\) and \((R/I)/(J/I) \cong R/J\).</p>
<p>(3) (<b>The Fourth or Lattice Isomorphism Theorem for Rings</b>) Let \(I\) be an ideal of \(R\). The correspondence \(A \leftrightarrow A/I\) is an inclusion preserving bijection between the set of subrings \(A\) of \(R\) that contain \(I\) and the set of subrings of \(R/I\). Furthermore, \(A\) (a subring containing \(I\)) is an ideal of \(R\) if and only if \(A/I\) is an ideal of \(R/I\).</p>`, pl: 'Proof idea', p: String.raw`
<p>In each part, the corresponding theorem for groups (<a href="#s3-3">§3.3</a>) gives the isomorphism or correspondence for the additive groups; what remains is to check multiplication, which is immediate from the definition of the product of cosets.</p>
<p><span class="step">(1)</span> \((a + b)(a' + b') = aa' + (ab' + ba' + bb')\) with the bracket in \(B\), so \(A + B\) is a subring; \(A \cap B\) absorbs multiplication by \(A\). The map \(A \to (A + B)/B\), \(a \mapsto a + B\), is a surjective ring homomorphism with kernel \(A \cap B\); apply Theorem 7.</p>
<p><span class="step">(2)</span> The map \(R/I \to R/J\), \(r + I \mapsto r + J\), is well defined because \(I \subseteq J\), surjective, and multiplicative since \((r_1 + I)(r_2 + I) = r_1 r_2 + I \mapsto r_1 r_2 + J = (r_1 + J)(r_2 + J)\). Its kernel is \(J/I\); apply Theorem 7.</p>
<p><span class="step">(3)</span> With \(\pi : R \to R/I\), the maps \(A \mapsto \pi(A)\) and \(C \mapsto \pi^{-1}(C)\) are the inverse bijections of the group theorem, and they carry multiplicatively closed sets to multiplicatively closed sets. If \(A \supseteq I\), then \(ra, ar \in A\) for all \(r, a\) if and only if \((r + I)(a + I)\) and \((a + I)(r + I)\) lie in \(A/I\).</p>` },
    { k: 'ex', t: String.raw`The ideals of \(\Z/12\Z\)`, h: String.raw`
<p>Let \(R = \Z\) and \(I = 12\Z\). The quotient ring \(\bar R = \Z/12\Z\) has ideals</p>
\[\bar R, \quad 2\Z/12\Z, \quad 3\Z/12\Z, \quad 4\Z/12\Z, \quad 6\Z/12\Z, \quad \bar 0 = 12\Z/12\Z,\]
<p>corresponding to the ideals \(\Z, 2\Z, 3\Z, 4\Z, 6\Z, 12\Z\) of \(\Z\) that contain \(12\Z\).</p>` },
    { k: 'def', t: 'Sum, product and powers of ideals', h: String.raw`
<p>Let \(I\) and \(J\) be ideals of \(R\).</p>
<p>(1) The <b>sum</b> of \(I\) and \(J\) is \(I + J = \{a + b : a \in I,\ b \in J\}\).</p>
<p>(2) The <b>product</b> of \(I\) and \(J\), denoted \(IJ\), is the set of all finite sums of elements of the form \(ab\) with \(a \in I\) and \(b \in J\).</p>
<p>(3) For any \(n \ge 1\), the <b>\(n\)th power</b> of \(I\), denoted \(I^n\), is the set of all finite sums of elements of the form \(a_1 a_2 \cdots a_n\) with \(a_i \in I\) for all \(i\). Equivalently \(I^1 = I\) and \(I^n = I I^{n-1}\) for \(n = 2, 3, \dots\).</p>
<p>The sum \(I + J\) is the smallest ideal of \(R\) containing both \(I\) and \(J\), and the product \(IJ\) is an ideal contained in \(I \cap J\) (possibly strictly smaller). The set \(\{ab : a \in I,\ b \in J\}\) of single products is in general not closed under addition, hence not an ideal.</p>` },
    { k: 'ex', t: 'Sums and products of ideals', h: String.raw`
<p>(1) Let \(I = 6\Z\) and \(J = 10\Z\) in \(\Z\). Then \(I + J\) consists of all integers \(6x + 10y\). Each is divisible by \(2\), so \(I + J \subseteq 2\Z\); and \(2 = 6(2) + 10(-1)\) shows \(2\Z \subseteq I + J\). So \(6\Z + 10\Z = 2\Z\). In general \(m\Z + n\Z = d\Z\), where \(d\) is the greatest common divisor of \(m\) and \(n\). The product \(IJ\) consists of all finite sums of elements \((6x)(10y)\), which gives \(60\Z\).</p>
<p>(2) Let \(I\) be the ideal of \(\Z[x]\) consisting of the polynomials with even constant term. Both \(2\) and \(x\) lie in \(I\), so \(4 = 2 \cdot 2\) and \(x^2 = x \cdot x\) lie in \(I^2\), as does their sum \(x^2 + 4\). But \(x^2 + 4\) cannot be written as a single product \(p(x)q(x)\) of two elements of \(I\).</p>`, pl: 'Why x² + 4 is not a single product', p: String.raw`
<p>Suppose \(x^2 + 4 = p(x)q(x)\) with \(p, q \in I\). Degrees add in \(\Z[x]\). If one factor were constant it would be an even integer dividing the leading coefficient \(1\), which is impossible. So \(p = ux + a\) and \(q = vx + b\) with \(a, b\) even. Comparing coefficients: \(uv = 1\), \(ub + va = 0\), \(ab = 4\). Then \(u = v = \pm 1\), so \(b = -a\) and \(-a^2 = 4\), impossible.</p>` }
  ]);
})();
