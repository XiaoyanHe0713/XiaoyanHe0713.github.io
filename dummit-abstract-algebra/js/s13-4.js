/* §13.4 Splitting Fields and Algebraic Closures */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c13', {
    id: 's13-4', num: '13.4', title: 'Splitting Fields and Algebraic Closures', page: 536,
    blurb: 'The smallest field containing all roots of a polynomial exists and is unique up to isomorphism; algebraic closures.',
    html: String.raw`
<p class="lede">Adjoining one root of a polynomial need not give you the others. A splitting field is the smallest extension in which a polynomial has all its roots, an algebraic closure is the smallest in which every polynomial does, and the central theorem of the section says that both are unique up to isomorphism, however they are built.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: one root is not all roots">
<p>\(\Q(\sqrt{2})\) contains both roots \(\pm\sqrt{2}\) of \(x^2 - 2\). Cubics behave differently. \(\Q(\sqrt[3]{2})\) lies inside \(\R\), while the other two roots of \(x^3 - 2\) are not real. Over \(\Q(\sqrt[3]{2})\) the polynomial has only partly come apart:</p>
\[ x^3 - 2 = (x - \sqrt[3]{2})\,\bigl(x^2 + \sqrt[3]{2}\,x + \sqrt[3]{4}\bigr), \]
<p>and the quadratic factor is still irreducible there, since its roots are not real. To get all three roots you must adjoin a root of that factor as well, a second step of degree \(2\). The field containing all the roots has degree \(3 \cdot 2 = 6\), not \(3\).</p>
<p>Think of a splitting field as the end of a process: adjoin a root, factor again over the bigger field, adjoin a root of what is left, and repeat until only linear factors remain. The section answers two questions about this process. How big can the result be? At most \(n!\). Does the result depend on the order in which the roots were adjoined, or on where they were found? It does not.</p>
</div>

<h2>Splitting fields</h2>
<div class="def" data-label="Definition: splitting field">
<p>Let \(f(x) \in F[x]\). An extension \(K\) of \(F\) is a <b>splitting field</b> for \(f(x)\) if \(f(x)\) factors completely into linear factors (<b>splits completely</b>) in \(K[x]\) and does not do so over any proper subfield of \(K\) containing \(F\). Equivalently, \(f\) splits completely in \(K[x]\) and \(K\) is generated over \(F\) by the roots of \(f\).</p>
</div>
<div class="thm" data-label="Theorem 25 and Proposition 26">
<p>For any field \(F\) and any \(f(x) \in F[x]\) there exists a splitting field for \(f(x)\). A splitting field of a polynomial of degree \(n\) over \(F\) has degree at most \(n!\) over \(F\).</p>
</div>
<div class="idea" data-label="Why n factorial, and when it is smaller">
<p>The first root costs at most \(n\): its minimal polynomial divides \(f\). Over \(F(\alpha_1)\) a linear factor splits off and what remains has degree \(n - 1\), so the next root costs at most \(n - 1\), and so on. The tower law gives at most \(n(n-1) \cdots 2 \cdot 1\). The bound is reached when the leftover factor is still irreducible at every stage, as for \(x^3 - 2\), where \(6 = 3!\). It is far from reached when the roots are rational expressions in one another: \(x^4 + 4 = (x^2 + 2x + 2)(x^2 - 2x + 2)\) has the roots \(\pm 1 \pm i\) and splitting field \(\Q(i)\), of degree \(2\) rather than \(24\).</p>
</div>
<p>The examples of the section, all over the base field \(\Q\):</p>
<div class="scroll-x"><table class="tbl">
<thead><tr><th>Polynomial</th><th>Roots</th><th>Splitting field</th><th>Degree</th></tr></thead>
<tbody>
<tr><td>\(x^2 - 2\)</td><td>\(\pm\sqrt{2}\)</td><td>\(\Q(\sqrt{2})\)</td><td>\(2\)</td></tr>
<tr><td>\((x^2 - 2)(x^2 - 3)\)</td><td>\(\pm\sqrt{2},\ \pm\sqrt{3}\)</td><td>\(\Q(\sqrt{2}, \sqrt{3})\)</td><td>\(4\)</td></tr>
<tr><td>\(x^3 - 2\)</td><td>\(\sqrt[3]{2},\ \zeta_3\sqrt[3]{2},\ \zeta_3^2\sqrt[3]{2}\)</td><td>\(\Q(\sqrt[3]{2}, \sqrt{-3})\)</td><td>\(6\)</td></tr>
<tr><td>\(x^4 + 4\)</td><td>\(\pm 1 \pm i\)</td><td>\(\Q(i)\)</td><td>\(2\)</td></tr>
<tr><td>\(x^n - 1\)</td><td>\(\zeta_n^k\), \(0 \le k \lt n\)</td><td>\(\Q(\zeta_n)\)</td><td>\(\varphi(n)\) (§13.6)</td></tr>
<tr><td>\(x^p - 2\), \(p\) prime</td><td>\(\zeta_p^k\sqrt[p]{2}\), \(0 \le k \lt p\)</td><td>\(\Q(\sqrt[p]{2}, \zeta_p)\)</td><td>\(p(p-1)\)</td></tr>
</tbody></table></div>
<div class="eg" data-label="Example: all three cube roots of 2">
<p>Let \(\zeta = \zeta_3 = \frac{-1 + \sqrt{-3}}{2}\). A field containing all three roots of \(x^3 - 2\) contains the quotient \(\zeta\sqrt[3]{2}/\sqrt[3]{2} = \zeta\), hence \(\sqrt{-3}\). Conversely \(\sqrt[3]{2}\) and \(\sqrt{-3}\) produce all three roots. So the splitting field is \(K = \Q(\sqrt[3]{2}, \sqrt{-3})\). Since \(\sqrt{-3}\) is not real, it is not in \(\Q(\sqrt[3]{2})\), so it has degree exactly \(2\) over that field, and \([K : \Q] = 6\). The known subfields:</p>
<svg class="fig" viewBox="0 0 420 232" style="max-width:440px" role="img" aria-label="Subfields of the splitting field of x cubed minus 2: one quadratic field and three cubic fields between Q and K">
<line x1="146" y1="30" x2="62" y2="124" class="sm" stroke-width="1.4"/>
<line x1="157" y1="30" x2="168" y2="84" class="sm" stroke-width="1.4"/>
<line x1="176" y1="30" x2="254" y2="84" class="sm" stroke-width="1.4"/>
<line x1="196" y1="30" x2="344" y2="84" class="sm" stroke-width="1.4"/>
<line x1="60" y1="148" x2="138" y2="205" class="sm" stroke-width="1.4"/>
<line x1="170" y1="108" x2="153" y2="203" class="sm" stroke-width="1.4"/>
<line x1="262" y1="108" x2="161" y2="203" class="sm" stroke-width="1.4"/>
<line x1="352" y1="108" x2="170" y2="207" class="sm" stroke-width="1.4"/>
<text x="150" y="22" text-anchor="middle" font-size="15">K = ℚ(∛2, √−3)</text>
<text x="52" y="142" text-anchor="middle" font-size="14">ℚ(√−3)</text>
<text x="172" y="102" text-anchor="middle" font-size="14">ℚ(∛2)</text>
<text x="264" y="102" text-anchor="middle" font-size="14">ℚ(ζ∛2)</text>
<text x="358" y="102" text-anchor="middle" font-size="14">ℚ(ζ²∛2)</text>
<text x="150" y="222" text-anchor="middle" font-size="15">ℚ</text>
<text x="94" y="74" text-anchor="middle" font-size="12" class="fm">3</text>
<text x="172" y="64" text-anchor="middle" font-size="12" class="fm">2</text>
<text x="223" y="76" text-anchor="middle" font-size="12" class="fm">2</text>
<text x="284" y="54" text-anchor="middle" font-size="12" class="fm">2</text>
<text x="88" y="186" text-anchor="middle" font-size="12" class="fm">2</text>
<text x="172" y="164" text-anchor="middle" font-size="12" class="fm">3</text>
<text x="222" y="166" text-anchor="middle" font-size="12" class="fm">3</text>
<text x="286" y="140" text-anchor="middle" font-size="12" class="fm">3</text>
</svg>
</div>
<div class="idea" data-label="Roots of unity turn up uninvited">
<p>The roots of \(x^n - a\) are \(\sqrt[n]{a}\) times the \(n\)-th roots of unity, so the quotient of two roots is a root of unity. The splitting field of \(x^n - a\) therefore always contains the roots of \(x^n - 1\), whether you asked for them or not. In \(\C\) these are the \(n\) points \(e^{2\pi i k/n}\) equally spaced on the unit circle. They form a cyclic group; a generator is a <b>primitive \(n\)-th root of unity</b> \(\zeta_n\), and \(\Q(\zeta_n)\), the splitting field of \(x^n - 1\), is the <b>cyclotomic field</b> of \(n\)-th roots of unity. §13.6 computes its degree.</p>
</div>
<div class="warn" data-label="Pitfall: the degree of f does not determine the degree of its splitting field">
<p>Both \(x^4 + 4\) and \(x^4 - 2\) have degree \(4\). The first has splitting field \(\Q(i)\) of degree \(2\). The second has roots \(\pm\sqrt[4]{2}, \pm i\sqrt[4]{2}\) and splitting field \(\Q(\sqrt[4]{2}, i)\) of degree \(8\). Find the roots, find generators, and compute the degree with a tower. Do not guess from \(\deg f\). The base field matters too: over \(\R\) every splitting field has degree \(1\) or \(2\).</p>
</div>

<h2>Uniqueness: extend one root at a time</h2>
<div class="thm" data-label="Theorem 27 and Corollary 28">
<p>Let \(\varphi : F \to F'\) be an isomorphism of fields, \(f(x) \in F[x]\), and \(f'(x) \in F'[x]\) the polynomial obtained by applying \(\varphi\) to the coefficients of \(f(x)\). Let \(E\) be a splitting field for \(f(x)\) over \(F\) and \(E'\) a splitting field for \(f'(x)\) over \(F'\). Then \(\varphi\) extends to an isomorphism \(\sigma : E \to E'\). In particular, any two splitting fields for \(f(x)\) over \(F\) are isomorphic by an isomorphism that is the identity on \(F\).</p>
</div>
<div class="idea" data-label="Why it is true">
<p>Induct on \(\deg f\). Choose an irreducible factor \(p(x)\) of \(f(x)\), a root \(\alpha \in E\) of \(p\), and a root \(\beta \in E'\) of \(p'\). <a href="#s13-1/i-theorem-8">Theorem 8</a> extends \(\varphi\) to an isomorphism \(\sigma_1 : F(\alpha) \to F'(\beta)\) with \(\alpha \mapsto \beta\). Now \(E\) is a splitting field of \(f(x)/(x - \alpha)\) over the bigger field \(F(\alpha)\), likewise \(E'\) over \(F'(\beta)\), and the degree has dropped by one. So \(\sigma_1\) extends to \(E\) by induction.</p>
<p>This is why Theorem 8 was stated for an isomorphism between two <em>different</em> base fields and not just for the identity: after the first step the base fields are \(F(\alpha)\) and \(F'(\beta)\), which are identified only through \(\sigma_1\).</p>
</div>
<div class="idea" data-label="What uniqueness does and does not say">
<p>It licenses the phrase "<em>the</em> splitting field of \(f\)". It does not say that the isomorphism is unique. At every step of the induction you chose which root \(\beta\) to send \(\alpha\) to, and different choices give different isomorphisms. Take \(E' = E\): the choices are then the isomorphisms of \(E\) with itself that fix \(F\). For the splitting field of \(x^3 - 2\) there are \(3\) possible images for \(\sqrt[3]{2}\), then \(2\) possible images for \(\sqrt{-3}\), so \(6 = [K : \Q]\) such maps. Counting them is where <a href="#s14-1">Chapter 14</a> begins.</p>
</div>

<h2>Algebraic closures</h2>
<div class="def" data-label="Definition: algebraic closure, algebraically closed">
<p>A field \(\ol{F}\) is an <b>algebraic closure</b> of \(F\) if \(\ol{F}\) is algebraic over \(F\) and every polynomial \(f(x) \in F[x]\) splits completely over \(\ol{F}\). A field \(K\) is <b>algebraically closed</b> if every nonconstant polynomial with coefficients in \(K\) has a root in \(K\); then every polynomial in \(K[x]\) splits completely over \(K\).</p>
</div>
<div class="thm" data-label="Propositions 29, 30 and 31">
<p>An algebraic closure \(\ol{F}\) of \(F\) is algebraically closed. For any field \(F\) there is an algebraically closed field \(K\) containing \(F\), and the set of elements of \(K\) that are algebraic over \(F\) is an algebraic closure of \(F\). An algebraic closure of \(F\) is unique up to isomorphism.</p>
</div>
<div class="idea" data-label="How to picture it">
<p>An algebraic closure is the splitting field of <em>all</em> polynomials over \(F\) at once: a copy of every finite extension of \(F\) sits inside it. The two demands in the definition keep it from being too small or too large. "Every polynomial splits" makes it big enough. "Algebraic over \(F\)" makes it no bigger than necessary. \(\C\) is algebraically closed and contains \(\Q\), but \(\C\) is not an algebraic closure of \(\Q\), because \(\pi \in \C\) is transcendental. The algebraic closure of \(\Q\) inside \(\C\) is the countable field \(\ol{\Q}\) of algebraic numbers.</p>
<p>Proposition 29 says the process stops after one step. A root \(\alpha\) of a polynomial with coefficients in \(\ol{F}\) is algebraic over \(\ol{F}\), and \(\ol{F}\) is algebraic over \(F\), so \(\alpha\) is algebraic over \(F\) by <a href="#s13-2/i-theorem-20">Theorem 20</a>. Its minimal polynomial over \(F\) already splits in \(\ol{F}\), so \(\alpha \in \ol{F}\).</p>
</div>
<div class="idea" data-label="Why existence needs a trick">
<p>For finitely many polynomials, take the splitting field of their product. For infinitely many there is no product, and splitting fields built separately do not sit in a common field where they could be combined. Artin's device: introduce one new variable \(x_f\) for every nonconstant monic \(f \in F[x]\), and in the enormous polynomial ring \(F[\dots, x_f, \dots]\) set every \(f(x_f)\) to zero at once, by passing to the quotient by a maximal ideal containing all the \(f(x_f)\). The quotient is a field in which every \(f\) has a root, the class of \(x_f\). It is the construction \(F[x]/(p(x))\) of §13.1 carried out for all polynomials simultaneously. Zorn's Lemma supplies the maximal ideal, and the one thing to check is that the \(f(x_f)\) do not generate the whole ring. Repeating the construction countably many times and taking the union gives an algebraically closed field.</p>
</div>
<div class="thm" data-label="Fundamental Theorem of Algebra and Corollary 32">
<p>The field \(\C\) is algebraically closed (proved in <a href="#s14-6/i-theorem-35">§14.6</a>). Hence \(\C\) contains an algebraic closure of each of its subfields; in particular \(\ol{\Q}\), the set of complex numbers algebraic over \(\Q\), is an algebraic closure of \(\Q\).</p>
</div>
<p>The practical consequence: all computations with elements algebraic over \(F\) can be regarded as taking place inside one large field \(\ol{F}\), and composites of algebraic extensions make sense there. For \(\Q\) and its finite extensions that field may be taken inside \(\C\).</p>

<h2>See it</h2>
<p>The figure plots the roots of a polynomial and names its splitting field. Compare \(x^3 - 2\) with \(x^4 + 1\): the roots of \(x^4 + 1\) are the primitive \(8\)-th roots of unity, all powers of any one of them, so a single root generates the whole splitting field.</p>
<div class="demo" data-demo="roots" data-poly="x3-2"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>What is the splitting field of \(x^4 - 2\) over \(\Q\), and what is its degree?</summary><div class="sol">
<p>The roots are \(\pm\sqrt[4]{2}\) and \(\pm i\sqrt[4]{2}\). A field containing them contains the quotient \(i\), and \(\sqrt[4]{2}\) and \(i\) generate all four roots, so \(K = \Q(\sqrt[4]{2}, i)\). Now \([\Q(\sqrt[4]{2}) : \Q] = 4\) by Eisenstein, and \(i\) is not in this real field, so \(i\) has degree \(2\) over it. Hence \([K : \Q] = 8\), which is less than \(4! = 24\).</p>
</div></details>
<details class="ex"><summary>The splitting field of \(x^3 - 2\) over \(\Q\) has degree \(6\). What is the degree of its splitting field over \(\Q(\sqrt{-3})\)? Over \(\R\)?</summary><div class="sol">
<p>Over \(F = \Q(\sqrt{-3})\) the splitting field is \(F(\sqrt[3]{2}) = K\), and \([K : F] = 6/2 = 3\) by the tower law; so \(x^3 - 2\) stays irreducible over \(\Q(\sqrt{-3})\). Over \(\R\) the splitting field is \(\R(\zeta_3) = \C\), of degree \(2\): one root is already in \(\R\). A splitting field is always a splitting field <em>over</em> a specified base field.</p>
</div></details>
<details class="ex"><summary>Is \(\C\) an algebraic closure of \(\Q\)? Of \(\R\)?</summary><div class="sol">
<p>Not of \(\Q\): \(\C\) is algebraically closed but not algebraic over \(\Q\), since it contains transcendental numbers. It is an algebraic closure of \(\R\): \([\C : \R] = 2\) is finite, so \(\C/\R\) is algebraic, and \(\C\) is algebraically closed by the Fundamental Theorem of Algebra.</p>
</div></details>
<details class="ex"><summary>\(\Q(\zeta_5)\) is obtained by adjoining a single root of \(x^4 + x^3 + x^2 + x + 1\). Why is it already the splitting field of that polynomial?</summary><div class="sol">
<p>The four roots are \(\zeta_5, \zeta_5^2, \zeta_5^3, \zeta_5^4\), all powers of the one root adjoined. So the polynomial splits over \(\Q(\zeta_5)\), and the splitting field has degree \(4\) (the polynomial is irreducible), far below \(4! = 24\). This is typical when the roots are polynomial expressions in one another.</p>
</div></details>
<details class="ex"><summary>Can a finite field be algebraically closed?</summary><div class="sol">
<p>No. If \(K = \{a_1, \dots, a_q\}\) is a finite field, the polynomial \((x - a_1)(x - a_2) \cdots (x - a_q) + 1\) takes the value \(1\) at every element of \(K\), so it is a nonconstant polynomial with no root in \(K\). An algebraic closure of \(\F_p\) is an infinite field of characteristic \(p\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>The splitting field of \(f\) over \(F\) is \(F(\text{all roots of } f)\): find the roots, find a small set of generators, and compute the degree with a tower. It is unique up to an isomorphism fixing \(F\), because an isomorphism can always be extended one root at a time; the freedom in that extension is what Galois theory measures. An algebraic closure of \(F\) is algebraic over \(F\) <em>and</em> algebraically closed, and it too is unique up to isomorphism.</p>
</div>`
  });

  DF.detail('s13-4', [
    { k: 'def', t: 'Splitting field; splits completely', h: String.raw`
<p>Let \(F\) be a field and \(f(x) \in F[x]\). The extension field \(K\) of \(F\) is called a <b>splitting field</b> for the polynomial \(f(x)\) if \(f(x)\) factors completely into linear factors (or <b>splits completely</b>) in \(K[x]\) and \(f(x)\) does not factor completely into linear factors over any proper subfield of \(K\) containing \(F\).</p>
<p>If \(f(x)\) has degree \(n\), then \(f(x)\) has at most \(n\) roots in \(F\), and has precisely \(n\) roots in \(F\) (counting multiplicities) if and only if \(f(x)\) splits completely in \(F[x]\).</p>
<p>Because any two splitting fields are isomorphic (Corollary 28), one speaks of <em>the</em> splitting field of a polynomial.</p>` },
    { k: 'thm', n: 'Theorem 25', t: 'Existence of splitting fields', h: String.raw`
<p>For any field \(F\), if \(f(x) \in F[x]\) then there exists an extension \(K\) of \(F\) which is a splitting field for \(f(x)\).</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Step 1: a field in which \(f\) splits.</span> Induction on \(n = \deg f\). If \(n = 1\), take \(E = F\). Let \(n \gt 1\). If all irreducible factors of \(f(x)\) over \(F\) have degree \(1\), take \(E = F\). Otherwise some irreducible factor \(p(x)\) has degree at least \(2\), and by <a href="#s13-1/i-theorem-3">Theorem 3</a> there is an extension \(E_1\) of \(F\) containing a root \(\alpha\) of \(p(x)\). Over \(E_1\), \(f(x) = (x - \alpha)f_1(x)\) with \(\deg f_1 = n - 1\). By induction there is an extension \(E\) of \(E_1\) containing all the roots of \(f_1(x)\). Since \(\alpha \in E\), \(E\) is an extension of \(F\) containing all the roots of \(f(x)\).</p>
<p><span class="step">Step 2: cut down to the roots.</span> Let \(K\) be the intersection of all subfields of \(E\) that contain \(F\) and all the roots of \(f(x)\). Then \(K\) is a field, \(f\) splits completely in \(K[x]\), and a subfield of \(K\) containing \(F\) over which \(f\) splits contains all the roots, hence equals \(K\). So \(K\) is a splitting field for \(f(x)\).</p>` },
    { k: 'def', t: 'Normal extension', h: String.raw`
<p>If \(K\) is an algebraic extension of \(F\) which is the splitting field over \(F\) for a collection of polynomials \(f(x) \in F[x]\), then \(K\) is called a <b>normal</b> extension of \(F\).</p>
<p>The book generally uses the term "splitting field" rather than "normal extension".</p>` },
    { k: 'ex', t: String.raw`Examples (1)–(2): \(x^2 - 2\) and \((x^2 - 2)(x^2 - 3)\)`, h: String.raw`
<p>(1) The splitting field for \(x^2 - 2\) over \(\Q\) is \(\Q(\sqrt{2})\): the two roots are \(\pm\sqrt{2}\) and \(-\sqrt{2} \in \Q(\sqrt{2})\).</p>
<p>(2) The splitting field for \((x^2 - 2)(x^2 - 3)\) is \(\Q(\sqrt{2}, \sqrt{3})\), generated by the roots \(\pm\sqrt{2}, \pm\sqrt{3}\). It has degree \(4\) over \(\Q\) (§13.2). Its known subfields are \(\Q(\sqrt{2})\), \(\Q(\sqrt{3})\) and \(\Q(\sqrt{6})\), each of degree \(2\) over \(\Q\), with \(\Q(\sqrt{2}, \sqrt{3})\) of degree \(2\) over each of them.</p>` },
    { k: 'ex', t: String.raw`Example (3): the splitting field of \(x^3 - 2\) has degree \(6\)`, h: String.raw`
<p>The splitting field of \(x^3 - 2\) over \(\Q\) is not just \(\Q(\sqrt[3]{2})\). The three roots in \(\C\) are</p>
\[ \sqrt[3]{2}, \qquad \sqrt[3]{2}\left(\frac{-1 + i\sqrt{3}}{2}\right), \qquad \sqrt[3]{2}\left(\frac{-1 - i\sqrt{3}}{2}\right), \]
<p>and the last two are not in \(\Q(\sqrt[3]{2})\), whose elements \(a + b\sqrt[3]{2} + c\sqrt[3]{4}\) are all real.</p>
<p>The splitting field \(K\) contains the quotient \(\frac{-1 + \sqrt{-3}}{2}\) of the first two roots, hence \(\sqrt{-3}\); and any field containing \(\sqrt[3]{2}\) and \(\sqrt{-3}\) contains all three roots. So</p>
\[ K = \Q(\sqrt[3]{2}, \sqrt{-3}). \]
<p>Since \(\sqrt{-3}\) satisfies \(x^2 + 3 = 0\), the degree of \(K\) over \(\Q(\sqrt[3]{2})\) is at most \(2\), hence exactly \(2\) because \(\Q(\sqrt[3]{2})\) is not the splitting field. Therefore \([K : \Q] = 6\). Alternatively: \(\Q(\sqrt{-3})\) and \(\Q(\sqrt[3]{2})\) are subfields, so \(2\) and \(3\) divide \([K : \Q] \le 6\).</p>
<p>The known subfields are \(\Q(\sqrt{-3})\), of degree \(2\) over \(\Q\), and the three fields \(\Q(\theta_1), \Q(\theta_2), \Q(\theta_3)\) generated by the individual roots, each of degree \(3\) over \(\Q\).</p>` },
    { k: 'ex', t: String.raw`Example (4): \(x^4 + 4\) has splitting field \(\Q(i)\)`, h: String.raw`
<p>One must be careful when computing splitting fields. Over \(\Q\),</p>
\[ x^4 + 4 = (x^2 + 2)^2 - 4x^2 = (x^2 + 2x + 2)(x^2 - 2x + 2), \]
<p>and the two factors are irreducible (Eisenstein). By the quadratic formula the four roots are \(\pm 1 \pm i\). So the splitting field is \(\Q(i)\), an extension of degree \(2\) of \(\Q\).</p>` },
    { k: 'prop', n: 'Proposition 26', t: String.raw`A splitting field has degree at most \(n!\)`, h: String.raw`
<p>A splitting field of a polynomial of degree \(n\) over \(F\) is of degree at most \(n!\) over \(F\).</p>`, pl: 'Proof', p: String.raw`
<p>Adjoining one root of \(f(x)\) to \(F\) generates an extension \(F_1\) of degree at most \(n\) (equal to \(n\) if and only if \(f(x)\) is irreducible), since the minimal polynomial of the root divides \(f\). Over \(F_1\) the polynomial \(f(x)\) has at least one linear factor, so any other root satisfies an equation of degree at most \(n - 1\) over \(F_1\), and adjoining it gives an extension of degree at most \(n - 1\) of \(F_1\). Continuing, after \(n\) steps all roots have been adjoined, and by the tower law the degree is at most \(n(n-1)(n-2) \cdots 1 = n!\).</p>
<p>The degree can be smaller, as the examples show. The book proves later with Galois theory that a "general" polynomial of degree \(n\) over \(\Q\) has a splitting field of degree exactly \(n!\).</p>` },
    { k: 'def', t: String.raw`Roots of unity; primitive \(n\)-th root of unity; cyclotomic field`, h: String.raw`
<p>The roots of \(x^n - 1\) over \(\Q\) are the <b>\(n\)-th roots of unity</b>. In \(\C\) they are the \(n\) distinct numbers</p>
\[ e^{2\pi k i/n} = \cos\frac{2\pi k}{n} + i\sin\frac{2\pi k}{n}, \qquad k = 0, 1, \dots, n - 1, \]
<p>\(n\) equally spaced points on the unit circle starting at \(1\). In any splitting field \(K\) of \(x^n - 1\) over \(\Q\) the \(n\)-th roots of unity form a group under multiplication, since \(\alpha^n = \beta^n = 1\) implies \((\alpha\beta)^n = 1\). A finite subgroup of the multiplicative group of a field is cyclic (Proposition 18 of Chapter 9), and there are \(n\) distinct roots, so this group is cyclic of order \(n\).</p>
<p>A generator of the cyclic group of all \(n\)-th roots of unity is called a <b>primitive \(n\)-th root of unity</b>. If \(\zeta_n\) is one, the others are the \(\zeta_n^a\) with \(1 \le a \lt n\) relatively prime to \(n\); there are precisely \(\varphi(n)\) of them, where \(\varphi\) is the Euler function. In \(\C\) the usual choice is \(\zeta_n = e^{2\pi i/n}\), the first root of unity counterclockwise from \(1\).</p>
<p>The splitting field of \(x^n - 1\) over \(\Q\) is \(\Q(\zeta_n)\), called the <b>cyclotomic field of \(n\)-th roots of unity</b>.</p>` },
    { k: 'ex', t: String.raw`Small primitive roots of unity; \([\Q(\zeta_p) : \Q] = p - 1\)`, h: String.raw`
<p>For small \(n\):</p>
\[ \zeta_1 = 1, \quad \zeta_2 = -1, \quad \zeta_3 = \frac{-1 + i\sqrt{3}}{2}, \quad \zeta_4 = i, \quad \zeta_6 = \frac{1 + i\sqrt{3}}{2}, \quad \zeta_8 = \frac{\sqrt{2}}{2} + i\frac{\sqrt{2}}{2}, \]
\[ \zeta_5 = \frac{\sqrt{5} - 1}{4} + i\,\frac{\sqrt{10 + 2\sqrt{5}}}{4}. \]
<p>When \(n = p\) is a prime, \(x^p - 1 = (x - 1)(x^{p-1} + x^{p-2} + \cdots + x + 1)\), and since \(\zeta_p \ne 1\), \(\zeta_p\) is a root of</p>
\[ \Phi_p(x) = \frac{x^p - 1}{x - 1} = x^{p-1} + x^{p-2} + \cdots + x + 1, \]
<p>which is irreducible over \(\Q\) (Eisenstein's Criterion applied to \(\Phi_p(x + 1)\), from Section 9.4 of the book). So \(\Phi_p(x)\) is the minimal polynomial of \(\zeta_p\) and \([\Q(\zeta_p) : \Q] = p - 1\). In general \([\Q(\zeta_n) : \Q] = \varphi(n)\) (<a href="#s13-6/i-corollary-42">Corollary 42</a>).</p>` },
    { k: 'ex', t: String.raw`Example: the splitting field of \(x^p - 2\), \(p\) a prime`, h: String.raw`
<p>If \(\alpha^p = 2\) and \(\zeta\) is any \(p\)-th root of unity, then \((\zeta\alpha)^p = 2\). So the roots of \(x^p - 2\) are \(\zeta\sqrt[p]{2}\), \(\zeta\) a \(p\)-th root of unity. The quotient of the roots \(\zeta_p\sqrt[p]{2}\) and \(\sqrt[p]{2}\) is \(\zeta_p\), so the splitting field contains \(\Q(\sqrt[p]{2}, \zeta_p)\); and all the roots lie in this field. Hence the splitting field is</p>
\[ \Q(\sqrt[p]{2}, \zeta_p). \]
<p>It is generated over \(\Q(\zeta_p)\) by \(\sqrt[p]{2}\), so its degree over \(\Q\) is at most \(p(p - 1)\). Both \(\Q(\sqrt[p]{2})\) (degree \(p\)) and \(\Q(\zeta_p)\) (degree \(p - 1\)) are subfields, and \(p\), \(p - 1\) are relatively prime, so \(p(p-1)\) divides the degree. Therefore</p>
\[ [\Q(\sqrt[p]{2}, \zeta_p) : \Q] = p(p - 1) \]
<p>(this is <a href="#s13-2/i-corollary-22">Corollary 22</a>). In particular \(x^p - 2\) remains irreducible over \(\Q(\zeta_p)\), which is not obvious. The case \(p = 3\) is Example (3).</p>` },
    { k: 'thm', n: 'Theorem 27', t: 'Extending an isomorphism to splitting fields', h: String.raw`
<p>Let \(\varphi : F \xrightarrow{\ \sim\ } F'\) be an isomorphism of fields. Let \(f(x) \in F[x]\) be a polynomial and let \(f'(x) \in F'[x]\) be the polynomial obtained by applying \(\varphi\) to the coefficients of \(f(x)\). Let \(E\) be a splitting field for \(f(x)\) over \(F\) and let \(E'\) be a splitting field for \(f'(x)\) over \(F'\). Then the isomorphism \(\varphi\) extends to an isomorphism \(\sigma : E \xrightarrow{\ \sim\ } E'\), i.e. \(\sigma\) restricted to \(F\) is the isomorphism \(\varphi\).</p>
<p>(Here \(f'\) denotes the transported polynomial, not a derivative.)</p>`, pl: 'Proof', p: String.raw`
<p>Induction on \(n = \deg f\). Applying \(\varphi\) to coefficients is a ring isomorphism \(F[x] \to F'[x]\), so it carries factorizations to factorizations and irreducible factors of \(f\) to irreducible factors of \(f'\).</p>
<p><span class="step">Base case.</span> If \(f(x)\) splits completely over \(F\), then \(f'(x)\) splits completely over \(F'\), so \(E = F\), \(E' = F'\) and \(\sigma = \varphi\) works. This covers \(n = 1\).</p>
<p><span class="step">One root.</span> Otherwise let \(p(x)\) be an irreducible factor of \(f(x)\) of degree at least \(2\), with corresponding irreducible factor \(p'(x)\) of \(f'(x)\). Let \(\alpha \in E\) be a root of \(p(x)\) and \(\beta \in E'\) a root of \(p'(x)\). By <a href="#s13-1/i-theorem-8">Theorem 8</a>, \(\varphi\) extends to an isomorphism \(\sigma' : F(\alpha) \to F'(\beta)\) with \(\sigma'(\alpha) = \beta\).</p>
<p><span class="step">Induction.</span> Put \(F_1 = F(\alpha)\), \(F_1' = F'(\beta)\). Over \(F_1\), \(f(x) = (x - \alpha)f_1(x)\), and over \(F_1'\), \(f'(x) = (x - \beta)f_1'(x)\), where \(f_1'\) is obtained from \(f_1\) by applying \(\sigma'\). The field \(E\) is a splitting field for \(f_1\) over \(F_1\): all roots of \(f_1\) lie in \(E\), and a proper subfield of \(E\) containing \(F_1\) and these roots would contain \(F\) and all the roots of \(f\), which is impossible. Likewise \(E'\) is a splitting field for \(f_1'\) over \(F_1'\). Since \(\deg f_1 = n - 1\), by induction \(\sigma'\) extends to an isomorphism \(\sigma : E \to E'\), and \(\sigma|_F = \sigma'|_F = \varphi\).</p>` },
    { k: 'cor', n: 'Corollary 28', t: 'Uniqueness of splitting fields', h: String.raw`
<p>Any two splitting fields for a polynomial \(f(x) \in F[x]\) over a field \(F\) are isomorphic.</p>`, pl: 'Proof', p: String.raw`
<p>Take \(\varphi\) to be the identity map from \(F\) to itself and \(E\), \(E'\) to be two splitting fields for \(f(x)\) (\(= f'(x)\)) in Theorem 27. The resulting isomorphism \(E \to E'\) is the identity on \(F\).</p>` },
    { k: 'def', t: 'Algebraic closure; algebraically closed field', h: String.raw`
<p>The field \(\ol{F}\) is called an <b>algebraic closure</b> of \(F\) if \(\ol{F}\) is algebraic over \(F\) and if every polynomial \(f(x) \in F[x]\) splits completely over \(\ol{F}\) (so that \(\ol{F}\) can be said to contain all the elements algebraic over \(F\)).</p>
<p>A field \(K\) is said to be <b>algebraically closed</b> if every polynomial with coefficients in \(K\) has a root in \(K\). (Nonconstant polynomials are meant.)</p>
<p>If \(K\) is algebraically closed then every \(f(x) \in K[x]\) has <em>all</em> its roots in \(K\): a root gives a linear factor, the remaining factor again has a root, and so on. Hence \(K\) is an algebraic closure of itself, and \(\ol{K} = K\) if and only if \(K\) is algebraically closed.</p>` },
    { k: 'prop', n: 'Proposition 29', t: 'An algebraic closure is algebraically closed', h: String.raw`
<p>Let \(\ol{F}\) be an algebraic closure of \(F\). Then \(\ol{F}\) is algebraically closed.</p>`, pl: 'Proof', p: String.raw`
<p>Let \(f(x) \in \ol{F}[x]\) be nonconstant and let \(\alpha\) be a root of \(f(x)\) in some extension of \(\ol{F}\). Then \(\ol{F}(\alpha)\) is algebraic over \(\ol{F}\), and \(\ol{F}\) is algebraic over \(F\). By <a href="#s13-2/i-theorem-20">Theorem 20</a>, \(\ol{F}(\alpha)\) is algebraic over \(F\); in particular \(\alpha\) is algebraic over \(F\).</p>
<p>The minimal polynomial \(m(x)\) of \(\alpha\) over \(F\) splits completely over \(\ol{F}\): \(m(x) = \prod_j (x - \gamma_j)\) with \(\gamma_j \in \ol{F}\). Substituting \(\alpha\) gives \(\prod_j (\alpha - \gamma_j) = 0\), so \(\alpha = \gamma_j\) for some \(j\). Thus \(\alpha \in \ol{F}\), and \(\ol{F}\) is algebraically closed.</p>` },
    { k: 'prop', n: 'Proposition 30', t: 'Every field lies in an algebraically closed field', h: String.raw`
<p>For any field \(F\) there exists an algebraically closed field \(K\) containing \(F\).</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: one variable per polynomial.</span> For every nonconstant monic \(f = f(x) \in F[x]\) let \(x_f\) be an indeterminate, and form the polynomial ring \(F[\dots, x_f, \dots]\). Let \(I\) be the ideal generated by the polynomials \(f(x_f)\).</p>
<p><span class="step">Step 2: \(I\) is proper.</span> If not, \(g_1f_1(x_{f_1}) + \cdots + g_nf_n(x_{f_n}) = 1\) for some polynomials \(g_i\), involving only finitely many variables. Let \(F'\) be a finite extension of \(F\) containing a root \(\alpha_i\) of each \(f_i\). Substituting \(x_{f_i} = \alpha_i\) and \(0\) for the other variables gives \(0 = 1\) in \(F'\), a contradiction.</p>
<p><span class="step">Step 3: a field with a root of every polynomial over \(F\).</span> Since \(I\) is proper it is contained in a maximal ideal \(\mathcal{M}\) (Zorn's Lemma). Then \(K_1 = F[\dots, x_f, \dots]/\mathcal{M}\) is a field containing a copy of \(F\), and the image of \(x_f\) is a root of \(f\), because \(f(x_f) \in I \subseteq \mathcal{M}\).</p>
<p><span class="step">Step 4: iterate and take the union.</span> Repeating the construction gives \(F = K_0 \subseteq K_1 \subseteq K_2 \subseteq \cdots\), where every polynomial with coefficients in \(K_j\) has a root in \(K_{j+1}\). Let \(K = \bigcup_{j \ge 0} K_j\). It is a field containing \(F\). The coefficients of any \(h(x) \in K[x]\) all lie in some \(K_N\), so \(h\) has a root in \(K_{N+1} \subseteq K\). Hence \(K\) is algebraically closed.</p>` },
    { k: 'prop', n: 'Proposition 31', t: 'Existence and uniqueness of algebraic closures', h: String.raw`
<p>Let \(K\) be an algebraically closed field and let \(F\) be a subfield of \(K\). Then the collection of elements \(\ol{F}\) of \(K\) that are algebraic over \(F\) is an algebraic closure of \(F\). An algebraic closure of \(F\) is unique up to isomorphism.</p>`, pl: 'Proof', p: String.raw`
<p>\(\ol{F}\) is a subfield of \(K\) (<a href="#s13-2/i-corollary-19">Corollary 19</a>) and is algebraic over \(F\) by definition. Every \(f(x) \in F[x]\) splits completely over \(K\) into linear factors \(x - \alpha\). Each such \(\alpha\) is a root of \(f\), so it is algebraic over \(F\), so \(\alpha \in \ol{F}\). Thus all the linear factors have coefficients in \(\ol{F}\): \(f\) splits completely in \(\ol{F}[x]\), and \(\ol{F}\) is an algebraic closure of \(F\).</p>
<p>The book omits the proof of uniqueness. It runs along the lines of the uniqueness of splitting fields (extend an embedding one root at a time, using Theorem 8), with Zorn's Lemma taking the place of the induction on the degree.</p>` },
    { k: 'thm', t: 'Fundamental Theorem of Algebra', h: String.raw`
<p>The field \(\C\) is algebraically closed.</p>`, pl: 'Proof', p: String.raw`
<p>Not proved in this section. The book gives a proof using Galois theory in <a href="#s14-6/i-theorem-35">§14.6</a>; purely analytic proofs using complex analysis also exist.</p>` },
    { k: 'cor', n: 'Corollary 32', t: String.raw`\(\C\) contains an algebraic closure of each of its subfields`, h: String.raw`
<p>The field \(\C\) contains an algebraic closure for any of its subfields. In particular, \(\ol{\Q}\), the collection of complex numbers algebraic over \(\Q\), is an algebraic closure of \(\Q\).</p>`, pl: 'Proof', p: String.raw`
<p>Apply Proposition 31 with \(K = \C\), which is algebraically closed by the Fundamental Theorem of Algebra.</p>
<p>The point: all computations with elements algebraic over a field \(F\) may be viewed as taking place in one large field \(\ol{F}\), and one can speak of the composite of any collection of algebraic extensions of \(F\) by viewing them as subfields of an algebraic closure. For \(\Q\) and its finite extensions, everything may be taken to happen in \(\C\).</p>` }
  ]);
})();
