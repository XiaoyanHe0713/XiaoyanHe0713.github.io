/* §1.6 Homomorphisms and Isomorphisms */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c1', {
    id: 's1-6', num: '1.6', title: 'Homomorphisms and Isomorphisms', page: 36,
    blurb: 'Maps that respect the group operation, when two groups are the same up to relabeling, and how to build maps from generators and relations.',
    html: String.raw`
<p class="lede">A homomorphism is a map between groups that respects multiplication. An isomorphism is a homomorphism that is also a bijection; it says that two groups are the same group written with different symbols. The section ends with the working method for building homomorphisms: send generators to elements that satisfy the relations.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: a dictionary that translates the multiplication table">
<p>Take \(\Z/4\Z\) under addition and the complex numbers \(\{1, i, -1, -i\}\) under multiplication, and translate \(\bar k \mapsto i^k\). Every true sentence "\(\bar a + \bar b = \bar c\)" becomes the true sentence "\(i^a \cdot i^b = i^c\)", and each element on either side is used exactly once. The two tables are one table printed in two alphabets. That is an <b>isomorphism</b>.</p>
<p>A <b>homomorphism</b> keeps the first half of this and drops the second: true sentences still translate into true sentences, but several words may share one translation, and some words of the target language may never be used. Reduction mod \(2\), \(\Z \to \Z/2\Z\), forgets everything about an integer except its parity, and yet "odd + odd = even" is a correct translation of \(3 + 7 = 10\). A homomorphism is an honest picture that may be blurred; an isomorphism is a perfectly sharp one.</p>
</div>

<h2>Homomorphisms</h2>
<div class="def" data-label="Definition: homomorphism">
<p>Let \((G, \star)\) and \((H, \diamond)\) be groups. A map \(\varphi : G \to H\) is a <b>homomorphism</b> if</p>
\[\varphi(x \star y) = \varphi(x) \diamond \varphi(y) \qquad \text{for all } x, y \in G.\]
<p>When the operations are not written this reads \(\varphi(xy) = \varphi(x)\varphi(y)\): the product on the left is computed in \(G\), the product on the right in \(H\).</p>
</div>
<div class="idea" data-label="How to read the equation: two routes, one answer">
<p>Start with \(x\) and \(y\) in \(G\). You can multiply first and then apply \(\varphi\), or apply \(\varphi\) to each and then multiply in \(H\). A homomorphism is a map for which the route never matters. Nothing in the definition asks \(\varphi\) to be injective or surjective.</p>
<p>The one equation drags the rest of the structure along. From \(\varphi(1) = \varphi(1 \cdot 1) = \varphi(1)\varphi(1)\), cancel to get \(\varphi(1) = 1\). Then \(\varphi(x)\varphi(x^{-1}) = \varphi(1) = 1\) gives \(\varphi(x^{-1}) = \varphi(x)^{-1}\), and induction gives \(\varphi(x^n) = \varphi(x)^n\) for all \(n \in \Z\). The book leaves these to the exercises here and proves them in <a href="#s3-1">§3.1</a>.</p>
</div>
<div class="eg" data-label="Examples to keep in mind">
<ul>
<li>\(\exp : (\R, +) \to (\R^+, \times)\), \(x \mapsto e^x\), is a homomorphism because \(e^{x+y} = e^x e^y\). It is a bijection (its inverse is \(\log\)), hence an isomorphism: a table of logarithms is this dictionary, turning multiplication into addition.</li>
<li>\(\det : \GL_n(F) \to F^\times\), because \(\det(AB) = \det(A)\det(B)\). It is surjective, and far from injective when \(n \ge 2\).</li>
<li>\(\Z \to \Z/n\Z\), \(a \mapsto \bar a\), because \(\overline{a + b} = \bar a + \bar b\). Surjective, not injective.</li>
<li>\(\Z \to \Z\), \(a \mapsto 2a\). Injective, not surjective. By contrast \(a \mapsto a + 1\) is a bijection of \(\Z\) that is not a homomorphism: it sends \(0 + 0\) to \(1\), not to \(1 + 1\).</li>
</ul>
</div>

<h2>Isomorphisms and invariants</h2>
<div class="def" data-label="Definition: isomorphism">
<p>A map \(\varphi : G \to H\) is an <b>isomorphism</b> if it is a homomorphism and a bijection. Then \(G\) and \(H\) are <b>isomorphic</b>, or of the same <b>isomorphism type</b>, written \(G \cong H\).</p>
</div>
<div class="thm" data-label="Isomorphism invariants (a), (b), (c)">
<p>If \(\varphi : G \to H\) is an isomorphism, then</p>
<ol type="a">
<li>\(|G| = |H|\);</li>
<li>\(G\) is abelian if and only if \(H\) is abelian;</li>
<li>\(|x| = |\varphi(x)|\) for all \(x \in G\).</li>
</ol>
</div>
<div class="idea" data-label="What isomorphic groups share, and how to tell groups apart">
<p>Any property that can be stated using only the group operation crosses an isomorphism unchanged: translate the statement word by word. The three above are the ones used most, and they are the cheap way to prove that two groups are <em>not</em> isomorphic. Find one such property the groups do not share.</p>
<p>\(S_3 \not\cong \Z/6\Z\), because only one of them is abelian. \((\R - \{0\}, \times) \not\cong (\R, +)\), because \(-1\) has order \(2\) on the left and \((\R, +)\) has no element of order \(2\). \(D_8 \not\cong Q_8\), because they have different numbers of elements of order \(2\).</p>
</div>
<div class="warn" data-label="Pitfall: matching invariants do not prove isomorphism">
<p>\(\Z/4\Z\) and \(\Z/2\Z \times \Z/2\Z\) both have order \(4\) and both are abelian, yet the first has an element of order \(4\) and the second has none. Passing a few tests never proves that two groups are isomorphic. For that you must produce an isomorphism, or quote a <b>classification theorem</b> such as "every nonabelian group of order \(6\) is isomorphic to \(S_3\)" (proved later in the book), which gives \(D_6 \cong S_3\) and \(\GL_2(\F_2) \cong S_3\) with no map in sight.</p>
</div>
<div class="eg" data-label="Example: renaming the points does not change the symmetric group">
<p>If \(|\Delta| = |\Omega|\), choose a bijection \(\theta : \Delta \to \Omega\) and think of \(x\) and \(\theta(x)\) as two name tags on one object. A permutation \(\sigma\) of \(\Delta\) becomes the permutation \(\varphi(\sigma) = \theta \circ \sigma \circ \theta^{-1}\) of \(\Omega\): read the \(\Omega\)-tag back as a \(\Delta\)-tag, move by \(\sigma\), read off the new \(\Omega\)-tag. Then \(\varphi(\sigma\tau) = \theta\sigma\theta^{-1}\theta\tau\theta^{-1} = \varphi(\sigma)\varphi(\tau)\), and \(\varphi\) has the inverse \(\rho \mapsto \theta^{-1} \circ \rho \circ \theta\). So \(S_\Delta \cong S_\Omega\). Conversely, for finite sets, \(S_\Delta \cong S_\Omega\) forces \(|\Delta|! = |\Omega|!\), hence \(|\Delta| = |\Omega|\).</p>
</div>

<h2>Homomorphisms from generators and relations</h2>
<div class="thm" data-label="Fact recorded in the book (proved later, with free groups)">
<p>Let \(G\) be a finite group of order \(n\) with a presentation whose generators are \(S = \{s_1, \dots, s_m\}\). Let \(H\) be a group and \(r_1, \dots, r_m\) elements of \(H\). If every relation of the presentation is still satisfied in \(H\) when each \(s_i\) is replaced by \(r_i\), then there is a unique homomorphism \(\varphi : G \to H\) with \(\varphi(s_i) = r_i\) for all \(i\). If \(r_1, \dots, r_m\) generate \(H\), then \(\varphi\) is surjective. If in addition \(|H| = n\), then \(\varphi\) is an isomorphism.</p>
</div>
<div class="idea" data-label="Why relations are exactly the thing to check">
<p>There is only one candidate for \(\varphi\): a word in the \(s_i\) must go to the same word in the \(r_i\). The danger is that one element of \(G\) is spelled by many words, and two spellings might translate to different elements of \(H\). Two words spell the same element of \(G\) precisely when the relations turn one into the other. So if the relations hold in \(H\), the two translations agree, and \(\varphi\) is well defined.</p>
<p>Compare linear algebra: a linear map may send a basis anywhere, because basis vectors satisfy no relations. Group generators usually do satisfy relations, and those are the only constraint. The last sentence of the fact is counting: a surjection between finite sets of the same size is a bijection.</p>
</div>
<div class="eg" data-label="Example: D₆ ≅ S₃, and a map that is not injective">
<p>\(D_6 = \gen{r, s \mid r^3 = s^2 = 1,\ sr = r^{-1}s}\). In \(S_3\) put \(a = (1\ 2\ 3)\) and \(b = (1\ 2)\). Then \(a^3 = 1\), \(b^2 = 1\) and \(ba = (2\ 3) = a^{-1}b\), so \(r \mapsto a\), \(s \mapsto b\) extends to a homomorphism \(D_6 \to S_3\). The elements \(a, b\) generate \(S_3\), and both groups have order \(6\), so it is an isomorphism.</p>
<p>If \(k\) divides \(n\) and \(k \ge 3\), sending the generators \(r, s\) of \(D_{2n}\) to the generators \(r_1, s_1\) of \(D_{2k}\) respects the relations, since \(r_1^n = (r_1^k)^{n/k} = 1\). The result is a surjective homomorphism \(D_{2n} \to D_{2k}\), not injective when \(k \lt n\): the rotation \(r\) of order \(n\) lands on a rotation of order \(k\).</p>
</div>
<div class="warn" data-label="Pitfall: a relation is not a statement about orders">
<p>To map \(D_{2n}\) into \(H\) you need \(a^n = 1\), not \(|a| = n\). The image of a generator may have smaller order than the generator, and may even be the identity. Relations must survive a homomorphism; distinctness need not.</p>
</div>

<h2>See it</h2>
<p>The figure draws the map \(\Z/n\Z \to \Z/m\Z\), \(x \mapsto kx\), with each element placed above its image. \(\Z/n\Z\) is generated by \(\bar 1\) subject to the single relation \(n \cdot \bar 1 = \bar 0\), so by the fact above the map exists exactly when the image \(\bar k\) satisfies the same relation: \(nk \equiv 0 \pmod m\). Try \(n = 6\), \(m = 4\) with \(k = 1\) (not well defined) and then with \(k = 2\) (well defined). When the map exists, notice which elements share an image; <a href="#s3-1">§3.1</a> explains the pattern.</p>
<div class="demo" data-demo="fibers" data-n="12" data-m="4" data-k="1"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>For which groups \(G\) is the squaring map \(x \mapsto x^2\) a homomorphism \(G \to G\)?</summary><div class="sol">
<p>The condition is \((xy)^2 = x^2y^2\), that is \(xyxy = xxyy\). Cancel \(x\) on the left and \(y\) on the right: \(yx = xy\). So squaring is a homomorphism exactly when \(G\) is abelian.</p>
</div></details>
<details class="ex"><summary>Is \(\Z/4\Z\) isomorphic to \((\Z/5\Z)^\times\)? To \((\Z/8\Z)^\times\)?</summary><div class="sol">
<p>\((\Z/5\Z)^\times = \{\bar 1, \bar 2, \bar 3, \bar 4\}\) and the powers of \(\bar 2\) are \(\bar 2, \bar 4, \bar 3, \bar 1\). So \(\bar k \mapsto \bar 2^k\) is a well defined bijection \(\Z/4\Z \to (\Z/5\Z)^\times\) with \(\bar 2^{a+b} = \bar 2^a \bar 2^b\): an isomorphism. But \((\Z/8\Z)^\times = \{\bar 1, \bar 3, \bar 5, \bar 7\}\) has \(\bar 3^2 = \bar 5^2 = \bar 7^2 = \bar 1\), so it has no element of order \(4\) and is not isomorphic to \(\Z/4\Z\), although both are abelian of order \(4\).</p>
</div></details>
<details class="ex"><summary>How many homomorphisms are there from \(\Z/6\Z\) to \(\Z/4\Z\)?</summary><div class="sol">
<p>A homomorphism is determined by the image \(\bar k\) of the generator \(\bar 1\), and \(\bar k\) must satisfy the relation \(6 \cdot \bar k = \bar 0\) in \(\Z/4\Z\). That holds for \(k = 0\) and \(k = 2\) and fails for \(k = 1, 3\). So there are two: the zero map and \(x \mapsto 2x\).</p>
</div></details>
<details class="ex"><summary>Show that every homomorphism \(\varphi : S_3 \to \Z/3\Z\) is trivial.</summary><div class="sol">
<p>A transposition \(t\) satisfies \(t^2 = 1\), so \(2\varphi(t) = \bar 0\) in \(\Z/3\Z\), which forces \(\varphi(t) = \bar 0\). Every element of \(S_3\) is a product of transpositions, for instance \((1\ 2\ 3) = (1\ 3)(1\ 2)\). So \(\varphi\) sends everything to \(\bar 0\). The relations satisfied by the generators left no room.</p>
</div></details>
<details class="ex"><summary>Why is \((\Q, +)\) not isomorphic to \((\Z, +)\)?</summary><div class="sol">
<p>In \(\Q\) every equation \(x + x = a\) has a solution. In \(\Z\) the equation \(x + x = 1\) has none. "Every element is a double" is stated purely in terms of the operation, so an isomorphism would carry it from \(\Q\) to \(\Z\). Both groups are infinite, abelian, and all their nonzero elements have infinite order, so the three standard invariants do not separate them; you have to look for another structural property.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>Homomorphism: \(\varphi(xy) = \varphi(x)\varphi(y)\), nothing more. Isomorphism: a homomorphism that is a bijection, a relabeling. To show two groups are not isomorphic, find a structural property they do not share (order, commutativity, orders of elements). To build a homomorphism out of a presented group, choose images of the generators and check the relations.</p>
</div>`
  });

  DF.detail('s1-6', [
    { k: 'def', t: 'Homomorphism', h: String.raw`
<p>Let \((G, \star)\) and \((H, \diamond)\) be groups. A map \(\varphi : G \to H\) such that</p>
\[\varphi(x \star y) = \varphi(x) \diamond \varphi(y) \qquad \text{for all } x, y \in G\]
<p>is called a <b>homomorphism</b>.</p>
<p>When the group operations are not written explicitly the condition becomes \(\varphi(xy) = \varphi(x)\varphi(y)\), where the product \(xy\) on the left is computed in \(G\) and the product \(\varphi(x)\varphi(y)\) on the right is computed in \(H\). Intuitively, \(\varphi\) respects the group structures of its domain and codomain.</p>` },
    { k: 'def', t: 'Isomorphism; isomorphic groups; isomorphism type', h: String.raw`
<p>The map \(\varphi : G \to H\) is called an <b>isomorphism</b>, and \(G\) and \(H\) are said to be <b>isomorphic</b> or of the same <b>isomorphism type</b>, written \(G \cong H\), if</p>
<ol>
<li>\(\varphi\) is a homomorphism (that is, \(\varphi(xy) = \varphi(x)\varphi(y)\)), and</li>
<li>\(\varphi\) is a bijection.</li>
</ol>
<p>So \(G\) and \(H\) are isomorphic if there is a bijection between them that preserves the group operations: they are the same group except that the elements and the operations may be written differently. Any property of \(G\) that can be derived from the group axioms alone (commutativity, for example) also holds in \(H\). This justifies writing every group operation as \(\cdot\): changing the symbol for the operation does not change the isomorphism type.</p>` },
    { k: 'ex', t: String.raw`Example (1): \(\cong\) is an equivalence relation`, h: String.raw`
<p>For any group \(G\), \(G \cong G\); the identity map is an isomorphism, though in general not the only isomorphism from \(G\) to itself. More generally, if \(\mathcal{G}\) is any nonempty collection of groups, the relation \(\cong\) is an equivalence relation on \(\mathcal{G}\). Its equivalence classes are called <b>isomorphism classes</b>.</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Reflexive.</span> The identity map of \(G\) is a bijective homomorphism.</p>
<p><span class="step">Symmetric.</span> Let \(\varphi : G \to H\) be an isomorphism. Its inverse function is a bijection. For \(u, v \in H\) write \(u = \varphi(x)\), \(v = \varphi(y)\); then \(\varphi^{-1}(uv) = \varphi^{-1}(\varphi(x)\varphi(y)) = \varphi^{-1}(\varphi(xy)) = xy = \varphi^{-1}(u)\varphi^{-1}(v)\). So \(\varphi^{-1} : H \to G\) is an isomorphism.</p>
<p><span class="step">Transitive.</span> If \(\varphi : G \to H\) and \(\psi : H \to K\) are isomorphisms, then \(\psi \circ \varphi\) is a bijection and \((\psi \circ \varphi)(xy) = \psi(\varphi(x)\varphi(y)) = \psi(\varphi(x))\,\psi(\varphi(y))\).</p>` },
    { k: 'ex', t: 'Example (2): the exponential map', h: String.raw`
<p>The map \(\exp : \R \to \R^+\) defined by \(\exp(x) = e^x\) is an isomorphism from \((\R, +)\) to \((\R^+, \times)\). It is a bijection because it has an inverse function, \(\log_e\), and it preserves the group operations because \(e^{x+y} = e^x e^y\).</p>
<p>Here both the elements and the operations are different, yet the two groups have identical structure as groups.</p>` },
    { k: 'ex', t: String.raw`Example (3): \(S_\Delta \cong S_\Omega\) if and only if \(|\Delta| = |\Omega|\)`, h: String.raw`
<p>The isomorphism type of a symmetric group depends only on the cardinality of the underlying set being permuted. Let \(\Delta\) and \(\Omega\) be nonempty sets.</p>
<ul>
<li>If \(|\Delta| = |\Omega|\), then \(S_\Delta \cong S_\Omega\).</li>
<li>Conversely, if \(S_\Delta \cong S_\Omega\), then \(|\Delta| = |\Omega|\). The book proves this here only when the sets are finite; the case of infinite sets is harder and is given as an exercise in Chapter 4.</li>
</ul>`, pl: 'Proof', p: String.raw`
<p><span class="step">Equal cardinality gives an isomorphism.</span> Let \(\theta : \Delta \to \Omega\) be a bijection. For \(\sigma \in S_\Delta\) let \(\varphi(\sigma)\) be the permutation of \(\Omega\) that moves the elements of \(\Omega\) the way \(\sigma\) moves the corresponding elements of \(\Delta\): if \(\sigma(x) = y\), then \(\varphi(\sigma)(\theta(x)) = \theta(y)\). In a formula, \(\varphi(\sigma) = \theta \circ \sigma \circ \theta^{-1}\). Then \(\varphi(\sigma \circ \tau) = \theta \sigma \theta^{-1} \theta \tau \theta^{-1} = \varphi(\sigma) \circ \varphi(\tau)\), and \(\rho \mapsto \theta^{-1} \circ \rho \circ \theta\) is a 2-sided inverse of \(\varphi\). (The book leaves these verifications to the exercises.)</p>
<p><span class="step">Finite converse.</span> An isomorphism is a bijection, so \(|S_\Delta| = |S_\Omega|\). If \(|\Delta| = n\) and \(|\Omega| = m\), the counting argument of <a href="#s1-3">§1.3</a> gives \(|S_\Delta| = n!\) and \(|S_\Omega| = m!\). So \(n! = m!\). If \(m \gt n \ge 1\), then \(m! = n! \cdot (n+1) \cdots m \gt n!\); so neither \(m \gt n\) nor \(n \gt m\) is possible, and \(m = n\).</p>` },
    { k: 'rem', t: 'Classification theorems; the groups of order 6', h: String.raw`
<p>A central problem is to determine which properties of a structure specify its isomorphism type: to prove that if \(G\) has property \(\mathcal{P}\), then any \(X\) with property \(\mathcal{P}\) is isomorphic to \(G\). Theorems of this type are called <b>classification theorems</b>. Two that the book announces here and proves later:</p>
<ul>
<li>Any non-abelian group of order \(6\) is isomorphic to \(S_3\). Consequently \(D_6 \cong S_3\) and \(\GL_2(\F_2) \cong S_3\), without finding explicit maps.</li>
<li>Up to isomorphism there are precisely two groups of order \(6\): \(S_3\) and \(\Z/6\Z\).</li>
</ul>
<p>In general it is difficult, even in specific instances, to decide whether two groups are isomorphic: constructing an explicit map or proving that none exists is computationally infeasible except in tiny cases.</p>` },
    { k: 'fact', t: 'What an isomorphism preserves', h: String.raw`
<p>If \(\varphi : G \to H\) is an isomorphism, then in particular</p>
<ol type="a">
<li>\(|G| = |H|\);</li>
<li>\(G\) is abelian if and only if \(H\) is abelian;</li>
<li>for all \(x \in G\), \(|x| = |\varphi(x)|\).</li>
</ol>
<p>The book assigns the proofs to the exercises.</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">(a)</span> \(\varphi\) is a bijection.</p>
<p><span class="step">(b)</span> Suppose \(G\) is abelian and let \(u, v \in H\). Write \(u = \varphi(x)\), \(v = \varphi(y)\). Then \(uv = \varphi(xy) = \varphi(yx) = vu\). The converse is the same argument applied to the isomorphism \(\varphi^{-1}\).</p>
<p><span class="step">(c)</span> First \(\varphi(1) = \varphi(1)\varphi(1)\) gives \(\varphi(1) = 1\), and induction gives \(\varphi(x^n) = \varphi(x)^n\) for \(n \ge 1\). If \(x^n = 1\), then \(\varphi(x)^n = \varphi(1) = 1\). Conversely, if \(\varphi(x)^n = 1\), then \(\varphi(x^n) = \varphi(1)\), so \(x^n = 1\) because \(\varphi\) is injective. Thus \(x\) and \(\varphi(x)\) have the same set of positive exponents giving the identity, hence the same order (both infinite if that set is empty).</p>` },
    { k: 'ex', t: 'Groups that are not isomorphic', h: String.raw`
<p>(1) \(S_3\) and \(\Z/6\Z\) are not isomorphic, since one is abelian and the other is not.</p>
<p>(2) \((\R - \{0\}, \times)\) and \((\R, +)\) are not isomorphic: in \((\R - \{0\}, \times)\) the element \(-1\) has order \(2\), whereas \((\R, +)\) has no element of order \(2\), contrary to (c).</p>
<p>Contrast (2) with the exponential map, where \((\R, +) \cong (\R^+, \times)\): removing the negative numbers changes the answer.</p>` },
    { k: 'fact', t: 'Homomorphisms out of a group given by generators and relations', h: String.raw`
<p>Let \(G\) be a finite group of order \(n\) for which we have a presentation, and let \(S = \{s_1, \dots, s_m\}\) be the generators. Let \(H\) be another group and \(\{r_1, \dots, r_m\}\) elements of \(H\). Suppose that any relation satisfied in \(G\) by the \(s_i\) is also satisfied in \(H\) when each \(s_i\) is replaced by \(r_i\). Then there is a (unique) homomorphism \(\varphi : G \to H\) which maps \(s_i\) to \(r_i\).</p>
<ul>
<li>It suffices to check the relations specified by the presentation, since by definition of a presentation every relation can be deduced from them.</li>
<li>If \(H\) is generated by \(\{r_1, \dots, r_m\}\), then \(\varphi\) is surjective.</li>
<li>If, in addition, \(H\) has the same (finite) order as \(G\), then \(\varphi\) is an isomorphism: \(G \cong H\).</li>
</ul>
<p>The book records this fact here and proves it when it discusses free groups (§6.3 of the book).</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: the only possible definition.</span> Every element of \(G\) is a word in the \(s_i\) and their inverses. A homomorphism with \(s_i \mapsto r_i\) must send such a word to the same word in the \(r_i\). This gives uniqueness and tells us how to define \(\varphi\).</p>
<p><span class="step">Step 2: well defined.</span> If two words \(w, w'\) represent the same element of \(G\), then \(w = w'\) is a relation satisfied in \(G\) by the \(s_i\), so by hypothesis the corresponding words in the \(r_i\) are equal in \(H\). Making "relation" and "deduced from" precise is what requires free groups.</p>
<p><span class="step">Step 3: homomorphism.</span> The product of two words is their concatenation, on both sides.</p>
<p><span class="step">Step 4: surjective, bijective.</span> If the \(r_i\) generate \(H\), any product of the \(r_i\) and their inverses is the image of the corresponding product of the \(s_i\). A surjective map between finite sets of the same size is injective.</p>` },
    { k: 'rem', t: 'The analogy with linear transformations', h: String.raw`
<p>If \(V\) is a finite dimensional vector space of dimension \(n\) with basis \(S\) and \(W\) is another vector space, a linear transformation from \(V\) to \(W\) is specified by mapping the elements of \(S\) to arbitrary vectors in \(W\); here there are no relations to satisfy. If \(W\) also has dimension \(n\) and the chosen vectors span \(W\) (and so are a basis of \(W\)), the linear transformation is invertible, a vector space isomorphism.</p>
<p>Intuitively: we can map the generators of \(G\) to any elements of \(H\) and obtain a homomorphism, provided that the relations in \(G\) are still satisfied.</p>` },
    { k: 'ex', t: String.raw`Example (1): homomorphisms out of \(D_{2n}\); \(D_{2n} \to D_{2k}\) for \(k \mid n\)`, h: String.raw`
<p>Recall \(D_{2n} = \gen{r, s \mid r^n = s^2 = 1,\ sr = r^{-1}s}\). (The relation \(sr = r^{-1}s\) is equivalent to \(rs = sr^{-1}\) of <a href="#s1-2">§1.2</a>: multiply on the left by \(r^{-1}\) and on the right by \(r\).) If \(H\) is a group containing elements \(a\) and \(b\) with \(a^n = 1\), \(b^2 = 1\) and \(ba = a^{-1}b\), then there is a homomorphism from \(D_{2n}\) to \(H\) mapping \(r\) to \(a\) and \(s\) to \(b\).</p>
<p>For instance, let \(k\) be an integer dividing \(n\) with \(k \ge 3\) and let \(D_{2k} = \gen{r_1, s_1 \mid r_1^k = s_1^2 = 1,\ s_1r_1 = r_1^{-1}s_1}\). Define</p>
\[\varphi : D_{2n} \to D_{2k} \qquad\text{by}\qquad \varphi(r) = r_1 \ \text{ and } \ \varphi(s) = s_1.\]
<p>This extends (uniquely) to a surjective homomorphism from \(D_{2n}\) to \(D_{2k}\), which is not an isomorphism if \(k \lt n\).</p>`, pl: 'Proof', p: String.raw`
<p>Write \(n = km\). Since \(r_1^k = 1\), also \(r_1^n = (r_1^k)^m = 1\). So the three relations satisfied by \(r, s\) in \(D_{2n}\) are satisfied by \(r_1, s_1\) in \(D_{2k}\), and the fact above gives the homomorphism. Since \(\{r_1, s_1\}\) generates \(D_{2k}\), \(\varphi\) is surjective. If \(k \lt n\), the orders \(2n\) and \(2k\) differ, so \(\varphi\) is not a bijection. Concretely \(\varphi(r^k) = r_1^k = 1\) although \(r^k \ne 1\).</p>` },
    { k: 'ex', t: String.raw`Example (2): \(D_6 \cong S_3\)`, h: String.raw`
<p>Let \(G = D_6\) with the presentation above, and in \(H = S_3\) let \(a = (1\ 2\ 3)\) and \(b = (1\ 2)\). These satisfy \(a^3 = 1\), \(b^2 = 1\) and \(ba = a^{-1}b\), so there is a homomorphism from \(D_6\) to \(S_3\) sending \(r \mapsto a\) and \(s \mapsto b\). Since \(S_3\) is generated by \(a\) and \(b\), it is surjective, and since \(D_6\) and \(S_3\) both have order \(6\), it is an isomorphism: \(D_6 \cong S_3\).</p>
<p>(In the printed text the third relation appears as \(ba = ab^{-1}\). That is a misprint: \(ba = (2\ 3)\) while \(ab^{-1} = (1\ 3)\). The relation required by the presentation, \(ba = a^{-1}b\), does hold.)</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Relations.</span> \(a\) is a \(3\)-cycle and \(b\) a \(2\)-cycle, so \(a^3 = b^2 = 1\). Composing right to left, \(ba = (1\ 2)(1\ 2\ 3)\) fixes \(1\), sends \(2 \mapsto 3\) and \(3 \mapsto 2\); and \(a^{-1}b = (1\ 3\ 2)(1\ 2)\) does the same. Both equal \((2\ 3)\).</p>
<p><span class="step">Generation.</span> The six products \(1,\ a = (1\ 2\ 3),\ a^2 = (1\ 3\ 2),\ b = (1\ 2),\ ab = (1\ 3),\ a^2b = (2\ 3)\) are distinct, so they are all of \(S_3\).</p>
<p><span class="step">Conclusion.</span> A surjection between two sets with \(6\) elements is a bijection.</p>` },
    { k: 'rem', t: 'A relation does not determine an order', h: String.raw`
<p>In the examples above the element \(a\) need not have <em>order</em> \(n\): \(n\) need not be the smallest power of \(a\) giving the identity in \(H\). Similarly \(b\) need not have order \(2\); for example \(b\) could be the identity, provided \(a = a^{-1}\). This makes homomorphisms easier to construct, and it fits the idea that the generators and relations of \(G\) constitute a complete set of data for the group structure of \(G\).</p>` }
  ]);
})();
