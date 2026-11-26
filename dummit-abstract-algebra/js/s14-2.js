/* §14.2 The Fundamental Theorem of Galois Theory */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c14', {
    id: 's14-2', num: '14.2', title: 'The Fundamental Theorem of Galois Theory', page: 567,
    blurb: 'Subgroups of the Galois group match intermediate fields: inclusions reverse, orders are degrees, normal subgroups are the Galois subfields.',
    html: String.raw`
<p class="lede">For a Galois extension \(K/F\) with group \(G\), the intermediate fields and the subgroups of \(G\) are two pictures of the same thing. The Fundamental Theorem gives the exact translation: inclusions reverse, degrees become orders and indices, and the intermediate fields that are Galois over \(F\) are the ones whose subgroups are normal. A question about a field with infinitely many elements becomes a question about a finite group.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: one lattice, drawn twice">
<p>In <a href="#s14-1">§14.1</a> the subgroups of \(\Gal(\Q(\sqrt2, \sqrt3)/\Q) \cong V_4\) and the known subfields of \(\Q(\sqrt2, \sqrt3)\) formed the same diagram, one upside down relative to the other. The same happened for \(S_3\) and the splitting field of \(x^3 - 2\), and there the one normal subgroup \(\gen{\sigma}\) sat opposite the one subfield \(\Q(\rho)\) that is Galois over \(\Q\). This section proves that none of this is an accident.</p>
<p>Read the correspondence as two questions. A subgroup \(H\) asks: what can these symmetries not move? The answer is a field. A field \(E\) asks: which symmetries cannot see past me? The answer is a subgroup. For a Galois extension the two questions undo each other, so nothing is lost in either direction. The payoff is that \(G\) is finite: list its subgroups and you have listed <em>all</em> the intermediate fields.</p>
</div>

<h2>The engine: independence of characters</h2>
<div class="def" data-label="Definition: character; linear independence">
<p>A <b>character</b> \(\chi\) of a group \(G\) with values in a field \(L\) is a homomorphism \(\chi : G \to L^\times\). Characters \(\chi_1, \dots, \chi_n\) of \(G\) are <b>linearly independent over \(L\)</b> if the only \(a_1, \dots, a_n \in L\) with \(a_1\chi_1(g) + \cdots + a_n\chi_n(g) = 0\) for all \(g \in G\) are \(a_1 = \cdots = a_n = 0\).</p>
</div>
<div class="thm" data-label="Theorem 7 (Linear Independence of Characters) and Corollary 8">
<p>If \(\chi_1, \chi_2, \dots, \chi_n\) are distinct characters of \(G\) with values in \(L\), then they are linearly independent over \(L\).</p>
<p>Consequently, distinct embeddings \(\sigma_1, \dots, \sigma_n\) of a field \(K\) into a field \(L\) are linearly independent as functions on \(K\). In particular distinct automorphisms of \(K\) are linearly independent as functions on \(K\).</p>
</div>
<div class="idea" data-label="Why it is true: shorten a shortest relation">
<p>Take a dependence \(a_1\chi_1 + \cdots + a_m\chi_m = 0\) with as few terms as possible. Because each \(\chi_i\) is multiplicative, evaluating at \(g_0g\) instead of \(g\) multiplies the \(i\)-th term by \(\chi_i(g_0)\). That gives a second relation with the same terms, scaled differently. Choose \(g_0\) with \(\chi_1(g_0) \ne \chi_m(g_0)\), multiply the first relation by \(\chi_m(g_0)\) and subtract: the last term cancels and the first survives. A shorter relation, contradiction.</p>
<p>An embedding \(\sigma : K \to L\) restricted to \(K^\times\) is a character of the group \(K^\times\); that is how the theorem reaches fields. What it says for us: \(n\) different automorphisms are \(n\) genuinely independent functions on \(K\), and this forces \(K\) to be large compared with what they all fix.</p>
</div>

<h2>Degrees are group orders</h2>
<div class="thm" data-label="Theorem 9">
<p>Let \(G = \{\sigma_1 = 1, \sigma_2, \dots, \sigma_n\}\) be a subgroup of automorphisms of a field \(K\) and let \(F\) be its fixed field. Then \([K : F] = n = \abs{G}\).</p>
</div>
<div class="idea" data-label="Why it is true: two counts with linear equations">
<p><b>\(n \le [K : F]\).</b> Suppose \(K\) had a basis \(\omega_1, \dots, \omega_m\) over \(F\) with \(m \lt n\). The \(m\) equations \(\sum_i \sigma_i(\omega_j)\,x_i = 0\) in \(n\) unknowns have a nonzero solution \((\beta_i)\). Since the \(\sigma_i\) fix \(F\), taking \(F\)-linear combinations of the equations gives \(\sum_i \beta_i\,\sigma_i(\alpha) = 0\) for <em>every</em> \(\alpha \in K\). That is a linear dependence among the \(\sigma_i\), which Corollary 8 forbids. This half works for any finite set of automorphisms.</p>
<p><b>\(n \ge [K : F]\).</b> Suppose there were \(n + 1\) elements \(\alpha_j\) of \(K\) independent over \(F\). The \(n\) equations \(\sum_j \sigma_i(\alpha_j)\,x_j = 0\) have a nonzero solution; take one with the fewest nonzero entries, scaled so that one entry is \(1\). Some entry \(\beta_1\) is not in \(F\), since otherwise the equation for \(\sigma_1 = 1\) would be an \(F\)-dependence among the \(\alpha_j\). So some \(\sigma_k\) moves \(\beta_1\). Apply \(\sigma_k\) to the whole system. Because \(G\) is a group, \(\sigma_k\sigma_1, \dots, \sigma_k\sigma_n\) are the same automorphisms in a new order, so the system is unchanged and \((\sigma_k\beta_j)\) is another solution. The difference of the two solutions is nonzero and has fewer nonzero entries. Contradiction. This half is where "group" is used.</p>
</div>
<div class="thm" data-label="Corollaries 10, 11 and 12">
<p><b>(10)</b> For any finite extension \(K/F\), \(\abs{\Aut(K/F)} \le [K : F]\), with equality if and only if \(F\) is the fixed field of \(\Aut(K/F)\). So \(K/F\) is Galois if and only if \(F\) is the fixed field of \(\Aut(K/F)\).</p>
<p><b>(11)</b> If \(G\) is a finite subgroup of automorphisms of \(K\) and \(F\) is its fixed field, then \(\Aut(K/F) = G\). So \(K/F\) is Galois, with Galois group \(G\).</p>
<p><b>(12)</b> Distinct finite subgroups of automorphisms of \(K\) have distinct fixed fields.</p>
</div>
<div class="idea" data-label="The two round trips">
<p><b>Group, field, group.</b> Start from a finite group \(G\), take its fixed field \(F\), then take \(\Aut(K/F)\). You always get \(G\) back. There is no room for an extra automorphism, because \(\abs{G} = [K : F]\) is already the maximum number.</p>
<p><b>Field, group, field.</b> Start from \(F\), take \(\Aut(K/F)\), then take its fixed field \(F_1\). You get a field \(F_1 \supseteq F\) with \([K : F] = \abs{\Aut(K/F)} \cdot [F_1 : F]\). The trip returns to \(F\) exactly when \(K/F\) is Galois. For \(\Q(\sqrt[3]{2})/\Q\) it lands on \(F_1 = \Q(\sqrt[3]{2})\), and the factor \([F_1 : F] = 3\) measures the missing symmetry.</p>
</div>

<h2>What Galois means</h2>
<div class="thm" data-label="Theorem 13">
<p>The extension \(K/F\) is Galois if and only if \(K\) is the splitting field of some separable polynomial over \(F\). Furthermore, if this is the case, then every irreducible polynomial with coefficients in \(F\) which has a root in \(K\) is separable and has all its roots in \(K\) (so in particular \(K/F\) is a separable extension).</p>
</div>
<div class="idea" data-label="Why it is true: a minimal polynomial is an orbit polynomial">
<p>Let \(G = \Gal(K/F)\) and \(\alpha \in K\). Let \(\alpha = \alpha_1, \alpha_2, \dots, \alpha_r\) be the <em>distinct</em> elements among the \(\sigma\alpha\), \(\sigma \in G\): the orbit of \(\alpha\). Every element of \(G\) permutes the orbit, so it permutes the factors of</p>
\[ f(x) = (x - \alpha_1)(x - \alpha_2) \cdots (x - \alpha_r) \]
<p>and therefore fixes its coefficients. The fixed field of \(G\) is \(F\) (Corollary 10), so \(f(x) \in F[x]\). The minimal polynomial of \(\alpha\) divides \(f\), and every \(\alpha_i\) is a root of the minimal polynomial (Proposition 2 of §14.1), so the two are equal. The minimal polynomial of each \(\alpha \in K\) thus has distinct roots, all of them in \(K\): the roots are the conjugates of \(\alpha\).</p>
</div>
<div class="def" data-label="Definition: conjugates">
<p>Let \(K/F\) be a Galois extension. For \(\alpha \in K\), the elements \(\sigma\alpha\) with \(\sigma \in \Gal(K/F)\) are the <b>conjugates</b> (or <b>Galois conjugates</b>) of \(\alpha\) over \(F\). If \(E\) is a subfield of \(K\) containing \(F\), the field \(\sigma(E)\) is a <b>conjugate field</b> of \(E\) over \(F\).</p>
</div>
<div class="eg" data-label="A minimal polynomial read off from an orbit">
<p>In \(\Q(\sqrt2, \sqrt3)\) the conjugates of \(\sqrt2 + \sqrt3\) are \(\pm\sqrt2 \pm \sqrt3\), four distinct numbers. So its minimal polynomial over \(\Q\) is</p>
\[ \bigl[x - (\sqrt2 + \sqrt3)\bigr]\bigl[x - (\sqrt2 - \sqrt3)\bigr]\bigl[x + (\sqrt2 - \sqrt3)\bigr]\bigl[x + (\sqrt2 + \sqrt3)\bigr] = x^4 - 10x^2 + 1. \]
<p>This polynomial is therefore irreducible, with no irreducibility test needed, and \(\Q(\sqrt2 + \sqrt3)\) has degree \(4\), so it equals \(\Q(\sqrt2, \sqrt3)\).</p>
</div>
<div class="idea" data-label="Four ways to say Galois">
<p>For a finite extension \(K/F\) the following are equivalent:</p>
<ol>
<li>\(K\) is the splitting field of a separable polynomial over \(F\);</li>
<li>\(F\) is exactly the set of elements fixed by \(\Aut(K/F)\) (in general the fixed field may be larger than \(F\));</li>
<li>\([K : F] = \abs{\Aut(K/F)}\) (the definition);</li>
<li>\(K/F\) is finite, normal and separable.</li>
</ol>
<p>Use (1) to prove an extension is Galois. To prove it is not, use Theorem 13: exhibit one irreducible polynomial over \(F\) with a root in \(K\) but not all of its roots in \(K\).</p>
</div>

<h2>The Fundamental Theorem</h2>
<div class="thm" data-label="Theorem 14 (Fundamental Theorem of Galois Theory)">
<p>Let \(K/F\) be a Galois extension and set \(G = \Gal(K/F)\). Then there is a bijection</p>
\[ \{\text{subfields } E \text{ of } K \text{ containing } F\} \;\longleftrightarrow\; \{\text{subgroups } H \text{ of } G\} \]
<p>given by \(E \mapsto \{\text{the elements of } G \text{ fixing } E\}\) and \(H \mapsto \{\text{the fixed field of } H\}\), which are inverse to each other. Under this correspondence:</p>
<ol>
<li>(inclusion reversing) if \(E_1, E_2\) correspond to \(H_1, H_2\) respectively, then \(E_1 \subseteq E_2\) if and only if \(H_2 \le H_1\);</li>
<li>\([K : E] = \abs{H}\) and \([E : F] = \abs{G : H}\), the index of \(H\) in \(G\);</li>
<li>\(K/E\) is always Galois, with Galois group \(\Gal(K/E) = H\);</li>
<li>\(E\) is Galois over \(F\) if and only if \(H\) is a normal subgroup of \(G\). If this is the case, then \(\Gal(E/F) \cong G/H\). More generally, even if \(H\) is not necessarily normal in \(G\), the isomorphisms of \(E\) (into a fixed algebraic closure of \(F\) containing \(K\)) which fix \(F\) are in one to one correspondence with the cosets \(\{\sigma H\}\) of \(H\) in \(G\);</li>
<li>if \(E_1, E_2\) correspond to \(H_1, H_2\) respectively, then the intersection \(E_1 \cap E_2\) corresponds to the group \(\gen{H_1, H_2}\) generated by \(H_1\) and \(H_2\), and the composite field \(E_1E_2\) corresponds to the intersection \(H_1 \cap H_2\). Hence the lattice of subfields of \(K\) containing \(F\) and the lattice of subgroups of \(G\) are "dual": the lattice diagram for one is the lattice diagram for the other turned upside down.</li>
</ol>
</div>
<div class="scroll-x"><table class="tbl">
<thead><tr><th>Field side</th><th>Group side</th></tr></thead>
<tbody>
<tr><td>intermediate field \(E\)</td><td>subgroup \(H = \Gal(K/E)\)</td></tr>
<tr><td>\(K\) and \(F\)</td><td>\(1\) and \(G\)</td></tr>
<tr><td>\(E_1 \subseteq E_2\)</td><td>\(H_1 \ge H_2\)</td></tr>
<tr><td>\([K : E]\)</td><td>\(\abs{H}\)</td></tr>
<tr><td>\([E : F]\)</td><td>\(\abs{G : H}\)</td></tr>
<tr><td>conjugate field \(\sigma(E)\)</td><td>conjugate subgroup \(\sigma H\sigma^{-1}\)</td></tr>
<tr><td>\(E/F\) is Galois</td><td>\(H \nsub G\), and \(\Gal(E/F) \cong G/H\)</td></tr>
<tr><td>embeddings of \(E\) fixing \(F\)</td><td>cosets \(\sigma H\)</td></tr>
<tr><td>composite \(E_1E_2\)</td><td>\(H_1 \cap H_2\)</td></tr>
<tr><td>intersection \(E_1 \cap E_2\)</td><td>\(\gen{H_1, H_2}\)</td></tr>
</tbody></table></div>
<div class="idea" data-label="Why the correspondence is a bijection">
<p>Group to field to group is the identity by Corollary 11. For field to group to field, the point is that \(K\) is Galois over <em>every</em> intermediate field \(E\): if \(K\) is the splitting field of a separable \(f(x) \in F[x]\) over \(F\), it is the splitting field of the same \(f(x)\) over \(E\). So by Corollary 10, \(E\) is the fixed field of \(\Aut(K/E) \le G\). The degree statements are Theorem 9, applied once to \(H\) and once to \(G\), and then divided.</p>
</div>
<div class="idea" data-label="Why normal subgroups are the Galois subfields">
<p>Let \(E\) be the fixed field of \(H\) and let \(\sigma \in G\). If \(h\) fixes \(\alpha\), then \(\sigma h\sigma^{-1}\) fixes \(\sigma\alpha\). So the conjugate field \(\sigma(E)\) is the fixed field of the conjugate subgroup \(\sigma H\sigma^{-1}\): moving the field by \(\sigma\) conjugates its group by \(\sigma\). (Compare group actions, <a href="#s4-1">§4.1</a>: the stabilizer of \(\sigma \cdot x\) is the conjugate by \(\sigma\) of the stabilizer of \(x\).)</p>
<p>Two elements of \(G\) restrict to the same map on \(E\) exactly when they lie in the same coset \(\sigma H\), and every embedding of \(E\) fixing \(F\) is such a restriction. So \(E\) has \(\abs{G : H} = [E : F]\) embeddings. \(E/F\) is Galois when all of them are automorphisms of \(E\), that is, when \(\sigma(E) = E\) for all \(\sigma\), that is, when \(\sigma H\sigma^{-1} = H\) for all \(\sigma\). In that case restriction \(G \to \Gal(E/F)\) is a surjective homomorphism with kernel \(H\), which is the isomorphism \(\Gal(E/F) \cong G/H\) (First Isomorphism Theorem, <a href="#s3-3">§3.3</a>).</p>
</div>
<div class="warn" data-label="Pitfall: which half of the tower is automatically Galois">
<p>For an intermediate field \(E\), the top part \(K/E\) is always Galois. The bottom part \(E/F\) is Galois only when \(H\) is normal. In the splitting field \(K\) of \(x^3 - 2\), \(K/\Q(\sqrt[3]{2})\) is Galois of degree \(2\), but \(\Q(\sqrt[3]{2})/\Q\) is not Galois. Its subgroup \(\gen{\tau}\) is not normal in \(S_3\), and the conjugates \(\gen{\tau\sigma}\), \(\gen{\tau\sigma^2}\) of that subgroup belong to the conjugate fields \(\Q(\rho\sqrt[3]{2})\), \(\Q(\rho^2\sqrt[3]{2})\).</p>
</div>

<h2>The theorem at work</h2>
<div class="eg" data-label="The two examples of §14.1: the lists of subfields are complete">
<p>\(V_4\) has five subgroups, so \(\Q(\sqrt2, \sqrt3)\) has exactly five subfields: \(\Q\), \(\Q(\sqrt2)\), \(\Q(\sqrt3)\), \(\Q(\sqrt6)\) and itself. Every subgroup of an abelian group is normal, so all five are Galois over \(\Q\).</p>
<p>\(S_3\) has six subgroups, so \(K = \Q(\sqrt[3]{2}, \rho)\) has exactly six subfields (notation \(\sigma, \tau\) as in §14.1):</p>
<div class="scroll-x"><table class="tbl">
<thead><tr><th>subgroup \(H\)</th><th>\(\abs{H} = [K : E]\)</th><th>fixed field \(E\)</th><th>\(\abs{G : H} = [E : \Q]\)</th><th>\(E/\Q\) Galois?</th></tr></thead>
<tbody>
<tr><td>\(1\)</td><td>1</td><td>\(\Q(\sqrt[3]{2}, \rho)\)</td><td>6</td><td>yes</td></tr>
<tr><td>\(\gen{\sigma}\)</td><td>3</td><td>\(\Q(\rho)\)</td><td>2</td><td>yes, group \(S_3/\gen{\sigma} \cong \Z/2\Z\)</td></tr>
<tr><td>\(\gen{\tau}\)</td><td>2</td><td>\(\Q(\sqrt[3]{2})\)</td><td>3</td><td>no</td></tr>
<tr><td>\(\gen{\tau\sigma}\)</td><td>2</td><td>\(\Q(\rho\sqrt[3]{2})\)</td><td>3</td><td>no</td></tr>
<tr><td>\(\gen{\tau\sigma^2}\)</td><td>2</td><td>\(\Q(\rho^2\sqrt[3]{2})\)</td><td>3</td><td>no</td></tr>
<tr><td>\(S_3\)</td><td>6</td><td>\(\Q\)</td><td>1</td><td>yes</td></tr>
</tbody></table></div>
<p>The nontrivial automorphism of \(\Q(\rho)\) is the restriction of any element of the coset \(\tau\gen{\sigma} = \{\tau, \tau\sigma, \tau\sigma^2\}\): all three send \(\rho\) to \(\rho^2\). Restricting elements of \(S_3\) to a cubic subfield does not give automorphisms of it; it gives isomorphisms onto the three conjugate cubic fields, one for each coset, as part (4) says.</p>
</div>
<div class="eg" data-label="The splitting field of x⁸ − 2: a group of order 16">
<p>Let \(\theta = \sqrt[8]{2}\) and let \(\zeta = \zeta_8\) be a primitive 8th root of unity. Since \(\Q(\zeta) = \Q(i, \sqrt2)\) and \(\sqrt2 = \theta^4\), the splitting field is \(\Q(\theta, \zeta) = \Q(\theta, i)\). Its degree is \(16\): \(x^8 - 2\) is Eisenstein at \(2\), so \([\Q(\theta) : \Q] = 8\), and \(i \notin \Q(\theta) \subseteq \R\). An automorphism sends \(\theta \mapsto \zeta^a\theta\) (\(a = 0, \dots, 7\)) and \(i \mapsto \pm i\). Sixteen candidates for a group of order sixteen, so all of them are automorphisms. With</p>
\[ \sigma : \begin{cases} \theta \mapsto \zeta\theta \\ i \mapsto i \end{cases} \qquad \tau : \begin{cases} \theta \mapsto \theta \\ i \mapsto -i \end{cases} \]
<p>one finds \(\sigma(\zeta) = \zeta^5\) and \(\tau(\zeta) = \zeta^7\) (use \(\zeta = \tfrac12(1 + i)\theta^4\)), and then</p>
\[ \Gal(\Q(\sqrt[8]{2}, i)/\Q) = \gen{\sigma, \tau \mid \sigma^8 = \tau^2 = 1,\ \sigma\tau = \tau\sigma^3}. \]
<p>This is the <b>quasidihedral group</b> of order \(16\); the dihedral group would have \(\sigma\tau = \tau\sigma^7\). It has \(15\) subgroups, so the field has exactly \(15\) subfields. The full table is in the list of results below.</p>
</div>
<div class="warn" data-label="Pitfall: 32 candidates, 16 automorphisms">
<p>With the generators \(\theta\) and \(\zeta\) one would count \(8\) images for \(\theta\) and \(4\) for \(\zeta\) (the roots of \(\Phi_8(x) = x^4 + 1\)), which suggests \(32\) automorphisms. The choices are not independent, because \(\theta^4 = \sqrt2 = \zeta + \zeta^7\) ties the two generators together. Fix the order of the group by a degree computation before trusting any list of maps.</p>
</div>
<div class="eg" data-label="x⁴ − 2: the dihedral group D₈ and its ten subfields">
<p>In the group above \(\gen{\sigma^4}\) is the center, with quotient \(D_8\). Its fixed field is \(\Q(i, \sqrt[4]{2})\), the splitting field of \(x^4 - 2\), which is therefore Galois over \(\Q\) with group \(D_8\). Write \(\sigma, \tau\) also for the restrictions, and \(\alpha = \sqrt[4]{2} = \theta^2\):</p>
\[ \sigma : \begin{cases} \alpha \mapsto i\alpha \\ i \mapsto i \end{cases} \qquad \tau : \begin{cases} \alpha \mapsto \alpha \\ i \mapsto -i \end{cases} \qquad \sigma^4 = \tau^2 = 1,\quad \sigma\tau = \tau\sigma^{-1}. \]
<p>\(D_8\) has ten subgroups, so there are ten subfields:</p>
<div class="scroll-x"><table class="tbl">
<thead><tr><th>subgroup \(H\)</th><th>\(\abs{H}\)</th><th>fixed field \(E\)</th><th>\([E : \Q]\)</th><th>\(H\) normal?</th></tr></thead>
<tbody>
<tr><td>\(1\)</td><td>1</td><td>\(\Q(i, \sqrt[4]{2})\)</td><td>8</td><td>yes</td></tr>
<tr><td>\(\gen{\sigma^2}\)</td><td>2</td><td>\(\Q(i, \sqrt2)\)</td><td>4</td><td>yes</td></tr>
<tr><td>\(\gen{\tau}\)</td><td>2</td><td>\(\Q(\sqrt[4]{2})\)</td><td>4</td><td>no</td></tr>
<tr><td>\(\gen{\tau\sigma^2}\)</td><td>2</td><td>\(\Q(i\sqrt[4]{2})\)</td><td>4</td><td>no</td></tr>
<tr><td>\(\gen{\tau\sigma}\)</td><td>2</td><td>\(\Q((1 - i)\sqrt[4]{2})\)</td><td>4</td><td>no</td></tr>
<tr><td>\(\gen{\tau\sigma^3}\)</td><td>2</td><td>\(\Q((1 + i)\sqrt[4]{2})\)</td><td>4</td><td>no</td></tr>
<tr><td>\(\gen{\sigma}\)</td><td>4</td><td>\(\Q(i)\)</td><td>2</td><td>yes</td></tr>
<tr><td>\(\gen{\sigma^2, \tau}\)</td><td>4</td><td>\(\Q(\sqrt2)\)</td><td>2</td><td>yes</td></tr>
<tr><td>\(\gen{\sigma^2, \tau\sigma}\)</td><td>4</td><td>\(\Q(\sqrt{-2})\)</td><td>2</td><td>yes</td></tr>
<tr><td>\(D_8\)</td><td>8</td><td>\(\Q\)</td><td>1</td><td>yes</td></tr>
</tbody></table></div>
<p>The four non-normal subgroups form two conjugate pairs, and so do their fields: \(\sigma\) carries \(\Q(\sqrt[4]{2})\) onto \(\Q(i\sqrt[4]{2})\) and \(\Q((1 + i)\sqrt[4]{2})\) onto \(\Q((1 - i)\sqrt[4]{2})\). The quotient \(D_8/\gen{\sigma^2} \cong V_4\) is the Galois group of \(\Q(i, \sqrt2)/\Q\).</p>
</div>
<div class="idea" data-label="How to find a fixed field in practice">
<p>Part (2) tells you the answer's size in advance: the fixed field of \(H\) has degree \(\abs{G : H}\) over \(F\). So it is enough to find a subfield of that degree whose elements are fixed by the <em>generators</em> of \(H\). In the table, \(\Q(i)\) is visibly fixed by \(\sigma\) and has degree \(2 = \abs{D_8 : \gen{\sigma}}\), so it is the fixed field of \(\gen{\sigma}\).</p>
<p>When no fixed element is visible, manufacture one by summing over the subgroup: for any \(\beta \in K\), the sum \(\sum_{h \in H} h(\beta)\) is fixed by \(H\), because applying an element of \(H\) only reorders the terms. For \(H = \gen{\tau\sigma^3}\) and \(\beta = \sqrt[4]{2}\) this gives \(\sqrt[4]{2} + i\sqrt[4]{2} = (1 + i)\sqrt[4]{2}\), a root of \(x^4 + 8\). It is not fixed by \(\sigma^2\), and every subgroup properly containing \(H\) contains \(\sigma^2\), so the subgroup fixing \(\Q((1 + i)\sqrt[4]{2})\) is exactly \(H\).</p>
</div>

<h2>See it</h2>
<p>First the splitting field of \(x^4 - 2\). Click a non-normal subgroup of order \(2\) and then its conjugate: the two fixed fields are different fields, but isomorphic, and neither is Galois over \(\Q\). Then click the three subgroups of order \(4\): all normal, and each fixed field is a quadratic field.</p>
<div class="demo" data-demo="galois" data-ext="quartic"></div>
<p>The same for \(x^3 - 2\), where the three subgroups of order \(2\) are conjugate and the three cubic fields are carried to one another by the group.</p>
<div class="demo" data-demo="galois" data-ext="cubic"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>A Galois extension \(K/F\) has group \(\Z/6\Z\). How many intermediate fields are there (counting \(K\) and \(F\)), and which are Galois over \(F\)?</summary><div class="sol">
<p>A cyclic group of order \(6\) has one subgroup for each divisor \(1, 2, 3, 6\), so there are four intermediate fields, of degrees \(6, 3, 2, 1\) over \(F\). The group is abelian, so every subgroup is normal and all four fields are Galois over \(F\).</p>
</div></details>
<details class="ex"><summary>A Galois extension \(K/F\) has group \(A_4\), so \([K : F] = 12\). Is there an intermediate field of degree \(2\) over \(F\)?</summary><div class="sol">
<p>No. Such a field would correspond to a subgroup of index \(2\), that is of order \(6\), and \(A_4\) has no subgroup of order \(6\). The tower law alone allows degree \(2\) (it divides \(12\)); the group forbids it.</p>
</div></details>
<details class="ex"><summary>In the splitting field of \(x^4 - 2\), explain in group terms and in field terms why \(\Q(\sqrt[4]{2})\) is not Galois over \(\Q\).</summary><div class="sol">
<p>Group: its subgroup is \(\gen{\tau}\), and \(\sigma\tau\sigma^{-1} = \tau\sigma^{-2} = \tau\sigma^2 \ne \tau\), so \(\gen{\tau}\) is not normal in \(D_8\). Field: \(x^4 - 2\) is irreducible over \(\Q\) with the root \(\sqrt[4]{2}\) in the field, but its root \(i\sqrt[4]{2}\) is not real, so not in the field. The two statements are the same fact: \(\sigma\) moves \(\Q(\sqrt[4]{2})\) to the different field \(\Q(i\sqrt[4]{2})\), whose group is \(\gen{\tau\sigma^2}\).</p>
</div></details>
<details class="ex"><summary>\(E\) corresponds to \(H\). Which subgroup corresponds to the composite of all the conjugate fields \(\sigma(E)\), \(\sigma \in G\)?</summary><div class="sol">
<p>Each \(\sigma(E)\) corresponds to \(\sigma H\sigma^{-1}\), and composites correspond to intersections, so the answer is \(\bigcap_{\sigma \in G} \sigma H\sigma^{-1}\), the largest normal subgroup of \(G\) contained in \(H\). Its fixed field is the smallest subfield of \(K\) that contains \(E\) and is Galois over \(F\): the Galois closure of \(E\) (<a href="#s14-4">§14.4</a>).</p>
</div></details>
<details class="ex"><summary>In the proof that \([K : F] = \abs{G}\), where is it used that \(G\) is closed under composition?</summary><div class="sol">
<p>Only in the inequality \([K : F] \le \abs{G}\). There one applies \(\sigma_k\) to a system of equations indexed by the elements of \(G\) and needs \(\sigma_k\sigma_1, \dots, \sigma_k\sigma_n\) to be the same list reordered. The other inequality, \(n \le [K : F]\), holds for any finite set of distinct automorphisms. For a set that is not a group it can be strict: in \(K = \Q(\sqrt[3]{2}, \rho)\) the set \(\{1, \sigma\}\) has fixed field \(\Q(\rho)\), and \([K : \Q(\rho)] = 3 \gt 2\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p><b>Galois</b> means splitting field of a separable polynomial; equivalently \(\abs{\Aut(K/F)} = [K : F]\); equivalently the fixed field of \(\Aut(K/F)\) is \(F\). For such \(K/F\) with group \(G\): subfields correspond to subgroups, upside down; \([K : E] = \abs{H}\) and \([E : F] = \abs{G : H}\); \(\sigma(E)\) corresponds to \(\sigma H\sigma^{-1}\); and \(E/F\) is Galois exactly when \(H \nsub G\), with group \(G/H\).</p>
<p><b>To use it:</b> compute \([K : F]\); pin down \(G\) by its action on generators; list the subgroups; find each fixed field by matching its degree with the index.</p>
</div>`
  });

  DF.detail('s14-2', [
    { k: 'rem', t: 'The observation to be explained: two pairs of matching diagrams', h: String.raw`
<p>For \(\Q(\sqrt2, \sqrt3)\) the diagram of subgroups of \(\{1, \sigma, \tau, \sigma\tau\}\), drawn upside down, is the diagram of the fixed fields: \(\{1\}\), then \(\{1, \tau\}, \{1, \sigma\tau\}, \{1, \sigma\}\), then the whole group, against \(\Q(\sqrt2, \sqrt3)\), then \(\Q(\sqrt2), \Q(\sqrt6), \Q(\sqrt3)\), then \(\Q\). Each of these subfields is Galois over \(\Q\).</p>
<p>For the splitting field of \(x^3 - 2\): the subgroups \(1\); \(\gen{\sigma}, \gen{\tau}, \gen{\tau\sigma}, \gen{\tau\sigma^2}\); \(\gen{\sigma, \tau}\) against the subfields \(\Q(\sqrt[3]{2}, \rho)\); \(\Q(\rho), \Q(\sqrt[3]{2}), \Q(\rho\sqrt[3]{2}), \Q(\rho^2\sqrt[3]{2})\); \(\Q\). Here only \(\gen{\sigma}\) is normal in \(S_3\) and only \(\Q(\rho)\) is Galois over \(\Q\).</p>
<p>The Fundamental Theorem states that these relations hold for every Galois extension.</p>` },
    { k: 'def', t: 'Character of a group with values in a field', h: String.raw`
<p>A <b>character</b> \(\chi\) of a group \(G\) with values in a field \(L\) is a homomorphism from \(G\) to the multiplicative group of \(L\):</p>
\[ \chi : G \to L^\times, \]
<p>that is, \(\chi(g_1g_2) = \chi(g_1)\chi(g_2)\) for all \(g_1, g_2 \in G\), and \(\chi(g)\) is a nonzero element of \(L\) for all \(g \in G\). (This is what is later called a <em>linear</em> character; more general characters appear in Chapter 18 of the book.)</p>` },
    { k: 'def', t: 'Linearly independent characters', h: String.raw`
<p>The characters \(\chi_1, \chi_2, \dots, \chi_n\) of \(G\) are <b>linearly independent</b> over \(L\) if they are linearly independent as functions on \(G\), that is, if there is no nontrivial relation</p>
\[ a_1\chi_1 + a_2\chi_2 + \cdots + a_n\chi_n = 0 \qquad (a_1, \dots, a_n \in L \text{ not all } 0) \]
<p>as a function on \(G\) (meaning \(a_1\chi_1(g) + \cdots + a_n\chi_n(g) = 0\) for all \(g \in G\)).</p>` },
    { k: 'thm', n: 'Theorem 7', t: 'Linear Independence of Characters', h: String.raw`
<p>If \(\chi_1, \chi_2, \dots, \chi_n\) are distinct characters of \(G\) with values in \(L\), then they are linearly independent over \(L\).</p>`, pl: 'Proof', p: String.raw`
<p>Suppose they were dependent. Among all dependence relations choose one with the minimal number \(m\) of nonzero coefficients; after renumbering, \(a_1\chi_1 + \cdots + a_m\chi_m = 0\) with all \(a_i \ne 0\). So for every \(g \in G\),</p>
\[ a_1\chi_1(g) + a_2\chi_2(g) + \cdots + a_m\chi_m(g) = 0. \tag{1} \]
<p>(Here \(m \ge 2\), since \(\chi_1(g) \ne 0\).) Let \(g_0\) be an element with \(\chi_1(g_0) \ne \chi_m(g_0)\); it exists because \(\chi_1 \ne \chi_m\). Applying (1) to \(g_0g\) and using multiplicativity,</p>
\[ a_1\chi_1(g_0)\chi_1(g) + a_2\chi_2(g_0)\chi_2(g) + \cdots + a_m\chi_m(g_0)\chi_m(g) = 0. \tag{2} \]
<p>Multiply (1) by \(\chi_m(g_0)\) and subtract (2):</p>
\[ [\chi_m(g_0) - \chi_1(g_0)]a_1\chi_1(g) + \cdots + [\chi_m(g_0) - \chi_{m-1}(g_0)]a_{m-1}\chi_{m-1}(g) = 0 \]
<p>for all \(g \in G\). The first coefficient is nonzero, so this is a nontrivial relation with fewer nonzero coefficients, a contradiction.</p>` },
    { k: 'def', t: 'Embedding of fields', h: String.raw`
<p>An injective homomorphism \(\sigma\) of a field \(K\) into a field \(L\) is called an <b>embedding</b> of \(K\) into \(L\).</p>
<p>An embedding is in particular a homomorphism of the multiplicative group \(K^\times\) into \(L^\times\), so it may be viewed as a character of \(K^\times\) with values in \(L\). This character carries all the information about \(\sigma\) as a function on \(K\), since the only point of \(K\) not in \(K^\times\) is \(0\), and \(\sigma(0) = 0\).</p>` },
    { k: 'cor', n: 'Corollary 8', t: 'Distinct embeddings are linearly independent', h: String.raw`
<p>If \(\sigma_1, \sigma_2, \dots, \sigma_n\) are distinct embeddings of a field \(K\) into a field \(L\), then they are linearly independent as functions on \(K\). In particular distinct automorphisms of a field \(K\) are linearly independent as functions on \(K\).</p>`, pl: 'Proof', p: String.raw`
<p>The restrictions of the \(\sigma_i\) to \(K^\times\) are distinct characters of the group \(K^\times\) with values in \(L\), so by Theorem 7 there is no nontrivial relation \(\sum a_i\sigma_i(\alpha) = 0\) valid for all \(\alpha \in K^\times\), hence none valid for all \(\alpha \in K\).</p>` },
    { k: 'thm', n: 'Theorem 9', t: 'The degree over the fixed field is the order of the group', h: String.raw`
<p>Let \(G = \{\sigma_1 = 1, \sigma_2, \dots, \sigma_n\}\) be a subgroup of automorphisms of a field \(K\) and let \(F\) be the fixed field. Then</p>
\[ [K : F] = n = \abs{G}. \]`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: \(n \gt [K : F]\) is impossible.</span> Let \(\omega_1, \dots, \omega_m\) be a basis of \(K\) over \(F\) with \(m \lt n\). The system</p>
\[ \sigma_1(\omega_j)x_1 + \sigma_2(\omega_j)x_2 + \cdots + \sigma_n(\omega_j)x_n = 0 \qquad (j = 1, \dots, m) \]
<p>of \(m\) equations in \(n\) unknowns has a nontrivial solution \(\beta_1, \dots, \beta_n \in K\). For \(a_1, \dots, a_m \in F\) we have \(\sigma_i(a_j) = a_j\); multiply the \(j\)-th equation by \(a_j\) and add to get \(\sum_i \sigma_i(a_1\omega_1 + \cdots + a_m\omega_m)\beta_i = 0\). Every \(\alpha \in K\) has the form \(\sum a_j\omega_j\), so \(\sigma_1(\alpha)\beta_1 + \cdots + \sigma_n(\alpha)\beta_n = 0\) for all \(\alpha \in K\), contradicting Corollary 8. So \(n \le [K : F]\). (The group structure has not been used.)</p>
<p><span class="step">Step 2: \(n \lt [K : F]\) is impossible.</span> Let \(\alpha_1, \dots, \alpha_{n+1} \in K\) be linearly independent over \(F\). The system</p>
\[ \sigma_i(\alpha_1)x_1 + \sigma_i(\alpha_2)x_2 + \cdots + \sigma_i(\alpha_{n+1})x_{n+1} = 0 \qquad (i = 1, \dots, n) \]
<p>has a nontrivial solution \((\beta_j)\) in \(K\). Not all \(\beta_j\) lie in \(F\), or the equation with \(\sigma_1 = 1\) would contradict the independence of the \(\alpha_j\). Choose a nontrivial solution with the minimal number \(r\) of nonzero entries; renumber so that \(\beta_1, \dots, \beta_r\) are the nonzero ones, divide by \(\beta_r\) so that \(\beta_r = 1\), and arrange \(\beta_1 \notin F\).</p>
<p><span class="step">Step 3: shorten it.</span> Pick \(\sigma_{k}\) with \(\sigma_k\beta_1 \ne \beta_1\). Applying \(\sigma_k\) to the equations gives \(\sum_j \sigma_k\sigma_i(\alpha_j)\,\sigma_k(\beta_j) = 0\) for all \(i\). Since \(G\) is a group, \(\sigma_k\sigma_1, \dots, \sigma_k\sigma_n\) are \(\sigma_1, \dots, \sigma_n\) in some order, so \((\sigma_k\beta_j)\) is again a solution of the same system. Subtracting, \((\beta_j - \sigma_k\beta_j)\) is a solution whose first entry is nonzero and whose \(r\)-th entry is \(1 - 1 = 0\): a nontrivial solution with fewer than \(r\) nonzero entries. Contradiction.</p>` },
    { k: 'cor', n: 'Corollary 10', t: String.raw`\(\abs{\Aut(K/F)} \le [K : F]\) for every finite extension`, h: String.raw`
<p>Let \(K/F\) be any finite extension. Then</p>
\[ \abs{\Aut(K/F)} \le [K : F], \]
<p>with equality if and only if \(F\) is the fixed field of \(\Aut(K/F)\). Put another way, \(K/F\) is Galois if and only if \(F\) is the fixed field of \(\Aut(K/F)\).</p>`, pl: 'Proof', p: String.raw`
<p>Let \(F_1\) be the fixed field of \(\Aut(K/F)\), so \(F \subseteq F_1 \subseteq K\). By Theorem 9, \([K : F_1] = \abs{\Aut(K/F)}\). Hence \([K : F] = \abs{\Aut(K/F)}\,[F_1 : F]\), which gives the inequality, with equality exactly when \([F_1 : F] = 1\), that is, \(F_1 = F\).</p>` },
    { k: 'cor', n: 'Corollary 11', t: 'A finite group of automorphisms is the full Galois group over its fixed field', h: String.raw`
<p>Let \(G\) be a finite subgroup of automorphisms of a field \(K\) and let \(F\) be the fixed field. Then every automorphism of \(K\) fixing \(F\) is contained in \(G\), that is, \(\Aut(K/F) = G\), so that \(K/F\) is Galois with Galois group \(G\).</p>`, pl: 'Proof', p: String.raw`
<p>By definition \(F\) is fixed by all elements of \(G\), so \(G \le \Aut(K/F)\) and \(\abs{G} \le \abs{\Aut(K/F)}\). By Theorem 9, \(\abs{G} = [K : F]\), and by Corollary 10, \(\abs{\Aut(K/F)} \le [K : F]\). Hence</p>
\[ [K : F] = \abs{G} \le \abs{\Aut(K/F)} \le [K : F], \]
<p>so equality holds throughout and \(G = \Aut(K/F)\).</p>` },
    { k: 'cor', n: 'Corollary 12', t: 'Distinct subgroups have distinct fixed fields', h: String.raw`
<p>If \(G_1 \ne G_2\) are distinct finite subgroups of automorphisms of a field \(K\), then their fixed fields are also distinct.</p>`, pl: 'Proof', p: String.raw`
<p>Let \(F_1, F_2\) be the fixed fields of \(G_1, G_2\). If \(F_1 = F_2\), then \(F_1\) is fixed by \(G_2\). By Corollary 11 any automorphism fixing \(F_1\) lies in \(G_1\), so \(G_2 \le G_1\). Symmetrically \(G_1 \le G_2\), so \(G_1 = G_2\).</p>
<p>So taking fixed fields of distinct finite subgroups of \(\Aut(K)\) gives distinct subfields over which \(K\) is Galois, with degrees equal to the orders of the subgroups. Part of the Fundamental Theorem is that, for \(K/F\) Galois, these are all the subfields containing \(F\).</p>` },
    { k: 'thm', n: 'Theorem 13', t: 'Galois extensions are the splitting fields of separable polynomials', h: String.raw`
<p>The extension \(K/F\) is Galois if and only if \(K\) is the splitting field of some separable polynomial over \(F\). Furthermore, if this is the case then every irreducible polynomial with coefficients in \(F\) which has a root in \(K\) is separable and has all its roots in \(K\) (so in particular \(K/F\) is a separable extension).</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: splitting field of a separable polynomial implies Galois.</span> This is Proposition 5 of §14.1.</p>
<p><span class="step">Step 2: Galois implies irreducible polynomials with a root in \(K\) split with distinct roots.</span> Let \(G = \Gal(K/F) = \{1, \sigma_2, \dots, \sigma_n\}\), let \(p(x) \in F[x]\) be irreducible with a root \(\alpha \in K\), and let \(\alpha, \alpha_2, \dots, \alpha_r\) be the distinct elements among \(\alpha, \sigma_2\alpha, \dots, \sigma_n\alpha\). For \(\tau \in G\) the elements \(\tau, \tau\sigma_2, \dots, \tau\sigma_n\) are the elements of \(G\) in some order, so \(\tau\) permutes \(\alpha, \alpha_2, \dots, \alpha_r\). Hence \(f(x) = (x - \alpha)(x - \alpha_2) \cdots (x - \alpha_r)\) has coefficients fixed by \(G\), and the fixed field of \(G\) is \(F\) by Corollary 10: \(f(x) \in F[x]\). Since \(p\) is the minimal polynomial of \(\alpha\), \(p \mid f\) in \(F[x]\); since each \(\alpha_i\) is a root of \(p\) (Proposition 2), \(f \mid p\) in \(K[x]\). So \(p(x) = f(x)\) is separable with all roots in \(K\).</p>
<p><span class="step">Step 3: Galois implies splitting field.</span> Let \(\omega_1, \dots, \omega_n\) be a basis of \(K/F\) with minimal polynomials \(p_i(x)\). By Step 2 each \(p_i\) is separable with all roots in \(K\). Let \(g(x)\) be the squarefree part of \(p_1(x) \cdots p_n(x)\). All roots of \(g\) lie in \(K\), and the \(\omega_i\) are among them, so \(K\) is the splitting field of the separable polynomial \(g(x)\).</p>` },
    { k: 'def', t: 'Conjugates of an element; conjugate fields', h: String.raw`
<p>Let \(K/F\) be a Galois extension. If \(\alpha \in K\), the elements \(\sigma\alpha\) for \(\sigma \in \Gal(K/F)\) are called the <b>conjugates</b> (or <b>Galois conjugates</b>) of \(\alpha\) over \(F\). If \(E\) is a subfield of \(K\) containing \(F\), the field \(\sigma(E)\) is called the <b>conjugate field</b> of \(E\) over \(F\).</p>
<p>By the proof of Theorem 13, in a Galois extension \(K/F\) the roots of the minimal polynomial over \(F\) of any \(\alpha \in K\) are precisely the distinct conjugates of \(\alpha\) under the Galois group. And \(K\) is <em>not</em> Galois over \(F\) as soon as one irreducible polynomial over \(F\) has a root in \(K\) but not all its roots in \(K\).</p>` },
    { k: 'rem', t: 'Four characterizations of Galois extensions', h: String.raw`
<p>Galois extensions \(K/F\) are characterized as:</p>
<ol>
<li>splitting fields of separable polynomials over \(F\);</li>
<li>fields where \(F\) is precisely the set of elements fixed by \(\Aut(K/F)\) (in general the fixed field may be larger than \(F\));</li>
<li>fields with \([K : F] = \abs{\Aut(K/F)}\) (the original definition);</li>
<li>finite, normal and separable extensions.</li>
</ol>` },
    { k: 'thm', n: 'Theorem 14', t: 'Fundamental Theorem of Galois Theory', h: String.raw`
<p>Let \(K/F\) be a Galois extension and set \(G = \Gal(K/F)\). Then there is a bijection</p>
\[ \{\text{subfields } E \text{ of } K \text{ containing } F\} \;\longleftrightarrow\; \{\text{subgroups } H \text{ of } G\} \]
<p>given by the correspondences</p>
\[ E \longmapsto \{\text{the elements of } G \text{ fixing } E\}, \qquad H \longmapsto \{\text{the fixed field of } H\}, \]
<p>which are inverse to each other. Under this correspondence,</p>
<ol>
<li>(inclusion reversing) if \(E_1, E_2\) correspond to \(H_1, H_2\), respectively, then \(E_1 \subseteq E_2\) if and only if \(H_2 \le H_1\);</li>
<li>\([K : E] = \abs{H}\) and \([E : F] = \abs{G : H}\), the index of \(H\) in \(G\);</li>
<li>\(K/E\) is always Galois, with Galois group \(\Gal(K/E) = H\);</li>
<li>\(E\) is Galois over \(F\) if and only if \(H\) is a normal subgroup in \(G\). If this is the case, then the Galois group is isomorphic to the quotient group: \(\Gal(E/F) \cong G/H\). More generally, even if \(H\) is not necessarily normal in \(G\), the isomorphisms of \(E\) (into a fixed algebraic closure of \(F\) containing \(K\)) which fix \(F\) are in one to one correspondence with the cosets \(\{\sigma H\}\) of \(H\) in \(G\);</li>
<li>if \(E_1, E_2\) correspond to \(H_1, H_2\), respectively, then the intersection \(E_1 \cap E_2\) corresponds to the group \(\gen{H_1, H_2}\) generated by \(H_1\) and \(H_2\), and the composite field \(E_1E_2\) corresponds to the intersection \(H_1 \cap H_2\). Hence the lattice of subfields of \(K\) containing \(F\) and the lattice of subgroups of \(G\) are "dual" (the lattice diagram for one is the lattice diagram for the other turned upside down).</li>
</ol>`, pl: 'Proof idea', p: String.raw`
<p>Write \(K_H\) for the fixed field of \(H\).</p>
<p><span class="step">Step 1: the bijection.</span> \(H \mapsto K_H\) is injective by Corollary 12. It is surjective: \(K\) is the splitting field of a separable \(f(x) \in F[x]\), hence also the splitting field of \(f(x)\) over any intermediate \(E\), so \(K/E\) is Galois and by Corollary 10 \(E\) is the fixed field of \(\Aut(K/E) \le G\). The two maps are inverse because the automorphisms fixing \(E\) are precisely \(\Aut(K/E)\).</p>
<p><span class="step">Step 2: parts (1), (2), (3).</span> (1) is Proposition 4 of §14.1 together with the bijection. For (2), Theorem 9 gives \([K : E] = \abs{H}\) and \([K : F] = \abs{G}\); divide. (3) is Corollary 11.</p>
<p><span class="step">Step 3: embeddings of \(E\) are cosets of \(H\).</span> Each \(\sigma \in G\) restricts to an embedding \(\sigma|_E\) of \(E\) onto \(\sigma(E) \subseteq K\). Conversely let \(\tau\) be an embedding of \(E\) into an algebraic closure of \(F\) containing \(K\), fixing \(F\). Then \(\tau(E) \subseteq K\), because \(\tau\alpha\) is a root of \(m_{\alpha,F}(x)\) and \(K\) contains all such roots (Theorem 13). Since \(K\) is the splitting field of \(f\) over \(E\) and over \(\tau(E)\), the theorem on extending isomorphisms (Theorem 27 of Chapter 13) extends \(\tau\) to some \(\sigma \in G\). Finally \(\sigma|_E = \sigma'|_E\) if and only if \(\sigma^{-1}\sigma'\) fixes \(E\), that is, \(\sigma' \in \sigma H\). So \(\abs{\operatorname{Emb}(E/F)} = \abs{G : H} = [E : F]\).</p>
<p><span class="step">Step 4: part (4).</span> \(E/F\) is Galois iff \(\abs{\Aut(E/F)} = [E : F]\), iff every embedding of \(E\) is an automorphism of \(E\), iff \(\sigma(E) = E\) for all \(\sigma \in G\). Now \(\sigma(E) = K_{\sigma H\sigma^{-1}}\): for \(h \in H\) and \(\alpha \in E\), \((\sigma h\sigma^{-1})(\sigma\alpha) = \sigma(h\alpha) = \sigma\alpha\), so \(\sigma H\sigma^{-1}\) fixes \(\sigma(E)\), and the group fixing \(\sigma(E)\) has order \([K : \sigma(E)] = [K : E] = \abs{H}\). By the bijection, \(\sigma(E) = E\) for all \(\sigma\) iff \(\sigma H\sigma^{-1} = H\) for all \(\sigma\). When \(H\) is normal, the identification of cosets with automorphisms of \(E\) respects composition, giving \(G/H \cong \Gal(E/F)\).</p>
<p><span class="step">Step 5: part (5).</span> An automorphism fixes the composite \(E_1E_2\) iff it fixes both \(E_1\) and \(E_2\), iff it lies in \(H_1 \cap H_2\). Similarly \(E_1 \cap E_2\) corresponds to \(\gen{H_1, H_2}\): an element is fixed by \(\gen{H_1, H_2}\) iff it is fixed by \(H_1\) and by \(H_2\).</p>` },
    { k: 'ex', t: String.raw`\(\Q(\sqrt2, \sqrt3)\) and \(\Q(\sqrt[3]{2}, \rho)\) revisited`, h: String.raw`
<p>By the Fundamental Theorem the diagrams of subfields found earlier for these two fields show <em>all</em> their subfields.</p>
<p>Every subgroup of the Klein 4-group is normal, so all the subfields of \(\Q(\sqrt2, \sqrt3)\) are Galois extensions of \(\Q\).</p>
<p>The only nontrivial proper normal subgroup of \(S_3\) is the subgroup of order \(3\). So only the subfield \(\Q(\rho)\) of \(K = \Q(\sqrt[3]{2}, \rho)\) (besides \(\Q\) and \(K\)) is Galois over \(\Q\), with Galois group isomorphic to \(S_3/\gen{\sigma}\), the cyclic group of order \(2\). The nontrivial automorphism of \(\Q(\rho)\) is induced by restricting any element of the nontrivial coset of \(\gen{\sigma}\): each of \(\tau, \tau\sigma, \tau\sigma^2\) maps \(\rho\) to \(\rho^2\). The restrictions of the elements of \(\Gal(K/\Q)\) to the non-Galois cubic subfields do not in general give automorphisms of these fields; they give isomorphisms of these fields with each other, in accordance with part (4) of the theorem.</p>` },
    { k: 'ex', t: String.raw`\(\Q(\sqrt2 + \sqrt3)\): a minimal polynomial from the conjugates`, h: String.raw`
<p>\(\Q(\sqrt2 + \sqrt3)\) is a subfield of the Galois extension \(\Q(\sqrt2, \sqrt3)\), so the other roots of the minimal polynomial of \(\sqrt2 + \sqrt3\) over \(\Q\) are its distinct conjugates under the Galois group. The conjugates are \(\pm\sqrt2 \pm \sqrt3\), which are distinct. The minimal polynomial is therefore</p>
\[ [x - (\sqrt2 + \sqrt3)][x - (\sqrt2 - \sqrt3)][x - (-\sqrt2 + \sqrt3)][x - (-\sqrt2 - \sqrt3)] = x^4 - 10x^2 + 1. \]
<p>It follows that this polynomial is irreducible and that \(\Q(\sqrt2, \sqrt3) = \Q(\sqrt2 + \sqrt3)\), either by degrees or because only the automorphism \(1\) of \(\{1, \sigma, \tau, \sigma\tau\}\) fixes \(\sqrt2 + \sqrt3\), so the fixing group of this field is the same as that of \(\Q(\sqrt2, \sqrt3)\).</p>` },
    { k: 'ex', t: String.raw`The splitting field of \(x^8 - 2\): the Galois group`, h: String.raw`
<p>The splitting field of \(x^8 - 2\) over \(\Q\) is generated by \(\theta = \sqrt[8]{2}\) (the real root) and a primitive 8th root of unity \(\zeta = \zeta_8\). Since \(\Q(\zeta_8) = \Q(i, \sqrt2)\) and \(\theta^4 = \sqrt2\), the splitting field is generated by \(\theta\) and \(i\). The subfield \(\Q(\theta)\) has degree \(8\) over \(\Q\) (\(x^8 - 2\) is irreducible by Eisenstein) and consists of real numbers, so \(i \notin \Q(\theta)\), and</p>
\[ \Q(\sqrt[8]{2}, \zeta_8) = \Q(\sqrt[8]{2}, i) \quad \text{has degree } 16 \text{ over } \Q. \]
<p>An automorphism is determined by \(\theta \mapsto \zeta^a\theta\) (\(a = 0, 1, \dots, 7\)) and \(i \mapsto \pm i\). There are only \(16\) such maps and the degree is \(16\), so each is an automorphism. Define</p>
\[ \sigma : \begin{cases} \theta \mapsto \zeta\theta \\ i \mapsto i \end{cases} \qquad \tau : \begin{cases} \theta \mapsto \theta \\ i \mapsto -i \end{cases} \]
<p>(\(\tau\) is induced by complex conjugation). From \(\zeta = \frac{\sqrt2}{2} + i\frac{\sqrt2}{2} = \frac12(1 + i)\theta^4\) one gets \(\sigma(\zeta) = -\zeta = \zeta^5\) and \(\tau(\zeta) = \zeta^7\). Knowing the action on \(\zeta\) is what makes composites computable, for example \(\sigma^2(\theta) = \sigma(\zeta\theta) = (-\zeta)(\zeta\theta) = -i\theta = \zeta^6\theta\). The sixteen elements are \(\sigma^k\) and \(\tau\sigma^k\), \(0 \le k \le 7\); in particular \(\sigma^4 : \theta \mapsto -\theta\). One has \(\sigma^8 = \tau^2 = 1\), and \(\sigma\tau\) sends \(\theta \mapsto \zeta\theta\), \(i \mapsto -i\), which is \(\tau\sigma^3\). These relations define the group:</p>
\[ \Gal(\Q(\sqrt[8]{2}, i)/\Q) = \gen{\sigma, \tau \mid \sigma^8 = \tau^2 = 1,\ \sigma\tau = \tau\sigma^3}. \]
<p>Such a group is called a <b>quasidihedral group</b> (the dihedral group of order \(16\) would have \(\sigma\tau = \tau\sigma^7\)). It is a subgroup of \(S_8\), since it permutes the \(8\) roots of \(x^8 - 2\).</p>` },
    { k: 'rem', t: 'Caution: maps on generators must be justified to be automorphisms', h: String.raw`
<p>Had one started from the generators \(\theta = \sqrt[8]{2}\) and \(\zeta = \zeta_8\), one might have concluded (incorrectly) that the Galois group has \(32\) elements: \(8\) possible images for \(\theta\) and \(4\) for \(\zeta\) (the roots of \(\Phi_8(x) = x^4 + 1\)). The choices are not independent, because of the algebraic relation</p>
\[ \theta^4 = \sqrt2 = \zeta + \zeta^7, \]
<p>which the images of \(\theta\) and \(\zeta\) must also satisfy. In general one must justify that maps defined on generators are automorphisms, for example by the extension theorems or, as here, by a degree count.</p>` },
    { k: 'ex', t: String.raw`The splitting field of \(x^8 - 2\): all fifteen subgroups and subfields`, h: String.raw`
<p>With \(G = \gen{\sigma, \tau}\) as above and \(\theta = \sqrt[8]{2}\), the lattice of subgroups of \(G\) and the corresponding fixed fields are:</p>
<div class="scroll-x"><table class="tbl">
<thead><tr><th>order</th><th>subgroup</th><th>fixed field</th></tr></thead>
<tbody>
<tr><td>16</td><td>\(G\)</td><td>\(\Q\)</td></tr>
<tr><td>8</td><td>\(\gen{\sigma^2, \tau}\)</td><td>\(\Q(\sqrt2)\)</td></tr>
<tr><td>8</td><td>\(\gen{\sigma}\)</td><td>\(\Q(i)\)</td></tr>
<tr><td>8</td><td>\(\gen{\sigma^2, \tau\sigma^3}\)</td><td>\(\Q(\sqrt{-2})\)</td></tr>
<tr><td>4</td><td>\(\gen{\sigma^4, \tau\sigma^6}\)</td><td>\(\Q(i\sqrt[4]{2})\)</td></tr>
<tr><td>4</td><td>\(\gen{\sigma^4, \tau}\)</td><td>\(\Q(\sqrt[4]{2})\)</td></tr>
<tr><td>4</td><td>\(\gen{\sigma^2}\)</td><td>\(\Q(i, \sqrt2)\)</td></tr>
<tr><td>4</td><td>\(\gen{\tau\sigma^3}\)</td><td>\(\Q((1 + i)\sqrt[4]{2})\)</td></tr>
<tr><td>4</td><td>\(\gen{\tau\sigma}\)</td><td>\(\Q((1 - i)\sqrt[4]{2})\)</td></tr>
<tr><td>2</td><td>\(\gen{\tau\sigma^2}\)</td><td>\(\Q(\zeta\theta)\)</td></tr>
<tr><td>2</td><td>\(\gen{\tau\sigma^6}\)</td><td>\(\Q(\zeta^3\theta)\)</td></tr>
<tr><td>2</td><td>\(\gen{\tau\sigma^4}\)</td><td>\(\Q(\zeta^2\theta)\)</td></tr>
<tr><td>2</td><td>\(\gen{\tau}\)</td><td>\(\Q(\theta)\)</td></tr>
<tr><td>2</td><td>\(\gen{\sigma^4}\)</td><td>\(\Q(i, \sqrt[4]{2})\)</td></tr>
<tr><td>1</td><td>\(1\)</td><td>\(\Q(i, \theta)\)</td></tr>
</tbody></table></div>
<p>Containments: \(\gen{\sigma^2, \tau}\) contains \(\gen{\sigma^4, \tau\sigma^6}\), \(\gen{\sigma^4, \tau}\), \(\gen{\sigma^2}\); \(\gen{\sigma}\) contains \(\gen{\sigma^2}\); \(\gen{\sigma^2, \tau\sigma^3}\) contains \(\gen{\sigma^2}\), \(\gen{\tau\sigma^3}\), \(\gen{\tau\sigma}\); \(\gen{\sigma^4, \tau\sigma^6}\) contains \(\gen{\tau\sigma^2}\), \(\gen{\tau\sigma^6}\), \(\gen{\sigma^4}\); \(\gen{\sigma^4, \tau}\) contains \(\gen{\tau\sigma^4}\), \(\gen{\tau}\), \(\gen{\sigma^4}\); and \(\gen{\sigma^2}\), \(\gen{\tau\sigma^3}\), \(\gen{\tau\sigma}\) each contain \(\gen{\sigma^4}\).</p>
<p><b>Finding the fixed fields.</b> By part (2) of the Fundamental Theorem the degree over \(\Q\) of a fixed field is the index of the subgroup, so it suffices to find a subfield of the right degree fixed by generators of the subgroup. For example \(\sigma\) fixes \(\Q(i)\), of degree \(2\), and \(\gen{\sigma}\) has index \(2\), so \(\Q(i)\) is its fixed field.</p>
<p>For \(H = \gen{\tau\sigma^3}\) (cyclic of order \(4\), containing \(\sigma^4\) with index \(2\)): \(\theta^2 = \sqrt[4]{2}\) is fixed by \(\sigma^4\). Put \(\alpha = (1 + \tau\sigma^3)\theta^2 = \theta^2 + \tau\sigma^3\theta^2\). It is fixed by \(\sigma^4\), and \(\tau\sigma^3\alpha = (\tau\sigma^3 + (\tau\sigma^3)^2)\theta^2 = (\tau\sigma^3 + \sigma^4)\theta^2 = \alpha\). Explicitly \(\alpha = \sqrt[4]{2} + i\sqrt[4]{2} = (1 + i)\sqrt[4]{2}\). Since \(\alpha\) is not fixed by \(\sigma^2\), the fixing subgroup of \(\Q(\alpha)\) is no larger than \(H\), so it is \(H\). The element \(\alpha\) is a root of \(x^4 + 8\), which is therefore irreducible over \(\Q\). For \(\gen{\tau\sigma} = \tau H\tau^{-1}\) the fixed field is \(\tau(\Q(\alpha))\), generated by \(\tau(\alpha) = (1 - i)\sqrt[4]{2}\).</p>` },
    { k: 'ex', t: String.raw`Inside it: \(x^4 - 2\) with group \(D_8\); dihedral, cyclic and quaternion groups of order 8`, h: String.raw`
<p>The subgroup \(\gen{\sigma^4}\) is normal in \(G\) (it is the center of \(G\)), with quotient \(G/\gen{\sigma^4} \cong D_8\). So its fixed field \(\Q(i, \sqrt[4]{2})\) is Galois over \(\Q\) with Galois group \(D_8\). Being Galois it is a splitting field, evidently that of \(x^4 - 2\). Its lattice of subfields is the part of the lattice above consisting of the ten fields contained in \(\Q(i, \sqrt[4]{2})\), which correspond to the ten subgroups containing \(\gen{\sigma^4}\).</p>
<p>One checks that</p>
\[ \gen{\sigma^2, \tau} \cong D_8, \qquad \gen{\sigma} \cong \Z/8\Z, \qquad \gen{\sigma^2, \tau\sigma^3} \cong Q_8. \]
<p>Hence \(\Q(\sqrt[8]{2}, i)\) is Galois of degree \(8\) over each of its three quadratic subfields \(\Q(\sqrt2)\), \(\Q(i)\), \(\Q(\sqrt{-2})\), with dihedral, cyclic and quaternion Galois groups respectively. Three of the five groups of order \(8\), including both non-abelian ones, appear as Galois groups in this one extension.</p>` }
  ]);
})();
