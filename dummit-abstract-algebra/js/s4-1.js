/* §4.1 Group Actions and Permutation Representations */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c4', {
    id: 's4-1', num: '4.1', title: 'Group Actions and Permutation Representations', page: 112,
    blurb: 'An action is a homomorphism into a symmetric group. Kernels, stabilizers, orbits, and the count: orbit size = index of the stabilizer.',
    html: String.raw`
<p class="lede">An action of \(G\) on a set \(A\) is the same thing as a homomorphism from \(G\) into the group of permutations of \(A\). The set then falls apart into orbits, and the number of points in an orbit equals the index of the stabilizer of any one of them. Every later section of this chapter is that count applied to a well-chosen set.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: a group is known by what it moves">
<p>A multiplication table contains everything about a group and shows you almost nothing. An action gives each element a job: \(g\) becomes a permutation of some set \(A\), and multiplying in \(G\) becomes doing one permutation after another. Now three concrete questions can be asked.</p>
<ul>
<li><b>Where can a point go?</b> The answers form the <b>orbit</b> of the point.</li>
<li><b>Who holds a point still?</b> Those elements form its <b>stabilizer</b>, a subgroup.</li>
<li><b>Who holds every point still?</b> Those elements form the <b>kernel</b>, a normal subgroup. It is the part of \(G\) that this action cannot see.</li>
</ul>
<p>One count ties the three together. Stand at a point \(a\). Each \(g\) carries you to \(g \cdot a\), and the elements that carry you to the same destination make up exactly one left coset of the stabilizer \(G_a\). Destinations correspond to cosets, so a large stabilizer means a small orbit.</p>
</div>

<h2>Actions are homomorphisms into symmetric groups</h2>
<p>Recall from <a href="#s1-7">§1.7</a> that \(G\) <b>acts</b> on a set \(A\) if there is a map \(G \times A \to A\), written \(g \cdot a\), with \(g_1 \cdot (g_2 \cdot a) = (g_1 g_2) \cdot a\) and \(1 \cdot a = a\). For each \(g\) the map \(\sigma_g : a \mapsto g \cdot a\) is a permutation of \(A\), with inverse \(\sigma_{g^{-1}}\), and \(\varphi : G \to S_A\), \(g \mapsto \sigma_g\), is a homomorphism: the <b>permutation representation</b> afforded by the action.</p>
<div class="thm" data-label="Proposition 1">
<p>For any group \(G\) and any nonempty set \(A\) there is a bijection between the actions of \(G\) on \(A\) and the homomorphisms of \(G\) into \(S_A\). An action gives the homomorphism \(g \mapsto \sigma_g\); a homomorphism \(\varphi\) gives the action \(g \cdot a = \varphi(g)(a)\).</p>
</div>
<div class="idea" data-label="What this buys you">
<p>The two action axioms say precisely that \(\varphi(1)\) is the identity permutation and \(\varphi(g_1 g_2) = \varphi(g_1)\varphi(g_2)\). So everything known about homomorphisms applies to actions: the kernel is normal, and \(G/\ker\varphi\) is isomorphic to a group of permutations of \(A\) by the <a href="#s3-3/i-theorem-16">First Isomorphism Theorem</a>.</p>
<p>If \(|A| = n\), labeling the points \(1, \dots, n\) turns an action into a homomorphism \(G \to S_n\), the way a choice of basis turns a linear map into a matrix. Whatever you know about \(S_n\) (its order \(n!\), its subgroup \(A_n\)) then constrains \(G\). Finding a small set for \(G\) to act on is the standard way to produce homomorphisms out of \(G\), and with them normal subgroups.</p>
</div>
<div class="def" data-label="Definition: kernel, stabilizer, faithful">
<p>Let \(G\) act on \(A\). The <b>kernel</b> of the action is \(\{g \in G : g \cdot a = a \text{ for all } a \in A\}\). For a fixed \(a \in A\), the <b>stabilizer</b> of \(a\) in \(G\) is \(G_a = \{g \in G : g \cdot a = a\}\). The action is <b>faithful</b> if its kernel is the identity, that is, if distinct elements of \(G\) give distinct permutations of \(A\).</p>
</div>
<div class="eg" data-label="Example: one group, two sets">
<p>Let \(D_8\) act on the vertices \(1, 2, 3, 4\) of a square, numbered clockwise, with \(r\) the clockwise quarter turn and \(s\) the reflection in the line through vertices \(1\) and \(3\). Then \(\sigma_r = (1\,2\,3\,4)\) and \(\sigma_s = (2\,4)\). Only the identity fixes all four vertices, so the action is faithful. The stabilizer of vertex \(1\) is \(\gen{s}\), of order \(2\).</p>
<p>Now let \(D_8\) act on the two diagonals, that is, on the set \(\{\{1, 3\}, \{2, 4\}\}\). The rotation \(r\) swaps them and \(s\) fixes both, so the kernel is \(\gen{s, r^2}\), of order \(4\). The half turn \(r^2\) moves every vertex, yet it is invisible here, because it sends each diagonal to itself. What counts as "fixed" depends on what the points of \(A\) are.</p>
</div>
<div class="warn" data-label="Pitfall: stabilizer and kernel answer different questions">
<p>A stabilizer fixes <em>one</em> chosen point. The kernel fixes <em>every</em> point, so it is the intersection of all the stabilizers. A faithful action can have large stabilizers: \(S_n\) acting on \(\{1, \dots, n\}\) is faithful and its stabilizers have order \((n-1)!\). Stabilizers are subgroups but usually not normal; the kernel is always normal.</p>
<p>Before checking the axioms, check that the rule stays inside the set. The symmetries of the square do <em>not</em> act on \(\{\{1, 2\}, \{3, 4\}\}\): the rotation \(r\) sends the side \(\{1, 2\}\) to \(\{2, 3\}\), which is not in the set.</p>
</div>

<h2>Orbits and the orbit–stabilizer count</h2>
<div class="thm" data-label="Proposition 2">
<p>Let \(G\) act on the nonempty set \(A\). The relation on \(A\) defined by \(a \sim b\) if and only if \(a = g \cdot b\) for some \(g \in G\) is an equivalence relation. For each \(a \in A\), the number of elements in the equivalence class containing \(a\) is \(|G : G_a|\), the index of the stabilizer of \(a\).</p>
</div>
<div class="def" data-label="Definition: orbit, transitive">
<p>The equivalence class \(\{g \cdot a : g \in G\}\) is the <b>orbit</b> of \(G\) containing \(a\). The action is <b>transitive</b> if there is only one orbit: given any \(a, b \in A\) there is some \(g \in G\) with \(a = g \cdot b\).</p>
</div>
<div class="idea" data-label="Why it is true: destinations are cosets">
<p>Two elements send \(a\) to the same place exactly when they lie in the same left coset of \(G_a\):</p>
\[ g \cdot a = h \cdot a \iff (h^{-1}g) \cdot a = a \iff h^{-1}g \in G_a \iff gG_a = hG_a . \]
<p>So \(g \cdot a \mapsto gG_a\) is a well defined bijection from the orbit of \(a\) to the set of left cosets of \(G_a\). Nothing here needs \(G_a\) to be normal or \(G\) to be finite. When \(G\) is finite, <a href="#s3-2/i-theorem-8">Lagrange's Theorem</a> turns the statement into \(|G| = (\text{size of the orbit of } a) \cdot |G_a|\).</p>
<p>Test it on \(S_3\) acting on \(\{1, 2, 3\}\). The stabilizer of \(1\) is \(G_1 = \{1, (2\,3)\}\). Its three left cosets are \(\{1, (2\,3)\}\), \(\{(1\,2), (1\,2\,3)\}\) and \(\{(1\,3), (1\,3\,2)\}\): the permutations that send \(1\) to \(1\), to \(2\) and to \(3\).</p>
</div>
<div class="idea" data-label="The counting principle the chapter runs on">
<p>Orbits partition \(A\), and each orbit size is an index, so it divides \(|G|\) when \(G\) is finite. For a finite set, then,</p>
\[ |A| = \sum_{i} |G : G_{a_i}| , \]
<p>with one term for each orbit and \(a_i\) a point chosen in it. The points fixed by all of \(G\) are the orbits of size \(1\). If \(|G|\) is a power of a prime \(p\), every other orbit has size divisible by \(p\), so</p>
\[ |A| \equiv (\text{number of fixed points}) \pmod{p} . \]
<p>The class equation of <a href="#s4-3">§4.3</a> and the proof of Sylow's Theorem in <a href="#s4-5">§4.5</a> are this congruence for two particular actions.</p>
</div>

<h2>Cycles are orbits</h2>
<p>The section ends by proving what <a href="#s1-3">§1.3</a> took for granted: every \(\sigma \in S_n\) is a product of disjoint cycles, and the decomposition is unique up to the order of the cycles and the choice of starting point in each.</p>
<div class="idea" data-label="How to see it">
<p>Let the cyclic group \(\gen{\sigma}\) act on \(\{1, \dots, n\}\). The orbit of \(x\) is \(\{x, \sigma(x), \sigma^2(x), \dots\}\). If it has \(d\) points, then \(x, \sigma(x), \dots, \sigma^{d-1}(x)\) are distinct and \(\sigma^d(x) = x\), so on this orbit \(\sigma\) is a \(d\)-cycle. Doing this on every orbit writes \(\sigma\) as a product of disjoint cycles. The orbits are determined by \(\sigma\), and so is the cyclic order inside each one: that is the uniqueness.</p>
<p>For \(\sigma = (1\,4\,2)(3\,6)\) in \(S_6\) the orbits are \(\{1, 2, 4\}\), \(\{3, 6\}\) and \(\{5\}\). Writing \((4\,2\,1)(6\,3)\) is the same permutation; \((1\,2\,4)(3\,6)\) is not, because it reverses the order inside the first orbit.</p>
</div>

<h2>See it</h2>
<p>Here \(D_8\) acts on the \(16\) ways to color the corners of a square black or white. Choose a coloring with one black corner: its orbit has \(4\) colorings and its stabilizer has \(2\) elements. Then choose the coloring with two opposite corners black: orbit \(2\), stabilizer \(4\). The product is \(8\) every time.</p>
<div class="demo" data-demo="orbits"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Can a faithful action have a point with a nontrivial stabilizer? Can a transitive action fail to be faithful?</summary><div class="sol">
<p>Yes to both. \(D_8\) on the four vertices of the square is faithful, and each vertex is fixed by a reflection. \(D_8\) on the two diagonals is transitive (\(r\) swaps them) but has a kernel of order \(4\). Faithful is about telling group elements apart; transitive is about reaching every point. Neither implies the other.</p>
</div></details>
<details class="ex"><summary>A group of order \(15\) acts on a set with \(7\) points. Why is some point fixed by the whole group?</summary><div class="sol">
<p>Each orbit size divides \(15\), so it is \(1\), \(3\), \(5\) or \(15\), and the sizes add up to \(7\). Since \(7\) is not a sum of \(3\)s and \(5\)s (try \(7 - 5 = 2\), \(7 - 3 = 4\), \(7 - 6 = 1\)), at least one orbit has size \(1\). A point alone in its orbit is fixed by every element.</p>
</div></details>
<details class="ex"><summary>If \(b = g \cdot a\), how are the stabilizers \(G_a\) and \(G_b\) related?</summary><div class="sol">
<p>\(G_b = gG_ag^{-1}\). Indeed \(h \cdot b = b\) means \(hg \cdot a = g \cdot a\), that is, \(g^{-1}hg \in G_a\). So the stabilizers of the points of one orbit are conjugate subgroups, and for a transitive action the kernel is \(\bigcap_{g \in G} gG_ag^{-1}\). This is the formula for the kernel in <a href="#s4-2/i-theorem-3">Theorem 3</a>, and it is used again in <a href="#s4-6">§4.6</a>.</p>
</div></details>
<details class="ex"><summary>Let \(\sigma = (1\,2)(3\,4\,5) \in S_6\). What are the orbits of \(\gen{\sigma}\), and what is the stabilizer of \(1\) in \(\gen{\sigma}\)?</summary><div class="sol">
<p>The orbits are \(\{1, 2\}\), \(\{3, 4, 5\}\) and \(\{6\}\). The group \(\gen{\sigma}\) has order \(6\) and the orbit of \(1\) has \(2\) points, so the stabilizer has order \(3\): it is \(\gen{\sigma^2} = \gen{(3\,5\,4)}\). The orbit sizes \(2, 3, 1\) all divide \(6\), as they must.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>For any action, name the set, then find the orbits, the stabilizer of a point and the kernel. The orbit of \(a\) has \(|G : G_a|\) points. An action is a homomorphism \(G \to S_A\) whose kernel is the intersection of the stabilizers, and a small set \(A\) is a cheap source of homomorphisms and normal subgroups.</p>
</div>`
  });

  DF.detail('s4-1', [
    { k: 'note', t: 'The permutation attached to a group element', h: String.raw`
<p>Let \(G\) be a group acting on a nonempty set \(A\). For each \(g \in G\) the map \(\sigma_g : A \to A\), \(\sigma_g(a) = g \cdot a\), is a permutation of \(A\). The map \(\varphi : G \to S_A\), \(\varphi(g) = \sigma_g\), is a homomorphism, called the <b>permutation representation</b> associated to the action (both facts are from §1.7).</p>
<p>Products of permutations are read right to left: \(\sigma_{gh} = \sigma_g\sigma_h\) applies \(h\) first.</p>` },
    { k: 'def', t: 'Kernel of an action; stabilizer; faithful action', h: String.raw`
<p>Let \(G\) act on the nonempty set \(A\).</p>
<p>(1) The <b>kernel</b> of the action is the set of elements of \(G\) that act trivially on every element of \(A\): \(\{g \in G : g \cdot a = a \text{ for all } a \in A\}\).</p>
<p>(2) For each \(a \in A\) the <b>stabilizer</b> of \(a\) in \(G\) is the set of elements of \(G\) that fix \(a\): \(G_a = \{g \in G : g \cdot a = a\}\).</p>
<p>(3) An action is <b>faithful</b> if its kernel is the identity.</p>` },
    { k: 'rem', t: 'The kernel is normal, and the quotient by it acts faithfully', h: String.raw`
<p>The kernel \(K\) of an action is the kernel of the associated permutation representation \(\varphi\), so \(K \nsub G\). It is the intersection of the stabilizers: \(K = \bigcap_{a \in A} G_a\). Each stabilizer \(G_a\) is a subgroup of \(G\) (not necessarily normal).</p>
<p>Two elements of \(G\) induce the same permutation of \(A\) if and only if they lie in the same coset of \(K\). Hence \((gK) \cdot a = g \cdot a\) is a well defined faithful action of \(G/K\) on \(A\). An action is faithful exactly when \(\varphi\) is injective.</p>`, pl: 'Proof', p: String.raw`
<p>\(g \in K\) means \(\sigma_g\) is the identity permutation, which is the statement \(g \in \ker\varphi\); kernels of homomorphisms are normal. The description as an intersection is the definition read point by point.</p>
<p>\(G_a\) is a subgroup: \(1 \in G_a\), and if \(g, h \in G_a\) then \(h^{-1} \cdot a = h^{-1} \cdot (h \cdot a) = a\), so \((gh^{-1}) \cdot a = g \cdot a = a\).</p>
<p>\(\sigma_g = \sigma_h\) if and only if \(\varphi(h^{-1}g) = 1\), that is, \(gK = hK\). So the rule \((gK) \cdot a = g \cdot a\) does not depend on the representative, it inherits the action axioms from \(G\), and a coset fixing every point is \(K\) itself.</p>` },
    { k: 'ex', t: 'Four first examples', h: String.raw`
<p>(1) Let \(n\) be a positive integer. \(S_n\) acts on \(A = \{1, 2, \dots, n\}\) by \(\sigma \cdot i = \sigma(i)\). The associated permutation representation is the identity map \(S_n \to S_n\). The action is faithful, and the stabilizer of each \(i\) is isomorphic to \(S_{n-1}\).</p>
<p>(2) \(D_8\) acts on the four vertices of a square, labeled \(1, 2, 3, 4\) clockwise. With \(r\) the clockwise rotation by \(\pi/2\) and \(s\) the reflection in the line through vertices \(1\) and \(3\), we get \(\sigma_r = (1\,2\,3\,4)\) and \(\sigma_s = (2\,4)\), hence \(\sigma_{sr} = \sigma_s\sigma_r = (1\,4)(2\,3)\). The action is faithful, and the stabilizer of a vertex \(a\) is the subgroup of order \(2\) generated by the reflection in the line through \(a\) and the center.</p>
<p>(3) \(D_8\) acts on \(A = \{\{1, 3\}, \{2, 4\}\}\), the unordered pairs of opposite vertices. Labeling these pairs \(1\) and \(2\), \(\sigma_r = (1\,2)\) and \(\sigma_s\) is the identity. The action is not faithful: its kernel is \(\gen{s, r^2}\), which is also the stabilizer of each of the two points.</p>
<p>(4) The symmetries of the square do not act on \(\{\{1, 2\}, \{3, 4\}\}\): \(r\) sends \(\{1, 2\}\) to \(\{2, 3\}\), which is not in the set.</p>` },
    { k: 'prop', n: 'Proposition 1', t: 'Actions correspond to homomorphisms into the symmetric group', h: String.raw`
<p>For any group \(G\) and any nonempty set \(A\) there is a bijection between the actions of \(G\) on \(A\) and the homomorphisms of \(G\) into \(S_A\).</p>`, pl: 'Proof', p: String.raw`
<p>An action gives the homomorphism \(\varphi(g) = \sigma_g\). Conversely, let \(\varphi : G \to S_A\) be any homomorphism and define \(g \cdot a = \varphi(g)(a)\). Then \(1 \cdot a = \varphi(1)(a) = a\) because \(\varphi(1)\) is the identity permutation, and</p>
\[ (g_1 g_2) \cdot a = \varphi(g_1 g_2)(a) = \varphi(g_1)\bigl(\varphi(g_2)(a)\bigr) = g_1 \cdot (g_2 \cdot a) , \]
<p>so this is an action. Its associated permutation representation sends \(g\) to \(a \mapsto \varphi(g)(a)\), which is \(\varphi(g)\). Starting from an action, forming \(\varphi\) and then the action \(\varphi(g)(a) = g \cdot a\) returns the original action. The two constructions are inverse to each other.</p>` },
    { k: 'def', t: 'Permutation representation', h: String.raw`
<p>If \(G\) is a group, a <b>permutation representation</b> of \(G\) is any homomorphism of \(G\) into the symmetric group \(S_A\) for some nonempty set \(A\). A given action of \(G\) on \(A\) is said to <b>afford</b> or <b>induce</b> the associated permutation representation of \(G\).</p>
<p>When \(|A| = n\), fixing a labeling of \(A\) by \(1, \dots, n\) identifies \(S_A\) with \(S_n\). A permutation representation need not be injective.</p>` },
    { k: 'prop', n: 'Proposition 2', t: 'Orbits partition the set; orbit size is the index of the stabilizer', h: String.raw`
<p>Let \(G\) be a group acting on the nonempty set \(A\). The relation on \(A\) defined by</p>
\[ a \sim b \quad \text{if and only if} \quad a = g \cdot b \text{ for some } g \in G \]
<p>is an equivalence relation. For each \(a \in A\), the number of elements in the equivalence class containing \(a\) is \(|G : G_a|\), the index of the stabilizer of \(a\).</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Equivalence relation.</span> \(a = 1 \cdot a\) gives reflexivity. If \(a = g \cdot b\) then \(g^{-1} \cdot a = b\), giving symmetry. If \(a = g \cdot b\) and \(b = h \cdot c\) then \(a = (gh) \cdot c\), giving transitivity.</p>
<p><span class="step">Counting a class.</span> Let \(\mathcal{C}_a = \{g \cdot a : g \in G\}\) be the class of \(a\). Send \(b = g \cdot a\) to the left coset \(gG_a\). Since</p>
\[ g \cdot a = h \cdot a \iff h^{-1}g \in G_a \iff gG_a = hG_a , \]
<p>this map is well defined (read left to right) and injective (read right to left). It is surjective because the coset \(gG_a\) is the image of \(g \cdot a\). So \(\mathcal{C}_a\) is in bijection with the set of left cosets of \(G_a\) in \(G\), and \(|\mathcal{C}_a| = |G : G_a|\).</p>` },
    { k: 'def', t: 'Orbit; transitive action', h: String.raw`
<p>Let \(G\) be a group acting on the nonempty set \(A\).</p>
<p>(1) The equivalence class \(\{g \cdot a : g \in G\}\) is called the <b>orbit</b> of \(G\) containing \(a\).</p>
<p>(2) The action of \(G\) on \(A\) is called <b>transitive</b> if there is only one orbit, i.e., given any two elements \(a, b \in A\) there is some \(g \in G\) such that \(a = g \cdot b\).</p>
<p>Proposition 2 is the <b>orbit–stabilizer</b> statement. For a finite group it reads \(|G| = |\{g \cdot a : g \in G\}| \cdot |G_a|\).</p>` },
    { k: 'ex', t: 'Orbits in five examples', h: String.raw`
<p>(1) If \(G\) acts trivially on \(A\) (\(g \cdot a = a\) always), then \(G_a = G\) for all \(a\) and the orbits are the one-element subsets of \(A\). The action is transitive if and only if \(|A| = 1\).</p>
<p>(2) \(S_n\) acts transitively on \(A = \{1, \dots, n\}\). The stabilizer of \(i\) has index \(n = |A|\), as Proposition 2 requires.</p>
<p>(3) When \(G\) acts on \(A\), so does every subgroup of \(G\), but a subgroup of a transitive group need not be transitive. \(\gen{(1\,2), (3\,4)} \le S_4\) has the orbits \(\{1, 2\}\) and \(\{3, 4\}\) on \(\{1, 2, 3, 4\}\); no element sends \(2\) to \(3\). For \(\gen{\sigma} \le S_n\) the orbits are the sets of integers in the cycles of \(\sigma\): \(\gen{(1\,2)(3\,4\,5)}\) has the orbits \(\{1, 2\}\) and \(\{3, 4, 5\}\).</p>
<p>(4) \(D_8\) acts transitively on the four vertices of the square. The stabilizer of a vertex has order \(2\) and index \(4\).</p>
<p>(5) \(D_8\) acts transitively on the two pairs of opposite vertices. The stabilizer of a point has order \(4\) and index \(2\).</p>` },
    { k: 'rem', t: 'Cycle decomposition: existence and uniqueness', h: String.raw`
<p>Every element \(\sigma\) of \(S_n\) can be written as a product of disjoint cycles. This cycle decomposition is unique up to a rearrangement of the cycles and a cyclic permutation of the integers within each cycle. (Stated without proof in §1.3; proved here as an application of Proposition 2.)</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: let \(\gen{\sigma}\) act.</span> Put \(G = \gen{\sigma}\) and \(A = \{1, \dots, n\}\). By Proposition 2 the set \(A\) is partitioned into orbits of \(G\). Fix an orbit \(\mathcal{O}\) and a point \(x \in \mathcal{O}\).</p>
<p><span class="step">Step 2: list the orbit.</span> The orbit is in bijection with the left cosets of \(G_x\) by \(\sigma^i(x) \mapsto \sigma^iG_x\). Since \(G\) is cyclic, \(G_x \nsub G\) and \(G/G_x\) is cyclic of order \(d\), where \(d\) is the smallest positive integer with \(\sigma^d \in G_x\); also \(d = |G : G_x| = |\mathcal{O}|\). The distinct cosets are \(G_x, \sigma G_x, \dots, \sigma^{d-1}G_x\), so the distinct points of \(\mathcal{O}\) are \(x, \sigma(x), \dots, \sigma^{d-1}(x)\).</p>
<p><span class="step">Step 3: existence.</span> On \(\mathcal{O}\), \(\sigma\) is the \(d\)-cycle \((x\ \sigma(x)\ \dots\ \sigma^{d-1}(x))\). The product of these cycles over all orbits agrees with \(\sigma\) at every point.</p>
<p><span class="step">Step 4: uniqueness.</span> The orbits of \(\gen{\sigma}\) are determined by \(\sigma\); only the order in which they are listed is free. Inside an orbit, starting from \(\sigma^i(x)\) instead of \(x\) produces the same list shifted cyclically.</p>` },
    { k: 'def', t: 'Permutation group; orbits of a permutation', h: String.raw`
<p>Subgroups of symmetric groups are called <b>permutation groups</b>. For any subgroup \(G\) of \(S_n\), the orbits of \(G\) refer to its orbits on \(\{1, 2, \dots, n\}\). The <b>orbits of an element</b> \(\sigma \in S_n\) mean the orbits of the group \(\gen{\sigma}\), namely the sets of integers making up the cycles in its cycle decomposition (fixed points give orbits of size \(1\)).</p>` }
  ]);
})();
