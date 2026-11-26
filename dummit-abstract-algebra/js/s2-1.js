/* §2.1 Definition and Examples */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c2', {
    id: 's2-1', num: '2.1', title: 'Definition and Examples', page: 46,
    blurb: 'What a subgroup is, three ways a subset can fail to be one, and the Subgroup Criterion that tests everything at once.',
    html: String.raw`
<p class="lede">A subgroup is a subset of a group that is itself a group under the <em>same</em> operation. Because associativity is inherited and the identity and inverses are forced, recognizing a subgroup costs one closure check. That check is the Subgroup Criterion, the most used tool in this chapter.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: a self-contained set of moves">
<p>Take the eight symmetries of a square, \(D_8\), and allow yourself only the four rotations \(1, r, r^2, r^3\). Combining rotations gives a rotation, and every rotation is undone by a rotation. You can work with rotations forever and never need, or produce, a reflection. That is a subgroup: a set of moves you can live inside, because combining and undoing never take you out of it.</p>
<p>The four reflections alone are <em>not</em> self-contained. Two reflections compose to a rotation (\(s \cdot s = 1\), \(s \cdot sr = r\)), so the set leaks. A subset is a subgroup exactly when it has no leaks.</p>
</div>

<h2>Subgroups use the inherited operation</h2>
<div class="def" data-label="Definition: subgroup">
<p>Let \(G\) be a group. A subset \(H\) of \(G\) is a <b>subgroup</b> of \(G\), written \(H \le G\), if</p>
<ol>
<li>\(H \ne \emptyset\);</li>
<li>\(x, y \in H\) implies \(xy \in H\) (closed under products);</li>
<li>\(x \in H\) implies \(x^{-1} \in H\) (closed under inverses).</li>
</ol>
<p>Products and inverses are computed in \(G\). If \(H \le G\) and \(H \ne G\) we write \(H \lt G\) and call \(H\) a <b>proper</b> subgroup.</p>
</div>
<div class="idea" data-label="Why three conditions give a whole group">
<p>Run through the group axioms for \(H\). Closure under products makes the operation of \(G\), restricted to \(H\), a binary operation on \(H\). Associativity needs no check: an identity that holds for all triples in \(G\) holds for triples taken from \(H\). For the identity, pick any \(h \in H\) (this is where nonemptiness is used); then \(h^{-1} \in H\) and so \(1 = hh^{-1} \in H\). Inverses are condition 3.</p>
<p>So \(H\) is a group, and it has the <em>same</em> identity and the <em>same</em> inverses as \(G\). This is why we can write \(1\) and \(x^{-1}\) without saying "in \(H\)" or "in \(G\)". What you may not do is change the operation: a subgroup never comes with its own multiplication.</p>
</div>

<h2>Examples, and three ways to fail</h2>
<div class="eg" data-label="Examples (the book's list)">
<ul>
<li>\(\Z \le \Q\) and \(\Q \le \R\) under addition.</li>
<li>Every group \(G\) has the subgroups \(G\) and \(\{1\}\). The second is the <b>trivial subgroup</b>, written simply \(1\).</li>
<li>In \(D_{2n}\) the rotations \(\{1, r, r^2, \dots, r^{n-1}\}\) form a subgroup of order \(n\).</li>
<li>The even integers \(2\Z\) form a subgroup of \(\Z\) under addition.</li>
<li>"Is a subgroup of" is transitive: if \(K \le H\) and \(H \le G\), then \(K \le G\).</li>
</ul>
</div>
<div class="warn" data-label="Pitfall: a subset that happens to be a group is not automatically a subgroup">
<p>There are three different ways to fail, and each has a standard example.</p>
<ul>
<li><b>Wrong operation.</b> \(\Q - \{0\}\) is a group under multiplication and a subset of \(\R\), but it is not a subgroup of \((\R, +)\): its operation is not the restriction of addition.</li>
<li><b>Missing identity or inverses.</b> \(\Z^+\) is closed under addition, but \(0 \notin \Z^+\) and \(-x \notin \Z^+\). For the same reason \(\Z - \{0\}\) is not a subgroup of \(\Q - \{0\}\) under multiplication: \(1/2\) is missing.</li>
<li><b>Not a subset.</b> \(D_6\) is not a subgroup of \(D_8\). A symmetry of a triangle is not a symmetry of a square, so there is no containment to begin with.</li>
</ul>
</div>

<h2>The Subgroup Criterion</h2>
<div class="thm" data-label="Proposition 1 (The Subgroup Criterion)">
<p>A subset \(H\) of a group \(G\) is a subgroup if and only if</p>
<ol>
<li>\(H \ne \emptyset\), and</li>
<li>for all \(x, y \in H\), \(xy^{-1} \in H\).</li>
</ol>
<p>Furthermore, if \(H\) is finite, it suffices to check that \(H\) is nonempty and closed under multiplication.</p>
</div>
<div class="idea" data-label="Why one test is enough">
<p>The expression \(xy^{-1}\) packs "multiply" and "invert" into one operation, and you can unpack them in a fixed order. Take \(y = x\): you get \(xx^{-1} = 1 \in H\). Now take \(x = 1\): you get \(y^{-1} \in H\) for every \(y\). Finally apply the test to \(x\) and \(y^{-1}\): you get \(x(y^{-1})^{-1} = xy \in H\). So</p>
\[ \text{nonempty} \;\Longrightarrow\; 1 \in H \;\Longrightarrow\; \text{inverses} \;\Longrightarrow\; \text{products}. \]
<p>In additive notation the test reads \(x - y \in H\): a nonempty subset of an additive group is a subgroup exactly when it is closed under subtraction.</p>
</div>
<div class="idea" data-label="Why a finite subset gets a discount">
<p>Fix \(x\) in a finite set \(H\) that is closed under products. The powers \(x, x^2, x^3, \dots\) all lie in \(H\), and there are infinitely many exponents but finitely many elements, so \(x^a = x^b\) for some \(a \lt b\). Cancel in \(G\): \(x^{b-a} = 1\). So the identity is a positive power of \(x\), and \(x^{-1} = x^{b-a-1}\) is too. In a finite set, going forward far enough is the same as going back.</p>
<p>The hypothesis cannot be dropped. In \(\Z\), the set \(\Z^+\) is nonempty and closed under addition, and you can go forward forever without returning to \(0\).</p>
</div>
<div class="eg" data-label="The criterion at work, and what breaks without commutativity">
<p>Let \(G\) be abelian, fix \(n \in \Z\), and put \(H = \{x \in G : x^n = 1\}\). Then \(1 \in H\), and for \(x, y \in H\),</p>
\[ (xy^{-1})^n = x^n (y^n)^{-1} = 1, \]
<p>so \(H \le G\). The step \((xy^{-1})^n = x^n y^{-n}\) used that \(x\) and \(y\) commute. In \(S_3\) the set \(\{x : x^2 = 1\} = \{1, (1\,2), (1\,3), (2\,3)\}\) is not a subgroup: \((1\,2)(1\,3) = (1\,3\,2)\) has order \(3\).</p>
</div>

<h2>Check yourself</h2>
<details class="ex"><summary>Is \(\{1, r^2, s, sr^2\}\) a subgroup of \(D_8\)?</summary><div class="sol">
<p>Yes. It is finite and nonempty, so only closure under products needs checking. Since \(r^2 s = sr^{-2} = sr^2\), the elements \(r^2\) and \(s\) commute, and each of \(r^2, s, sr^2\) squares to \(1\). The product of any two of the three nonidentity elements is the third: \(r^2 \cdot s = sr^2\), \(s \cdot sr^2 = r^2\), \(r^2 \cdot sr^2 = s\). No inverses had to be found by hand.</p>
</div></details>
<details class="ex"><summary>The empty set satisfies "\(xy^{-1} \in H\) for all \(x, y \in H\)". Why is it not a subgroup?</summary><div class="sol">
<p>The condition holds vacuously, because there are no \(x, y\) to test. But a subgroup must contain the identity. Condition 1 of the criterion is exactly what rules this out, and the proof uses it at its first step, to pick an element \(x\) and form \(xx^{-1}\). In practice, check nonemptiness by showing \(1 \in H\).</p>
</div></details>
<details class="ex"><summary>Is \(\{A \in GL_n(\R) : \det A = 1\}\) a subgroup of \(GL_n(\R)\)?</summary><div class="sol">
<p>Yes. The identity matrix has determinant \(1\). If \(\det A = \det B = 1\), then \(\det(AB^{-1}) = \det A \,(\det B)^{-1} = 1\). One line with the criterion; this subgroup is \(SL_n(\R)\).</p>
</div></details>
<details class="ex"><summary>If \(H \le G\) and \(K \le G\), is \(H \cap K\) a subgroup? Is \(H \cup K\)?</summary><div class="sol">
<p>The intersection always is: \(1\) lies in both, and if \(x, y\) lie in both then \(xy^{-1}\) lies in both. The union usually is not: \(2\Z \cup 3\Z\) contains \(2\) and \(3\) but not \(2 + 3 = 5\). Intersections of subgroups are subgroups, unions are not; §2.4 turns this into the definition of the subgroup generated by a set.</p>
</div></details>
<details class="ex"><summary>Why is the set of reflections \(\{s, sr, sr^2, sr^3\}\) of \(D_8\) not a subgroup?</summary><div class="sol">
<p>It fails at the first hurdle: it does not contain \(1\). It is also not closed, since \(s \cdot s = 1\) and \(s \cdot sr = r\) are rotations. To disprove a subgroup claim, one failing requirement is enough.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>To show \(H \le G\): show \(1 \in H\), then take \(x, y \in H\) and show \(xy^{-1} \in H\) (or \(x - y \in H\) additively). If \(H\) is finite, closure under products alone suffices. Always name the ambient group and its operation: a subgroup inherits its multiplication, its identity and its inverses, and never chooses its own.</p>
</div>`
  });

  DF.detail('s2-1', [
    { k: 'def', t: 'Subgroup; proper subgroup', h: String.raw`
<p>Let \(G\) be a group. The subset \(H\) of \(G\) is a <b>subgroup</b> of \(G\) if \(H\) is nonempty and \(H\) is closed under products and inverses, that is, \(x, y \in H\) implies \(x^{-1} \in H\) and \(xy \in H\). If \(H\) is a subgroup of \(G\) we write \(H \le G\).</p>
<p>If \(H \le G\) and \(H \ne G\) we write \(H \lt G\); such an \(H\) is a <b>proper</b> subgroup.</p>` },
    { k: 'rem', t: 'A subgroup is a group, with the identity and inverses of G', h: String.raw`
<p>If \(H \le G\), then \(H\) is a group under the operation of \(G\) restricted to \(H\): the restriction is a binary operation on \(H\) by closure, it is associative because the operation of \(G\) is, \(1 = hh^{-1} \in H\) for any \(h \in H\), and inverses lie in \(H\) by hypothesis.</p>
<p>Conversely, if a subset \(H\) is a group under the restricted operation, its identity \(e_H\) satisfies \(e_H e_H = e_H = e_H 1\), so \(e_H = 1\) by cancellation in \(G\); the inverse of \(x\) in \(H\) then satisfies the defining equations of \(x^{-1}\) in \(G\), so the two inverses agree. Any equation among elements of \(H\) may be read as an equation in \(G\).</p>` },
    { k: 'note', t: 'Additive notation; the trivial subgroup', h: String.raw`
<p>When the operation of \(G\) is written \(+\), the closure conditions read: \(x, y \in H\) implies \(-x \in H\) and \(x + y \in H\).</p>
<p>The subgroup \(\{1\}\) is called the <b>trivial subgroup</b> and is denoted by \(1\) (by \(0\) in an additive group). Context distinguishes the element \(1\) from the subgroup \(1\).</p>` },
    { k: 'ex', t: 'First subgroups', h: String.raw`
<p>(1) \(\Z \le \Q\) and \(\Q \le \R\) with the operation of addition.</p>
<p>(2) Any group \(G\) has the two subgroups \(H = G\) and \(H = \{1\}\), the trivial subgroup.</p>
<p>(3) If \(G = D_{2n}\), the set \(H = \{1, r, r^2, \dots, r^{n-1}\}\) of all rotations is a subgroup of order \(n\): the product of two rotations is a rotation, and the inverse of a rotation is a rotation.</p>
<p>(4) The set of even integers is a subgroup of the group of all integers under addition.</p>` },
    { k: 'ex', t: 'Subsets that are not subgroups', h: String.raw`
<p>(5a) \(\Q - \{0\}\) under multiplication is not a subgroup of \(\R\) under addition, even though both are groups and one is a subset of the other: multiplication on \(\Q - \{0\}\) is not the restriction of addition on \(\R\).</p>
<p>(5b) \(\Z^+\) under addition is not a subgroup of \(\Z\): it is closed under \(+\), but it does not contain the identity \(0\), and the inverse \(-x\) of \(x \in \Z^+\) is not in \(\Z^+\). For analogous reasons \((\Z - \{0\}, \times)\) is not a subgroup of \((\Q - \{0\}, \times)\).</p>
<p>(5c) \(D_6\) is not a subgroup of \(D_8\), since the former is not even a subset of the latter.</p>` },
    { k: 'ex', t: 'Transitivity of “is a subgroup of”', h: String.raw`
<p>(6) If \(H\) is a subgroup of \(G\) and \(K\) is a subgroup of \(H\), then \(K\) is a subgroup of \(G\). Indeed \(K\) is a nonempty subset of \(G\), and products and inverses in \(K\) are those of \(H\), which are those of \(G\).</p>` },
    { k: 'prop', n: 'Proposition 1', t: 'The Subgroup Criterion', h: String.raw`
<p>A subset \(H\) of a group \(G\) is a subgroup if and only if</p>
<ol>
<li>\(H \ne \emptyset\), and</li>
<li>for all \(x, y \in H\), \(xy^{-1} \in H\).</li>
</ol>
<p>Furthermore, if \(H\) is finite, then it suffices to check that \(H\) is nonempty and closed under multiplication.</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Necessity.</span> If \(H \le G\), then \(H\) contains \(1\), so it is nonempty; and for \(x, y \in H\) we have \(y^{-1} \in H\), hence \(xy^{-1} \in H\).</p>
<p><span class="step">Sufficiency.</span> Assume (1) and (2). Pick \(x \in H\) by (1). Applying (2) with \(y = x\) gives \(1 = xx^{-1} \in H\). Applying (2) to \(1\) and \(x\) gives \(1x^{-1} = x^{-1} \in H\), so \(H\) is closed under inverses. Finally, for \(x, y \in H\) we now know \(y^{-1} \in H\), so (2) applied to \(x\) and \(y^{-1}\) gives \(x(y^{-1})^{-1} = xy \in H\). Hence \(H \le G\).</p>
<p><span class="step">The finite case.</span> Suppose \(H\) is finite, nonempty and closed under multiplication, and let \(x \in H\). The elements \(x, x^2, x^3, \dots\) all lie in \(H\), and since \(H\) is finite there are integers \(a, b\) with \(1 \le a \lt b\) and \(x^a = x^b\). Put \(n = b - a \gt 0\); then \(x^n = 1\), so \(1 \in H\). If \(n = 1\) then \(x = 1 = x^{-1}\). If \(n \gt 1\) then \(x^{-1} = x^{n-1}\) is a positive power of \(x\), so it lies in \(H\). Thus \(H\) is closed under inverses as well, and \(H \le G\).</p>` },
    { k: 'rem', t: 'Using the criterion', h: String.raw`
<p>In an additive group the criterion reads: \(H \ne \emptyset\) and \(x - y \in H\) for all \(x, y \in H\).</p>
<p>In the last sentence of Proposition 1 it is \(H\) that must be finite; \(G\) may be infinite. The finiteness cannot be dropped: \(\Z^+\) is a nonempty subset of \(\Z\) closed under addition that is not a subgroup.</p>
<p>The point of the criterion is economy: once \(G\) is known to be a group, checking that a subset is a subgroup never requires rechecking associativity.</p>` }
  ]);
})();
