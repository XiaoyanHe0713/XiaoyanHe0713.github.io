/* §5.1 Direct Products */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c5', {
    id: 's5-1', num: '5.1', title: 'Direct Products', page: 152,
    blurb: 'Componentwise multiplication, the factors as commuting normal subgroups, projections, and the lcm rule for orders.',
    html: String.raw`
<p class="lede">The direct product is the simplest way to build a new group from old ones: take tuples and multiply in each coordinate separately. This section constructs it, locates the copies of the factors inside it, and shows how to compute the order of an element. The same list of properties, read backwards, becomes the recognition theorem of <a href="#s5-4">§5.4</a>.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: independent dials">
<p>Picture a machine with \(n\) dials. Dial \(i\) can be set to any element of the group \(G_i\). A state of the machine is the tuple of settings \((g_1, \dots, g_n)\), and combining two states means combining dial \(1\) with dial \(1\), dial \(2\) with dial \(2\), and so on. No dial ever feels another.</p>
<p>Everything in the section follows from that independence. Turning only dial \(i\) gives a copy of \(G_i\). Reading off dial \(i\) is a homomorphism. Moves on different dials commute. A state returns to the start exactly when every dial has returned, which is why orders of elements are least common multiples.</p>
</div>

<h2>The construction</h2>
<div class="def" data-label="Definition: direct product">
<p>Let \(G_1, G_2, \dots, G_n\) be groups with operations \(\star_1, \dots, \star_n\). Their <b>direct product</b> \(G_1 \times G_2 \times \cdots \times G_n\) is the set of \(n\)-tuples \((g_1, g_2, \dots, g_n)\) with \(g_i \in G_i\), with the operation defined componentwise:</p>
\[(g_1, g_2, \dots, g_n) \star (h_1, h_2, \dots, h_n) = (g_1 \star_1 h_1,\ g_2 \star_2 h_2,\ \dots,\ g_n \star_n h_n).\]
<p>The direct product \(G_1 \times G_2 \times \cdots\) of countably many groups is the set of sequences \((g_1, g_2, \dots)\) with \(g_i \in G_i\), again with the componentwise operation.</p>
</div>
<div class="eg" data-label="Examples">
<p>\(\R \times \R \times \cdots \times \R\) (\(n\) factors, each under addition) is \(\R^n\) with vector addition. The factors need not be alike: in \(\Z \times S_3 \times \GL_2(\R)\) the three coordinates use addition, composition and matrix multiplication, so \((n, \sigma, A)(m, \tau, B) = (n + m,\ \sigma\tau,\ AB)\).</p>
</div>
<div class="thm" data-label="Proposition 1">
<p>If \(G_1, \dots, G_n\) are groups, their direct product is a group of order \(|G_1|\,|G_2| \cdots |G_n|\). If any \(G_i\) is infinite, so is the direct product.</p>
</div>
<div class="idea" data-label="Why it is true">
<p>Each axiom is checked one coordinate at a time, where it holds because \(G_i\) is a group. The identity is \((1, 1, \dots, 1)\) and \((g_1, \dots, g_n)^{-1} = (g_1^{-1}, \dots, g_n^{-1})\). The order is a count of tuples: \(|G_1|\) choices for the first entry, times \(|G_2|\) for the second, and so on.</p>
</div>

<h2>The factors inside the product</h2>
<div class="thm" data-label="Proposition 2">
<p>Let \(G = G_1 \times \cdots \times G_n\).</p>
<ol>
<li>For each \(i\), the tuples with the identity in every position except possibly the \(i\)-th form a subgroup isomorphic to \(G_i\). Identifying \(G_i\) with this subgroup, \(G_i \nsub G\) and
\[G/G_i \cong G_1 \times \cdots \times G_{i-1} \times G_{i+1} \times \cdots \times G_n.\]</li>
<li>The projection \(\pi_i : G \to G_i\), \(\pi_i(g_1, \dots, g_n) = g_i\), is a surjective homomorphism. Its kernel, the set of tuples with \(1\) in position \(i\), is isomorphic to \(G_1 \times \cdots \times G_{i-1} \times G_{i+1} \times \cdots \times G_n\).</li>
<li>If \(x \in G_i\) and \(y \in G_j\) with \(i \ne j\), then \(xy = yx\).</li>
</ol>
</div>
<div class="idea" data-label="How to picture it: coordinate axes">
<p>In \(\R \times \R\) the two factors are the \(x\)-axis and the \(y\)-axis. The cosets of the \(x\)-axis are the horizontal lines, and a horizontal line is determined by its height, so the quotient by the \(x\)-axis is a copy of the \(y\)-axis. That is part (1). Part (2) is the same picture from the other side: projecting to the \(x\)-coordinate forgets the height, and what it kills is the \(y\)-axis.</p>
<p>Keep the two maps apart. The map that <em>deletes</em> coordinate \(i\) has kernel the \(i\)-th axis. The map that <em>keeps only</em> coordinate \(i\) has kernel the product of all the other axes. Each half of the proposition is the <a href="#s3-3/i-theorem-16">First Isomorphism Theorem</a> applied to one of them.</p>
</div>
<div class="idea" data-label="What part (3) is for">
<p>\((x, 1)(1, y) = (x, y) = (1, y)(x, 1)\): elements on different axes commute, even when the factors themselves are nonabelian. In \(S_3 \times S_3\) the element \(((1\,2), 1)\) commutes with \((1, \tau)\) for every \(\tau \in S_3\), although it does not commute with \(((1\,2\,3), 1)\). This is exactly the property a semidirect product gives up (<a href="#s5-5">§5.5</a>).</p>
<p>It also licenses a lighter notation. Writing \(x\) for \((x, 1)\) and \(y\) for \((1, y)\), the elements of \(Z_n \times Z_m = \gen{x} \times \gen{y}\) are the products \(x^a y^b\), and the two letters may be moved past each other freely.</p>
</div>
<div class="warn" data-label="Pitfall: the axes are not the only subgroups">
<p>A subgroup of \(A \times B\) need not have the form \(A_1 \times B_1\). In \(\R \times \R\) every line through the origin is a subgroup isomorphic to \(\R\), not just the two axes. In \(Z_2 \times Z_2\), with \(Z_2 = \{1, x\}\), the diagonal \(\{(1, 1), (x, x)\}\) is a third subgroup of order \(2\). Writing a group as a product singles out particular subgroups; the group may contain many other copies of the factors, and many other pairs of subgroups that would serve equally well as axes.</p>
</div>

<h2>Orders of elements</h2>
<div class="eg" data-label="The lcm rule">
<p>Since different coordinates do not interact, \((x_1, \dots, x_n)^k = (x_1^k, \dots, x_n^k)\). This is the identity exactly when every \(x_i^k = 1\), that is, when \(k\) is a common multiple of the orders \(|x_i|\). Hence</p>
\[|(x_1, x_2, \dots, x_n)| = \lcm(|x_1|, |x_2|, \dots, |x_n|),\]
<p>and the order is infinite exactly when some \(x_i\) has infinite order.</p>
<p>In \(\Z/4\Z \times \Z/6\Z\) the element \((\bar 1, \bar 1)\) has order \(\lcm(4, 6) = 12\), and \((\bar 2, \bar 3)\) has order \(\lcm(2, 2) = 2\). Every element has order dividing \(12\), but the group has \(24\) elements, so it is not cyclic.</p>
</div>
<div class="idea" data-label="Order of the group versus order of an element">
<p>The two numbers combine differently: \(|G_1 \times G_2|\) is a <em>product</em>, the order of an element is an <em>lcm</em>. For the element (generator, generator) of \(Z_m \times Z_n\) they agree only when \(\lcm(m, n) = mn\), that is, when \(\gcd(m, n) = 1\). That single comparison decides when a product of two cyclic groups is cyclic (<a href="#s5-2/i-proposition-6">Proposition 6</a>), and the figure below shows it.</p>
</div>
<div class="def" data-label="Definition: elementary abelian group">
<p>For a prime \(p\) and \(n \in \Z^+\), the group \(E_{p^n} = Z_p \times Z_p \times \cdots \times Z_p\) (\(n\) factors) is the <b>elementary abelian group</b> of order \(p^n\). It is abelian and \(x^p = 1\) for every \(x \in E_{p^n}\).</p>
</div>
<div class="eg" data-label="Example: counting the subgroups of prime order">
<p>How many subgroups of order \(p\) does \(E = E_{p^2}\) have? Every nonidentity element of \(E\) has order \(p\), so it generates a subgroup of order \(p\). Two different subgroups of order \(p\) meet only in the identity, because their intersection is a proper subgroup of a group of prime order. So the \(p^2 - 1\) nonidentity elements fall into blocks of \(p - 1\), one block for each subgroup, and the number of subgroups of order \(p\) is \((p^2 - 1)/(p - 1) = p + 1\).</p>
<p>For \(p = 2\) these are the three subgroups of order \(2\) in the Klein 4-group. In additive notation \(E\) is the plane \(\F_p^2\) and the subgroups are its \(p + 1\) lines through the origin. Only two of them are the coordinate axes.</p>
</div>

<h2>See it</h2>
<p>The walk \(k \mapsto (k \bmod m,\ k \bmod n)\) in the figure is the cyclic subgroup generated by \((\bar 1, \bar 1)\) in \(\Z/m\Z \times \Z/n\Z\). With \(m = 4\) and \(n = 6\) it closes up after \(\lcm(4, 6) = 12\) steps and misses half of the \(24\) cells. Change the sizes to \(3\) and \(4\) and it visits every cell.</p>
<div class="demo" data-demo="crt" data-m="4" data-n="6"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>In \(Z_9 \times Z_{12} = \gen{x} \times \gen{y}\), what is the order of \(x^3y^2\)?</summary><div class="sol">
<p>\(|x^3| = 9/\gcd(9, 3) = 3\) and \(|y^2| = 12/\gcd(12, 2) = 6\), so \(|x^3y^2| = \lcm(3, 6) = 6\).</p>
</div></details>
<details class="ex"><summary>Is \(Z_2 \times Z_4\) isomorphic to \(Z_8\)?</summary><div class="sol">
<p>No. Every element of \(Z_2 \times Z_4\) has order dividing \(\lcm(2, 4) = 4\), so there is no element of order \(8\). You can also count elements of order \(2\): \(Z_2 \times Z_4\) has three of them, \(Z_8\) has one.</p>
</div></details>
<details class="ex"><summary>\(S_3\) has no element of order \(6\). Does \(S_3 \times Z_2\)?</summary><div class="sol">
<p>Yes. If \(Z_2 = \gen{x}\), the element \(((1\,2\,3), x)\) has order \(\lcm(3, 2) = 6\). A product can contain element orders that neither factor has. This is what makes \(D_{12} \cong S_3 \times Z_2\) possible (§5.4): the rotation of a hexagon through \(60^\circ\) has order \(6\).</p>
</div></details>
<details class="ex"><summary>In \(G = A \times B \times C\), write down a homomorphism with kernel \(\{1\} \times B \times \{1\}\). What does it say about the quotient of \(G\) by \(B\)?</summary><div class="sol">
<p>Delete the middle coordinate: \((a, b, c) \mapsto (a, c)\). It is a surjective homomorphism onto \(A \times C\) and \((a, b, c)\) maps to the identity exactly when \(a = 1\) and \(c = 1\). By the First Isomorphism Theorem \(G/B \cong A \times C\).</p>
</div></details>
<details class="ex"><summary>List the subgroups of order \(3\) in \(\Z/3\Z \times \Z/3\Z\).</summary><div class="sol">
<p>There are \(3 + 1 = 4\), generated by \((1, 0)\), \((0, 1)\), \((1, 1)\) and \((1, 2)\). Each contains its generator and the negative of its generator, which accounts for all \(8\) nonzero elements.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>A direct product is tuples with componentwise multiplication. Inside it each factor is a normal subgroup, different factors commute with one another and meet only in the identity, and each projection is a surjective homomorphism. Orders of groups multiply; orders of elements take least common multiples.</p>
</div>`
  });

  DF.detail('s5-1', [
    { k: 'def', t: 'Direct product of finitely or countably many groups', h: String.raw`
<p>(1) The <b>direct product</b> \(G_1 \times G_2 \times \cdots \times G_n\) of the groups \(G_1, G_2, \dots, G_n\) with operations \(\star_1, \star_2, \dots, \star_n\), respectively, is the set of \(n\)-tuples \((g_1, g_2, \dots, g_n)\) where \(g_i \in G_i\), with the operation defined componentwise:</p>
\[(g_1, g_2, \dots, g_n) \star (h_1, h_2, \dots, h_n) = (g_1 \star_1 h_1,\ g_2 \star_2 h_2,\ \dots,\ g_n \star_n h_n).\]
<p>(2) Similarly, the direct product \(G_1 \times G_2 \times \cdots\) of the groups \(G_1, G_2, \dots\) with operations \(\star_1, \star_2, \dots\) is the set of sequences \((g_1, g_2, \dots)\) where \(g_i \in G_i\), with the operation defined componentwise.</p>
<p>The operations in the different factors may be completely different. In practice the stars are dropped and the product is written \((g_1h_1, g_2h_2, \dots, g_nh_n)\).</p>` },
    { k: 'ex', t: String.raw`Euclidean space; a product of unlike groups`, h: String.raw`
<p>(1) If \(G_i = \R\) under addition for \(i = 1, \dots, n\), then \(\R \times \R \times \cdots \times \R\) (\(n\) factors) is Euclidean \(n\)-space \(\R^n\) with vector addition: \((a_1, \dots, a_n) + (b_1, \dots, b_n) = (a_1 + b_1, \dots, a_n + b_n)\).</p>
<p>(2) Let \(G_1 = \Z\), \(G_2 = S_3\), \(G_3 = \GL_2(\R)\), with operations addition, composition and matrix multiplication. In \(G_1 \times G_2 \times G_3\),</p>
\[\left(n,\ \sigma,\ \begin{pmatrix} a & b \\ c & d \end{pmatrix}\right)\left(m,\ \tau,\ \begin{pmatrix} p & q \\ r & s \end{pmatrix}\right) = \left(n + m,\ \sigma \circ \tau,\ \begin{pmatrix} ap + br & aq + bs \\ cp + dr & cq + ds \end{pmatrix}\right).\]` },
    { k: 'prop', n: 'Proposition 1', t: 'A direct product is a group; its order', h: String.raw`
<p>If \(G_1, \dots, G_n\) are groups, their direct product is a group of order \(|G_1|\,|G_2| \cdots |G_n|\) (if any \(G_i\) is infinite, so is the direct product).</p>`, pl: 'Proof', p: String.raw`
<p>Let \(G = G_1 \times \cdots \times G_n\). Each group axiom holds in \(G\) because it holds in every factor and the operation is componentwise. For associativity,</p>
\[\begin{aligned}
(a_1, \dots, a_n)\big[(b_1, \dots, b_n)(c_1, \dots, c_n)\big] & = (a_1(b_1c_1), \dots, a_n(b_nc_n)) \\
& = ((a_1b_1)c_1, \dots, (a_nb_n)c_n) \\
& = \big[(a_1, \dots, a_n)(b_1, \dots, b_n)\big](c_1, \dots, c_n),
\end{aligned}\]
<p>where the middle step is the associative law in each \(G_i\). The identity of \(G\) is \((1_1, 1_2, \dots, 1_n)\), where \(1_i\) is the identity of \(G_i\), and the inverse of \((g_1, \dots, g_n)\) is \((g_1^{-1}, \dots, g_n^{-1})\). The order of \(G\) is the number of \(n\)-tuples, which is the product of the numbers of choices for each entry.</p>` },
    { k: 'rem', t: 'Rearranging factors; the coordinate axes are not the only copies of the factors', h: String.raw`
<p>If the factors of a direct product are rearranged, the resulting direct product is isomorphic to the original one (an exercise in the book: permuting the coordinates is an isomorphism).</p>
<p>A direct product contains an isomorphic copy of each \(G_i\), described in Proposition 2. These copies are the "coordinate axes" of the product: in \(\R \times \R\) they are the \(x\)- and \(y\)-axes. They are not the only copies of the factors. In \(\R \times \R\) every line through the origin is a subgroup isomorphic to \(\R\), and any rotation of a coordinate system gives another pair of lines that serve as coordinate axes.</p>` },
    { k: 'prop', n: 'Proposition 2', t: 'The factors as normal subgroups; projections; commuting factors', h: String.raw`
<p>Let \(G_1, G_2, \dots, G_n\) be groups and let \(G = G_1 \times \cdots \times G_n\) be their direct product.</p>
<ol>
<li>For each fixed \(i\) the set of elements of \(G\) which have the identity of \(G_j\) in the \(j\)-th position for all \(j \ne i\) and arbitrary elements of \(G_i\) in position \(i\) is a subgroup of \(G\) isomorphic to \(G_i\):
\[G_i \cong \{(1, 1, \dots, 1, g_i, 1, \dots, 1) \mid g_i \in G_i\}\]
(here \(g_i\) appears in the \(i\)-th position). If we identify \(G_i\) with this subgroup, then \(G_i \nsub G\) and
\[G/G_i \cong G_1 \times \cdots \times G_{i-1} \times G_{i+1} \times \cdots \times G_n.\]</li>
<li>For each fixed \(i\) define \(\pi_i : G \to G_i\) by \(\pi_i((g_1, g_2, \dots, g_n)) = g_i\). Then \(\pi_i\) is a surjective homomorphism with
\[\ker \pi_i = \{(g_1, \dots, g_{i-1}, 1, g_{i+1}, \dots, g_n) \mid g_j \in G_j \text{ for all } j \ne i\} \cong G_1 \times \cdots \times G_{i-1} \times G_{i+1} \times \cdots \times G_n\]
(here the \(1\) appears in position \(i\)).</li>
<li>Under the identifications in part (1), if \(x \in G_i\) and \(y \in G_j\) for some \(i \ne j\), then \(xy = yx\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p><span class="step">(1)</span> Because the operation is componentwise, the map \(g_i \mapsto (1, \dots, 1, g_i, 1, \dots, 1)\) is an injective homomorphism \(G_i \to G\), so its image is a subgroup isomorphic to \(G_i\). Now let \(\varphi : G \to G_1 \times \cdots \times G_{i-1} \times G_{i+1} \times \cdots \times G_n\) erase the \(i\)-th entry. Erasing the \(i\)-th entry before or after multiplying componentwise gives the same tuple, so \(\varphi\) is a homomorphism. It is surjective because the remaining entries are arbitrary, and
\[\ker \varphi = \{(g_1, \dots, g_n) \mid g_j = 1 \text{ for all } j \ne i\} = G_i.\]
So \(G_i\) is a normal subgroup, and the First Isomorphism Theorem gives the isomorphism for \(G/G_i\).</p>
<p><span class="step">(2)</span> The \(i\)-th entry of a product is the product of the \(i\)-th entries, so \(\pi_i\) is a homomorphism. It is surjective because \(\pi_i(1, \dots, g_i, \dots, 1) = g_i\). A tuple lies in the kernel exactly when its \(i\)-th entry is \(1\), and erasing that entry identifies the kernel with the product of the other factors.</p>
<p><span class="step">(3)</span> If \(x = (1, \dots, 1, g_i, 1, \dots, 1)\) and \(y = (1, \dots, 1, g_j, 1, \dots, 1)\) with \(i \ne j\), then \(xy\) and \(yx\) are both the tuple with \(g_i\) in position \(i\), \(g_j\) in position \(j\) and \(1\) elsewhere.</p>` },
    { k: 'note', t: String.raw`Components (factors) and the notation \(x^a y^b\)`, h: String.raw`
<p>The coordinate-axis subgroups of Proposition 2(1) are identified with the groups \(G_i\) themselves. The \(i\)-th such subgroup is called the \(i\)-th <b>component</b> or \(i\)-th <b>factor</b> of \(G\).</p>
<p>For instance, to calculate in \(Z_n \times Z_m\), let \(x\) be a generator of the first factor and \(y\) a generator of the second, and write the elements in the form \(x^a y^b\). Here \(x\) and \(y\) stand for the ordered pairs \((x, 1)\) and \((1, y)\), so \(x^a y^b\) stands for \((x^a, y^b)\), and \(xy = yx\) by Proposition 2(3).</p>` },
    { k: 'ex', t: 'Order of an element of a direct product: the lcm rule', h: String.raw`
<p>With the notation of Proposition 2, part (3) implies that if \(x_i \in G_i\) for \(1 \le i \le n\), then for all \(k \in \Z\)</p>
\[(x_1 x_2 \cdots x_n)^k = x_1^k x_2^k \cdots x_n^k.\]
<p>The order of \(x_1 x_2 \cdots x_n\) is the smallest positive integer \(k\) with \(x_i^k = 1\) for all \(i\), so</p>
\[|x_1 x_2 \cdots x_n| = \lcm(|x_1|, |x_2|, \dots, |x_n|),\]
<p>where this order is infinite if and only if one of the \(x_i\) has infinite order.</p>` },
    { k: 'ex', t: String.raw`The elementary abelian group \(E_{p^n}\)`, h: String.raw`
<p>Let \(p\) be a prime and \(n \in \Z^+\). The group</p>
\[E_{p^n} = Z_p \times Z_p \times \cdots \times Z_p \qquad (n \text{ factors})\]
<p>is an abelian group of order \(p^n\) with the property that \(x^p = 1\) for all \(x \in E_{p^n}\). It is the <b>elementary abelian group</b> of order \(p^n\) of <a href="#s4-4">§4.4</a>. In additive notation it is an \(n\)-dimensional vector space over \(\F_p\).</p>` },
    { k: 'ex', t: String.raw`\(E_{p^2}\) has exactly \(p + 1\) subgroups of order \(p\)`, h: String.raw`
<p>For a prime \(p\), the elementary abelian group of order \(p^2\) has exactly \(p + 1\) subgroups of order \(p\); in particular there are more than the two obvious ones.</p>
<p>Let \(E = E_{p^2}\). Each nonidentity element has order \(p\) and generates a cyclic subgroup of order \(p\). By Lagrange's Theorem distinct subgroups of order \(p\) intersect trivially. So the \(p^2 - 1\) nonidentity elements of \(E\) are partitioned into subsets of size \(p - 1\), each consisting of the nonidentity elements of one subgroup of order \(p\). Hence there are</p>
\[\frac{p^2 - 1}{p - 1} = p + 1\]
<p>subgroups of order \(p\). When \(p = 2\), \(E\) is the Klein 4-group, which has \(3\) subgroups of order \(2\).</p>` }
  ]);
})();
