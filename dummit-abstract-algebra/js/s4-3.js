/* §4.3 Groups Acting on Themselves by Conjugation—The Class Equation */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c4', {
    id: 's4-3', num: '4.3', title: 'Groups Acting on Themselves by Conjugation—The Class Equation', page: 122,
    blurb: 'Conjugacy classes as orbits, centralizers as stabilizers, the class equation, centers of p-groups, cycle types, and why A5 is simple.',
    html: String.raw`
<p class="lede">Let \(G\) act on itself by conjugation, \(g \cdot a = gag^{-1}\). The orbits are the conjugacy classes, the stabilizers are the centralizers, and the fixed points are the center. Adding up the orbit sizes gives the class equation. It forces every group of prime power order to have a center, and together with the description of conjugacy in \(S_n\) by cycle type it proves that \(A_5\) is simple.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: conjugation is a change of viewpoint">
<p>Read \(gag^{-1}\) from right to left: undo \(g\), do \(a\), redo \(g\). It is the move \(a\) carried out after everything has been relabeled by \(g\). So conjugate elements are the same kind of element in different positions: they have the same order, the same cycle type in \(S_n\), and for matrices they are the same linear map in two bases.</p>
<p>In \(D_8\) the two reflections in the diagonals of the square, \(s\) and \(sr^2\), are conjugate, because a quarter turn carries one diagonal to the other: \(rsr^{-1} = sr^2\). No symmetry carries a diagonal to a line through midpoints of opposite sides, so \(s\) and \(sr\) are not conjugate. The conjugacy classes \(\{1\}, \{r^2\}, \{r, r^3\}, \{s, sr^2\}, \{sr, sr^3\}\) are the five kinds of symmetry of a square.</p>
<p>An element is alone in its class exactly when it looks the same from every viewpoint, that is, when it commutes with everything. The size of a class measures how far its elements are from being central.</p>
</div>

<h2>Classes, centralizers and the class equation</h2>
<div class="def" data-label="Definition: conjugate, conjugacy class">
<p>Two elements \(a, b \in G\) are <b>conjugate in \(G\)</b> if \(b = gag^{-1}\) for some \(g \in G\). The orbits of \(G\) acting on itself by conjugation are the <b>conjugacy classes</b> of \(G\). More generally, two subsets \(S, T\) of \(G\) are conjugate if \(T = gSg^{-1}\) for some \(g\).</p>
</div>
<div class="thm" data-label="Proposition 6">
<p>The number of conjugates of a subset \(S\) in a group \(G\) is the index of the normalizer of \(S\), \(|G : N_G(S)|\). In particular, the number of conjugates of an element \(s\) of \(G\) is the index of the centralizer of \(s\), \(|G : C_G(s)|\).</p>
</div>
<div class="idea" data-label="Why it is true">
<p>This is <a href="#s4-1/i-proposition-2">orbit size = index of the stabilizer</a> for the conjugation action. The stabilizer of a subset \(S\) is \(\{g : gSg^{-1} = S\}\), which is the definition of \(N_G(S)\) from <a href="#s2-2">§2.2</a>. For a single element, \(gsg^{-1} = s\) says \(gs = sg\), so the stabilizer is \(C_G(s)\). The more elements commute with \(s\), the fewer conjugates it has.</p>
</div>
<div class="thm" data-label="Theorem 7 (The Class Equation)">
<p>Let \(G\) be a finite group and let \(g_1, g_2, \dots, g_r\) be representatives of the distinct conjugacy classes of \(G\) not contained in the center \(Z(G)\). Then</p>
\[ |G| = |Z(G)| + \sum_{i=1}^{r} |G : C_G(g_i)| . \]
</div>
<div class="idea" data-label="How to read it">
<p>The conjugacy classes partition \(G\). The classes with one element are exactly the elements of the center, and together they contribute \(|Z(G)|\). Every other class contributes its size \(|G : C_G(g_i)|\), a divisor of \(|G|\) that is greater than \(1\). The power of the equation is arithmetic: every term on the right divides \(|G|\).</p>
<p>For \(S_3\) it reads \(6 = 1 + 3 + 2\) (identity, transpositions, 3-cycles). For \(D_8\) it reads \(8 = 2 + 2 + 2 + 2\), and for \(Q_8\) also \(8 = 2 + 2 + 2 + 2\): the class equation does not determine the group.</p>
</div>
<div class="warn" data-label="Pitfall: one term per class, not per element">
<p>The sum runs over one representative of each noncentral <em>class</em>. Summing \(|G : C_G(g)|\) over all noncentral elements counts each class as many times as it has elements.</p>
</div>

<h2>Groups of prime power order</h2>
<div class="thm" data-label="Theorem 8 and Corollary 9">
<p>If \(p\) is a prime and \(P\) is a group of order \(p^\alpha\) for some \(\alpha \ge 1\), then \(P\) has a nontrivial center: \(Z(P) \ne 1\).</p>
<p>If \(|P| = p^2\), then \(P\) is abelian; more precisely \(P \cong Z_{p^2}\) or \(P \cong Z_p \times Z_p\).</p>
</div>
<div class="idea" data-label="Why it is true: count modulo p">
<p>In a group of order \(p^\alpha\) every noncentral class has size \(p^k\) with \(k \ge 1\). So in the class equation \(p\) divides the left side and every term of the sum, hence \(p\) divides \(|Z(P)|\). Since \(1 \in Z(P)\), the center has at least \(p\) elements. This is the fixed point congruence of <a href="#s4-1">§4.1</a>: for a \(p\)-group acting on a finite set, the number of fixed points is congruent to the size of the set modulo \(p\).</p>
<p>For order \(p^2\): the center has order \(p\) or \(p^2\), so \(P/Z(P)\) has order \(p\) or \(1\) and is cyclic. A group whose quotient by its center is cyclic is abelian (if \(P/Z(P) = \gen{xZ(P)}\), every element is \(x^az\) with \(z\) central, and two such elements commute). The result stops at \(p^2\): \(D_8\) and \(Q_8\) have order \(2^3\), center of order \(2\), and are not abelian.</p>
</div>

<h2>Conjugacy in the symmetric group</h2>
<div class="thm" data-label="Propositions 10 and 11">
<p>Let \(\sigma, \tau \in S_n\) and suppose \(\sigma\) has cycle decomposition \((a_1\,a_2 \dots a_{k_1})(b_1\,b_2 \dots b_{k_2}) \cdots\). Then</p>
\[ \tau\sigma\tau^{-1} = (\tau(a_1)\,\tau(a_2) \dots \tau(a_{k_1}))\,(\tau(b_1)\,\tau(b_2) \dots \tau(b_{k_2})) \cdots . \]
<p>Two elements of \(S_n\) are conjugate in \(S_n\) if and only if they have the same cycle type. The number of conjugacy classes of \(S_n\) equals the number of partitions of \(n\).</p>
</div>
<div class="idea" data-label="Why it is true: relabel the points">
<p>If \(\sigma\) sends \(i\) to \(j\), then \(\tau\sigma\tau^{-1}\) sends \(\tau(i)\) to \(\tau(j)\): first \(\tau^{-1}\) takes \(\tau(i)\) back to \(i\), then \(\sigma\) moves it to \(j\), then \(\tau\) renames \(j\). So you conjugate by \(\tau\) by replacing every entry \(i\) in the cycles of \(\sigma\) with \(\tau(i)\); no multiplication is needed. The shape of the cycles cannot change, and any two permutations of the same shape are matched by the relabeling that lays one decomposition on top of the other.</p>
</div>
<div class="eg" data-label="Example">
<p>Let \(\sigma = (1\,2)(3\,4\,5)(6\,7\,8\,9)\) and \(\tau = (1\,3\,5\,7)(2\,4\,6\,8)\). Replacing each entry by its image under \(\tau\) gives \(\tau\sigma\tau^{-1} = (3\,4)(5\,6\,7)(8\,1\,2\,9)\).</p>
<p>Counting: an \(m\)-cycle in \(S_n\) can be written starting from any of its \(m\) entries, so there are \(\dfrac{n(n-1)\cdots(n-m+1)}{m}\) of them, and by Proposition 6 the centralizer of an \(m\)-cycle has order \(m \cdot (n-m)!\). It consists of the powers of the cycle times the permutations of the \(n - m\) points the cycle does not move. In \(S_5\) the seven classes (identity, transpositions, 3-cycles, 4-cycles, 5-cycles, types \(2{+}2\) and \(2{+}3\)) have sizes \(1, 10, 20, 30, 24, 15, 20\), adding to \(120\).</p>
</div>

<h2>Normal subgroups are unions of classes</h2>
<p>If \(H \nsub G\) and \(H\) contains \(x\), it contains every \(gxg^{-1}\). So a normal subgroup is a union of whole conjugacy classes, one of which is \(\{1\}\), and its order is a sum of class sizes that divides \(|G|\). When the class sizes are known, this leaves very few candidates.</p>
<div class="thm" data-label="Theorem 12">
<p>\(A_5\) is a simple group.</p>
</div>
<div class="idea" data-label="Why it is true">
<p>The conjugacy classes of \(A_5\) have sizes \(1, 15, 20, 12, 12\): the identity, the \(15\) products of two disjoint transpositions, the \(20\) 3-cycles, and the \(24\) 5-cycles in two classes of \(12\). A normal subgroup has order \(1 +\) (some of \(15, 20, 12, 12\)), and that order must divide \(60\). The possible sums are \(1, 13, 16, 21, 25, 28, 33, 36, 40, 45, 48, 60\). Only \(1\) and \(60\) divide \(60\).</p>
</div>
<div class="warn" data-label="Pitfall: conjugate in which group?">
<p>Cycle type decides conjugacy in \(S_n\). In a subgroup there are fewer elements to conjugate by, so a class may break up. The \(24\) 5-cycles are one class in \(S_5\), but the centralizer of \(c = (1\,2\,3\,4\,5)\) in \(S_5\) is \(\gen{c}\), which lies in \(A_5\); so \(c\) has \(60/5 = 12\) conjugates in \(A_5\), not \(24\). In general a class of \(S_n\) inside \(A_n\) stays whole if some odd permutation commutes with its elements, and otherwise splits into two halves.</p>
</div>

<h2>See it</h2>
<p>In the first figure, click an element of \(D_8\) to see its class and its centralizer, then switch classes on and off: a union of classes containing \(1\) is a normal subgroup only if it is closed under multiplication, and its size must divide \(8\). In the second, set \(n = 5\) and read off the class sizes \(1, 10, 20, 30, 24, 15, 20\) of \(S_5\), which classes lie in \(A_5\), and that the 5-cycles split there.</p>
<div class="demo" data-demo="classes" data-group="D8"></div>
<div class="demo" data-demo="cycletype" data-n="5"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Write the class equation of \(S_4\) and use it to list the possible orders of normal subgroups.</summary><div class="sol">
<p>The cycle types give classes of sizes \(1\) (identity), \(6\) (transpositions), \(3\) (type \(2{+}2\)), \(8\) (3-cycles), \(6\) (4-cycles), and the center is trivial: \(24 = 1 + 6 + 3 + 8 + 6\). A normal subgroup has order \(1 +\) (some of \(6, 3, 8, 6\)) dividing \(24\). The only such sums are \(1\), \(4 = 1 + 3\), \(12 = 1 + 3 + 8\) and \(24\). These are \(1\), \(V_4\), \(A_4\) and \(S_4\), and all four are in fact normal subgroups.</p>
</div></details>
<details class="ex"><summary>Let \(G\) be a nonabelian group of order \(p^3\). What is \(|Z(G)|\)?</summary><div class="sol">
<p>It is \(p\). The center is nontrivial by Theorem 8 and is not all of \(G\). If it had order \(p^2\), then \(G/Z(G)\) would have order \(p\), hence be cyclic, and \(G\) would be abelian. Check: \(Z(D_8) = \{1, r^2\}\) and \(Z(Q_8) = \{1, -1\}\).</p>
</div></details>
<details class="ex"><summary>Compute \(\tau\sigma\tau^{-1}\) for \(\sigma = (1\,2\,3)(4\,5)\) and \(\tau = (1\,4)(2\,5\,3)\) without multiplying.</summary><div class="sol">
<p>\(\tau\) sends \(1 \mapsto 4\), \(2 \mapsto 5\), \(3 \mapsto 2\), \(4 \mapsto 1\), \(5 \mapsto 3\). Relabel the entries of \(\sigma\): \(\tau\sigma\tau^{-1} = (4\,5\,2)(1\,3)\). The cycle type \(2{+}3\) is unchanged.</p>
</div></details>
<details class="ex"><summary>How many elements of \(S_4\) commute with \((1\,2)(3\,4)\)?</summary><div class="sol">
<p>Eight. The conjugates of \((1\,2)(3\,4)\) are the three permutations of type \(2{+}2\), so its centralizer has index \(3\) and order \(24/3 = 8\). (It is a copy of \(D_8\), a Sylow 2-subgroup of \(S_4\).) You get the size of a centralizer by counting a class, not by testing elements one at a time.</p>
</div></details>
<details class="ex"><summary>Why do the twenty 3-cycles form a single class in \(A_5\) although the 5-cycles do not?</summary><div class="sol">
<p>The centralizer of \((1\,2\,3)\) in \(S_5\) is \(\{(1\,2\,3)^i\tau : \tau \in \{1, (4\,5)\}\}\), of order \(6\), and half of it is odd. So \(C_{A_5}((1\,2\,3))\) has order \(3\), and the class in \(A_5\) has \(60/3 = 20\) elements: all the 3-cycles. For a 5-cycle the centralizer in \(S_5\) has order \(5\) and is already inside \(A_5\), so the class in \(A_5\) has only \(60/5 = 12\) elements.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>Class size \(= |G : C_G(x)|\), and \(|G| = |Z(G)| +\) the sizes of the noncentral classes, each a divisor of \(|G|\) larger than \(1\). In a \(p\)-group this forces \(Z \ne 1\). In \(S_n\), conjugating by \(\tau\) relabels the cycles by \(\tau\), so classes are cycle types. A normal subgroup is a union of classes whose total size divides \(|G|\).</p>
</div>`
  });

  DF.detail('s4-3', [
    { k: 'def', t: 'Conjugation action; conjugate elements; conjugacy classes', h: String.raw`
<p>Let \(G\) be a group. \(G\) acts on the set \(A = G\) by <b>conjugation</b>:</p>
\[ g \cdot a = gag^{-1} \qquad \text{for all } g \in G,\ a \in G . \]
<p>This is a left action: \(g_1 \cdot (g_2 \cdot a) = g_1(g_2ag_2^{-1})g_1^{-1} = (g_1g_2)a(g_1g_2)^{-1}\) and \(1 \cdot a = a\).</p>
<p>Two elements \(a\) and \(b\) of \(G\) are <b>conjugate in \(G\)</b> if there is some \(g \in G\) such that \(b = gag^{-1}\), i.e., if they are in the same orbit of \(G\) acting on itself by conjugation. The orbits of \(G\) acting on itself by conjugation are called the <b>conjugacy classes</b> of \(G\).</p>` },
    { k: 'ex', t: 'First examples of conjugacy classes', h: String.raw`
<p>(1) If \(G\) is abelian, the conjugation action is trivial: \(gag^{-1} = a\) for all \(g, a\). Each conjugacy class has one element.</p>
<p>(2) If \(|G| \gt 1\), conjugation is not transitive, because \(\{1\}\) is always a conjugacy class. More generally \(\{a\}\) is a conjugacy class if and only if \(gag^{-1} = a\) for all \(g \in G\), if and only if \(a \in Z(G)\).</p>
<p>(3) The conjugacy classes of \(S_3\) are \(\{1\}\), \(\{(1\,2), (1\,3), (2\,3)\}\) and \(\{(1\,2\,3), (1\,3\,2)\}\).</p>` },
    { k: 'def', t: 'Conjugate subsets', h: String.raw`
<p>For a subset \(S\) of \(G\) and \(g \in G\) put \(gSg^{-1} = \{gsg^{-1} : s \in S\}\). The rule \(g \cdot S = gSg^{-1}\) is an action of \(G\) on the set \(\mathcal{P}(G)\) of all subsets of \(G\). Two subsets \(S\) and \(T\) of \(G\) are <b>conjugate in \(G\)</b> if there is some \(g \in G\) such that \(T = gSg^{-1}\), i.e., if they are in the same orbit of \(G\) acting on its subsets by conjugation.</p>` },
    { k: 'prop', n: 'Proposition 6', t: 'The number of conjugates is the index of the normalizer (centralizer)', h: String.raw`
<p>The number of conjugates of a subset \(S\) in a group \(G\) is the index of the normalizer of \(S\), \(|G : N_G(S)|\). In particular, the number of conjugates of an element \(s\) of \(G\) is the index of the centralizer of \(s\), \(|G : C_G(s)|\).</p>`, pl: 'Proof', p: String.raw`
<p>Under the conjugation action on subsets, the orbit of \(S\) is the set of its conjugates and the stabilizer of \(S\) is \(G_S = \{g \in G : gSg^{-1} = S\} = N_G(S)\). By <a href="#s4-1/i-proposition-2">Proposition 2</a> the orbit has \(|G : G_S| = |G : N_G(S)|\) elements. For a one-element set, \(N_G(\{s\}) = \{g : gsg^{-1} = s\} = C_G(s)\), which gives the second statement.</p>` },
    { k: 'thm', n: 'Theorem 7', t: 'The Class Equation', h: String.raw`
<p>Let \(G\) be a finite group and let \(g_1, g_2, \dots, g_r\) be representatives of the distinct conjugacy classes of \(G\) not contained in the center \(Z(G)\) of \(G\). Then</p>
\[ |G| = |Z(G)| + \sum_{i=1}^{r} |G : C_G(g_i)| . \]`, pl: 'Proof', p: String.raw`
<p>An element \(x\) forms a conjugacy class of size \(1\) if and only if \(x \in Z(G)\). Let \(Z(G) = \{1, z_2, \dots, z_m\}\), let \(\mathcal{K}_1, \dots, \mathcal{K}_r\) be the conjugacy classes not contained in the center, and let \(g_i \in \mathcal{K}_i\). The full list of conjugacy classes is</p>
\[ \{1\}, \{z_2\}, \dots, \{z_m\}, \mathcal{K}_1, \dots, \mathcal{K}_r . \]
<p>These partition \(G\), so \(|G| = m + \sum_i |\mathcal{K}_i|\). Now \(m = |Z(G)|\) and \(|\mathcal{K}_i| = |G : C_G(g_i)|\) by Proposition 6.</p>` },
    { k: 'ex', t: String.raw`The class equation for abelian groups, \(Q_8\) and \(D_8\)`, h: String.raw`
<p>(1) For an abelian group the class equation says only \(|G| = |Z(G)|\).</p>
<p>(2) In any group \(\gen{g} \le C_G(g)\), which helps to bound centralizers. In \(Q_8\), \(\gen{i} \le C_{Q_8}(i) \le Q_8\); since \(i \notin Z(Q_8)\) and \(|Q_8 : \gen{i}| = 2\), we get \(C_{Q_8}(i) = \gen{i}\). So \(i\) has exactly \(2\) conjugates, \(i\) and \(-i = kik^{-1}\). The conjugacy classes of \(Q_8\) are</p>
\[ \{1\}, \quad \{-1\}, \quad \{\pm i\}, \quad \{\pm j\}, \quad \{\pm k\} , \]
<p>and the class equation is \(|Q_8| = 2 + 2 + 2 + 2\).</p>
<p>(3) In \(D_8\), \(Z(D_8) = \{1, r^2\}\) and the three subgroups of order \(4\) are abelian, so \(|C_{D_8}(x)| = 4\) for every \(x \notin Z(D_8)\). The conjugacy classes are</p>
\[ \{1\}, \quad \{r^2\}, \quad \{r, r^3\}, \quad \{s, sr^2\}, \quad \{sr, sr^3\} , \]
<p>and the class equation is \(|D_8| = 2 + 2 + 2 + 2\).</p>` },
    { k: 'thm', n: 'Theorem 8', t: 'A group of prime power order has a nontrivial center', h: String.raw`
<p>If \(p\) is a prime and \(P\) is a group of prime power order \(p^\alpha\) for some \(\alpha \ge 1\), then \(P\) has a nontrivial center: \(Z(P) \ne 1\).</p>`, pl: 'Proof', p: String.raw`
<p>By the class equation,</p>
\[ |P| = |Z(P)| + \sum_{i=1}^{r} |P : C_P(g_i)| , \]
<p>where \(g_1, \dots, g_r\) represent the noncentral conjugacy classes. By definition \(C_P(g_i) \ne P\), so \(p\) divides \(|P : C_P(g_i)|\) for each \(i\). Since \(p\) also divides \(|P|\), it divides \(|Z(P)|\). Hence the center is nontrivial.</p>` },
    { k: 'cor', n: 'Corollary 9', t: String.raw`Groups of order \(p^2\) are abelian`, h: String.raw`
<p>If \(|P| = p^2\) for some prime \(p\), then \(P\) is abelian. More precisely, \(P\) is isomorphic to either \(Z_{p^2}\) or \(Z_p \times Z_p\).</p>`, pl: 'Proof', p: String.raw`
<p>Since \(Z(P) \ne 1\) by Theorem 8, \(P/Z(P)\) has order \(1\) or \(p\) and is cyclic. A group \(G\) with \(G/Z(G)\) cyclic is abelian (an exercise of §3.1), so \(P\) is abelian.</p>
<p>If \(P\) has an element of order \(p^2\), then \(P\) is cyclic. Otherwise every nonidentity element has order \(p\). Let \(x \ne 1\) and let \(y \in P - \gen{x}\). Since \(|\gen{x, y}| \gt |\gen{x}| = p\), we must have \(P = \gen{x, y}\). Both \(x\) and \(y\) have order \(p\), so \(\gen{x} \times \gen{y} \cong Z_p \times Z_p\). The map \((x^a, y^b) \mapsto x^ay^b\) is a homomorphism because \(P\) is abelian, it is surjective because its image contains \(x\) and \(y\), and it is then bijective because both groups have order \(p^2\). So \(P \cong Z_p \times Z_p\).</p>` },
    { k: 'prop', n: 'Proposition 10', t: String.raw`Conjugation in \(S_n\) relabels the cycles`, h: String.raw`
<p>Let \(\sigma, \tau\) be elements of the symmetric group \(S_n\) and suppose \(\sigma\) has cycle decomposition</p>
\[ (a_1\,a_2 \dots a_{k_1})(b_1\,b_2 \dots b_{k_2}) \cdots . \]
<p>Then \(\tau\sigma\tau^{-1}\) has cycle decomposition</p>
\[ (\tau(a_1)\,\tau(a_2) \dots \tau(a_{k_1}))\,(\tau(b_1)\,\tau(b_2) \dots \tau(b_{k_2})) \cdots , \]
<p>that is, \(\tau\sigma\tau^{-1}\) is obtained from \(\sigma\) by replacing each entry \(i\) in the cycle decomposition of \(\sigma\) by the entry \(\tau(i)\).</p>`, pl: 'Proof', p: String.raw`
<p>If \(\sigma(i) = j\), then</p>
\[ \tau\sigma\tau^{-1}(\tau(i)) = \tau(\sigma(i)) = \tau(j) . \]
<p>So if the ordered pair \(i, j\) appears consecutively in a cycle of \(\sigma\), the ordered pair \(\tau(i), \tau(j)\) appears consecutively in a cycle of \(\tau\sigma\tau^{-1}\). Since \(\tau\) is a bijection, every integer is of the form \(\tau(i)\), so this describes \(\tau\sigma\tau^{-1}\) completely.</p>` },
    { k: 'ex', t: 'Conjugating by relabeling', h: String.raw`
<p>Let \(\sigma = (1\,2)(3\,4\,5)(6\,7\,8\,9)\) and let \(\tau = (1\,3\,5\,7)(2\,4\,6\,8)\). Then</p>
\[ \tau\sigma\tau^{-1} = (3\,4)(5\,6\,7)(8\,1\,2\,9) . \]` },
    { k: 'def', t: 'Cycle type; partition', h: String.raw`
<p>(1) If \(\sigma \in S_n\) is the product of disjoint cycles of lengths \(n_1, n_2, \dots, n_r\) with \(n_1 \le n_2 \le \dots \le n_r\) (including its 1-cycles), then the integers \(n_1, n_2, \dots, n_r\) are called the <b>cycle type</b> of \(\sigma\).</p>
<p>(2) If \(n \in \Z^+\), a <b>partition</b> of \(n\) is any nondecreasing sequence of positive integers whose sum is \(n\).</p>
<p>The cycle type of a permutation is unique, because its cycle decomposition is. The cycle type of an \(m\)-cycle in \(S_n\) is \(1, 1, \dots, 1, m\), with \(n - m\) ones.</p>` },
    { k: 'prop', n: 'Proposition 11', t: String.raw`Conjugacy classes of \(S_n\) are cycle types`, h: String.raw`
<p>Two elements of \(S_n\) are conjugate in \(S_n\) if and only if they have the same cycle type. The number of conjugacy classes of \(S_n\) equals the number of partitions of \(n\).</p>`, pl: 'Proof', p: String.raw`
<p>By Proposition 10, conjugate permutations have the same cycle type. Conversely, suppose \(\sigma_1\) and \(\sigma_2\) have the same cycle type. Write both cycle decompositions with the cycles in order of increasing length, including the 1-cycles. Ignoring parentheses, each is a list in which every integer from \(1\) to \(n\) appears exactly once. Define \(\tau\) to be the function mapping the \(i\)th integer in the list for \(\sigma_1\) to the \(i\)th integer in the list for \(\sigma_2\). Then \(\tau\) is a permutation, and since the parentheses in the two decompositions sit in the same positions, Proposition 10 gives \(\tau\sigma_1\tau^{-1} = \sigma_2\).</p>
<p>So the conjugacy classes of \(S_n\) are in bijection with the cycle types that occur. Every partition of \(n\) is the cycle type of some permutation, so the number of classes is the number of partitions of \(n\).</p>` },
    { k: 'ex', t: String.raw`Finding a conjugating permutation; the classes of \(S_5\)`, h: String.raw`
<p>(1) Let \(\sigma_1 = (1)(3\,5)(8\,9)(2\,4\,7\,6)\) and \(\sigma_2 = (3)(4\,7)(8\,1)(5\,2\,6\,9)\). Define \(\tau\) by \(\tau(1) = 3\), \(\tau(3) = 4\), \(\tau(5) = 7\), \(\tau(8) = 8\), \(\tau(9) = 1\), \(\tau(2) = 5\), \(\tau(4) = 2\), \(\tau(7) = 6\), \(\tau(6) = 9\). Then \(\tau = (1\,3\,4\,2\,5\,7\,6\,9)(8)\) and \(\tau\sigma_1\tau^{-1} = \sigma_2\).</p>
<p>(2) Reordering the cycles of \(\sigma_2\) as \((3)(8\,1)(4\,7)(5\,2\,6\,9)\) gives a different \(\tau\), namely \((1\,3\,8\,4\,2\,5)(6\,9\,7)\), which also conjugates \(\sigma_1\) to \(\sigma_2\). The conjugating element is not unique.</p>
<p>(3) For \(n = 5\) there are seven partitions and seven conjugacy classes (the book lists the first two columns; sizes follow from the counting remark below and Proposition 6).</p>
<div class="scroll-x"><table class="tbl">
<tr><th>Partition of 5</th><th>Representative</th><th>Class size</th><th>Centralizer order</th></tr>
<tr><td>\(1, 1, 1, 1, 1\)</td><td>\(1\)</td><td>\(1\)</td><td>\(120\)</td></tr>
<tr><td>\(1, 1, 1, 2\)</td><td>\((1\,2)\)</td><td>\(10\)</td><td>\(12\)</td></tr>
<tr><td>\(1, 1, 3\)</td><td>\((1\,2\,3)\)</td><td>\(20\)</td><td>\(6\)</td></tr>
<tr><td>\(1, 4\)</td><td>\((1\,2\,3\,4)\)</td><td>\(30\)</td><td>\(4\)</td></tr>
<tr><td>\(5\)</td><td>\((1\,2\,3\,4\,5)\)</td><td>\(24\)</td><td>\(5\)</td></tr>
<tr><td>\(1, 2, 2\)</td><td>\((1\,2)(3\,4)\)</td><td>\(15\)</td><td>\(8\)</td></tr>
<tr><td>\(2, 3\)</td><td>\((1\,2)(3\,4\,5)\)</td><td>\(20\)</td><td>\(6\)</td></tr>
</table></div>` },
    { k: 'rem', t: String.raw`Conjugates and centralizer of an \(m\)-cycle`, h: String.raw`
<p>Let \(\sigma\) be an \(m\)-cycle in \(S_n\). The number of conjugates of \(\sigma\) (the number of \(m\)-cycles) is</p>
\[ \frac{n(n-1)\cdots(n-m+1)}{m} , \]
<p>so \(|C_{S_n}(\sigma)| = m \cdot (n-m)!\), and</p>
\[ C_{S_n}(\sigma) = \{\sigma^i\tau : 0 \le i \le m-1,\ \tau \in S_{n-m}\} , \]
<p>where \(S_{n-m}\) denotes the subgroup of \(S_n\) fixing all the integers that appear in \(\sigma\). For example, \(C_{S_7}((1\,3\,5)) = \{(1\,3\,5)^i\tau : i = 0, 1, 2,\ \tau \text{ fixes } 1, 3, 5\}\) has order \(3 \cdot 4! = 72\).</p>`, pl: 'Proof', p: String.raw`
<p>By Proposition 11 the conjugates of \(\sigma\) are the \(m\)-cycles. An \(m\)-cycle is written by choosing \(m\) distinct entries in order, in \(n(n-1)\cdots(n-m+1)\) ways, and each cycle is written in exactly \(m\) ways (one for each starting entry). This gives the count. By Proposition 6 it equals \(n!/|C_{S_n}(\sigma)|\), so \(|C_{S_n}(\sigma)| = m \cdot (n-m)!\).</p>
<p>The element \(\sigma\) commutes with its own powers and with every permutation whose cycles are disjoint from \(\sigma\); there are \((n-m)!\) of the latter. The products \(\sigma^i\tau\) are \(m \cdot (n-m)!\) distinct elements commuting with \(\sigma\) (if \(\sigma^i\tau = \sigma^j\rho\), then \(\sigma^{i-j} = \rho\tau^{-1}\) fixes every integer, so \(i = j\) and \(\tau = \rho\)). By the order computation they are the whole centralizer.</p>` },
    { k: 'rem', t: 'A normal subgroup is a union of conjugacy classes', h: String.raw`
<p>If \(H\) is a normal subgroup of \(G\), then for every conjugacy class \(\mathcal{K}\) of \(G\) either \(\mathcal{K} \subseteq H\) or \(\mathcal{K} \cap H = \varnothing\). Hence \(H\) is a union of conjugacy classes of \(G\), and \(|H|\) is a sum of class sizes (including the class \(\{1\}\)) that divides \(|G|\).</p>`, pl: 'Proof', p: String.raw`
<p>If \(x \in \mathcal{K} \cap H\), then \(gxg^{-1} \in gHg^{-1} = H\) for all \(g \in G\), so the whole class \(\mathcal{K}\) of \(x\) lies in \(H\).</p>` },
    { k: 'thm', n: 'Theorem 12', t: String.raw`\(A_5\) is simple`, h: String.raw`
<p>\(A_5\) is a simple group.</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: the types that occur.</span> The even cycle types in \(S_5\) have representatives \(1\), \((1\,2\,3)\), \((1\,2\,3\,4\,5)\) and \((1\,2)(3\,4)\). Proposition 11 does not apply directly: elements conjugate in \(S_5\) need not be conjugate in \(A_5\). So compute centralizers in \(A_5\).</p>
<p><span class="step">Step 2: 3-cycles.</span> \(C_{S_5}((1\,2\,3)) = \{(1\,2\,3)^i\tau : \tau \in \{1, (4\,5)\}\}\), and its even elements form \(C_{A_5}((1\,2\,3)) = \gen{(1\,2\,3)}\), of index \(20\). There are twenty 3-cycles in all, so they form one class.</p>
<p><span class="step">Step 3: 5-cycles.</span> \(C_{A_5}((1\,2\,3\,4\,5)) = \gen{(1\,2\,3\,4\,5)}\), of index \(12\). There are twenty-four 5-cycles, so they fall into two classes of \(12\); for instance \((1\,3\,5\,2\,4)\) is not conjugate to \((1\,2\,3\,4\,5)\) in \(A_5\), since every element of \(S_5\) conjugating one to the other is odd.</p>
<p><span class="step">Step 4: elements of order 2.</span> The \(15\) remaining nonidentity elements have cycle type \(2, 2\). The element \((1\,2)(3\,4)\) commutes with \((1\,3)(2\,4)\), so its centralizer contains a subgroup of order \(4\). It commutes with no element of odd order (the centralizers of those have order \(3\) or \(5\)), so by Cauchy's Theorem neither \(3\) nor \(5\) divides the order of its centralizer. Hence \(|C_{A_5}((1\,2)(3\,4))| = 4\), and \((1\,2)(3\,4)\) has \(15\) conjugates: all the elements of order \(2\).</p>
<p><span class="step">Step 5: count.</span> The class sizes are \(1, 15, 20, 12, 12\). A normal subgroup \(H\) is a union of classes containing \(\{1\}\), so \(|H|\) is \(1\) plus a sum of some of \(15, 20, 12, 12\), and \(|H|\) divides \(60\). The only possibilities are \(|H| = 1\) and \(|H| = 60\).</p>` },
    { k: 'def', t: 'Right group actions', h: String.raw`
<p>A <b>right group action</b> of a group \(G\) on a nonempty set \(A\) is a map \(A \times G \to A\), denoted \(a \cdot g\), that satisfies</p>
<ol>
<li>\((a \cdot g_1) \cdot g_2 = a \cdot (g_1g_2)\) for all \(a \in A\) and \(g_1, g_2 \in G\), and</li>
<li>\(a \cdot 1 = a\) for all \(a \in A\).</li>
</ol>
<p>Conjugation is often written as a right action with the notation</p>
\[ a^g = g^{-1}ag, \qquad S^g = g^{-1}Sg , \]
<p>for which the axioms read \((a^{g_1})^{g_2} = a^{g_1g_2}\) and \(a^1 = a\).</p>` },
    { k: 'rem', t: 'Left and right actions carry the same information', h: String.raw`
<p>For any left action of \(G\) on \(A\), the rule \(a \cdot g = g^{-1} \cdot a\) defines a right action, and conversely a right action gives the left action \(g \cdot a = a \cdot g^{-1}\). Corresponding actions have the same orbits (\(a\) and \(b\) are related by the left action if and only if they are related by the right action), so the theory of the two is the same. For conjugation, \(a^g = g^{-1}ag\) is the right action corresponding to \(g \cdot a = gag^{-1}\), and "conjugate" means the same in either notation.</p>
<p>The book uses left actions throughout, to match writing functions on the left. (The verifications are left to the exercises.)</p>` }
  ]);
})();
