/* §4.4 Automorphisms */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c4', {
    id: 's4-4', num: '4.4', title: 'Automorphisms', page: 133,
    blurb: 'Symmetries of a group. Conjugation maps N(H)/C(H) into Aut(H); characteristic subgroups; automorphisms of cyclic groups.',
    html: String.raw`
<p class="lede">An automorphism of \(G\) is a symmetry of the group itself: a permutation of its elements that respects the multiplication. Conjugation by elements of \(G\) acts on a normal subgroup \(H\) by automorphisms, so \(G/C_G(H)\) sits inside \(\Aut(H)\). Because \(\Aut(H)\) is often small and computable, this restricts how \(H\) can sit inside \(G\), sometimes enough to force \(G\) to be abelian.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: a relabeling the multiplication table cannot detect">
<p>A square has symmetries. A group has symmetries too: ways to rename its elements so that every product stays correct, \(\alpha(ab) = \alpha(a)\alpha(b)\). In \(\Z/n\Z\), negation \(x \mapsto -x\) is one. In \(V_4 = \{1, a, b, c\}\) the rule "the product of two different nonidentity elements is the third" does not single out any of \(a, b, c\), so every permutation of them is an automorphism.</p>
<p>An automorphism preserves everything that is defined by the multiplication alone: the identity, orders of elements, generators, the center, the collection of subgroups. It need not fix any particular element or subgroup.</p>
<p>Keep the two levels apart. Elements of \(G\) are multiplied in \(G\). Elements of \(\Aut(G)\) are maps, and they are multiplied by composition.</p>
</div>

<h2>Conjugation acts by automorphisms</h2>
<div class="def" data-label="Definition: automorphism">
<p>An isomorphism from a group \(G\) onto itself is an <b>automorphism</b> of \(G\). The set of all automorphisms of \(G\) is denoted \(\Aut(G)\); it is a group under composition, a subgroup of \(S_G\).</p>
</div>
<div class="thm" data-label="Proposition 13">
<p>Let \(H\) be a normal subgroup of the group \(G\). Then \(G\) acts by conjugation on \(H\) as automorphisms of \(H\): for each \(g \in G\) the map \(h \mapsto ghg^{-1}\) is an automorphism of \(H\). The permutation representation afforded by this action is a homomorphism of \(G\) into \(\Aut(H)\) with kernel \(C_G(H)\). In particular \(G/C_G(H)\) is isomorphic to a subgroup of \(\Aut(H)\).</p>
</div>
<div class="thm" data-label="Corollaries 14 and 15">
<p>If \(K\) is any subgroup of \(G\) and \(g \in G\), then \(K \cong gKg^{-1}\). Conjugate elements and conjugate subgroups have the same order.</p>
<p>For any subgroup \(H\) of \(G\), the quotient \(N_G(H)/C_G(H)\) is isomorphic to a subgroup of \(\Aut(H)\). In particular \(G/Z(G)\) is isomorphic to a subgroup of \(\Aut(G)\).</p>
</div>
<div class="idea" data-label="What is new compared with §4.3">
<p>In <a href="#s4-3">§4.3</a> conjugation gave permutations: a homomorphism \(G \to S_H\). But conjugation also respects products, \(g(hk)g^{-1} = (ghg^{-1})(gkg^{-1})\), so its image lies in the far smaller group \(\Aut(H)\). If \(H \cong Z_7\), then \(S_H\) has \(7! = 5040\) elements while \(\Aut(H)\) has \(6\). The smaller the target, the more Lagrange's Theorem says about what maps into it.</p>
</div>
<div class="idea" data-label="How to picture the quotient N/C">
<p>\(N_G(H)\) is the set of elements whose conjugation sends \(H\) to itself as a set. \(C_G(H)\) is the set of those that fix every element of \(H\). Two elements of the normalizer give the same automorphism of \(H\) exactly when they differ by an element of the centralizer. So \(N_G(H)/C_G(H)\) is the group of automorphisms of \(H\) that conjugation inside \(G\) actually produces. It can be a proper subgroup of \(\Aut(H)\), and that is the point: its order divides both \(|G|\) and \(|\Aut(H)|\).</p>
</div>
<div class="def" data-label="Definition: inner automorphism">
<p>Conjugation by \(g \in G\) is called an <b>inner automorphism</b> of \(G\). The subgroup of \(\Aut(G)\) consisting of all inner automorphisms is denoted \(\Inn(G)\). By Corollary 15, \(\Inn(G) \cong G/Z(G)\).</p>
</div>
<div class="eg" data-label="Examples">
<p>\(\Inn(G) = 1\) exactly when \(G\) is abelian. \(\Inn(D_8) \cong D_8/\gen{r^2} \cong V_4\) and \(\Inn(Q_8) \cong Q_8/\gen{-1} \cong V_4\). For \(n \ge 3\), \(Z(S_n) = 1\), so \(\Inn(S_n) \cong S_n\).</p>
<p>In \(A_4\) the subgroup \(V = \{1, a, b, c\}\) with \(a = (1\,2)(3\,4)\), \(b = (1\,3)(2\,4)\), \(c = (1\,4)(2\,3)\) is normal. Conjugation by \((1\,2\,3)\) sends \(a \mapsto c\), \(c \mapsto b\), \(b \mapsto a\): a nontrivial automorphism of \(V\).</p>
</div>
<div class="warn" data-label="Pitfall: inner in which group?">
<p>Conjugation by \(g \in G\) restricted to a normal subgroup \(H\) is an automorphism of \(H\), but it need not be an <em>inner</em> automorphism of \(H\): that would require conjugation by an element of \(H\). In the example above \(V\) is abelian, so \(\Inn(V) = 1\), yet \(A_4\) acts on \(V\) nontrivially. And an abelian group can have many automorphisms even though none is inner: \(\Aut(V_4) \cong S_3\).</p>
</div>

<h2>Characteristic subgroups</h2>
<div class="def" data-label="Definition: characteristic">
<p>A subgroup \(H\) of \(G\) is <b>characteristic</b> in \(G\), written \(H \operatorname{char} G\), if every automorphism of \(G\) maps \(H\) to itself: \(\sigma(H) = H\) for all \(\sigma \in \Aut(G)\).</p>
</div>
<div class="idea" data-label="Normal versus characteristic">
<p>Normal means invariant under the inner automorphisms. Characteristic means invariant under all automorphisms, so it is a stronger condition. A subgroup that can be described without making choices is characteristic: the center, or the unique subgroup of a given order (so every subgroup of a cyclic group).</p>
<p>The payoff is a repair for the fact that normality is not transitive. In \(D_8\), \(\gen{s} \nsub \gen{s, r^2} \nsub D_8\) but \(\gen{s}\) is not normal in \(D_8\). However, if \(K \operatorname{char} H\) and \(H \nsub G\), then \(K \nsub G\): conjugation by \(g \in G\) restricts to an automorphism of \(H\) (Proposition 13), possibly not inner, and \(K\) is preserved by every automorphism of \(H\).</p>
</div>

<h2>Automorphism groups you can compute</h2>
<div class="thm" data-label="Proposition 16">
<p>The automorphism group of the cyclic group of order \(n\) is isomorphic to \((\Z/n\Z)^\times\), an abelian group of order \(\varphi(n)\), where \(\varphi\) is Euler's function.</p>
</div>
<div class="idea" data-label="Why it is true: follow the generator">
<p>Let \(Z_n = \gen{x}\). A homomorphism out of a cyclic group is determined by where the generator goes, and an automorphism must send \(x\) to another generator, that is, to \(x^a\) with \(\gcd(a, n) = 1\). Call this map \(\psi_a\); it raises every element to the power \(a\). Doing \(\psi_b\) and then \(\psi_a\) raises to the power \(ab\), so composing automorphisms is multiplying residues: \(\psi_a \mapsto \bar a\) is an isomorphism \(\Aut(Z_n) \to (\Z/n\Z)^\times\).</p>
<p>For \(n = 8\) the automorphisms are \(\psi_1, \psi_3, \psi_5, \psi_7\), and \(3^2 \equiv 5^2 \equiv 7^2 \equiv 1 \pmod 8\), so \(\Aut(Z_8) \cong V_4\). The automorphism group of a cyclic group is abelian but need not be cyclic.</p>
</div>
<div class="thm" data-label="Proposition 17 (proofs come later in the book)">
<ol>
<li>If \(p\) is an odd prime, \(\Aut(Z_{p^n})\) is cyclic of order \(p^{n-1}(p-1)\); in particular \(\Aut(Z_p)\) is cyclic of order \(p - 1\).</li>
<li>For \(n \ge 3\), \(\Aut(Z_{2^n}) \cong Z_2 \times Z_{2^{n-2}}\), which is not cyclic.</li>
<li>If \(V\) is an abelian group of order \(p^n\) with \(pv = 0\) for all \(v \in V\) (an <b>elementary abelian</b> group), then \(V\) is an \(n\)-dimensional vector space over \(\F_p\) and \(\Aut(V) \cong \GL_n(\F_p)\).</li>
<li>For \(n \ne 6\), \(\Aut(S_n) = \Inn(S_n)\); for \(n = 6\), \(|\Aut(S_6) : \Inn(S_6)| = 2\).</li>
<li>\(\Aut(D_8) \cong D_8\) and \(\Aut(Q_8) \cong S_4\).</li>
</ol>
</div>
<div class="eg" data-label="How these are used: groups of order pq and of order 45">
<p>Let \(|G| = pq\) with primes \(p \lt q\) and \(p \nmid q - 1\). If \(Z(G) \ne 1\), then \(G/Z(G)\) is cyclic and \(G\) is abelian. Otherwise the class equation produces an element of order \(q\); the subgroup \(H\) it generates has index \(p\), the smallest prime, so \(H \nsub G\) by <a href="#s4-2/i-corollary-5">Corollary 5</a>, and \(C_G(H) = H\). Then \(G/H\), of order \(p\), embeds in \(\Aut(H)\), of order \(q - 1\). That contradicts \(p \nmid q - 1\). So \(G\) is abelian (in fact cyclic): every group of order \(15\) is cyclic.</p>
<p>Let \(|G| = 45\) and let \(P \nsub G\) have order \(9\). Then \(P\) is abelian, so \(P \le C_G(P)\) and \(|G/C_G(P)|\) is \(1\) or \(5\). But \(|\Aut(P)|\) is \(6\) (if \(P \cong Z_9\)) or \(48\) (if \(P \cong Z_3 \times Z_3\), where \(\Aut(P) \cong \GL_2(\F_3)\)). Neither is divisible by \(5\), so \(C_G(P) = G\): \(P\) is central, \(G/Z(G)\) is cyclic, and \(G\) is abelian.</p>
</div>

<h2>See it</h2>
<p>Each unit \(a\) modulo \(n\) gives the automorphism \(x \mapsto ax\) of \(\Z/n\Z\), drawn as arrows on the clock. With \(n = 8\), move the multiplier through \(3, 5, 7\): the arrows only swap points in pairs, so every automorphism has order \(1\) or \(2\). Then set \(n = 7\) and \(a = 3\): the six nonzero points form a single cycle, so this automorphism has order \(6\) and \(\Aut(\Z/7\Z)\) is cyclic.</p>
<div class="demo" data-demo="aut-cyclic" data-n="8"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Let \(Z_n = \gen{x}\). Is \(x^k \mapsto x^{2k}\) an automorphism of \(Z_9\)? Of \(Z_8\)?</summary><div class="sol">
<p>Of \(Z_9\), yes: \(\gcd(2, 9) = 1\), so \(x^2\) is a generator. In fact \(2\) has order \(6\) in \((\Z/9\Z)^\times\) (powers \(2, 4, 8, 7, 5, 1\)), so this automorphism generates \(\Aut(Z_9)\). Of \(Z_8\), no: the map is a homomorphism, but \(x^2\) has order \(4\), so the image is a proper subgroup.</p>
</div></details>
<details class="ex"><summary>Why is a normal subgroup of order \(2\) always contained in the center?</summary><div class="sol">
<p>Let \(H = \{1, h\} \nsub G\). The only automorphism of \(H\) is the identity, so \(G/C_G(H)\), a subgroup of \(\Aut(H) = 1\), is trivial: \(C_G(H) = G\). Directly: \(ghg^{-1}\) is a nonidentity element of \(H\), so it equals \(h\).</p>
</div></details>
<details class="ex"><summary>The argument above shows groups of order \(15\) are abelian. Where does it break for order \(21\)?</summary><div class="sol">
<p>At the last step. A normal subgroup \(H \cong Z_7\) has \(\Aut(H) \cong (\Z/7\Z)^\times\) of order \(6\), and \(3\) divides \(6\). So a quotient of order \(3\) <em>can</em> embed in \(\Aut(H)\): an element of order \(3\) may conjugate a generator \(x\) of \(H\) to \(x^2\) (note \(2^3 \equiv 1 \pmod 7\)). A nonabelian group of order \(21\) built this way does exist; see <a href="#s5-5">§5.5</a>.</p>
</div></details>
<details class="ex"><summary>Show that \(Z(G)\) is characteristic in \(G\), and give a normal subgroup that is not characteristic.</summary><div class="sol">
<p>Let \(\alpha \in \Aut(G)\) and \(z \in Z(G)\). For any \(g\), \(\alpha(z)\alpha(g) = \alpha(zg) = \alpha(gz) = \alpha(g)\alpha(z)\), and \(\alpha(g)\) runs over all of \(G\), so \(\alpha(z) \in Z(G)\). Applying this to \(\alpha^{-1}\) as well gives \(\alpha(Z(G)) = Z(G)\).</p>
<p>In \(V_4 = \{1, a, b, c\}\) the subgroup \(\gen{a}\) is normal, since \(V_4\) is abelian, but the automorphism that swaps \(a\) and \(b\) moves it to \(\gen{b}\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>Conjugation on a normal subgroup \(H\) gives \(G/C_G(H) \hookrightarrow \Aut(H)\); in general \(N_G(H)/C_G(H) \hookrightarrow \Aut(H)\). Compute \(|\Aut(H)|\) (for cyclic \(H\) it is \(\varphi(|H|)\)), compare with \(|G|\), and if the only common divisor is \(1\), then \(H\) is central. Characteristic subgroups of normal subgroups are normal.</p>
</div>`
  });

  DF.detail('s4-4', [
    { k: 'def', t: 'Automorphism; the automorphism group', h: String.raw`
<p>Let \(G\) be a group. An isomorphism from \(G\) onto itself is called an <b>automorphism</b> of \(G\). The set of all automorphisms of \(G\) is denoted by \(\Aut(G)\).</p>
<p>\(\Aut(G)\) is a group under composition of automorphisms, the <b>automorphism group</b> of \(G\) (the verification is left as an exercise). Automorphisms of \(G\) are in particular permutations of the set \(G\), so \(\Aut(G) \le S_G\).</p>` },
    { k: 'prop', n: 'Proposition 13', t: 'Conjugation acts on a normal subgroup by automorphisms', h: String.raw`
<p>Let \(H\) be a normal subgroup of the group \(G\). Then \(G\) acts by conjugation on \(H\) as automorphisms of \(H\). More specifically, the action of \(G\) on \(H\) by conjugation is defined for each \(g \in G\) by</p>
\[ h \mapsto ghg^{-1} \qquad \text{for each } h \in H . \]
<p>For each \(g \in G\), conjugation by \(g\) is an automorphism of \(H\). The permutation representation afforded by this action is a homomorphism of \(G\) into \(\Aut(H)\) with kernel \(C_G(H)\). In particular, \(G/C_G(H)\) is isomorphic to a subgroup of \(\Aut(H)\).</p>`, pl: 'Proof', p: String.raw`
<p>Let \(\varphi_g\) be conjugation by \(g\). Because \(H \nsub G\), \(\varphi_g\) maps \(H\) to itself. Conjugation is an action, so \(\varphi_1 = \id\) and \(\varphi_a \circ \varphi_b = \varphi_{ab}\); hence each \(\varphi_g\) is a bijection of \(H\) with inverse \(\varphi_{g^{-1}}\). Each \(\varphi_g\) is a homomorphism, because for \(h, k \in H\)</p>
\[ \varphi_g(hk) = g(hk)g^{-1} = gh(g^{-1}g)kg^{-1} = (ghg^{-1})(gkg^{-1}) = \varphi_g(h)\varphi_g(k) . \]
<p>So \(\varphi_g \in \Aut(H)\), and the permutation representation \(\psi : G \to S_H\), \(\psi(g) = \varphi_g\), has image in \(\Aut(H)\). Finally</p>
\[ \ker\psi = \{g \in G : ghg^{-1} = h \text{ for all } h \in H\} = C_G(H) , \]
<p>and the First Isomorphism Theorem gives \(G/C_G(H) \cong \psi(G) \le \Aut(H)\).</p>` },
    { k: 'cor', n: 'Corollary 14', t: 'Conjugate subgroups are isomorphic', h: String.raw`
<p>If \(K\) is any subgroup of the group \(G\) and \(g \in G\), then \(K \cong gKg^{-1}\). Conjugate elements and conjugate subgroups have the same order.</p>`, pl: 'Proof', p: String.raw`
<p>Take \(H = G\) in Proposition 13: conjugation by \(g\) is an automorphism of \(G\). An automorphism restricts to an isomorphism from \(K\) onto its image \(gKg^{-1}\), and it preserves the order of every element.</p>` },
    { k: 'cor', n: 'Corollary 15', t: String.raw`\(N_G(H)/C_G(H)\) embeds in \(\Aut(H)\)`, h: String.raw`
<p>For any subgroup \(H\) of a group \(G\), the quotient group \(N_G(H)/C_G(H)\) is isomorphic to a subgroup of \(\Aut(H)\). In particular, \(G/Z(G)\) is isomorphic to a subgroup of \(\Aut(G)\).</p>`, pl: 'Proof', p: String.raw`
<p>\(H\) is a normal subgroup of the group \(N_G(H)\), so Proposition 13, applied with \(N_G(H)\) in the role of \(G\), gives a homomorphism \(N_G(H) \to \Aut(H)\) whose kernel is the centralizer of \(H\) in \(N_G(H)\). Since \(C_G(H) \le N_G(H)\), that kernel is \(C_G(H)\). The second assertion is the case \(H = G\), where \(N_G(G) = G\) and \(C_G(G) = Z(G)\).</p>` },
    { k: 'def', t: 'Inner automorphism', h: String.raw`
<p>Let \(G\) be a group and let \(g \in G\). Conjugation by \(g\) is called an <b>inner automorphism</b> of \(G\), and the subgroup of \(\Aut(G)\) consisting of all inner automorphisms is denoted by \(\Inn(G)\).</p>
<p>\(\Inn(G)\) is the image of the homomorphism \(G \to \Aut(G)\) of Proposition 13 (with \(H = G\)), so by Corollary 15</p>
\[ \Inn(G) \cong G/Z(G) . \]
<p>If \(H \nsub G\), conjugation by \(g \in G\) restricted to \(H\) is an automorphism of \(H\) but need not be an inner automorphism of \(H\).</p>` },
    { k: 'ex', t: 'Inner automorphism groups', h: String.raw`
<p>(1) A group \(G\) is abelian if and only if every inner automorphism is trivial. If \(H\) is an abelian normal subgroup of \(G\) not contained in \(Z(G)\), then some \(g \in G\) gives a conjugation on \(H\) that is not an inner automorphism of \(H\). Example: \(G = A_4\), \(H\) the Klein 4-group in \(G\), \(g\) any 3-cycle.</p>
<p>(2) Since \(Z(Q_8) = \gen{-1}\), \(\Inn(Q_8) \cong V_4\).</p>
<p>(3) Since \(Z(D_8) = \gen{r^2}\), \(\Inn(D_8) \cong V_4\).</p>
<p>(4) Since \(Z(S_n) = 1\) for all \(n \ge 3\), \(\Inn(S_n) \cong S_n\).</p>` },
    { k: 'rem', t: 'A subgroup of order 2 has no nontrivial automorphisms', h: String.raw`
<p>Corollary 15 turns information about \(\Aut(H)\) into information about \(N_G(H)/C_G(H)\). If \(H \cong Z_2\), then \(H\) has unique elements of orders \(1\) and \(2\), so \(\Aut(H) = 1\). Hence \(N_G(H) = C_G(H)\) for every subgroup \(H\) of order \(2\); if in addition \(H \nsub G\), then \(H \le Z(G)\).</p>` },
    { k: 'def', t: 'Characteristic subgroup', h: String.raw`
<p>A subgroup \(H\) of a group \(G\) is called <b>characteristic</b> in \(G\), denoted \(H \operatorname{char} G\), if every automorphism of \(G\) maps \(H\) to itself, i.e., \(\sigma(H) = H\) for all \(\sigma \in \Aut(G)\).</p>` },
    { k: 'rem', t: 'Three facts about characteristic subgroups', h: String.raw`
<ol>
<li>Characteristic subgroups are normal.</li>
<li>If \(H\) is the unique subgroup of \(G\) of a given order, then \(H\) is characteristic in \(G\).</li>
<li>If \(K \operatorname{char} H\) and \(H \nsub G\), then \(K \nsub G\). So although normality is not transitive, a characteristic subgroup of a normal subgroup is normal.</li>
</ol>
<p>Characteristic subgroups may be thought of as "strongly normal". By (2) and <a href="#s2-3/i-theorem-7">Theorem 7 of §2.3</a>, every subgroup of a cyclic group is characteristic.</p>`, pl: 'Proof', p: String.raw`
<p>The book leaves these to the exercises; the arguments are short.</p>
<p><span class="step">(1)</span> Each inner automorphism is an automorphism, so \(gHg^{-1} = H\) for all \(g \in G\).</p>
<p><span class="step">(2)</span> For \(\sigma \in \Aut(G)\), \(\sigma(H)\) is a subgroup of \(G\) of the same order as \(H\), so \(\sigma(H) = H\).</p>
<p><span class="step">(3)</span> Let \(g \in G\). Since \(H \nsub G\), conjugation by \(g\) restricts to an automorphism of \(H\) (Proposition 13). As \(K\) is characteristic in \(H\), this automorphism maps \(K\) to itself: \(gKg^{-1} = K\).</p>` },
    { k: 'prop', n: 'Proposition 16', t: 'Automorphisms of a cyclic group', h: String.raw`
<p>The automorphism group of the cyclic group of order \(n\) is isomorphic to \((\Z/n\Z)^\times\), an abelian group of order \(\varphi(n)\) (where \(\varphi\) is Euler's function).</p>`, pl: 'Proof', p: String.raw`
<p>Let \(x\) be a generator of \(Z_n\). If \(\psi \in \Aut(Z_n)\), then \(\psi(x) = x^a\) for some \(a \in \Z\), and \(a\) determines \(\psi\), since \(\psi(x^k) = x^{ak}\). Write \(\psi = \psi_a\); because \(|x| = n\), the integer \(a\) is defined only modulo \(n\). As \(\psi_a\) is an automorphism, \(x^a\) has the same order as \(x\), so \(\gcd(a, n) = 1\). Conversely, for every \(a\) relatively prime to \(n\) the map \(x \mapsto x^a\) is an automorphism of \(Z_n\). So there is a surjective map</p>
\[ \Psi : \Aut(Z_n) \to (\Z/n\Z)^\times, \qquad \psi_a \mapsto a \pmod n . \]
<p>It is a homomorphism because \(\psi_a \circ \psi_b(x) = \psi_a(x^b) = (x^b)^a = x^{ab} = \psi_{ab}(x)\), so \(\Psi(\psi_a \circ \psi_b) = ab \pmod n = \Psi(\psi_a)\Psi(\psi_b)\). It is injective because \(a \pmod n\) determines \(\psi_a\). Hence \(\Psi\) is an isomorphism.</p>` },
    { k: 'ex', t: String.raw`Groups of order \(pq\) with \(p \nmid q - 1\) are abelian`, h: String.raw`
<p>Let \(G\) be a group of order \(pq\), where \(p\) and \(q\) are primes (not necessarily distinct) with \(p \le q\). If \(p \nmid q - 1\), then \(G\) is abelian.</p>
<p>When \(p \lt q\) and \(p \nmid q - 1\), \(G\) is in fact cyclic (an exercise). This is the first case of a composite order with only one group up to isomorphism; for instance every group of order \(15\) is cyclic.</p>`, pl: 'Proof', p: String.raw`
<p>If \(Z(G) \ne 1\), Lagrange's Theorem forces \(G/Z(G)\) to be cyclic, hence \(G\) is abelian. So assume \(Z(G) = 1\) (this already excludes \(p = q\), by <a href="#s4-3/i-theorem-8">Theorem 8</a>).</p>
<p>If every nonidentity element of \(G\) had order \(p\), the centralizer of every nonidentity element would have index \(q\), and the class equation would read \(pq = 1 + kq\). This is impossible, since \(q\) divides \(pq\) and \(kq\) but not \(1\). So \(G\) contains an element \(x\) of order \(q\).</p>
<p>Let \(H = \gen{x}\). It has index \(p\), the smallest prime dividing \(|G|\), so \(H \nsub G\) by Corollary 5. Since \(Z(G) = 1\), \(C_G(H) = H\). Thus \(G/H = N_G(H)/C_G(H)\) is a group of order \(p\) isomorphic to a subgroup of \(\Aut(H)\) by Corollary 15. By Proposition 16, \(\Aut(H)\) has order \(\varphi(q) = q - 1\), so Lagrange's Theorem gives \(p \mid q - 1\), contrary to assumption.</p>` },
    { k: 'prop', n: 'Proposition 17', t: 'Automorphism groups of some familiar groups', h: String.raw`
<ol>
<li>If \(p\) is an odd prime and \(n \in \Z^+\), then the automorphism group of the cyclic group of order \(p\) is cyclic of order \(p - 1\). More generally, the automorphism group of the cyclic group of order \(p^n\) is cyclic of order \(p^{n-1}(p-1)\).</li>
<li>For all \(n \ge 3\) the automorphism group of the cyclic group of order \(2^n\) is isomorphic to \(Z_2 \times Z_{2^{n-2}}\), and in particular is not cyclic but has a cyclic subgroup of index \(2\).</li>
<li>Let \(p\) be a prime and let \(V\) be an abelian group (written additively) with the property that \(pv = 0\) for all \(v \in V\). If \(|V| = p^n\), then \(V\) is an \(n\)-dimensional vector space over the field \(\F_p = \Z/p\Z\). The automorphisms of \(V\) are precisely the nonsingular linear transformations from \(V\) to itself, that is,
\[ \Aut(V) \cong \GL(V) \cong \GL_n(\F_p) . \]
In particular, the order of \(\Aut(V)\) is as given in §1.4.</li>
<li>For all \(n \ne 6\) we have \(\Aut(S_n) = \Inn(S_n) \cong S_n\). For \(n = 6\) we have \(|\Aut(S_6) : \Inn(S_6)| = 2\). (The isomorphism with \(S_n\) needs \(Z(S_n) = 1\), so \(n \ge 3\).)</li>
<li>\(\Aut(D_8) \cong D_8\) and \(\Aut(Q_8) \cong S_4\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p>Not proved in this section. Parts (1) and (2) are obtained in §9.5 from the structure of \((\Z/p^n\Z)^\times\); part (3) uses the theory of vector spaces (Chapters 10 and 11); parts (4) and (5) are treated in the exercises of this section and in §6.3.</p>` },
    { k: 'def', t: 'Elementary abelian group', h: String.raw`
<p>The group \(V\) in part 3 of Proposition 17, an abelian group of order \(p^n\) in which \(pv = 0\) for all \(v\), is called the <b>elementary abelian</b> group of order \(p^n\). (Chapter 5 shows it is determined up to isomorphism by \(p\) and \(n\): it is \(Z_p \times \dots \times Z_p\) with \(n\) factors.)</p>` },
    { k: 'ex', t: String.raw`\(\Aut(V_4) \cong S_3\); automorphisms of groups of order \(p^2\)`, h: String.raw`
<p>The Klein 4-group is the elementary abelian group of order \(4\), so \(\Aut(V_4) \cong \GL_2(\F_2)\), a group of order \(6\). Also \(\Aut(V_4)\) permutes the three nonidentity elements of \(V_4\), and this action gives an injective homomorphism \(\Aut(V_4) \to S_3\), which is onto by order considerations. So</p>
\[ \Aut(V_4) \cong \GL_2(\F_2) \cong S_3 , \]
<p>although \(\Inn(V_4) = 1\) because \(V_4\) is abelian.</p>
<p>For any prime \(p\), the elementary abelian group of order \(p^2\) is \(Z_p \times Z_p\), with automorphism group \(\GL_2(\F_p)\) of order \(p(p-1)^2(p+1)\). With Corollary 9: if \(|P| = p^2\), then \(|\Aut(P)| = p(p-1)\) or \(p(p-1)^2(p+1)\), according to whether \(P\) is cyclic or elementary abelian.</p>` },
    { k: 'ex', t: 'A group of order 45 with a normal subgroup of order 9 is abelian', h: String.raw`
<p>Suppose \(G\) is a group of order \(45 = 3^2 \cdot 5\) with a normal subgroup \(P\) of order \(3^2\). Then \(G\) is abelian.</p>`, pl: 'Proof', p: String.raw`
<p>The quotient \(G/C_G(P)\) is isomorphic to a subgroup of \(\Aut(P)\) by Corollary 15, and \(\Aut(P)\) has order \(6\) or \(48\), according to whether \(P\) is cyclic or elementary abelian. On the other hand \(P\) has order the square of a prime, so \(P\) is abelian and \(P \le C_G(P)\). Hence \(|C_G(P)|\) is divisible by \(9\), and \(|G/C_G(P)|\) is \(1\) or \(5\). Since \(5\) divides neither \(6\) nor \(48\), \(|G/C_G(P)| = 1\), i.e., \(C_G(P) = G\) and \(P \le Z(G)\). Then \(G/Z(G)\) has order \(1\) or \(5\), so it is cyclic, and \(G\) is abelian.</p>` }
  ]);
})();
