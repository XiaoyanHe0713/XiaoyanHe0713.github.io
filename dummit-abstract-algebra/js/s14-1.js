/* §14.1 Basic Definitions */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c14', {
    id: 's14-1', num: '14.1', title: 'Basic Definitions', page: 558,
    blurb: 'Automorphisms fixing a subfield, fixed fields, the bound |Aut(K/F)| ≤ [K : F], and the extensions that reach it: Galois extensions.',
    html: String.raw`
<p class="lede">An automorphism of \(K\) that fixes \(F\) is a symmetry of the extension: a way of moving the elements of \(K\) around that respects addition and multiplication and leaves \(F\) alone. This section shows that such a symmetry can only send a root to another root of the same irreducible polynomial, that there are at most \([K : F]\) of them, and it names the extensions that have the full number: Galois extensions.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: a reshuffling of roots that F cannot detect">
<p>From inside \(\Q\) there is no way to tell \(\sqrt2\) from \(-\sqrt2\). Every fact about \(\sqrt2\) that can be written with rational numbers, \(+\) and \(\times\), for instance \(x^2 - 2 = 0\), is equally true of \(-\sqrt2\). The automorphism \(a + b\sqrt2 \mapsto a - b\sqrt2\) of \(\Q(\sqrt2)\) is this indistinguishability made into a map.</p>
<p>In general \(\Aut(K/F)\) collects every reshuffling of \(K\) that no polynomial equation with coefficients in \(F\) can detect. A large group means the roots are highly interchangeable. A small group means that algebra over \(F\) can tell them apart, or that some of the roots are not in \(K\) at all. Complex conjugation is the example you already know: over \(\R\), \(i\) and \(-i\) are interchangeable.</p>
</div>

<h2>Automorphisms and what they do to roots</h2>
<div class="def" data-label="Definition: automorphism, Aut(K), Aut(K/F)">
<p>An <b>automorphism</b> of a field \(K\) is an isomorphism \(\sigma : K \to K\); we write \(\sigma\alpha\) for \(\sigma(\alpha)\). The set of all automorphisms of \(K\) is \(\Aut(K)\). An automorphism <b>fixes</b> an element \(\alpha\) if \(\sigma\alpha = \alpha\), and fixes a subset \(F \subseteq K\) if it fixes every element of \(F\). For an extension \(K/F\), \(\Aut(K/F)\) is the set of automorphisms of \(K\) that fix \(F\).</p>
</div>
<p>Since \(\sigma(1) = 1\), every automorphism fixes everything built from \(1\), that is, the prime subfield. So \(\Aut(\Q) = \Aut(\F_p) = 1\), and \(\Aut(K) = \Aut(K/F)\) when \(F\) is the prime subfield of \(K\).</p>
<div class="thm" data-label="Propositions 1 and 2">
<p>\(\Aut(K)\) is a group under composition and \(\Aut(K/F)\) is a subgroup.</p>
<p>If \(\alpha \in K\) is algebraic over \(F\) and \(\sigma \in \Aut(K/F)\), then \(\sigma\alpha\) is a root of the minimal polynomial \(m_{\alpha,F}(x)\). Equivalently, any polynomial with coefficients in \(F\) that has \(\alpha\) as a root also has \(\sigma\alpha\) as a root.</p>
</div>
<div class="idea" data-label="Why it is true: apply σ to the equation">
<p>If \(\alpha^n + a_{n-1}\alpha^{n-1} + \cdots + a_0 = 0\) with \(a_i \in F\), apply \(\sigma\). It passes through sums and products and does nothing to the \(a_i\), so \((\sigma\alpha)^n + a_{n-1}(\sigma\alpha)^{n-1} + \cdots + a_0 = 0\).</p>
<p>This one line controls everything that follows. If \(K = F(\alpha_1, \dots, \alpha_k)\), an automorphism is determined by where it sends the generators, and each generator has only finitely many places to go: the roots of its minimal polynomial that lie in \(K\). So \(\Aut(K/F)\) is finite when \(K/F\) is finite, and its elements can be recorded as permutations of roots.</p>
</div>
<div class="eg" data-label="Two examples that behave differently">
<p>\(K = \Q(\sqrt2)\). An automorphism sends \(\sqrt2\) to \(\pm\sqrt2\), so \(\Aut(\Q(\sqrt2)/\Q) = \{1, \sigma\}\) with \(\sigma(a + b\sqrt2) = a - b\sqrt2\).</p>
<p>\(K = \Q(\sqrt[3]{2})\). An automorphism must send \(\sqrt[3]{2}\) to a root of \(x^3 - 2\) <em>that lies in \(K\)</em>. The other two roots are not real, and \(K \subseteq \R\). So \(\Aut(\Q(\sqrt[3]{2})/\Q) = 1\): three roots, but only one of them is available.</p>
</div>

<h2>Fixed fields: from groups back to fields</h2>
<div class="thm" data-label="Propositions 3 and 4">
<p>If \(H \le \Aut(K)\), the set of elements of \(K\) fixed by every element of \(H\) is a subfield of \(K\), called the <b>fixed field</b> of \(H\).</p>
<p>Both assignments reverse inclusions. If \(F_1 \subseteq F_2 \subseteq K\) are subfields, then \(\Aut(K/F_2) \le \Aut(K/F_1)\). If \(H_1 \le H_2 \le \Aut(K)\) have fixed fields \(F_1\) and \(F_2\), then \(F_2 \subseteq F_1\).</p>
</div>
<div class="idea" data-label="Why the inclusions reverse">
<p>Fixing more elements is a harder test, so fewer automorphisms pass it. Being fixed by more automorphisms is a harder test, so fewer elements pass it. Big field, small group; big group, small field. Every diagram in this chapter is drawn with that flip.</p>
</div>
<div class="eg" data-label="The round trip field → group → field">
<p>Start with \(\Q\) inside \(\Q(\sqrt2)\). Its group is \(\{1, \sigma\}\). The fixed field of \(\{1, \sigma\}\) is the set of \(a + b\sqrt2\) with \(a - b\sqrt2 = a + b\sqrt2\), that is, \(b = 0\). We are back at \(\Q\).</p>
<p>Start with \(\Q\) inside \(\Q(\sqrt[3]{2})\). Its group is trivial, and the fixed field of the trivial group is all of \(\Q(\sqrt[3]{2})\). The round trip does not return to \(\Q\): there are not enough automorphisms to cut the fixed field down to \(\Q\).</p>
</div>

<h2>Counting automorphisms: Galois extensions</h2>
<div class="thm" data-label="Proposition 5">
<p>Let \(E\) be the splitting field over \(F\) of a polynomial \(f(x) \in F[x]\). Then \(\abs{\Aut(E/F)} \le [E : F]\), with equality if \(f(x)\) is separable over \(F\).</p>
</div>
<div class="idea" data-label="Why it is true: build the automorphism one root at a time">
<p>Pick an irreducible factor \(p(x)\) of \(f\) and a root \(\alpha\) of it. An automorphism must send \(\alpha\) to a root of \(p\), so there are at most \(\deg p = [F(\alpha) : F]\) choices, and exactly that many if the roots of \(p\) are distinct. Each choice \(\beta\) is realized by an isomorphism \(F(\alpha) \to F(\beta)\) (<a href="#s13-1">§13.1</a>). Now repeat over the larger base: \(E\) is still a splitting field of \(f\) over \(F(\alpha)\), so by induction each partial map extends to \(E\) in at most \([E : F(\alpha)]\) ways. The counts multiply, and so do the degrees: \([E : F] = [E : F(\alpha)]\,[F(\alpha) : F]\).</p>
<p>The induction forces a more general statement, about extending an isomorphism \(\varphi : F \to F'\) to the splitting fields (<a href="#s13-4">§13.4</a>), because after the first step the two base fields \(F(\alpha)\) and \(F(\beta)\) are no longer the same field.</p>
</div>
<div class="def" data-label="Definition: Galois extension, Galois group">
<p>A finite extension \(K/F\) is <b>Galois</b> if \(\abs{\Aut(K/F)} = [K : F]\). In that case \(\Aut(K/F)\) is called the <b>Galois group</b> of \(K/F\) and is written \(\Gal(K/F)\). The <b>Galois group of a separable polynomial</b> \(f(x) \in F[x]\) is the Galois group of its splitting field over \(F\).</p>
</div>
<div class="thm" data-label="Corollary 6">
<p>If \(K\) is the splitting field over \(F\) of a separable polynomial \(f(x)\), then \(K/F\) is Galois.</p>
</div>
<div class="idea" data-label="What the word Galois means">
<p>\(K/F\) is Galois when it has as much symmetry as its size allows. The count behind Proposition 5 shows the two ways to fall short.</p>
<ul>
<li><b>Missing roots.</b> \(\Q(\sqrt[3]{2})\) contains one root of \(x^3 - 2\) but not the other two, so \(\sqrt[3]{2}\) has nowhere to go.</li>
<li><b>Repeated roots.</b> Over \(\F_2(t)\) the polynomial \(x^2 - t\) has a single root of multiplicity \(2\). Its splitting field has degree \(2\) but only the trivial automorphism.</li>
</ul>
<p>A Galois extension is one in which every root has all its siblings present and distinct. <a href="#s14-2">§14.2</a> proves the converse of Corollary 6, so "Galois" and "splitting field of a separable polynomial" turn out to be the same thing.</p>
</div>

<h2>Three Galois groups, computed</h2>
<div class="eg" data-label="The biquadratic field: the Klein 4-group">
<p>\(\Q(\sqrt2, \sqrt3)\) is the splitting field of \((x^2 - 2)(x^2 - 3)\), so it is Galois over \(\Q\) of degree \(4\). An automorphism sends \(\sqrt2 \mapsto \pm\sqrt2\) and \(\sqrt3 \mapsto \pm\sqrt3\). That is four candidates, and the group has order \(4\), so all four are automorphisms. Let \(\sigma\) change the sign of \(\sqrt2\) only and \(\tau\) the sign of \(\sqrt3\) only. Then \(\sigma^2 = \tau^2 = 1\), and \(\sigma\tau = \tau\sigma\) changes both signs, so it fixes \(\sqrt6 = \sqrt2\sqrt3\). Hence \(\Gal(\Q(\sqrt2, \sqrt3)/\Q) = \{1, \sigma, \tau, \sigma\tau\} \cong V_4\).</p>
<div class="scroll-x"><table class="tbl">
<thead><tr><th>subgroup</th><th>fixed field</th></tr></thead>
<tbody>
<tr><td>\(\{1\}\)</td><td>\(\Q(\sqrt2, \sqrt3)\)</td></tr>
<tr><td>\(\{1, \sigma\}\)</td><td>\(\Q(\sqrt3)\)</td></tr>
<tr><td>\(\{1, \sigma\tau\}\)</td><td>\(\Q(\sqrt6)\)</td></tr>
<tr><td>\(\{1, \tau\}\)</td><td>\(\Q(\sqrt2)\)</td></tr>
<tr><td>\(\{1, \sigma, \tau, \sigma\tau\}\)</td><td>\(\Q\)</td></tr>
</tbody></table></div>
</div>
<div class="eg" data-label="The splitting field of x³ − 2: the group S₃">
<p>The roots are \(\sqrt[3]{2},\ \rho\sqrt[3]{2},\ \rho^2\sqrt[3]{2}\), where \(\rho\) is a primitive cube root of unity, so the splitting field is \(\Q(\sqrt[3]{2}, \rho)\), Galois of degree \(6\). An automorphism sends \(\sqrt[3]{2}\) to one of the three roots and \(\rho\) to \(\rho\) or \(\rho^2\) (the roots of \(x^2 + x + 1\)). Six candidates, a group of order \(6\): every candidate is an automorphism. Take</p>
\[ \sigma : \begin{cases} \sqrt[3]{2} \mapsto \rho\sqrt[3]{2} \\ \rho \mapsto \rho \end{cases} \qquad \tau : \begin{cases} \sqrt[3]{2} \mapsto \sqrt[3]{2} \\ \rho \mapsto \rho^2. \end{cases} \]
<p>Then \(\sigma^3 = \tau^2 = 1\) and \(\sigma\tau = \tau\sigma^2\), so \(\Gal(\Q(\sqrt[3]{2}, \rho)/\Q) = \gen{\sigma, \tau} \cong S_3\). On the roots numbered in the order above, \(\sigma\) is the \(3\)-cycle \((1\,2\,3)\) and \(\tau\) is the transposition \((2\,3)\). Without any computation: the group permutes three roots faithfully, so it is a subgroup of \(S_3\), and it has order \(6\).</p>
</div>
<div class="warn" data-label="Pitfall: images of generators cannot be chosen independently">
<p>Describe the same field by the generators \(\sqrt[3]{2}\) and \(\rho\sqrt[3]{2}\). Each may go to any of three roots, which suggests \(9\) maps. Only \(6\) are automorphisms. The generators satisfy a hidden relation: their quotient is \(\rho\), which must go to a root of \(x^2 + x + 1\). Sending both generators to \(\rho\sqrt[3]{2}\) would send \(\rho\) to \(1\). Proposition 2 only produces candidates. To know that candidates are automorphisms, compute \([K : F]\) first and count, or use the extension theorems of Chapter 13.</p>
</div>
<div class="eg" data-label="Finite fields: the Frobenius automorphism">
<p>\(\F_{p^n}\) is the splitting field over \(\F_p\) of the separable polynomial \(x^{p^n} - x\), so it is Galois with a group of order \(n\). The Frobenius map \(\sigma_p : \alpha \mapsto \alpha^p\) is an automorphism of order exactly \(n\): \(\sigma_p^i(\alpha) = \alpha^{p^i}\), and \(x^{p^i} = x\) has only \(p^i\) roots. So \(\Gal(\F_{p^n}/\F_p) = \gen{\sigma_p}\) is cyclic of order \(n\) (<a href="#s14-3">§14.3</a>).</p>
</div>
<div class="warn" data-label="Pitfall: Galois over Galois need not be Galois">
<p>In \(\Q \subset \Q(\sqrt2) \subset \Q(\sqrt[4]{2})\) both steps are quadratic. A quadratic extension in characteristic not \(2\) has the form \(F(\sqrt D)\), the splitting field of \(x^2 - D\), so both steps are Galois. But \(\Q(\sqrt[4]{2})/\Q\) is not: of the four roots \(\pm\sqrt[4]{2},\ \pm i\sqrt[4]{2}\) of \(x^4 - 2\), only the two real ones lie in the field, so there are \(2\) automorphisms for a degree of \(4\).</p>
</div>

<h2>See it</h2>
<p>The figure shows \(\Q(\sqrt2, \sqrt3)\) with its four automorphisms. Click each subgroup and check the table above: the larger the subgroup, the smaller its fixed field.</p>
<div class="demo" data-demo="galois" data-ext="biquad"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Why is there no automorphism of \(\Q(\sqrt2, \sqrt3)\) sending \(\sqrt2\) to \(\sqrt3\)?</summary><div class="sol">
<p>By Proposition 2 the image of \(\sqrt2\) must be a root of \(x^2 - 2\), and \((\sqrt3)^2 = 3 \ne 2\). An automorphism fixing \(\Q\) preserves every polynomial equation with rational coefficients.</p>
</div></details>
<details class="ex"><summary>In \(\Q(\sqrt2, \sqrt3)\), compute the fixed field of \(\{1, \tau\}\), where \(\tau\) changes the sign of \(\sqrt3\) only.</summary><div class="sol">
<p>\(\tau(a + b\sqrt2 + c\sqrt3 + d\sqrt6) = a + b\sqrt2 - c\sqrt3 - d\sqrt6\), since \(\sqrt6 = \sqrt2\sqrt3\) changes sign too. The element is fixed exactly when \(c = d = 0\). The fixed field is \(\Q(\sqrt2)\).</p>
</div></details>
<details class="ex"><summary>Let \(K = \Q(\sqrt[3]{2}, \rho)\). Which automorphisms of \(K\) fix \(\Q(\rho)\)? Is \(K/\Q(\rho)\) Galois?</summary><div class="sol">
<p>Those with \(\rho \mapsto \rho\): \(1, \sigma, \sigma^2\). There are \(3 = [K : \Q(\rho)]\) of them, so \(K/\Q(\rho)\) is Galois with cyclic group of order \(3\). This also follows from Corollary 6: \(K\) is the splitting field of \(x^3 - 2\) over \(\Q(\rho)\).</p>
</div></details>
<details class="ex"><summary>Corollary 6 needs a separable polynomial. Why is the splitting field over \(\Q\) of <em>any</em> polynomial still Galois?</summary><div class="sol">
<p>Replace \(f\) by the product of its distinct irreducible factors. The roots are the same, so the splitting field is the same, and the new polynomial is separable because irreducible polynomials over a field of characteristic \(0\) have distinct roots (<a href="#s13-5">§13.5</a>).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>To compute \(\Aut(K/F)\): write \(K = F(\alpha_1, \dots, \alpha_k)\). Each \(\alpha_i\) can only go to a root of its minimal polynomial lying in \(K\), which bounds the candidates. Then compare with \([K : F]\): there are never more than \([K : F]\) automorphisms, and \(K/F\) is called Galois when there are exactly that many, which happens for splitting fields of separable polynomials. Fields give groups and groups give fixed fields, and both directions reverse inclusion.</p>
</div>`
  });

  DF.detail('s14-1', [
    { k: 'def', t: 'Automorphism of a field; fixing an element or a subset', h: String.raw`
<p>Let \(K\) be a field.</p>
<p>(1) An isomorphism \(\sigma\) of \(K\) with itself is called an <b>automorphism</b> of \(K\). The collection of automorphisms of \(K\) is denoted \(\Aut(K)\). For \(\alpha \in K\) we write \(\sigma\alpha\) for \(\sigma(\alpha)\).</p>
<p>(2) An automorphism \(\sigma \in \Aut(K)\) is said to <b>fix</b> an element \(\alpha \in K\) if \(\sigma\alpha = \alpha\). If \(F\) is a subset of \(K\) (for example a subfield), then \(\sigma\) <b>fixes \(F\)</b> if it fixes every element of \(F\), that is, \(\sigma a = a\) for all \(a \in F\).</p>
<p>Every field has at least one automorphism, the identity map, written \(1\) and called the <b>trivial</b> automorphism.</p>` },
    { k: 'rem', t: 'Every automorphism fixes the prime subfield', h: String.raw`
<p>The prime subfield of \(K\) is generated by \(1 \in K\). Any automorphism has \(\sigma(1) = 1\) and \(\sigma(0) = 0\), so \(\sigma a = a\) for all \(a\) in the prime subfield. In particular \(\Q\) and \(\F_p\) have only the trivial automorphism: \(\Aut(\Q) = \{1\}\) and \(\Aut(\F_p) = \{1\}\).</p>` },
    { k: 'def', t: String.raw`The group \(\Aut(K/F)\)`, h: String.raw`
<p>Let \(K/F\) be an extension of fields. \(\Aut(K/F)\) denotes the collection of automorphisms of \(K\) which fix \(F\).</p>
<p>If \(F\) is the prime subfield of \(K\), then \(\Aut(K) = \Aut(K/F)\), since every automorphism of \(K\) automatically fixes \(F\).</p>` },
    { k: 'prop', n: 'Proposition 1', t: String.raw`\(\Aut(K)\) is a group and \(\Aut(K/F)\) a subgroup`, h: String.raw`
<p>\(\Aut(K)\) is a group under composition and \(\Aut(K/F)\) is a subgroup.</p>`, pl: 'Proof', p: String.raw`
<p>The composite of two automorphisms of \(K\) is an automorphism, composition of maps is associative, the identity map is an automorphism, and the inverse of an isomorphism is an isomorphism. So \(\Aut(K)\) is a group. If \(\sigma\) and \(\tau\) fix \(F\), then for \(a \in F\) we have \(\sigma\tau(a) = \sigma(a) = a\), and applying \(\sigma^{-1}\) to \(\sigma a = a\) gives \(\sigma^{-1}a = a\). So \(\sigma\tau\) and \(\sigma^{-1}\) fix \(F\), and \(\Aut(K/F)\) is a subgroup.</p>` },
    { k: 'prop', n: 'Proposition 2', t: 'Automorphisms permute the roots of irreducible polynomials', h: String.raw`
<p>Let \(K/F\) be a field extension and let \(\alpha \in K\) be algebraic over \(F\). Then for any \(\sigma \in \Aut(K/F)\), \(\sigma\alpha\) is a root of the minimal polynomial for \(\alpha\) over \(F\). That is, \(\Aut(K/F)\) permutes the roots of irreducible polynomials. Equivalently, any polynomial with coefficients in \(F\) having \(\alpha\) as a root also has \(\sigma\alpha\) as a root.</p>`, pl: 'Proof', p: String.raw`
<p>Suppose \(\alpha\) satisfies \(\alpha^n + a_{n-1}\alpha^{n-1} + \cdots + a_1\alpha + a_0 = 0\) with all \(a_i \in F\). Apply \(\sigma\). Since \(\sigma\) is additive, \(\sigma(\alpha^n) + \sigma(a_{n-1}\alpha^{n-1}) + \cdots + \sigma(a_0) = \sigma(0) = 0\). Since \(\sigma\) is multiplicative, this is \((\sigma\alpha)^n + \sigma(a_{n-1})(\sigma\alpha)^{n-1} + \cdots + \sigma(a_0) = 0\). Since \(\sigma\) fixes \(F\), \(\sigma(a_i) = a_i\). Hence</p>
\[ (\sigma\alpha)^n + a_{n-1}(\sigma\alpha)^{n-1} + \cdots + a_1(\sigma\alpha) + a_0 = 0, \]
<p>so \(\sigma\alpha\) is a root of the same polynomial over \(F\) as \(\alpha\). Applied to the minimal polynomial this is the first statement. The roots of an irreducible polynomial lying in \(K\) form a finite set which \(\sigma\) maps injectively into itself, hence permutes.</p>` },
    { k: 'ex', t: String.raw`\(\Aut(\Q(\sqrt2)/\Q)\) and \(\Aut(\Q(\sqrt[3]{2})/\Q)\)`, h: String.raw`
<p>(1) Let \(K = \Q(\sqrt2)\). If \(\tau \in \Aut(\Q(\sqrt2)) = \Aut(\Q(\sqrt2)/\Q)\), then \(\tau(\sqrt2) = \pm\sqrt2\), the two roots of \(x^2 - 2\). Since \(\tau\) fixes \(\Q\), this determines \(\tau\): \(\tau(a + b\sqrt2) = a \pm b\sqrt2\). The sign \(+\) is the identity; the sign \(-\) is the isomorphism \(\sigma : \sqrt2 \mapsto -\sqrt2\) constructed in §13.1. Hence \(\Aut(\Q(\sqrt2)/\Q) = \{1, \sigma\}\) is cyclic of order \(2\).</p>
<p>(2) Let \(K = \Q(\sqrt[3]{2})\). An automorphism \(\tau\) is determined by \(\tau\sqrt[3]{2}\), since \(\tau(a + b\sqrt[3]{2} + c(\sqrt[3]{2})^2) = a + b\,\tau\sqrt[3]{2} + c(\tau\sqrt[3]{2})^2\). Now \(\tau\sqrt[3]{2}\) must be a root of \(x^3 - 2\), and the other two roots are not elements of \(K\) (the splitting field of \(x^3 - 2\) has degree \(6\) over \(\Q\)). So \(\tau\sqrt[3]{2} = \sqrt[3]{2}\) and \(\tau = 1\): \(\Aut(\Q(\sqrt[3]{2})/\Q) = 1\).</p>` },
    { k: 'rem', t: 'Automorphisms are determined on generators; finite extensions have finitely many', h: String.raw`
<p>If \(K\) is generated over \(F\) by some collection of elements, then any \(\sigma \in \Aut(K/F)\) is completely determined by what it does to the generators. If \(K/F\) is finite, then \(K\) is finitely generated over \(F\) by algebraic elements, so by Proposition 2 the group \(\Aut(K/F)\) is finite.</p>
<p>In particular the automorphisms of a finite extension can be regarded as permutations of the roots of a finite number of equations. Not every permutation of the roots comes from an automorphism, as \(\Q(\sqrt[3]{2})\) shows. The study of such permutations is what led Galois to the theory.</p>` },
    { k: 'prop', n: 'Proposition 3', t: 'The elements fixed by a group of automorphisms form a subfield', h: String.raw`
<p>Let \(H \le \Aut(K)\) be a subgroup of the group of automorphisms of \(K\). Then the collection \(F\) of elements of \(K\) fixed by all the elements of \(H\) is a subfield of \(K\).</p>`, pl: 'Proof', p: String.raw`
<p>Let \(h \in H\) and \(a, b \in F\), so \(h(a) = a\) and \(h(b) = b\). Then \(h(a \pm b) = h(a) \pm h(b) = a \pm b\), \(h(ab) = h(a)h(b) = ab\) and, for \(a \ne 0\), \(h(a^{-1}) = h(a)^{-1} = a^{-1}\). So \(F\) is closed under the field operations and contains \(0\) and \(1\); it is a subfield of \(K\).</p>
<p>The argument never uses that \(H\) is a subgroup: the set of elements fixed by all members of any <em>subset</em> of \(\Aut(K)\) is a subfield.</p>` },
    { k: 'def', t: 'Fixed field', h: String.raw`
<p>If \(H\) is a subgroup of the group of automorphisms of \(K\), the subfield of \(K\) fixed by all the elements of \(H\) is called the <b>fixed field</b> of \(H\).</p>` },
    { k: 'prop', n: 'Proposition 4', t: 'Both associations reverse inclusions', h: String.raw`
<p>The association of groups to fields and of fields to groups is inclusion reversing:</p>
<ol>
<li>if \(F_1 \subseteq F_2 \subseteq K\) are two subfields of \(K\), then \(\Aut(K/F_2) \le \Aut(K/F_1)\);</li>
<li>if \(H_1 \le H_2 \le \Aut(K)\) are two subgroups of automorphisms with associated fixed fields \(F_1\) and \(F_2\) respectively, then \(F_2 \subseteq F_1\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p>(1) An automorphism of \(K\) that fixes every element of \(F_2\) fixes every element of the smaller set \(F_1\).</p>
<p>(2) An element of \(K\) fixed by every element of \(H_2\) is fixed by every element of the smaller set \(H_1\).</p>` },
    { k: 'ex', t: 'The two round trips: enough and not enough automorphisms', h: String.raw`
<p>(1) For \(K = \Q(\sqrt2)\), the fixed field of \(\Aut(\Q(\sqrt2)/\Q) = \{1, \sigma\}\) is the set of \(a + b\sqrt2\) with \(\sigma(a + b\sqrt2) = a + b\sqrt2\), that is, \(a - b\sqrt2 = a + b\sqrt2\), that is, \(b = 0\). The fixed field is \(\Q\).</p>
<p>(2) For \(K = \Q(\sqrt[3]{2})\), \(\Aut(K) = 1\), so every element of \(K\) is fixed: the fixed field of \(\Aut(\Q(\sqrt[3]{2})/\Q)\) is \(\Q(\sqrt[3]{2})\).</p>
<p>In (1) the subfield \(\Q\) gives the group \(\{1, \sigma\}\) and the group gives back \(\Q\): a duality. In (2) the subfield \(\Q\) gives only the trivial group, and the trivial group gives the whole field. There are "not enough" automorphisms to force the fixed field down to \(\Q\), because the other roots of \(x^3 - 2\), the only possible images of \(\sqrt[3]{2}\), are not in \(\Q(\sqrt[3]{2})\). Galois extensions are the ones with enough automorphisms.</p>` },
    { k: 'prop', n: 'Proposition 5', t: 'A splitting field has at most [E : F] automorphisms', h: String.raw`
<p>Let \(E\) be the splitting field over \(F\) of the polynomial \(f(x) \in F[x]\). Then</p>
\[ \abs{\Aut(E/F)} \le [E : F], \]
<p>with equality if \(f(x)\) is separable over \(F\).</p>
<p>More generally: let \(\varphi : F \to F'\) be an isomorphism of fields, \(f'(x) = \varphi(f(x)) \in F'[x]\), and \(E'\) a splitting field of \(f'\) over \(F'\). Then the number of isomorphisms \(\sigma : E \to E'\) extending \(\varphi\) is at most \([E : F]\), with equality if \(f(x)\) is separable over \(F\).</p>`, pl: 'Proof idea', p: String.raw`
<p>Induction on \([E : F]\) for the general statement. If \([E : F] = 1\) then \(E = F\), \(E' = F'\) and \(\sigma = \varphi\) is the only extension.</p>
<p><span class="step">Step 1: the first root.</span> If \([E : F] \gt 1\), \(f\) has an irreducible factor \(p(x)\) of degree \(\gt 1\), with corresponding factor \(p'(x)\) of \(f'\). Fix a root \(\alpha\) of \(p\). Any extension \(\sigma\) restricts on \(F(\alpha)\) to an isomorphism \(\tau : F(\alpha) \to F'(\beta)\), where \(\beta = \tau\alpha\) is a root of \(p'\) (as in Proposition 2), and \(\tau\) is determined by \(\beta\). Conversely every root \(\beta\) of \(p'\) gives such a \(\tau\) (Theorem 8 of Chapter 13). So the number of \(\tau\) is the number of distinct roots of \(p'\), at most \(\deg p = [F(\alpha) : F]\), with equality if the roots of \(p\) are distinct.</p>
<p><span class="step">Step 2: induction.</span> \(E\) is the splitting field of \(f\) over \(F(\alpha)\), \(E'\) is the splitting field of \(f'\) over \(F'(\beta)\), and \([E : F(\alpha)] \lt [E : F]\). By induction each \(\tau\) extends to at most \([E : F(\alpha)]\) isomorphisms \(\sigma\), with equality if \(f\) has distinct roots.</p>
<p><span class="step">Step 3: multiply.</span> Since \([E : F] = [E : F(\alpha)][F(\alpha) : F]\), the number of extensions of \(\varphi\) is at most \([E : F]\), with equality if \(f\) is separable.</p>
<p>Taking \(F = F'\) and \(\varphi\) the identity gives \(E = E'\), and the extensions of \(\varphi\) are exactly the automorphisms of \(E\) fixing \(F\). The general \(\varphi\) cannot be avoided: the induction step involves the two different fields \(F(\alpha)\) and \(F(\beta)\).</p>` },
    { k: 'def', t: 'Galois extension; Galois group', h: String.raw`
<p>Let \(K/F\) be a finite extension. Then \(K\) is said to be <b>Galois</b> over \(F\), and \(K/F\) is a <b>Galois extension</b>, if \(\abs{\Aut(K/F)} = [K : F]\). If \(K/F\) is Galois, the group of automorphisms \(\Aut(K/F)\) is called the <b>Galois group</b> of \(K/F\), denoted \(\Gal(K/F)\).</p>
<p>Some authors write \(\Gal(K/F)\) for \(\Aut(K/F)\) for every extension. In the book the notation \(\Gal(K/F)\) is reserved for Galois extensions, to emphasize that the extension has the maximal number of automorphisms. (One can show \(\abs{\Aut(K/F)} \le [K : F]\) for every finite extension; this is <a href="#s14-2/i-corollary-10">Corollary 10</a>.)</p>` },
    { k: 'cor', n: 'Corollary 6', t: 'Splitting fields of separable polynomials are Galois', h: String.raw`
<p>If \(K\) is the splitting field over \(F\) of a separable polynomial \(f(x)\), then \(K/F\) is Galois.</p>`, pl: 'Proof', p: String.raw`
<p>This is the case of equality in Proposition 5: \(\abs{\Aut(K/F)} = [K : F]\).</p>
<p>Consequence: the splitting field of <em>any</em> polynomial over \(\Q\) is Galois. The splitting field of \(f(x)\) equals the splitting field of the product of the distinct irreducible factors of \(f(x)\), and that product is separable, since irreducible polynomials over \(\Q\) are separable (Corollary 34 of Chapter 13). The converse of Corollary 6 is <a href="#s14-2/i-theorem-13">Theorem 13</a>.</p>` },
    { k: 'def', t: 'Galois group of a polynomial', h: String.raw`
<p>If \(f(x)\) is a separable polynomial over \(F\), then the <b>Galois group of \(f(x)\) over \(F\)</b> is the Galois group of the splitting field of \(f(x)\) over \(F\).</p>` },
    { k: 'ex', t: String.raw`Quadratic extensions are Galois; \(\Q(\sqrt[3]{2})\) is not`, h: String.raw`
<p>(1) \(\Q(\sqrt2)/\Q\) is Galois with \(\Gal(\Q(\sqrt2)/\Q) = \{1, \sigma\} \cong \Z/2\Z\), where \(\sigma : a + b\sqrt2 \mapsto a - b\sqrt2\).</p>
<p>(2) Any quadratic extension \(K\) of any field \(F\) of characteristic different from \(2\) is Galois: by §13.2 such a \(K\) has the form \(F(\sqrt D)\), which is the splitting field of \(x^2 - D\) (if \(\sqrt D \in K\) then \(-\sqrt D \in K\)), and \(x^2 - D\) is separable.</p>
<p>(3) \(\Q(\sqrt[3]{2})/\Q\) is not Galois: its group of automorphisms has order \(1\), not \(3\).</p>` },
    { k: 'ex', t: String.raw`\(\Q(\sqrt2, \sqrt3)\): the Klein 4-group`, h: String.raw`
<p>\(\Q(\sqrt2, \sqrt3)\) is Galois over \(\Q\), being the splitting field of \((x^2 - 2)(x^2 - 3)\). An automorphism is determined by its action on \(\sqrt2\) and \(\sqrt3\), which must go to \(\pm\sqrt2\) and \(\pm\sqrt3\): four possibilities. Since the Galois group has order \(4\), all four are automorphisms. Define</p>
\[ \sigma : \begin{cases} \sqrt2 \mapsto -\sqrt2 \\ \sqrt3 \mapsto \sqrt3 \end{cases} \qquad \tau : \begin{cases} \sqrt2 \mapsto \sqrt2 \\ \sqrt3 \mapsto -\sqrt3. \end{cases} \]
<p>Explicitly, using \(\sigma(\sqrt6) = \sigma(\sqrt2)\sigma(\sqrt3) = -\sqrt6\),</p>
\[ \begin{aligned} \sigma & : a + b\sqrt2 + c\sqrt3 + d\sqrt6 \mapsto a - b\sqrt2 + c\sqrt3 - d\sqrt6 \\ \tau & : a + b\sqrt2 + c\sqrt3 + d\sqrt6 \mapsto a + b\sqrt2 - c\sqrt3 - d\sqrt6. \end{aligned} \]
<p>Then \(\sigma^2 = \tau^2 = 1\), and \(\sigma\tau\) sends \(\sqrt2 \mapsto -\sqrt2\), \(\sqrt3 \mapsto -\sqrt3\); it is the remaining nontrivial automorphism and has order \(2\). So \(\Gal(\Q(\sqrt2, \sqrt3)/\Q) = \{1, \sigma, \tau, \sigma\tau\}\) is the Klein 4-group.</p>
<p>Fixed fields. Since \(\sigma\tau : a + b\sqrt2 + c\sqrt3 + d\sqrt6 \mapsto a - b\sqrt2 - c\sqrt3 + d\sqrt6\), the fixed field of \(\{1, \sigma\tau\}\) is \(\{a + d\sqrt6\} = \Q(\sqrt6)\). Similarly \(\{1\}\) has fixed field \(\Q(\sqrt2, \sqrt3)\); \(\{1, \sigma\}\) has \(\Q(\sqrt3)\); \(\{1, \tau\}\) has \(\Q(\sqrt2)\); and the whole group has \(\Q\).</p>` },
    { k: 'ex', t: String.raw`The splitting field of \(x^3 - 2\): the group \(S_3\)`, h: String.raw`
<p>The splitting field of \(x^3 - 2\) over \(\Q\) is Galois of degree \(6\). The roots are \(\sqrt[3]{2},\ \rho\sqrt[3]{2},\ \rho^2\sqrt[3]{2}\) with \(\rho = \zeta_3 = \frac{-1 + \sqrt{-3}}{2}\), so the field is \(\Q(\sqrt[3]{2}, \rho\sqrt[3]{2}) = \Q(\sqrt[3]{2}, \rho)\). With the generators \(\sqrt[3]{2}\) and \(\rho\): an automorphism sends \(\sqrt[3]{2}\) to one of the three roots and \(\rho\) to \(\rho\) or \(\rho^2\), the roots of \(\Phi_3(x) = x^2 + x + 1\). That is \(6\) possibilities for a group of order \(6\), so each is an automorphism. Let</p>
\[ \sigma : \begin{cases} \sqrt[3]{2} \mapsto \rho\sqrt[3]{2} \\ \rho \mapsto \rho \end{cases} \qquad \tau : \begin{cases} \sqrt[3]{2} \mapsto \sqrt[3]{2} \\ \rho \mapsto \rho^2 = -1 - \rho. \end{cases} \]
<p>On the basis \(1, \sqrt[3]{2}, \sqrt[3]{4}, \rho, \rho\sqrt[3]{2}, \rho\sqrt[3]{4}\) one computes, for example, \(\sigma(\rho\sqrt[3]{2}) = \rho^2\sqrt[3]{2} = -\sqrt[3]{2} - \rho\sqrt[3]{2}\), and in general</p>
\[ \sigma : a + b\sqrt[3]{2} + c\sqrt[3]{4} + d\rho + e\rho\sqrt[3]{2} + f\rho\sqrt[3]{4} \mapsto a - e\sqrt[3]{2} + (f - c)\sqrt[3]{4} + d\rho + (b - e)\rho\sqrt[3]{2} - c\rho\sqrt[3]{4}. \]
<p>The other elements are \(\sigma^2\) (\(\sqrt[3]{2} \mapsto \rho^2\sqrt[3]{2}\), \(\rho \mapsto \rho\)), \(\tau\sigma\) (\(\sqrt[3]{2} \mapsto \rho^2\sqrt[3]{2}\), \(\rho \mapsto \rho^2\)) and \(\tau\sigma^2\) (\(\sqrt[3]{2} \mapsto \rho\sqrt[3]{2}\), \(\rho \mapsto \rho^2\)). Since \(\sigma\tau\) sends \(\sqrt[3]{2} \mapsto \rho\sqrt[3]{2}\) and \(\rho \mapsto \rho^2\), we get \(\sigma\tau = \tau\sigma^2\); also \(\sigma^3 = \tau^2 = 1\). Hence</p>
\[ \Gal(\Q(\sqrt[3]{2}, \zeta_3)/\Q) = \gen{\sigma, \tau} \cong S_3. \]
<p>Less computationally: the group acts as permutations of the \(3\) roots of \(x^3 - 2\), so it is a subgroup of \(S_3\), and it has order \(6\).</p>
<p>Fixed field of \(\gen{\sigma} = \{1, \sigma, \sigma^2\}\): an element is fixed by the subgroup as soon as it is fixed by the generator \(\sigma\). From the formula, this means \(b = -e\), \(c = f - c\), \(e = b - e\), \(f = -c\), which forces \(b = c = e = f = 0\). The fixed field is \(\Q(\rho)\).</p>` },
    { k: 'rem', t: 'Care is needed in defining automorphisms on generators', h: String.raw`
<p>Not every map taking \(\sqrt[3]{2}\) and \(\rho\sqrt[3]{2}\) to roots of \(x^3 - 2\) gives an automorphism of \(\Q(\sqrt[3]{2}, \rho)\). For example \(\sqrt[3]{2} \mapsto \rho\sqrt[3]{2}\), \(\rho\sqrt[3]{2} \mapsto \rho\sqrt[3]{2}\) is not even injective. There may be algebraic relations among the generators, sometimes subtle ones, and an automorphism must respect them. Here the quotient of the two generators is \(\rho\), which satisfies a quadratic equation; the map above would send \(\rho\) to \(1\), which is not a root of the minimal polynomial of \(\rho\). A less obvious instance is the splitting field of \(x^8 - 2\) in <a href="#s14-2">§14.2</a>.</p>` },
    { k: 'ex', t: String.raw`\(\Q(\sqrt[4]{2})\): a Galois extension of a Galois extension need not be Galois`, h: String.raw`
<p>\(\Q(\sqrt[4]{2})\) is not Galois over \(\Q\). An automorphism is determined by the image of \(\sqrt[4]{2}\), and of the four possibilities \(\pm\sqrt[4]{2},\ \pm i\sqrt[4]{2}\) only the two real ones are elements of the field. So there are at most \(2\) automorphisms, and the degree is \(4\).</p>
<p>In the tower \(\Q \subset \Q(\sqrt2) \subset \Q(\sqrt[4]{2})\), each step has degree \(2\), hence is Galois (quadratic extensions in characteristic \(\ne 2\) are Galois). So a Galois extension of a Galois extension is not necessarily Galois.</p>` },
    { k: 'ex', t: String.raw`\(\F_{p^n}/\F_p\): cyclic, generated by Frobenius`, h: String.raw`
<p>The extension \(\F_{p^n}/\F_p\) is Galois by Corollary 6, since \(\F_{p^n}\) is the splitting field over \(\F_p\) of the separable polynomial \(x^{p^n} - x\) (§13.5). So its group of automorphisms has order \(n\). The injective homomorphism</p>
\[ \sigma_p : \F_{p^n} \to \F_{p^n}, \qquad \alpha \mapsto \alpha^p \]
<p>is surjective because \(\F_{p^n}\) is finite, hence an automorphism, called the <b>Frobenius automorphism</b>. Iterating, \(\sigma_p^i(\alpha) = \alpha^{p^i}\) for \(i = 0, 1, 2, \dots\). Since \(\alpha^{p^n} = \alpha\) for all \(\alpha\), \(\sigma_p^n = 1\). No lower power is the identity: \(\sigma_p^i = 1\) with \(i \lt n\) would give \(\alpha^{p^i} = \alpha\) for all \(\alpha \in \F_{p^n}\), but this equation has only \(p^i\) roots. So \(\sigma_p\) has order \(n\) and \(\Gal(\F_{p^n}/\F_p)\) is cyclic of order \(n\) with the Frobenius automorphism as generator.</p>` },
    { k: 'ex', t: String.raw`An inseparable splitting field: \(\F_2(x)/\F_2(t)\) with \(x^2 = t\)`, h: String.raw`
<p>The extension \(\F_2(x)\) of \(\F_2(t)\), where \(x^2 - t = 0\), is not Galois. An automorphism of this degree \(2\) extension is determined by the image of \(x\), which must be a root of \(x^2 - t\). In characteristic \(2\) this polynomial has only one root, of multiplicity \(2\). So the extension has only the trivial automorphism.</p>
<p>Since \(\F_2(x)\) is the splitting field of \(x^2 - t\) over \(\F_2(t)\), this shows that the separability hypothesis in Corollary 6 is necessary.</p>` }
  ]);
})();
