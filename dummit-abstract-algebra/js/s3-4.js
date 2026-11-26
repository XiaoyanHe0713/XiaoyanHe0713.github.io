/* §3.4 Composition Series and the Hölder Program */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c3', {
    id: 's3-4', num: '3.4', title: 'Composition Series and the Hölder Program', page: 101,
    blurb: 'Breaking a finite group into simple pieces: simple groups, composition series, Jordan–Hölder, and solvable groups.',
    html: String.raw`
<p class="lede">A normal subgroup \(N\) splits \(G\) into two smaller groups, \(N\) and \(G/N\). Keep splitting until nothing can be split further: the pieces are <b>simple</b> groups, and the Jordan–Hölder Theorem says that the list of pieces depends only on \(G\). This section sets up that "factorization" of a finite group, the two-part classification program built on it, and the class of solvable groups.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: simple groups are the primes, but the product is not unique">
<p>An integer factors into primes. A finite group "factors" into simple groups, called its composition factors, by choosing a chain of subgroups, each normal in the next, that cannot be refined. In \(\Z/12\Z\) the chain \(0 \le \gen{\bar 6} \le \gen{\bar 2} \le \Z/12\Z\) has orders \(1, 2, 6, 12\) and factors \(Z_2, Z_3, Z_2\). The chain \(0 \le \gen{\bar 4} \le \gen{\bar 2} \le \Z/12\Z\) has orders \(1, 3, 6, 12\) and factors \(Z_3, Z_2, Z_2\). The same list in a different order, just as \(12 = 2 \cdot 3 \cdot 2 = 3 \cdot 2 \cdot 2\). Jordan–Hölder says this always happens.</p>
<p>The analogy breaks at one point, and the break is important. Primes determine the integer; composition factors do not determine the group. \(Z_{12}\), \(Z_2 \times Z_6\), \(A_4\) and \(D_{12}\) are four non-isomorphic groups with the same composition factors \(Z_2, Z_2, Z_3\). To rebuild \(G\) you also need to know how the pieces are glued. That is why the Hölder Program has two halves: find the simple groups, then find the ways to assemble them.</p>
</div>

<h2>Induction through a normal subgroup and its quotient</h2>
<p>If \(1 \ne N \ne G\) is a normal subgroup of a finite group, both \(N\) and \(G/N\) are smaller than \(G\). So a statement can be proved by induction on \(|G|\): assume it for \(N\) and \(G/N\), and assemble it for \(G\). The first example is the abelian case of Cauchy's Theorem.</p>
<div class="thm" data-label="Proposition 21">
<p>If \(G\) is a finite abelian group and \(p\) is a prime dividing \(|G|\), then \(G\) contains an element of order \(p\).</p>
</div>
<div class="idea" data-label="Why it is true: split off a cyclic subgroup">
<p>Pick any \(x \ne 1\) and let \(N = \gen{x}\), which is normal because \(G\) is abelian. Since \(|G| = |N| \cdot |G/N|\), the prime \(p\) divides \(|N|\) or \(|G/N|\).</p>
<ul>
<li>If \(p\) divides \(|N| = |x|\), a power of \(x\) has order \(p\): with \(|x| = pn\), take \(x^n\).</li>
<li>Otherwise \(p\) divides \(|G/N|\), and by induction the smaller abelian group \(G/N\) has an element \(yN\) of order \(p\). Then \(p\) divides \(|y|\), because \((yN)^{|y|} = N\). So a power of \(y\) has order \(p\), as in the first case.</li>
</ul>
</div>
<div class="warn" data-label="Pitfall: orders do not lift from a quotient">
<p>If \(yN\) has order \(p\) in \(G/N\), it does <em>not</em> follow that \(y\) has order \(p\). In \(\Z/4\Z\) with \(N = \gen{\bar 2}\), the coset of \(\bar 1\) has order \(2\) but \(\bar 1\) has order \(4\). What is true: the order of \(yN\) divides the order of \(y\). The proof uses exactly this much and then passes to a power of \(y\).</p>
</div>

<h2>Simple groups and composition series</h2>
<p>The induction above needs a normal subgroup other than \(1\) and \(G\). Groups that have none are where the method stops.</p>
<div class="def" data-label="Definition: simple group, composition series">
<p>A group \(G\), finite or infinite, is <b>simple</b> if \(|G| \gt 1\) and the only normal subgroups of \(G\) are \(1\) and \(G\).</p>
<p>A sequence of subgroups \(1 = N_0 \le N_1 \le \cdots \le N_{k-1} \le N_k = G\) is a <b>composition series</b> of \(G\) if \(N_i \nsub N_{i+1}\) and \(N_{i+1}/N_i\) is a simple group for \(0 \le i \le k - 1\). The quotient groups \(N_{i+1}/N_i\) are the <b>composition factors</b> of \(G\).</p>
</div>
<div class="idea" data-label="What the definitions are for">
<p>Simple means: there is nothing to take a quotient by, so \(G\) has no smaller homomorphic image except the trivial group. A group of prime order is simple for the crude reason that it has no subgroups at all besides \(1\) and itself; these are the only abelian simple groups. A nonabelian simple group has plenty of subgroups, but none of them is normal. The smallest is \(A_5\), of order \(60\) (<a href="#s3-5">§3.5</a>).</p>
<p>A composition series is a chain that cannot be refined: by the Lattice Isomorphism Theorem, a subgroup strictly between \(N_i\) and \(N_{i+1}\) that is normal in \(N_{i+1}\) would give a proper nontrivial normal subgroup of \(N_{i+1}/N_i\).</p>
</div>
<div class="eg" data-label="Example: two composition series for the dihedral group of order 8">
<p>\[ 1 \nsub \gen{s} \nsub \gen{s, r^2} \nsub D_8 \qquad\text{and}\qquad 1 \nsub \gen{r^2} \nsub \gen{r} \nsub D_8. \]
Each step has index \(2\), so each term is normal in the next and each factor is \(Z_2\). Three factors, all \(Z_2\), in both series. The subgroups in the middle are different; the factors are the same.</p>
</div>
<div class="warn" data-label="Pitfall: each term is normal in the next, not in the whole group">
<p>The definition asks for \(N_i \nsub N_{i+1}\) only. In the first series above, \(\gen{s}\) is normal in \(\gen{s, r^2}\) but not in \(D_8\). Also, the composition factors are the successive quotients \(N_{i+1}/N_i\). They are not the subgroups \(N_i\), and not the quotients \(G/N_i\) (which may not exist).</p>
</div>
<div class="thm" data-label="Theorem 22 (Jordan–Hölder)">
<p>Let \(G\) be a finite group with \(G \ne 1\). Then \(G\) has a composition series, and the composition factors in a composition series are unique: any two composition series of \(G\) have the same length, and their factors can be matched up in pairs of isomorphic groups (after a permutation).</p>
</div>
<div class="idea" data-label="Why it is true">
<p><b>Existence.</b> Choose a normal subgroup \(N \ne G\) of largest possible order. By the Lattice Isomorphism Theorem, a normal subgroup of \(G/N\) other than \(1\) and \(G/N\) would pull back to a normal subgroup strictly between \(N\) and \(G\). There is none, so \(G/N\) is simple. Repeat inside \(N\).</p>
<p><b>Uniqueness.</b> The heart is the diamond. Suppose two series end with different maximal normal subgroups \(M \ne N\) of \(G\). Then \(MN = G\), and the <a href="#s3-3/i-theorem-18">Second Isomorphism Theorem</a> gives \(G/N \cong M/(M \cap N)\) and \(G/M \cong N/(M \cap N)\). Going down the left side of the diamond or the right side produces the same two simple groups in opposite order. Induction on \(|G|\) handles everything below \(M \cap N\).</p>
</div>

<h2>The Hölder Program and solvable groups</h2>
<div class="idea" data-label="The Hölder Program">
<p><b>(1) Classify all finite simple groups.</b> This was completed around 1980: every finite simple group belongs to one of \(18\) infinite families or is one of \(26\) sporadic groups. Three of the families are \(Z_p\) (\(p\) prime), the alternating groups \(A_n\) (\(n \ge 5\)), and the groups \(\SL_n(\F)/Z(\SL_n(\F))\) over finite fields. The Feit–Thompson Theorem, a cornerstone of the classification, says that a simple group of odd order is some \(Z_p\).</p>
<p><b>(2) Find all ways of putting simple groups together.</b> Precisely: given groups \(A\) and \(B\), describe every group \(G\) with a normal subgroup \(N \cong B\) such that \(G/N \cong A\). This is the <b>extension problem</b>, and it is hard even in small cases. With \(A = B = Z_2\) there are already two answers, \(Z_4\) and \(V_4\). Chapters 4 and 5 develop some of the tools (actions, direct and semidirect products).</p>
</div>
<div class="def" data-label="Definition: solvable group">
<p>A group \(G\) is <b>solvable</b> if there is a chain of subgroups \(1 = G_0 \nsub G_1 \nsub G_2 \nsub \cdots \nsub G_s = G\) such that \(G_{i+1}/G_i\) is abelian for \(i = 0, 1, \dots, s - 1\).</p>
</div>
<div class="idea" data-label="How to picture it: abelian layers">
<p>A solvable group is built from abelian groups stacked one on top of another. Every abelian group is solvable (one layer). \(S_3\) is solvable with two layers, \(1 \nsub A_3 \nsub S_3\), with factors \(Z_3\) and \(Z_2\). \(S_4\) is solvable with three: \(1 \nsub V_4 \nsub A_4 \nsub S_4\), with factors \(V_4, Z_3, Z_2\). For a finite group, solvable is the same as "all composition factors have prime order". A nonabelian simple group such as \(A_5\) is the opposite extreme: it has no layers at all.</p>
<p>The class is closed under gluing: <b>if \(N \nsub G\) and both \(N\) and \(G/N\) are solvable, then \(G\) is solvable.</b> Pull a chain for \(G/N\) back to \(G\) through the projection (Lattice Isomorphism Theorem); it runs from \(N\) up to \(G\) and has the same factors (Third Isomorphism Theorem). Put a chain for \(N\) underneath it.</p>
<p>The name comes from Galois theory: a polynomial is solvable by radicals exactly when its Galois group is solvable (<a href="#s14-7">§14.7</a>). The simplicity of \(A_5\) is the reason there is no formula for the quintic.</p>
</div>

<h2>See it</h2>
<p>The figure lists every composition series of the chosen group with its factors. For \(D_8\) there are seven series and one multiset of factors. Try \(Z_{12}\) (the factors \(Z_2, Z_2, Z_3\) appear in every possible order), \(A_4\) (the same factors, but \(Z_3\) is always on top), \(S_4\), and \(A_5\) (simple: the only series is \(1 \nsub A_5\)).</p>
<div class="demo" data-demo="series" data-group="D8"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Find the composition factors of \(S_3\) and of \(\Z/6\Z\). What do you notice?</summary><div class="sol">
<p>\(1 \nsub A_3 \nsub S_3\) has factors \(Z_3, Z_2\). In \(\Z/6\Z\), \(0 \le \gen{\bar 2} \le \Z/6\Z\) has factors \(Z_3, Z_2\), and \(0 \le \gen{\bar 3} \le \Z/6\Z\) has factors \(Z_2, Z_3\). Both groups have the composition factors \(\{Z_2, Z_3\}\) and they are not isomorphic. \(S_3\) has only one composition series, because \(A_3\) is its only proper nontrivial normal subgroup.</p>
</div></details>
<details class="ex"><summary>Is \(\Z\) simple? Does \(\Z\) have a composition series?</summary><div class="sol">
<p>Not simple: \(2\Z\) is a proper nontrivial normal subgroup. No composition series either. The first step would need a nontrivial subgroup \(N_1\) with \(N_1/1 = N_1\) simple, but every nontrivial subgroup of \(\Z\) is \(n\Z \cong \Z\), which is not simple. The finiteness hypothesis in Jordan–Hölder is needed.</p>
</div></details>
<details class="ex"><summary>In the proof of Proposition 21, where is the hypothesis "abelian" used?</summary><div class="sol">
<p>Twice. It makes \(N = \gen{x}\) a normal subgroup, so that \(G/N\) exists. And it makes \(G/N\) abelian, so that the induction hypothesis, which is a statement about abelian groups, applies to \(G/N\). When you induct through a quotient, always check that the quotient still satisfies the hypotheses.</p>
</div></details>
<details class="ex"><summary>Which simple groups are solvable?</summary><div class="sol">
<p>Only the groups \(Z_p\). In a chain \(1 = G_0 \nsub \cdots \nsub G_s = G\) for a simple group \(G\), delete repeated terms; then \(G_{s-1}\) is a proper normal subgroup of \(G\), hence trivial, so \(G = G_s/G_{s-1}\) is abelian. An abelian simple group has no proper nontrivial subgroups at all, so it is cyclic of prime order.</p>
</div></details>
<details class="ex"><summary>\(G\) has a normal subgroup \(N \cong Z_3\) with \(G/N \cong Z_2\). Is \(G\) determined up to isomorphism?</summary><div class="sol">
<p>No. Both \(Z_6\) (with \(N = \gen{x^2}\)) and \(S_3\) (with \(N = A_3\)) qualify. This is the extension problem in its smallest nonabelian instance: the same two pieces, glued in two ways.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>Simple: no normal subgroups except \(1\) and \(G\), so nothing to factor out. Composition series: a chain \(1 = N_0 \nsub N_1 \nsub \cdots \nsub N_k = G\) with simple factors \(N_{i+1}/N_i\); it exists for every finite group, and the multiset of factors is an invariant of \(G\) (Jordan–Hölder) that does not determine \(G\). Solvable: a chain with abelian factors; if \(N\) and \(G/N\) are solvable, so is \(G\). The method to remember: prove a statement for \(N\) and for \(G/N\), then lift it to \(G\).</p>
</div>`
  });

  DF.detail('s3-4', [
    { k: 'prop', n: 'Proposition 21', t: 'Cauchy’s Theorem for abelian groups', h: String.raw`
<p>If \(G\) is a finite abelian group and \(p\) is a prime dividing \(|G|\), then \(G\) contains an element of order \(p\).</p>`, pl: 'Proof', p: String.raw`
<p>Induction on \(|G|\): assume the result for all abelian groups of order less than \(|G|\). Since \(p\) divides \(|G|\), \(|G| \gt 1\); choose \(x \in G\) with \(x \ne 1\).</p>
<p><span class="step">Case 1: \(p\) divides \(|x|\).</span> Write \(|x| = pn\). By Proposition 5 of §2.3, \(|x^n| = pn/\gcd(pn, n) = p\). (This covers \(|G| = p\), where \(|x| = p\) by Lagrange's Theorem.)</p>
<p><span class="step">Case 2: \(p\) does not divide \(|x|\).</span> Let \(N = \gen{x}\). Since \(G\) is abelian, \(N \nsub G\), and \(G/N\) is abelian. By Lagrange's Theorem \(|G/N| = |G|/|N|\), which is less than \(|G|\) because \(N \ne 1\). As \(p\) divides \(|G| = |N| \cdot |G/N|\) and not \(|N|\), it divides \(|G/N|\). By induction \(G/N\) contains an element \(\ol{y} = yN\) of order \(p\).</p>
<p><span class="step">Lifting.</span> Since \((yN)^{|y|} = y^{|y|}N = N\), the order \(p\) of \(yN\) divides \(|y|\). Now Case 1 applied to \(y\) produces an element of order \(p\). (The book reaches \(p \mid |y|\) this way: \(y \notin N\) but \(y^p \in N\), so \(\gen{y^p} \ne \gen{y}\), so \(|y^p| \lt |y|\), which forces \(p \mid |y|\).)</p>` },
    { k: 'rem', t: 'The method: information on N and on G/N', h: String.raw`
<p>The proof of Proposition 21 illustrates a general method. If enough is known about a normal subgroup \(N\) of \(G\) and about \(G/N\), the two pieces of information can sometimes be combined to force a property of \(G\). Induction on \(|G|\) is available because \(N\) and \(G/N\) both have smaller order than \(G\) when \(1 \ne N \ne G\).</p>
<p>How much information is needed is delicate, since the isomorphism types of \(N\) and \(G/N\) do not determine \(G\) (<a href="#s3-3">§3.3</a>). And the method needs a normal subgroup \(N\) with \(N \ne 1\) and \(N \ne G\). In an abelian group these are easy to find. Groups with no such subgroup are the basic obstruction, and they get a name.</p>` },
    { k: 'def', t: 'Simple group', h: String.raw`
<p>A (finite or infinite) group \(G\) is called <b>simple</b> if \(|G| \gt 1\) and the only normal subgroups of \(G\) are \(1\) and \(G\).</p>` },
    { k: 'ex', t: 'First examples of simple groups', h: String.raw`
<p>(1) If \(|G|\) is a prime, then by Lagrange's Theorem the only subgroups of \(G\) (normal or not) are \(1\) and \(G\), so \(G\) is simple.</p>
<p>(2) Every abelian simple group is isomorphic to \(Z_p\) for some prime \(p\) (an exercise in the book). Reason: in an abelian group every subgroup is normal, so an abelian simple group has no subgroups other than \(1\) and itself; it is then generated by any nonidentity element, and a cyclic group with no proper nontrivial subgroups has prime order.</p>
<p>(3) There are nonabelian simple groups, both finite and infinite. The smallest has order \(60\); it is \(A_5\), a member of the family of alternating groups introduced in <a href="#s3-5">§3.5</a>.</p>
<p>Simple groups cannot be "factored" into pieces \(N\) and \(G/N\), so they play a role analogous to that of the primes in \(\Z\).</p>` },
    { k: 'def', t: 'Composition series; composition factors', h: String.raw`
<p>In a group \(G\) a sequence of subgroups</p>
\[ 1 = N_0 \le N_1 \le N_2 \le \cdots \le N_{k-1} \le N_k = G \]
<p>is called a <b>composition series</b> if \(N_i \nsub N_{i+1}\) and \(N_{i+1}/N_i\) is a simple group, \(0 \le i \le k - 1\). If the above sequence is a composition series, the quotient groups \(N_{i+1}/N_i\) are called <b>composition factors</b> of \(G\).</p>
<p>It is not assumed that each \(N_i\) is normal in \(G\), only that \(N_i \nsub N_{i+1}\). Since a simple group is nontrivial, all the inclusions are proper.</p>` },
    { k: 'ex', t: String.raw`Two composition series for \(D_8\)`, h: String.raw`
\[ 1 \nsub \gen{s} \nsub \gen{s, r^2} \nsub D_8 \qquad\text{and}\qquad 1 \nsub \gen{r^2} \nsub \gen{r} \nsub D_8 \]
<p>are two composition series for \(D_8\). In each series there are \(3\) composition factors, each isomorphic to the simple group \(Z_2\). (Every step has index \(2\), so each term is normal in the next by <a href="#s3-2">§3.2</a>.) In the first series \(\gen{s}\) is not normal in \(D_8\).</p>` },
    { k: 'thm', n: 'Theorem 22', t: 'Jordan–Hölder', h: String.raw`
<p>Let \(G\) be a finite group with \(G \ne 1\). Then</p>
<ol>
<li>\(G\) has a composition series, and</li>
<li>the composition factors in a composition series are unique, namely, if \(1 = N_0 \le N_1 \le \cdots \le N_r = G\) and \(1 = M_0 \le M_1 \le \cdots \le M_s = G\) are two composition series for \(G\), then \(r = s\) and there is some permutation \(\pi\) of \(\{1, 2, \dots, r\}\) such that
\[ M_{\pi(i)}/M_{\pi(i)-1} \cong N_i/N_{i-1}, \qquad 1 \le i \le r. \]</li>
</ol>`, pl: 'Proof idea', p: String.raw`
<p>The book does not use the theorem later and outlines its proof in exercises. The skeleton is as follows.</p>
<p><span class="step">Step 1: existence.</span> Induct on \(|G|\). If \(G\) is simple, \(1 \nsub G\) is a composition series. Otherwise choose a normal subgroup \(N \ne G\) of largest order. By <a href="#s3-3/i-theorem-20">Theorem 20</a>(5), \(G/N\) has no normal subgroups other than \(1\) and itself, so it is simple. Append \(G\) to a composition series of \(N\).</p>
<p><span class="step">Step 2: uniqueness when the two series share their second-to-last term.</span> Induct on \(|G|\), assuming uniqueness for all groups of smaller order. Let \(N = N_{r-1}\) and \(M = M_{s-1}\); both are normal in \(G\) with simple quotient. If \(N = M\), the parts of the two series below \(N\) are composition series of the same smaller group, so they have the same factors, and both series are completed by the same top factor \(G/N\).</p>
<p><span class="step">Step 3: the diamond.</span> Let \(N \ne M\). Then \(M \nleq N\) (otherwise \(N/M\) would be a proper nontrivial normal subgroup of the simple group \(G/M\)), so \(MN\) is a normal subgroup of \(G\) properly containing \(N\), and \(MN = G\) because \(G/N\) is simple. Put \(K = M \cap N\). By <a href="#s3-3/i-theorem-18">Theorem 18</a>, \(G/N \cong M/K\) and \(G/M \cong N/K\), both simple. Choose a composition series of \(K\) (if \(K \ne 1\)); adding \(N\) on top gives a composition series of \(N\), and adding \(M\) on top gives one of \(M\). By the induction hypothesis applied to \(N\) and to \(M\), the first given series has the factors of \(K\) together with \(N/K\) and \(G/N\), and the second has the factors of \(K\) together with \(M/K\) and \(G/M\). These are the same lists, of the same length.</p>` },
    { k: 'rem', t: 'The Hölder Program', h: String.raw`
<p>Every finite group has a "factorization" (a composition series), and although the series is not unique (as \(D_8\) shows), the number of composition factors and their isomorphism types are uniquely determined. Non-isomorphic groups may have the same list of composition factors. This motivates a two-part program for classifying all finite groups up to isomorphism:</p>
<ol>
<li>Classify all finite simple groups.</li>
<li>Find all ways of "putting simple groups together" to form other groups.</li>
</ol>
<p>These two problems are part of the motivation for much of group theory. It would be inaccurate to say that finite group theory is concerned only with them; they suggest problems and motivate techniques.</p>` },
    { k: 'thm', t: 'Classification of finite simple groups', h: String.raw`
<p>There is a list consisting of \(18\) (infinite) families of simple groups and \(26\) simple groups not belonging to these families (the <b>sporadic</b> simple groups) such that every finite simple group is isomorphic to one of the groups in this list.</p>`, pl: 'Proof', p: String.raw`
<p>Not proved in the book; the statement is quoted as a survey result. The classification was completed around 1980, about a century after the program was formulated, and the proof is spread over several hundred research papers.</p>` },
    { k: 'ex', t: 'Three families of finite simple groups', h: String.raw`
<p>(1) \(\{Z_p : p \text{ a prime}\}\).</p>
<p>(2) \(\{\SL_n(\F)/Z(\SL_n(\F)) : n \in \Z^+,\ n \ge 2,\ \F \text{ a finite field}\}\). These groups are all simple except for \(\SL_2(\F_2)\) and \(\SL_2(\F_3)\) (that is, the quotients for \(n = 2\) over the fields with \(2\) and \(3\) elements). This is a two-parameter family. The book does not prove their simplicity.</p>
<p>(3) The alternating groups \(A_n\), \(n \ge 5\), introduced in <a href="#s3-5">§3.5</a> and proved simple in <a href="#s4-6">§4.6</a>.</p>` },
    { k: 'thm', t: 'Feit–Thompson', h: String.raw`
<p>If \(G\) is a simple group of odd order, then \(G \cong Z_p\) for some prime \(p\).</p>`, pl: 'Proof', p: String.raw`
<p>Not proved in the book. It is quoted to indicate the depth of the classification: the original proof occupies 255 journal pages. Equivalently, every finite nonabelian simple group has even order.</p>` },
    { k: 'rem', t: 'The extension problem', h: String.raw`
<p>Part (2) of the Hölder Program is called the <b>extension problem</b>. A precise form: given groups \(A\) and \(B\), describe how to obtain all groups \(G\) containing a normal subgroup \(N\) such that \(N \cong B\) and \(G/N \cong A\).</p>
<p>For instance, if \(A = B = Z_2\), there are precisely two possibilities for \(G\), namely \(Z_4\) and \(V_4\). The program asks how these could have been built from two copies of \(Z_2\) without knowing the groups of order \(4\) in advance.</p>
<p>The problem is extremely difficult even for small pieces. All composition factors of a finite group \(G\) have order \(2\) if and only if \(|G| = 2^n\) for some \(n\) (proved in the book's Chapter 6), and the number of non-isomorphic groups of order \(2^n\) grows very rapidly with \(n\). Under certain conditions the extension problem leads to an <em>action</em> of \(A\) on \(B\); actions are the subject of Chapter 4.</p>` },
    { k: 'def', t: 'Solvable group', h: String.raw`
<p>A group \(G\) is <b>solvable</b> if there is a chain of subgroups</p>
\[ 1 = G_0 \nsub G_1 \nsub G_2 \nsub \cdots \nsub G_s = G \]
<p>such that \(G_{i+1}/G_i\) is abelian for \(i = 0, 1, \dots, s - 1\).</p>
<p>As in a composition series, each \(G_i\) is required to be normal only in \(G_{i+1}\). The factors need not be simple, and \(G\) need not be finite.</p>` },
    { k: 'rem', t: 'Solvable groups: name and characterization', h: String.raw`
<p>The terminology comes from Galois theory: solvable groups correspond to polynomials that can be solved by radicals, which essentially means there is an algebraic formula for the roots (<a href="#s14-7">§14.7</a>).</p>
<p>Finite solvable groups are precisely the finite groups whose composition factors are all of prime order (an exercise in the book). One direction is clear: a composition series with factors of prime order is a chain with abelian factors.</p>` },
    { k: 'thm', t: 'P. Hall’s characterization of finite solvable groups', h: String.raw`
<p>The finite group \(G\) is solvable if and only if for every divisor \(n\) of \(|G|\) such that \(\gcd\!\left(n, \dfrac{|G|}{n}\right) = 1\), \(G\) has a subgroup of order \(n\).</p>`, pl: 'Proof', p: String.raw`
<p>Not proved in this section; the book refers to later chapters. It is a generalization of Sylow's Theorem for solvable groups: taking \(n = p^\alpha\), the full power of a prime \(p\) dividing \(|G|\), gives the subgroups of <a href="#s3-2/i-theorem-12">Theorem 12</a>.</p>` },
    { k: 'rem', t: 'An extension of a solvable group by a solvable group is solvable', h: String.raw`
<p>Let \(N \nsub G\). If \(N\) and \(G/N\) are solvable, then \(G\) is solvable.</p>`, pl: 'Proof', p: String.raw`
<p>Let \(\ol{G} = G/N\). Let \(1 = N_0 \nsub N_1 \nsub \cdots \nsub N_n = N\) be a chain with each \(N_{i+1}/N_i\) abelian, and let \(\ol{1} = \ol{G_0} \nsub \ol{G_1} \nsub \cdots \nsub \ol{G_m} = \ol{G}\) be a chain with each \(\ol{G_{i+1}}/\ol{G_i}\) abelian.</p>
<p>By the Lattice Isomorphism Theorem (<a href="#s3-3/i-theorem-20">Theorem 20</a>) there are subgroups \(G_i\) of \(G\) with \(N \le G_i\), \(G_i/N = \ol{G_i}\) and \(G_i \nsub G_{i+1}\) for \(0 \le i \lt m\); here \(G_0 = N\) and \(G_m = G\). By the Third Isomorphism Theorem (<a href="#s3-3/i-theorem-19">Theorem 19</a>),</p>
\[ \ol{G_{i+1}}/\ol{G_i} = (G_{i+1}/N)/(G_i/N) \cong G_{i+1}/G_i, \]
<p>so each \(G_{i+1}/G_i\) is abelian. Therefore</p>
\[ 1 = N_0 \nsub N_1 \nsub \cdots \nsub N_n = N = G_0 \nsub G_1 \nsub \cdots \nsub G_m = G \]
<p>is a chain of subgroups of \(G\) all of whose successive quotients are abelian. So \(G\) is solvable.</p>` }
  ]);
})();
