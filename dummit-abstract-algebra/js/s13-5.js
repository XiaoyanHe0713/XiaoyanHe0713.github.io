/* §13.5 Separable and Inseparable Extensions */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c13', {
    id: 's13-5', num: '13.5', title: 'Separable and Inseparable Extensions', page: 545,
    blurb: 'Repeated roots and the derivative test, the Frobenius map, perfect fields, and the finite field of each prime-power order.',
    html: String.raw`
<p class="lede">An irreducible polynomial of degree \(n\) ought to have \(n\) different roots. In characteristic \(0\) and over finite fields it always does; over some infinite fields of characteristic \(p\) it can fail. This section gives a test for repeated roots that never looks at the roots, traces the failure to the map \(a \mapsto a^p\), and uses that same map to construct every finite field.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: a repeated root is a root the derivative also sees">
<p>In calculus the graph of a polynomial touches the axis without crossing at a double root, so the derivative vanishes there too. The algebraic version needs no limits. If \(f(x) = (x - \alpha)^2g(x)\), the product rule gives</p>
\[ D_xf(x) = (x - \alpha)\bigl(2g(x) + (x - \alpha)D_xg(x)\bigr), \]
<p>which again has the root \(\alpha\). So the repeated roots of \(f\) are exactly the common roots of \(f\) and \(D_xf\), and common roots are detected by \(\gcd(f, D_xf)\), which the Euclidean Algorithm computes inside \(F[x]\). You can decide whether \(f\) has a repeated root in some distant splitting field without ever leaving \(F\).</p>
<p>The surprise comes in characteristic \(p\): the derivative of \(x^p\) is \(px^{p-1} = 0\). A nonconstant polynomial can have derivative zero, and then <em>every</em> root is a repeated root.</p>
</div>

<h2>Separable polynomials and the derivative test</h2>
<div class="def" data-label="Definition: separable polynomial, derivative">
<p>A polynomial over \(F\) is <b>separable</b> if it has no multiple roots, i.e. all its roots (in a splitting field) are distinct. Otherwise it is <b>inseparable</b>. The <b>derivative</b> of \(f(x) = a_nx^n + \cdots + a_1x + a_0 \in F[x]\) is the polynomial</p>
\[ D_xf(x) = na_nx^{n-1} + (n-1)a_{n-1}x^{n-2} + \cdots + 2a_2x + a_1 \in F[x]. \]
<p>It is defined by this formula alone, over any field, and obeys the usual sum and product rules.</p>
</div>
<div class="thm" data-label="Proposition 33 and Corollary 34">
<p>A root \(\alpha\) of \(f(x)\) is a multiple root if and only if \(\alpha\) is also a root of \(D_xf(x)\). In particular \(f(x)\) is separable if and only if \(\gcd(f(x), D_xf(x)) = 1\). Consequently every irreducible polynomial over a field of characteristic \(0\) is separable, and a polynomial over such a field is separable if and only if it is a product of distinct irreducible polynomials.</p>
</div>
<div class="idea" data-label="Why irreducible implies separable in characteristic 0, and what can go wrong">
<p>Let \(q(x)\) be irreducible of degree \(n\). Up to constant factors its only divisors are \(1\) and itself, so \(\gcd(q, D_xq) = 1\) unless \(q\) divides \(D_xq\). But \(D_xq\) has degree less than \(n\), so that can happen only if \(D_xq = 0\). In characteristic \(0\) the derivative has degree exactly \(n - 1\) and is not zero. In characteristic \(p\), \(D_xq = 0\) happens exactly when every exponent occurring in \(q\) is a multiple of \(p\). So:</p>
<p><b>An irreducible polynomial is inseparable exactly when it is a polynomial in \(x^p\), where \(p\) is the characteristic.</b></p>
</div>
<div class="eg" data-label="Examples: using the test">
<p>Over \(\F_p\), the derivative of \(x^{p^n} - x\) is \(p^nx^{p^n - 1} - 1 = -1\), which has no roots: the polynomial is separable and has \(p^n\) distinct roots. The derivative of \(x^n - 1\) is \(nx^{n-1}\). If the characteristic does not divide \(n\), its only root is \(0\), which is not a root of \(x^n - 1\): there are \(n\) distinct \(n\)-th roots of unity. If the characteristic \(p\) divides \(n\), the derivative is \(0\) and every root is multiple. For instance \(x^p - 1 = (x - 1)^p\) in characteristic \(p\): the only \(p\)-th root of unity is \(1\).</p>
</div>
<div class="eg" data-label="Example: the basic inseparable irreducible polynomial">
<p>Let \(F = \F_2(t)\), the rational functions in a variable \(t\). The polynomial \(x^2 - t\) is irreducible over \(F\), because \(t\) is not the square of a rational function. Let \(\sqrt{t}\) be a root in an extension field. Since \(2 = 0\),</p>
\[ (x - \sqrt{t})^2 = x^2 - 2\sqrt{t}\,x + t = x^2 + t = x^2 - t. \]
<p>One root, of multiplicity \(2\). The polynomial is irreducible and inseparable.</p>
</div>

<h2>Frobenius and perfect fields</h2>
<div class="thm" data-label="Proposition 35 and Corollary 36">
<p>Let \(F\) be a field of characteristic \(p\). For all \(a, b \in F\),</p>
\[ (a + b)^p = a^p + b^p \qquad\text{and}\qquad (ab)^p = a^pb^p. \]
<p>So \(\varphi(a) = a^p\) is an injective field homomorphism from \(F\) to \(F\), the <b>Frobenius endomorphism</b>. If \(F\) is finite, \(\varphi\) is also surjective: every element of a finite field of characteristic \(p\) is a \(p\)-th power.</p>
</div>
<div class="idea" data-label="Why the middle terms vanish">
<p>Expand \((a + b)^p\) by the Binomial Theorem. For \(0 \lt k \lt p\) the coefficient \(\binom{p}{k} = \frac{p!}{k!\,(p-k)!}\) is an integer with a factor \(p\) in the numerator that nothing in the denominator can cancel, because \(p\) is prime and \(k!\,(p-k)!\) involves only smaller factors. So it is a multiple of \(p\), hence \(0\) in \(F\). Injectivity is automatic for a nonzero homomorphism of fields, and an injective map from a finite set to itself is surjective.</p>
</div>
<div class="idea" data-label="What Frobenius has to do with separability">
<p>Suppose \(q(x) = \sum a_ix^{pi}\) is a polynomial in \(x^p\), and suppose every coefficient is a \(p\)-th power, \(a_i = b_i^p\). Then Frobenius pulls the \(p\)-th power outside:</p>
\[ q(x) = \sum b_i^p\,(x^i)^p = \Bigl(\sum b_ix^i\Bigr)^p. \]
<p>So \(q\) is a \(p\)-th power and certainly not irreducible. Hence if every element of \(F\) is a \(p\)-th power, no irreducible polynomial over \(F\) is inseparable. In \(\F_2(t)\) the element \(t\) is not a square, and that is exactly the room \(x^2 - t\) needs.</p>
</div>
<div class="def" data-label="Definition: perfect field, separable extension">
<p>A field \(K\) of characteristic \(p\) is <b>perfect</b> if every element of \(K\) is a \(p\)-th power in \(K\), i.e. \(K = K^p\). Every field of characteristic \(0\) is also called perfect. An extension \(K/F\) is <b>separable</b> if every element of \(K\) is a root of a separable polynomial over \(F\), equivalently if the minimal polynomial over \(F\) of every element of \(K\) is separable.</p>
</div>
<div class="thm" data-label="Proposition 37 and Corollary 39">
<p>Every irreducible polynomial over a finite field is separable, and a polynomial over a finite field is separable if and only if it is a product of distinct irreducible polynomials. More generally every irreducible polynomial over a perfect field is separable. Hence every finite extension of a perfect field, in particular of \(\Q\) or of a finite field, is separable.</p>
</div>
<div class="warn" data-label="Pitfall: separable is about distinct roots, not about irreducibility">
<p>\((x - 1)^2\) is inseparable over every field, finite or not. The theorems say that over a perfect field an <em>irreducible</em> polynomial has distinct roots; a general polynomial is separable when it has no repeated irreducible factor. And Frobenius is always injective but not always surjective: on \(\F_p(t)\) its image misses \(t\).</p>
</div>
<div class="thm" data-label="Proposition 38">
<p>Let \(p(x)\) be an irreducible polynomial over a field \(F\) of characteristic \(p\). Then there are a unique integer \(k \ge 0\) and a unique irreducible separable polynomial \(p_{\text{sep}}(x) \in F[x]\) such that \(p(x) = p_{\text{sep}}(x^{p^k})\).</p>
</div>
<div class="idea" data-label="How to picture an inseparable irreducible polynomial">
<p>Peel off factors of \(p\) from the exponents until the derivative is no longer zero. What remains is separable, with \(\deg p_{\text{sep}}\) distinct roots \(\beta_j\) in a splitting field. Each \(\beta_j\) has exactly one \(p^k\)-th root \(\alpha_j\) there, because Frobenius is injective, and \(x^{p^k} - \beta_j = (x - \alpha_j)^{p^k}\). So \(p(x)\) has \(\deg p_{\text{sep}}\) distinct roots, each of the same multiplicity \(p^k\). These two numbers are the <b>separable degree</b> and the <b>inseparable degree</b> of \(p(x)\), and their product is \(\deg p(x)\).</p>
</div>

<h2>Finite fields</h2>
<div class="eg" data-label="Example: existence and uniqueness of finite fields">
<p>For every prime \(p\) and every \(n \ge 1\) there is a field with \(p^n\) elements: the splitting field of \(x^{p^n} - x\) over \(\F_p\), which consists precisely of the \(p^n\) roots of that polynomial. Every finite field has \(p^n\) elements for some prime \(p\) and some \(n \ge 1\), and any two finite fields with the same number of elements are isomorphic. The field with \(p^n\) elements is denoted \(\F_{p^n}\).</p>
</div>
<div class="idea" data-label="Why it is true: the roots already form a field">
<p>Write \(q = p^n\). The map \(a \mapsto a^q\) is Frobenius applied \(n\) times, so it respects sums and products. Therefore the solutions of \(a^q = a\), the elements <em>fixed</em> by this map, are closed under \(+\), \(\times\) and inverses: they form a field. There are exactly \(q\) of them because \(x^q - x\) is separable. That is existence.</p>
<p>For uniqueness, let \(\F\) be any field with \(q\) elements. Its nonzero elements form a group of order \(q - 1\) under multiplication, so \(a^{q-1} = 1\) by <a href="#s3-2/i-theorem-8">Lagrange's Theorem</a>, and \(a^q = a\) for every \(a\), including \(0\). So \(\F\) consists of the \(q\) roots of \(x^q - x\): it is a splitting field of that polynomial over \(\F_p\), and splitting fields are unique (<a href="#s13-4/i-corollary-28">Corollary 28</a>).</p>
</div>
<div class="eg" data-label="Example: Frobenius on the field with 9 elements">
<p>\(x^2 + 1\) has no root in \(\F_3\), so \(\F_9 = \F_3[x]/(x^2 + 1)\) consists of the nine elements \(a + bi\) with \(a, b \in \F_3\) and \(i^2 = -1\). Frobenius is cubing: \((a + bi)^3 = a^3 + b^3i^3 = a - bi\), since \(a^3 = a\) in \(\F_3\) and \(i^3 = -i\). On \(\F_9\) the Frobenius map is "complex conjugation". It fixes exactly \(\F_3\), swaps the two roots of each irreducible quadratic over \(\F_3\), and applying it twice gives the identity, which is the statement \(a^9 = a\).</p>
</div>
<div class="warn" data-label="Pitfall: the field with four elements is not the integers mod 4">
<p>\(\Z/4\Z\) is not a field, since \(2 \cdot 2 = 0\). The field \(\F_4\) is \(\F_2[x]/(x^2 + x + 1)\). It has characteristic \(2\), so \(1 + 1 = 0\) in it, and its additive group is \(Z_2 \times Z_2\), not \(Z_4\). Only for \(n = 1\) is \(\F_{p^n}\) the ring \(\Z/p\Z\).</p>
</div>

<h2>See it</h2>
<p>In the figure, follow the Frobenius map on the nine elements: the three elements of \(\F_3\) stay put and the other six are exchanged in pairs.</p>
<div class="demo" data-demo="ffield" data-q="9"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Is \(x^4 + x^2 + 1\) separable over \(\F_2\)? Over \(\Q\)?</summary><div class="sol">
<p>Over \(\F_2\) the derivative is \(4x^3 + 2x = 0\), so every root is multiple; in fact \(x^4 + x^2 + 1 = (x^2 + x + 1)^2\) by Frobenius. Over \(\Q\), \(x^4 + x^2 + 1 = (x^2 + x + 1)(x^2 - x + 1)\) is a product of two distinct irreducible polynomials, so it is separable by Corollary 34. The same integer polynomial can be separable over one field and inseparable over another.</p>
</div></details>
<details class="ex"><summary>In a field of characteristic \(p\), how many \(p\)-th roots can an element have?</summary><div class="sol">
<p>At most one, because Frobenius is injective: \(b^p = c^p\) gives \((b - c)^p = 0\), so \(b = c\). Equivalently, if \(b^p = a\) then \(x^p - a = (x - b)^p\). This is the opposite of characteristic \(0\), where a nonzero number has \(p\) distinct \(p\)-th roots in a splitting field.</p>
</div></details>
<details class="ex"><summary>Is there a field with \(12\) elements? With \(27\)? Is \(\F_4\) a subfield of \(\F_8\)?</summary><div class="sol">
<p>\(12\) is not a prime power, so no. \(27 = 3^3\), so yes: the splitting field of \(x^{27} - x\) over \(\F_3\), or \(\F_3[x]/(g(x))\) for an irreducible cubic \(g\). \(\F_4\) is not a subfield of \(\F_8\): then \(\F_8\) would be a vector space over \(\F_4\), with \(4^d\) elements. In terms of degrees, \([\F_4 : \F_2] = 2\) does not divide \([\F_8 : \F_2] = 3\).</p>
</div></details>
<details class="ex"><summary>Why is \(\F_p(t)\) not perfect? Name an irreducible inseparable polynomial over it.</summary><div class="sol">
<p>The element \(t\) is not a \(p\)-th power: if \(t = (f/g)^p\) with polynomials \(f, g\), then \(t\,g^p = f^p\), and comparing degrees in \(t\) gives \(1 + p\deg g = p\deg f\), impossible. The polynomial \(x^p - t\) is irreducible (Eisenstein at the prime \(t\)), and if \(s\) is a root in an extension then \(x^p - t = (x - s)^p\): one root of multiplicity \(p\).</p>
</div></details>
<details class="ex"><summary>Compute the Frobenius map on \(\F_4 = \{0, 1, \theta, \theta + 1\}\), where \(\theta^2 = \theta + 1\).</summary><div class="sol">
<p>Squaring gives \(0 \mapsto 0\), \(1 \mapsto 1\), \(\theta \mapsto \theta + 1\), and \(\theta + 1 \mapsto \theta^2 + 1 = \theta\). It fixes the prime field \(\F_2\) and swaps \(\theta\) and \(\theta + 1\), which are the two roots of \(x^2 + x + 1\). Frobenius is an isomorphism of \(\F_4\) with itself that exchanges the two roots of an irreducible polynomial, exactly the kind of map promised by <a href="#s13-1/i-theorem-8">Theorem 8</a>.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>Repeated roots are detected by \(\gcd(f, D_xf)\) without leaving \(F\). Irreducible polynomials are separable in characteristic \(0\) and over finite fields; the only obstruction is a polynomial in \(x^p\) over a field in which some element has no \(p\)-th root. In characteristic \(p\), \((a + b)^p = a^p + b^p\), and the elements fixed by \(a \mapsto a^{p^n}\) form the unique field \(\F_{p^n}\) with \(p^n\) elements.</p>
</div>`
  });

  DF.detail('s13-5', [
    { k: 'def', t: 'Multiplicity; simple and multiple roots; separable and inseparable polynomials', h: String.raw`
<p>Let \(F\) be a field and \(f(x) \in F[x]\). Over a splitting field for \(f(x)\) there is a factorization</p>
\[ f(x) = (x - \alpha_1)^{n_1}(x - \alpha_2)^{n_2} \cdots (x - \alpha_k)^{n_k}, \]
<p>(up to the leading coefficient) where \(\alpha_1, \dots, \alpha_k\) are distinct elements of the splitting field and \(n_i \ge 1\). The integer \(n_i\) is the <b>multiplicity</b> of the root \(\alpha_i\); \(\alpha_i\) is a <b>multiple root</b> if \(n_i \gt 1\) and a <b>simple root</b> if \(n_i = 1\).</p>
<p>A polynomial over \(F\) is called <b>separable</b> if it has no multiple roots (i.e. all its roots are distinct). A polynomial which is not separable is called <b>inseparable</b>.</p>
<p>The splitting field need not be specified: any two splitting fields of \(f(x)\) are isomorphic over \(F\) by a map that is a bijection on the roots, so distinct roots in one means distinct roots in any other.</p>` },
    { k: 'ex', t: 'Examples (1)–(2): repeated factors; an irreducible inseparable polynomial', h: String.raw`
<p>(1) \(x^2 - 2\) is separable over \(\Q\): its roots \(\pm\sqrt{2}\) are distinct. For \(n \ge 2\), \((x^2 - 2)^n\) is inseparable: it has the multiple roots \(\pm\sqrt{2}\), each of multiplicity \(n\).</p>
<p>(2) \(x^2 - t\) (\(= x^2 + t\)) over the field \(F = \F_2(t)\) of rational functions in \(t\) with coefficients in \(\F_2\) is irreducible but not separable. If \(\sqrt{t}\) denotes a root in some extension field (note \(\sqrt{t} \notin F\)), then</p>
\[ (x - \sqrt{t})^2 = x^2 - 2x\sqrt{t} + t = x^2 + t = x^2 - t, \]
<p>since \(F\) has characteristic \(2\). So this irreducible polynomial has only one root, of multiplicity \(2\).</p>` },
    { k: 'def', t: 'Derivative of a polynomial', h: String.raw`
<p>The <b>derivative</b> of the polynomial</p>
\[ f(x) = a_nx^n + a_{n-1}x^{n-1} + \cdots + a_1x + a_0 \in F[x] \]
<p>is defined to be the polynomial</p>
\[ D_xf(x) = na_nx^{n-1} + (n-1)a_{n-1}x^{n-2} + \cdots + 2a_2x + a_1 \in F[x]. \]
<p>The definition is purely algebraic and applies over an arbitrary field, where limits may make no sense. The usual formulas hold:</p>
\[ D_x(f(x) + g(x)) = D_xf(x) + D_xg(x), \qquad D_x(f(x)g(x)) = f(x)D_xg(x) + (D_xf(x))g(x). \]
<p>(The book leaves the verification of these two formulas as an exercise.)</p>` },
    { k: 'prop', n: 'Proposition 33', t: 'Multiple roots are the common roots of a polynomial and its derivative', h: String.raw`
<p>A polynomial \(f(x)\) has a multiple root \(\alpha\) if and only if \(\alpha\) is also a root of \(D_xf(x)\), i.e. \(f(x)\) and \(D_xf(x)\) are both divisible by the minimal polynomial for \(\alpha\). In particular, \(f(x)\) is separable if and only if it is relatively prime to its derivative: \((f(x), D_xf(x)) = 1\).</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Multiple root implies root of the derivative.</span> Over a splitting field write \(f(x) = (x - \alpha)^ng(x)\) with \(n \ge 2\). Then</p>
\[ D_xf(x) = n(x - \alpha)^{n-1}g(x) + (x - \alpha)^nD_xg(x), \]
<p>and since \(n \ge 2\) both terms vanish at \(\alpha\).</p>
<p><span class="step">Converse.</span> Suppose \(f(\alpha) = 0\) and \(D_xf(\alpha) = 0\). Write \(f(x) = (x - \alpha)h(x)\). Then \(D_xf(x) = h(x) + (x - \alpha)D_xh(x)\), and substituting \(\alpha\) gives \(h(\alpha) = 0\). So \(h(x) = (x - \alpha)h_1(x)\) and \(f(x) = (x - \alpha)^2h_1(x)\): \(\alpha\) is a multiple root.</p>
<p><span class="step">The gcd criterion.</span> By <a href="#s13-2/i-proposition-9">Proposition 9</a>, \(\alpha\) is a root of \(f\) and of \(D_xf\) if and only if the minimal polynomial of \(\alpha\) divides both. So a multiple root gives a nonconstant common factor; conversely any root of a nonconstant common factor of \(f\) and \(D_xf\) is a multiple root of \(f\).</p>` },
    { k: 'ex', t: String.raw`Examples (1)–(3): \(x^{p^n} - x\) and \(x^n - 1\)`, h: String.raw`
<p>(1) The polynomial \(x^{p^n} - x\) over \(\F_p\) has derivative \(p^nx^{p^n - 1} - 1 = -1\), since the field has characteristic \(p\). The derivative has no roots at all, so the polynomial has no multiple roots: it is separable.</p>
<p>(2) The polynomial \(x^n - 1\) has derivative \(nx^{n-1}\). Over any field of characteristic not dividing \(n\) (including characteristic \(0\)) the derivative has only the root \(0\) (of multiplicity \(n - 1\)), which is not a root of \(x^n - 1\). Hence \(x^n - 1\) is separable and there are \(n\) distinct \(n\)-th roots of unity.</p>
<p>(3) If \(F\) has characteristic \(p\) and \(p\) divides \(n\), then there are fewer than \(n\) distinct \(n\)-th roots of unity over \(F\): the derivative is identically \(0\), since \(n = 0\) in \(F\), and <em>every</em> root of \(x^n - 1\) is multiple.</p>` },
    { k: 'cor', n: 'Corollary 34', t: 'Characteristic 0: irreducible polynomials are separable', h: String.raw`
<p>Every irreducible polynomial over a field of characteristic \(0\) (for example, \(\Q\)) is separable. A polynomial over such a field is separable if and only if it is the product of distinct irreducible polynomials.</p>`, pl: 'Proof', p: String.raw`
<p>Let \(F\) have characteristic \(0\) and let \(p(x) \in F[x]\) be irreducible of degree \(n\). Then \(D_xp(x)\) has degree \(n - 1\): its leading coefficient is \(n\) times that of \(p\), which is nonzero in characteristic \(0\). Up to constant factors the only factors of \(p(x)\) in \(F[x]\) are \(1\) and \(p(x)\), and \(p(x)\) cannot divide a nonzero polynomial of smaller degree. So \(p(x)\) and \(D_xp(x)\) are relatively prime and \(p(x)\) is separable by Proposition 33.</p>
<p>For the second statement: a repeated irreducible factor gives multiple roots, and distinct irreducible polynomials never have a root in common (by Proposition 9 each would be the minimal polynomial of that root, up to a constant).</p>` },
    { k: 'rem', t: String.raw`In characteristic \(p\): inseparable irreducible polynomials are polynomials in \(x^p\)`, h: String.raw`
<p>The step that can fail in characteristic \(p\) is "\(D_xp(x)\) has degree \(n - 1\)", because \(D_x(x^{pm}) = pm\,x^{pm - 1} = 0\). If the derivative of an irreducible \(p(x)\) is nonzero, the argument of Corollary 34 still shows \(p(x)\) is separable. So an irreducible polynomial is inseparable exactly when its derivative is identically \(0\).</p>
<p>If \(D_xp(x) = 0\), then every exponent of \(x\) occurring in \(p(x)\) is a multiple of \(p\):</p>
\[ p(x) = a_mx^{mp} + a_{m-1}x^{(m-1)p} + \cdots + a_1x^p + a_0 = p_1(x^p), \qquad p_1(x) = a_mx^m + \cdots + a_1x + a_0. \]` },
    { k: 'prop', n: 'Proposition 35', t: String.raw`In characteristic \(p\): \((a + b)^p = a^p + b^p\)`, h: String.raw`
<p>Let \(F\) be a field of characteristic \(p\). Then for any \(a, b \in F\),</p>
\[ (a + b)^p = a^p + b^p \qquad\text{and}\qquad (ab)^p = a^pb^p. \]
<p>Put another way, the \(p\)-th power map defined by \(\varphi(a) = a^p\) is an injective field homomorphism from \(F\) to \(F\).</p>`, pl: 'Proof', p: String.raw`
<p>The Binomial Theorem holds in any commutative ring:</p>
\[ (a + b)^p = a^p + \binom{p}{1}a^{p-1}b + \cdots + \binom{p}{i}a^{p-i}b^i + \cdots + b^p. \]
<p>For \(i = 1, 2, \dots, p - 1\) the integer \(\binom{p}{i} = \frac{p!}{i!\,(p - i)!}\) is divisible by \(p\): the numbers \(i!\) and \((p - i)!\) involve only factors smaller than \(p\), so they are relatively prime to \(p\) and cannot cancel the factor \(p\) in the numerator. Over a field of characteristic \(p\) all the intermediate terms are therefore \(0\), which gives the first equation.</p>
<p>The second equation holds because \(F\) is commutative. So \(\varphi\) is a homomorphism of fields; it is not identically \(0\) since \(\varphi(1) = 1\), hence injective by <a href="#s13-1/i-proposition-2">Proposition 2</a>.</p>` },
    { k: 'def', t: 'Frobenius endomorphism', h: String.raw`
<p>The map \(\varphi : F \to F\), \(\varphi(a) = a^p\), of Proposition 35 is called the <b>Frobenius endomorphism</b> of \(F\). Its image is \(F^p = \{a^p \mid a \in F\}\), a subfield of \(F\).</p>` },
    { k: 'cor', n: 'Corollary 36', t: String.raw`In a finite field every element is a \(p\)-th power`, h: String.raw`
<p>Suppose that \(\F\) is a finite field of characteristic \(p\). Then every element of \(\F\) is a \(p\)-th power in \(\F\) (notationally, \(\F = \F^p\)).</p>`, pl: 'Proof', p: String.raw`
<p>The Frobenius endomorphism of \(\F\) is injective, and an injective map from a finite set to itself is surjective.</p>` },
    { k: 'prop', n: 'Proposition 37', t: 'Finite fields: irreducible polynomials are separable', h: String.raw`
<p>Every irreducible polynomial over a finite field \(\F\) is separable. A polynomial in \(\F[x]\) is separable if and only if it is the product of distinct irreducible polynomials in \(\F[x]\).</p>`, pl: 'Proof', p: String.raw`
<p>Let \(p(x) \in \F[x]\) be irreducible and suppose it were inseparable. Then \(p(x) = q(x^p)\) for some \(q(x) = a_mx^m + a_{m-1}x^{m-1} + \cdots + a_1x + a_0 \in \F[x]\). By Corollary 36 each \(a_i\) is a \(p\)-th power, say \(a_i = b_i^p\). By Proposition 35,</p>
\[ \begin{aligned} p(x) = q(x^p) & = b_m^p(x^p)^m + b_{m-1}^p(x^p)^{m-1} + \cdots + b_1^px^p + b_0^p \\ & = (b_mx^m)^p + (b_{m-1}x^{m-1})^p + \cdots + (b_1x)^p + (b_0)^p \\ & = (b_mx^m + b_{m-1}x^{m-1} + \cdots + b_1x + b_0)^p, \end{aligned} \]
<p>so \(p(x)\) is the \(p\)-th power of a polynomial in \(\F[x]\), contradicting irreducibility. The second statement follows as in Corollary 34.</p>` },
    { k: 'def', t: 'Perfect field', h: String.raw`
<p>A field \(K\) of characteristic \(p\) is called <b>perfect</b> if every element of \(K\) is a \(p\)-th power in \(K\), i.e. \(K = K^p\). Any field of characteristic \(0\) is also called perfect.</p>
<p>The proofs of Corollary 34 and Proposition 37 show that every irreducible polynomial over a perfect field is separable. Conversely, if \(K\) is not perfect then there are inseparable irreducible polynomials over \(K\) (an exercise in the book).</p>` },
    { k: 'ex', t: 'Example: existence and uniqueness of finite fields', h: String.raw`
<p>Let \(n \gt 0\) and consider the splitting field of \(x^{p^n} - x\) over \(\F_p\). The set \(\F\) of its \(p^n\) distinct roots is a subfield, hence is the whole splitting field, and \([\F : \F_p] = n\). So there exist finite fields of degree \(n\) over \(\F_p\) for every \(n \gt 0\).</p>
<p>Conversely, every finite field of characteristic \(p\) has \(p^n\) elements, where \(n\) is its dimension over \(\F_p\), and is a splitting field of \(x^{p^n} - x\) over \(\F_p\). Since splitting fields are unique up to isomorphism: <b>finite fields of any order \(p^n\) exist and are unique up to isomorphism</b>. The finite field of order \(p^n\) is denoted \(\F_{p^n}\).</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Existence.</span> The polynomial \(x^{p^n} - x\) is separable (its derivative is \(-1\)), so it has precisely \(p^n\) roots. If \(\alpha^{p^n} = \alpha\) and \(\beta^{p^n} = \beta\), then \((\alpha\beta)^{p^n} = \alpha\beta\), \((\alpha^{-1})^{p^n} = \alpha^{-1}\), and by Proposition 35 applied \(n\) times \((\alpha + \beta)^{p^n} = \alpha^{p^n} + \beta^{p^n} = \alpha + \beta\). So the set \(\F\) of roots is closed under addition, multiplication and inverses: it is a subfield of the splitting field containing all the roots, hence equals the splitting field. It has \(p^n\) elements, so \([\F : \F_p] = n\).</p>
<p><span class="step">Uniqueness.</span> Let \(\F\) be any finite field of characteristic \(p\), of dimension \(n\) over its prime subfield \(\F_p\). Then \(\F\) has precisely \(p^n\) elements. The multiplicative group \(\F^\times\) has order \(p^n - 1\), so \(\alpha^{p^n - 1} = 1\) for every \(\alpha \ne 0\), and \(\alpha^{p^n} = \alpha\) for every \(\alpha \in \F\). So every element of \(\F\) is a root of \(x^{p^n} - x\), and since this polynomial has only \(p^n\) roots, \(\F\) is a splitting field for it. Splitting fields are unique up to isomorphism (<a href="#s13-4/i-corollary-28">Corollary 28</a>).</p>` },
    { k: 'prop', n: 'Proposition 38', t: 'The separable part of an irreducible polynomial', h: String.raw`
<p>Let \(p(x)\) be an irreducible polynomial over a field \(F\) of characteristic \(p\). Then there is a unique integer \(k \ge 0\) and a unique irreducible separable polynomial \(p_{\text{sep}}(x) \in F[x]\) such that</p>
\[ p(x) = p_{\text{sep}}(x^{p^k}). \]`, pl: 'Proof', p: String.raw`
<p>If \(p(x)\) is not separable, its derivative is identically \(0\), so \(p(x) = p_1(x^p)\) for some polynomial \(p_1(x)\). If \(p_1(x)\) is not separable either, then \(p_1(x) = p_2(x^p)\), so \(p(x) = p_2(x^{p^2})\). Each step divides the degree by \(p\), so the process stops: there is a uniquely defined power \(p^k\) such that \(p(x) = p_k(x^{p^k})\) where \(p_k(x)\) has nonzero derivative. (The integer \(p^k\) is the largest power of \(p\) dividing every exponent that occurs in \(p(x)\).)</p>
<p>The polynomial \(p_k(x)\) is irreducible, because a factorization of \(p_k(x)\) would give, after replacing \(x\) by \(x^{p^k}\), a factorization of the irreducible \(p(x)\). An irreducible polynomial with nonzero derivative is separable. Put \(p_{\text{sep}} = p_k\).</p>` },
    { k: 'def', t: 'Separable degree and inseparable degree of an irreducible polynomial', h: String.raw`
<p>Let \(p(x)\) be an irreducible polynomial over a field of characteristic \(p\). The degree of \(p_{\text{sep}}(x)\) in Proposition 38 is called the <b>separable degree</b> of \(p(x)\), denoted \(\deg_s p(x)\). The integer \(p^k\) in the proposition is called the <b>inseparable degree</b> of \(p(x)\), denoted \(\deg_i p(x)\).</p>
<p>\(p(x)\) is separable if and only if its inseparable degree is \(1\), if and only if its degree equals its separable degree. Computing degrees in \(p(x) = p_{\text{sep}}(x^{p^k})\),</p>
\[ \deg p(x) = \deg_s p(x)\,\deg_i p(x). \]` },
    { k: 'ex', t: 'Examples (1)–(3): separable and inseparable degrees', h: String.raw`
<p>(1) \(p(x) = x^2 - t\) over \(F = \F_2(t)\) has derivative \(0\), hence is not separable. Here \(p_{\text{sep}}(x) = x - t\), with inseparable degree \(2\).</p>
<p>(2) \(p(x) = x^{2^m} - t\) over \(F = \F_2(t)\) is irreducible with the same separable part \(x - t\), but with inseparable degree \(2^m\).</p>
<p>(3) The polynomial \((x^{p^2} - t)(x^p - t)\) over \(F = \F_p(t)\) has two inseparable irreducible factors, so it is inseparable. It cannot be written in the form \(f_{\text{sep}}(x^{p^k})\) with \(f_{\text{sep}}(x)\) separable: such a polynomial has all its roots of the same multiplicity \(p^k\), while here the two roots have multiplicities \(p^2\) and \(p\). This is the reason for restricting to <em>irreducible</em> polynomials, and it shows there is no analogous way to define separable and inseparable degrees of a general polynomial.</p>` },
    { k: 'def', t: 'Separable extension', h: String.raw`
<p>The field \(K\) is said to be <b>separable</b> (or <b>separably algebraic</b>) over \(F\) if every element of \(K\) is the root of a separable polynomial over \(F\) (equivalently, the minimal polynomial over \(F\) of every element of \(K\) is separable). A field which is not separable is <b>inseparable</b>.</p>` },
    { k: 'cor', n: 'Corollary 39', t: 'Finite extensions of perfect fields are separable', h: String.raw`
<p>Every finite extension of a perfect field is separable. In particular, every finite extension of either \(\Q\) or a finite field is separable.</p>`, pl: 'Proof', p: String.raw`
<p>Let \(K/F\) be finite with \(F\) perfect. Every \(\alpha \in K\) is algebraic over \(F\) (<a href="#s13-2/i-corollary-13">Corollary 13</a>), and its minimal polynomial is irreducible over the perfect field \(F\), hence separable. \(\Q\) is perfect because it has characteristic \(0\), and a finite field is perfect by Corollary 36.</p>
<p>The separable and inseparable <em>degree of an extension</em> \(K/F\) is defined later in the book, after some Galois theory.</p>` }
  ]);
})();
