/* §3.3 The Isomorphism Theorems */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c3', {
    id: 's3-3', num: '3.3', title: 'The Isomorphism Theorems', page: 97,
    blurb: 'Four rules for quotients: image of a homomorphism, the diamond, a quotient of a quotient, and the subgroups of G/N.',
    html: String.raw`
<p class="lede">The four Isomorphism Theorems are the working rules for quotients: what the quotient by a kernel is, how a quotient looks from inside a subgroup, what a quotient of a quotient is, and what the subgroups of a quotient are. All four are proved by one method. Write down a homomorphism, compute its kernel and its image, and apply the first theorem.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: every homomorphism is a collapse followed by an inclusion">
<p>A homomorphism \(\varphi : G \to H\) does two things in succession. First it identifies elements that differ by something in the kernel; this is the projection onto \(G/\ker\varphi\), and it is where information is lost. Then it places the result inside \(H\) as the subgroup \(\varphi(G)\); this step is injective and loses nothing:</p>
\[ G \twoheadrightarrow G/\ker\varphi \xrightarrow{\ \cong\ } \varphi(G) \hookrightarrow H. \]
<p>So the kernel measures exactly what \(\varphi\) forgets, and the image is what remains. The other three theorems are bookkeeping for collapses.</p>
<ul>
<li><b>Second.</b> Collapse \(B\) inside \(AB\) and watch from inside \(A\): what you see collapse is \(A \cap B\).</li>
<li><b>Third.</b> Collapsing \(H\) and then collapsing what is left of \(K\) is the same as collapsing \(K\) in one step.</li>
<li><b>Fourth.</b> The subgroups of \(G/N\) are the subgroups of \(G\) that contain \(N\), no more and no fewer.</li>
</ul>
</div>

<h2>The First Isomorphism Theorem</h2>
<div class="thm" data-label="Theorem 16 (The First Isomorphism Theorem) and Corollary 17">
<p>If \(\varphi : G \to H\) is a homomorphism of groups, then \(\ker\varphi \nsub G\) and \(G/\ker\varphi \cong \varphi(G)\).</p>
<p>Consequently \(\varphi\) is injective if and only if \(\ker\varphi = 1\), and \(|G : \ker\varphi| = |\varphi(G)|\).</p>
</div>
<div class="idea" data-label="Why it is true">
<p>There is only one sensible map: send the coset \(g\ker\varphi\) to \(\varphi(g)\). Write \(K = \ker\varphi\). From <a href="#s3-1">§3.1</a>, \(gK = hK\) if and only if \(\varphi(g) = \varphi(h)\). Read left to right, this says the map is well defined. Read right to left, it says the map is injective. It is onto \(\varphi(G)\) by definition, and it is a homomorphism because \(\varphi\) is.</p>
</div>
<div class="idea" data-label="How to use it">
<p>To prove \(G/N \cong H\), do not try to build a map out of the set of cosets. Find a <em>surjective homomorphism</em> \(G \to H\) and show that its kernel is \(N\).</p>
<ul>
<li>\(\det : \GL_n(F) \to F^\times\) is surjective with kernel \(\SL_n(F)\), so \(\GL_n(F)/\SL_n(F) \cong F^\times\).</li>
<li>\(x \mapsto e^{2\pi i x}\) maps \((\R, +)\) onto the unit circle in \(\C^\times\) with kernel \(\Z\), so \(\R/\Z\) is the circle group.</li>
<li>The sign map \(S_n \to \{\pm 1\}\) of <a href="#s3-5">§3.5</a> has kernel \(A_n\), so \(S_n/A_n \cong Z_2\).</li>
</ul>
<p>For finite \(G\) the corollary reads \(|G| = |\ker\varphi| \cdot |\varphi(G)|\). This is the group form of the rank–nullity formula \(\dim V = \dim\ker T + \dim \im T\). In particular \(|\varphi(G)|\) divides both \(|G|\) and \(|H|\).</p>
</div>
<div class="warn" data-label="Pitfall: the quotient is the image, not the target">
<p>\(G/\ker\varphi\) is isomorphic to \(\varphi(G)\). It is isomorphic to \(H\) only when \(\varphi\) is surjective. Collapsing identifies inputs; it cannot create outputs that \(\varphi\) never reaches.</p>
</div>

<h2>The Second (Diamond) Isomorphism Theorem</h2>
<div class="thm" data-label="Theorem 18 (The Second or Diamond Isomorphism Theorem)">
<p>Let \(G\) be a group, let \(A\) and \(B\) be subgroups of \(G\), and assume \(A \le N_G(B)\). Then \(AB\) is a subgroup of \(G\), \(B \nsub AB\), \(A \cap B \nsub A\), and</p>
\[ AB/B \cong A/(A \cap B). \]
</div>
<svg class="fig" viewBox="0 0 300 250" style="max-width:340px" role="img" aria-label="Lattice diagram: G at the top, below it AB, below that A on the left and B on the right, below them A intersect B, and 1 at the bottom. The edge from B up to AB and the edge from A intersect B up to A are highlighted; they carry the isomorphic quotients AB over B and A over A intersect B.">
<line x1="150" y1="24" x2="150" y2="46" class="sm" stroke-width="1.4"/>
<line x1="140" y1="70" x2="88" y2="114" class="sm" stroke-width="1.4"/>
<line x1="160" y1="70" x2="212" y2="114" class="sa" stroke-width="2.6"/>
<line x1="88" y1="136" x2="136" y2="182" class="sa" stroke-width="2.6"/>
<line x1="212" y1="136" x2="164" y2="182" class="sm" stroke-width="1.4"/>
<line x1="150" y1="204" x2="150" y2="226" class="sm" stroke-width="1.4"/>
<text x="150" y="18" text-anchor="middle" font-size="15" class="fm">G</text>
<text x="150" y="64" text-anchor="middle" font-size="15">AB</text>
<text x="78" y="130" text-anchor="middle" font-size="15">A</text>
<text x="222" y="130" text-anchor="middle" font-size="15">B</text>
<text x="150" y="198" text-anchor="middle" font-size="15">A ∩ B</text>
<text x="150" y="243" text-anchor="middle" font-size="15" class="fm">1</text>
<text x="198" y="88" text-anchor="start" font-size="12" class="fa">AB / B</text>
<text x="102" y="168" text-anchor="end" font-size="12" class="fa">A / (A ∩ B)</text>
</svg>
<div class="idea" data-label="How to read the diamond">
<p>The two highlighted sides are parallel, and the theorem says the quotients along them are isomorphic. The map is \(a \mapsto aB\) from \(A\) to \(AB/B\). Every coset of \(B\) in \(AB\) has a representative in \(A\), because \((ab)B = aB\): the \(B\)-part of a product disappears in the quotient. Two elements of \(A\) give the same coset exactly when they differ by an element of \(A \cap B\). So \(A\) covers all of \(AB/B\), and what \(A\) loses is \(A \cap B\).</p>
<p><b>What the hypothesis is for.</b> \(A \le N_G(B)\) makes \(AB\) a subgroup (<a href="#s3-2/i-corollary-15">Corollary 15</a>) and makes \(B\) normal in it, so that \(AB/B\) exists. It does not make \(A\) normal in \(AB\). The other pair of parallel sides still has equal <em>indices</em>, \(|AB : A| = |B : A \cap B|\), but \(AB/A\) need not be a group.</p>
</div>
<div class="eg" data-label="Example: the diamond inside the integers">
<p>In \(\Z\) take \(A = 4\Z\) and \(B = 6\Z\). Then \(A + B = 2\Z\) and \(A \cap B = 12\Z\), and the theorem gives \(2\Z/6\Z \cong 4\Z/12\Z\), both cyclic of order \(3\). In general \(m\Z + n\Z = d\Z\) and \(m\Z \cap n\Z = l\Z\) with \(d = \gcd(m, n)\) and \(l = \lcm(m, n)\). Comparing the orders \(n/d\) and \(l/m\) of the two quotients gives \(mn = dl\): the diamond contains the identity \(\gcd \cdot \lcm = mn\).</p>
</div>

<h2>The Third and Fourth Isomorphism Theorems</h2>
<div class="thm" data-label="Theorem 19 (The Third Isomorphism Theorem)">
<p>Let \(G\) be a group and let \(H\) and \(K\) be normal subgroups of \(G\) with \(H \le K\). Then \(K/H \nsub G/H\) and</p>
\[ (G/H)/(K/H) \cong G/K. \]
</div>
<div class="idea" data-label="How to picture it: collapsing in two stages">
<p>Reduce an integer mod \(12\), then reduce the result mod \(4\). You get the same answer as reducing mod \(4\) directly. Here \(G = \Z\), \(H = 12\Z\), \(K = 4\Z\): inside \(\Z/12\Z\) the subgroup \(K/H\) is \(\{\bar 0, \bar 4, \bar 8\}\), and \((\Z/12\Z)/(4\Z/12\Z) \cong \Z/4\Z\). The proof is the map \(gH \mapsto gK\). It is well defined because \(H \le K\): changing \(g\) by an element of \(H\) changes it by an element of \(K\). Its kernel is the set of cosets \(gH\) with \(g \in K\), which is \(K/H\).</p>
<p>The book's mnemonic is "invert and cancel", as with fractions. The mnemonic is not the proof, and it is only available after checking \(H \le K\) and that both are normal in \(G\).</p>
</div>
<div class="thm" data-label="Theorem 20 (The Fourth or Lattice Isomorphism Theorem)">
<p>Let \(N \nsub G\). Then \(A \mapsto \ol{A} = A/N\) is a bijection from the set of subgroups \(A\) of \(G\) that contain \(N\) onto the set of subgroups of \(\ol{G} = G/N\); the inverse takes a subgroup of \(G/N\) to its complete preimage in \(G\). For all \(A, B \le G\) containing \(N\):</p>
<ol>
<li>\(A \le B\) if and only if \(\ol{A} \le \ol{B}\);</li>
<li>if \(A \le B\), then \(|B : A| = |\ol{B} : \ol{A}|\);</li>
<li>\(\ol{\gen{A, B}} = \gen{\ol{A}, \ol{B}}\);</li>
<li>\(\ol{A \cap B} = \ol{A} \cap \ol{B}\);</li>
<li>\(A \nsub G\) if and only if \(\ol{A} \nsub \ol{G}\).</li>
</ol>
</div>
<div class="idea" data-label="How to picture it: cut the lattice at N">
<p>Draw the subgroup lattice of \(G\) and find \(N\) in it. Erase everything that is not above \(N\). What remains, with \(N\) relabeled as the identity, is the subgroup lattice of \(G/N\), with the same inclusions, the same indices on the edges, the same joins and intersections, and the same normal subgroups.</p>
<p>Subgroups that do not contain \(N\) are not lost; they are merged. A subgroup \(H\) and the larger subgroup \(HN\) have the same image in \(G/N\), because multiplying by an element of \(N\) is invisible there. \(HN\) is the one that appears in the correspondence.</p>
</div>
<div class="eg" data-label="Example: two groups of order 8 over their centers">
<p>In \(D_8\) let \(N = \gen{r^2}\). The subgroups containing \(N\) are \(N\), \(\gen{s, r^2}\), \(\gen{r}\), \(\gen{rs, r^2}\) and \(D_8\): a bottom, three subgroups in the middle, a top. That is the lattice of \(V_4\), in agreement with \(D_8/\gen{r^2} \cong V_4\). The four reflection subgroups \(\gen{s}, \gen{r^2s}, \gen{rs}, \gen{r^3s}\) do not contain \(N\); for instance \(\gen{s}\) and \(\gen{s, r^2}\) both have image \(\{\ol{1}, \ol{s}\}\).</p>
<p>In \(Q_8\) let \(N = \gen{-1}\). The subgroups containing \(N\) are \(N\), \(\gen{i}\), \(\gen{j}\), \(\gen{k}\), \(Q_8\): the lattice of \(V_4\) again.</p>
</div>
<div class="warn" data-label="Pitfall: N and G/N do not determine G">
<p>\(\gen{-1} \cong \gen{r^2} \cong Z_2\) and \(Q_8/\gen{-1} \cong D_8/\gen{r^2} \cong V_4\), yet \(Q_8 \ncong D_8\). Knowing a normal subgroup and the quotient up to isomorphism does not tell you the group. How the two pieces are glued together is extra information; this is the extension problem of <a href="#s3-4">§3.4</a>.</p>
</div>

<h2>Defining a homomorphism on a quotient</h2>
<div class="def" data-label="Definition: factoring through a quotient">
<p>Let \(N \nsub G\) with natural projection \(\pi : G \to G/N\), and let \(\Phi : G \to H\) be a homomorphism. The formula \(\varphi(gN) = \Phi(g)\) gives a well defined map \(\varphi : G/N \to H\) if and only if \(N \le \ker\Phi\). In that case \(\varphi\) is a homomorphism with \(\Phi = \varphi \circ \pi\); one says that \(\Phi\) <b>factors through</b> \(N\), and \(\varphi\) is the <b>induced</b> homomorphism on \(G/N\).</p>
</div>
<div class="idea" data-label="What this says">
<p>A function on \(G/N\) is the same thing as a function on \(G\) that is constant on each coset of \(N\). For a homomorphism, being constant on cosets means killing \(N\). So the safe way to define a homomorphism out of a quotient is: define it on \(G\), then check that \(N\) lies in the kernel. Reduction mod \(6\) kills \(12\Z\), so \(\bar x \mapsto \bar x\) is a homomorphism \(\Z/12\Z \to \Z/6\Z\). It does not kill \(4\Z\), and "\(\bar x \mapsto \bar x\)" from \(\Z/4\Z\) to \(\Z/6\Z\) is not a function: \(0\) and \(4\) name the same class mod \(4\) and different classes mod \(6\).</p>
</div>

<h2>See it</h2>
<p>The figure draws the full subgroup lattice of \(D_8\). Click the center \(N = \gen{r^2}\) and turn on the option that shows what lies above the selected subgroup: the highlighted part is the lattice of \(D_8/N \cong V_4\), exactly as the Fourth Isomorphism Theorem says. Then select \(N = \gen{r}\) and see the lattice of \(Z_2\). Do the same in \(Q_8\) with \(N = \gen{-1}\).</p>
<div class="demo" data-demo="lattice" data-group="D8"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>\(\varphi : G \to H\) is a homomorphism with \(|G| = 18\) and \(|H| = 15\). What can \(|\varphi(G)|\) be?</summary><div class="sol">
<p>\(|\varphi(G)| = |G : \ker\varphi|\) divides \(18\), and \(\varphi(G) \le H\), so \(|\varphi(G)|\) divides \(15\). Hence \(|\varphi(G)|\) is \(1\) or \(3\). In particular there is no injective and no surjective homomorphism between these groups.</p>
</div></details>
<details class="ex"><summary>Use the Second Isomorphism Theorem to identify \(S_4/V\), where \(V = \{1, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\} \nsub S_4\).</summary><div class="sol">
<p>Let \(A\) be the stabilizer of \(4\), a copy of \(S_3\), and \(B = V\). Every nonidentity element of \(V\) moves \(4\), so \(A \cap B = 1\) and \(|AB| = 6 \cdot 4 = 24\), that is \(AB = S_4\). The theorem gives \(S_4/V = AB/B \cong A/(A \cap B) \cong S_3\). Every coset of \(V\) contains exactly one permutation fixing \(4\).</p>
</div></details>
<details class="ex"><summary>List the subgroups of \(\Z/12\Z\) using the Fourth Isomorphism Theorem.</summary><div class="sol">
<p>They correspond to the subgroups of \(\Z\) containing \(12\Z\). These are \(d\Z\) with \(d \mid 12\), so \(d = 1, 2, 3, 4, 6, 12\). The six subgroups of \(\Z/12\Z\) are \(d\Z/12\Z = \gen{\bar d}\), of order \(12/d\). By part (2) of the theorem, \(d\Z/12\Z\) has index \(d\), the same as the index of \(d\Z\) in \(\Z\).</p>
</div></details>
<details class="ex"><summary>Which subgroups of \(D_8\) have image \(\{\ol{1}, \ol{rs}\}\) in \(D_8/\gen{r^2}\)? Which one corresponds to it in the lattice theorem?</summary><div class="sol">
<p>Three of them: \(\gen{rs}\), \(\gen{r^3s}\) (note \(r^3s = rs \cdot r^2\), so \(\ol{r^3s} = \ol{rs}\)) and \(\gen{rs, r^2} = \{1, r^2, rs, r^3s\}\). Only the last contains \(N = \gen{r^2}\). It is the complete preimage, and it equals \(HN\) for each of the other two.</p>
</div></details>
<details class="ex"><summary>Does \((G/H)/(K/H)\) make sense if \(H\) and \(K\) are normal in \(G\) but \(H\) is not contained in \(K\)?</summary><div class="sol">
<p>No. \(K/H\) is only defined when \(H \le K\). What does make sense is the image of \(K\) in \(G/H\), which is \(KH/H\), and then the Third Isomorphism Theorem gives \((G/H)/(KH/H) \cong G/KH\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>To identify a quotient \(G/N\): find a surjective homomorphism out of \(G\) with kernel \(N\) and quote the First Isomorphism Theorem. To define a homomorphism on \(G/N\): define it on \(G\) and check that it kills \(N\). The subgroups of \(G/N\) are the \(A/N\) with \(N \le A \le G\), with indices, intersections, joins and normality unchanged. Second theorem: \(AB/B \cong A/(A \cap B)\) when \(A\) normalizes \(B\). Third: \((G/H)/(K/H) \cong G/K\).</p>
</div>`
  });

  DF.detail('s3-3', [
    { k: 'thm', n: 'Theorem 16', t: 'The First Isomorphism Theorem', h: String.raw`
<p>If \(\varphi : G \to H\) is a homomorphism of groups, then \(\ker\varphi \nsub G\) and \(G/\ker\varphi \cong \varphi(G)\).</p>
<p>The isomorphism is \(g\ker\varphi \mapsto \varphi(g)\). The result is also called the Fundamental Theorem of Homomorphisms; it restates what §3.1 found about fibers.</p>`, pl: 'Proof', p: String.raw`
<p>Let \(K = \ker\varphi\). By <a href="#s3-1/i-proposition-7">Proposition 7</a>, \(K \nsub G\), so \(G/K\) is a group. Define \(\theta : G/K \to \varphi(G)\) by \(\theta(gK) = \varphi(g)\). For \(g, h \in G\),</p>
\[ gK = hK \iff h^{-1}g \in K \iff \varphi(h)^{-1}\varphi(g) = 1 \iff \varphi(g) = \varphi(h). \]
<p>The forward implications show \(\theta\) is well defined; the backward ones show it is injective. It is a homomorphism: \(\theta(gK \cdot hK) = \theta(ghK) = \varphi(gh) = \varphi(g)\varphi(h)\). It is onto \(\varphi(G)\) by the definition of the image. So \(\theta\) is an isomorphism.</p>` },
    { k: 'cor', n: 'Corollary 17', t: 'Injectivity and the size of the image', h: String.raw`
<p>Let \(\varphi : G \to H\) be a homomorphism of groups.</p>
<ol>
<li>\(\varphi\) is injective if and only if \(\ker\varphi = 1\).</li>
<li>\(|G : \ker\varphi| = |\varphi(G)|\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p>The book leaves this as an exercise.</p>
<p><span class="step">(1)</span> If \(\varphi\) is injective, only \(1\) can map to \(1\), so \(\ker\varphi = 1\). Conversely, if \(\ker\varphi = 1\) and \(\varphi(a) = \varphi(b)\), then \(\varphi(b^{-1}a) = 1\), so \(b^{-1}a = 1\) and \(a = b\). (Equivalently: the fibers are cosets of the kernel, hence single points.)</p>
<p><span class="step">(2)</span> \(|G : \ker\varphi|\) is the number of cosets of \(\ker\varphi\), that is, the number of elements of \(G/\ker\varphi\). By Theorem 16 this set is in bijection with \(\varphi(G)\). No finiteness is needed.</p>` },
    { k: 'rem', t: 'The analogue in linear algebra', h: String.raw`
<p>For vector spaces, Corollary 17(2) becomes the familiar formula for a linear transformation \(\varphi : V \to W\):</p>
\[ \dim V = \operatorname{rank}\varphi + \operatorname{nullity}\varphi. \]
<p>The rank is the dimension of the image and the nullity is the dimension of the kernel. For a finite group the corresponding statement is \(|G| = |\varphi(G)| \cdot |\ker\varphi|\).</p>` },
    { k: 'thm', n: 'Theorem 18', t: 'The Second or Diamond Isomorphism Theorem', h: String.raw`
<p>Let \(G\) be a group, let \(A\) and \(B\) be subgroups of \(G\) and assume \(A \le N_G(B)\). Then \(AB\) is a subgroup of \(G\), \(B \nsub AB\), \(A \cap B \nsub A\) and</p>
\[ AB/B \cong A/(A \cap B). \]`, pl: 'Proof', p: String.raw`
<p>By <a href="#s3-2/i-corollary-15">Corollary 15</a>, \(AB\) is a subgroup of \(G\). Since \(A \le N_G(B)\) by assumption and \(B \le N_G(B)\) trivially, \(AB \le N_G(B)\), that is, \(B \nsub AB\). So the quotient \(AB/B\) is defined.</p>
<p>Define \(\varphi : A \to AB/B\) by \(\varphi(a) = aB\). It is a homomorphism, \(\varphi(a_1a_2) = (a_1a_2)B = a_1B \cdot a_2B\); it is the restriction to \(A\) of the natural projection \(AB \to AB/B\). It is surjective, because every element of \(AB/B\) is \((ab)B = aB\) for some \(a \in A\). Its kernel is \(\{a \in A : aB = 1B\} = \{a \in A : a \in B\} = A \cap B\).</p>
<p>By the First Isomorphism Theorem, \(A \cap B \nsub A\) and \(A/(A \cap B) \cong AB/B\).</p>` },
    { k: 'rem', t: 'Reading the diamond', h: String.raw`
<p>The name comes from the shape of the relevant part of the subgroup lattice: \(AB\) on top, \(A\) and \(B\) at the sides, \(A \cap B\) at the bottom. Opposite sides of the diamond correspond.</p>
<ul>
<li>The side \(B \le AB\) and the side \(A \cap B \le A\) carry isomorphic quotient groups. When \(A\) and \(B\) are finite, comparing orders gives \(|AB|/|B| = |A|/|A \cap B|\), a new proof of <a href="#s3-2/i-proposition-13">Proposition 13</a> in the special case \(A \le N_G(B)\).</li>
<li>The side \(A \le AB\) and the side \(A \cap B \le B\): here \(AB/A\) need not be a group, since \(A\) need not be normal in \(AB\). Still \(|AB : A| = |B : A \cap B|\).</li>
</ul>` },
    { k: 'thm', n: 'Theorem 19', t: 'The Third Isomorphism Theorem', h: String.raw`
<p>Let \(G\) be a group and let \(H\) and \(K\) be normal subgroups of \(G\) with \(H \le K\). Then \(K/H \nsub G/H\) and</p>
\[ (G/H)/(K/H) \cong G/K. \]
<p>If we denote the quotient by \(H\) with a bar, this can be written \(\ol{G}/\ol{K} \cong G/K\).</p>`, pl: 'Proof', p: String.raw`
<p>Define \(\varphi : G/H \to G/K\) by \(\varphi(gH) = gK\).</p>
<p><span class="step">Well defined.</span> If \(g_1H = g_2H\), then \(g_1 = g_2h\) for some \(h \in H\). Since \(H \le K\), also \(h \in K\), so \(g_1K = g_2K\).</p>
<p><span class="step">Surjective homomorphism.</span> \(\varphi(g_1H \cdot g_2H) = g_1g_2K = \varphi(g_1H)\varphi(g_2H)\), and every \(gK\) is the image of \(gH\).</p>
<p><span class="step">Kernel.</span> \(\ker\varphi = \{gH : gK = 1K\} = \{gH : g \in K\} = K/H\).</p>
<p>So \(K/H\) is a kernel, hence normal in \(G/H\), and the First Isomorphism Theorem gives \((G/H)/(K/H) \cong G/K\). (The book leaves the direct check that \(K/H \nsub G/H\) as an exercise.) The theorem shows that taking quotients of a quotient yields nothing new.</p>` },
    { k: 'thm', n: 'Theorem 20', t: 'The Fourth or Lattice Isomorphism Theorem', h: String.raw`
<p>Let \(G\) be a group and let \(N\) be a normal subgroup of \(G\). Then there is a bijection from the set of subgroups \(A\) of \(G\) which contain \(N\) onto the set of subgroups \(\ol{A} = A/N\) of \(G/N\). In particular, every subgroup of \(\ol{G}\) is of the form \(A/N\) for some subgroup \(A\) of \(G\) containing \(N\) (namely, its preimage in \(G\) under the natural projection homomorphism from \(G\) to \(G/N\)). This bijection has the following properties: for all \(A, B \le G\) with \(N \le A\) and \(N \le B\),</p>
<ol>
<li>\(A \le B\) if and only if \(\ol{A} \le \ol{B}\);</li>
<li>if \(A \le B\), then \(|B : A| = |\ol{B} : \ol{A}|\);</li>
<li>\(\ol{\gen{A, B}} = \gen{\ol{A}, \ol{B}}\);</li>
<li>\(\ol{A \cap B} = \ol{A} \cap \ol{B}\);</li>
<li>\(A \nsub G\) if and only if \(\ol{A} \nsub \ol{G}\).</li>
</ol>`, pl: 'Proof idea', p: String.raw`
<p>The book leaves the verification to the exercises. Let \(\pi : G \to G/N\) be the natural projection.</p>
<p><span class="step">Step 1: the two maps.</span> If \(N \le A \le G\), then \(\pi(A) = A/N\) is a subgroup of \(G/N\). If \(\ol{H} \le G/N\), its complete preimage \(\pi^{-1}(\ol{H})\) is a subgroup of \(G\) containing \(N\).</p>
<p><span class="step">Step 2: they are inverse to each other.</span> \(\pi(\pi^{-1}(\ol{H})) = \ol{H}\) because \(\pi\) is surjective. And \(\pi^{-1}(\pi(A)) = A\) when \(A \supseteq N\): if \(\pi(g) = \pi(a)\) with \(a \in A\), then \(g \in aN \subseteq A\).</p>
<p><span class="step">Step 3: the properties.</span> Both maps preserve inclusions, which gives (1). A bijection of partially ordered sets that preserves order in both directions preserves least upper bounds and greatest lower bounds, which gives (3) and (4). For (2), \(bA \mapsto \ol{b}\,\ol{A}\) is a bijection between the left cosets of \(A\) in \(B\) and those of \(\ol{A}\) in \(\ol{B}\), since \(b_2^{-1}b_1 \in A\) if and only if \(\ol{b_2}^{-1}\ol{b_1} \in \ol{A}\). For (5), \(\pi(gAg^{-1}) = \ol{g}\,\ol{A}\,\ol{g}^{-1}\) and \(gAg^{-1}\) contains \(N\), so by the bijection \(gAg^{-1} = A\) if and only if \(\ol{g}\,\ol{A}\,\ol{g}^{-1} = \ol{A}\).</p>` },
    { k: 'ex', t: String.raw`The lattices of \(Q_8/\gen{-1}\) and \(D_8/\gen{r^2}\)`, h: String.raw`
<p>(1) Let \(G = Q_8\) and \(N = \gen{-1}\). The subgroups of \(Q_8\) containing \(N\) are \(\gen{-1}\), \(\gen{i}\), \(\gen{j}\), \(\gen{k}\) and \(Q_8\). This part of the lattice of \(Q_8\) is the lattice of \(G/N\), and it coincides with the lattice of \(V_4\), as it must since \(Q_8/\gen{-1} \cong V_4\).</p>
<p>(2) Let \(G = D_8\) and \(N = \gen{r^2}\). The subgroups containing \(N\) are \(\gen{r^2}\), \(\gen{s, r^2}\), \(\gen{r}\), \(\gen{rs, r^2}\) and \(D_8\), again the lattice of \(V_4\). The subgroups \(\gen{s}\), \(\gen{r^2s}\), \(\gen{rs}\), \(\gen{r^3s}\) do not contain \(N\) and do not correspond directly to subgroups of the quotient.</p>` },
    { k: 'rem', t: String.raw`Subgroups not containing \(N\); \(N\) and \(G/N\) do not determine \(G\)`, h: String.raw`
<p>Because \(N\) projects to a point in \(G/N\), several subgroups of \(G\) can project to the same subgroup of the quotient. For any \(H \le G\), the image of \(H\) under the natural projection is the same as the image of the subgroup \(HN\), and \(HN\) contains \(N\). Conversely, the preimage of a subgroup \(\ol{H}\) of \(G/N\) contains \(N\) and is the unique subgroup of \(G\) containing \(N\) whose image is \(\ol{H}\). The subgroups containing \(N\) are the ones that appear explicitly in the lattice for \(G/N\).</p>
<p>The two examples show that the isomorphism type of a group cannot in general be determined from the isomorphism types of \(N\) and \(G/N\): \(Q_8/\gen{-1} \cong D_8/\gen{r^2}\) and \(\gen{-1} \cong \gen{r^2}\), yet \(Q_8\) and \(D_8\) are not isomorphic.</p>` },
    { k: 'note', t: 'Index labels on a lattice', h: String.raw`
<p>An edge of a subgroup lattice joining \(B\) (below) to \(A\) (above) may be labeled with an integer \(n\); the label means \(n = |A : B|\). For example, every edge in the lattices of \(Q_8\) and \(D_8\) would be labeled \(2\).</p>
<p>The order of a subgroup \(A\) is then the product of the labels along any path upward from the identity to \(A\). By Theorem 20(2), these indices are unchanged in quotients of \(G\) by normal subgroups of \(G\) contained in \(B\): the part of the lattice of \(G\) that represents the lattice of the quotient carries the correct indices for the quotient.</p>` },
    { k: 'rem', t: 'Homomorphisms defined on a quotient', h: String.raw`
<p>Let \(N \nsub G\). Suppose a map \(\varphi\) on \(G/N\) is specified by giving its value on the coset \(gN\) in terms of the representative \(g\). This amounts to specifying a map \(\Phi\) on \(G\) with \(\varphi(gN) = \Phi(g)\). If \(\Phi : G \to H\) is a homomorphism, then</p>
\[ \varphi \text{ is well defined on } G/N \quad\text{if and only if}\quad N \le \ker\Phi. \]
<p>So to define a homomorphism on \(G/N\): define a homomorphism on \(G\) and check that \(N\) is contained in its kernel.</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Necessity.</span> If \(\varphi\) is well defined, then for \(n \in N\) we have \(nN = 1N\), so \(\Phi(n) = \varphi(nN) = \varphi(1N) = \Phi(1) = 1\). Hence \(N \le \ker\Phi\).</p>
<p><span class="step">Sufficiency.</span> Let \(N \le \ker\Phi\). If \(gN = tN\), then \(g = tn\) with \(n \in N\), and \(\Phi(g) = \Phi(t)\Phi(n) = \Phi(t)\). So \(\varphi\) is well defined. It is a homomorphism: \(\varphi(gN \cdot tN) = \Phi(gt) = \Phi(g)\Phi(t)\). Its values are forced by \(\Phi\), so it is the only map with \(\varphi \circ \pi = \Phi\).</p>` },
    { k: 'def', t: 'Factors through; induced homomorphism; commutative diagram', h: String.raw`
<p>In the situation above, with \(N \le \ker\Phi\), the homomorphism \(\Phi\) is said to <b>factor through</b> \(N\), and \(\varphi\) is the <b>induced</b> homomorphism on \(G/N\). If \(\pi : G \to G/N\) is the natural projection, then \(\Phi = \varphi \circ \pi\).</p>
<p>This is drawn as a triangle of maps: \(\pi\) from \(G\) to \(G/N\), \(\varphi\) from \(G/N\) to \(H\), and \(\Phi\) from \(G\) to \(H\). The diagram <b>commutes</b>: the image in \(H\) of an element of \(G\) does not depend on which path is taken through the diagram. The book notes that with this material in hand, its section on free groups and presentations (§6.3) can be read.</p>` }
  ]);
})();
