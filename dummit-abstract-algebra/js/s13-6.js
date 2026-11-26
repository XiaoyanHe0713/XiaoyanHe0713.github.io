/* §13.6 Cyclotomic Polynomials and Extensions */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c13', {
    id: 's13-6', num: '13.6', title: 'Cyclotomic Polynomials and Extensions', page: 552,
    blurb: 'The polynomial of the primitive n-th roots of unity has integer coefficients and is irreducible, so the cyclotomic field has degree φ(n).',
    html: String.raw`
<p class="lede">After square roots, the \(n\)-th roots of unity are the simplest algebraic numbers, and they appear in the splitting field of every \(x^n - a\). This section finds the minimal polynomial of a primitive \(n\)-th root of unity, the cyclotomic polynomial \(\Phi_n(x)\), and proves that it is irreducible. The payoff is \([\Q(\zeta_n) : \Q] = \varphi(n)\).</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: sort the roots of unity by their order">
<p>The \(n\)-th roots of unity are the vertices of a regular \(n\)-gon inscribed in the unit circle with one vertex at \(1\), and multiplying two of them adds their angles. As a group they are cyclic of order \(n\): \(\mu_n \cong \Z/n\Z\), with \(\zeta_n^a\) corresponding to \(a\). Each root has an order \(d\) dividing \(n\), and the roots of order exactly \(d\) are the primitive \(d\)-th roots of unity. For \(n = 6\): order \(1\) is \(1\); order \(2\) is \(-1\); order \(3\) is \(\zeta_6^2, \zeta_6^4\); order \(6\) is \(\zeta_6, \zeta_6^5\).</p>
<p>Sorting the roots of \(x^n - 1\) by order sorts its linear factors into groups, one group for each divisor \(d\) of \(n\). The product of the group belonging to \(d\) is \(\Phi_d(x)\). The whole section is the claim that this sorting, done by geometry in \(\C\), is the factorization of \(x^n - 1\) into irreducibles over \(\Q\): the roots of each order stay together and cannot be separated any further.</p>
</div>

<h2>Cyclotomic polynomials</h2>
<div class="def" data-label="Definition: cyclotomic polynomial">
<p>Let \(\mu_n\) denote the group of \(n\)-th roots of unity over \(\Q\). The <b>\(n\)-th cyclotomic polynomial</b> \(\Phi_n(x)\) is the polynomial whose roots are the primitive \(n\)-th roots of unity:</p>
\[ \Phi_n(x) = \prod_{\substack{\zeta \in \mu_n \\ \zeta \text{ primitive}}} (x - \zeta) = \prod_{\substack{1 \le a \le n \\ \gcd(a, n) = 1}} (x - \zeta_n^a). \]
<p>It is monic of degree \(\varphi(n)\), where \(\varphi\) is Euler's function. Grouping the factors of \(x^n - 1\) by the order of the root gives</p>
\[ x^n - 1 = \prod_{d \mid n} \Phi_d(x), \qquad\text{and so}\qquad n = \sum_{d \mid n} \varphi(d). \]
</div>
<div class="idea" data-label="How to compute them">
<p>The factorization is a recursion: divide \(x^n - 1\) by the cyclotomic polynomials of the proper divisors of \(n\). For a prime \(p\) the only proper divisor is \(1\), so \(\Phi_p(x) = \frac{x^p - 1}{x - 1} = x^{p-1} + \cdots + x + 1\). For \(n = 6\), \(x^6 - 1 = (x - 1)(x + 1)(x^2 + x + 1)\,\Phi_6(x)\) gives \(\Phi_6(x) = x^2 - x + 1\). For \(n = 12\), the divisors \(1, 2, 3, 6\) account for \(x^6 - 1\), so \(\Phi_4(x)\Phi_{12}(x) = x^6 + 1\) and \(\Phi_{12}(x) = \frac{x^6 + 1}{x^2 + 1} = x^4 - x^2 + 1\).</p>
</div>
<div class="scroll-x"><table class="tbl">
<thead><tr><th>Index</th><th>Cyclotomic polynomial</th><th>Degree</th></tr></thead>
<tbody>
<tr><td>\(1\)</td><td>\(x - 1\)</td><td>\(1\)</td></tr>
<tr><td>\(2\)</td><td>\(x + 1\)</td><td>\(1\)</td></tr>
<tr><td>\(3\)</td><td>\(x^2 + x + 1\)</td><td>\(2\)</td></tr>
<tr><td>\(4\)</td><td>\(x^2 + 1\)</td><td>\(2\)</td></tr>
<tr><td>\(5\)</td><td>\(x^4 + x^3 + x^2 + x + 1\)</td><td>\(4\)</td></tr>
<tr><td>\(6\)</td><td>\(x^2 - x + 1\)</td><td>\(2\)</td></tr>
<tr><td>\(8\)</td><td>\(x^4 + 1\)</td><td>\(4\)</td></tr>
<tr><td>\(9\)</td><td>\(x^6 + x^3 + 1\)</td><td>\(6\)</td></tr>
<tr><td>\(10\)</td><td>\(x^4 - x^3 + x^2 - x + 1\)</td><td>\(4\)</td></tr>
<tr><td>\(12\)</td><td>\(x^4 - x^2 + 1\)</td><td>\(4\)</td></tr>
</tbody></table></div>

<h2>Integer coefficients and irreducibility</h2>
<div class="thm" data-label="Lemma 40, Theorem 41 and Corollary 42">
<p>The cyclotomic polynomial \(\Phi_n(x)\) is a monic polynomial in \(\Z[x]\) of degree \(\varphi(n)\), and it is irreducible. Hence it is the minimal polynomial over \(\Q\) of every primitive \(n\)-th root of unity, and</p>
\[ [\Q(\zeta_n) : \Q] = \varphi(n). \]
</div>
<div class="idea" data-label="Why the coefficients are integers">
<p>The product defining \(\Phi_n\) involves complex numbers, so even rational coefficients are not obvious. Induct on \(n\): \(x^n - 1 = A(x)\,\Phi_n(x)\), where \(A\) is the product of the \(\Phi_d\) over the proper divisors \(d\) of \(n\), a monic polynomial with integer coefficients by induction. Dividing a polynomial with integer coefficients by a <em>monic</em> integer polynomial never creates a denominator, so the quotient \(\Phi_n\) has integer coefficients.</p>
</div>
<div class="idea" data-label="Why it is irreducible: all primitive roots are forced into one factor">
<p>Let \(f\) be the minimal polynomial of one primitive root \(\zeta\); it is a factor of \(\Phi_n\), say \(\Phi_n = fg\). The goal is to show that every other primitive root \(\zeta^a\), \(\gcd(a, n) = 1\), is also a root of \(f\), so that \(f = \Phi_n\). Writing \(a\) as a product of primes not dividing \(n\), it is enough to show: <b>if \(\zeta\) is a root of \(f\) and \(p\) is a prime not dividing \(n\), then \(\zeta^p\) is a root of \(f\).</b></p>
<p>Raising to the \(p\)-th power is not an algebraic operation over \(\Q\). Modulo \(p\) it is: it is the Frobenius map, and there \(g(x^p) = g(x)^p\). So reduce mod \(p\). If \(\zeta^p\) were a root of \(g\), then \(f(x)\) would divide \(g(x^p)\), and mod \(p\) this says \(\bar f\) divides \(\bar g^{\,p}\). Then \(\bar f\) and \(\bar g\) share a factor, so \(\bar\Phi_n = \bar f\bar g\), and with it \(x^n - 1\), has a repeated root in characteristic \(p\). But \(x^n - 1\) is separable when \(p \nmid n\): its derivative \(nx^{n-1}\) has only the root \(0\). Contradiction.</p>
</div>
<div class="idea" data-label="What the theorem means">
<p>All \(\varphi(n)\) primitive \(n\)-th roots of unity are algebraically indistinguishable over \(\Q\): no polynomial equation with rational coefficients is satisfied by \(\zeta_n\) and not by \(\zeta_n^a\) when \(\gcd(a, n) = 1\). By <a href="#s13-1/i-theorem-8">Theorem 8</a>, for each such \(a\) there is an isomorphism of \(\Q(\zeta_n)\) with itself sending \(\zeta_n\) to \(\zeta_n^a\). These \(\varphi(n)\) maps form a group isomorphic to \((\Z/n\Z)^\times\), the Galois group of the cyclotomic field (<a href="#s14-5/i-theorem-26">§14.5</a>).</p>
</div>
<div class="eg" data-label="Example: the 8th roots of unity">
<p>\(\zeta_8 = e^{2\pi i/8} = \frac{1 + i}{\sqrt{2}}\) has minimal polynomial \(\Phi_8(x) = x^4 + 1\), and \([\Q(\zeta_8) : \Q] = \varphi(8) = 4\). The field contains \(\zeta_8^2 = i\) and \(\zeta_8 + \zeta_8^7 = \zeta_8 + \zeta_8^{-1} = 2\cos 45^\circ = \sqrt{2}\), so \(\Q(i, \sqrt{2}) \subseteq \Q(\zeta_8)\). Conversely \(\zeta_8 = (1 + i)/\sqrt{2} \in \Q(i, \sqrt{2})\). Hence \(\Q(\zeta_8) = \Q(i, \sqrt{2})\).</p>
</div>
<div class="warn" data-label="Pitfall: two things the theorem does not say">
<p>First, \(x^{n-1} + \cdots + x + 1 = \frac{x^n - 1}{x - 1}\) is the product of \(\Phi_d\) over <em>all</em> divisors \(d \gt 1\) of \(n\). It equals \(\Phi_n\) only when \(n\) is prime: for \(n = 4\) it is \((x + 1)(x^2 + 1)\). Second, irreducibility is a statement over \(\Q\). \(\Phi_8(x) = x^4 + 1\) factors over \(\Q(i)\) as \((x^2 - i)(x^2 + i)\) and over \(\Q(\sqrt{2})\) as \((x^2 + \sqrt{2}x + 1)(x^2 - \sqrt{2}x + 1)\), and it is reducible modulo every prime (<a href="#s14-3/i-corollary-16">§14.3</a>).</p>
</div>

<h2>See it</h2>
<p>The figure colors the \(n\)-th roots of unity by their order and shows the matching factorization of \(x^n - 1\). Compare \(n = 12\) with a prime such as \(n = 7\), where every root except \(1\) is primitive.</p>
<div class="demo" data-demo="cyclo" data-n="12"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Compute \(\Phi_9(x)\) and \([\Q(\zeta_9) : \Q]\).</summary><div class="sol">
<p>The divisors of \(9\) are \(1, 3, 9\), and \(\Phi_1(x)\Phi_3(x) = x^3 - 1\). So \(\Phi_9(x) = \frac{x^9 - 1}{x^3 - 1} = x^6 + x^3 + 1\), and the degree is \(\varphi(9) = 6\).</p>
</div></details>
<details class="ex"><summary>Is \(\Q(\zeta_3) = \Q(\zeta_6)\)?</summary><div class="sol">
<p>Yes. \(-\zeta_3^2 = e^{i\pi}e^{4\pi i/3} = e^{\pi i/3} = \zeta_6\), so \(\zeta_6 \in \Q(\zeta_3)\), and \(\zeta_3 = \zeta_6^2 \in \Q(\zeta_6)\). Both are \(\Q(\sqrt{-3})\), of degree \(\varphi(3) = \varphi(6) = 2\). In general, for odd \(n\), \(-\zeta_n\) is a primitive \(2n\)-th root of unity and \(\Q(\zeta_{2n}) = \Q(\zeta_n)\).</p>
</div></details>
<details class="ex"><summary>What is the minimal polynomial of \(\zeta_8\) over \(\Q(i)\)?</summary><div class="sol">
<p>\(\Q(i) \subseteq \Q(\zeta_8)\) and \([\Q(\zeta_8) : \Q(i)] = 4/2 = 2\) by the tower law. Since \(\zeta_8^2 = i\), \(\zeta_8\) is a root of \(x^2 - i\), which has the right degree, so it is the minimal polynomial. Over \(\Q(i)\) the polynomial \(\Phi_8\) splits into the two irreducible factors \(x^2 - i\) and \(x^2 + i\).</p>
</div></details>
<details class="ex"><summary>Where does the proof of irreducibility use that the prime \(p\) does not divide \(n\)?</summary><div class="sol">
<p>Twice. First, \(\zeta^p\) must again be a primitive \(n\)-th root of unity, and its order \(n/\gcd(n, p)\) equals \(n\) only if \(p \nmid n\). Second, the contradiction comes from \(x^n - 1\) having no repeated roots in characteristic \(p\), which holds exactly when \(p \nmid n\).</p>
</div></details>
<details class="ex"><summary>For which \(n\) is \(\Q(\zeta_n)\) a quadratic extension of \(\Q\)?</summary><div class="sol">
<p>When \(\varphi(n) = 2\), that is, for \(n = 3, 4, 6\). The fields are \(\Q(\zeta_3) = \Q(\zeta_6) = \Q(\sqrt{-3})\) and \(\Q(\zeta_4) = \Q(i)\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>\(x^n - 1 = \prod_{d \mid n} \Phi_d(x)\) is the factorization of \(x^n - 1\) into irreducibles over \(\Q\), one factor for each possible order of a root. \(\Phi_n\) is the minimal polynomial of \(\zeta_n\), so \([\Q(\zeta_n) : \Q] = \varphi(n)\), and any primitive \(n\)-th root of unity can be exchanged with any other by an isomorphism of \(\Q(\zeta_n)\).</p>
</div>`
  });

  DF.detail('s13-6', [
    { k: 'def', t: String.raw`The group \(\mu_n\) of \(n\)-th roots of unity; Euler's function`, h: String.raw`
<p>The goal of the section is to prove that the cyclotomic extension \(\Q(\zeta_n)/\Q\), generated by the \(n\)-th roots of unity over \(\Q\), has degree \(\varphi(n)\), where \(\varphi\) is Euler's function: \(\varphi(n)\) is the number of integers \(a\), \(1 \le a \le n\), relatively prime to \(n\), which is the order of the group \((\Z/n\Z)^\times\).</p>
<p>Let \(\mu_n\) denote the <b>group of \(n\)-th roots of unity</b> over \(\Q\). Then \(\Z/n\Z \cong \mu_n\) as groups (addition on the left, multiplication on the right) by the map \(a \mapsto \zeta_n^a\), for a fixed primitive \(n\)-th root of unity \(\zeta_n\). The primitive \(n\)-th roots of unity correspond to the residue classes prime to \(n\), so there are precisely \(\varphi(n)\) of them.</p>
<p>If \(d\) divides \(n\) and \(\zeta\) is a \(d\)-th root of unity, then \(\zeta^n = (\zeta^d)^{n/d} = 1\). Hence \(\mu_d \subseteq \mu_n\) for all \(d \mid n\). Conversely, the order of any element of \(\mu_n\) divides \(n\).</p>` },
    { k: 'def', t: String.raw`The \(n\)-th cyclotomic polynomial \(\Phi_n(x)\)`, h: String.raw`
<p>The <b>\(n\)-th cyclotomic polynomial</b> \(\Phi_n(x)\) is the polynomial whose roots are the primitive \(n\)-th roots of unity:</p>
\[ \Phi_n(x) = \prod_{\substack{\zeta \in \mu_n \\ \zeta \text{ primitive}}} (x - \zeta) = \prod_{\substack{1 \le a \le n \\ \gcd(a, n) = 1}} (x - \zeta_n^a), \]
<p>which is of degree \(\varphi(n)\).</p>` },
    { k: 'rem', t: String.raw`The factorization \(x^n - 1 = \prod_{d \mid n} \Phi_d(x)\)`, h: String.raw`
<p>The roots of \(x^n - 1\) are precisely the \(n\)-th roots of unity, so \(x^n - 1 = \prod_{\zeta \in \mu_n}(x - \zeta)\). Grouping together the factors \(x - \zeta\) where \(\zeta\) has order \(d\) in \(\mu_n\) (i.e. \(\zeta\) is a primitive \(d\)-th root of unity) gives</p>
\[ x^n - 1 = \prod_{d \mid n}\ \prod_{\substack{\zeta \in \mu_d \\ \zeta \text{ primitive}}} (x - \zeta) = \prod_{d \mid n} \Phi_d(x). \]
<p>Comparing degrees gives the identity</p>
\[ n = \sum_{d \mid n} \varphi(d). \]
<p>The factorization computes \(\Phi_n(x)\) recursively: \(\Phi_n(x) = (x^n - 1)\big/\prod_{d \mid n,\ d \lt n}\Phi_d(x)\).</p>` },
    { k: 'ex', t: 'The first cyclotomic polynomials', h: String.raw`
<p>Clearly \(\Phi_1(x) = x - 1\) and \(\Phi_2(x) = x + 1\). Then \(x^3 - 1 = \Phi_1(x)\Phi_3(x) = (x - 1)\Phi_3(x)\) gives \(\Phi_3(x) = x^2 + x + 1\), and \(x^4 - 1 = \Phi_1(x)\Phi_2(x)\Phi_4(x) = (x - 1)(x + 1)\Phi_4(x)\) gives \(\Phi_4(x) = x^2 + 1\). For \(p\) a prime, \(\Phi_p(x) = x^{p-1} + x^{p-2} + \cdots + x + 1\). Continuing:</p>
\[ \begin{aligned} \Phi_5(x) & = x^4 + x^3 + x^2 + x + 1 \\ \Phi_6(x) & = x^2 - x + 1 \\ \Phi_7(x) & = x^6 + x^5 + x^4 + x^3 + x^2 + x + 1 \\ \Phi_8(x) & = x^4 + 1 \\ \Phi_9(x) & = x^6 + x^3 + 1 \\ \Phi_{10}(x) & = x^4 - x^3 + x^2 - x + 1 \\ \Phi_{11}(x) & = x^{10} + x^9 + \cdots + x + 1 \\ \Phi_{12}(x) & = x^4 - x^2 + 1. \end{aligned} \]` },
    { k: 'lem', n: 'Lemma 40', t: String.raw`\(\Phi_n(x)\) has integer coefficients`, h: String.raw`
<p>The cyclotomic polynomial \(\Phi_n(x)\) is a monic polynomial in \(\Z[x]\) of degree \(\varphi(n)\).</p>`, pl: 'Proof', p: String.raw`
<p>Monic of degree \(\varphi(n)\) is clear from the definition. For the coefficients use induction on \(n\); the case \(n = 1\) is \(\Phi_1 = x - 1\). Assume \(\Phi_d(x) \in \Z[x]\) for all \(1 \le d \lt n\). Then \(x^n - 1 = f(x)\Phi_n(x)\), where</p>
\[ f(x) = \prod_{\substack{d \mid n \\ d \lt n}} \Phi_d(x) \]
<p>is monic with coefficients in \(\Z\). Now \(f(x)\) divides \(x^n - 1\) in \(F[x]\), where \(F = \Q(\zeta_n)\), and both polynomials have coefficients in \(\Q\). By uniqueness of quotient and remainder in the Division Algorithm, \(f(x)\) divides \(x^n - 1\) in \(\Q[x]\), so \(\Phi_n(x) \in \Q[x]\). By Gauss's Lemma (or simply because division by a monic integer polynomial introduces no denominators), \(f(x)\) divides \(x^n - 1\) in \(\Z[x]\). Hence \(\Phi_n(x) \in \Z[x]\).</p>` },
    { k: 'rem', t: 'The coefficients are not always 0 and ±1', h: String.raw`
<p>All the coefficients of \(\Phi_n(x)\) in the examples above are \(0\) or \(\pm 1\), but this is not true in general: it is known that there are cyclotomic polynomials with arbitrarily large coefficients. (The first exception is \(n = 105\), where a coefficient \(-2\) appears.)</p>` },
    { k: 'thm', n: 'Theorem 41', t: String.raw`\(\Phi_n(x)\) is irreducible`, h: String.raw`
<p>The cyclotomic polynomial \(\Phi_n(x)\) is an irreducible monic polynomial in \(\Z[x]\) of degree \(\varphi(n)\).</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Setup.</span> Suppose \(\Phi_n(x) = f(x)g(x)\) with \(f, g\) monic in \(\Z[x]\) and \(f\) irreducible. Let \(\zeta\) be a primitive \(n\)-th root of unity which is a root of \(f\), so that \(f\) is the minimal polynomial of \(\zeta\) over \(\Q\). Let \(p\) be any prime not dividing \(n\). Then \(\zeta^p\) is again a primitive \(n\)-th root of unity, hence a root of \(f\) or of \(g\).</p>
<p><span class="step">\(\zeta^p\) is not a root of \(g\).</span> Suppose \(g(\zeta^p) = 0\). Then \(\zeta\) is a root of \(g(x^p)\), so \(f(x)\) divides \(g(x^p)\) in \(\Z[x]\): \(g(x^p) = f(x)h(x)\) with \(h \in \Z[x]\). Reduce mod \(p\): \(\bar g(x^p) = \bar f(x)\bar h(x)\) in \(\F_p[x]\). By Frobenius, \(\bar g(x^p) = (\bar g(x))^p\), so</p>
\[ (\bar g(x))^p = \bar f(x)\,\bar h(x) \]
<p>in the unique factorization domain \(\F_p[x]\). Hence \(\bar f\) and \(\bar g\) have a factor in common. Since \(\bar\Phi_n = \bar f\bar g\), the polynomial \(\bar\Phi_n(x)\) has a multiple root, and so does \(x^n - 1\) over \(\F_p\), which has \(\bar\Phi_n\) as a factor. This contradicts the fact that \(x^n - 1\) has \(n\) distinct roots over any field of characteristic not dividing \(n\) (<a href="#s13-5/i-proposition-33">Proposition 33</a> and the examples after it).</p>
<p><span class="step">All primitive roots are roots of \(f\).</span> So \(\zeta^p\) is a root of \(f\), for every root \(\zeta\) of \(f\) and every prime \(p \nmid n\). If \(a\) is relatively prime to \(n\), write \(a = p_1p_2 \cdots p_k\) as a product of (not necessarily distinct) primes not dividing \(n\); then \(\zeta^{p_1}\) is a root of \(f\), so \((\zeta^{p_1})^{p_2}\) is a root of \(f\), and so on: \(\zeta^a\) is a root of \(f\). Thus every primitive \(n\)-th root of unity is a root of \(f\), so \(f = \Phi_n\) and \(\Phi_n\) is irreducible.</p>` },
    { k: 'cor', n: 'Corollary 42', t: String.raw`\([\Q(\zeta_n) : \Q] = \varphi(n)\)`, h: String.raw`
<p>The degree over \(\Q\) of the cyclotomic field of \(n\)-th roots of unity is \(\varphi(n)\):</p>
\[ [\Q(\zeta_n) : \Q] = \varphi(n). \]`, pl: 'Proof', p: String.raw`
<p>By Theorem 41, \(\Phi_n(x)\) is the minimal polynomial over \(\Q\) of any primitive \(n\)-th root of unity \(\zeta_n\), and it has degree \(\varphi(n)\). Apply <a href="#s13-2/i-proposition-11">Proposition 11</a>.</p>` },
    { k: 'ex', t: String.raw`Example: \(\Q(\zeta_8) = \Q(i, \sqrt{2})\)`, h: String.raw`
<p>The cyclotomic field \(\Q(\zeta_8)\) of the \(8\)-th roots of unity has degree \(\varphi(8) = 4\) over \(\Q\). It contains the \(4\)-th roots of unity, so \(\Q(i) \subset \Q(\zeta_8)\), and it contains \(\zeta_8 + \zeta_8^7 = \sqrt{2}\). It follows that</p>
\[ \Q(\zeta_8) = \Q(i, \sqrt{2}), \]
<p>since \(\Q(i, \sqrt{2})\) is a subfield of degree \(4\) (and directly, \(\zeta_8 = \frac{\sqrt{2}}{2} + i\frac{\sqrt{2}}{2}\)).</p>` },
    { k: 'rem', t: 'Applications mentioned in the book', h: String.raw`
<p>Cyclotomic polynomials give a proof that for any \(n\) there are infinitely many primes congruent to \(1\) modulo \(n\); and the complete factorization of \(\Phi_\ell(x)\) in \(\F_p[x]\), for a prime \(\ell\), can be described explicitly. Both are developed in the exercises of the section. Cyclotomic fields return in <a href="#s14-5">§14.5</a>, where their Galois groups are computed.</p>` }
  ]);
})();
