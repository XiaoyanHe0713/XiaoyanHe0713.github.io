/* §4.6 The Simplicity of A_n */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c4', {
    id: 's4-6', num: '4.6', title: 'The Simplicity of <i>A<sub>n</sub></i>', page: 149,
    blurb: 'The alternating groups on five or more points have no normal subgroups: an induction through point stabilizers and conjugation.',
    html: String.raw`
<p class="lede">The alternating group \(A_n\) is simple for every \(n \ge 5\). This gives an infinite family of nonabelian simple groups, it pins down the normal subgroups of \(S_n\) (only \(1\), \(A_n\) and \(S_n\)), and it is the group-theoretic reason that polynomial equations of degree five and higher have no general solution by radicals (<a href="#s14-7">§14.7</a>).</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: a normal subgroup of the alternating group cannot stay small">
<p>A normal subgroup \(H\) is closed under conjugation, and in \(S_n\) conjugation is relabeling (<a href="#s4-3/i-proposition-10">Proposition 10</a>). So if \(H \nsub A_n\) contains one permutation \(\tau \ne 1\), it contains every copy of \(\tau\) obtained by relabeling the points with an even permutation, and every product of such copies. With five or more points there is enough room to choose a relabeling \(\sigma\) that changes \(\tau\) only slightly. Then \(\tau\) and \(\sigma\tau\sigma^{-1}\) are two elements of \(H\) that agree at some point, and \(\tau^{-1}\sigma\tau\sigma^{-1}\) is a nonidentity element of \(H\) that <em>fixes</em> a point.</p>
<p>That is fatal for \(H\). The permutations in \(A_n\) fixing a given point form a copy of \(A_{n-1}\), which is simple by induction, so \(H\) swallows that whole copy, then (conjugating) the copy for every point, and these generate \(A_n\).</p>
<p>With only four points there is no room. In \(A_4\) the element \((1\,2)(3\,4)\) moves every point, and relabeling it only produces the other two elements of the same shape. Together with \(1\) they form the normal subgroup \(V_4\).</p>
</div>

<h2>The small cases</h2>
<div class="eg" data-label="Examples: n at most 5">
<p>\(A_3 \cong Z_3\) is simple (and abelian). \(A_4\) is not simple: its Sylow 2-subgroup \(V_4 = \{1, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}\) is normal, \(n_2(A_4) = 1\). In terms of classes, \(A_4\) has class sizes \(1, 3, 4, 4\), and \(1 + 3 = 4\) divides \(12\).</p>
<p>\(A_5\) is simple, and by now there are two proofs. <a href="#s4-3/i-theorem-12">Theorem 12</a>: the class sizes are \(1, 15, 20, 12, 12\), and no sum of some of them that includes the \(1\) divides \(60\), other than \(1\) and \(60\). <a href="#s4-5/i-corollary-22">Corollary 22</a>: a group of order \(60\) with more than one Sylow 5-subgroup is simple.</p>
</div>
<div class="idea" data-label="Why a new argument is needed">
<p>Counting classes works for one group at a time. For \(A_6\) it still succeeds (the class sizes are \(1, 40, 40, 45, 72, 72, 90\), and no sum containing the \(1\) divides \(360\) except \(1\) and \(360\)), but the bookkeeping grows with \(n\) and proves nothing about all \(n\) at once. An induction needs a way to see \(A_{n-1}\) inside \(A_n\). The action on \(\{1, \dots, n\}\) provides it: the stabilizer of a point is \(A_{n-1}\).</p>
</div>

<h2>The induction</h2>
<div class="thm" data-label="Theorem 24">
<p>\(A_n\) is simple for all \(n \ge 5\).</p>
</div>
<div class="idea" data-label="The proof in three moves">
<p>Let \(n \ge 6\), \(G = A_n\), and suppose \(H \nsub G\) with \(H \ne 1\) and \(H \ne G\). Let \(G_i\) be the stabilizer of the point \(i\); it is isomorphic to \(A_{n-1}\), so it is simple by induction.</p>
<p><b>Move 1: no element of \(H\) other than \(1\) fixes a point.</b> If \(\tau \in H\), \(\tau \ne 1\), fixes \(i\), then \(H \cap G_i\) is a nontrivial normal subgroup of the simple group \(G_i\), so \(G_i \le H\). Stabilizers of different points are conjugate, \(\sigma G_i\sigma^{-1} = G_{\sigma(i)}\), and \(H\) is normal, so every \(G_j\) lies in \(H\). But the \(G_j\) generate \(A_n\): an even permutation is a product of pairs of transpositions, and a pair of transpositions moves at most four points, so it fixes one (here \(n \gt 4\) is used). Then \(H = G\), a contradiction.</p>
<p><b>Move 2: \(H\) is rigid.</b> If \(\tau_1, \tau_2 \in H\) agree at one point \(i\), then \(\tau_2^{-1}\tau_1 \in H\) fixes \(i\), so \(\tau_1 = \tau_2\). An element of \(H\) is determined by where it sends a single point.</p>
<p><b>Move 3: normality breaks the rigidity.</b> Take \(\tau \in H\), \(\tau \ne 1\), and conjugate by a \(\sigma \in A_n\) chosen to keep one arrow \(a_1 \mapsto a_2\) of \(\tau\) and change another. Then \(\tau\) and \(\sigma\tau\sigma^{-1}\) are different elements of \(H\) that agree at \(a_1\), contradicting Move 2.</p>
</div>
<div class="eg" data-label="Move 3 on six points">
<p><b>A cycle of length at least 3.</b> Say \(\tau = (1\,2\,3)(4\,5\,6)\). Take \(\sigma = (3\,4\,5)\), which fixes \(1\) and \(2\) and moves \(3\). Relabeling gives \(\sigma\tau\sigma^{-1} = (1\,2\,4)(5\,3\,6)\). Both send \(1 \mapsto 2\), but \(\tau\) sends \(2 \mapsto 3\) and the conjugate sends \(2 \mapsto 4\).</p>
<p><b>Only 2-cycles.</b> By Move 1, \(\tau\) moves all \(n \ge 6\) points, so it has at least three 2-cycles: say \(\tau = (1\,2)(3\,4)(5\,6)\). Take \(\sigma = (1\,2)(3\,5)\). Then \(\sigma\tau\sigma^{-1} = (1\,2)(5\,4)(3\,6)\). Both send \(1 \mapsto 2\), but \(\tau\) sends \(3 \mapsto 4\) and the conjugate sends \(3 \mapsto 6\).</p>
<p>In general: if \(\tau = (a_1\,a_2\,a_3 \dots) \cdots\), choose \(\sigma \in A_n\) fixing \(a_1, a_2\) and moving \(a_3\), for instance a 3-cycle \((a_3\,b\,c)\) on \(a_3\) and two further points. If \(\tau = (a_1\,a_2)(a_3\,a_4)(a_5\,a_6) \cdots\), choose \(\sigma = (a_1\,a_2)(a_3\,a_5)\).</p>
</div>
<div class="idea" data-label="How to picture the contradiction">
<p>After Moves 1 and 2, \(H\) would be a group of permutations in which knowing the image of one point tells you the whole permutation, so \(|H| \le n\). That is the behavior of a small, stiff group such as a cyclic group of rotations. But \(H\) is also supposed to be closed under relabeling by all of \(A_n\), a group that can fix two points and still move a third. Stiffness and that much freedom cannot coexist once \(n \ge 5\). In \(A_4\) they can: \(V_4\) is exactly such a stiff normal subgroup, with \(|V_4| = 4 = n\).</p>
</div>
<div class="warn" data-label="Pitfall: simple does not mean few subgroups">
<p>Simple means no <em>normal</em> subgroups other than \(1\) and the group. \(A_5\) has subgroups of orders \(2, 3, 4, 5, 6, 10\) and \(12\); none of them is normal. For example \(\gen{(1\,2\,3)}\) is not normal because a normal subgroup containing one 3-cycle contains all twenty.</p>
</div>

<h2>See it</h2>
<p>The first figure shows the five conjugacy classes of \(A_5\). Switch classes on and off: a normal subgroup would be a union of classes, including the identity, whose size divides \(60\), and no choice works. In the second figure compare \(n = 4, 5, 6\): which cycle types are even, how large the classes are, and which classes of \(S_n\) split into two classes of \(A_n\).</p>
<div class="demo" data-demo="classes" data-group="A5"></div>
<div class="demo" data-demo="cycletype" data-n="6"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Where does the proof of Theorem 24 break down for \(n = 4\)?</summary><div class="sol">
<p>The induction has no base (it starts from \(A_5\)), and Move 3 needs room that four points do not give: to fix \(a_1, a_2\) and move \(a_3\) with an even permutation you need at least five points, and the 2-cycle case needs a third 2-cycle, so six points. The book's argument for Move 1 also uses \(n \gt 4\). And the conclusion is false: \(V_4 \nsub A_4\). Notice that \(V_4\) does have the properties of Moves 1 and 2: no nonidentity element fixes a point, and an element is determined by the image of one point.</p>
</div></details>
<details class="ex"><summary>The book mentions a proof through 3-cycles. Why does a normal subgroup of \(A_n\), \(n \ge 5\), that contains one 3-cycle equal \(A_n\)?</summary><div class="sol">
<p>All 3-cycles are conjugate in \(A_n\) when \(n \ge 5\): they are conjugate in \(S_n\), and a 3-cycle \((a\,b\,c)\) commutes with the odd permutation \((d\,e)\) on two other points, so its class does not split in \(A_n\). Hence the subgroup contains every 3-cycle. And the 3-cycles generate \(A_n\): an even permutation is a product of pairs of transpositions, and \((a\,b)(a\,c) = (a\,c\,b)\), \((a\,b)(c\,d) = (a\,c\,b)(a\,c\,d)\).</p>
</div></details>
<details class="ex"><summary>Show that for \(n \ge 5\) the only normal subgroups of \(S_n\) are \(1\), \(A_n\) and \(S_n\).</summary><div class="sol">
<p>Let \(N \nsub S_n\). Then \(N \cap A_n \nsub A_n\), so \(N \cap A_n\) is \(A_n\) or \(1\). If it is \(A_n\), then \(A_n \le N\) and, since \(A_n\) has index \(2\), \(N\) is \(A_n\) or \(S_n\). If it is \(1\), then \(N\) embeds in \(S_n/A_n\), so \(|N| \le 2\). A normal subgroup of order \(2\) is central (<a href="#s4-4">§4.4</a>), and \(Z(S_n) = 1\), so \(N = 1\).</p>
</div></details>
<details class="ex"><summary>Show that \(A_n\) has no proper subgroup of index less than \(n\) when \(n \ge 5\).</summary><div class="sol">
<p>Let \(H\) be a proper subgroup of index \(m\). The action on the cosets of \(H\) (<a href="#s4-2/i-theorem-3">Theorem 3</a>) is a homomorphism \(A_n \to S_m\) whose kernel is a normal subgroup contained in \(H\), hence proper, hence trivial. So \(A_n\) embeds in \(S_m\) and \(n!/2\) divides \(m!\). If \(m \lt n\) then \(m! \le (n-1)! \lt n!/2\), which is impossible.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>\(A_3\) is simple, \(A_4\) is not (it contains \(V_4\) as a normal subgroup), and \(A_n\) is simple for all \(n \ge 5\). The proof is an induction through point stabilizers: a nontrivial normal subgroup can contain no element with a fixed point, which makes it rigid, and conjugation by a well-chosen even permutation destroys that rigidity. Three ways to prove a group simple are now available: class sizes with Lagrange, Sylow counting, and an action with simple stabilizers.</p>
</div>`
  });

  DF.detail('s4-6', [
    { k: 'rem', t: String.raw`Two routes to the simplicity of \(A_n\)`, h: String.raw`
<p>There are several proofs that \(A_n\) is simple for \(n \ge 5\). The most elementary shows that \(A_n\) is generated by 3-cycles, then that a nontrivial normal subgroup must contain one 3-cycle, hence all 3-cycles, so it cannot be proper. The book gives a less computational argument: an induction on \(n\) that uses the stabilizers of points and conjugation.</p>` },
    { k: 'ex', t: String.raw`The small cases \(A_3\) and \(A_4\)`, h: String.raw`
<p>\(A_3\) is an abelian simple group (it is cyclic of order \(3\)). \(A_4\) is not simple: \(n_2(A_4) = 1\), so its Sylow 2-subgroup \(V_4\) is normal.</p>
<p>The base case of the induction, \(A_5\), was proved simple twice: by counting conjugacy classes (<a href="#s4-3/i-theorem-12">Theorem 12</a>) and by Sylow's Theorem (<a href="#s4-5/i-corollary-22">Corollary 22</a>).</p>` },
    { k: 'thm', n: 'Theorem 24', t: String.raw`\(A_n\) is simple for \(n \ge 5\)`, h: String.raw`
<p>\(A_n\) is simple for all \(n \ge 5\).</p>`, pl: 'Proof idea', p: String.raw`
<p>Induction on \(n\); the case \(n = 5\) is already established. Assume \(n \ge 6\), let \(G = A_n\), and suppose there exists \(H \nsub G\) with \(H \ne 1\) and \(H \ne G\). For each \(i \in \{1, \dots, n\}\) let \(G_i\) be the stabilizer of \(i\) in the natural action of \(G\). Then \(G_i \cong A_{n-1}\), so \(G_i\) is simple by induction.</p>
<p><span class="step">Step 1: no nonidentity element of \(H\) fixes a point.</span> Suppose \(\tau \in H\), \(\tau \ne 1\), and \(\tau(i) = i\). Then \(\tau \in H \cap G_i\), and \(H \cap G_i \nsub G_i\), so by simplicity \(H \cap G_i = G_i\), i.e., \(G_i \le H\). Since \(\sigma G_i\sigma^{-1} = G_{\sigma(i)}\), we get \(G_{\sigma(i)} \le \sigma H\sigma^{-1} = H\) for all \(\sigma \in G\), so \(G_j \le H\) for all \(j\). Any \(\lambda \in A_n\) is a product of an even number of transpositions, so \(\lambda = \lambda_1\lambda_2 \cdots \lambda_t\) with each \(\lambda_k\) a product of two transpositions. Since \(n \gt 4\), each \(\lambda_k\) lies in some \(G_j\). Hence \(G = \gen{G_1, \dots, G_n} \le H\), a contradiction.</p>
<p><span class="step">Step 2: rigidity.</span> If \(\tau_1, \tau_2 \in H\) and \(\tau_1(i) = \tau_2(i)\) for some \(i\), then \(\tau_2^{-1}\tau_1\) fixes \(i\), so \(\tau_1 = \tau_2\) by Step 1.</p>
<p><span class="step">Step 3: no cycle of length at least 3.</span> Suppose \(\tau \in H\) has cycle decomposition \(\tau = (a_1\,a_2\,a_3 \dots)(b_1\,b_2 \dots) \cdots\). Choose \(\sigma \in G\) with \(\sigma(a_1) = a_1\), \(\sigma(a_2) = a_2\) and \(\sigma(a_3) \ne a_3\) (possible in \(A_n\) since \(n \ge 5\)). By Proposition 10,</p>
\[ \tau_1 = \sigma\tau\sigma^{-1} = (a_1\,a_2\,\sigma(a_3) \dots)(\sigma(b_1)\,\sigma(b_2) \dots) \cdots , \]
<p>so \(\tau\) and \(\tau_1\) are distinct elements of \(H\) with \(\tau(a_1) = \tau_1(a_1) = a_2\), contrary to Step 2. So only 2-cycles appear in the nonidentity elements of \(H\).</p>
<p><span class="step">Step 4: only 2-cycles is impossible too.</span> Let \(\tau \in H\), \(\tau \ne 1\). By Steps 1 and 3, \(\tau = (a_1\,a_2)(a_3\,a_4)(a_5\,a_6) \cdots\) (here \(n \ge 6\) is used). Let \(\sigma = (a_1\,a_2)(a_3\,a_5) \in G\). Then</p>
\[ \tau_1 = \sigma\tau\sigma^{-1} = (a_1\,a_2)(a_5\,a_4)(a_3\,a_6) \cdots , \]
<p>so \(\tau\) and \(\tau_1\) are distinct elements of \(H\) with \(\tau(a_1) = \tau_1(a_1) = a_2\), again contrary to Step 2.</p>` },
    { k: 'rem', t: 'Three facts about point stabilizers used in the proof', h: String.raw`
<p>Let \(G = A_n\) act on \(\{1, \dots, n\}\) and let \(G_i\) be the stabilizer of \(i\).</p>
<ol>
<li>\(G_i \cong A_{n-1}\).</li>
<li>\(\sigma G_i\sigma^{-1} = G_{\sigma(i)}\) for all \(\sigma \in G\) (an exercise of §4.1), and \(G\) is transitive for \(n \ge 3\), so all the \(G_i\) are conjugate.</li>
<li>If \(n \gt 4\), then \(G = \gen{G_1, G_2, \dots, G_n}\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p><span class="step">(1)</span> A permutation fixing \(i\) is a permutation of the other \(n - 1\) points, and adding or removing a fixed point does not change its parity.</p>
<p><span class="step">(2)</span> \(\tau\) fixes \(i\) if and only if \(\sigma\tau\sigma^{-1}\) fixes \(\sigma(i)\). For \(i \ne j\) and any third point \(k\), the 3-cycle \((i\,j\,k)\) is even and sends \(i\) to \(j\).</p>
<p><span class="step">(3)</span> Every element of \(A_n\) is a product of pairs of transpositions. A product of two transpositions moves at most \(4\) points, so when \(n \gt 4\) it fixes some point \(j\) and lies in \(G_j\).</p>` },
    { k: 'ex', t: 'The two conjugations of the proof on six points', h: String.raw`
<p>(1) Let \(\tau = (1\,2\,3)(4\,5\,6)\) and \(\sigma = (3\,4\,5) \in A_6\). Then \(\sigma\tau\sigma^{-1} = (1\,2\,4)(5\,3\,6)\). Both permutations send \(1\) to \(2\), but they send \(2\) to \(3\) and to \(4\) respectively.</p>
<p>(2) Let \(\tau = (1\,2)(3\,4)(5\,6)\) and \(\sigma = (1\,2)(3\,5) \in A_6\). Then \(\sigma\tau\sigma^{-1} = (1\,2)(5\,4)(3\,6)\). Both permutations send \(1\) to \(2\), but they send \(3\) to \(4\) and to \(6\) respectively.</p>
<p>In either case a normal subgroup of \(A_6\) containing \(\tau\) contains two different elements that agree at the point \(1\), so it contains a nonidentity element fixing \(1\). (These are illustrations of Steps 3 and 4, not examples from the book.)</p>` },
    { k: 'rem', t: String.raw`Where \(n \ge 5\) and \(n \ge 6\) are used`, h: String.raw`
<p>The inductive step is carried out for \(n \ge 6\), with \(A_5\) as the base case. Step 1 needs \(n \gt 4\) so that a product of two transpositions fixes a point. Step 3 needs \(n \ge 5\) so that some even permutation fixes \(a_1\) and \(a_2\) and moves \(a_3\). Step 4 needs \(n \ge 6\) so that a fixed-point-free product of 2-cycles has at least three of them. For \(n = 4\) the conclusion fails: \(V_4 \nsub A_4\).</p>` },
    { k: 'rem', t: 'Standard consequences (exercises of this section)', h: String.raw`
<ol>
<li>\(A_n\) is generated by the set of all 3-cycles, for each \(n \ge 3\).</li>
<li>For \(n \ge 5\), \(A_n\) has no proper subgroup of index less than \(n\).</li>
<li>For \(n \ge 5\), the only normal subgroups of \(S_n\) are \(1\), \(A_n\) and \(S_n\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p>The book leaves these as exercises; here are the arguments.</p>
<p><span class="step">(1)</span> An even permutation is a product of pairs of transpositions, and \((a\,b)(a\,c) = (a\,c\,b)\), \((a\,b)(c\,d) = (a\,c\,b)(a\,c\,d)\).</p>
<p><span class="step">(2)</span> If \(H\) is a proper subgroup of index \(m\), the action on its left cosets gives a homomorphism \(A_n \to S_m\) with kernel a normal subgroup contained in \(H\), hence trivial by simplicity. So \(n!/2\) divides \(m!\), which forces \(m \ge n\).</p>
<p><span class="step">(3)</span> If \(N \nsub S_n\), then \(N \cap A_n \nsub A_n\) is \(A_n\) or \(1\). In the first case \(N\) is \(A_n\) or \(S_n\). In the second, \(N\) is isomorphic to a subgroup of \(S_n/A_n\), so \(|N| \le 2\); a normal subgroup of order \(2\) is central, and \(Z(S_n) = 1\), so \(N = 1\).</p>` }
  ]);
})();
