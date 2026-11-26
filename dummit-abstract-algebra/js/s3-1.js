/* §3.1 Definitions and Examples */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c3', {
    id: 's3-1', num: '3.1', title: 'Definitions and Examples', page: 73,
    blurb: 'Fibers of a homomorphism are cosets of its kernel; normal subgroups are those whose cosets multiply; the quotient G/N.',
    html: String.raw`
<p class="lede">A homomorphism \(\varphi : G \to H\) sorts the elements of \(G\) into <b>fibers</b>, one for each element of its image, and the fibers multiply the way their images do. This section shows that the fibers are the cosets of the kernel, and then answers the reverse question: for which subgroups \(N\) do the cosets of \(N\) form a group? Exactly for the <b>normal</b> ones, and the group they form is the quotient \(G/N\).</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: collapse each fiber to a point">
<p>Draw \(G\) above \(H\) with every \(g\) sitting directly over \(\varphi(g)\). The elements over one point \(a\) form the fiber \(X_a = \{g \in G : \varphi(g) = a\}\). The map \(\varphi\) cannot tell the members of a fiber apart, so treat each fiber as a single object and multiply fibers by multiplying the points beneath them: \(X_a X_b = X_{ab}\). That group of fibers is the <b>quotient group</b>. It is a copy of the image \(\varphi(G)\), built out of pieces of \(G\).</p>
<p>The model is \(\Z \to \Z/4\Z\). The four fibers are the residue classes \(4\Z,\ 1 + 4\Z,\ 2 + 4\Z,\ 3 + 4\Z\). Each is a single element of the quotient, although each is an infinite set of integers.</p>
<p>Two facts make this workable.</p>
<ul>
<li><b>The fibers are parallel copies of one subgroup.</b> The fiber over the identity is the kernel \(K\), and the fiber containing \(u\) is the translate \(uK\). The fibers tile \(G\) by shifted copies of \(K\).</li>
<li><b>Fibers can be multiplied without looking at \(H\).</b> Pick any \(u\) in one fiber and any \(v\) in another. Then \(uv\) lies in the product fiber, whichever \(u\) and \(v\) you picked: \(1 + 2\) and \(5 + (-2)\) both land in \(3 + 4\Z\).</li>
</ul>
<p>The second fact is the heart of the section, and it is exactly what can fail for a subgroup that is not a kernel.</p>
</div>

<h2>Fibers are cosets of the kernel</h2>
<div class="def" data-label="Definition: kernel, coset">
<p>The <b>kernel</b> of a homomorphism \(\varphi : G \to H\) is \(\ker \varphi = \{g \in G : \varphi(g) = 1\}\), the fiber over the identity of \(H\).</p>
<p>For a subgroup \(N \le G\) and \(g \in G\), the sets \(gN = \{gn : n \in N\}\) and \(Ng = \{ng : n \in N\}\) are the <b>left coset</b> and the <b>right coset</b> of \(N\) containing \(g\). Any element of a coset is a <b>representative</b> of it. In an additive group one writes \(g + N\).</p>
</div>
<div class="thm" data-label="Propositions 1 and 2, Theorem 3">
<p>Let \(\varphi : G \to H\) be a homomorphism with kernel \(K\). Then \(\varphi(1) = 1\), \(\varphi(g^{-1}) = \varphi(g)^{-1}\), \(\varphi(g^n) = \varphi(g)^n\) for all \(n \in \Z\), \(K \le G\) and \(\im \varphi \le H\).</p>
<p>If \(X\) is the fiber over \(a \in \varphi(G)\) and \(u\) is any element of \(X\), then \(X = uK = Ku\).</p>
<p>The set of fibers is a group under \((uK)(vK) = (uv)K\), and this product does not depend on the representatives \(u\) and \(v\). The group is written \(G/K\) and read "\(G\) mod \(K\)".</p>
</div>
<div class="idea" data-label="Why it is true">
<p>Everything comes from one chain of equivalences:</p>
\[ \varphi(g) = \varphi(u) \iff \varphi(u^{-1}g) = 1 \iff u^{-1}g \in K \iff g \in uK. \]
<p>Two elements have the same image exactly when they differ by an element of the kernel. So the fiber through \(u\) is \(uK\); the same chain run with \(gu^{-1}\) gives \(Ku\). And since \(\varphi(uv) = \varphi(u)\varphi(v)\) depends only on the fibers of \(u\) and \(v\), so does the fiber \((uv)K\) of the product.</p>
</div>
<div class="eg" data-label="Three quotients to keep in mind">
<ul>
<li>\(\Z \to Z_n = \gen{x}\), \(a \mapsto x^a\). The kernel is \(n\Z\), the fibers are the classes \(a + n\Z\), and the quotient is \(\Z/n\Z\) with \((a + n\Z) + (b + n\Z) = (a + b) + n\Z\). This is where the notation \(\Z/n\Z\) comes from.</li>
<li>\(\R^2 \to \R\), \((x, y) \mapsto x\). The kernel is the \(y\)-axis and the fibers are the vertical lines \(x = a\). Any point of the line \(x = a\) plus any point of the line \(x = b\) is a point of the line \(x = a + b\). The quotient is the group of vertical lines, a copy of \(\R\).</li>
<li>\(Q_8 \to V_4\), sending \(\pm 1, \pm i, \pm j, \pm k\) to \(1, a, b, c\). The kernel is \(\{\pm 1\}\) and the fibers are the four pairs \(\{\pm 1\}, \{\pm i\}, \{\pm j\}, \{\pm k\}\). So \(Q_8/\gen{-1} \cong V_4\): forgetting signs turns a nonabelian group into an abelian one.</li>
</ul>
</div>

<h2>When do the cosets of a subgroup multiply?</h2>
<p>Now forget \(\varphi\). Take any subgroup \(N \le G\) and try to make its left cosets into a group by the same rule, \((uN)(vN) = (uv)N\).</p>
<div class="thm" data-label="Proposition 4">
<p>For any \(N \le G\) the left cosets of \(N\) partition \(G\). Moreover \(uN = vN\) if and only if \(v^{-1}u \in N\), that is, if and only if \(u\) and \(v\) are representatives of the same coset.</p>
</div>
<div class="idea" data-label="How to picture it: cosets are tiles">
<p>Left multiplication by \(g\) is a bijection \(N \to gN\), so every left coset is a copy of \(N\) of the same size, and two cosets that share a single element are equal. The cosets of <em>any</em> subgroup tile \(G\) with no gaps and no overlaps. That part is free. What is not free is multiplying tiles: the rule \((uN)(vN) = (uv)N\) names the answer using one element from each tile, and a different choice of elements might name a different tile.</p>
</div>
<div class="eg" data-label="The smallest failure">
<p>In \(S_3\) let \(N = \{1, (1\ 2)\}\). Its left cosets are</p>
\[ N = \{1, (1\ 2)\}, \qquad (1\ 3)N = \{(1\ 3), (1\ 2\ 3)\}, \qquad (2\ 3)N = \{(2\ 3), (1\ 3\ 2)\}. \]
<p>Compute "\(N \cdot (1\ 3)N\)" twice. With the representative \(1\) of \(N\): \(1 \cdot (1\ 3) = (1\ 3)\), which lies in the tile \((1\ 3)N\). With the representative \((1\ 2)\) of the same coset \(N\): \((1\ 2)(1\ 3) = (1\ 3\ 2)\), which lies in the tile \((2\ 3)N\). One question, two answers. The rule is not a function, so there is no operation whose axioms could even be tested.</p>
</div>
<div class="thm" data-label="Proposition 5">
<p>Let \(N \le G\). The operation \((uN)(vN) = (uv)N\) on left cosets is well defined if and only if \(gng^{-1} \in N\) for all \(g \in G\) and all \(n \in N\). When it is well defined, it makes the set of left cosets into a group, with identity \(1N\) and \((gN)^{-1} = g^{-1}N\).</p>
</div>
<div class="idea" data-label="Why normality is exactly the condition">
<p>Change the representatives: replace \(u\) by \(un\) and \(v\) by \(vm\), with \(n, m \in N\). The new product is</p>
\[ (un)(vm) = u\,(v v^{-1})\,n\,v\,m = (uv)\,(v^{-1} n v)\,m. \]
<p>The stray \(n\) sits on the wrong side of \(v\). Moving it across costs a conjugation, and the answer stays in the tile \((uv)N\) exactly when \(v^{-1}nv\) is back in \(N\). So if \(N\) is closed under conjugation by every element of \(G\), the product is safe. Conversely, if the product is safe, compare the two representatives \(1\) and \(n\) of the coset \(N\): the product \(N \cdot g^{-1}N\) must equal both \(g^{-1}N\) and \(ng^{-1}N\), and that forces \(gng^{-1} \in N\).</p>
<p>Once the rule is a genuine operation, the group axioms cost nothing: associativity, the identity and inverses are copied from \(G\) through the representatives.</p>
</div>

<h2>Normal subgroups</h2>
<div class="def" data-label="Definition: conjugate, normalize, normal subgroup">
<p>For \(g \in G\) and \(n \in N \le G\), the element \(gng^{-1}\) is the <b>conjugate</b> of \(n\) by \(g\), and \(gNg^{-1} = \{gng^{-1} : n \in N\}\) is the conjugate of \(N\) by \(g\). The element \(g\) <b>normalizes</b> \(N\) if \(gNg^{-1} = N\). The subgroup \(N\) is <b>normal</b> in \(G\), written \(N \nsub G\), if every element of \(G\) normalizes it: \(gNg^{-1} = N\) for all \(g \in G\).</p>
</div>
<div class="thm" data-label="Theorem 6">
<p>For a subgroup \(N\) of a group \(G\) the following are equivalent:</p>
<ol>
<li>\(N \nsub G\);</li>
<li>\(N_G(N) = G\);</li>
<li>\(gN = Ng\) for all \(g \in G\);</li>
<li>the operation \((uN)(vN) = (uv)N\) makes the set of left cosets of \(N\) into a group;</li>
<li>\(gNg^{-1} \subseteq N\) for all \(g \in G\).</li>
</ol>
</div>
<div class="idea" data-label="How to picture it: the left tiling and the right tiling agree">
<p>Condition 3 is the one to see. A subgroup cuts \(G\) into left cosets \(gN\) and also into right cosets \(Ng\). For \(N = \{1, (1\ 2)\}\) in \(S_3\) these are two different tilings: \((1\ 3)N = \{(1\ 3), (1\ 2\ 3)\}\) but \(N(1\ 3) = \{(1\ 3), (1\ 3\ 2)\}\). A subgroup is normal when the two tilings are the same tiling. In the coset figure below, a normal subgroup makes the sorted multiplication table fall into solid blocks, and the pattern of blocks is the multiplication table of \(G/N\).</p>
</div>
<div class="warn" data-label="Pitfall: normal does not mean that elements commute">
<p>\(gN = Ng\) is an equality of <em>sets</em>. It says \(gn = n'g\) for some \(n' \in N\), usually with \(n' \ne n\). Conjugation by \(g\) may shuffle the elements of a normal subgroup; it only has to preserve the subgroup as a whole. In \(S_3\) the subgroup \(\gen{(1\ 2\ 3)}\) is normal, yet \((1\ 2)(1\ 2\ 3)(1\ 2)^{-1} = (1\ 3\ 2)\). The elements fixed by every conjugation form the center \(Z(G)\), which is usually much smaller.</p>
</div>
<div class="thm" data-label="Proposition 7">
<p>A subgroup \(N\) of \(G\) is normal if and only if it is the kernel of some homomorphism. If \(N \nsub G\), the <b>natural projection</b> \(\pi : G \to G/N\), \(\pi(g) = gN\), is a surjective homomorphism with kernel \(N\).</p>
</div>
<div class="idea" data-label="Two descriptions of one thing">
<p>The section started from a homomorphism and found a subgroup (the kernel) and a group of cosets. It ends by starting from a normal subgroup and producing a homomorphism (\(\pi\)) with that kernel. So "normal subgroup" and "kernel" are the same notion, and "quotient of \(G\)" and "homomorphic image of \(G\)" are the same notion. Use whichever is easier: to show that \(N\) is normal, it is often quickest to exhibit a homomorphism that kills exactly \(N\).</p>
</div>

<h2>Computing in a quotient</h2>
<p>Write \(\ol{g} = gN\) and \(\ol{G} = G/N\). Then \(\ol{u}\,\ol{v} = \ol{uv}\), the identity is \(\ol{1} = N\), and \(\ol{u} = \ol{v}\) exactly when \(v^{-1}u \in N\). Working in \(G/N\) is working in \(G\) with one extra rule: elements of \(N\) count as the identity.</p>
<div class="eg" data-label="Example: the dihedral group of order 8 modulo its center">
<p>\(Z(D_8) = \gen{r^2} = \{1, r^2\}\) is normal in \(D_8\), as is any subgroup of a center. Its cosets are</p>
\[ \ol{1} = \{1, r^2\}, \quad \ol{r} = \{r, r^3\}, \quad \ol{s} = \{s, sr^2\}, \quad \ol{rs} = \{rs, r^3s\}. \]
<p>In the quotient, \(\ol{r}^{\,2} = \ol{r^2} = \ol{1}\), \(\ol{s}^{\,2} = \ol{1}\) and \((\ol{rs})^2 = \ol{(rs)^2} = \ol{1}\). A group of order \(4\) in which every element squares to the identity is the Klein four-group, so \(D_8/Z(D_8) \cong V_4\). Geometrically, the half turn has been declared invisible, so a quarter turn done twice now looks like doing nothing.</p>
</div>
<div class="warn" data-label="Pitfall: three confusions about quotients">
<p><b>An element of \(G/N\) is a set.</b> \(\ol{r}\) is the pair \(\{r, r^3\}\), not the rotation \(r\). In particular \(G/N\) is not a subgroup of \(G\).</p>
<p><b>Orders can drop.</b> \(|r| = 4\) in \(D_8\) but \(|\ol{r}| = 2\) in \(D_8/\gen{r^2}\). The order of \(\ol{g}\) is the least \(k \ge 1\) with \(g^k \in N\).</p>
<p><b>Normal in what?</b> Normality is a relation between \(N\) and \(G\). The subgroup \(\{1, (1\ 2)\}\) is normal in itself and not normal in \(S_3\). An abelian subgroup need not be normal; what is true is that every subgroup of an abelian <em>group</em> is normal.</p>
</div>

<h2>See it</h2>
<p>First, the fibers of a homomorphism between cyclic groups. The figure starts with reduction mod \(4\) on \(\Z/12\Z\). Then try \(n = 12\), \(m = 6\), \(k = 2\): the map is not surjective, and the group of fibers matches the image, not the whole target. Then try \(n = 12\), \(m = 5\), \(k = 1\), where the formula is not a function at all.</p>
<div class="demo" data-demo="fibers" data-n="12" data-m="4" data-k="1"></div>
<p>Second, the cosets of a subgroup you choose. In \(D_8\) compare \(\gen{r^2}\) (normal: solid blocks, forming the table of \(V_4\)) with \(\gen{s}\) (not normal: the blocks break up, and the left and right cosets differ).</p>
<div class="demo" data-demo="cosets" data-group="D8"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>A homomorphism \(\varphi : G \to H\) has a kernel with \(5\) elements. How many solutions \(g\) can the equation \(\varphi(g) = h\) have?</summary><div class="sol">
<p>Either \(0\) or exactly \(5\). If \(h\) is not in the image there are none. If \(\varphi(u) = h\), the solution set is the fiber \(u\ker\varphi\), which has the same size as the kernel. This is the group version of a fact from linear algebra: a solvable linear system has as many solutions as the homogeneous system.</p>
</div></details>
<details class="ex"><summary>In \(D_8\) let \(N = \gen{s} = \{1, s\}\). Show directly that multiplication of left cosets of \(N\) is not well defined.</summary><div class="sol">
<p>Take the cosets \(N = \{1, s\}\) and \(rN = \{r, rs\}\). With the representative \(1\) of \(N\): \(1 \cdot r = r \in rN\). With the representative \(s\) of the same coset: \(s \cdot r = r^{-1}s = r^3s\), which is not in \(rN\). Equivalently \(rsr^{-1} = r^2s \notin N\), so \(N\) is not normal in \(D_8\).</p>
</div></details>
<details class="ex"><summary>What are the fibers of \(\det : \GL_n(\R) \to \R^\times\), and which quotient group does this describe?</summary><div class="sol">
<p>The fiber over \(a\) is the set of matrices of determinant \(a\). The kernel is \(\SL_n(\R)\), which is therefore a normal subgroup, and the fiber over \(a\) is the coset \(A\,\SL_n(\R)\) for any one matrix \(A\) with \(\det A = a\). Since \(\det\) is surjective, the group of fibers \(\GL_n(\R)/\SL_n(\R)\) is a copy of \(\R^\times\).</p>
</div></details>
<details class="ex"><summary>If \(N \nsub G\) and \(N \le H \le G\), is \(N \nsub H\)? If \(N \nsub H\) and \(H \nsub G\), is \(N \nsub G\)?</summary><div class="sol">
<p>The first is true: "\(gNg^{-1} = N\) for all \(g \in G\)" includes all \(g \in H\). The second is false. In \(D_8\) the subgroup \(\gen{s, r^2}\) is abelian, so \(\gen{s} \nsub \gen{s, r^2}\), and \(\gen{s, r^2} \nsub D_8\) because it has index \(2\) (<a href="#s3-2">§3.2</a>). But \(rsr^{-1} = r^2s\), so \(\gen{s}\) is not normal in \(D_8\).</p>
</div></details>
<details class="ex"><summary>Why is every quotient of a cyclic group cyclic?</summary><div class="sol">
<p>If \(G = \gen{x}\), every coset is \(x^aN = (xN)^a\), so \(G/N = \gen{xN}\). More generally, the images of a set of generators of \(G\) generate \(G/N\). The order of \(xN\) is the least \(d \ge 1\) with \(x^d \in N\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>An element of \(G/N\) is a coset \(gN\). Compute with representatives, \(\ol{u}\,\ol{v} = \ol{uv}\), and test equality with \(\ol{u} = \ol{v} \iff v^{-1}u \in N\). The rule is legitimate exactly when \(N\) is normal: \(gNg^{-1} = N\) for all \(g\), equivalently \(gN = Ng\) for all \(g\), equivalently \(N\) is the kernel of a homomorphism. A homomorphism \(\varphi\) is the picture to hold on to: its fibers are the cosets of \(\ker\varphi\), and the group of fibers is a copy of the image.</p>
</div>`
  });

  DF.detail('s3-1', [
    { k: 'rem', t: 'Fibers of a homomorphism and their product', h: String.raw`
<p>Let \(\varphi : G \to H\) be a homomorphism. For \(a\) in the image of \(\varphi\), the <b>fiber</b> of \(\varphi\) over \(a\) is \(X_a = \varphi^{-1}(a) = \{g \in G : \varphi(g) = a\}\). Every \(g \in G\) lies in exactly one fiber, namely \(X_{\varphi(g)}\), so the fibers partition \(G\).</p>
<p>Define a product of fibers by \(X_a X_b = X_{ab}\). This makes the set of fibers into a group: associativity is inherited from \(H\), the identity is the fiber \(X_1\) over the identity of \(H\), and the inverse of \(X_a\) is \(X_{a^{-1}}\). The map \(X_a \mapsto a\) is an isomorphism from this group onto \(\varphi(G)\).</p>
<p>As it stands the product is defined through \(H\). Proposition 2 and Theorem 3 show that it can be computed inside \(G\), by multiplying representatives.</p>` },
    { k: 'ex', t: String.raw`The opening example: \(\Z \to Z_n\)`, h: String.raw`
<p>Let \(Z_n = \gen{x}\) be cyclic of order \(n\) and define \(\varphi : \Z \to Z_n\) by \(\varphi(a) = x^a\). Since \(x^{a+b} = x^a x^b\), \(\varphi\) is a homomorphism, and it is surjective. The fiber over \(x^a\) is</p>
\[ \varphi^{-1}(x^a) = \{m \in \Z : x^m = x^a\} = \{m \in \Z : n \mid m - a\} = a + n\Z = \bar a, \]
<p>the residue class of \(a\) mod \(n\). The fiber over the identity is \(n\Z\), and every other fiber is a translate of it. The product of fibers is \(\bar a + \bar b = \overline{a + b}\), so the group of fibers is \(\Z/n\Z\), isomorphic to the image \(Z_n\).</p>` },
    { k: 'def', t: 'Kernel of a homomorphism', h: String.raw`
<p>If \(\varphi : G \to H\) is a homomorphism, the <b>kernel</b> of \(\varphi\) is the set</p>
\[ \ker \varphi = \{g \in G : \varphi(g) = 1\}, \]
<p>where \(1\) is the identity of \(H\). It is the fiber of \(\varphi\) over the identity.</p>` },
    { k: 'prop', n: 'Proposition 1', t: 'Basic properties of homomorphisms', h: String.raw`
<p>Let \(G\) and \(H\) be groups and let \(\varphi : G \to H\) be a homomorphism.</p>
<ol>
<li>\(\varphi(1_G) = 1_H\).</li>
<li>\(\varphi(g^{-1}) = \varphi(g)^{-1}\) for all \(g \in G\).</li>
<li>\(\varphi(g^n) = \varphi(g)^n\) for all \(n \in \Z\).</li>
<li>\(\ker \varphi\) is a subgroup of \(G\).</li>
<li>\(\im \varphi\), the image of \(G\) under \(\varphi\), is a subgroup of \(H\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p><span class="step">(1)</span> \(\varphi(1) = \varphi(1 \cdot 1) = \varphi(1)\varphi(1)\). Cancel \(\varphi(1)\) in \(H\) to get \(\varphi(1) = 1\).</p>
<p><span class="step">(2)</span> \(1 = \varphi(gg^{-1}) = \varphi(g)\varphi(g^{-1})\), so \(\varphi(g^{-1})\) is the inverse of \(\varphi(g)\).</p>
<p><span class="step">(3)</span> For \(n \ge 1\) use induction: \(\varphi(g^n) = \varphi(g^{n-1})\varphi(g)\). The case \(n = 0\) is (1). For \(n = -m\) with \(m \ge 1\), part (2) gives \(\varphi(g^{-m}) = \varphi((g^{-1})^m) = (\varphi(g)^{-1})^m = \varphi(g)^{-m}\).</p>
<p><span class="step">(4)</span> \(1 \in \ker\varphi\) by (1). If \(x, y \in \ker\varphi\), then \(\varphi(xy^{-1}) = \varphi(x)\varphi(y)^{-1} = 1\), so \(xy^{-1} \in \ker\varphi\). Apply the subgroup criterion.</p>
<p><span class="step">(5)</span> \(1 = \varphi(1) \in \im\varphi\). If \(\varphi(a), \varphi(b) \in \im\varphi\), then \(\varphi(a)\varphi(b)^{-1} = \varphi(ab^{-1}) \in \im\varphi\). Apply the subgroup criterion in \(H\).</p>` },
    { k: 'def', t: 'Quotient group (factor group), through fibers', h: String.raw`
<p>Let \(\varphi : G \to H\) be a homomorphism with kernel \(K\). The <b>quotient group</b> or <b>factor group</b> \(G/K\) (read "\(G\) modulo \(K\)" or "\(G\) mod \(K\)") is the group whose elements are the fibers of \(\varphi\), with the operation described above: if \(X\) is the fiber over \(a\) and \(Y\) is the fiber over \(b\), then \(XY\) is the fiber over \(ab\).</p>
<p>The kernel \(K\) is a single element of \(G/K\), its identity. The notation records that \(K\) has been collapsed to a point.</p>` },
    { k: 'prop', n: 'Proposition 2', t: 'Each fiber is a left and a right translate of the kernel', h: String.raw`
<p>Let \(\varphi : G \to H\) be a homomorphism with kernel \(K\), and let \(X \in G/K\) be the fiber over \(a\), that is, \(X = \varphi^{-1}(a)\). Then</p>
<ol>
<li>for any \(u \in X\), \(X = \{uk : k \in K\}\);</li>
<li>for any \(u \in X\), \(X = \{ku : k \in K\}\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p>Let \(u \in X\), so \(\varphi(u) = a\), and write \(uK = \{uk : k \in K\}\).</p>
<p><span class="step">\(uK \subseteq X\).</span> For \(k \in K\), \(\varphi(uk) = \varphi(u)\varphi(k) = a \cdot 1 = a\).</p>
<p><span class="step">\(X \subseteq uK\).</span> Let \(g \in X\) and put \(k = u^{-1}g\). Then \(\varphi(k) = \varphi(u)^{-1}\varphi(g) = a^{-1}a = 1\), so \(k \in K\), and \(g = uk \in uK\).</p>
<p>This proves (1). Part (2), which the book leaves as an exercise, is the mirror image: \(\varphi(ku) = a\) for \(k \in K\), and for \(g \in X\) the element \(k = gu^{-1}\) lies in \(K\) and satisfies \(g = ku\).</p>` },
    { k: 'def', t: 'Left coset, right coset, representative', h: String.raw`
<p>For any \(N \le G\) and any \(g \in G\) let</p>
\[ gN = \{gn : n \in N\} \qquad \text{and} \qquad Ng = \{ng : n \in N\}, \]
<p>called a <b>left coset</b> and a <b>right coset</b> of \(N\) in \(G\). Any element of a coset is called a <b>representative</b> for the coset.</p>
<p>In additive notation the cosets are written \(g + N\) and \(N + g\). By Proposition 2, the fibers of a homomorphism are the left cosets, and equally the right cosets, of its kernel. A coset other than \(N\) itself is not a subgroup: it does not contain the identity.</p>` },
    { k: 'thm', n: 'Theorem 3', t: 'Cosets of a kernel multiply by representatives', h: String.raw`
<p>Let \(G\) be a group and let \(K\) be the kernel of some homomorphism from \(G\) to another group. Then the set whose elements are the left cosets of \(K\) in \(G\), with the operation</p>
\[ uK \cdot vK = (uv)K, \]
<p>forms a group, \(G/K\). In particular the operation is well defined: if \(u_1\) is any element of \(uK\) and \(v_1\) is any element of \(vK\), then \(u_1v_1 \in uvK\), that is, \(u_1v_1K = uvK\), so the product does not depend on the choice of representatives. The same statement is true with "right coset" in place of "left coset".</p>`, pl: 'Proof', p: String.raw`
<p>Let \(\varphi\) be a homomorphism with kernel \(K\). Let \(X, Y \in G/K\) be the fibers over \(a\) and \(b\), and let \(Z = XY\), which by definition is the fiber over \(ab\). Choose any \(u \in X\) and any \(v \in Y\). By Proposition 2, \(X = uK\) and \(Y = vK\). Since \(\varphi(uv) = \varphi(u)\varphi(v) = ab\), the element \(uv\) lies in \(Z\), and Proposition 2 applied to \(Z\) gives \(Z = (uv)K\).</p>
<p>So the fiber product of \(uK\) and \(vK\) is \((uv)K\) whatever representatives were chosen. The rule is therefore well defined and coincides with the group operation already defined on the fibers. The last statement holds because \(uK = Ku\) for every \(u\), again by Proposition 2.</p>` },
    { k: 'note', t: 'Bar notation', h: String.raw`
<p>When \(K\) is understood, write \(\ol{u}\) for the coset \(uK\) and \(\ol{G}\) for \(G/K\). The product in the quotient is then \(\ol{u}\,\ol{v} = \ol{uv}\). This matches the notation \(\bar a\) for residue classes in \(\Z/n\Z\). The bar matters: \(u\) is an element of \(G\), while \(\ol{u}\) is a subset of \(G\) and an element of \(G/K\).</p>` },
    { k: 'ex', t: 'Quotients that come from homomorphisms', h: String.raw`
<p>(1) The map \(\Z \to Z_n\), \(a \mapsto x^a\), has kernel \(n\Z\) and fibers \(a + n\Z\). By Theorem 3 the quotient \(\Z/n\Z\) has the operation \((a + n\Z) + (b + n\Z) = (a + b) + n\Z\), and \(\Z/n\Z \cong Z_n\).</p>
<p>(2) If \(\varphi : G \to H\) is an isomorphism, then \(K = 1\), every fiber is a single element, and \(G/1 \cong G\).</p>
<p>(3) For any group \(G\), the map from \(G\) to the trivial group sending every element to \(1\) is the <b>trivial homomorphism</b>. Its kernel is \(G\), there is one fiber, and \(G/G \cong 1\).</p>
<p>(4) \(\varphi : \R^2 \to \R\), \(\varphi(x, y) = x\), is a homomorphism of additive groups (projection onto the \(x\)-axis). Its kernel is the \(y\)-axis \(\{(0, y) : y \in \R\}\), and the fiber over \(a\) is the vertical line \(\{(a, y) : y \in \R\} = (a, 0) + \ker\varphi\). The quotient is the group of vertical lines, with (line \(x = a\)) + (line \(x = b\)) = (line \(x = a + b\)).</p>
<p>(5) \(\varphi : Q_8 \to V_4 = \{1, a, b, c\}\) with \(\varphi(\pm 1) = 1\), \(\varphi(\pm i) = a\), \(\varphi(\pm j) = b\), \(\varphi(\pm k) = c\) is a surjective homomorphism (the check is left as an exercise in the book). Its kernel is \(\{\pm 1\}\) and its fibers are \(\{\pm 1\}, \{\pm i\}, \{\pm j\}, \{\pm k\}\). Hence \(Q_8/\gen{-1} \cong V_4\).</p>` },
    { k: 'prop', n: 'Proposition 4', t: 'Left cosets partition the group', h: String.raw`
<p>Let \(N\) be any subgroup of the group \(G\). The set of left cosets of \(N\) in \(G\) forms a partition of \(G\). Furthermore, for all \(u, v \in G\), \(uN = vN\) if and only if \(v^{-1}u \in N\); in particular, \(uN = vN\) if and only if \(u\) and \(v\) are representatives of the same coset.</p>`, pl: 'Proof', p: String.raw`
<p>Since \(1 \in N\), each \(g\) lies in \(gN\), so the cosets cover \(G\).</p>
<p>Suppose \(uN \cap vN \ne \varnothing\), say \(un = vm\) with \(n, m \in N\). Then \(u = v(mn^{-1})\), so for every \(t \in N\) we get \(ut = v(mn^{-1}t) \in vN\). Thus \(uN \subseteq vN\), and by symmetry \(vN \subseteq uN\). Two cosets that meet are equal, so distinct cosets are disjoint.</p>
<p>Finally, \(uN = vN\) if and only if \(u \in vN\) (if \(u \in vN\) the two cosets meet at \(u\)), if and only if \(u = vn\) for some \(n \in N\), if and only if \(v^{-1}u \in N\).</p>` },
    { k: 'prop', n: 'Proposition 5', t: 'When multiplication of cosets is well defined', h: String.raw`
<p>Let \(G\) be a group and let \(N\) be a subgroup of \(G\).</p>
<ol>
<li>The operation on the set of left cosets of \(N\) in \(G\) described by \(uN \cdot vN = (uv)N\) is well defined if and only if \(gng^{-1} \in N\) for all \(g \in G\) and all \(n \in N\).</li>
<li>If the above operation is well defined, then it makes the set of left cosets of \(N\) in \(G\) into a group. In particular the identity of this group is the coset \(1N\), and the inverse of \(gN\) is the coset \(g^{-1}N\), that is, \((gN)^{-1} = g^{-1}N\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p><span class="step">(1), sufficiency.</span> Assume \(gng^{-1} \in N\) for all \(g, n\). Let \(u_1 = un\) and \(v_1 = vm\) with \(n, m \in N\). Then</p>
\[ u_1v_1 = unvm = u(vv^{-1})nvm = (uv)(v^{-1}nv)m. \]
<p>Here \(v^{-1}nv = (v^{-1})n(v^{-1})^{-1} \in N\), so \(u_1v_1 \in (uv)N\). The cosets \(u_1v_1N\) and \(uvN\) share an element, so they are equal by Proposition 4.</p>
<p><span class="step">(1), necessity.</span> Assume the operation is well defined, and let \(g \in G\), \(n \in N\). Since \(1N = nN\), computing \(N \cdot g^{-1}N\) with the two representatives gives \(g^{-1}N = ng^{-1}N\). So \(ng^{-1} = g^{-1}n_1\) for some \(n_1 \in N\), and multiplying on the left by \(g\) gives \(gng^{-1} = n_1 \in N\).</p>
<p><span class="step">(2).</span> Associativity comes from \(G\): \((uN \cdot vN) \cdot wN = ((uv)w)N = (u(vw))N = uN \cdot (vN \cdot wN)\). Also \(1N \cdot gN = gN = gN \cdot 1N\) and \(gN \cdot g^{-1}N = 1N = g^{-1}N \cdot gN\).</p>` },
    { k: 'def', t: 'Conjugate; normalize; normal subgroup', h: String.raw`
<p>The element \(gng^{-1}\) is called the <b>conjugate</b> of \(n \in N\) by \(g\). The set \(gNg^{-1} = \{gng^{-1} : n \in N\}\) is called the <b>conjugate</b> of \(N\) by \(g\). The element \(g\) is said to <b>normalize</b> \(N\) if \(gNg^{-1} = N\). A subgroup \(N\) of a group \(G\) is called <b>normal</b> if every element of \(G\) normalizes \(N\), that is, if \(gNg^{-1} = N\) for all \(g \in G\). If \(N\) is a normal subgroup of \(G\) we write \(N \nsub G\).</p>` },
    { k: 'thm', n: 'Theorem 6', t: 'Five equivalent descriptions of a normal subgroup', h: String.raw`
<p>Let \(N\) be a subgroup of the group \(G\). The following are equivalent:</p>
<ol>
<li>\(N \nsub G\);</li>
<li>\(N_G(N) = G\) (where \(N_G(N)\) is the normalizer of \(N\) in \(G\));</li>
<li>\(gN = Ng\) for all \(g \in G\);</li>
<li>the operation on left cosets of \(N\) in \(G\) described in Proposition 5 makes the set of left cosets into a group;</li>
<li>\(gNg^{-1} \subseteq N\) for all \(g \in G\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p>The substantial equivalence, (4) with (5), is Proposition 5. The book leaves the rest as exercises; they are short.</p>
<p><span class="step">(1) and (2).</span> By definition \(N_G(N) = \{g \in G : gNg^{-1} = N\}\), so \(N_G(N) = G\) says every \(g\) normalizes \(N\).</p>
<p><span class="step">(1) and (3).</span> Multiplying the set equality \(gNg^{-1} = N\) on the right by \(g\) gives \(gN = Ng\); multiplying \(gN = Ng\) on the right by \(g^{-1}\) gives it back.</p>
<p><span class="step">(1) and (5).</span> (1) clearly implies (5). Conversely, apply (5) to \(g^{-1}\): \(g^{-1}Ng \subseteq N\). Conjugating by \(g\) gives \(N \subseteq gNg^{-1}\), and with (5) for \(g\) we get \(gNg^{-1} = N\).</p>` },
    { k: 'rem', t: 'Checking normality with less work', h: String.raw`
<p>One rarely computes all conjugates \(gng^{-1}\). The book lists these reductions (the proofs are exercises there).</p>
<ul>
<li>The elements of \(N\) always normalize \(N\); only elements outside \(N\) need checking.</li>
<li>If \(N = \gen{S}\), it suffices that \(gsg^{-1} \in N\) for all \(g \in G\) and \(s \in S\). Reason: conjugation by \(g\) respects products and inverses, so the conjugate of a word in \(S\) is a word in conjugates of elements of \(S\). This gives \(gNg^{-1} \subseteq N\) for all \(g\), which is Theorem 6(5).</li>
<li>If \(G = \gen{T}\), it suffices that each \(t \in T\) <em>normalizes</em> \(N\), that is \(tNt^{-1} = N\), because \(N_G(N)\) is a subgroup.</li>
<li>If \(N = \gen{S}\) is <em>finite</em> and \(G = \gen{T}\), it suffices that \(tst^{-1} \in N\) for all \(t \in T\), \(s \in S\). Reason: this gives \(tNt^{-1} \subseteq N\), and two finite sets of the same size, one inside the other, are equal. For infinite \(N\) the inclusion \(tNt^{-1} \subseteq N\) can be proper, and then \(t^{-1}\) fails to carry \(N\) into \(N\).</li>
<li>Often one can show \(N_G(N) = G\) by a structural argument, for instance by counting (see <a href="#s3-2">§3.2</a>).</li>
</ul>` },
    { k: 'prop', n: 'Proposition 7', t: 'Normal subgroups are exactly the kernels', h: String.raw`
<p>A subgroup \(N\) of the group \(G\) is normal if and only if it is the kernel of some homomorphism.</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Kernels are normal.</span> If \(N = \ker\varphi\), then by Proposition 2 the left coset \(gN\) and the right coset \(Ng\) are both the fiber of \(\varphi\) containing \(g\). So \(gN = Ng\) for all \(g\), and \(N \nsub G\) by Theorem 6(3).</p>
<p><span class="step">Normal subgroups are kernels.</span> Let \(N \nsub G\). By Theorem 6(4), \(G/N\) is a group under \(uN \cdot vN = (uv)N\). Define \(\pi : G \to G/N\) by \(\pi(g) = gN\). Then \(\pi(g_1g_2) = (g_1g_2)N = g_1N \cdot g_2N = \pi(g_1)\pi(g_2)\), so \(\pi\) is a homomorphism. Its kernel is</p>
\[ \ker\pi = \{g \in G : gN = 1N\} = \{g \in G : g \in N\} = N, \]
<p>using Proposition 4 for the middle equality.</p>` },
    { k: 'def', t: 'Natural projection; complete preimage', h: String.raw`
<p>Let \(N \nsub G\). The homomorphism \(\pi : G \to G/N\) defined by \(\pi(g) = gN\) is called the <b>natural projection</b> (homomorphism) of \(G\) onto \(G/N\). If \(\ol{H} \le G/N\) is a subgroup of \(G/N\), the <b>complete preimage</b> of \(\ol{H}\) in \(G\) is the preimage \(\pi^{-1}(\ol{H}) = \{g \in G : gN \in \ol{H}\}\).</p>
<p>The complete preimage is a subgroup of \(G\) (if \(\pi(x), \pi(y) \in \ol{H}\), then \(\pi(xy^{-1}) = \pi(x)\pi(y)^{-1} \in \ol{H}\)), and it contains \(N\), the preimage of the identity. It is the union of all the cosets that belong to \(\ol{H}\), not a choice of one representative from each. For example, the complete preimage of \(\{\bar 0, \bar 3\} \le \Z/6\Z\) in \(\Z\) is \(6\Z \cup (3 + 6\Z) = 3\Z\).</p>` },
    { k: 'ex', t: 'Normal subgroups: trivial, abelian, cyclic, central', h: String.raw`
<p>(1) The subgroups \(1\) and \(G\) are always normal in \(G\), with \(G/1 \cong G\) and \(G/G \cong 1\).</p>
<p>(2) If \(G\) is abelian, every subgroup \(N\) is normal, because \(gng^{-1} = n \in N\). The subgroups of \(\Z\) are \(n\Z\) (\(n \ge 0\)), and \(\Z/n\Z\) is cyclic, generated by \(\bar 1 = 1 + n\Z\).</p>
<p>Let \(G = Z_k = \gen{x}\) and \(N \le G\). Then \(N = \gen{x^d}\), where \(d\) is the least positive integer with \(x^d \in N\). Since \(x^aN = (xN)^a\),</p>
\[ G/N = \{x^aN : a \in \Z\} = \gen{xN}, \]
<p>so <b>quotients of cyclic groups are cyclic</b>, generated by the image of a generator. The order of \(xN\) in \(G/N\) is the least positive \(d\) with \(x^d \in N\), and \(d = |G|/|N|\), so \(|G/N| = |G|/|N|\) here. (For arbitrary finite groups this is in <a href="#s3-2">§3.2</a>.)</p>
<p>(3) If \(N \le Z(G)\), then \(gng^{-1} = n\) for all \(g\) and \(n\), so \(N \nsub G\). In particular \(Z(G) \nsub G\). The subgroup \(\gen{-1}\) of \(Q_8\) is its center, which gives a second proof that it is normal.</p>` },
    { k: 'ex', t: String.raw`\(D_8/Z(D_8) \cong V_4\)`, h: String.raw`
<p>Let \(G = D_8\) and \(Z = \gen{r^2} = Z(D_8)\). Each coset \(gZ\) is the pair \(\{g, gr^2\}\), and there are four of them:</p>
\[ \ol{1} = \{1, r^2\}, \qquad \ol{r} = \{r, r^3\}, \qquad \ol{s} = \{s, sr^2\}, \qquad \ol{rs} = \{rs, r^3s\}. \]
<p>A group of order \(4\) is isomorphic to \(Z_4\) or to \(V_4\) (the classification is an exercise in §2.5). Here \(\ol{r}^{\,2} = \ol{r^2} = \ol{1}\), \(\ol{s}^{\,2} = \ol{s^2} = \ol{1}\), and \((\ol{rs})^2 = \ol{(rs)^2} = \ol{1}\) because \((rs)^2 = r(srs) = rr^{-1} = 1\). Every nonidentity element of \(G/Z\) has order \(2\), so \(G/Z\) is not cyclic, and \(D_8/Z(D_8) \cong V_4\).</p>
<p>Note the difference between \(r^2 = 1\), which is false in \(D_8\), and \(\ol{r}^{\,2} = \ol{1}\), which is true in the quotient.</p>` }
  ]);
})();
