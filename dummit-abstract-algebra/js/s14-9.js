/* §14.9 Transcendental Extensions, Inseparable Extensions, Infinite Galois Groups */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c14', {
    id: 's14-9', num: '14.9', title: 'Transcendental Extensions, Inseparable Extensions, Infinite Galois Groups', page: 645,
    blurb: 'A survey of what lies beyond finite separable extensions: transcendence degree, purely inseparable extensions, and the Krull topology.',
    html: String.raw`
<p class="lede">Galois theory so far has dealt with finite, separable, algebraic extensions. This closing survey says what an <em>arbitrary</em> extension looks like, by naming the three kinds of pieces it is built from, and how the Galois correspondence survives for infinite extensions. The book gives almost no proofs in this section, so read it for the picture and the vocabulary.</p>

<h2>The idea</h2>
<div class="idea" data-label="How to picture an arbitrary extension: three layers">
<svg class="fig" viewBox="0 0 430 226" style="max-width:430px" role="img" aria-label="A tower of fields: F at the bottom, then F(S), then E1, then E at the top. The first step is purely transcendental, the second separable algebraic, the third purely inseparable.">
<line x1="50" y1="186" x2="50" y2="160" class="sm" stroke-width="1.4"/>
<line x1="50" y1="126" x2="50" y2="100" class="sm" stroke-width="1.4"/>
<line x1="50" y1="66" x2="50" y2="40" class="sm" stroke-width="1.4"/>
<text x="50" y="208" text-anchor="middle" font-size="15">F</text>
<text x="50" y="148" text-anchor="middle" font-size="15">F(S)</text>
<text x="50" y="88" text-anchor="middle" font-size="15">E₁</text>
<text x="50" y="28" text-anchor="middle" font-size="15">E</text>
<text x="92" y="178" font-size="13" class="fm">purely transcendental: adjoin free variables</text>
<text x="92" y="118" font-size="13" class="fm">separable algebraic: where Galois theory lives</text>
<text x="92" y="58" font-size="13" class="fm">purely inseparable: characteristic p only</text>
</svg>
<p><b>Bottom layer.</b> Choose as many elements of \(E\) as possible that satisfy no polynomial relation over \(F\). They behave like independent variables, and \(F(S)\) is a field of rational functions. The number of variables is the transcendence degree, the "dimension" of the extension.</p>
<p><b>Middle layer.</b> Everything else is algebraic over \(F(S)\). The elements separable over \(F(S)\) form a field \(E_1\), and this is the part automorphisms can see.</p>
<p><b>Top layer.</b> What remains is purely inseparable: every element is a \(p^n\)th root of something below, its minimal polynomial has a single root, and so no automorphism can move it. This layer is trivial in characteristic \(0\).</p>
</div>

<h2>Transcendence bases</h2>
<div class="def" data-label="Definitions: algebraically independent, transcendence base, transcendence degree">
<p>A subset \(\{a_1, \dots, a_n\}\) of \(E\) is <b>algebraically independent</b> over \(F\) if there is no nonzero polynomial \(f(x_1, \dots, x_n) \in F[x_1, \dots, x_n]\) with \(f(a_1, \dots, a_n) = 0\); an arbitrary subset \(S\) is algebraically independent if every finite subset is. A <b>transcendence base</b> for \(E/F\) is a maximal algebraically independent subset of \(E\). Equivalently: \(S\) is algebraically independent and \(E\) is algebraic over \(F(S)\).</p>
<p><b>Theorem.</b> \(E/F\) has a transcendence base, and any two transcendence bases have the same cardinality, called the <b>transcendence degree</b> of \(E/F\).</p>
</div>
<div class="idea" data-label="The dictionary with linear algebra">
<p>Replace "linear relation" by "polynomial relation" throughout a first course in linear algebra and you get this theory. Linearly independent becomes algebraically independent; "in the span of \(S\)" becomes "algebraic over \(F(S)\)"; basis becomes transcendence base; dimension becomes transcendence degree. Even the proof that all bases have the same size is the same exchange argument. Algebraic extensions are exactly those of transcendence degree \(0\).</p>
</div>
<div class="warn" data-label="Pitfall: a transcendence base does not generate the field">
<p>A basis of a vector space spans it; a transcendence base only gets you to within an algebraic extension. Both \(\{t\}\) and \(\{t^2\}\) are transcendence bases of \(\Q(t)/\Q\), but \(\Q(t^2) \ne \Q(t)\). An extension with \(E = F(S)\) for some transcendence base \(S\) is called <b>purely transcendental</b>, and not every extension is: \(\Q(t, \sqrt{t^3 - t})\) has transcendence degree \(1\) over \(\Q\) but is not \(\Q(u)\) for any \(u\).</p>
</div>
<div class="thm" data-label="Theorem (Lüroth, and degrees of subfields)">
<p>Let \(t\) be transcendental over \(F\). (1) If \(F \subseteq K \subseteq F(t)\), then \(K = F(r)\) for some \(r \in F(t)\). (2) If \(P(t), Q(t) \in F[t]\) are nonzero, relatively prime and not both constant, then \([F(t) : F(P/Q)] = \max(\deg P, \deg Q)\).</p>
</div>
<div class="eg" data-label="Example: automorphisms of a rational function field">
<p>By (2), \(F(r) = F(t)\) exactly when \(r = \dfrac{at + b}{ct + d}\) with \(ad - bc \ne 0\). So \(\Aut(F(t)/F) \cong \operatorname{PGL}_2(F)\), invertible \(2 \times 2\) matrices modulo scalars. For \(F = \F_2\) this group has order \(6\) and is \(S_3\). The element \(\sigma : t \mapsto 1/(1 + t)\) has order \(3\), and</p>
\[ r = t + \sigma(t) + \sigma^2(t) = \frac{t^3 + t + 1}{t(t + 1)} \]
<p>is fixed by \(\sigma\) with \([\F_2(t) : \F_2(r)] = 3\) by (2). So \(\F_2(r)\) is the fixed field of \(\gen{\sigma}\): a Galois correspondence inside a transcendental extension, computed by the same "add up the orbit" trick as the periods of <a href="#s14-5">§14.5</a>.</p>
</div>
<div class="thm" data-label="Theorem (Hilbert) and its corollary">
<p>Let \(G\) be a finite group of automorphisms of \(E = \Q(x_1, \dots, x_n)\) with fixed field \(K\). If \(K\) is purely transcendental over \(\Q\), with transcendence base \(a_1, \dots, a_n\), then there are infinitely many specializations of \(a_1, \dots, a_n\) in \(\Q\) for which \(E\) specializes to a Galois extension of \(\Q\) with group isomorphic to \(G\).</p>
<p><b>Corollary.</b> \(S_n\) is a Galois group over \(\Q\) for all \(n\).</p>
</div>
<div class="idea" data-label="What Hilbert's theorem is for">
<p>It is a machine for the inverse Galois problem. First realize \(G\) over a field of rational functions, where it is easy: let \(G\) permute variables. If the fixed field is again a field of rational functions in free parameters \(a_i\), plug in rational numbers for the parameters; for infinitely many choices the group does not shrink. For \(S_n\) the fixed field is \(\Q(s_1, \dots, s_n)\), which is purely transcendental (<a href="#s14-6/i-proposition-30">Proposition 30</a>), so \(S_n\) occurs over \(\Q\). The hypothesis is the hard part: it is not known whether the fixed field of \(A_n\) is purely transcendental.</p>
</div>

<h2>Inseparable extensions</h2>
<div class="def" data-label="Definitions: purely inseparable, separable and inseparable degree">
<p>Let \(F\) have characteristic \(p\). An algebraic extension \(E/F\) is <b>purely inseparable</b> if the minimal polynomial over \(F\) of each \(\alpha \in E\) has only one distinct root. Equivalently: every \(\alpha \in E\) has \(\alpha^{p^n} \in F\) for some \(n\), with minimal polynomial \(x^{p^n} - \alpha^{p^n}\); equivalently, the only elements of \(E\) separable over \(F\) are those of \(F\).</p>
<p><b>Proposition.</b> For any algebraic \(E/F\), the elements of \(E\) separable over \(F\) form a field \(E_{\text{sep}}\), and it is the unique intermediate field with \(E_{\text{sep}}/F\) separable and \(E/E_{\text{sep}}\) purely inseparable. The <b>separable degree</b> is \([E : F]_s = [E_{\text{sep}} : F]\) and the <b>inseparable degree</b> is \([E : F]_i = [E : E_{\text{sep}}]\). Both are multiplicative in towers, and their product is \([E : F]\).</p>
</div>
<div class="idea" data-label="How to picture it: an extension with no room for automorphisms">
<p>The model is \(\F_p(t)/\F_p(t^p)\). The generator \(t\) has minimal polynomial \(x^p - t^p = (x - t)^p\): one root, repeated \(p\) times. An automorphism must send \(t\) to a root of this polynomial, so it must fix \(t\). The extension has degree \(p\) and only the identity automorphism: \([E : F]_s = 1\), \([E : F]_i = p\). In general the separable degree counts embeddings (for a normal extension, \(|\Aut(E/F)| = [E : F]_s\)), and the inseparable degree is the factor of \([E : F]\) that automorphisms cannot detect.</p>
</div>

<h2>Infinite Galois groups</h2>
<div class="def" data-label="Definition: Galois extension (possibly infinite)">
<p>An extension \(E/F\) is <b>Galois</b> if it is algebraic, normal and separable (normal: a splitting field of some, possibly infinite, set of polynomials over \(F\)). Then \(\Gal(E/F) = \Aut(E/F)\).</p>
</div>
<div class="eg" data-label="Example: too many subgroups">
<p>Let \(E = \Q(\sqrt 2, \sqrt 3, \sqrt 5, \dots)\), adjoining the square roots of all primes. An automorphism chooses a sign for each \(\sqrt p\) independently, so \(\Gal(E/\Q)\) is an infinite-dimensional vector space over \(\F_2\). It has <em>uncountably</em> many subgroups of index \(2\), but \(\Q\) has only <em>countably</em> many quadratic extensions. Most subgroups correspond to no field.</p>
</div>
<div class="thm" data-label="Theorem (Krull)">
<p>Let \(E/F\) be Galois with group \(G\). Give \(G\) the topology whose basic closed sets are the subgroups fixing finite extensions of \(F\) in \(E\), together with their cosets. Then the <em>closed</em> subgroups of \(G\) correspond bijectively to the subfields of \(E\) containing \(F\), the lattices are dual, and closed normal subgroups correspond to normal extensions of \(F\) in \(E\).</p>
</div>
<div class="idea" data-label="How to picture it: an automorphism is a compatible family of finite ones">
<p>Every element of \(E\) lies in a finite Galois extension \(K/F\), so an automorphism of \(E\) is the same as a choice of an element of each finite group \(\Gal(K/F)\), compatible under restriction: \(G\) is the inverse limit of the finite Galois groups. Two automorphisms are "close" when they agree on a large finite piece. A subgroup is closed when it contains every automorphism that can be approximated by its elements on all finite pieces, and those are exactly the subgroups of the form "everything fixing a given subfield". For \(\overline{\F}_p/\F_p\) the group is \(\widehat{\Z}\), generated topologically by Frobenius.</p>
</div>

<h2>Check yourself</h2>
<details class="ex"><summary>What is the transcendence degree of \(\Q(t, \sqrt{t^3 - t})\) over \(\Q\), and what is a transcendence base?</summary><div class="sol">
<p>It is \(1\), with transcendence base \(\{t\}\): \(t\) is transcendental, and the field is algebraic (of degree \(2\)) over \(\Q(t)\). The set \(\{\sqrt{t^3 - t}\}\) is another transcendence base. Neither generates the field, and no single element does: this extension is not purely transcendental.</p>
</div></details>
<details class="ex"><summary>Find \([F(t) : F(t^3/(t + 1))]\). For which fields \(F\) is \(F\big(\tfrac{2t + 1}{t + 3}\big) = F(t)\)?</summary><div class="sol">
<p>The first degree is \(\max(3, 1) = 3\), since \(t^3\) and \(t + 1\) are relatively prime. For the second, a quotient of linear polynomials generates \(F(t)\) exactly when \(ad - bc \ne 0\); here \(ad - bc = 2 \cdot 3 - 1 \cdot 1 = 5\), so the equality holds unless \(F\) has characteristic \(5\). In characteristic \(5\) the "function" is the constant \(2\), because \(2t + 1 = 2(t + 3)\).</p>
</div></details>
<details class="ex"><summary>Let \(E = \F_p(t)\) and \(F = \F_p(t^p)\). Find \([E : F]_s\), \([E : F]_i\) and \(\Aut(E/F)\).</summary><div class="sol">
<p>\(t\) is a root of \(x^p - t^p = (x - t)^p \in F[x]\), and \([E : F] = p\) by part (2) of the theorem on \(F(t)\). Every element \(\alpha\) of \(E\) has \(\alpha^p \in F\), so \(E/F\) is purely inseparable: \(E_{\text{sep}} = F\), \([E : F]_s = 1\), \([E : F]_i = p\). An automorphism over \(F\) must fix the only root \(t\), so \(\Aut(E/F) = 1\).</p>
</div></details>
<details class="ex"><summary>In \(G = \Gal(\overline{\F}_p/\F_p) \cong \widehat{\Z}\), is the subgroup generated by the Frobenius automorphism closed?</summary><div class="sol">
<p>No. Its fixed field is \(\F_p\), the same as the fixed field of all of \(G\). If it were closed, the Krull correspondence would force it to equal \(G\). But it is a copy of \(\Z\), which is countable, while \(\widehat{\Z}\) is uncountable. So \(\gen{\Frob}\) is a proper, dense, non-closed subgroup: a subgroup with no subfield of its own.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>An arbitrary extension is purely transcendental (count the free variables: transcendence degree), then separable algebraic, then purely inseparable (\(p\)-power roots, no automorphisms). Subfields of \(F(t)\) are again of the form \(F(r)\), with \([F(t) : F(P/Q)] = \max(\deg P, \deg Q)\). For infinite Galois extensions the Fundamental Theorem holds for closed subgroups in the Krull topology.</p>
</div>`
  });

  DF.detail('s14-9', [
    { k: 'note', t: 'Conventions for this section', h: String.raw`
<p>Throughout, \(E/F\) is an extension of fields. An element of \(E\) not algebraic over \(F\) is <b>transcendental</b> over \(F\); extensions involving transcendentals have infinite degree. Field-theoretically "transcendental" and "indeterminate" are synonymous: the subfield \(\Q(\pi)\) of \(\R\) is isomorphic to \(\Q(t)\). The section is a survey and the book includes none of the proofs, indicating only where they are easy.</p>` },
    { k: 'def', t: 'Algebraically independent; transcendence base', h: String.raw`
<p>(1) A subset \(\{a_1, a_2, \dots, a_n\}\) of \(E\) is called <b>algebraically independent</b> over \(F\) if there is no nonzero polynomial \(f(x_1, x_2, \dots, x_n) \in F[x_1, x_2, \dots, x_n]\) such that \(f(a_1, a_2, \dots, a_n) = 0\). An arbitrary subset \(S\) of \(E\) is algebraically independent over \(F\) if every finite subset of \(S\) is algebraically independent. The elements of \(S\) are called <b>independent transcendentals</b> over \(F\).</p>
<p>(2) A <b>transcendence base</b> for \(E/F\) is a maximal subset (with respect to inclusion) of \(E\) which is algebraically independent over \(F\).</p>` },
    { k: 'rem', t: 'First properties of algebraic independence', h: String.raw`
<ul>
<li>If \(E/F\) is algebraic, the empty set is the only algebraically independent subset of \(E\). Elements of an algebraically independent set are necessarily transcendental.</li>
<li>\(S \subseteq E\) is algebraically independent over \(F\) if and only if each \(s \in S\) is transcendental over \(F(S - \{s\})\).</li>
<li>\(S\) is a transcendence base for \(E/F\) if and only if \(S\) is a set of algebraically independent transcendentals over \(F\) and \(E\) is algebraic over \(F(S)\).</li>
</ul>` },
    { k: 'thm', t: 'Transcendence bases exist and have a common cardinality', h: String.raw`
<p>The extension \(E/F\) has a transcendence base, and any two transcendence bases of \(E/F\) have the same cardinality.</p>`, pl: 'Proof idea', p: String.raw`
<p>Existence is a standard Zorn's Lemma argument (a union of a chain of algebraically independent sets is algebraically independent). Equality of cardinalities uses the same "Replacement Lemma" idea that shows any two bases of a vector space have the same cardinality. The book gives only this indication.</p>` },
    { k: 'def', t: 'Transcendence degree', h: String.raw`
<p>The cardinality of a transcendence base for \(E/F\) is called the <b>transcendence degree</b> of \(E/F\). Algebraic extensions are precisely the extensions of transcendence degree \(0\).</p>` },
    { k: 'def', t: 'Finitely generated extension; function field in m variables', h: String.raw`
<p>\(E\) is <b>finitely generated</b> over \(F\) if \(E = F(\alpha_1, \alpha_2, \dots, \alpha_n)\) for some (not necessarily algebraically independent) elements \(\alpha_i \in E\). After renumbering, \(\alpha_1, \dots, \alpha_m\) are independent transcendentals and \(\alpha_{m+1}, \dots, \alpha_n\) are algebraic over \(F(\alpha_1, \dots, \alpha_m)\), so \(E\) is a finite extension of \(F(\alpha_1, \dots, \alpha_m)\). In this case \(E\) is called a <b>function field in \(m\) variables</b> over \(F\).</p>
<p>Such fields are the fields of functions on \(m\)-dimensional objects in algebraic geometry; for \(F = \C\) and \(m = 1\) they are the fields of meromorphic functions on compact Riemann surfaces.</p>` },
    { k: 'ex', t: 'Different transcendence bases; the general polynomial again', h: String.raw`
<p>(1) If \(S_1\) and \(S_2\) are transcendence bases for \(E/F\), it need not be true that \(F(S_1) = F(S_2)\). If \(t\) is transcendental over \(\Q\), then \(\{t\}\) and \(\{t^2\}\) are both transcendence bases for \(\Q(t)/\Q\), but \(\Q(t^2)\) is a proper subfield of \(\Q(t)\).</p>
<p>(2) Let \(x_1, \dots, x_n\) be indeterminates over \(F\) and \(f(x) = (x - x_1) \cdots (x - x_n)\) the general polynomial. Then \(x_1, \dots, x_n\) is a transcendence base for \(E = F(x_1, \dots, x_n)\) over \(F\), so the transcendence degree is \(n\); and \(E\) is algebraic (of degree \(n!\)) over \(F(s_1, \dots, s_n)\). The theorem forces the \(n\) elementary symmetric functions \(s_1, \dots, s_n\) to be a transcendence base as well; in particular they are independent transcendentals. So the general polynomial of degree \(n\) may equivalently be defined by taking independent transcendentals \(a_1, \dots, a_n\) as coefficients,</p>
\[ f(x) = x^n + a_1x^{n-1} + \cdots + a_n, \]
<p>and calling its roots \(x_1, \dots, x_n\) (then \(s_i = (-1)^i a_i\)).</p>` },
    { k: 'def', t: 'Purely transcendental extension', h: String.raw`
<p>An extension \(E/F\) is called <b>purely transcendental</b> if it has a transcendence base \(S\) such that \(E = F(S)\).</p>
<p>Both \(F(x_1, \dots, x_n)\) and \(F(s_1, \dots, s_n)\) are purely transcendental over \(F\). On the other hand \(\Q(t, \sqrt{t^3 - t})\) is not a purely transcendental extension of \(\Q\), although it contains no elements algebraic over \(\Q\) other than those of \(\Q\) (an exercise in the book). So the decomposition of a general extension into a purely transcendental extension followed by an algebraic one cannot in general be reversed.</p>
<p>If \(E\) is purely transcendental over \(F\) of transcendence degree \(n = 1\) or \(2\) and \(L\) is an intermediate field of the same transcendence degree, then \(L\) is again purely transcendental over \(F\) (Lüroth for \(n = 1\), Castelnuovo for \(n = 2\)). This fails for transcendence degree \(\ge 3\), though counterexamples are hard to construct.</p>` },
    { k: 'thm', t: String.raw`Lüroth’s Theorem; degrees of subfields of \(F(t)\)`, h: String.raw`
<p>Let \(t\) be transcendental over \(F\).</p>
<ol>
<li>(Lüroth) If \(F \subseteq K \subseteq F(t)\), then \(K = F(r)\) for some \(r \in F(t)\). In particular, every nontrivial extension of \(F\) contained in \(F(t)\) is purely transcendental over \(F\).</li>
<li>If \(P = P(t)\), \(Q = Q(t)\) are nonzero relatively prime polynomials in \(F[t]\) which are not both constant, then
\[ [F(t) : F(P/Q)] = \max(\deg P, \deg Q). \]</li>
</ol>`, pl: 'Proof', p: String.raw`
<p>The book does not prove (1). The proof of (2) is outlined in an exercise of <a href="#s13-2">§13.2</a>: \(t\) is a root of the polynomial \(P(x) - rQ(x)\) over \(F(r)\), \(r = P/Q\), which has degree \(\max(\deg P, \deg Q)\) in \(x\) and is irreducible over \(F(r)\).</p>` },
    { k: 'ex', t: String.raw`\(\Aut(F(t)/F) \cong \operatorname{PGL}_2(F)\)`, h: String.raw`
<p>By part (2), \(F(P/Q) = F(t)\) if and only if \(P, Q\) are relatively prime of degree \(\le 1\), not both constant. So \(F(r) = F(t)\) if and only if \(r = \dfrac{at + b}{ct + d}\) with \(a, b, c, d \in F\) and \(ad - bc \ne 0\), a <b>fractional linear transformation</b> of \(t\). For any \(r \in F(t) - F\), the map \(t \mapsto r\) extends to an embedding of \(F(t)\) into itself which is the identity on \(F\); it is surjective, hence an automorphism, precisely for the fractional linear transformations. The map</p>
\[ \GL_2(F) \to \Aut(F(t)/F), \qquad A = \begin{pmatrix} a & c \\ b & d \end{pmatrix} \mapsto \sigma_A, \quad \sigma_A(t) = \frac{at + b}{ct + d}, \]
<p>is a surjective homomorphism whose kernel is the scalar matrices. Thus</p>
\[ \Aut(F(t)/F) \cong \operatorname{PGL}_2(F) = \GL_2(F)/\{\lambda I : \lambda \in F^\times\}. \]
<p>When \(F = \F\) is a finite field of order \(q\), this is a finite group of order \(q(q - 1)(q + 1)\). If \(K\) is its fixed field, then \(\F(t)/K\) is Galois with group \(\Aut(\F(t)/\F)\) (<a href="#s14-2/i-corollary-11">Corollary 11</a>). In particular the fixed field of \(\Aut(\F(t)/\F)\) is not \(\F\).</p>` },
    { k: 'ex', t: String.raw`The Galois correspondence for \(\F_2(t)\)`, h: String.raw`
<p>For \(q = 2\), \(\operatorname{PGL}_2(\F_2)\) is nonabelian of order \(6\), so it is isomorphic to \(S_3\): three subgroups of order \(2\) and one of order \(3\). The field \(\F_2(t)\) has degree \(6\) over the fixed field \(K\) of the whole group, and the lattice of subfields between \(K\) and \(\F_2(t)\) is dual to the subgroup lattice of \(S_3\). The fixed field of a cyclic subgroup \(\gen{\sigma}\) is found by exhibiting a rational function \(r\) fixed by \(\sigma\) with \([\F_2(t) : \F_2(r)] = |\sigma|\).</p>
<div class="scroll-x"><table class="tbl">
<tr><th>Subgroup generated by</th><th>Order</th><th>Fixed field</th></tr>
<tr><td>the identity</td><td>1</td><td>\(\F_2(t)\)</td></tr>
<tr><td>\(t \mapsto 1/t\)</td><td>2</td><td>\(\F_2\big(\tfrac{t^2 + 1}{t}\big)\)</td></tr>
<tr><td>\(t \mapsto t + 1\)</td><td>2</td><td>\(\F_2(t^2 + t)\)</td></tr>
<tr><td>\(t \mapsto t/(t + 1)\)</td><td>2</td><td>\(\F_2\big(\tfrac{t^2}{t + 1}\big)\)</td></tr>
<tr><td>\(t \mapsto 1/(t + 1)\)</td><td>3</td><td>\(\F_2\big(\tfrac{t^3 + t + 1}{t^2 + t}\big)\)</td></tr>
<tr><td>the whole group</td><td>6</td><td>\(\F_2\Big(\tfrac{(t^3 + t + 1)(t^3 + t^2 + 1)}{(t^2 + t)^2}\Big)\)</td></tr>
</table></div>
<p>For instance, with \(\sigma : t \mapsto 1/(1 + t)\) of order \(3\), \(r = t + \sigma(t) + \sigma^2(t) = \dfrac{t^3 + t + 1}{t(t + 1)}\) is fixed by \(\sigma\) and \([\F_2(t) : \F_2(r)] = 3\), so \(\F_2(r)\) is the fixed field of \(\gen{\sigma}\).</p>` },
    { k: 'def', t: 'Specialization', h: String.raw`
<p>If \(a_1, a_2, \dots, a_n\) are independent indeterminates over a field \(F\), we may <b>specialize</b> them, that is, substitute elements of \(F\) for the "variables" \(a_1, \dots, a_n\). If \(E\) is a Galois extension of \(F(a_1, \dots, a_n)\), then \(E\) is the splitting field of a polynomial with coefficients in \(F[a_1, \dots, a_n]\). A specialization of the \(a_i\) into \(F\) turns this polynomial into one with coefficients in \(F\), and the <b>specialization of \(E\)</b> is the splitting field of the specialized polynomial.</p>` },
    { k: 'thm', t: 'Hilbert’s Theorem', h: String.raw`
<p>Let \(x_1, x_2, \dots, x_n\) be independent transcendentals over \(\Q\), let \(E = \Q(x_1, \dots, x_n)\) and let \(G\) be a finite group of automorphisms of \(E\) with fixed field \(K\). If \(K\) is a purely transcendental extension of \(\Q\) with transcendence basis \(a_1, a_2, \dots, a_n\), then there are infinitely many specializations of \(a_1, \dots, a_n\) in \(\Q\) such that \(E\) specializes to a Galois extension of \(\Q\) with Galois group isomorphic to \(G\).</p>`, pl: 'Proof', p: String.raw`
<p>Not proved in the book, which calls it a deep result. In general the Galois group of a specialized extension is a subgroup of \(G\), possibly proper; Hilbert's Theorem gives a sufficient condition for the specialized extension not to collapse.</p>` },
    { k: 'cor', t: String.raw`\(S_n\) is a Galois group over \(\Q\)`, h: String.raw`
<p>\(S_n\) is a Galois group over \(\Q\), for all \(n\).</p>`, pl: 'Proof', p: String.raw`
<p>The fixed field of \(S_n\) acting on \(\Q(x_1, \dots, x_n)\) by permuting the variables is \(\Q(s_1, \dots, s_n)\) (<a href="#s14-6/i-proposition-30">Proposition 30</a>), which is purely transcendental over \(\Q\) with the elementary symmetric functions as a transcendence base. Hilbert's Theorem applies. (This gives another proof of Proposition 42 of <a href="#s14-8">§14.8</a>.)</p>` },
    { k: 'rem', t: 'The hypothesis in Hilbert’s Theorem; open problems', h: String.raw`
<p>The hypothesis that \(K\) be purely transcendental over \(\Q\) is crucial. Every finite group is isomorphic to a subgroup of some \(S_n\) and so acts on \(\Q(x_1, \dots, x_n)\), but the fixed field need not be purely transcendental: it is not when \(G\) is the cyclic group of order \(47\). It is not known whether the fixed field of \(A_n\) (acting by permuting the variables) is purely transcendental over \(\Q\), although \(A_n\) is known by other means to be a Galois group over \(\Q\) for all \(n\).</p>
<p>Hilbert's Theorem fails over an arbitrary base field \(F\) (for instance an algebraically closed one). The general polynomial has Galois group \(S_n\) over \(F(a_1, \dots, a_n)\) for any \(F\), but when \(F\) is finite every specialization has cyclic Galois group.</p>` },
    { k: 'def', t: 'Purely inseparable extension', h: String.raw`
<p>Let \(p\) be a prime and \(F\) a field of characteristic \(p\). An algebraic extension \(E/F\) is called <b>purely inseparable</b> if for each \(\alpha \in E\) the minimal polynomial of \(\alpha\) over \(F\) has only one distinct root.</p>
<p>The following are equivalent:</p>
<ol>
<li>\(E/F\) is purely inseparable;</li>
<li>if \(\alpha \in E\) is separable over \(F\), then \(\alpha \in F\);</li>
<li>if \(\alpha \in E\), then \(\alpha^{p^n} \in F\) for some \(n\) (depending on \(\alpha\)), and \(m_{\alpha, F}(x) = x^{p^n} - \alpha^{p^n}\).</li>
</ol>` },
    { k: 'prop', t: 'Composites of separable, or of purely inseparable, extensions', h: String.raw`
<p>If \(E_1\) and \(E_2\) are subfields of \(E\) which are both separable (or both purely inseparable) extensions of \(F\), then their composite \(E_1E_2\) is separable (purely inseparable, respectively) over \(F\).</p>`, pl: 'Proof', p: String.raw`
<p>Left as an exercise in the book (the proposition is unnumbered).</p>` },
    { k: 'prop', t: String.raw`The separable closure \(E_{\text{sep}}\) of \(F\) in \(E\)`, h: String.raw`
<p>Let \(E/F\) be an algebraic extension. Then there is a unique field \(E_{\text{sep}}\) with \(F \subseteq E_{\text{sep}} \subseteq E\) such that \(E_{\text{sep}}\) is separable over \(F\) and \(E\) is purely inseparable over \(E_{\text{sep}}\). The field \(E_{\text{sep}}\) is the set of elements of \(E\) which are separable over \(F\).</p>`, pl: 'Proof idea', p: String.raw`
<p>The book presents this as an immediate consequence of the previous proposition: the set of elements separable over \(F\) is closed under the field operations because the composite of separable extensions is separable, so it is a field, separable over \(F\). An element \(\alpha \in E\) has \(\alpha^{p^n}\) separable over \(F\) for some \(n\) (<a href="#s13-5">§13.5</a>), which makes \(E\) purely inseparable over this field.</p>` },
    { k: 'def', t: 'Separable degree and inseparable degree', h: String.raw`
<p>The degree of \(E_{\text{sep}}/F\) is called the <b>separable degree</b> of \(E/F\), and the degree of \(E/E_{\text{sep}}\) the <b>inseparable degree</b> of \(E/F\), often denoted \([E : F]_s\) and \([E : F]_i\). Their product is the ordinary degree \([E : F]\).</p>
<p><b>Corollary.</b> Separable degrees (respectively inseparable degrees) are multiplicative.</p>
<p>When \(E\) is generated over \(F\) by a root of an irreducible polynomial \(p(x) \in F[x]\), these are the separable and inseparable degrees of the polynomial \(p(x)\) defined in <a href="#s13-5">§13.5</a>.</p>
<p>So every algebraic extension is a separable extension followed by a purely inseparable one. This order cannot in general be reversed: there are extensions which are not a separable extension of a purely inseparable extension (an exercise in the book).</p>` },
    { k: 'prop', t: 'Separating transcendence base', h: String.raw`
<p>If \(E\) is a finitely generated extension of a perfect field \(F\), then there is a transcendence base \(T\) of \(E/F\) such that \(E\) is a separable (algebraic) extension of \(F(T)\).</p>
<p>Such a \(T\) is called a <b>separating transcendence base</b>. In general an arbitrary extension \(E/F\) decomposes as a purely transcendental extension \(F(S)\) of \(F\), followed by a separable extension \(E_1\) of \(F(S)\), followed by a purely inseparable extension \(E/E_1\); the proposition says that in this situation the inseparable part at the top can be removed by a judicious choice of transcendence base.</p>`, pl: 'Proof', p: String.raw`
<p>Not proved in the book.</p>` },
    { k: 'def', t: 'Normal extension', h: String.raw`
<p>An extension \(E/F\) is <b>normal</b> if it is the splitting field of some (possibly infinite) set of polynomials in \(F[x]\). Normal extensions are algebraic, but not necessarily finite or separable. ("Normal" is a synonym for "splitting field", common in the literature.)</p>` },
    { k: 'prop', t: 'Characterizations of normal extensions', h: String.raw`
<p>Let \(E/F\) be an arbitrary algebraic extension and let \(\Omega\) be an algebraic closure of \(E\). The following are equivalent:</p>
<ol>
<li>\(E/F\) is a normal extension (the splitting field over \(F\) of some set of polynomials in \(F[x]\));</li>
<li>whenever \(\sigma : E \to \Omega\) is an embedding such that \(\sigma|_F\) is the identity, \(\sigma(E) = E\);</li>
<li>whenever an irreducible polynomial \(f(x) \in F[x]\) has one root in \(E\), it has all its roots in \(E\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p>Left to the reader in the book: the equivalences can be gleaned from the earlier sections, checking that the arguments work for infinite and inseparable extensions.</p>` },
    { k: 'rem', t: 'Automorphisms of a normal extension', h: String.raw`
<p>Any embedding of a normal extension \(E/F\) into an algebraic closure of \(E\) which extends the identity on \(F\) is an automorphism of \(E\), that is, an element of \(\Aut(E/F)\). The number of such automorphisms equals the separable degree when that is finite:</p>
\[ \text{if } E/F \text{ is normal and } [E : F]_s \text{ is finite, then } |\Aut(E/F)| = [E : F]_s . \]
<p>If \([E : F]_s\) is infinite, \(|\Aut(E/F)|\) is also infinite but need not have the same cardinality.</p>` },
    { k: 'prop', t: 'For normal extensions the separable and purely inseparable parts can be reversed', h: String.raw`
<p>If \(E/F\) is normal with \([E : F]_s \lt \infty\), then \(E = E_{\text{sep}}E_{pi}\), where \(E_{pi}\) is a purely inseparable extension of \(F\) (\(E_{pi}\) consists of all purely inseparable elements of \(E\) over \(F\)), and \(E_{\text{sep}} \cap E_{pi} = F\).</p>`, pl: 'Proof idea', p: String.raw`
<p>Let \(E_0\) be the fixed field of \(\Aut(E/F)\). By <a href="#s14-2/i-corollary-11">Corollary 11</a>, \(E/E_0\) is a (separable) Galois extension of degree \(|\Aut(E/F)| = [E : F]_s\). It follows that \(E_0/F\) is purely inseparable, of degree \([E : F]_i\). So \(E\) is a separable extension of the purely inseparable extension \(E_0 = E_{pi}\); the rest follows easily. The book gives only this sketch.</p>` },
    { k: 'def', t: 'Galois extension (possibly infinite)', h: String.raw`
<p>An extension \(E/F\) is called <b>Galois</b> if it is algebraic, normal and separable. In this case \(\Aut(E/F)\) is called the <b>Galois group</b> of the extension and is denoted \(\Gal(E/F)\).</p>` },
    { k: 'ex', t: 'An infinite Galois extension with too many subgroups', h: String.raw`
<p>Let \(E\) be the subfield of \(\R\) obtained by adjoining to \(\Q\) all square roots of positive rational numbers; equivalently, \(E\) is the splitting field of the set of polynomials \(x^2 - p\), \(p\) prime. Then \(E\) is a countably infinite Galois extension of \(\Q\). Every automorphism \(\sigma\) is determined by its action on the square roots of the primes, each of which it fixes or negates, so \(\sigma^2 = 1\). Hence \(\Aut(E)\) is an infinite elementary abelian \(2\)-group, an infinite-dimensional vector space over \(\F_2\).</p>
<p>The number of nonzero homomorphisms of \(\Aut(E)\) to \(\F_2\) is uncountable, so their kernels, subgroups of index \(2\), are uncountable in number. But \(\Q\) has only countably many quadratic extensions. So for infinite extensions there is no bijection between all subgroups of the Galois group and all intermediate fields: most subgroups correspond to no subfield.</p>` },
    { k: 'thm', t: 'Krull’s Theorem: the Fundamental Theorem for infinite Galois extensions', h: String.raw`
<p>Let \(E/F\) be a Galois extension with Galois group \(G\). Topologize \(G\) by taking as a base for the closed sets the subgroups of \(G\) which are the fixing subgroups of the finite extensions of \(F\) in \(E\), together with all left and right cosets of these subgroups. Then with this (<b>Krull</b>) topology the closed subgroups of \(G\) correspond bijectively with the subfields of \(E\) containing \(F\), and the corresponding lattices are dual. Closed normal subgroups of \(G\) correspond to normal extensions of \(F\) in \(E\).</p>
<p>Moreover \(\Gal(E/F)\) is the inverse limit of the finite groups \(\Gal(K/F)\), where \(K\) runs over all finite Galois extensions of \(F\) contained in \(E\).</p>`, pl: 'Proof', p: String.raw`
<p>Not proved in the book. The idea: Galois theory for finite extensions forces certain subgroups of finite index to be closed, and these determine the topology on the whole group, because every extension of \(F\) inside \(E\) is a composite of finite extensions.</p>` },
    { k: 'ex', t: String.raw`Absolute Galois groups; \(\Gal(\overline{\F}_p/\F_p) \cong \widehat{\Z}\)`, h: String.raw`
<p>An important area of research is to describe, as a topological group, the Galois group of \(\overline{F}/F\), where \(\overline{F}\) is the algebraic closure of \(F\). For \(F = \Q\) little is known; in particular its closed normal subgroups of finite index, that is, which finite groups occur as Galois groups over \(\Q\), are not known.</p>
<p>If \(E\) is the algebraic closure of the finite field \(\F_p\), the Galois group is the topologically cyclic group \(\widehat{\Z}\), with the Frobenius automorphism as a topological generator. \(\widehat{\Z}\) is uncountable (so not isomorphic to \(\Z\)), and every closed subgroup of finite index is normal with cyclic quotient. Unlike \(\Z\) it has nontrivial closed subgroups of infinite index, since \(E\) has proper subfields infinite over \(\F_p\): for a prime \(q\), the composite of all extensions of \(\F_p\) of \(q\)-power degree is a Galois extension of \(\F_p\) with Galois group \(\Z_q\), the \(q\)-adic integers.</p>` }
  ]);
})();
