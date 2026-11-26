/* §4.2 Groups Acting on Themselves by Left Multiplication—Cayley's Theorem */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c4', {
    id: 's4-2', num: '4.2', title: 'Groups Acting on Themselves by Left Multiplication—Cayley’s Theorem', page: 118,
    blurb: 'Left multiplication on elements embeds a group in a symmetric group; on the cosets of a subgroup it produces normal subgroups.',
    html: String.raw`
<p class="lede">Let \(G\) act by left multiplication, first on its own elements and then on the left cosets of a subgroup \(H\). The first action shows that every group is a group of permutations (Cayley's Theorem). The second gives a homomorphism \(G \to S_m\), \(m = |G : H|\), whose kernel lies inside \(H\), and that is one of the best tools for finding normal subgroups.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: every row of the group table is a permutation">
<p>The row of \(g\) in the multiplication table lists \(gg_1, gg_2, \dots, gg_n\), and by cancellation it contains every element exactly once (<a href="#s1-1">§1.1</a>). So \(g\) rearranges the elements of \(G\). Sending each \(g\) to its row turns \(G\) into \(n\) permutations of \(n\) objects; associativity says that the row of \(gh\) is "the row of \(h\), then the row of \(g\)." Nothing is lost, because different elements have different rows (compare the entries in the column of \(1\)). That is Cayley's Theorem.</p>
<p>Now blur the picture. The left cosets of a subgroup \(H\) are \(m = |G : H|\) blocks that tile \(G\), and multiplying on the left by \(g\) carries blocks to blocks: \(aH \mapsto gaH\). This is a coarser image of \(G\), inside the much smaller group \(S_m\). Some of \(G\) may become invisible (the kernel), but what is invisible is a normal subgroup contained in \(H\).</p>
</div>

<h2>Left multiplication on the elements</h2>
<p>\(G\) acts on the set \(A = G\) by \(g \cdot a = ga\). If \(G = \{g_1, \dots, g_n\}\) and we label \(g_i\) by \(i\), the permutation of \(g\) is given by \(\sigma_g(i) = j\) if and only if \(gg_i = g_j\).</p>
<div class="eg" data-label="Example: the Klein 4-group as permutations">
<p>Label the elements \(1, a, b, c\) of \(V_4\) by \(1, 2, 3, 4\). Left multiplication by \(a\) swaps \(1\) with \(a\) and \(b\) with \(c\), so \(\sigma_a = (1\,2)(3\,4)\). Likewise \(\sigma_b = (1\,3)(2\,4)\) and \(\sigma_c = (1\,4)(2\,3)\). The product \((1\,2)(3\,4) \cdot (1\,3)(2\,4) = (1\,4)(2\,3)\) is \(\sigma_{ab} = \sigma_c\), as it must be.</p>
</div>
<div class="thm" data-label="Corollary 4 (Cayley's Theorem)">
<p>Every group is isomorphic to a subgroup of some symmetric group. If \(G\) is a group of order \(n\), then \(G\) is isomorphic to a subgroup of \(S_n\).</p>
</div>
<div class="idea" data-label="Why it is true, and what it is worth">
<p>If \(ga = a\) for even one \(a\), then \(g = 1\) by cancellation. So the action is faithful, and \(g \mapsto \sigma_g\) is an injective homomorphism \(G \to S_G\). It is called the <b>left regular representation</b>. It is also transitive with trivial stabilizers: one orbit of size \(|G|/1\).</p>
<p>Cayley's Theorem says the abstract definition of a group describes nothing more general than the groups of permutations from which the subject grew. As a tool it is weak, because \(S_n\) is enormous: a group of order \(8\) is placed inside a group of order \(40320\). The useful move is to act on a <em>smaller</em> set.</p>
</div>

<h2>Left multiplication on cosets</h2>
<div class="def" data-label="Definition: the action on left cosets">
<p>Let \(H \le G\) and let \(A\) be the set of left cosets of \(H\) in \(G\). Then \(G\) acts on \(A\) by \(g \cdot aH = gaH\). If \(|G : H| = m\), labeling the cosets gives a homomorphism \(\pi_H : G \to S_m\).</p>
</div>
<div class="warn" data-label="Pitfall: this needs no normality">
<p>The rule \(g \cdot aH = gaH\) is well defined for <em>every</em> subgroup: if \(aH = bH\) then \(a = bh\) with \(h \in H\), so \(gaH = gbhH = gbH\). Here a group element moves a coset. Multiplying two cosets together to form the group \(G/H\) is a different construction, and only that one requires \(H \nsub G\).</p>
</div>
<div class="thm" data-label="Theorem 3">
<p>Let \(H \le G\), let \(G\) act by left multiplication on the set \(A\) of left cosets of \(H\), and let \(\pi_H\) be the associated permutation representation. Then</p>
<ol>
<li>\(G\) acts transitively on \(A\);</li>
<li>the stabilizer in \(G\) of the point \(1H \in A\) is the subgroup \(H\);</li>
<li>the kernel of the action is \(\ker\pi_H = \bigcap_{x \in G} xHx^{-1}\), and it is the largest normal subgroup of \(G\) contained in \(H\).</li>
</ol>
</div>
<div class="idea" data-label="How to read Theorem 3">
<p>To fix the block \(H\) you must lie in \(H\). To fix the block \(xH\) you need \(gxH = xH\), that is, \(x^{-1}gx \in H\), that is, \(g \in xHx^{-1}\). To fix <em>every</em> block you must lie in every conjugate of \(H\). That intersection is normal (it is a kernel), it sits inside \(H\) (take \(x = 1\)), and any normal \(N \le H\) satisfies \(N = xNx^{-1} \le xHx^{-1}\) for all \(x\), so it sits inside the intersection.</p>
<p>Two extremes: if \(H \nsub G\) the kernel is \(H\) itself and the action is \(G/H\) multiplying on itself; if \(H\) contains no nontrivial normal subgroup of \(G\), the action is faithful and \(G\) embeds in \(S_m\). The bijection \(g \cdot a \leftrightarrow gG_a\) of <a href="#s4-1/i-proposition-2">Proposition 2</a> shows that every transitive action is of this kind, with \(H\) the stabilizer of a point.</p>
</div>
<div class="eg" data-label="Example: the square again">
<p>In \(D_8\) take \(H = \gen{s}\) and label the cosets \(H, rH, r^2H, r^3H\) by \(1, 2, 3, 4\). Then \(\sigma_r = (1\,2\,3\,4)\). Since \(sr^i = r^{-i}s\), we get \(s \cdot r^iH = r^{-i}H\), so \(\sigma_s = (2\,4)\). The conjugates of \(H\) are \(\gen{s}\) and \(\gen{sr^2}\), which meet in \(1\), so the action is faithful: \(D_8\) embeds in \(S_4\), not just in \(S_8\). These are the same permutations as for the action on the vertices in <a href="#s4-1">§4.1</a>, because \(\gen{s}\) is the stabilizer of a vertex.</p>
</div>

<h2>Producing normal subgroups</h2>
<div class="thm" data-label="Corollary 5">
<p>If \(G\) is a finite group of order \(n\) and \(p\) is the smallest prime dividing \(|G|\), then any subgroup of index \(p\) is normal.</p>
</div>
<div class="idea" data-label="Why it is true">
<p>Let \(H\) have index \(p\) and let \(K\) be the kernel of the action on its \(p\) cosets, so \(K \le H\). The quotient \(G/K\) is isomorphic to a subgroup of \(S_p\), so \(|G : K| = p \cdot |H : K|\) divides \(p!\), and \(k = |H : K|\) divides \((p-1)!\). Every prime factor of \(k\) is therefore less than \(p\). But \(k\) divides \(|G|\), whose prime factors are all at least \(p\). So \(k = 1\) and \(H = K\) is normal. For \(p = 2\) this is the familiar fact that index \(2\) subgroups are normal.</p>
<p>The corollary does not say such a subgroup exists: \(A_4\) has no subgroup of index \(2\). And the hypothesis matters: \(\gen{(1\,2)}\) has index \(3\) in \(S_3\) and is not normal, since \(3\) is not the smallest prime dividing \(6\).</p>
</div>
<div class="idea" data-label="The method to remember">
<p>A subgroup \(H\) of index \(m\) gives \(G \to S_m\) with kernel \(K \le H\). If \(|G|\) does not divide \(m!\), the map cannot be injective, so \(K \ne 1\) is a normal subgroup of \(G\) inside \(H\). Example: \(D_8 \le S_4\) has index \(3\), and \(24\) does not divide \(3! = 6\). The kernel is a normal subgroup of \(S_4\) inside \(D_8\) of order at least \(4\). It is not \(D_8\), which is not normal, so it has order \(4\); the only normal subgroup of \(S_4\) of order \(4\) is \(V_4 = \{1, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}\), and so \(S_4/V_4 \cong S_3\). Turned around: a simple group of order \(60\) has no subgroup of index less than \(5\), a fact used in <a href="#s4-5/i-proposition-23">§4.5</a>.</p>
</div>

<h2>See it</h2>
<p>Click an element of the table: its row, read as a permutation of the group, is the permutation \(\sigma_g\) of Cayley's Theorem. Notice that all the cycles of \(\sigma_g\) have the same length, the order of \(g\), and that no element other than the identity fixes anything. Then switch to \(S_3\) or \(D_8\) to see a nonabelian group as permutations of its own elements.</p>
<div class="demo" data-demo="table" data-group="V4"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>In the left regular representation of \(\Z/4\Z\), with \(\bar 0, \bar 1, \bar 2, \bar 3\) labeled \(1, 2, 3, 4\), what are the permutations of \(\bar 1\) and \(\bar 2\)?</summary><div class="sol">
<p>Adding \(\bar 1\) sends \(\bar 0 \to \bar 1 \to \bar 2 \to \bar 3 \to \bar 0\), so \(\sigma_{\bar 1} = (1\,2\,3\,4)\). Adding \(\bar 2\) gives \(\sigma_{\bar 2} = (1\,3)(2\,4)\), which is \(\sigma_{\bar 1}^2\). In a regular representation an element of order \(d\) always becomes a product of \(|G|/d\) disjoint \(d\)-cycles: the cycles are the right cosets of \(\gen{g}\).</p>
</div></details>
<details class="ex"><summary>\(S_3\) acts on the three left cosets of \(H = \gen{(1\,2)}\). What is the kernel, and what does the action give?</summary><div class="sol">
<p>The conjugates of \(H\) are \(\gen{(1\,2)}\), \(\gen{(1\,3)}\) and \(\gen{(2\,3)}\), and their intersection is \(1\). So the action is faithful and \(\pi_H : S_3 \to S_3\) is an injective map between groups of order \(6\), hence an isomorphism. The cosets of \(H\) are just the points \(1, 2, 3\) in disguise (\(H\) is the stabilizer of \(3\)).</p>
</div></details>
<details class="ex"><summary>Let \(|G| = 2k\) with \(k\) odd. Use the regular representation to show that \(G\) has a normal subgroup of index \(2\).</summary><div class="sol">
<p>By <a href="#s3-2/i-theorem-11">Cauchy's Theorem</a> there is an element \(x\) of order \(2\). In the regular representation \(\sigma_x\) has no fixed points and squares to the identity, so it is a product of \(k\) disjoint transpositions, an odd permutation because \(k\) is odd. So the image of \(G\) in \(S_{2k}\) is not contained in \(A_{2k}\), and the elements of \(G\) that map to even permutations form a subgroup of index \(2\). In particular no group of order \(2k\) with \(k \gt 1\) odd is simple.</p>
</div></details>
<details class="ex"><summary>Why can a simple group of order \(60\) not have a subgroup of index \(2\), \(3\) or \(4\)?</summary><div class="sol">
<p>A subgroup \(H\) of index \(m\) gives \(\pi_H : G \to S_m\) with kernel inside \(H\), so the kernel is a proper normal subgroup, hence trivial by simplicity. Then \(G\) embeds in \(S_m\) and \(60\) divides \(m!\). But \(2! = 2\), \(3! = 6\) and \(4! = 24\) are not multiples of \(60\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>A subgroup \(H\) of index \(m\) is the same thing as a transitive action on \(m\) points with point stabilizer \(H\). It gives a homomorphism \(G \to S_m\) with kernel \(\bigcap_x xHx^{-1}\), the largest normal subgroup of \(G\) inside \(H\). Take \(H = 1\) for Cayley's Theorem; take \(H\) of small index and compare \(|G|\) with \(m!\) to force a normal subgroup.</p>
</div>`
  });

  DF.detail('s4-2', [
    { k: 'def', t: 'Left multiplication of a group on itself', h: String.raw`
<p>Let \(G\) be any group and let \(A = G\). Then \(G\) acts on itself by <b>left multiplication</b>: \(g \cdot a = ga\) for \(g \in G\), \(a \in G\). The axioms hold because \(1a = a\) and \((g_1g_2)a = g_1(g_2a)\). When \(G\) is written additively the action is \(g \cdot a = g + a\), called <b>left translation</b>.</p>
<p>If \(G = \{g_1, g_2, \dots, g_n\}\) is finite, label \(g_i\) by \(i\). The permutation \(\sigma_g\) of the indices is then described by</p>
\[ \sigma_g(i) = j \quad \text{if and only if} \quad gg_i = g_j . \]
<p>A different labeling of the elements gives a different description of \(\sigma_g\) as a permutation of \(\{1, \dots, n\}\).</p>` },
    { k: 'ex', t: 'The Klein 4-group under left multiplication', h: String.raw`
<p>Let \(G = \{1, a, b, c\}\) be the Klein 4-group and label \(1, a, b, c\) with \(1, 2, 3, 4\). Since \(a \cdot 1 = a\), \(a \cdot a = 1\), \(a \cdot b = c\), \(a \cdot c = b\), we get \(\sigma_a = (1\,2)(3\,4)\). Similarly</p>
\[ a \mapsto \sigma_a = (1\,2)(3\,4), \qquad b \mapsto \sigma_b = (1\,3)(2\,4), \qquad c \mapsto \sigma_c = (1\,4)(2\,3) . \]
<p>This is an isomorphism of \(V_4\) with the subgroup \(\gen{(1\,2)(3\,4), (1\,3)(2\,4)}\) of \(S_4\).</p>` },
    { k: 'def', t: 'Left multiplication on the left cosets of a subgroup', h: String.raw`
<p>Let \(H\) be any subgroup of \(G\) and let \(A\) be the set of all left cosets of \(H\) in \(G\). Define</p>
\[ g \cdot aH = gaH \qquad \text{for all } g \in G,\ aH \in A . \]
<p>This is an action of \(G\) on \(A\). It is well defined: if \(aH = bH\) then \(a = bh\) for some \(h \in H\) and \(gaH = gbhH = gbH\). No normality of \(H\) is needed. When \(H = 1\) the cosets are the elements of \(G\) and this is the action of \(G\) on itself.</p>
<p>If \(H\) has finite index \(m\) and the distinct cosets \(a_1H, \dots, a_mH\) are labeled \(1, \dots, m\), then \(\sigma_g(i) = j\) if and only if \(ga_iH = a_jH\).</p>` },
    { k: 'ex', t: String.raw`\(D_8\) on the left cosets of \(\gen{s}\)`, h: String.raw`
<p>Let \(G = D_8\) and \(H = \gen{s}\). Label the distinct left cosets \(1H, rH, r^2H, r^3H\) with \(1, 2, 3, 4\). Then</p>
\[ s \cdot 1H = 1H, \quad s \cdot rH = r^3H, \quad s \cdot r^2H = r^2H, \quad s \cdot r^3H = rH , \]
<p>so \(\sigma_s = (2\,4)\), and \(r \cdot r^iH = r^{i+1}H\) gives \(\sigma_r = (1\,2\,3\,4)\). Because the representation is a homomorphism, the permutation of any other element follows from these two: for example \(\sigma_{sr^2} = \sigma_s\sigma_r^2 = (2\,4)(1\,3)(2\,4) = (1\,3)\).</p>` },
    { k: 'thm', n: 'Theorem 3', t: 'The action on cosets: transitive, stabilizer H, kernel the largest normal subgroup inside H', h: String.raw`
<p>Let \(G\) be a group, let \(H\) be a subgroup of \(G\) and let \(G\) act by left multiplication on the set \(A\) of left cosets of \(H\) in \(G\). Let \(\pi_H\) be the associated permutation representation afforded by this action. Then</p>
<ol>
<li>\(G\) acts transitively on \(A\);</li>
<li>the stabilizer in \(G\) of the point \(1H \in A\) is the subgroup \(H\);</li>
<li>the kernel of the action (i.e., the kernel of \(\pi_H\)) is \(\bigcap_{x \in G} xHx^{-1}\), and \(\ker\pi_H\) is the largest normal subgroup of \(G\) contained in \(H\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p><span class="step">(1)</span> Given cosets \(aH\) and \(bH\), the element \(g = ba^{-1}\) satisfies \(g \cdot aH = bH\).</p>
<p><span class="step">(2)</span> \(g \cdot 1H = 1H\) means \(gH = H\), which holds if and only if \(g \in H\).</p>
<p><span class="step">(3)</span> By definition,</p>
\[ \begin{aligned} \ker\pi_H &= \{g \in G : gxH = xH \text{ for all } x \in G\} \\ &= \{g \in G : (x^{-1}gx)H = H \text{ for all } x \in G\} \\ &= \{g \in G : x^{-1}gx \in H \text{ for all } x \in G\} \\ &= \{g \in G : g \in xHx^{-1} \text{ for all } x \in G\} = \bigcap_{x \in G} xHx^{-1} . \end{aligned} \]
<p>As a kernel, \(\ker\pi_H \nsub G\), and \(\ker\pi_H \le H\) (the term \(x = 1\)). If \(N\) is any normal subgroup of \(G\) contained in \(H\), then \(N = xNx^{-1} \le xHx^{-1}\) for all \(x \in G\), so \(N \le \bigcap_{x} xHx^{-1} = \ker\pi_H\). Hence \(\ker\pi_H\) is the largest normal subgroup of \(G\) contained in \(H\).</p>` },
    { k: 'cor', n: 'Corollary 4', t: 'Cayley’s Theorem', h: String.raw`
<p>Every group is isomorphic to a subgroup of some symmetric group. If \(G\) is a group of order \(n\), then \(G\) is isomorphic to a subgroup of \(S_n\).</p>`, pl: 'Proof', p: String.raw`
<p>Apply Theorem 3 with \(H = 1\), identifying the cosets of the identity subgroup with the elements of \(G\). This gives a homomorphism \(G \to S_G\) whose kernel is contained in \(H = 1\). So \(G\) is isomorphic to its image in \(S_G\). If \(|G| = n\), a labeling of the elements identifies \(S_G\) with \(S_n\).</p>` },
    { k: 'def', t: 'Left regular representation', h: String.raw`
<p>The permutation representation afforded by left multiplication on the elements of \(G\) (the cosets of \(H = 1\)) is called the <b>left regular representation</b> of \(G\). It is faithful and transitive, and every point stabilizer is trivial.</p>` },
    { k: 'rem', t: 'What Cayley’s Theorem says and does not say', h: String.raw`
<p>\(G\) is isomorphic to a <em>subgroup</em> of a symmetric group, not to a full symmetric group: \(V_4 \cong \gen{(1\,2)(3\,4), (1\,3)(2\,4)} \le S_4\). Since subgroups of symmetric groups are called permutation groups, the theorem says every group is isomorphic to a permutation group.</p>
<p>Studying all groups of order \(n\) as subgroups of \(S_n\) is not practical, since \(S_n\) is so much larger. Historically finite groups were first studied as subgroups of \(S_n\), so Cayley's Theorem shows the historical notion of a group and the axiomatic one agree. The axiomatic approach has the advantage that a group is not tied to one particular symmetric group ("coordinate free").</p>` },
    { k: 'cor', n: 'Corollary 5', t: 'A subgroup whose index is the smallest prime divisor is normal', h: String.raw`
<p>If \(G\) is a finite group of order \(n\) and \(p\) is the smallest prime dividing \(|G|\), then any subgroup of index \(p\) is normal.</p>
<p><em>Remark.</em> A group of order \(n\) need not have a subgroup of index \(p\): \(A_4\) has no subgroup of index \(2\).</p>`, pl: 'Proof', p: String.raw`
<p>Suppose \(H \le G\) and \(|G : H| = p\). Let \(\pi_H\) be the permutation representation afforded by multiplication on the left cosets of \(H\), let \(K = \ker\pi_H\) and let \(|H : K| = k\). Then \(|G : K| = |G : H|\,|H : K| = pk\). Since \(H\) has \(p\) left cosets, \(G/K\) is isomorphic to a subgroup of \(S_p\) by the First Isomorphism Theorem, so by Lagrange's Theorem \(pk\) divides \(p!\). Thus \(k\) divides \((p-1)!\).</p>
<p>All prime divisors of \((p-1)!\) are less than \(p\). But \(k\) divides \(|G|\), and by the minimality of \(p\) every prime divisor of \(k\) is at least \(p\). So \(k = 1\), that is, \(H = K \nsub G\).</p>` }
  ]);
})();
