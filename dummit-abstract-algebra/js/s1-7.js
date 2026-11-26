/* §1.7 Group Actions */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c1', {
    id: 's1-7', num: '1.7', title: 'Group Actions', page: 41,
    blurb: 'A group moving the points of a set: the two axioms, the equivalent homomorphism into a symmetric group, faithful actions and kernels.',
    html: String.raw`
<p class="lede">A group action is a rule by which each element of a group \(G\) moves the points of a set \(A\), in a way that matches multiplication in \(G\). It is the same thing as a homomorphism \(G \to S_A\). Actions are how groups get used: to study a set that has symmetry and, from Chapter 4 on, to study the group itself.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: the group is the set of moves, the action says what gets moved">
<p>An abstract group is a list of moves and a table for combining them. An action supplies the board. The eight elements of \(D_8\) can move the \(4\) vertices of a square, or its \(4\) edges, or its \(2\) diagonals, or the \(16\) ways of coloring the vertices black and white. One group, four actions, and each one shows a different amount of the group.</p>
<p>The two axioms say only that the board respects the table: doing nothing moves nothing, and performing \(g_2\) and then \(g_1\) has the same effect as performing the single element \(g_1 g_2\).</p>
</div>

<h2>The definition</h2>
<div class="def" data-label="Definition: group action">
<p>A <b>group action</b> of a group \(G\) on a set \(A\) is a map from \(G \times A\) to \(A\), written \(g \cdot a\), such that</p>
<ol>
<li>\(g_1 \cdot (g_2 \cdot a) = (g_1 g_2) \cdot a\) for all \(g_1, g_2 \in G\) and \(a \in A\);</li>
<li>\(1 \cdot a = a\) for all \(a \in A\).</li>
</ol>
<p>One says that \(G\) <b>acts on</b> \(A\), and usually writes \(ga\) for \(g \cdot a\).</p>
</div>
<div class="warn" data-label="Pitfall: two different products in one formula">
<p>In axiom 1, \(g_1 g_2\) is a product inside \(G\), while \(g \cdot a\) takes a group element and a point and returns a point. The dot is not a binary operation on any set, and \(A\) need not have any algebraic structure at all. Watch the order: in \((g_1 g_2) \cdot a\) the element \(g_2\) acts first, the same right-to-left convention as for composing functions.</p>
</div>

<h2>An action is a homomorphism into a symmetric group</h2>
<div class="thm" data-label="Assertions (i) and (ii) of the book, and their converse">
<p>Let \(G\) act on \(A\), and for each \(g \in G\) define \(\sigma_g : A \to A\) by \(\sigma_g(a) = g \cdot a\). Then</p>
<ol type="i">
<li>each \(\sigma_g\) is a permutation of \(A\);</li>
<li>the map \(\varphi : G \to S_A\), \(g \mapsto \sigma_g\), is a homomorphism. It is called the <b>permutation representation</b> associated to the action.</li>
</ol>
<p>Conversely, if \(\varphi : G \to S_A\) is any homomorphism, then \(g \cdot a = \varphi(g)(a)\) defines an action of \(G\) on \(A\). Actions of \(G\) on \(A\) and homomorphisms from \(G\) into \(S_A\) are in bijective correspondence.</p>
</div>
<div class="idea" data-label="Why it is true">
<p><b>Each move is reversible.</b> The map \(\sigma_{g^{-1}}\) undoes \(\sigma_g\): \(g^{-1} \cdot (g \cdot a) = (g^{-1}g) \cdot a = 1 \cdot a = a\), and the same with \(g\) and \(g^{-1}\) exchanged. A map with a two-sided inverse is a bijection. This is where having a <em>group</em> pays off: an action can never merge two points, because \(g^{-1}\) would have to pull them apart again.</p>
<p><b>Axiom 1 is the homomorphism equation.</b> Evaluate at a point: \(\sigma_{g_1 g_2}(a) = (g_1 g_2) \cdot a = g_1 \cdot (g_2 \cdot a) = (\sigma_{g_1} \circ \sigma_{g_2})(a)\).</p>
<p><b>The two descriptions are one function read two ways.</b> A function of two variables \(G \times A \to A\) is the same data as a function that takes \(g\) and returns the function \(a \mapsto g \cdot a\). The axioms on one side say "lands in \(S_A\) and is a homomorphism" on the other.</p>
</div>

<h2>Examples, faithful actions and kernels</h2>
<div class="def" data-label="Definition: faithful action, kernel of an action">
<p>An action of \(G\) on a set \(B\) is <b>faithful</b> if distinct elements of \(G\) induce distinct permutations of \(B\); equivalently, the associated permutation representation is injective. The <b>kernel</b> of the action is \(\{g \in G \mid gb = b \text{ for all } b \in B\}\), the set of elements that fix every point.</p>
</div>
<div class="idea" data-label="How to picture the kernel">
<p>The kernel is the part of the group that the action cannot see: its elements move nothing. The action is faithful exactly when the kernel is \(\{1\}\), and then \(G\) is reproduced without loss as a group of permutations of \(B\). To lie in the kernel an element must fix <em>all</em> points. Fixing one particular point is a much weaker condition; the elements that do so form the stabilizer of that point (<a href="#s2-2">§2.2</a>).</p>
</div>
<div class="eg" data-label="The book's five examples">
<ol>
<li><b>Trivial action.</b> \(ga = a\) for all \(g\) and \(a\). Every element induces the identity permutation, the kernel is all of \(G\), and the action is not faithful when \(|G| \gt 1\).</li>
<li><b>Scalars on vectors.</b> For a vector space \(V\) over a field \(F\), the group \(F^\times\) acts on \(V\) by scalar multiplication; two of the vector space axioms are the two action axioms. On \(\R^n\): \(\alpha(r_1, \dots, r_n) = (\alpha r_1, \dots, \alpha r_n)\).</li>
<li><b>Permutations on points.</b> \(S_A\) acts on \(A\) by \(\sigma \cdot a = \sigma(a)\). The permutation representation is the identity map \(S_A \to S_A\).</li>
<li><b>Symmetries on vertices.</b> \(D_{2n}\) acts on the vertex labels \(\{1, \dots, n\}\) of the \(n\)-gon. The action is faithful, since distinct symmetries permute the vertices differently, so it gives an injective homomorphism \(D_{2n} \to S_n\). For \(n = 3\) both groups have order \(6\), so \(D_6 \cong S_3\). For \(n \ge 4\), \(2n \lt n!\), and most permutations of the vertices are not symmetries.</li>
<li><b>Left regular action.</b> Any group acts on itself (\(A = G\)) by left multiplication, \(g \cdot a = ga\). It is faithful by cancellation: if \(ga = ha\) for even one \(a\), then \(g = h\).</li>
</ol>
</div>
<div class="idea" data-label="What the examples are telling you">
<p>Example 4 turns the geometric group of <a href="#s1-2">§1.2</a> into a group of permutations. Example 5 does the same for <em>every</em> group, using only its multiplication table: row \(g\) of the table is the permutation \(\sigma_g\). So every group is isomorphic to a group of permutations of some set. That is Cayley's Theorem (<a href="#s4-2">§4.2</a>), and it is the reason \(S_n\) is more than one example among many.</p>
<p>The same group can act faithfully on one set and not on another. \(D_8\) acts on the two diagonals of the square: \(r\) exchanges them, while \(1, r^2, s, sr^2\) fix both. The kernel has four elements, and this action records only whether a symmetry exchanges the diagonals.</p>
</div>

<h2>See it</h2>
<p>The figure lets \(D_8\) act on several sets built from one square. Two words it uses are defined later but can be read now: the <b>orbit</b> of a point is everything the group can move it to (<a href="#s4-1">§4.1</a>), and its <b>stabilizer</b> is the set of group elements that leave it where it is (<a href="#s2-2">§2.2</a>). Switch between corners, edges, diagonals and colorings, and check each time that the size of an orbit times the size of a stabilizer is \(8\). Watch the kernel as well: of the four actions, only the one on the diagonals fails to be faithful.</p>
<div class="demo" data-demo="orbits"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Does \(g \cdot a = ag\) define an action of \(G\) on itself?</summary><div class="sol">
<p>Test axiom 1: \(g_1 \cdot (g_2 \cdot a) = a g_2 g_1\), but \((g_1 g_2) \cdot a = a g_1 g_2\). These agree for all choices only when \(G\) is abelian. The repair is \(g \cdot a = ag^{-1}\): then \(g_1 \cdot (g_2 \cdot a) = a g_2^{-1} g_1^{-1} = a (g_1 g_2)^{-1}\). The inverse puts the factors back in the right order.</p>
</div></details>
<details class="ex"><summary>The additive group \(\R\) acts on the plane by \(r \cdot (x, y) = (x + ry, y)\). Check the axioms. Is the action faithful?</summary><div class="sol">
<p>\(r \cdot (s \cdot (x, y)) = r \cdot (x + sy, y) = (x + sy + ry, y) = (r + s) \cdot (x, y)\), and \(0 \cdot (x, y) = (x, y)\). The group operation is addition, so "\(g_1 g_2\)" is \(r + s\) and the identity is \(0\). The action is faithful: if \(r\) fixes every point, then \(ry = 0\) for all \(y\), so \(r = 0\). Geometrically each \(r\) is a shear, and the points of the \(x\)-axis are fixed by every \(r\) without the action being trivial.</p>
</div></details>
<details class="ex"><summary>If \(g \cdot a = a\) for one particular \(a\), is \(g\) in the kernel of the action?</summary><div class="sol">
<p>Not necessarily. In the action of \(D_8\) on the vertices of the square, \(s\) fixes vertex \(1\) but exchanges vertices \(2\) and \(4\). The kernel asks for elements fixing every point, and here it is \(\{1\}\).</p>
</div></details>
<details class="ex"><summary>Can \(\Z/5\Z\) act faithfully on a set with \(3\) elements?</summary><div class="sol">
<p>A faithful action would be an injective homomorphism \(\varphi : \Z/5\Z \to S_3\). Counting does not rule it out, since \(5 \le 6\). But \(\varphi(\bar 1)\) must satisfy the relation of the generator: its fifth power is the identity. The elements of \(S_3\) have orders \(1, 2, 3\), and only the identity has fifth power \(1\). So \(\varphi\) is trivial: every action of \(\Z/5\Z\) on three points moves nothing.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>An action of \(G\) on \(A\) and a homomorphism \(G \to S_A\) are the same thing; pass between them by \(\sigma_g(a) = g \cdot a\). The kernel is what the action cannot see, and faithful means the kernel is trivial. Every group acts faithfully on itself by left multiplication.</p>
</div>`
  });

  DF.detail('s1-7', [
    { k: 'def', t: 'Group action', h: String.raw`
<p>A <b>group action</b> of a group \(G\) on a set \(A\) is a map from \(G \times A\) to \(A\) (written as \(g \cdot a\), for all \(g \in G\) and \(a \in A\)) satisfying the following properties:</p>
<ol>
<li>\(g_1 \cdot (g_2 \cdot a) = (g_1 g_2) \cdot a\), for all \(g_1, g_2 \in G\), \(a \in A\), and</li>
<li>\(1 \cdot a = a\), for all \(a \in A\).</li>
</ol>
<p>One says that \(G\) is a group <b>acting on</b> the set \(A\).</p>` },
    { k: 'note', t: String.raw`Writing \(ga\) for \(g \cdot a\)`, h: String.raw`
<p>The expression \(g \cdot a\) is usually written simply as \(ga\) when there is no danger of confusing it with the group operation. The dot is not a binary operation, and \(ga\) is always an element of \(A\).</p>
<p>In property (1), on the left side \(g_2 \cdot a\) is an element of \(A\), so it makes sense to act on it by \(g_1\). On the right side the product \(g_1 g_2\) is taken in \(G\) and the resulting group element acts on \(a\).</p>` },
    { k: 'fact', t: 'An action gives permutations, and a homomorphism into the symmetric group', h: String.raw`
<p>Let the group \(G\) act on the set \(A\). For each fixed \(g \in G\) define a map \(\sigma_g : A \to A\) by \(\sigma_g(a) = g \cdot a\). Then:</p>
<ol type="i">
<li>for each fixed \(g \in G\), \(\sigma_g\) is a permutation of \(A\), and</li>
<li>the map from \(G\) to \(S_A\) defined by \(g \mapsto \sigma_g\) is a homomorphism.</li>
</ol>`, pl: 'Proof', p: String.raw`
<p><span class="step">(i)</span> We show that \(\sigma_g\) has a 2-sided inverse, namely \(\sigma_{g^{-1}}\); a map with a 2-sided inverse is a bijection. For all \(a \in A\),</p>
\[(\sigma_{g^{-1}} \circ \sigma_g)(a) = g^{-1} \cdot (g \cdot a) = (g^{-1}g) \cdot a = 1 \cdot a = a,\]
<p>using property (1) and then property (2). So \(\sigma_{g^{-1}} \circ \sigma_g\) is the identity map of \(A\). Since \(g\) was arbitrary, we may interchange the roles of \(g\) and \(g^{-1}\) to get that \(\sigma_g \circ \sigma_{g^{-1}}\) is also the identity.</p>
<p><span class="step">(ii)</span> Let \(\varphi(g) = \sigma_g\); by (i) this is an element of \(S_A\). We must show \(\varphi(g_1 g_2) = \varphi(g_1) \circ \varphi(g_2)\). Two permutations are equal if and only if they agree at every \(a \in A\), and</p>
\[\begin{aligned}
\varphi(g_1 g_2)(a) = (g_1 g_2) \cdot a & = g_1 \cdot (g_2 \cdot a) \\
& = \sigma_{g_1}(\sigma_{g_2}(a)) = (\varphi(g_1) \circ \varphi(g_2))(a).
\end{aligned}\]` },
    { k: 'def', t: 'Permutation representation associated to an action', h: String.raw`
<p>The homomorphism from \(G\) to \(S_A\) given by \(g \mapsto \sigma_g\), where \(\sigma_g(a) = g \cdot a\), is called the <b>permutation representation</b> associated to the given action.</p>
<p>Intuitively, a group action of \(G\) on \(A\) means that every element \(g\) of \(G\) acts as a permutation on \(A\) in a manner consistent with the group operations in \(G\).</p>` },
    { k: 'fact', t: String.raw`Actions of \(G\) on \(A\) correspond to homomorphisms \(G \to S_A\)`, h: String.raw`
<p>If \(\varphi : G \to S_A\) is any homomorphism from a group \(G\) to the symmetric group on a set \(A\), then the map from \(G \times A\) to \(A\) defined by</p>
\[g \cdot a = \varphi(g)(a) \qquad \text{for all } g \in G \text{ and all } a \in A\]
<p>satisfies the properties of a group action of \(G\) on \(A\). Thus actions of a group \(G\) on a set \(A\) and homomorphisms from \(G\) into the symmetric group \(S_A\) are in bijective correspondence: they are the same notion in different terminology.</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Property (1).</span> \(g_1 \cdot (g_2 \cdot a) = \varphi(g_1)(\varphi(g_2)(a)) = (\varphi(g_1) \circ \varphi(g_2))(a) = \varphi(g_1 g_2)(a) = (g_1 g_2) \cdot a\).</p>
<p><span class="step">Property (2).</span> From \(\varphi(1) = \varphi(1) \circ \varphi(1)\), cancelling in the group \(S_A\) gives \(\varphi(1) = 1\), the identity permutation. So \(1 \cdot a = a\).</p>
<p><span class="step">The two constructions are inverse to each other.</span> Starting from an action, forming \(\varphi(g) = \sigma_g\) and then the action \(\varphi(g)(a)\) returns \(\sigma_g(a) = g \cdot a\). Starting from \(\varphi\), the permutation induced by \(g\) in the new action is \(a \mapsto \varphi(g)(a)\), which is \(\varphi(g)\).</p>` },
    { k: 'rem', t: 'Left actions and right actions', h: String.raw`
<p>The actions defined here are, more precisely, <b>left</b> actions, since the group elements appear on the left of the set elements. One can similarly define a <b>right</b> action, written \(a \cdot g\), with \((a \cdot g_1) \cdot g_2 = a \cdot (g_1 g_2)\) and \(a \cdot 1 = a\).</p>` },
    { k: 'ex', t: 'Example (1): the trivial action', h: String.raw`
<p>Let \(G\) be a group and \(A\) a nonempty set. Let \(ga = a\) for all \(g \in G\), \(a \in A\). Properties (1) and (2) of a group action follow immediately. This is called the <b>trivial action</b>, and \(G\) is said to <b>act trivially</b> on \(A\).</p>
<p>Distinct elements of \(G\) induce the <em>same</em> permutation of \(A\), the identity permutation. The associated permutation representation \(G \to S_A\) is the trivial homomorphism, which maps every element of \(G\) to the identity.</p>` },
    { k: 'def', t: 'Faithful action; kernel of an action', h: String.raw`
<p>If \(G\) acts on a set \(B\) and distinct elements of \(G\) induce <em>distinct</em> permutations of \(B\), the action is said to be <b>faithful</b>. A faithful action is therefore one in which the associated permutation representation is injective.</p>
<p>The <b>kernel</b> of the action of \(G\) on \(B\) is defined to be</p>
\[\{g \in G \mid gb = b \text{ for all } b \in B\},\]
<p>namely the elements of \(G\) which fix <em>all</em> the elements of \(B\). For the trivial action, the kernel is all of \(G\), and the action is not faithful when \(|G| \gt 1\).</p>` },
    { k: 'rem', t: 'Faithful means the kernel is trivial', h: String.raw`
<p>A group \(G\) acts faithfully on a set \(A\) if and only if the kernel of the action is the set consisting only of the identity. (The book states this in the exercises, together with the fact that the kernel of an action is a subgroup of \(G\) and equals the kernel of the permutation representation \(G \to S_A\).)</p>`, pl: 'Proof', p: String.raw`
<p>The kernel is the set of \(g\) with \(\sigma_g = \sigma_1\), the identity permutation. If the action is faithful, \(\sigma_g = \sigma_1\) forces \(g = 1\). Conversely, suppose the kernel is \(\{1\}\) and \(\sigma_g = \sigma_h\). Since \(g \mapsto \sigma_g\) is a homomorphism, \(\sigma_{h^{-1}g} = \sigma_h^{-1} \circ \sigma_g\) is the identity permutation, so \(h^{-1}g = 1\) and \(g = h\).</p>` },
    { k: 'ex', t: String.raw`Example (2): \(F^\times\) acts on a vector space`, h: String.raw`
<p>The axioms for a vector space \(V\) over a field \(F\) include the two axioms that the multiplicative group \(F^\times\) act on the set \(V\). So vector spaces are familiar examples of actions of multiplicative groups of fields, with even more structure available (in particular, \(V\) must be an abelian group). In the special case \(V = \R^n\) and \(F = \R\) the action is</p>
\[\alpha(r_1, r_2, \dots, r_n) = (\alpha r_1, \alpha r_2, \dots, \alpha r_n)\]
<p>for all \(\alpha \in \R\), \((r_1, \dots, r_n) \in \R^n\), where \(\alpha r_i\) is multiplication of real numbers.</p>
<p>The action is faithful when \(V \ne 0\) (an exercise in the book): if \(\alpha v = v\) for some \(v \ne 0\), then \((\alpha - 1)v = 0\), so \(\alpha = 1\).</p>` },
    { k: 'ex', t: String.raw`Example (3): \(S_A\) acts on \(A\)`, h: String.raw`
<p>For any nonempty set \(A\) the symmetric group \(S_A\) acts on \(A\) by \(\sigma \cdot a = \sigma(a)\), for all \(\sigma \in S_A\), \(a \in A\). The associated permutation representation is the identity map from \(S_A\) to itself.</p>
<p>This action is faithful, even though a nonidentity permutation may fix some points: \((1\ 3\ 4) \in S_4\) fixes \(2\).</p>` },
    { k: 'ex', t: String.raw`Example (4): \(D_{2n}\) acts on the vertices of the \(n\)-gon`, h: String.raw`
<p>Fix a labeling of the vertices of a regular \(n\)-gon. Each element \(\alpha\) of \(D_{2n}\) gives rise to a permutation \(\sigma_\alpha\) of \(\{1, 2, \dots, n\}\) by the way the symmetry \(\alpha\) permutes the corresponding vertices. The map \((\alpha, i) \mapsto \sigma_\alpha(i)\) from \(D_{2n} \times \{1, 2, \dots, n\}\) to \(\{1, 2, \dots, n\}\) is a group action of \(D_{2n}\) on \(\{1, 2, \dots, n\}\); one writes \(\alpha i\) for \(\sigma_\alpha(i)\). This action is faithful: distinct symmetries of a regular \(n\)-gon induce distinct permutations of the vertices.</p>
<p>When \(n = 3\), the action of \(D_6\) on the three labelled vertices of a triangle gives an injective homomorphism from \(D_6\) to \(S_3\). Since these groups have the same order, the map is also surjective, so it is an isomorphism: \(D_6 \cong S_3\). This is a second proof of the fact established with generators and relations in <a href="#s1-6">§1.6</a>. Geometrically it says that every permutation of the vertices of a triangle is a symmetry.</p>
<p>The analogous statement is false for every \(n\)-gon with \(n \ge 4\): by order considerations alone \(D_{2n}\) cannot be isomorphic to \(S_n\), since \(2n \lt n!\).</p>` },
    { k: 'ex', t: 'Example (5): the left regular action', h: String.raw`
<p>Let \(G\) be any group and let \(A = G\). Define a map from \(G \times A\) to \(A\) by \(g \cdot a = ga\) for each \(g \in G\) and \(a \in A\), where \(ga\) on the right is the product of \(g\) and \(a\) in the group \(G\). This is a group action of \(G\) on itself, in which each fixed \(g \in G\) permutes the elements of \(G\) by <b>left multiplication</b>:</p>
\[g : a \mapsto ga \qquad \text{for all } a \in G.\]
<p>If \(G\) is written additively the map is \(a \mapsto g + a\), called <b>left translation</b>. This action is called the <b>left regular action</b> of \(G\) on itself. By the cancellation laws it is faithful.</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Action.</span> Property (1) is the associative law, \(g_1(g_2 a) = (g_1 g_2)a\), and property (2) is \(1a = a\).</p>
<p><span class="step">Faithful.</span> If \(g\) and \(h\) induce the same permutation of \(G\), then \(ga = ha\) for every \(a\), in particular for \(a = 1\); so \(g = h\). (For any single \(a\), right cancellation in \(ga = ha\) already gives \(g = h\), by <a href="#s1-1/i-proposition-2">Proposition 2</a>.)</p>
<p>The resulting injective homomorphism \(G \to S_G\) is the content of Cayley's Theorem in <a href="#s4-2">§4.2</a>.</p>` }
  ]);
})();
