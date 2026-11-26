/* §5.5 Semidirect Products */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c5', {
    id: 's5-5', num: '5.5', title: 'Semidirect Products', page: 175,
    blurb: 'A product in which one factor acts on the other by automorphisms; complements; classifying groups of order pq, 12, 30 and p cubed.',
    html: String.raw`
<p class="lede">Drop one hypothesis from the recognition theorem of §5.4: let \(H\) be normal, but not necessarily \(K\). Elements still factor uniquely as \(hk\), but pushing \(k\) past \(h\) now changes \(h\) into \(khk^{-1}\). Recording that change as a homomorphism \(K \to \Aut(H)\) is the only extra data needed. With it you can build nonabelian groups out of abelian pieces and classify all groups of many small orders.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: a direct product with a twist">
<p>In \(D_{2n}\) every element is \(r^a s^b\) in exactly one way: \(H = \gen{r}\) is normal, \(K = \gen{s}\) is not, and \(H \cap K = 1\). To multiply \((r^a s)(r^b s^c)\) you must move \(s\) past \(r^b\), and the relation \(sr = r^{-1}s\) says how: \(s\) passes through, but it flips what it passes.</p>
\[(r^a s)(r^b s^c) = r^a\,(s r^b s^{-1})\,s\,s^c = r^{a-b}\,s^{1+c}.\]
<p>The \(K\)-coordinates multiply as they would in \(Z_2\). The \(H\)-coordinates multiply as in \(Z_n\), except that the second one is first hit by the automorphism "invert" that belongs to \(s\). That is a semidirect product: pairs \((h, k)\) in which the \(k\)-coordinates multiply normally, and \(k_1\) twists \(h_2\) before the \(h\)-coordinates are multiplied.</p>
</div>

<h2>From conjugation to a construction</h2>
<p>Suppose \(H \nsub G\), \(K \le G\) and \(H \cap K = 1\). Then \(HK\) is a subgroup, each of its elements is \(hk\) for a unique pair, and</p>
\[(h_1k_1)(h_2k_2) = h_1\,(k_1h_2k_1^{-1})\,k_1k_2.\]
<p>The middle factor lies in \(H\) because \(H\) is normal. So multiplication in \(HK\) is determined by three things: multiplication in \(H\), multiplication in \(K\), and the conjugation action \(k \cdot h = khk^{-1}\) of \(K\) on \(H\), which is a homomorphism \(K \to \Aut(H)\). Theorem 10 runs this backwards: any two groups and any such homomorphism produce a group.</p>
<div class="thm" data-label="Theorem 10">
<p>Let \(H\) and \(K\) be groups and let \(\varphi : K \to \Aut(H)\) be a homomorphism. Write \(k \cdot h = \varphi(k)(h)\). Let \(G\) be the set of ordered pairs \((h, k)\) with \(h \in H\), \(k \in K\), with multiplication</p>
\[(h_1, k_1)(h_2, k_2) = (h_1\; k_1 \cdot h_2,\ k_1k_2).\]
<ol>
<li>This makes \(G\) a group of order \(|G| = |H|\,|K|\).</li>
<li>The sets \(\{(h, 1) \mid h \in H\}\) and \(\{(1, k) \mid k \in K\}\) are subgroups of \(G\) isomorphic to \(H\) and \(K\) via \(h \mapsto (h, 1)\) and \(k \mapsto (1, k)\).</li>
</ol>
<p>Identifying \(H\) and \(K\) with these subgroups:</p>
<ol start="3">
<li>\(H \nsub G\);</li>
<li>\(H \cap K = 1\);</li>
<li>for all \(h \in H\) and \(k \in K\), \(khk^{-1} = k \cdot h = \varphi(k)(h)\).</li>
</ol>
</div>
<div class="def" data-label="Definition: semidirect product">
<p>The group of Theorem 10 is the <b>semidirect product</b> of \(H\) and \(K\) with respect to \(\varphi\), written \(H \rtimes_\varphi K\), or \(H \rtimes K\) when \(\varphi\) is understood.</p>
</div>
<div class="idea" data-label="What the homomorphism has to be, and why">
<p>The formula is associative for exactly two reasons, and together they say "\(\varphi\) is a homomorphism into \(\Aut(H)\)". Each twist must respect multiplication in \(H\): \(k \cdot (ab) = (k \cdot a)(k \cdot b)\). And twisting must respect multiplication in \(K\): \((k_1k_2) \cdot h = k_1 \cdot (k_2 \cdot h)\). Once the group exists, the abstract twist becomes honest conjugation inside it: \((1, k)(h, 1)(1, k)^{-1} = (k \cdot h, 1)\).</p>
<p>Reading the symbol: \(\rtimes\) contains the triangle of \(H \nsub G\), and it points at the normal factor. In \(H \rtimes K\) the group \(H\) is normal, and \(K\) is both a subgroup and the quotient, since \((h, k) \mapsto k\) is a surjective homomorphism with kernel \(H\).</p>
</div>
<div class="thm" data-label="Proposition 11">
<p>Let \(H\) and \(K\) be groups and \(\varphi : K \to \Aut(H)\) a homomorphism. The following are equivalent:</p>
<ol>
<li>the identity map between \(H \rtimes K\) and \(H \times K\) is a group homomorphism (hence an isomorphism);</li>
<li>\(\varphi\) is the trivial homomorphism;</li>
<li>\(K \nsub H \rtimes K\).</li>
</ol>
</div>
<div class="idea" data-label="No twist means direct product">
<p>If every \(k\) acts as the identity, the formula of Theorem 10 is the componentwise one. Conversely, if \(K\) is normal as well, the commutator argument of <a href="#s5-4/i-theorem-9">Theorem 9</a> forces \(hk = kh\), so there is no twist. Consequence: whenever \(\varphi\) is nontrivial, \(K\) is not normal and \(H \rtimes K\) is nonabelian, even if \(H\) and \(K\) are both abelian.</p>
</div>
<div class="warn" data-label="Pitfall: two groups and no action do not determine a semidirect product">
<p>\(Z_3 \rtimes Z_2\) is \(Z_6\) if the generator of \(Z_2\) acts trivially and \(S_3\) if it inverts. Always say what \(\varphi\) is. In the other direction, different homomorphisms can give isomorphic groups; sorting that out is the last step of every classification below.</p>
</div>

<h2>Examples to keep at hand</h2>
<div class="scroll-x"><table class="tbl">
<thead><tr><th>Normal factor</th><th>Acting factor</th><th>Action of a generator</th><th>Semidirect product</th></tr></thead>
<tbody>
<tr><td>\(Z_n\)</td><td>\(Z_2\)</td><td>inversion \(h \mapsto h^{-1}\)</td><td>\(D_{2n}\)</td></tr>
<tr><td>\(\Z\)</td><td>\(Z_2\)</td><td>inversion</td><td>the infinite dihedral group \(D_\infty\)</td></tr>
<tr><td>\(Z_3\)</td><td>\(Z_4\)</td><td>inversion</td><td>the group \(Z_3 \rtimes Z_4\) of order \(12\)</td></tr>
<tr><td>\(Z_q\)</td><td>\(Z_p\), where \(p \mid q - 1\)</td><td>an automorphism of order \(p\)</td><td>the nonabelian group of order \(pq\)</td></tr>
<tr><td>any group \(H\)</td><td>\(\Aut(H)\)</td><td>each automorphism acts as itself</td><td>the holomorph \(\operatorname{Hol}(H)\)</td></tr>
<tr><td>\(Z_p \times Z_p = \gen{a} \times \gen{b}\)</td><td>\(Z_p\)</td><td>\(a \mapsto ab,\ b \mapsto b\)</td><td>the Heisenberg group of order \(p^3\)</td></tr>
<tr><td>\(Z_{p^2} = \gen{y}\)</td><td>\(Z_p\)</td><td>\(y \mapsto y^{1+p}\)</td><td>the other nonabelian group of order \(p^3\) (\(p\) odd)</td></tr>
</tbody></table></div>
<p>Two holomorphs are worth knowing: \(\operatorname{Hol}(Z_2 \times Z_2) \cong S_4\), and \(\operatorname{Hol}(Z_5) = Z_5 \rtimes \Aut(Z_5)\) is the Frobenius group \(F_{20}\) of <a href="#s5-3">§5.3</a>.</p>
<div class="eg" data-label="Example: computing in a semidirect product">
<p>Let \(H = \Z/7\Z\) and \(K = \Z/3\Z\), written additively, and let \(1 \in K\) act on \(H\) by doubling. Doubling is an automorphism of \(\Z/7\Z\), and its cube is multiplication by \(8 \equiv 1\), so this does define a homomorphism \(K \to \Aut(H)\). The rule of Theorem 10 reads</p>
\[(u, i)(v, j) = (u + 2^i v,\ i + j).\]
<p>Then \((2, 1)(3, 2) = (2 + 2 \cdot 3,\ 0) = (1, 0)\), while \((3, 2)(2, 1) = (3 + 4 \cdot 2,\ 0) = (4, 0)\). The group is a nonabelian group of order \(21\).</p>
</div>

<h2>Recognizing a semidirect product</h2>
<div class="thm" data-label="Theorem 12">
<p>Suppose \(G\) is a group with subgroups \(H\) and \(K\) such that</p>
<ol>
<li>\(H \nsub G\), and</li>
<li>\(H \cap K = 1\).</li>
</ol>
<p>Let \(\varphi : K \to \Aut(H)\) send \(k\) to left conjugation by \(k\) on \(H\). Then \(HK \cong H \rtimes K\). In particular, if \(G = HK\) with \(H\) and \(K\) satisfying (1) and (2), then \(G\) is the semidirect product of \(H\) and \(K\).</p>
</div>
<div class="def" data-label="Definition: complement">
<p>Let \(H\) be a subgroup of \(G\). A subgroup \(K\) of \(G\) is a <b>complement</b> for \(H\) in \(G\) if \(G = HK\) and \(H \cap K = 1\).</p>
</div>
<div class="idea" data-label="How to picture a complement">
<p>\(G\) is a semidirect product exactly when some normal subgroup \(H\) has a complement \(K\). A complement picks one element from each coset of \(H\) in such a way that the chosen elements form a subgroup: the quotient map \(G \to G/H\) restricts to an isomorphism \(K \to G/H\), so the quotient has been lifted back into \(G\).</p>
<p>For finite groups the usual source is <a href="#s4-5/i-theorem-18">Sylow's Theorem</a>. If \(H\) is a normal Sylow subgroup and \(K\) is a subgroup with \(|H|\,|K| = |G|\) and \(\gcd(|H|, |K|) = 1\), then \(H \cap K = 1\) by Lagrange and \(HK = G\) by counting.</p>
</div>
<div class="warn" data-label="Pitfall: a normal subgroup need not have a complement">
<p>In \(Z_4 = \gen{x}\) the subgroup \(\gen{x^2}\) has no complement: a complement would be a second subgroup of order \(2\), and there is none. In \(Q_8\) every nontrivial subgroup contains \(-1\), so no two nontrivial subgroups meet trivially and \(Q_8\) is not a semidirect product of proper subgroups. Knowing \(H\) and \(G/H\) is not enough to rebuild \(G\): both \(Z_4\) and \(Z_2 \times Z_2\) have a normal subgroup \(Z_2\) with quotient \(Z_2\).</p>
</div>

<h2>Classifying groups of a given order</h2>
<div class="idea" data-label="The method">
<p>To find all groups of order \(n\):</p>
<ol>
<li>show that every group of order \(n\) has a normal subgroup \(H\) with a complement \(K\) (usually Sylow subgroups);</li>
<li>list the possible isomorphism types of \(H\) and \(K\);</li>
<li>for each pair, list the homomorphisms \(\varphi : K \to \Aut(H)\);</li>
<li>decide which of the groups \(H \rtimes_\varphi K\) are isomorphic.</li>
</ol>
<p>Step 4 is where care is needed. When \(K = \gen{y}\) is cyclic, \(\varphi\) is determined by the automorphism \(\varphi(y)\). Replacing \(y\) by another generator \(y^j\) of \(K\) replaces \(\varphi(y)\) by \(\varphi(y)^j\) but describes the same group. So homomorphisms with the same image in \(\Aut(H)\), or with conjugate images, give isomorphic semidirect products. Counting homomorphisms overcounts groups.</p>
</div>
<div class="eg" data-label="Example: groups of order pq">
<p>Let \(p \lt q\) be primes and \(|G| = pq\). The number of Sylow \(q\)-subgroups divides \(p\) and is congruent to \(1\) modulo \(q\), so it is \(1\): the Sylow \(q\)-subgroup \(Q\) is normal, a Sylow \(p\)-subgroup \(P\) is a complement, and \(G \cong Z_q \rtimes_\varphi Z_p\) with \(\varphi : Z_p \to \Aut(Z_q) \cong Z_{q-1}\).</p>
<p>If \(p \nmid q - 1\), a group of order \(q - 1\) has no element of order \(p\), so \(\varphi\) is trivial and \(G \cong Z_q \times Z_p \cong Z_{pq}\). If \(p \mid q - 1\), the cyclic group \(\Aut(Z_q)\) has exactly one subgroup \(\gen{\gamma}\) of order \(p\), and \(\varphi\) sends a generator \(y\) of \(P\) to \(\gamma^i\) for some \(0 \le i \le p - 1\). The choice \(i = 0\) gives \(Z_{pq}\). Every \(i \ne 0\) gives the same group, because some other generator of \(P\) is sent to \(\gamma\) itself. So there are exactly two groups: \(Z_{pq}\) and one nonabelian group, which is \(D_{2q}\) when \(p = 2\).</p>
</div>
<div class="eg" data-label="Example: groups of order 30">
<p>Every group \(G\) of order \(30\) has a subgroup \(H\) of order \(15\) (<a href="#s4-5">§4.5</a>). It is cyclic by the previous example and normal because its index is \(2\). A subgroup \(K = \gen{k}\) of order \(2\) is a complement. Write \(H = \gen{a} \times \gen{b} \cong Z_5 \times Z_3\). Then \(\Aut(H) \cong \Aut(Z_5) \times \Aut(Z_3) \cong Z_4 \times Z_2\), which has three elements of order \(2\), so there are four choices for the action of \(k\).</p>
<div class="scroll-x"><table class="tbl">
<thead><tr><th>Action of the element of order 2</th><th>Group</th><th>Order of the center</th></tr></thead>
<tbody>
<tr><td>\(a \mapsto a,\ \ b \mapsto b\)</td><td>\(Z_{30}\)</td><td>\(30\)</td></tr>
<tr><td>\(a \mapsto a,\ \ b \mapsto b^{-1}\)</td><td>\(Z_5 \times D_6\)</td><td>\(5\)</td></tr>
<tr><td>\(a \mapsto a^{-1},\ \ b \mapsto b\)</td><td>\(Z_3 \times D_{10}\)</td><td>\(3\)</td></tr>
<tr><td>\(a \mapsto a^{-1},\ \ b \mapsto b^{-1}\)</td><td>\(D_{30}\)</td><td>\(1\)</td></tr>
</tbody></table></div>
<p>The centers have different orders, so the four groups are pairwise nonisomorphic, and the argument shows there are no others.</p>
</div>
<div class="eg" data-label="Example: groups of order 12">
<p>Let \(V\) be a Sylow \(2\)-subgroup (\(Z_4\) or \(Z_2 \times Z_2\)) and \(T \cong Z_3\) a Sylow \(3\)-subgroup. One of them is normal (<a href="#s4-5">§4.5</a>), and the other is then a complement.</p>
<div class="scroll-x"><table class="tbl">
<thead><tr><th>Normal factor</th><th>Acting factor</th><th>Action</th><th>Group</th></tr></thead>
<tbody>
<tr><td>\(Z_4\)</td><td>\(Z_3\)</td><td>trivial only, since \(\Aut(Z_4) \cong Z_2\)</td><td>\(Z_{12}\)</td></tr>
<tr><td>\(Z_2 \times Z_2\)</td><td>\(Z_3\)</td><td>trivial</td><td>\(Z_2 \times Z_2 \times Z_3 \cong Z_6 \times Z_2\)</td></tr>
<tr><td>\(Z_2 \times Z_2\)</td><td>\(Z_3\)</td><td>cycles the three elements of order \(2\)</td><td>\(A_4\)</td></tr>
<tr><td>\(Z_3\)</td><td>\(Z_4\)</td><td>a generator inverts \(Z_3\)</td><td>\(Z_3 \rtimes Z_4\)</td></tr>
<tr><td>\(Z_3\)</td><td>\(Z_2 \times Z_2\)</td><td>onto \(\Aut(Z_3) \cong Z_2\), with kernel of order \(2\)</td><td>\(S_3 \times Z_2 \cong D_{12}\)</td></tr>
</tbody></table></div>
<p>In the third row \(\Aut(Z_2 \times Z_2) \cong S_3\) has one subgroup of order \(3\), and its two generators give the same group. In the last row the three possible kernels give isomorphic groups, and the kernel is the \(Z_2\) direct factor. Trivial actions with \(Z_3\) normal repeat the abelian groups. Total: five groups of order \(12\), three of them nonabelian.</p>
</div>
<p>The same method gives the groups of order \(p^3\) for an odd prime \(p\): three abelian ones and the two nonabelian ones in the table of examples above. The argument is in the inventory below.</p>

<h2>See it</h2>
<p>Choose \(n = 7\) and \(m = 3\). The generator of \(Z_3\) must act on \(Z_7\) by an automorphism whose cube is the identity: multiplication by \(1\), \(2\) or \(4\). The first gives \(Z_{21}\); the other two give the same nonabelian group. Then try \(n = 5\), \(m = 4\): multiplication by \(4\) (inversion) and multiplication by \(2\) give the two different nonabelian groups \(Z_5 \rtimes Z_4\) and \(F_{20}\) of §5.3.</p>
<div class="demo" data-demo="semidirect"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>How many groups are there of order \(21\)? Of order \(33\)? Of order \(55\)?</summary><div class="sol">
<p>Use the \(pq\) classification. \(21 = 3 \cdot 7\) and \(3 \mid 6\): two groups. \(33 = 3 \cdot 11\) and \(3 \nmid 10\): only \(Z_{33}\). \(55 = 5 \cdot 11\) and \(5 \mid 10\): two groups.</p>
</div></details>
<details class="ex"><summary>In \(H \rtimes K\), check that \((h, k)^{-1} = (k^{-1} \cdot h^{-1},\ k^{-1})\).</summary><div class="sol">
<p>\((h, k)(k^{-1} \cdot h^{-1},\ k^{-1}) = (h\; k \cdot (k^{-1} \cdot h^{-1}),\ kk^{-1}) = (h h^{-1}, 1) = (1, 1)\), using \(k \cdot (k^{-1} \cdot x) = (kk^{-1}) \cdot x = x\). Note the twist: the inverse is not \((h^{-1}, k^{-1})\) unless \(k\) acts trivially on \(h\).</p>
</div></details>
<details class="ex"><summary>Which semidirect products \(Z_3 \rtimes Z_4\) and \(Z_4 \rtimes Z_3\) exist?</summary><div class="sol">
<p>For \(Z_3 \rtimes Z_4\) we need a homomorphism \(Z_4 \to \Aut(Z_3) \cong Z_2\). There are two: the trivial one, giving \(Z_{12}\), and the one sending a generator to inversion, giving the nonabelian group \(Z_3 \rtimes Z_4\). For \(Z_4 \rtimes Z_3\) we need \(Z_3 \to \Aut(Z_4) \cong Z_2\), and only the trivial map exists, so the only such group is \(Z_{12}\). The construction is not symmetric in the two factors.</p>
</div></details>
<details class="ex"><summary>Show that \(S_4 \cong V_4 \rtimes S_3\).</summary><div class="sol">
<p>Take \(H = V_4 = \{1, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}\), which is normal in \(S_4\), and \(K\) the stabilizer of the point \(4\), a copy of \(S_3\). A nonidentity element of \(V_4\) moves every point, so \(H \cap K = 1\), and \(4 \cdot 6 = 24\). By Theorem 12, \(S_4 = V_4 \rtimes S_3\). Here \(S_3\) acts on \(V_4\) as the whole of \(\Aut(V_4) \cong S_3\), which is the statement \(S_4 \cong \operatorname{Hol}(Z_2 \times Z_2)\). In the same way \(S_n = A_n \rtimes \gen{(1\,2)}\).</p>
</div></details>
<details class="ex"><summary>Why is \(Q_8\) not a semidirect product of two proper subgroups?</summary><div class="sol">
<p>A semidirect product needs subgroups \(H\) and \(K\) with \(H \cap K = 1\) and \(HK = Q_8\), so both must be nontrivial and proper. But every nontrivial subgroup of \(Q_8\) contains \(-1\), the only element of order \(2\). So \(H \cap K\) always contains \(-1\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>\(H \rtimes_\varphi K\) is pairs with \((h_1, k_1)(h_2, k_2) = (h_1\,\varphi(k_1)(h_2),\ k_1k_2)\): \(H\) is normal, \(K\) is a complement, and conjugation by \(k\) on \(H\) is \(\varphi(k)\). It is the direct product exactly when \(\varphi\) is trivial, equivalently when \(K\) is normal too. To recognize one: a normal subgroup, a subgroup meeting it trivially, and together they fill the group. To classify groups of order \(n\): get \(H\) and \(K\) from Sylow's Theorem, list the maps \(K \to \Aut(H)\), merge the ones that differ by a change of generator, and separate the rest by invariants such as the center.</p>
</div>`
  });

  DF.detail('s5-5', [
    { k: 'rem', t: 'Motivation: multiplying in HK when only H is normal', h: String.raw`
<p>Suppose \(G\) is a group containing subgroups \(H\) and \(K\) such that (a) \(H \nsub G\) (but \(K\) is not necessarily normal in \(G\)), and (b) \(H \cap K = 1\). Then \(HK\) is a subgroup of \(G\), and by Proposition 8 of §5.4 every element of \(HK\) can be written uniquely as a product \(hk\), so \(hk \mapsto (h, k)\) is a bijection between \(HK\) and the set of ordered pairs. The product of two elements, written in the same form, is</p>
\[(h_1k_1)(h_2k_2) = h_1k_1h_2(k_1^{-1}k_1)k_2 = h_1(k_1h_2k_1^{-1})k_1k_2 = h_3k_3,\]
<p>where \(h_3 = h_1(k_1h_2k_1^{-1}) \in H\) (since \(H \nsub G\)) and \(k_3 = k_1k_2 \in K\).</p>
<p>Since \(H\) is normal, \(K\) acts on \(H\) by conjugation, \(k \cdot h = khk^{-1}\), and the product becomes</p>
\[(h_1k_1)(h_2k_2) = (h_1\; k_1 \cdot h_2)(k_1k_2).\]
<p>This action is a homomorphism \(\varphi\) of \(K\) into \(\Aut(H)\). So the multiplication in \(HK\) depends only on the multiplication in \(H\), the multiplication in \(K\) and the homomorphism \(\varphi\). The semidirect product turns this around: start with abstract groups \(H\), \(K\) and a homomorphism \(\varphi\), and use the last formula to <em>define</em> a group.</p>` },
    { k: 'thm', n: 'Theorem 10', t: 'Construction of the semidirect product', h: String.raw`
<p>Let \(H\) and \(K\) be groups and let \(\varphi\) be a homomorphism from \(K\) into \(\Aut(H)\). Let \(\cdot\) denote the (left) action of \(K\) on \(H\) determined by \(\varphi\). Let \(G\) be the set of ordered pairs \((h, k)\) with \(h \in H\) and \(k \in K\) and define the following multiplication on \(G\):</p>
\[(h_1, k_1)(h_2, k_2) = (h_1\; k_1 \cdot h_2,\ k_1k_2).\]
<ol>
<li>This multiplication makes \(G\) into a group of order \(|G| = |H|\,|K|\).</li>
<li>The sets \(\{(h, 1) \mid h \in H\}\) and \(\{(1, k) \mid k \in K\}\) are subgroups of \(G\), and the maps \(h \mapsto (h, 1)\) for \(h \in H\) and \(k \mapsto (1, k)\) for \(k \in K\) are isomorphisms of these subgroups with the groups \(H\) and \(K\) respectively.</li>
</ol>
<p>Identifying \(H\) and \(K\) with their isomorphic copies in \(G\) described in (2), we have</p>
<ol start="3">
<li>\(H \nsub G\);</li>
<li>\(H \cap K = 1\);</li>
<li>for all \(h \in H\) and \(k \in K\), \(khk^{-1} = k \cdot h = \varphi(k)(h)\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p><span class="step">Step 1: associativity.</span> For \((a, x), (b, y), (c, z) \in G\),</p>
\[\begin{aligned}
\big((a, x)(b, y)\big)(c, z) & = (a\; x \cdot b,\ xy)(c, z) = \big(a\; (x \cdot b)\; (xy) \cdot c,\ xyz\big), \\
(a, x)\big((b, y)(c, z)\big) & = (a, x)(b\; y \cdot c,\ yz) = \big(a\; x \cdot (b\; y \cdot c),\ xyz\big).
\end{aligned}\]
<p>These agree because \(x \cdot (b\; y \cdot c) = (x \cdot b)\,(x \cdot (y \cdot c))\) (each \(\varphi(x)\) is an automorphism of \(H\)) and \(x \cdot (y \cdot c) = (xy) \cdot c\) (\(\varphi\) is a homomorphism).</p>
<p><span class="step">Step 2: identity and inverses.</span> \((1, 1)\) is the identity, and \((h, k)^{-1} = (k^{-1} \cdot h^{-1},\ k^{-1})\); the book leaves these two checks as an exercise. The order of \(G\) is the number of pairs. This proves (1).</p>
<p><span class="step">Step 3: the two subgroups.</span> \((a, 1)(b, 1) = (a\; 1 \cdot b,\ 1) = (ab, 1)\) and \((1, x)(1, y) = (1, xy)\), which proves (2). The two subgroups plainly meet only in \((1, 1)\), which is (4).</p>
<p><span class="step">Step 4: conjugation and normality.</span></p>
\[(1, k)(h, 1)(1, k)^{-1} = (k \cdot h,\ k)(1, k^{-1}) = (k \cdot h\;\; k \cdot 1,\ kk^{-1}) = (k \cdot h,\ 1),\]
<p>which is (5). In particular \(K \le N_G(H)\). Since \((h, k) = (h, 1)(1, k)\) we have \(G = HK\), and certainly \(H \le N_G(H)\), so \(N_G(H) = G\), i.e., \(H \nsub G\). This is (3).</p>` },
    { k: 'def', t: 'Semidirect product', h: String.raw`
<p>Let \(H\) and \(K\) be groups and let \(\varphi\) be a homomorphism from \(K\) into \(\Aut(H)\). The group described in Theorem 10 is called the <b>semidirect product</b> of \(H\) and \(K\) with respect to \(\varphi\) and is denoted by \(H \rtimes_\varphi K\) (when there is no danger of confusion we simply write \(H \rtimes K\)).</p>
<p>The notation is chosen to recall that the copy of \(H\) in \(H \rtimes K\) is the normal "factor". The construction is not symmetric in \(H\) and \(K\), unlike the direct product.</p>` },
    { k: 'prop', n: 'Proposition 11', t: 'When a semidirect product is the direct product', h: String.raw`
<p>Let \(H\) and \(K\) be groups and let \(\varphi : K \to \Aut(H)\) be a homomorphism. Then the following are equivalent:</p>
<ol>
<li>the identity (set) map between \(H \rtimes K\) and \(H \times K\) is a group homomorphism (hence an isomorphism);</li>
<li>\(\varphi\) is the trivial homomorphism from \(K\) into \(\Aut(H)\);</li>
<li>\(K \nsub H \rtimes K\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p><span class="step">(1) implies (2).</span> In \(H \rtimes K\), \((h_1, k_1)(h_2, k_2) = (h_1\; k_1 \cdot h_2,\ k_1k_2)\). By (1) this equals \((h_1h_2, k_1k_2)\). Comparing first coordinates gives \(k_1 \cdot h_2 = h_2\) for all \(h_2 \in H\), \(k_1 \in K\): \(K\) acts trivially on \(H\).</p>
<p><span class="step">(2) implies (3).</span> If \(\varphi\) is trivial, then by Theorem 10(5) the elements of \(H\) commute with those of \(K\). In particular \(H\) normalizes \(K\). Since \(K\) normalizes itself, \(G = HK\) normalizes \(K\).</p>
<p><span class="step">(3) implies (1).</span> If \(K\) is normal in \(H \rtimes K\), then, as in the proof of Theorem 9, for all \(h \in H\) and \(k \in K\) we have \([h, k] \in H \cap K = 1\). So \(hk = kh\) and the action of \(K\) on \(H\) is trivial. The multiplication in the semidirect product is then \((h_1, k_1)(h_2, k_2) = (h_1h_2, k_1k_2)\), the multiplication of the direct product.</p>` },
    { k: 'ex', t: String.raw`(1) Inversion by \(Z_2\): the dihedral groups \(D_{2n}\) and \(D_\infty\)`, h: String.raw`
<p>In all the examples \(G = H \rtimes K\), with \(H\) and \(K\) identified with subgroups of \(G\).</p>
<p>Let \(H\) be any abelian group (even of infinite order) and let \(K = \gen{x} \cong Z_2\). Define \(\varphi : K \to \Aut(H)\) by mapping \(x\) to the automorphism of inversion on \(H\), so that \(x \cdot h = h^{-1}\) for all \(h \in H\). (Inversion is an automorphism because \(H\) is abelian.) Then \(G\) contains the subgroup \(H\) of index \(2\) and</p>
\[xhx^{-1} = h^{-1} \qquad \text{for all } h \in H.\]
<p>If \(H = Z_n\), one recognizes \(G\) as \(D_{2n}\). If \(H = \Z\), the group \(G\) is denoted \(D_\infty\).</p>` },
    { k: 'ex', t: String.raw`(2) \(Z_{2n}\) acting by inversion; the group \(Z_3 \rtimes Z_4\) of order 12`, h: String.raw`
<p>Let \(H\) be any abelian group and let \(K = \gen{x} \cong Z_{2n}\) be cyclic of order \(2n\). Define \(\varphi\) again by mapping \(x\) to inversion, so that \(x^2\) acts as the identity on \(H\). In \(G\), \(xhx^{-1} = h^{-1}\) and \(x^2hx^{-2} = h\) for all \(h \in H\). Thus \(x^2 \in Z(G)\).</p>
<p>In particular, if \(H = Z_3\) and \(K = Z_4\), then \(G\) is a nonabelian group of order \(12\) which is not isomorphic to \(A_4\) or \(D_{12}\), since its Sylow \(2\)-subgroup \(K\) is cyclic of order \(4\).</p>` },
    { k: 'ex', t: String.raw`(3) The generalized quaternion groups \(Q_{2^{n+1}}\)`, h: String.raw`
<p>Let \(H = \gen{h} \cong Z_{2^n}\) and \(K = \gen{x} \cong Z_4\) with \(xhx^{-1} = h^{-1}\) in \(G\). As in the preceding example \(x^2 \in Z(G)\). Since \(x\) inverts \(H\), it inverts the unique subgroup \(\gen{z}\) of order \(2\) in \(H\), where \(z = h^{2^{n-1}}\); thus \(xzx^{-1} = z^{-1} = z\), so \(x\) centralizes \(z\) and \(z \in Z(G)\). Hence \(x^2z \in Z(G)\) and \(\gen{x^2z} \nsub G\). Let \(\ol{G} = G/\gen{x^2z}\). Since \(x^2\) and \(z\) are distinct commuting elements of order \(2\), the order of \(x^2z\) is \(2\), so \(|\ol{G}| = \tfrac{1}{2}|G| = 2^{n+1}\). Factoring out \(x^2z\) identifies \(x^2\) with \(h^{2^{n-1}}\) in the quotient.</p>
<p>When \(n = 2\), both \(\ol{x}\) and \(\ol{h}\) have order \(4\), \(\ol{x}\) inverts \(\ol{h}\) and \(\ol{h}^2 = \ol{x}^2\); it follows that \(\ol{G} \cong Q_8\). In general \(\ol{G}\) has a unique subgroup of order \(2\), namely \(\gen{\ol{x}^2}\), which equals its center. The group \(\ol{G}\) is called the <b>generalized quaternion group</b> of order \(2^{n+1}\):</p>
\[Q_{2^{n+1}} = \gen{h, x \mid h^{2^n} = x^4 = 1,\ x^{-1}hx = h^{-1},\ h^{2^{n-1}} = x^2}.\]
<p>So \(Q_8\) is a <em>quotient</em> of a semidirect product, although it is not itself one.</p>` },
    { k: 'ex', t: String.raw`(4) \(\Q \rtimes \Z\): a conjugate properly contained in the subgroup`, h: String.raw`
<p>Let \(H = \Q\) (under addition) and let \(K = \gen{x} \cong \Z\). Define \(\varphi\) by mapping \(x\) to the map "multiplication by \(2\)" on \(H\), so \(x \cdot h = 2h\). This is an automorphism of \(H\) because it has a two-sided inverse, multiplication by \(\tfrac{1}{2}\).</p>
<p>In \(G\), \(\Z \le \Q\) and the conjugate \(x\Z x^{-1}\) of \(\Z\) is a <em>proper</em> subgroup of \(\Z\), namely \(2\Z\). Thus \(x \notin N_G(\Z)\) even though \(x\Z x^{-1} \le \Z\) (note that \(x^{-1}\Z x\) is not contained in \(\Z\)). So to prove that an element \(g\) normalizes a subgroup \(A\) of an <em>infinite</em> group it is not sufficient to show that the conjugate of \(A\) by \(g\) is contained in \(A\); for finite groups that is sufficient.</p>` },
    { k: 'ex', t: '(5) The holomorph of a group', h: String.raw`
<p>For any group \(H\) let \(K = \Aut(H)\) with \(\varphi\) the identity map from \(K\) to \(\Aut(H)\). The semidirect product \(H \rtimes \Aut(H)\) is called the <b>holomorph</b> of \(H\) and is denoted \(\operatorname{Hol}(H)\). The following isomorphisms are stated by the book, with the verifications left to the exercises.</p>
<p>(a) \(\operatorname{Hol}(Z_2 \times Z_2) \cong S_4\).</p>
<p>(b) If \(|G| = n\) and \(\pi : G \to S_n\) is the left regular representation (<a href="#s4-2">§4.2</a>), then \(N_{S_n}(\pi(G)) \cong \operatorname{Hol}(G)\). In particular, since the left regular representation of a generator of \(Z_n\) is an \(n\)-cycle in \(S_n\), for any \(n\)-cycle \((1\,2\,\dots\,n)\):</p>
\[N_{S_n}(\gen{(1\,2\,\dots\,n)}) \cong \operatorname{Hol}(Z_n) = Z_n \rtimes \Aut(Z_n).\]
<p>This group has order \(n\varphi(n)\), where \(\varphi\) here is Euler's function.</p>` },
    { k: 'ex', t: String.raw`(6) A nonabelian group of order \(pq\)`, h: String.raw`
<p>Let \(p\) and \(q\) be primes with \(p \lt q\), let \(H = Z_q\) and \(K = Z_p\). If \(p\) does not divide \(q - 1\), every group of order \(pq\) is cyclic (<a href="#s4-5">§4.5</a>); consistently, there is then no nontrivial homomorphism from \(Z_p\) into \(\Aut(Z_q)\), which is cyclic of order \(q - 1\) (<a href="#s4-4/i-proposition-17">Proposition 17</a> of §4.4).</p>
<p>Assume now that \(p \mid q - 1\). By Cauchy's Theorem, \(\Aut(Z_q)\) contains a subgroup of order \(p\) (which is unique because \(\Aut(Z_q)\) is cyclic). Thus there is a nontrivial homomorphism \(\varphi\) from \(K\) into \(\Aut(H)\). The associated group \(G = H \rtimes K\) has order \(pq\), and \(K\) is not normal in \(G\) by Proposition 11. In particular \(G\) is nonabelian. It is shown below that \(G\) is, up to isomorphism, the unique nonabelian group of order \(pq\). If \(p = 2\), \(G\) must be isomorphic to \(D_{2q}\).</p>` },
    { k: 'ex', t: String.raw`(7) Two nonabelian groups of order \(p^3\), \(p\) odd`, h: String.raw`
<p>Let \(p\) be an odd prime.</p>
<p><b>First group.</b> Let \(H = Z_p \times Z_p\) and \(K = Z_p\). By <a href="#s4-4/i-proposition-17">Proposition 17</a> of §4.4, \(\Aut(H) \cong \GL_2(\F_p)\) and \(|\GL_2(\F_p)| = (p^2 - 1)(p^2 - p)\). Since \(p\) divides \(|\Aut(H)|\), by Cauchy's Theorem \(H\) has an automorphism of order \(p\), so there is a nontrivial homomorphism \(\varphi : K \to \Aut(H)\) and \(H \rtimes K\) is a nonabelian group of order \(p^3\). Explicitly, if \(H = \gen{a} \times \gen{b}\) and \(x\) is a generator of \(K\), let</p>
\[x \cdot a = ab \qquad \text{and} \qquad x \cdot b = b.\]
<p>With respect to the \(\F_p\)-basis \(a, b\) of the \(2\)-dimensional vector space \(H\), the action of \(x\) has matrix \(\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} \in \GL_2(\F_p)\). The resulting group has the presentation</p>
\[\gen{x, a, b \mid x^p = a^p = b^p = 1,\ ab = ba,\ xax^{-1} = ab,\ xbx^{-1} = b}.\]
<p>It is generated by \(\{x, a\}\) and is called the <b>Heisenberg group</b> over \(\Z/p\Z\).</p>
<p><b>Second group.</b> Let \(H = Z_{p^2}\) and \(K = Z_p\). Then \(\Aut(H) \cong Z_{p(p-1)}\), so \(H\) admits an automorphism of order \(p\) and there is a nontrivial \(\varphi : K \to \Aut(H)\). If \(H = \gen{y}\) and \(x\) generates \(K\), then \(x \cdot y = y^{1+p}\), and the semidirect product has the presentation</p>
\[\gen{x, y \mid x^p = y^{p^2} = 1,\ xyx^{-1} = y^{1+p}}.\]
<p>These two groups are not isomorphic: the first contains no element of order \(p^2\) (an exercise in the book), and the second clearly does, namely \(y\).</p>
<p>For \(p = 2\) both constructions are valid but both give \(D_8\) (an exercise in the book).</p>` },
    { k: 'ex', t: '(8) A group of order 96 with an element of the commutator subgroup that is not a commutator', h: String.raw`
<p>Let \(H = Q_8 \times (Z_2 \times Z_2) = \gen{i, j} \times (\gen{a} \times \gen{b})\) and let \(K = \gen{y} \cong Z_3\). The map defined by</p>
\[i \mapsto j, \qquad j \mapsto k = ij, \qquad a \mapsto b, \qquad b \mapsto ab\]
<p>gives an automorphism of \(H\) of order \(3\). Let \(\varphi : K \to \Aut(H)\) map \(y\) to this automorphism, and let \(G = H \rtimes K\), so that \(y \cdot i = j\), \(y \cdot j = k\), \(y \cdot a = b\), \(y \cdot b = ab\).</p>
<p>The group \(G\) is a nonabelian group of order \(96\) with the property that the element \(i^2a \in G'\), but \(i^2a\) cannot be expressed as a single commutator \([x, y]\) for any \(x, y \in G\). (The book describes the verification as an elementary calculation and omits it.)</p>` },
    { k: 'thm', n: 'Theorem 12', t: 'Recognition theorem for semidirect products', h: String.raw`
<p>Suppose \(G\) is a group with subgroups \(H\) and \(K\) such that</p>
<ol>
<li>\(H \nsub G\), and</li>
<li>\(H \cap K = 1\).</li>
</ol>
<p>Let \(\varphi : K \to \Aut(H)\) be the homomorphism defined by mapping \(k \in K\) to the automorphism of left conjugation by \(k\) on \(H\). Then \(HK \cong H \rtimes K\). In particular, if \(G = HK\) with \(H\) and \(K\) satisfying (1) and (2), then \(G\) is the semidirect product of \(H\) and \(K\).</p>`, pl: 'Proof', p: String.raw`
<p>Since \(H \nsub G\), \(HK\) is a subgroup of \(G\). By Proposition 8 of §5.4 every element of \(HK\) can be written uniquely in the form \(hk\) with \(h \in H\) and \(k \in K\). Thus the map \(hk \mapsto (h, k)\) is a bijection of sets from \(HK\) onto \(H \rtimes K\). It is a homomorphism by the computation that motivated the definition:</p>
\[(h_1k_1)(h_2k_2) = h_1(k_1h_2k_1^{-1})\,k_1k_2 \longmapsto (h_1\; k_1 \cdot h_2,\ k_1k_2) = (h_1, k_1)(h_2, k_2),\]
<p>where \(k \cdot h = khk^{-1}\) is the action determined by \(\varphi\).</p>` },
    { k: 'def', t: 'Complement', h: String.raw`
<p>Let \(H\) be a subgroup of the group \(G\). A subgroup \(K\) of \(G\) is called a <b>complement</b> for \(H\) in \(G\) if \(G = HK\) and \(H \cap K = 1\).</p>
<p>With this terminology, the criterion for recognizing a semidirect product is that there must exist a complement for some proper <em>normal</em> subgroup of \(G\). Not every group is the semidirect product of two of its proper subgroups (for example, a simple group is not).</p>` },
    { k: 'rem', t: 'Strategy for classifying groups of order n', h: String.raw`
<p>To classify groups of order \(n\) using Theorem 12:</p>
<ol>
<li>show every group of order \(n\) has proper subgroups \(H\) and \(K\) satisfying the hypothesis of Theorem 12 with \(G = HK\);</li>
<li>find all possible isomorphism types for \(H\) and \(K\);</li>
<li>for each pair \(H, K\) found in (2) find all possible homomorphisms \(\varphi : K \to \Aut(H)\);</li>
<li>for each triple \(H, K, \varphi\) found in (3) form the semidirect product \(H \rtimes K\) (so any group \(G\) of order \(n\) is isomorphic to one of these explicitly constructed groups), and among all these semidirect products determine which pairs are isomorphic.</li>
</ol>
<p>For small \(n\) the subgroups come from Sylow's Theorem; normality of \(H\) comes from the conjugacy part of Sylow's Theorem or other criteria of Chapter 4, and when \(|H|\) and \(|K|\) are relatively prime, \(H \cap K = 1\) holds by Lagrange's Theorem. The number of homomorphisms is reduced by symmetries such as replacing one generator of a cyclic \(K\) by another. An exercise in the book makes this precise: if \(K\) is cyclic and \(\varphi_1(K)\), \(\varphi_2(K)\) are conjugate subgroups of \(\Aut(H)\) (with \(\varphi_1, \varphi_2\) injective if \(K\) is infinite), then \(H \rtimes_{\varphi_1} K \cong H \rtimes_{\varphi_2} K\).</p>
<p>The approach does not work for arbitrary \(n\). For example \(Q_8\) is not a semidirect product, since no proper nontrivial subgroup has a complement. Empirically the process works well when \(n\) is not divisible by a large power of any prime; only a small percentage of the groups of order \(p^\alpha\) for large \(\alpha\) are nontrivial semidirect products.</p>` },
    { k: 'ex', t: String.raw`Classification: groups of order \(pq\), \(p \lt q\) primes`, h: String.raw`
<p>Let \(G\) be any group of order \(pq\), let \(P \in \Syl_p(G)\) and \(Q \in \Syl_q(G)\). By the Sylow analysis of <a href="#s4-5">§4.5</a>, \(Q \nsub G\), so \(G \cong Q \rtimes P\) for some \(\varphi : P \to \Aut(Q)\). Since \(P\) and \(Q\) have prime order they are cyclic, and \(\Aut(Q)\) is cyclic of order \(q - 1\).</p>
<p>If \(p\) does not divide \(q - 1\), the only homomorphism from \(P\) to \(\Aut(Q)\) is the trivial one, so the only semidirect product is the direct product: \(G\) is cyclic.</p>
<p>If \(p \mid q - 1\), let \(P = \gen{y}\). Since \(\Aut(Q)\) is cyclic it contains a unique subgroup of order \(p\), say \(\gen{\gamma}\), and any homomorphism \(\varphi : P \to \Aut(Q)\) must map \(y\) to a power of \(\gamma\). So there are \(p\) homomorphisms \(\varphi_i\), given by \(\varphi_i(y) = \gamma^i\), \(0 \le i \le p - 1\). Since \(\varphi_0\) is trivial, \(Q \rtimes_{\varphi_0} P \cong Q \times P\). Each \(\varphi_i\) with \(i \ne 0\) gives a nonabelian group \(G_i\) of order \(pq\). These groups are all isomorphic, because for each \(i \gt 0\) there is a generator \(y_i\) of \(P\) with \(\varphi_i(y_i) = \gamma\); up to the choice of an (arbitrary) generator of \(P\), the semidirect products are the same.</p>
<p><b>Conclusion.</b> If \(p \nmid q - 1\), the only group of order \(pq\) is \(Z_{pq}\). If \(p \mid q - 1\), there are exactly two: \(Z_{pq}\) and one nonabelian group \(Z_q \rtimes Z_p\).</p>` },
    { k: 'ex', t: 'Classification: groups of order 30', h: String.raw`
<p>Every group \(G\) of order \(30\) contains a subgroup \(H\) of order \(15\) (<a href="#s4-5">§4.5</a>). By the preceding example \(H\) is cyclic, and \(H\) is normal in \(G\) (index \(2\)). By Sylow's Theorem there is a subgroup \(K\) of order \(2\). Thus \(G = HK\) and \(H \cap K = 1\), so \(G \cong H \rtimes K\) for some \(\varphi : K \to \Aut(H)\). By <a href="#s4-4/i-proposition-16">Proposition 16</a> of §4.4,</p>
\[\Aut(Z_{15}) \cong (\Z/15\Z)^\times \cong Z_4 \times Z_2.\]
<p>Alternatively, writing \(H = \gen{a} \times \gen{b} \cong Z_5 \times Z_3\), the two factors are characteristic in \(H\), so \(\Aut(H) \cong \Aut(Z_5) \times \Aut(Z_3)\). In particular \(\Aut(H)\) contains precisely three elements of order \(2\):</p>
\[\{a \mapsto a,\ b \mapsto b^{-1}\}, \qquad \{a \mapsto a^{-1},\ b \mapsto b\}, \qquad \{a \mapsto a^{-1},\ b \mapsto b^{-1}\}.\]
<p>So there are three nontrivial homomorphisms from \(K = \gen{k}\) into \(\Aut(H)\), and the trivial one gives \(H \times K \cong Z_{30}\).</p>
<p>If \(k \cdot a = a\) and \(k \cdot b = b^{-1}\), then \(k\) centralizes the element \(a\) of order \(5\), and \(G_1 = \gen{a} \times \gen{b, k} \cong Z_5 \times D_6\).</p>
<p>If \(k \cdot a = a^{-1}\) and \(k \cdot b = b\), then \(k\) centralizes the element \(b\) of order \(3\), and \(G_2 = \gen{b} \times \gen{a, k} \cong Z_3 \times D_{10}\).</p>
<p>If \(k \cdot a = a^{-1}\) and \(k \cdot b = b^{-1}\), then \(k\) inverts \(H\), and \(G_3 \cong D_{30}\).</p>
<p>These groups are pairwise nonisomorphic since their centers have orders \(30\) (the abelian case), \(5\) (for \(G_1\)), \(3\) (for \(G_2\)) and \(1\) (for \(G_3\)). The procedure produces no group that could not have been built from direct products, but the argument proves that this is the <em>complete</em> list of groups of order \(30\).</p>` },
    { k: 'ex', t: 'Classification: groups of order 12', h: String.raw`
<p>Let \(G\) be a group of order \(12\), let \(V \in \Syl_2(G)\) and \(T \in \Syl_3(G)\). By <a href="#s4-5">§4.5</a> either \(V\) or \(T\) is normal in \(G\). By Lagrange's Theorem \(V \cap T = 1\), so \(G\) is a semidirect product. Note \(V \cong Z_4\) or \(Z_2 \times Z_2\), and \(T \cong Z_3\).</p>
<p><span class="step">Case 1: \(V \nsub G\).</span> We need all homomorphisms from \(T\) into \(\Aut(V)\). If \(V \cong Z_4\), then \(\Aut(V) \cong Z_2\) and there are no nontrivial homomorphisms; the only group of order \(12\) with a normal cyclic Sylow \(2\)-subgroup is \(Z_{12}\). If \(V \cong Z_2 \times Z_2\), then \(\Aut(V) \cong S_3\), which has a unique subgroup of order \(3\), say \(\gen{\gamma}\). If \(T = \gen{y}\) there are three homomorphisms \(\varphi_i(y) = \gamma^i\), \(i = 0, 1, 2\). The trivial one \(\varphi_0\) gives \(Z_2 \times Z_2 \times Z_3\). The homomorphisms \(\varphi_1\) and \(\varphi_2\) give isomorphic semidirect products, because they differ only in the choice of a generator for \(T\) (\(\varphi_1(y) = \gamma\) and \(\varphi_2(y') = \gamma\) where \(y' = y^2\)). The unique nonabelian group in this case is \(A_4\).</p>
<p><span class="step">Case 2: \(T \nsub G\).</span> We need all homomorphisms from \(V\) into \(\Aut(T) = \gen{\lambda} \cong Z_2\), where \(\lambda\) inverts \(T\). If \(V = \gen{x} \cong Z_4\), there are two: the trivial one, giving \(Z_3 \times Z_4 \cong Z_{12}\), and the one sending \(x\) to \(\lambda\), giving the group \(Z_3 \rtimes Z_4\) of Example (2). If \(V = \gen{a} \times \gen{b} \cong Z_2 \times Z_2\), there are precisely three nontrivial homomorphisms, determined by their kernels, which are the three subgroups of order \(2\) in \(V\). For example \(\varphi_1(a) = \lambda\), \(\varphi_1(b) = \lambda\) has kernel \(\gen{ab}\): both \(a\) and \(b\) invert \(T\) and \(ab\) centralizes \(T\). All three give groups isomorphic to \(S_3 \times Z_2\), where the \(Z_2\) direct factor is the kernel of \(\varphi_i\); for example</p>
\[T \rtimes_{\varphi_1} V = \gen{a, T} \times \gen{ab}.\]
<p><b>Conclusion.</b> There are precisely \(5\) groups of order \(12\), three of which are nonabelian: \(Z_{12}\), \(Z_6 \times Z_2\), \(A_4\), \(D_{12} \cong S_3 \times Z_2\) and \(Z_3 \rtimes Z_4\).</p>` },
    { k: 'ex', t: String.raw`Classification: groups of order \(p^3\), \(p\) an odd prime`, h: String.raw`
<p>Let \(G\) be a group of order \(p^3\), \(p\) an odd prime, and assume \(G\) is not cyclic. By an exercise of §5.4, the map \(x \mapsto x^p\) is a homomorphism from \(G\) into \(Z(G)\), and the kernel of this homomorphism has order \(p^2\) or \(p^3\). In the former case \(G\) contains an element of order \(p^2\); in the latter every nonidentity element of \(G\) has order \(p\).</p>
<p><span class="step">Case 1: \(G\) has an element \(x\) of order \(p^2\).</span> Let \(H = \gen{x}\). Since \(H\) has index \(p\), it is normal in \(G\) (<a href="#s4-2/i-corollary-5">Corollary 5</a> of §4.2). If \(E\) is the kernel of the \(p\)-th power map, then \(E \cong Z_p \times Z_p\) and \(E \cap H = \gen{x^p}\). Let \(y\) be any element of \(E - H\) and \(K = \gen{y}\). Then \(H \cap K = 1\), so \(G \cong Z_{p^2} \rtimes Z_p\) for some \(\varphi : K \to \Aut(H)\). If \(\varphi\) is trivial, \(G \cong Z_{p^2} \times Z_p\). Otherwise: \(\Aut(H) \cong Z_{p(p-1)}\) is cyclic, so it contains a unique subgroup of order \(p\), namely \(\gen{\gamma}\) with \(\gamma(x) = x^{1+p}\). Up to the choice of a generator of \(K\) there is only one nontrivial homomorphism, \(\varphi(y) = \gamma\), hence a unique nonabelian group in this case: the second group of Example (7).</p>
<p><span class="step">Case 2: every nonidentity element of \(G\) has order \(p\).</span> Let \(H\) be any subgroup of order \(p^2\) (one exists, by an exercise of <a href="#s4-3">§4.3</a>); necessarily \(H \cong Z_p \times Z_p\). Let \(K = \gen{y}\) for any \(y \in G - H\). Since \(H\) has index \(p\), \(H \nsub G\), and \(H \cap K = 1\). So \(G \cong (Z_p \times Z_p) \rtimes Z_p\) for some \(\varphi\). If \(\varphi\) is trivial, \(G \cong Z_p \times Z_p \times Z_p\). Otherwise: \(\Aut(H) \cong \GL_2(\F_p)\) has order \((p^2 - 1)(p^2 - p)\), so a Sylow \(p\)-subgroup of \(\Aut(H)\) has order \(p\) and all subgroups of order \(p\) in \(\Aut(H)\) are conjugate. Each is conjugate to \(\gen{\gamma}\) with \(\gamma(a) = ab\), \(\gamma(b) = b\) for \(H = \gen{a} \times \gen{b}\). By the exercise on conjugate images quoted in the strategy above, there is a unique isomorphism type of nonabelian semidirect product in this case: the Heisenberg group of Example (7).</p>
<p><b>Conclusion.</b> The two nonabelian groups have kernels of the \(p\)-th power map of different orders, so they are not isomorphic. Together with the abelian groups \(Z_{p^3}\), \(Z_{p^2} \times Z_p\) and \(Z_p \times Z_p \times Z_p\), there are exactly five groups of order \(p^3\) for \(p\) odd, two of them nonabelian.</p>` }
  ]);
})();
