/* §13.2 Algebraic Extensions */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c13', {
    id: 's13-2', num: '13.2', title: 'Algebraic Extensions', page: 520,
    blurb: 'Minimal polynomials, the degree of an element, the tower law, finite versus algebraic, and composite fields.',
    html: String.raw`
<p class="lede">An element of an extension is algebraic if it satisfies some polynomial equation over the base field. This section attaches to each algebraic element one polynomial, its minimal polynomial, whose degree is the dimension of the field the element generates, and proves the rule that makes degrees computable: in a tower of fields they multiply.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: algebraic means the powers run out of room">
<p>List the powers \(1, \alpha, \alpha^2, \alpha^3, \dots\) and ask whether they are linearly independent over \(F\). If they stay independent forever, \(\alpha\) is <b>transcendental</b>: it behaves like a variable, and \(F(\alpha)\) is a copy of the field of rational functions \(F(x)\), of infinite degree. If not, the first dependence</p>
\[ \alpha^n = -(c_{n-1}\alpha^{n-1} + \cdots + c_1\alpha + c_0), \qquad c_i \in F, \]
<p>is a polynomial equation of smallest possible degree satisfied by \(\alpha\). That equation is the minimal polynomial, the powers before it, \(1, \alpha, \dots, \alpha^{n-1}\), are a basis of \(F(\alpha)\), and \(n\) is at once the degree of the element and the dimension of the field. Linear algebra and polynomial algebra are describing the same thing.</p>
</div>

<h2>The minimal polynomial</h2>
<div class="def" data-label="Definition: algebraic, transcendental">
<p>Let \(K/F\) be an extension. An element \(\alpha \in K\) is <b>algebraic</b> over \(F\) if \(\alpha\) is a root of some nonzero polynomial \(f(x) \in F[x]\); otherwise \(\alpha\) is <b>transcendental</b> over \(F\). The extension \(K/F\) is <b>algebraic</b> if every element of \(K\) is algebraic over \(F\).</p>
</div>
<div class="thm" data-label="Propositions 9 and 11">
<p>Let \(\alpha\) be algebraic over \(F\). There is a unique monic irreducible polynomial \(m_{\alpha,F}(x) \in F[x]\) with \(\alpha\) as a root, the <b>minimal polynomial</b> of \(\alpha\) over \(F\). A polynomial \(f(x) \in F[x]\) has \(\alpha\) as a root if and only if \(m_{\alpha,F}(x)\) divides \(f(x)\) in \(F[x]\). Moreover</p>
\[ F(\alpha) \cong F[x]/(m_{\alpha,F}(x)), \qquad [F(\alpha) : F] = \deg m_{\alpha,F}(x). \]
<p>This common number is called the <b>degree of \(\alpha\)</b> over \(F\).</p>
</div>
<div class="idea" data-label="How to think of it: the generator of all relations">
<p>The polynomials over \(F\) that vanish at \(\alpha\) form an ideal of \(F[x]\), the kernel of "evaluate at \(\alpha\)". Every ideal of \(F[x]\) is principal, and \(m_{\alpha,F}\) is its monic generator. So it divides every relation, and it is irreducible because a factorization \(m = ab\) would give \(a(\alpha)b(\alpha) = 0\) in a field, making a polynomial of smaller degree vanish at \(\alpha\).</p>
<p>In practice: find <em>any</em> monic polynomial over \(F\) with root \(\alpha\) and prove it irreducible over \(F\). Then it is the minimal polynomial and its degree is \([F(\alpha) : F]\). For \(\sqrt[n]{2}\) the polynomial \(x^n - 2\) is irreducible over \(\Q\) by Eisenstein, so \([\Q(\sqrt[n]{2}) : \Q] = n\).</p>
</div>
<div class="warn" data-label="Pitfall: the minimal polynomial depends on the base field">
<p>Over \(\Q\), \(\sqrt{2}\) has minimal polynomial \(x^2 - 2\). Over \(\Q(\sqrt{2})\) or over \(\R\) it has minimal polynomial \(x - \sqrt{2}\). Enlarging the base field can only shrink the minimal polynomial: \(m_{\alpha,L}(x)\) divides \(m_{\alpha,F}(x)\) when \(F \subseteq L\) (Corollary 10). Always say "over what".</p>
</div>

<h2>Finite implies algebraic</h2>
<div class="thm" data-label="Proposition 12 and Corollary 13">
<p>An element \(\alpha\) is algebraic over \(F\) if and only if the simple extension \(F(\alpha)/F\) is finite. If \(\alpha\) lies in an extension of degree \(n\) over \(F\), then \(\alpha\) satisfies a polynomial of degree at most \(n\) over \(F\). In particular every finite extension is algebraic.</p>
</div>
<div class="idea" data-label="The one move: n + 1 vectors in an n-dimensional space">
<p>If \([K : F] = n\), the \(n + 1\) elements \(1, \alpha, \dots, \alpha^n\) of \(K\) must be linearly dependent over \(F\), and a linear dependence among powers of \(\alpha\) <em>is</em> a polynomial with root \(\alpha\). No formula for the polynomial is needed. For example \(\sqrt{2} + \sqrt{3}\) lies in \(\Q(\sqrt{2}, \sqrt{3})\), which has degree \(4\) over \(\Q\) (shown below), so it must be a root of a rational polynomial of degree at most \(4\). Indeed it is a root of \(x^4 - 10x^2 + 1\).</p>
</div>

<h2>Degrees multiply in towers</h2>
<div class="thm" data-label="Theorem 14 (the tower law) and Corollary 15">
<p>Let \(F \subseteq K \subseteq L\) be fields. Then</p>
\[ [L : F] = [L : K]\,[K : F], \]
<p>and if one side is infinite, so is the other. In particular, if \(L/F\) is finite then \([K : F]\) divides \([L : F]\).</p>
</div>
<div class="idea" data-label="Why it is true: coordinates of coordinates">
<p>Choose a basis \(\alpha_1, \dots, \alpha_m\) of \(L\) over \(K\) and a basis \(\beta_1, \dots, \beta_n\) of \(K\) over \(F\). An element of \(L\) has \(m\) coordinates in \(K\), and each of those has \(n\) coordinates in \(F\). So the element is described by an \(m \times n\) table of elements of \(F\): its coefficients on the \(mn\) products \(\alpha_i\beta_j\). Those products are a basis of \(L\) over \(F\). It is the same count as saying that \(\C^m\) is a real vector space of dimension \(2m\).</p>
</div>
<div class="idea" data-label="Why it matters: degrees behave like indices of subgroups">
<p>Corollary 15 is the field-theory twin of <a href="#s3-2/i-theorem-8">Lagrange's Theorem</a>: the degree of an intermediate field divides the total degree, as the order of a subgroup divides the order of the group. It rules things out with no computation. If \(\alpha\) is a root of the irreducible cubic \(x^3 - 3x - 1\), then \(\sqrt{2} \notin \Q(\alpha)\): otherwise \(\Q(\sqrt{2})\), of degree \(2\), would sit inside a field of degree \(3\). Chapter 14 turns this analogy into a theorem.</p>
</div>
<div class="eg" data-label="Example: two square roots give degree 4">
<p>Build the tower \(\Q \subseteq \Q(\sqrt{2}) \subseteq \Q(\sqrt{2}, \sqrt{3})\). The first step has degree \(2\). For the second, \(\sqrt{3}\) is a root of \(x^2 - 3\), so the step has degree \(1\) or \(2\), and it is \(1\) only if \(\sqrt{3} = a + b\sqrt{2}\) with \(a, b \in \Q\). Squaring gives \(3 = a^2 + 2b^2 + 2ab\sqrt{2}\), which forces \(ab = 0\), and then \(\sqrt{3}\) or \(\sqrt{6}\) would be rational. So the total degree is \(2 \cdot 2 = 4\), with basis \(1, \sqrt{2}, \sqrt{3}, \sqrt{6}\): the products of the bases \(\{1, \sqrt{2}\}\) and \(\{1, \sqrt{3}\}\).</p>
</div>
<div class="warn" data-label="Pitfall: degrees over the base field do not simply multiply">
<p>\([F(\alpha, \beta) : F]\) equals \([F(\alpha) : F]\) times the degree of \(\beta\) <em>over \(F(\alpha)\)</em>, and that may be smaller than the degree of \(\beta\) over \(F\). With \(\alpha = \sqrt[6]{2}\) and \(\beta = \sqrt{2} = \alpha^3\), the field \(\Q(\alpha, \beta) = \Q(\alpha)\) has degree \(6\), not \(12\). In general \([F(\alpha, \beta) : F] \le [F(\alpha) : F]\,[F(\beta) : F]\), with equality when the two degrees are relatively prime (Corollary 22).</p>
</div>

<h2>Finitely generated extensions and composites</h2>
<div class="thm" data-label="Theorem 17, Corollaries 18 and 19, Theorem 20">
<p>An extension \(K/F\) is finite if and only if \(K = F(\alpha_1, \dots, \alpha_k)\) for finitely many elements \(\alpha_i\) algebraic over \(F\); if \(\alpha_i\) has degree \(n_i\) over \(F\), then \([K : F] \le n_1n_2 \cdots n_k\). Consequently sums, differences, products and quotients of algebraic elements are algebraic; the elements of any extension \(L/F\) that are algebraic over \(F\) form a subfield of \(L\); and if \(K/F\) and \(L/K\) are algebraic, so is \(L/F\).</p>
</div>
<div class="idea" data-label="What this buys you">
<p>Proving directly that \(\sqrt{2} + \sqrt[3]{5}\) is algebraic means producing a polynomial, which is painful. The theorem makes it free: the number lies in \(\Q(\sqrt{2}, \sqrt[3]{5})\), a field of degree at most \(6\), and everything in a finite extension is algebraic. Counting dimensions replaces the search for an equation.</p>
<p>The converse of "finite implies algebraic" is false. The field \(\ol{\Q}\) of all complex numbers algebraic over \(\Q\) is an algebraic extension of \(\Q\) by definition, but it contains \(\Q(\sqrt[n]{2})\), of degree \(n\), for every \(n\), so \([\ol{\Q} : \Q]\) is infinite. Algebraic says each element satisfies an equation. Finite says finitely many elements generate everything.</p>
</div>
<div class="def" data-label="Definition: composite field">
<p>Let \(K_1\) and \(K_2\) be subfields of a field \(K\). The <b>composite field</b> \(K_1K_2\) is the smallest subfield of \(K\) containing both \(K_1\) and \(K_2\). If both are finite over \(F\), then \([K_1K_2 : F] \le [K_1 : F]\,[K_2 : F]\) (Proposition 21), with equality when the two degrees are relatively prime (Corollary 22). For example \(\Q(\sqrt{2})\,\Q(\sqrt[3]{2}) = \Q(\sqrt[6]{2})\), of degree \(2 \cdot 3\).</p>
</div>

<h2>See it</h2>
<p>The figure shows a tower with a basis for each step and the table of products. Count the entries of the table against the two degrees.</p>
<div class="demo" data-demo="tower"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>What is \([\Q(\sqrt[4]{2}) : \Q(\sqrt{2})]\), and what is the minimal polynomial of \(\sqrt[4]{2}\) over \(\Q(\sqrt{2})\)?</summary><div class="sol">
<p>\(x^4 - 2\) is irreducible over \(\Q\) by Eisenstein, so \([\Q(\sqrt[4]{2}) : \Q] = 4\). Since \(\sqrt{2} = (\sqrt[4]{2})^2\), there is a tower \(\Q \subseteq \Q(\sqrt{2}) \subseteq \Q(\sqrt[4]{2})\), and \(4 = d \cdot 2\) gives \(d = 2\). The polynomial \(x^2 - \sqrt{2}\) has root \(\sqrt[4]{2}\) and degree \(2\), so it is the minimal polynomial. Notice that this <em>proves</em> \(x^2 - \sqrt{2}\) is irreducible over \(\Q(\sqrt{2})\) without a direct argument.</p>
</div></details>
<details class="ex"><summary>Is \(\sqrt[3]{2}\) an element of \(\Q(\sqrt{2}, \sqrt{3})\)?</summary><div class="sol">
<p>No. If it were, \(\Q(\sqrt[3]{2})\) would be an intermediate field of degree \(3\) inside an extension of degree \(4\), and \(3\) does not divide \(4\).</p>
</div></details>
<details class="ex"><summary>True or false: if \(\alpha\) and \(\beta\) both have degree \(2\) over \(\Q\), then \([\Q(\alpha, \beta) : \Q] = 4\).</summary><div class="sol">
<p>False. Take \(\alpha = \sqrt{2}\) and \(\beta = 1 + \sqrt{2}\) (or \(\beta = \sqrt{8}\)): then \(\Q(\alpha, \beta) = \Q(\sqrt{2})\) has degree \(2\). The second step of the tower has the degree of \(\beta\) over \(\Q(\alpha)\), which here is \(1\). The degree is \(4\) exactly when \(\beta \notin \Q(\alpha)\).</p>
</div></details>
<details class="ex"><summary>Find the minimal polynomial of \(1 + \sqrt[3]{2}\) over \(\Q\).</summary><div class="sol">
<p>If \(\gamma = 1 + \sqrt[3]{2}\), then \((\gamma - 1)^3 = 2\), so \(\gamma\) is a root of \(x^3 - 3x^2 + 3x - 3\). This is the minimal polynomial: \(\Q(\gamma) = \Q(\sqrt[3]{2})\) has degree \(3\), so the minimal polynomial of \(\gamma\) has degree \(3\), and a monic cubic with root \(\gamma\) must be it. (Eisenstein at \(3\) confirms irreducibility.)</p>
</div></details>
<details class="ex"><summary>Nobody knows whether \(\pi + e\) or \(\pi e\) is transcendental. Why must at least one of them be?</summary><div class="sol">
<p>Suppose both were algebraic over \(\Q\). Then \(\pi\) is a root of \(x^2 - (\pi + e)x + \pi e = (x - \pi)(x - e)\), a polynomial with coefficients in the field \(\ol{\Q}\) of algebraic numbers, so \(\ol{\Q}(\pi)\) is algebraic over \(\ol{\Q}\), which is algebraic over \(\Q\). By Theorem 20, \(\pi\) would be algebraic over \(\Q\), contradicting the transcendence of \(\pi\). Note that Corollary 18 says nothing in the other direction: a sum of two transcendental numbers can be algebraic, as \(\pi + (-\pi) = 0\) shows.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>\([F(\alpha) : F] = \deg m_{\alpha,F}\): find a monic polynomial with root \(\alpha\) and prove it irreducible over the right field. Degrees multiply in towers, so the degree of an intermediate field divides the total. Finite extensions are exactly the ones generated by finitely many algebraic elements, and every element of a finite extension is algebraic.</p>
</div>`
  });

  DF.detail('s13-2', [
    { k: 'def', t: 'Algebraic and transcendental elements; algebraic extension', h: String.raw`
<p>Let \(F\) be a field and \(K\) an extension of \(F\). The element \(\alpha \in K\) is <b>algebraic</b> over \(F\) if \(\alpha\) is a root of some nonzero polynomial \(f(x) \in F[x]\). If \(\alpha\) is not algebraic over \(F\) (i.e. is not the root of any nonzero polynomial with coefficients in \(F\)) then \(\alpha\) is <b>transcendental</b> over \(F\). The extension \(K/F\) is <b>algebraic</b> if every element of \(K\) is algebraic over \(F\).</p>
<p>If \(\alpha\) is algebraic over \(F\) then it is algebraic over any extension field \(L\) of \(F\): the same polynomial has coefficients in \(L\).</p>` },
    { k: 'prop', n: 'Proposition 9', t: 'Existence and uniqueness of the minimal polynomial', h: String.raw`
<p>Let \(\alpha\) be algebraic over \(F\). Then there is a unique monic irreducible polynomial \(m_{\alpha,F}(x) \in F[x]\) which has \(\alpha\) as a root. A polynomial \(f(x) \in F[x]\) has \(\alpha\) as a root if and only if \(m_{\alpha,F}(x)\) divides \(f(x)\) in \(F[x]\).</p>`, pl: 'Proof', p: String.raw`
<p>Let \(g(x) \in F[x]\) be a polynomial of minimal degree having \(\alpha\) as a root; multiplying by a constant, take \(g\) monic.</p>
<p><span class="step">Irreducible.</span> If \(g(x) = a(x)b(x)\) with \(a, b \in F[x]\) both of degree smaller than \(\deg g\), then \(a(\alpha)b(\alpha) = 0\) in the field \(K\), so \(a(\alpha) = 0\) or \(b(\alpha) = 0\), contradicting the minimality of \(\deg g\).</p>
<p><span class="step">Divides every relation.</span> Let \(f(\alpha) = 0\). Write \(f(x) = q(x)g(x) + r(x)\) with \(\deg r \lt \deg g\) or \(r = 0\). Then \(r(\alpha) = f(\alpha) - q(\alpha)g(\alpha) = 0\), and minimality forces \(r = 0\). So \(g \mid f\). Conversely every multiple of \(g\) vanishes at \(\alpha\).</p>
<p><span class="step">Unique.</span> A monic irreducible polynomial with root \(\alpha\) is divisible by \(g\), hence equals a constant times \(g\), and the constant is \(1\) because both are monic. So \(m_{\alpha,F} = g\).</p>` },
    { k: 'cor', n: 'Corollary 10', t: 'Enlarging the base field: the new minimal polynomial divides the old one', h: String.raw`
<p>If \(L/F\) is an extension of fields and \(\alpha\) is algebraic over both \(F\) and \(L\), then \(m_{\alpha,L}(x)\) divides \(m_{\alpha,F}(x)\) in \(L[x]\).</p>`, pl: 'Proof', p: String.raw`
<p>\(m_{\alpha,F}(x)\) is a polynomial in \(L[x]\) having \(\alpha\) as a root. Apply the second statement of Proposition 9 with \(L\) as the base field.</p>` },
    { k: 'def', t: 'Minimal polynomial; degree of an element', h: String.raw`
<p>The polynomial \(m_{\alpha,F}(x)\) (or just \(m_\alpha(x)\) if the field \(F\) is understood) of Proposition 9 is the <b>minimal polynomial</b> for \(\alpha\) over \(F\). The <b>degree of \(\alpha\)</b> is the degree of \(m_\alpha(x)\).</p>
<p>By Proposition 9, a monic polynomial over \(F\) with \(\alpha\) as a root is the minimal polynomial of \(\alpha\) over \(F\) if and only if it is irreducible over \(F\).</p>` },
    { k: 'prop', n: 'Proposition 11', t: String.raw`\(F(\alpha) \cong F[x]/(m_\alpha(x))\) and \([F(\alpha) : F] = \deg m_\alpha(x)\)`, h: String.raw`
<p>Let \(\alpha\) be algebraic over the field \(F\) and let \(F(\alpha)\) be the field generated by \(\alpha\) over \(F\). Then</p>
\[ F(\alpha) \cong F[x]/(m_\alpha(x)), \]
<p>so that in particular</p>
\[ [F(\alpha) : F] = \deg m_\alpha(x) = \deg \alpha, \]
<p>i.e. the degree of \(\alpha\) over \(F\) is the degree of the extension it generates over \(F\).</p>`, pl: 'Proof', p: String.raw`
<p>Apply <a href="#s13-1/i-theorem-6">Theorem 6</a> to the irreducible polynomial \(m_\alpha(x)\) and its root \(\alpha\); the degree is then given by <a href="#s13-1/i-theorem-4">Theorem 4</a>.</p>` },
    { k: 'ex', t: 'Examples (1)–(5): minimal polynomials', h: String.raw`
<p>(1) The minimal polynomial of \(\sqrt{2}\) over \(\Q\) is \(x^2 - 2\); \(\sqrt{2}\) has degree \(2\) and \([\Q(\sqrt{2}) : \Q] = 2\).</p>
<p>(2) The minimal polynomial of \(\sqrt[3]{2}\) over \(\Q\) is \(x^3 - 2\); \([\Q(\sqrt[3]{2}) : \Q] = 3\).</p>
<p>(3) For any \(n \gt 1\), \(x^n - 2\) is irreducible over \(\Q\) by Eisenstein's Criterion. Its positive real root \(\sqrt[n]{2}\) has degree \(n\): \([\Q(\sqrt[n]{2}) : \Q] = n\).</p>
<p>(4) Over \(\R\) the same number \(\sqrt[n]{2}\) has minimal polynomial \(x - \sqrt[n]{2}\) and degree \(1\). The base field matters.</p>
<p>(5) \(p(x) = x^3 - 3x - 1\) is irreducible over \(\Q\): it is a cubic with no rational root (the only candidates are \(\pm 1\)). So \([\Q(\alpha) : \Q] = 3\) for any root \(\alpha\). (There is one real root between \(0\) and \(2\); it reappears in §13.3 as \(2\cos 20^\circ\).)</p>` },
    { k: 'prop', n: 'Proposition 12', t: String.raw`Algebraic if and only if \(F(\alpha)/F\) is finite`, h: String.raw`
<p>The element \(\alpha\) is algebraic over \(F\) if and only if the simple extension \(F(\alpha)/F\) is finite. More precisely, if \(\alpha\) is an element of an extension of degree \(n\) over \(F\) then \(\alpha\) satisfies a polynomial of degree at most \(n\) over \(F\), and if \(\alpha\) satisfies a polynomial of degree \(n\) over \(F\) then the degree of \(F(\alpha)\) over \(F\) is at most \(n\).</p>`, pl: 'Proof', p: String.raw`
<p>If \(\alpha\) is algebraic over \(F\), then \([F(\alpha) : F] = \deg m_\alpha\) is finite by Proposition 11; and if \(\alpha\) satisfies a polynomial of degree \(n\), then \(m_\alpha\) divides it, so \([F(\alpha) : F] \le n\).</p>
<p>Conversely, suppose \(\alpha\) lies in an extension of degree \(n\) over \(F\). The \(n + 1\) elements \(1, \alpha, \alpha^2, \dots, \alpha^n\) are linearly dependent over \(F\): there are \(b_0, \dots, b_n \in F\), not all \(0\), with</p>
\[ b_0 + b_1\alpha + b_2\alpha^2 + \cdots + b_n\alpha^n = 0. \]
<p>So \(\alpha\) is a root of a nonzero polynomial of degree at most \(n\) with coefficients in \(F\).</p>` },
    { k: 'cor', n: 'Corollary 13', t: 'Finite extensions are algebraic', h: String.raw`
<p>If the extension \(K/F\) is finite, then it is algebraic.</p>`, pl: 'Proof', p: String.raw`
<p>If \(\alpha \in K\), then \(F(\alpha)\) is a subspace of the \(F\)-vector space \(K\), so \([F(\alpha) : F] \le [K : F]\) is finite and \(\alpha\) is algebraic over \(F\) by Proposition 12.</p>` },
    { k: 'ex', t: 'Example: quadratic extensions in characteristic not 2', h: String.raw`
<p>Let \(F\) be a field of characteristic \(\ne 2\) and \(K/F\) an extension of degree \(2\). Take \(\alpha \in K\), \(\alpha \notin F\). By Proposition 12, \(\alpha\) satisfies a polynomial of degree at most \(2\) over \(F\), and not of degree \(1\) since \(\alpha \notin F\). So \(m_\alpha(x) = x^2 + bx + c\) with \(b, c \in F\), and \(F \subsetneq F(\alpha) \subseteq K\) forces \(K = F(\alpha)\).</p>
<p>The quadratic formula (valid because \(2 \ne 0\)) gives</p>
\[ \alpha = \frac{-b \pm \sqrt{b^2 - 4c}}{2}, \]
<p>where \(\sqrt{b^2 - 4c}\) denotes a root of \(x^2 - (b^2 - 4c)\) in \(K\); here \(D = b^2 - 4c\) is not a square in \(F\), since \(\alpha \notin F\). Then \(F(\alpha) = F(\sqrt{D})\), because \(\sqrt{D} = \pm(b + 2\alpha)\): each of \(\alpha\) and \(\sqrt{D}\) is expressed through the other.</p>
<p>Conclusion: every extension of degree \(2\) of a field \(F\) of characteristic \(\ne 2\) is of the form \(F(\sqrt{D})\) with \(D \in F\) not a square in \(F\), and conversely every such field is an extension of degree \(2\). These are the <b>quadratic extensions</b> of \(F\).</p>` },
    { k: 'thm', n: 'Theorem 14', t: 'The tower law', h: String.raw`
<p>Let \(F \subseteq K \subseteq L\) be fields. Then</p>
\[ [L : F] = [L : K]\,[K : F], \]
<p>i.e. extension degrees are multiplicative, where if one side of the equation is infinite, the other side is also infinite.</p>`, pl: 'Proof', p: String.raw`
<p>Suppose first \([L : K] = m\) and \([K : F] = n\) are finite. Let \(\alpha_1, \dots, \alpha_m\) be a basis of \(L\) over \(K\) and \(\beta_1, \dots, \beta_n\) a basis of \(K\) over \(F\).</p>
<p><span class="step">The products span.</span> Every \(\ell \in L\) is \(\ell = \sum_i a_i\alpha_i\) with \(a_i \in K\), and each \(a_i = \sum_j b_{ij}\beta_j\) with \(b_{ij} \in F\). Substituting, \(\ell = \sum_{i,j} b_{ij}\,\alpha_i\beta_j\).</p>
<p><span class="step">The products are independent.</span> Suppose \(\sum_{i,j} b_{ij}\,\alpha_i\beta_j = 0\) with \(b_{ij} \in F\). Group it as \(\sum_i \bigl(\sum_j b_{ij}\beta_j\bigr)\alpha_i = 0\). The inner sums lie in \(K\) and the \(\alpha_i\) are independent over \(K\), so \(\sum_j b_{ij}\beta_j = 0\) for each \(i\). The \(\beta_j\) are independent over \(F\), so every \(b_{ij} = 0\).</p>
<p>Hence the \(mn\) elements \(\alpha_i\beta_j\) are a basis of \(L\) over \(F\) and \([L : F] = mn\).</p>
<p><span class="step">Infinite cases.</span> If \([K : F]\) is infinite, then \(L \supseteq K\) contains arbitrarily large sets independent over \(F\). If \([L : K]\) is infinite, then \(L\) contains arbitrarily large sets independent over \(K\), and these are independent over \(F \subseteq K\). Either way \([L : F]\) is infinite. Conversely, if both are finite, the argument above shows \([L : F]\) is finite.</p>` },
    { k: 'cor', n: 'Corollary 15', t: 'The degree of an intermediate field divides the total degree', h: String.raw`
<p>Suppose \(L/F\) is a finite extension and let \(K\) be any subfield of \(L\) containing \(F\), \(F \subseteq K \subseteq L\). Then \([K : F]\) divides \([L : F]\).</p>`, pl: 'Proof', p: String.raw`
<p>By Theorem 14, \([L : F] = [L : K]\,[K : F]\), and all three are positive integers.</p>` },
    { k: 'ex', t: 'Examples: using the tower law', h: String.raw`
<p>(1) Let \(\alpha\) be the real root of \(x^3 - 3x - 1\) between \(0\) and \(2\). Then \(\sqrt{2} \notin \Q(\alpha)\): otherwise \(\Q(\sqrt{2}) \subseteq \Q(\alpha)\) and \(2 = [\Q(\sqrt{2}) : \Q]\) would divide \(3 = [\Q(\alpha) : \Q]\). Proving this directly, by trying to write \(\sqrt{2} = a + b\alpha + c\alpha^2\), would be far harder.</p>
<p>(2) Let \(\sqrt[6]{2}\) be the positive real sixth root of \(2\). Then \([\Q(\sqrt[6]{2}) : \Q] = 6\), and since \((\sqrt[6]{2})^3 = \sqrt{2}\) we have \(\Q(\sqrt{2}) \subseteq \Q(\sqrt[6]{2})\). By the tower law \([\Q(\sqrt[6]{2}) : \Q(\sqrt{2})] = 3\). So the minimal polynomial of \(\sqrt[6]{2}\) over \(\Q(\sqrt{2})\) has degree \(3\), and it must be \(x^3 - \sqrt{2}\). In particular \(x^3 - \sqrt{2}\) is irreducible over \(\Q(\sqrt{2})\), which is not easy to see directly.</p>` },
    { k: 'def', t: 'Finitely generated extension', h: String.raw`
<p>An extension \(K/F\) is <b>finitely generated</b> if there are elements \(\alpha_1, \alpha_2, \dots, \alpha_k\) in \(K\) such that \(K = F(\alpha_1, \alpha_2, \dots, \alpha_k)\).</p>
<p>The generators are not required to be algebraic: \(F(t)\), the field of rational functions in one variable, is finitely generated over \(F\) and of infinite degree.</p>` },
    { k: 'lem', n: 'Lemma 16', t: String.raw`\(F(\alpha, \beta) = (F(\alpha))(\beta)\)`, h: String.raw`
<p>\(F(\alpha, \beta) = (F(\alpha))(\beta)\), i.e. the field generated over \(F\) by \(\alpha\) and \(\beta\) is the field generated by \(\beta\) over the field \(F(\alpha)\) generated by \(\alpha\).</p>`, pl: 'Proof', p: String.raw`
<p>\(F(\alpha, \beta)\) contains \(F\) and \(\alpha\), hence \(F(\alpha)\), and it contains \(\beta\); so it contains \((F(\alpha))(\beta)\) by minimality of the latter. Conversely \((F(\alpha))(\beta)\) contains \(F\), \(\alpha\) and \(\beta\), so it contains \(F(\alpha, \beta)\) by minimality of that field.</p>` },
    { k: 'rem', t: 'Generating a field one element at a time; a basis', h: String.raw`
<p>By the lemma, \(K = F(\alpha_1, \dots, \alpha_k)\) is the top of a tower</p>
\[ F = F_0 \subseteq F_1 \subseteq F_2 \subseteq \cdots \subseteq F_k = K, \qquad F_{i+1} = F_i(\alpha_{i+1}). \]
<p>If each \(\alpha_i\) is algebraic over \(F\) of degree \(n_i\), then \(\alpha_{i+1}\) is algebraic over \(F_i\) of degree at most \(n_{i+1}\) (Corollary 10), with equality if and only if \(m_{\alpha_{i+1},F}\) remains irreducible over \(F_i\). By the tower law \([K : F] = [F_k : F_{k-1}] \cdots [F_1 : F_0] \le n_1n_2 \cdots n_k\).</p>
<p>The elements of \(K\) are then polynomials in the \(\alpha_i\) with coefficients in \(F\): \(F(\alpha_1, \dots, \alpha_k)\) is spanned by the monomials \(\alpha_1^{a_1} \cdots \alpha_k^{a_k}\) with \(0 \le a_i \lt n_i\). For two generators, if \([F(\alpha) : F] = n\) and \([F(\alpha, \beta) : F(\alpha)] = d\), a basis of \(F(\alpha, \beta)\) over \(F\) is \(\{\alpha^i\beta^j \mid 0 \le i \lt n,\ 0 \le j \lt d\}\).</p>` },
    { k: 'ex', t: String.raw`Examples: \(\Q(\sqrt[6]{2}, \sqrt{2})\) and \(\Q(\sqrt{2}, \sqrt{3})\)`, h: String.raw`
<p>(1) \(\Q(\sqrt[6]{2}, \sqrt{2}) = \Q(\sqrt[6]{2})\), of degree \(6\) over \(\Q\), because \(\sqrt{2} = (\sqrt[6]{2})^3\) already lies in \(\Q(\sqrt[6]{2})\). The degree of \(\sqrt{2}\) over \(\Q(\sqrt[6]{2})\) is \(1\), although its degree over \(\Q\) is \(2\).</p>
<p>(2) \(\Q(\sqrt{2}, \sqrt{3})\). Since \(\sqrt{3}\) has degree \(2\) over \(\Q\), \([\Q(\sqrt{2}, \sqrt{3}) : \Q(\sqrt{2})]\) is at most \(2\), and is \(2\) if and only if \(x^2 - 3\) is irreducible over \(\Q(\sqrt{2})\), i.e. \(\sqrt{3} \notin \Q(\sqrt{2})\). Suppose \(\sqrt{3} = a + b\sqrt{2}\) with \(a, b \in \Q\). Squaring, \(3 = (a^2 + 2b^2) + 2ab\sqrt{2}\). If \(ab \ne 0\) this makes \(\sqrt{2}\) rational. If \(b = 0\) then \(\sqrt{3} = a\) is rational. If \(a = 0\) then \(\sqrt{3} = b\sqrt{2}\), so \(\sqrt{6} = 2b\) is rational. All three are impossible. Hence</p>
\[ [\Q(\sqrt{2}, \sqrt{3}) : \Q] = 4, \qquad \Q(\sqrt{2}, \sqrt{3}) = \{a + b\sqrt{2} + c\sqrt{3} + d\sqrt{6} \mid a, b, c, d \in \Q\}. \]` },
    { k: 'thm', n: 'Theorem 17', t: 'Finite if and only if generated by finitely many algebraic elements', h: String.raw`
<p>The extension \(K/F\) is finite if and only if \(K\) is generated by a finite number of algebraic elements over \(F\). More precisely, a field generated over \(F\) by a finite number of algebraic elements of degrees \(n_1, n_2, \dots, n_k\) is algebraic of degree \(\le n_1n_2 \cdots n_k\).</p>`, pl: 'Proof', p: String.raw`
<p>If \([K : F] = n\), let \(\alpha_1, \dots, \alpha_n\) be a basis of \(K\) over \(F\). Each \(\alpha_i\) is algebraic over \(F\) by Corollary 13 (its degree divides \(n\) by Corollary 15), and \(K = F(\alpha_1, \dots, \alpha_n)\) since \(K\) is already the set of \(F\)-linear combinations of the \(\alpha_i\).</p>
<p>Conversely, if \(K = F(\alpha_1, \dots, \alpha_k)\) with \(\alpha_i\) algebraic of degree \(n_i\) over \(F\), the tower \(F_{i+1} = F_i(\alpha_{i+1})\) above has steps of degree at most \(n_{i+1}\), so \([K : F] \le n_1n_2 \cdots n_k\) by the tower law. Being finite, \(K/F\) is algebraic by Corollary 13.</p>` },
    { k: 'cor', n: 'Corollary 18', t: 'Sums, products and quotients of algebraic elements are algebraic', h: String.raw`
<p>Suppose \(\alpha\) and \(\beta\) are algebraic over \(F\). Then \(\alpha \pm \beta\), \(\alpha\beta\), \(\alpha/\beta\) (for \(\beta \ne 0\)), and in particular \(\alpha^{-1}\) (for \(\alpha \ne 0\)), are all algebraic.</p>`, pl: 'Proof', p: String.raw`
<p>All these elements lie in \(F(\alpha, \beta)\), which is finite over \(F\) by Theorem 17, hence algebraic over \(F\) by Corollary 13.</p>` },
    { k: 'cor', n: 'Corollary 19', t: 'The algebraic elements of an extension form a subfield', h: String.raw`
<p>Let \(L/F\) be an arbitrary extension. Then the collection of elements of \(L\) that are algebraic over \(F\) forms a subfield \(K\) of \(L\).</p>`, pl: 'Proof', p: String.raw`
<p>Every element of \(F\) is algebraic over \(F\), so \(K\) contains \(0\) and \(1\). By Corollary 18, \(K\) is closed under addition, subtraction, multiplication and inversion of nonzero elements.</p>` },
    { k: 'ex', t: 'Examples: the algebraic numbers; countability and transcendental numbers', h: String.raw`
<p>(1) For \(\C/\Q\), let \(\ol{\Q}\) be the subfield of all elements of \(\C\) algebraic over \(\Q\) (Corollary 19); it is the field of <b>algebraic numbers</b>. It contains \(\sqrt[n]{2}\) for every \(n \gt 1\), so \([\ol{\Q} : \Q] \ge n\) for all \(n\): \(\ol{\Q}\) is an <em>infinite algebraic</em> extension of \(\Q\).</p>
<p>(2) Let \(K = \ol{\Q} \cap \R\) be the field of real numbers algebraic over \(\Q\). The set of polynomials of degree \(n\) with rational coefficients is countable, each has at most \(n\) roots, and a countable union of countable sets is countable; so the set of algebraic numbers is countable. Since \(\R\) is uncountable, there are uncountably many transcendental real numbers. Proving that a <em>particular</em> number is transcendental is much harder: \(e\) (Hermite) and \(\pi\) (Lindemann) are transcendental, and neither proof is given in the book.</p>` },
    { k: 'thm', n: 'Theorem 20', t: 'Algebraic over algebraic is algebraic', h: String.raw`
<p>If \(K\) is algebraic over \(F\) and \(L\) is algebraic over \(K\), then \(L\) is algebraic over \(F\).</p>`, pl: 'Proof', p: String.raw`
<p>Let \(\alpha \in L\). It satisfies some equation \(a_n\alpha^n + a_{n-1}\alpha^{n-1} + \cdots + a_1\alpha + a_0 = 0\) with \(a_i \in K\), not all zero. Only finitely many coefficients occur: let \(E = F(a_0, a_1, \dots, a_n) \subseteq K\). Each \(a_i\) is algebraic over \(F\), so \([E : F]\) is finite by Theorem 17. The equation has coefficients in \(E\), so \([E(\alpha) : E] \le n\). By the tower law</p>
\[ [E(\alpha) : F] = [E(\alpha) : E]\,[E : F] \]
<p>is finite, and \(\alpha \in E(\alpha)\) is algebraic over \(F\) by Corollary 13.</p>
<p>The move to remember: an algebraic relation involves only finitely many coefficients, so it lives in a <em>finite</em> extension even when \(K/F\) is infinite.</p>` },
    { k: 'def', t: 'Composite field', h: String.raw`
<p>Let \(K_1\) and \(K_2\) be two subfields of a field \(K\). The <b>composite field</b> of \(K_1\) and \(K_2\), denoted \(K_1K_2\), is the smallest subfield of \(K\) containing both \(K_1\) and \(K_2\). Similarly, the composite of any collection of subfields of \(K\) is the smallest subfield containing all of them. (It is the intersection of all subfields of \(K\) containing them.)</p>
<p>Example: \(\Q(\sqrt{2})\,\Q(\sqrt[3]{2}) = \Q(\sqrt[6]{2})\). Indeed \(\Q(\sqrt[6]{2})\) contains both fields, since \((\sqrt[6]{2})^3 = \sqrt{2}\) and \((\sqrt[6]{2})^2 = \sqrt[3]{2}\); and any field containing \(\sqrt{2}\) and \(\sqrt[3]{2}\) contains their quotient \(\sqrt{2}/\sqrt[3]{2} = \sqrt[6]{2}\).</p>` },
    { k: 'prop', n: 'Proposition 21', t: 'Degree of a composite', h: String.raw`
<p>Let \(K_1\) and \(K_2\) be two finite extensions of a field \(F\) contained in \(K\). Then</p>
\[ [K_1K_2 : F] \le [K_1 : F]\,[K_2 : F], \]
<p>with equality if and only if an \(F\)-basis for one of the fields remains linearly independent over the other field. If \(\alpha_1, \dots, \alpha_n\) and \(\beta_1, \dots, \beta_m\) are bases for \(K_1\) and \(K_2\) over \(F\), respectively, then the elements \(\alpha_i\beta_j\), \(i = 1, \dots, n\), \(j = 1, \dots, m\), span \(K_1K_2\) over \(F\).</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Step 1: the products span.</span> \(K_1K_2 = F(\alpha_1, \dots, \alpha_n, \beta_1, \dots, \beta_m)\). A product of two \(\alpha\)'s is an \(F\)-linear combination of the \(\alpha_i\), and likewise for the \(\beta_j\), so the \(F\)-span \(V\) of the products \(\alpha_i\beta_j\) is closed under multiplication. It contains \(K_1\) and \(K_2\), because \(1\) is an \(F\)-linear combination of the \(\beta_j\) (so each \(\alpha_i \in V\)) and of the \(\alpha_i\) (so each \(\beta_j \in V\)). A subring of a field that is finite dimensional over \(F\) is a field (multiplication by a nonzero element is an injective, hence surjective, linear map of \(V\)). So \(V = K_1K_2\).</p>
<p><span class="step">Step 2: the inequality.</span> By Step 1 the elements \(\beta_1, \dots, \beta_m\) span \(K_1K_2\) over \(K_1\), so \([K_1K_2 : K_1] \le m\), with equality if and only if the \(\beta_j\) are linearly independent over \(K_1\). Multiply by \([K_1 : F] = n\) and use the tower law: \([K_1K_2 : F] = [K_1K_2 : K_1]\,[K_1 : F] \le mn\). The roles of \(K_1\) and \(K_2\) can be exchanged.</p>` },
    { k: 'cor', n: 'Corollary 22', t: 'Relatively prime degrees multiply', h: String.raw`
<p>Suppose that \([K_1 : F] = n\) and \([K_2 : F] = m\) in Proposition 21, where \(n\) and \(m\) are relatively prime: \(\gcd(n, m) = 1\). Then</p>
\[ [K_1K_2 : F] = [K_1 : F]\,[K_2 : F] = nm. \]`, pl: 'Proof', p: String.raw`
<p>\(K_1\) and \(K_2\) are subfields of \(K_1K_2\), so by Corollary 15 both \(n\) and \(m\) divide \([K_1K_2 : F]\). Being relatively prime, their product \(nm\) divides it. Proposition 21 gives \([K_1K_2 : F] \le nm\), so equality holds.</p>
<p>Example: \([\Q(\sqrt{2})\,\Q(\sqrt[3]{2}) : \Q] = 6\), in agreement with \(\Q(\sqrt{2})\,\Q(\sqrt[3]{2}) = \Q(\sqrt[6]{2})\).</p>` }
  ]);
})();
