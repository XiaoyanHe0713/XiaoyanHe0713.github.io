/* §3.2 More on Cosets and Lagrange's Theorem */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c3', {
    id: 's3-2', num: '3.2', title: 'More on Cosets and Lagrange’s Theorem', page: 89,
    blurb: 'Counting cosets: the order of a subgroup divides the order of the group, what that does and does not imply, and products HK.',
    html: String.raw`
<p class="lede">The cosets of a subgroup \(H\) are disjoint copies of \(H\) that fill \(G\). Counting them gives Lagrange's Theorem, \(|H|\) divides \(|G|\), which needs no normality and is the most used fact about finite groups. The rest of the section tests how far counting goes: which converses of Lagrange hold, and when the product \(HK\) of two subgroups is again a subgroup.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: identical tiles force divisibility">
<p>Left multiplication by \(g\) is a bijection of \(G\) onto itself that carries \(H\) onto \(gH\). So every left coset has exactly \(|H|\) elements, and by <a href="#s3-1/i-proposition-4">Proposition 4</a> the cosets cover \(G\) without overlapping. A floor covered by identical tiles has area (number of tiles) \(\times\) (area of one tile):</p>
\[ |G| = |G : H| \cdot |H|. \]
<p>Nothing here multiplies two cosets together, which is why \(H\) does not have to be normal. Normality is what makes the set of tiles a <em>group</em>. Counting the tiles only needs a subgroup.</p>
</div>

<h2>Lagrange's Theorem</h2>
<div class="thm" data-label="Theorem 8 (Lagrange's Theorem)">
<p>If \(G\) is a finite group and \(H\) is a subgroup of \(G\), then \(|H|\) divides \(|G|\), and the number of left cosets of \(H\) in \(G\) equals \(|G|/|H|\).</p>
</div>
<div class="def" data-label="Definition: index">
<p>For any group \(G\), possibly infinite, and \(H \le G\), the number of left cosets of \(H\) in \(G\) is the <b>index</b> of \(H\) in \(G\), written \(|G : H|\). For finite \(G\), \(|G : H| = |G|/|H|\). If moreover \(H \nsub G\), then \(|G/H| = |G : H|\).</p>
</div>
<div class="thm" data-label="Corollaries 9 and 10">
<p>If \(G\) is a finite group and \(x \in G\), then \(|x|\) divides \(|G|\); in particular \(x^{|G|} = 1\). A group of prime order \(p\) is cyclic, hence isomorphic to \(Z_p\).</p>
</div>
<div class="idea" data-label="How Lagrange is used: structure questions become arithmetic">
<ul>
<li><b>Element orders.</b> In a group of order \(15\) every element has order \(1, 3, 5\) or \(15\). Applied to \((\Z/p\Z)^\times\), a group of order \(p - 1\), Corollary 9 says \(a^{p-1} \equiv 1 \pmod p\) whenever \(p \nmid a\). That is Fermat's little theorem.</li>
<li><b>Squeezing a subgroup.</b> If \(H \le M \le G\), then \(|M|\) is a multiple of \(|H|\) and a divisor of \(|G|\). For \(H = \gen{(1\ 2\ 3)}\) in \(S_3\), the normalizer \(N_{S_3}(H)\) has order \(3\) or \(6\). One computation, \((1\ 2)(1\ 2\ 3)(1\ 2)^{-1} = (1\ 3\ 2) \in H\), puts an element from outside \(H\) into the normalizer. So the normalizer is all of \(S_3\), and \(H \nsub S_3\).</li>
<li><b>Intersections.</b> \(H \cap K\) is a subgroup of both \(H\) and \(K\), so its order divides both orders. Subgroups of coprime orders meet only in the identity.</li>
</ul>
</div>
<div class="warn" data-label="Pitfall: the index is not a quotient of cardinalities">
<p>The index is defined by counting cosets, and that makes sense in infinite groups: \(n\Z\) has index \(n\) in \(\Z\) although both are infinite, while \(\{0\}\) has infinite index. The formula \(|G|/|H|\) is a theorem about finite groups, not the definition.</p>
</div>

<h2>Index two, and normality along a chain</h2>
<div class="thm" data-label="Index 2 implies normal (the book's Example 2)">
<p>If \(H \le G\) and \(|G : H| = 2\), then \(H \nsub G\) and \(G/H \cong Z_2\). The group \(G\) may be infinite.</p>
</div>
<div class="idea" data-label="Why it is true: with two tiles there is no choice">
<p>One left coset is \(H\). The only other one must be everything else, \(G \setminus H\). The same holds for right cosets. So for \(g \notin H\) we get \(gH = G \setminus H = Hg\), and for \(g \in H\) we get \(gH = H = Hg\). The left tiling and the right tiling agree, and that is normality.</p>
<p>With index \(3\) the argument dies. The complement of \(H\) is cut into two tiles, and left and right multiplication may cut it differently: for \(H = \gen{(1\ 2)}\) in \(S_3\), \((1\ 3)H = \{(1\ 3), (1\ 2\ 3)\}\) but \(H(1\ 3) = \{(1\ 3), (1\ 3\ 2)\}\).</p>
</div>
<div class="eg" data-label="Example: normality is not transitive">
<p>In \(D_8\) consider \(\gen{s} \le \gen{s, r^2} \le D_8\), of orders \(2, 4, 8\). Each has index \(2\) in the next, so \(\gen{s} \nsub \gen{s, r^2} \nsub D_8\). But \(rsr^{-1} = sr^2 \notin \gen{s}\), so \(\gen{s}\) is not normal in \(D_8\). "Normal in" does not pass up a chain, which is why <a href="#s3-4">§3.4</a> is careful to ask only that each term of a series be normal in the next.</p>
</div>

<h2>Where Lagrange stops</h2>
<div class="eg" data-label="Example: the converse of Lagrange is false">
<p>Let \(A\) be the group of rotations of a regular tetrahedron, a group of order \(12\) (it is \(A_4\), see <a href="#s3-5">§3.5</a>). It has no subgroup of order \(6\). Such an \(H\) would have index \(2\), so \(H \nsub A\) and \(A/H \cong Z_2\). Then \((gH)^2 = H\), that is \(g^2 \in H\), for every \(g \in A\). If \(g\) has order \(3\), then \(g = g^4 = (g^2)^2 \in H\). But \(A\) has eight elements of order \(3\) (two rotations about each of the four axes through a vertex), too many for a group with six elements.</p>
</div>
<div class="thm" data-label="Theorems 11 and 12 (Cauchy; Sylow)">
<p>Let \(G\) be a finite group and \(p\) a prime. If \(p\) divides \(|G|\), then \(G\) has an element of order \(p\). If \(|G| = p^\alpha m\) with \(p \nmid m\), then \(G\) has a subgroup of order \(p^\alpha\).</p>
</div>
<div class="idea" data-label="What divisibility does and does not give">
<p>Lagrange is a <em>necessary</em> condition. It rules orders out and never produces a subgroup; existence needs other tools. What is guaranteed in every finite group: an element of each prime order dividing \(|G|\) (Cauchy) and a subgroup of each maximal prime-power order (Sylow). Both are stated here and proved in Chapter 4 (Sylow's Theorem is <a href="#s4-5">§4.5</a>); the abelian case of Cauchy is proved in <a href="#s3-4">§3.4</a>. In a finite abelian group there is a subgroup of every order dividing \(|G|\). In general there is not: order \(6\) in a group of order \(12\) can fail.</p>
</div>

<h2>Products of subgroups</h2>
<div class="def" data-label="Definition: the product HK">
<p>For subgroups \(H\) and \(K\) of a group, \(HK = \{hk : h \in H,\ k \in K\}\). This is a set. It contains \(H\) and \(K\), and it need not be a subgroup.</p>
</div>
<div class="thm" data-label="Proposition 13">
<p>If \(H\) and \(K\) are finite subgroups of a group, then</p>
\[ |HK| = \frac{|H|\,|K|}{|H \cap K|}. \]
</div>
<div class="idea" data-label="Why it is true: every product is counted the same number of times">
<p>There are \(|H|\,|K|\) pairs \((h, k)\). Two pairs give the same product exactly when they differ by an element \(t\) of the intersection slipped across the middle: \(hk = (ht)(t^{-1}k)\) with \(t \in H \cap K\). So each element of \(HK\) comes from exactly \(|H \cap K|\) pairs. The book says the same thing with cosets: \(HK\) is a union of left cosets \(hK\), and the number of different ones is \(|H : H \cap K|\).</p>
</div>
<div class="thm" data-label="Proposition 14 and Corollary 15">
<p>For subgroups \(H\) and \(K\) of \(G\), the set \(HK\) is a subgroup if and only if \(HK = KH\). This holds whenever \(H \le N_G(K)\), and in particular whenever \(K \nsub G\).</p>
</div>
<div class="idea" data-label="What HK = KH buys you">
<p>To multiply \(h_1k_1\) by \(h_2k_2\) you must bring the middle pair \(k_1h_2\) back into the order "\(H\) first, \(K\) second". The equality \(HK = KH\) says precisely that this can always be done: \(k_1h_2 = h'k'\) for some \(h' \in H\), \(k' \in K\). If \(H\) normalizes \(K\) the swap is explicit: \(kh = h\,(h^{-1}kh)\) with \(h^{-1}kh \in K\).</p>
</div>
<div class="eg" data-label="Example: a product that is not a subgroup">
<p>In \(S_3\) let \(H = \gen{(1\ 2)}\) and \(K = \gen{(2\ 3)}\). Then \(H \cap K = 1\), so \(|HK| = 4\), and \(4 \nmid 6\): the set \(HK\) cannot be a subgroup. Explicitly \(HK = \{1, (1\ 2), (2\ 3), (1\ 2\ 3)\}\), while \(KH = \{1, (1\ 2), (2\ 3), (1\ 3\ 2)\}\). The subgroup <em>generated</em> by \(H\) and \(K\) contains these four elements, so its order is a divisor of \(6\) that is at least \(4\). Hence \(\gen{(1\ 2), (2\ 3)} = S_3\).</p>
</div>
<div class="warn" data-label="Pitfall: HK = KH is an equality of sets">
<p>It does not say \(hk = kh\). In \(D_{2n}\) with \(H = \gen{r}\) and \(K = \gen{s}\) we have \(HK = KH = D_{2n}\), yet \(rs = sr^{-1} \ne sr\) for \(n \ge 3\). Also keep \(HK\), \(KH\) and \(\gen{H, K}\) apart until a theorem identifies them: always \(HK \subseteq \gen{H, K}\), with equality exactly when \(HK\) is a subgroup.</p>
</div>

<h2>See it</h2>
<p>In \(S_3\), choose the subgroup generated by a transposition and compare its left cosets with its right cosets; the sorted table does not fall into blocks. Then choose \(\gen{(1\ 2\ 3)}\), of index \(2\): two solid blocks, and the pattern of blocks is the table of \(Z_2\).</p>
<div class="demo" data-demo="cosets" data-group="S3"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Can a group of order \(20\) have a subgroup of order \(8\)? An element of order \(8\)?</summary><div class="sol">
<p>Neither. \(8 \nmid 20\), so Lagrange rules out the subgroup, and an element of order \(8\) would generate a subgroup of order \(8\) (Corollary 9). Lagrange can say "no" this quickly. It can never say "yes".</p>
</div></details>
<details class="ex"><summary>Why can a group of order \(6\) not have two different subgroups of order \(3\)?</summary><div class="sol">
<p>Let \(H \ne K\) both have order \(3\). Then \(H \cap K\) is a proper subgroup of \(H\), so its order is a proper divisor of \(3\): \(H \cap K = 1\). By Proposition 13, \(|HK| = 3 \cdot 3 / 1 = 9\), more elements than the group has. The formula for \(|HK|\) is a counting tool even when \(HK\) is not a subgroup.</p>
</div></details>
<details class="ex"><summary>\(H\) and \(K\) are subgroups of \(G\) of orders \(9\) and \(16\). What are \(|H \cap K|\) and \(|HK|\)? What does this say about \(|G|\)?</summary><div class="sol">
<p>\(|H \cap K|\) divides both \(9\) and \(16\), so \(H \cap K = 1\) and \(|HK| = 144\). Hence \(|G| \ge 144\). If \(G\) is finite, Lagrange also gives \(9 \mid |G|\) and \(16 \mid |G|\), so \(144 \mid |G|\).</p>
</div></details>
<details class="ex"><summary>In \(S_4\), \(V = \{1, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}\) is a normal subgroup and \(H = \gen{(1\ 2\ 3)}\). Is \(HV\) a subgroup? Of what order?</summary><div class="sol">
<p>Yes: \(V \nsub S_4\), so Corollary 15 applies. The orders \(3\) and \(4\) are coprime, so \(H \cap V = 1\) and \(|HV| = 12\). (This subgroup is \(A_4\).) Compare with \(\gen{(1\ 2)}\gen{(2\ 3)}\) in \(S_3\), where neither subgroup normalizes the other and the product is not a subgroup.</p>
</div></details>
<details class="ex"><summary>True or false: if \(d\) divides \(|G|\), then \(G\) has an element of order \(d\).</summary><div class="sol">
<p>False, even for abelian groups: \(V_4\) has order \(4\) and no element of order \(4\). It is true when \(d\) is prime (Cauchy). The converse direction is the one Lagrange gives: if \(G\) has an element of order \(d\), then \(d\) divides \(|G|\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>\(|G| = |G : H| \cdot |H|\): orders of subgroups and of elements divide \(|G|\), for any subgroup, normal or not. Divisibility is necessary and not sufficient; existence comes from Cauchy (prime order) and Sylow (maximal prime-power order). A subgroup of index \(2\) is normal, but normality does not pass up a chain. \(|HK| = |H|\,|K|/|H \cap K|\) always, and \(HK\) is a subgroup exactly when \(HK = KH\), which is guaranteed if one of the two normalizes the other.</p>
</div>`
  });

  DF.detail('s3-2', [
    { k: 'thm', n: 'Theorem 8', t: 'Lagrange’s Theorem', h: String.raw`
<p>If \(G\) is a finite group and \(H\) is a subgroup of \(G\), then the order of \(H\) divides the order of \(G\) (that is, \(|H| \mid |G|\)), and the number of left cosets of \(H\) in \(G\) equals \(\dfrac{|G|}{|H|}\).</p>`, pl: 'Proof', p: String.raw`
<p>Let \(|H| = n\) and let \(k\) be the number of left cosets of \(H\) in \(G\). By <a href="#s3-1/i-proposition-4">Proposition 4</a> the left cosets partition \(G\). For each \(g \in G\) the map \(H \to gH\), \(h \mapsto gh\), is surjective by the definition of \(gH\) and injective by left cancellation (\(gh_1 = gh_2\) implies \(h_1 = h_2\)). So \(|gH| = |H| = n\) for every \(g\).</p>
<p>Thus \(G\) is partitioned into \(k\) disjoint subsets, each with \(n\) elements, and \(|G| = kn\). Hence \(n\) divides \(|G|\) and \(k = |G|/|H|\).</p>` },
    { k: 'def', t: 'Index of a subgroup', h: String.raw`
<p>If \(G\) is a group (possibly infinite) and \(H \le G\), the number of left cosets of \(H\) in \(G\) is called the <b>index</b> of \(H\) in \(G\) and is denoted by \(|G : H|\).</p>
<p>For finite \(G\), Lagrange gives \(|G : H| = |G|/|H|\). For infinite \(G\) the quotient \(|G|/|H|\) makes no sense, but the index may still be finite. In \(\Z\), the subgroup \(\{0\}\) has infinite index, and \(\gen{n} = n\Z\) has index \(n\) for every \(n \gt 0\), with cosets \(n\Z, 1 + n\Z, \dots, (n-1) + n\Z\). If \(N \nsub G\) and \(G\) is finite, then \(|G/N| = |G : N| = |G|/|N|\).</p>` },
    { k: 'cor', n: 'Corollary 9', t: 'The order of an element divides the order of the group', h: String.raw`
<p>If \(G\) is a finite group and \(x \in G\), then the order of \(x\) divides the order of \(G\). In particular \(x^{|G|} = 1\) for all \(x \in G\).</p>`, pl: 'Proof', p: String.raw`
<p>By Proposition 2 of §2.3, \(|x| = |\gen{x}|\). Apply Lagrange's Theorem to the subgroup \(H = \gen{x}\) to get \(|x| \mid |G|\). Writing \(|G| = q\,|x|\), we get \(x^{|G|} = (x^{|x|})^q = 1\).</p>` },
    { k: 'cor', n: 'Corollary 10', t: 'Groups of prime order are cyclic', h: String.raw`
<p>If \(G\) is a group of prime order \(p\), then \(G\) is cyclic, hence \(G \cong Z_p\).</p>`, pl: 'Proof', p: String.raw`
<p>Let \(x \in G\) with \(x \ne 1\). Then \(|\gen{x}| \gt 1\) and \(|\gen{x}|\) divides \(p\), so \(|\gen{x}| = p = |G|\). Therefore \(G = \gen{x}\) is cyclic, and by Theorem 4 of §2.3 it is isomorphic to \(Z_p\). Note that <em>every</em> nonidentity element generates \(G\).</p>` },
    { k: 'ex', t: String.raw`Finding a normal subgroup by counting: \(\gen{(1\ 2\ 3)} \nsub S_3\)`, h: String.raw`
<p>Let \(H = \gen{(1\ 2\ 3)} \le S_3\). Since \(H \le N_{S_3}(H) \le S_3\), Lagrange's Theorem says that \(|N_{S_3}(H)|\) is a multiple of \(3\) and a divisor of \(6\), so the normalizer is \(H\) or \(S_3\). Now</p>
\[ (1\ 2)(1\ 2\ 3)(1\ 2)^{-1} = (1\ 3\ 2) = (1\ 2\ 3)^{-1} \in H, \]
<p>so \((1\ 2)\) conjugates a generator of \(H\) into \(H\), and hence normalizes \(H\). As \((1\ 2) \notin H\), the normalizer is all of \(S_3\), that is, \(H \nsub S_3\). This is cheaper than computing every conjugate of every element.</p>` },
    { k: 'ex', t: 'A subgroup of index 2 is normal', h: String.raw`
<p>Let \(G\) be any group (not necessarily finite) and let \(H \le G\) with \(|G : H| = 2\). Then \(H \nsub G\), and \(G/H \cong Z_2\).</p>
<p>Consequences: \(\gen{i}\), \(\gen{j}\) and \(\gen{k}\) are normal in \(Q_8\); and \(\gen{s, r^2}\), \(\gen{r}\) and \(\gen{sr, r^2}\) are normal in \(D_8\).</p>`, pl: 'Proof', p: String.raw`
<p>Let \(g \in G \setminus H\). There are exactly two left cosets, \(H\) and \(gH\), and they partition \(G\), so \(gH = G \setminus H\).</p>
<p>The right coset \(Hg\) is also \(G \setminus H\). It contains no element of \(H\), since \(hg \in H\) would force \(g \in H\). Conversely, if \(x \notin H\), then \(x^{-1} \notin H\) and \(g^{-1} \notin H\), so \(x^{-1}\) and \(g^{-1}\) lie in the same left coset \(G \setminus H\): \(x^{-1} = g^{-1}h\) for some \(h \in H\), and \(x = h^{-1}g \in Hg\).</p>
<p>So \(gH = Hg\) for every \(g \notin H\), and \(gH = H = Hg\) for \(g \in H\). By <a href="#s3-1/i-theorem-6">Theorem 6</a>(3), \(H \nsub G\). The quotient has order \(2\), so it is \(Z_2\) by Corollary 10.</p>` },
    { k: 'ex', t: 'Normality is not transitive', h: String.raw`
<p>In \(D_8\),</p>
\[ \gen{s} \nsub \gen{s, r^2} \nsub D_8, \]
<p>since each subgroup has index \(2\) in the next. But \(\gen{s}\) is not normal in \(D_8\), because \(rsr^{-1} = sr^2 \notin \gen{s}\). So \(N \nsub H\) and \(H \nsub G\) do not imply \(N \nsub G\).</p>` },
    { k: 'ex', t: 'Subgroups that are not normal', h: String.raw`
<p>Every subgroup of an abelian group is normal, so non-normal subgroups live in nonabelian groups. A group \(G \ne 1\) whose only normal subgroups are \(1\) and \(G\) is called <b>simple</b> (see <a href="#s3-4">§3.4</a>).</p>
<p>(1) Let \(H = \gen{(1\ 2)} \le S_3\). Since \((1\ 3)(1\ 2)(1\ 3)^{-1} = (2\ 3) \notin H\), \(H\) is not normal; its normalizer has order dividing \(6\), divisible by \(2\), and is not \(S_3\), so \(N_{S_3}(H) = H\). The cosets show the failure directly: \((1\ 3)H = \{(1\ 3), (1\ 2\ 3)\}\) but \(H(1\ 3) = \{(1\ 3), (1\ 3\ 2)\}\). And coset multiplication is not well defined: \(1\) and \((1\ 2)\) both represent \(H\), but \(1 \cdot (1\ 3) = (1\ 3)\) and \((1\ 2)(1\ 3) = (1\ 3\ 2)\) lie in different left cosets.</p>
<p>(2) In \(G = S_n\) let \(G_i = \{\sigma \in G : \sigma(i) = i\}\) be the stabilizer of the point \(i\). If \(\tau(i) = j\), then</p>
\[ \tau G_i = \{\mu \in G : \mu(i) = j\}, \]
<p>so a left coset records where \(i\) is sent, and \(|G : G_i| = n\). If \(k = \tau^{-1}(i)\), then</p>
\[ G_i \tau = \{\lambda \in G : \lambda(k) = i\}, \]
<p>so a right coset records what is sent to \(i\). For \(n \gt 2\) these differ for suitable \(\tau\) (there are permutations taking \(i\) to \(j\) that do not take \(k\) to \(i\)), so \(G_i\) is not normal. In fact \(N_G(G_i) = G_i\).</p>
<p>(3) In \(D_8\) the only normal subgroup of order \(2\) is the center \(\gen{r^2}\). Each other subgroup of order \(2\) is generated by a reflection \(t = sr^j\), and \(rtr^{-1} = sr^{j-2}\) is a different reflection.</p>` },
    { k: 'ex', t: 'The full converse of Lagrange’s Theorem is false', h: String.raw`
<p>If \(G\) is finite and \(n\) divides \(|G|\), \(G\) need not have a subgroup of order \(n\). Let \(A\) be the group of symmetries (rigid motions) of a regular tetrahedron, so \(|A| = 12\). Then \(A\) has no subgroup of order \(6\).</p>
<p>Suppose \(H \le A\) had order \(6\). Then \(|A : H| = 2\), so \(H \nsub A\) and \(A/H \cong Z_2\). In a group of order \(2\) every square is the identity, so \((gH)^2 = H\), that is \(g^2 \in H\), for all \(g \in A\). If \(g\) has order \(3\), then \(g = (g^2)^2 \in H\). So \(H\) contains every element of order \(3\). But the tetrahedron has \(8\) rotations of order \(3\), and \(|H| = 6\): a contradiction.</p>
<p>For finite <em>abelian</em> groups the full converse does hold: there is a subgroup of order \(n\) for each divisor \(n\) of \(|G|\).</p>` },
    { k: 'thm', n: 'Theorem 11', t: 'Cauchy’s Theorem', h: String.raw`
<p>If \(G\) is a finite group and \(p\) is a prime dividing \(|G|\), then \(G\) has an element of order \(p\).</p>`, pl: 'Proof', p: String.raw`
<p>Not proved in this section: the book gives a proof in Chapter 4 and outlines another in an exercise. The case of abelian groups is <a href="#s3-4/i-proposition-21">Proposition 21</a> in §3.4, and it is the input for the proof of Sylow's Theorem in <a href="#s4-5">§4.5</a>.</p>` },
    { k: 'thm', n: 'Theorem 12', t: 'Sylow: existence of subgroups of maximal prime-power order', h: String.raw`
<p>If \(G\) is a finite group of order \(p^\alpha m\), where \(p\) is a prime and \(p\) does not divide \(m\), then \(G\) has a subgroup of order \(p^\alpha\).</p>`, pl: 'Proof', p: String.raw`
<p>Not proved in this section. The book proves it, together with information about the number of such subgroups, in Chapter 4 (<a href="#s4-5">§4.5</a>). It is the strongest converse to Lagrange's Theorem that holds for arbitrary finite groups.</p>` },
    { k: 'def', t: String.raw`The product \(HK\) of two subgroups`, h: String.raw`
<p>Let \(H\) and \(K\) be subgroups of a group and define</p>
\[ HK = \{hk : h \in H,\ k \in K\}. \]
<p>This is a subset of the group containing \(H\) and \(K\). It need not be a subgroup, and it should not be confused with the subgroup \(\gen{H, K}\) generated by \(H\) and \(K\), which consists of all finite words in elements of \(H\) and \(K\).</p>` },
    { k: 'prop', n: 'Proposition 13', t: 'The number of elements of HK', h: String.raw`
<p>If \(H\) and \(K\) are finite subgroups of a group, then</p>
\[ |HK| = \frac{|H|\,|K|}{|H \cap K|}. \]
<p>There is no assumption that \(HK\) is a subgroup.</p>`, pl: 'Proof', p: String.raw`
<p>\(HK\) is a union of left cosets of \(K\): \(HK = \bigcup_{h \in H} hK\). Each coset has \(|K|\) elements, so it suffices to count the distinct cosets \(hK\) with \(h \in H\). For \(h_1, h_2 \in H\),</p>
\[ h_1K = h_2K \iff h_2^{-1}h_1 \in K \iff h_2^{-1}h_1 \in H \cap K \iff h_1(H \cap K) = h_2(H \cap K). \]
<p>So the number of distinct cosets \(hK\), \(h \in H\), equals the number of left cosets of \(H \cap K\) in \(H\), which is \(|H|/|H \cap K|\) by Lagrange's Theorem. Hence \(HK\) consists of \(|H|/|H \cap K|\) disjoint sets of size \(|K|\).</p>` },
    { k: 'ex', t: String.raw`\(HK\) need not be a subgroup: two transpositions in \(S_3\)`, h: String.raw`
<p>Let \(G = S_3\), \(H = \gen{(1\ 2)}\) and \(K = \gen{(2\ 3)}\). Then \(|H| = |K| = 2\) and \(|H \cap K| = 1\), so \(|HK| = 4\). By Lagrange's Theorem \(HK\) cannot be a subgroup of \(S_3\). As a consequence \(S_3 = \gen{(1\ 2), (2\ 3)}\): the subgroup generated contains the four elements of \(HK\), and its order divides \(6\).</p>` },
    { k: 'prop', n: 'Proposition 14', t: 'HK is a subgroup exactly when HK = KH', h: String.raw`
<p>If \(H\) and \(K\) are subgroups of a group, then \(HK\) is a subgroup if and only if \(HK = KH\).</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">If \(HK = KH\).</span> \(HK\) contains \(1\). Let \(a = h_1k_1\) and \(b = h_2k_2\) be in \(HK\). Then \(ab^{-1} = h_1(k_1k_2^{-1})h_2^{-1}\). The element \((k_1k_2^{-1})h_2^{-1}\) lies in \(KH = HK\), so it equals \(h_3k_3\) for some \(h_3 \in H\), \(k_3 \in K\). Thus \(ab^{-1} = (h_1h_3)k_3 \in HK\), and \(HK\) is a subgroup by the subgroup criterion.</p>
<p><span class="step">If \(HK\) is a subgroup.</span> Since \(K \le HK\) and \(H \le HK\), closure gives \(KH \subseteq HK\). For the reverse inclusion let \(hk \in HK\). Its inverse is in \(HK\), say \((hk)^{-1} = h_1k_1\). Then \(hk = (h_1k_1)^{-1} = k_1^{-1}h_1^{-1} \in KH\). So \(HK = KH\).</p>` },
    { k: 'rem', t: 'HK = KH does not mean that elements commute', h: String.raw`
<p>\(HK = KH\) says that every product \(hk\) can be rewritten as \(k'h'\) for some \(k' \in K\), \(h' \in H\), usually different from \(k\) and \(h\). For example, in \(G = D_{2n}\) with \(H = \gen{r}\) and \(K = \gen{s}\) we have \(G = HK = KH\), so \(HK\) is a subgroup, yet \(rs = sr^{-1}\), so the elements of \(H\) do not commute with the elements of \(K\).</p>` },
    { k: 'cor', n: 'Corollary 15', t: 'HK is a subgroup when H normalizes K', h: String.raw`
<p>If \(H\) and \(K\) are subgroups of \(G\) and \(H \le N_G(K)\), then \(HK\) is a subgroup of \(G\). In particular, if \(K \nsub G\), then \(HK \le G\) for any \(H \le G\).</p>`, pl: 'Proof', p: String.raw`
<p>We show \(HK = KH\) and apply Proposition 14. Let \(h \in H\), \(k \in K\). By assumption \(hkh^{-1} \in K\), so</p>
\[ hk = (hkh^{-1})h \in KH, \]
<p>which gives \(HK \subseteq KH\). Similarly \(h^{-1}kh \in K\), so \(kh = h(h^{-1}kh) \in HK\), which gives \(KH \subseteq HK\). If \(K \nsub G\), then \(N_G(K) = G\) and the hypothesis holds for every \(H\).</p>` },
    { k: 'def', t: 'A subset normalizes or centralizes a subgroup', h: String.raw`
<p>If \(A\) is any subset of \(N_G(K)\) (respectively of \(C_G(K)\)), we say that \(A\) <b>normalizes</b> \(K\) (respectively, \(A\) <b>centralizes</b> \(K\)).</p>
<p>In this language Corollary 15 reads: if \(H\) normalizes \(K\), then \(HK\) is a subgroup. By symmetry the same holds if \(K\) normalizes \(H\).</p>` },
    { k: 'ex', t: String.raw`Counting shows \(D_8\,\gen{(1\ 2\ 3)} = S_4\)`, h: String.raw`
<p>Label the vertices of a square \(1, 2, 3, 4\); this identifies \(D_8\) with a subgroup \(H \le S_4\). Let \(K = \gen{(1\ 2\ 3)}\). Since \(|H| = 8\) and \(|K| = 3\) are coprime, Lagrange's Theorem gives \(H \cap K = 1\). By Proposition 13, \(|HK| = 24 = |S_4|\), so \(HK = S_4\). In particular \(HK\) is a subgroup, and so \(HK = KH\) by Proposition 14.</p>
<p>Neither \(H\) nor \(K\) normalizes the other here (the book leaves this check as an exercise). So the condition in Corollary 15 is sufficient for \(HK\) to be a subgroup, but it is not necessary.</p>` },
    { k: 'rem', t: 'Left cosets, right cosets, and notation', h: String.raw`
<p>Everything in the proof of Lagrange's Theorem works with right cosets: \(h \mapsto hg\) is a bijection \(H \to Hg\), and the right cosets partition \(G\). So in a finite group the number of right cosets of \(H\) is also \(|G|/|H|\). For infinite groups the number of left cosets still equals the number of right cosets (an exercise in the book; inversion \(x \mapsto x^{-1}\) carries \(gH\) onto \(Hg^{-1}\)). The two <em>partitions</em> are in general different when \(H\) is not normal.</p>
<p>Some authors write \(G/H\) for the set of left cosets of any subgroup \(H\), and \(H \backslash G\) for the set of right cosets. In this book \(G/H\) is used only when \(H \nsub G\), and it denotes the quotient group.</p>` }
  ]);
})();
