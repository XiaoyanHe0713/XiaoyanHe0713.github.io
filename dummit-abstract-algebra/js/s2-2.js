/* §2.2 Centralizers and Normalizers, Stabilizers and Kernels */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c2', {
    id: 's2-2', num: '2.2', title: 'Centralizers and Normalizers, Stabilizers and Kernels', page: 49,
    blurb: 'Subgroups you get for free: the elements that commute with a set, preserve a set, or fix points of an action.',
    html: String.raw`
<p class="lede">Every group comes with a supply of subgroups that need no cleverness to find: centralizers, normalizers and the center, and, whenever the group acts on a set, stabilizers and kernels. Each one is "the set of elements that leave something alone". The section ends by showing they are all the same construction.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: whatever preserves something is a subgroup">
<p>Suppose some elements of \(G\) leave a certain thing unchanged. Doing nothing leaves it unchanged. If \(g\) and \(h\) each leave it unchanged, so does \(g\) followed by \(h\). If \(g\) leaves it unchanged, so does undoing \(g\). Those three sentences are "nonempty, closed under products, closed under inverses". So the set of elements preserving <em>anything</em> is a subgroup, and the five subgroups of this section differ only in what is being preserved.</p>
<div class="scroll-x"><table class="tbl">
<tr><th>Subgroup</th><th>All \(g \in G\) such that</th><th>What stays put</th></tr>
<tr><td>centralizer \(C_G(A)\)</td><td>\(gag^{-1} = a\) for every \(a \in A\)</td><td>each element of \(A\)</td></tr>
<tr><td>normalizer \(N_G(A)\)</td><td>\(gAg^{-1} = A\)</td><td>the set \(A\); its elements may be shuffled</td></tr>
<tr><td>center \(Z(G)\)</td><td>\(gxg^{-1} = x\) for every \(x \in G\)</td><td>every element of \(G\)</td></tr>
<tr><td>stabilizer \(G_s\)</td><td>\(g \cdot s = s\)</td><td>the one point \(s\)</td></tr>
<tr><td>kernel of an action</td><td>\(g \cdot s = s\) for every \(s \in S\)</td><td>every point of \(S\)</td></tr>
</table></div>
</div>

<h2>Centralizers and the center</h2>
<p>Throughout, \(A\) is a nonempty subset of \(G\). It need not be a subgroup.</p>
<div class="def" data-label="Definition: centralizer, center">
<p>The <b>centralizer</b> of \(A\) in \(G\) is \(C_G(A) = \{g \in G : gag^{-1} = a \text{ for all } a \in A\}\). Since \(gag^{-1} = a\) if and only if \(ga = ag\), it is the set of elements of \(G\) that commute with every element of \(A\). For a single element write \(C_G(a)\).</p>
<p>The <b>center</b> of \(G\) is \(Z(G) = \{g \in G : gx = xg \text{ for all } x \in G\}\), the set of elements commuting with everything. So \(Z(G) = C_G(G)\).</p>
</div>
<div class="idea" data-label="How to picture conjugation">
<p>Read \(gag^{-1}\) as "\(a\), seen from \(g\)'s point of view". In \(D_8\), \(srs^{-1} = r^{-1}\): in a mirror, a clockwise quarter turn looks counterclockwise. In \(S_n\), conjugating by \(\sigma\) relabels the numbers in each cycle by \(\sigma\), for instance \(\sigma (1\,2\,3) \sigma^{-1} = (\sigma(1)\,\sigma(2)\,\sigma(3))\). The centralizer of \(a\) collects the viewpoints from which \(a\) looks exactly the same. The center collects the elements that look the same from every viewpoint.</p>
<p>The center measures how far \(G\) is from abelian: \(Z(G) = G\) exactly when \(G\) is abelian, and in that case every centralizer and normalizer is all of \(G\), so these subgroups say nothing. They carry information only where elements fail to commute.</p>
</div>
<div class="eg" data-label="Example: a centralizer in the quaternion group">
<p>\(C_{Q_8}(i) = \{\pm 1, \pm i\}\). The elements \(\pm 1\) commute with everything and \(\pm i\) are powers of \(i\). Nothing else qualifies: \(ij = k\) but \(ji = -k\), and \(ik = -j\) but \(ki = j\).</p>
</div>

<h2>Normalizers: fixing a set versus fixing its elements</h2>
<div class="def" data-label="Definition: normalizer">
<p>For \(g \in G\) put \(gAg^{-1} = \{gag^{-1} : a \in A\}\). The <b>normalizer</b> of \(A\) in \(G\) is \(N_G(A) = \{g \in G : gAg^{-1} = A\}\).</p>
</div>
<div class="idea" data-label="Setwise versus pointwise">
<p>A quarter turn maps a square onto itself while moving every corner. "The square is preserved" and "each corner is fixed" are different demands, and the second is far stronger. The normalizer asks for the first (conjugation by \(g\) maps \(A\) onto \(A\)); the centralizer asks for the second (conjugation by \(g\) fixes each \(a\)). The conditions get stronger from right to left in</p>
\[ Z(G) \;\le\; C_G(A) \;\le\; N_G(A) \;\le\; G . \]
</div>
<div class="eg" data-label="Example: the rotations of the square, three ways">
<p>Let \(G = D_8\) and \(A = \{1, r, r^2, r^3\}\).</p>
<ul>
<li>\(C_{D_8}(A) = A\). Powers of \(r\) commute, so \(A \le C_{D_8}(A)\). But \(sr = r^{-1}s \ne rs\), so \(s\) is out. Then every \(sr^i\) is out too: if \(sr^i\) were in the centralizer, which is a <em>subgroup</em> containing \(r\), then \(s = (sr^i)r^{-i}\) would be in it.</li>
<li>\(N_{D_8}(A) = D_8\). Conjugating by \(s\) gives \(sAs^{-1} = \{1, r^3, r^2, r\} = A\): the same set, in a different order. So \(r\) and \(s\) both lie in the subgroup \(N_{D_8}(A)\), and they generate \(D_8\).</li>
<li>\(Z(D_8) = \{1, r^2\}\). The center lies in \(C_{D_8}(A) = A\), and \(r, r^3\) fail to commute with \(s\). On the other hand \(r^2 s = sr^{-2} = sr^2\), so \(r^2\) commutes with both generators, hence with everything.</li>
</ul>
</div>
<div class="warn" data-label="Pitfall: read the quantifiers">
<p>The candidates \(g\) range over all of \(G\), not over \(A\). So \(C_G(A)\) need not contain \(A\) (it does exactly when the elements of \(A\) commute with one another), and need not be contained in \(A\).</p>
<p>"\(g\) commutes with every element of \(A\)" does not say that the elements of \(C_G(A)\) commute with each other. For example \(C_G(1) = G\), and \(C_{D_8}(r^2) = D_8\) is not abelian.</p>
</div>

<h2>Stabilizers and kernels of actions</h2>
<div class="def" data-label="Definition: stabilizer, kernel of an action">
<p>Let \(G\) act on a set \(S\) and fix \(s \in S\). The <b>stabilizer</b> of \(s\) in \(G\) is \(G_s = \{g \in G : g \cdot s = s\}\). The <b>kernel</b> of the action is \(\{g \in G : g \cdot s = s \text{ for all } s \in S\}\). Both are subgroups of \(G\), and the kernel is the intersection of all the stabilizers.</p>
</div>
<div class="eg" data-label="Example: one group, two actions">
<p>\(D_8\) acts on the four vertices of the square. The stabilizer of a vertex \(a\) is \(\{1, t\}\), where \(t\) is the reflection in the diagonal through \(a\). Only the identity fixes all four vertices, so the kernel is \(1\).</p>
<p>\(D_8\) also acts on the two-element set \(\{\{1, 3\}, \{2, 4\}\}\) of pairs of opposite vertices. A quarter turn swaps the two pairs. The reflection \(s\) (through vertices \(1\) and \(3\)) and the half turn \(r^2\) send each pair to itself. The kernel is \(\{1, s, r^2, sr^2\}\), and it is also the stabilizer of either pair.</p>
</div>
<div class="idea" data-label="The kernel is what the action cannot see">
<p>An action is a way of watching the group through a window. Through the vertex window every symmetry is visible. Through the pair window you only see "swapped" or "not swapped", and four of the eight symmetries look like doing nothing. The kernel is the set of elements invisible through that window. In <a href="#s4-1">§4.1</a> the window becomes a homomorphism \(G \to S_S\), the kernel of the action becomes its kernel, and stabilizers measure orbits: the number of places \(s\) can be moved to is the index of \(G_s\).</p>
</div>
<div class="idea" data-label="One proof for all five subgroups">
<p>Centralizers, normalizers and the center are stabilizers and kernels for conjugation actions, so the single fact "stabilizers and kernels are subgroups" proves everything in this section.</p>
<ul>
<li>\(G\) acts on the set \(\mathcal{P}(G)\) of all subsets of \(G\) by \(g \cdot B = gBg^{-1}\). The stabilizer of the point \(A\) is \(N_G(A)\).</li>
<li>\(N_G(A)\) acts on the set \(A\) by \(g \cdot a = gag^{-1}\). The kernel is \(C_G(A)\).</li>
<li>\(G\) acts on itself by conjugation. The kernel is \(Z(G)\).</li>
</ul>
</div>

<h2>See it</h2>
<p>Click \(s\): its centralizer is \(\{1, s, r^2, sr^2\}\). Click \(r^2\): the centralizer is the whole group, which is what \(r^2 \in Z(D_8)\) means. The figure also shows the conjugacy class of the chosen element, the set of all \(gag^{-1}\); that is the subject of <a href="#s4-3">§4.3</a>, where the class size turns out to be the index of the centralizer.</p>
<div class="demo" data-demo="classes" data-group="D8"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>In \(S_3\) let \(A = \{1, (1\,2)\}\). Find \(C_{S_3}(A)\), \(N_{S_3}(A)\) and \(Z(S_3)\).</summary><div class="sol">
<p>Write \(\tau = (1\,2)\). If \(\sigma\tau = \tau\sigma\), apply both sides to \(3\): \(\sigma(3) = \tau(\sigma(3))\), so \(\sigma(3)\) is fixed by \(\tau\), which forces \(\sigma(3) = 3\) and \(\sigma \in \{1, \tau\}\). So \(C_{S_3}(A) = A\).</p>
<p>Conjugation always fixes \(1\), so \(\sigma A \sigma^{-1} = \{1, \sigma\tau\sigma^{-1}\}\) equals \(A\) exactly when \(\sigma\tau\sigma^{-1} = \tau\). For a two-element set \(\{1, \tau\}\) normalizing and centralizing are the same thing: \(N_{S_3}(A) = A\). Finally \(Z(S_3) \le C_{S_3}(A) = A\), and \(\tau\) does not commute with \((1\,2\,3)\), so \(Z(S_3) = 1\).</p>
</div></details>
<details class="ex"><summary>Let \(H \le G\). Why is \(H \le N_G(H)\)? Is \(A \subseteq N_G(A)\) for an arbitrary subset \(A\)?</summary><div class="sol">
<p>For \(h \in H\), closure gives \(hHh^{-1} \subseteq H\). Conversely any \(k \in H\) equals \(h(h^{-1}kh)h^{-1}\) with \(h^{-1}kh \in H\), so \(H \subseteq hHh^{-1}\). Hence \(hHh^{-1} = H\).</p>
<p>For a mere subset this fails. In \(S_3\) take \(A = \{(1\,2), (1\,3)\}\): conjugating by \((1\,2)\) gives \(\{(1\,2), (2\,3)\} \ne A\). Closure under products is what made the subgroup case work.</p>
</div></details>
<details class="ex"><summary>Is \(C_G(a)\) always abelian? Does it always contain \(a\)?</summary><div class="sol">
<p>It always contains \(a\), and every power \(a^n\), since powers of one element commute. So \(\gen{a} \le C_G(a)\), and in fact \(a \in Z(C_G(a))\). It need not be abelian: if \(a\) is central, \(C_G(a) = G\). The centralizer is the largest subgroup of \(G\) in which \(a\) is central.</p>
</div></details>
<details class="ex"><summary>The action of \(D_8\) on the two pairs of opposite vertices has kernel \(\{1, s, r^2, sr^2\}\). Find a two-element set on which \(D_8\) acts with kernel \(\gen{r} = \{1, r, r^2, r^3\}\).</summary><div class="sol">
<p>Think of the square as a card with two faces. Rotations keep the same face up; every reflection turns the card over. So \(D_8\) acts on \(\{\text{front}, \text{back}\}\), and the elements that fix both faces are exactly the rotations. Equivalently, act on the two senses of rotation \(\{\text{clockwise}, \text{counterclockwise}\}\): rotations preserve each, and reflections swap them, because \(srs^{-1} = r^{-1}\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>"The elements that preserve X" is always a subgroup. Centralizer: fixes each element of \(A\) under conjugation. Normalizer: fixes \(A\) as a set. Center: fixes everything. Stabilizer: fixes one point of an action. Kernel: fixes all points. To compute one, find some elements inside it, then use the fact that it is a <em>subgroup</em> to rule the rest in or out in batches.</p>
</div>`
  });

  DF.detail('s2-2', [
    { k: 'def', t: 'Centralizer of a subset', h: String.raw`
<p>Let \(A\) be any nonempty subset of \(G\). The <b>centralizer</b> of \(A\) in \(G\) is</p>
\[ C_G(A) = \{g \in G : gag^{-1} = a \text{ for all } a \in A\}. \]
<p>Since \(gag^{-1} = a\) if and only if \(ga = ag\), \(C_G(A)\) is the set of elements of \(G\) which commute with every element of \(A\).</p>` },
    { k: 'rem', t: String.raw`\(C_G(A)\) is a subgroup of \(G\)`, h: String.raw`
<p>For every nonempty subset \(A\) of \(G\), \(C_G(A) \le G\).</p>`, pl: 'Proof', p: String.raw`
<p>\(1 \in C_G(A)\) because \(1a = a1\) for all \(a\), so \(C_G(A) \ne \emptyset\).</p>
<p>Let \(x, y \in C_G(A)\), so \(xax^{-1} = a\) and \(yay^{-1} = a\) for all \(a \in A\). (This does <em>not</em> say \(xy = yx\).) Multiplying \(yay^{-1} = a\) on the left by \(y^{-1}\) and on the right by \(y\) gives \(a = y^{-1}ay\), so \(y^{-1} \in C_G(A)\). Next,</p>
\[ (xy)a(xy)^{-1} = (xy)a(y^{-1}x^{-1}) = x(yay^{-1})x^{-1} = xax^{-1} = a, \]
<p>so \(xy \in C_G(A)\). Hence \(C_G(A)\) is nonempty and closed under inverses and products.</p>` },
    { k: 'note', t: 'Centralizer of one element; first examples', h: String.raw`
<p>When \(A = \{a\}\) we write \(C_G(a)\) instead of \(C_G(\{a\})\). In this case \(a^n \in C_G(a)\) for all \(n \in \Z\).</p>
<p>In an abelian group \(G\), \(C_G(A) = G\) for all subsets \(A\). In the quaternion group, \(C_{Q_8}(i) = \{\pm 1, \pm i\}\), by inspection.</p>` },
    { k: 'def', t: 'Center of a group', h: String.raw`
<p>The <b>center</b> of \(G\) is</p>
\[ Z(G) = \{g \in G : gx = xg \text{ for all } x \in G\}, \]
<p>the set of elements commuting with all the elements of \(G\). Since \(Z(G) = C_G(G)\), the argument for centralizers shows \(Z(G) \le G\).</p>` },
    { k: 'def', t: 'Conjugate of a subset; normalizer', h: String.raw`
<p>For \(g \in G\) define \(gAg^{-1} = \{gag^{-1} : a \in A\}\). The <b>normalizer</b> of \(A\) in \(G\) is</p>
\[ N_G(A) = \{g \in G : gAg^{-1} = A\}. \]` },
    { k: 'rem', t: String.raw`\(C_G(A) \le N_G(A) \le G\)`, h: String.raw`
<p>For every nonempty subset \(A\) of \(G\), the normalizer \(N_G(A)\) is a subgroup of \(G\), and \(C_G(A)\) is a subgroup of \(N_G(A)\).</p>`, pl: 'Proof', p: String.raw`
<p>If \(g \in C_G(A)\) then \(gag^{-1} = a \in A\) for all \(a \in A\), so \(gAg^{-1} = A\); thus \(C_G(A) \subseteq N_G(A)\).</p>
<p>For the subgroup property follow the centralizer proof with sets in place of elements. First \(1A1^{-1} = A\). If \(yAy^{-1} = A\), conjugating both sides by \(y^{-1}\) gives \(A = y^{-1}Ay\), so \(y^{-1} \in N_G(A)\). If \(x, y \in N_G(A)\), then</p>
\[ (xy)A(xy)^{-1} = x(yAy^{-1})x^{-1} = xAx^{-1} = A, \]
<p>so \(xy \in N_G(A)\). Since \(C_G(A)\) is a subgroup of \(G\) contained in \(N_G(A)\), it is a subgroup of \(N_G(A)\).</p>` },
    { k: 'ex', t: 'The abelian case', h: String.raw`
<p>(1) If \(G\) is abelian then all elements of \(G\) commute, so \(Z(G) = G\). Similarly \(C_G(A) = N_G(A) = G\) for any subset \(A\), since \(gag^{-1} = gg^{-1}a = a\) for every \(g \in G\) and every \(a \in A\).</p>` },
    { k: 'ex', t: String.raw`Centralizer, normalizer and center in \(D_8\)`, h: String.raw`
<p>Let \(G = D_8\) with the usual generators \(r, s\) and let \(A = \{1, r, r^2, r^3\}\) be the subgroup of rotations.</p>
<p>(2) \(C_{D_8}(A) = A\). All powers of \(r\) commute with each other, so \(A \le C_{D_8}(A)\). Since \(sr = r^{-1}s \ne rs\), \(s \notin C_{D_8}(A)\). The elements not in \(A\) are of the form \(sr^i\); if \(sr^i\) were in \(C_{D_8}(A)\), then, since \(C_{D_8}(A)\) is a subgroup containing \(r\), the element \(s = (sr^i)(r^{-i})\) would be too, a contradiction.</p>
<p>(3) \(N_{D_8}(A) = D_8\). The centralizer is contained in the normalizer, so \(A \le N_{D_8}(A)\). Also</p>
\[ sAs^{-1} = \{s1s^{-1}, srs^{-1}, sr^2s^{-1}, sr^3s^{-1}\} = \{1, r^3, r^2, r\} = A, \]
<p>so \(s \in N_{D_8}(A)\). Both \(r\) and \(s\) lie in the subgroup \(N_{D_8}(A)\), hence so does every \(s^i r^j\), that is, all of \(D_8\).</p>
<p>(4) \(Z(D_8) = \{1, r^2\}\). The center of any group is contained in \(C_G(A)\) for any subset \(A\), so \(Z(D_8) \le C_{D_8}(A) = A\). By (2), \(r\) and \(r^3\) are not central, so \(Z(D_8) \le \{1, r^2\}\). Conversely \(r^2\) commutes with \(r\) and with \(s\) (as \(r^2 s = sr^{-2} = sr^2\)), hence with every product of powers of \(r\) and \(s\).</p>` },
    { k: 'ex', t: String.raw`A subgroup of order 2 in \(S_3\)`, h: String.raw`
<p>(5) Let \(G = S_3\) and let \(A\) be the subgroup \(\{1, (1\,2)\}\). Then \(C_{S_3}(A) = N_{S_3}(A) = A\) and \(Z(S_3) = 1\).</p>
<p><b>Centralizer.</b> Since an element commutes with its powers, \(A \le C_{S_3}(A)\). By Lagrange's Theorem (quoted here; proved in <a href="#s3-2">§3.2</a>) the order of \(C_{S_3}(A)\) divides \(6\) and is divisible by \(|A| = 2\), so it is \(2\) or \(6\). It is not \(6\), because \((1\,2)\) does not commute with \((1\,2\,3)\). So \(C_{S_3}(A) = A\). (A direct computation also works.)</p>
<p><b>Normalizer.</b> \(\sigma \in N_{S_3}(A)\) if and only if \(\{\sigma 1 \sigma^{-1}, \sigma (1\,2) \sigma^{-1}\} = \{1, (1\,2)\}\). Since \(\sigma 1 \sigma^{-1} = 1\), this holds if and only if \(\sigma (1\,2) \sigma^{-1} = (1\,2)\), that is, \(\sigma \in C_{S_3}(A)\).</p>
<p><b>Center.</b> \(Z(S_3) \le C_{S_3}(A) = A\) and \((1\,2) \notin Z(S_3)\), so \(Z(S_3) = 1\).</p>` },
    { k: 'def', t: 'Stabilizer of a point', h: String.raw`
<p>If \(G\) is a group acting on a set \(S\) and \(s\) is a fixed element of \(S\), the <b>stabilizer</b> of \(s\) in \(G\) is the set</p>
\[ G_s = \{g \in G : g \cdot s = s\}. \]` },
    { k: 'rem', t: 'A stabilizer is a subgroup', h: String.raw`
<p>If \(G\) acts on \(S\) and \(s \in S\), then \(G_s \le G\).</p>`, pl: 'Proof', p: String.raw`
<p>\(1 \in G_s\) by the axiom \(1 \cdot s = s\). If \(y \in G_s\), then</p>
\[ s = 1 \cdot s = (y^{-1}y) \cdot s = y^{-1} \cdot (y \cdot s) = y^{-1} \cdot s, \]
<p>so \(y^{-1} \in G_s\). If \(x, y \in G_s\), then \((xy) \cdot s = x \cdot (y \cdot s) = x \cdot s = s\), so \(xy \in G_s\). The compatibility axiom of an action plays the role that associativity played for centralizers.</p>` },
    { k: 'def', t: 'Kernel of an action', h: String.raw`
<p>The <b>kernel</b> of the action of \(G\) on \(S\) is</p>
\[ \{g \in G : g \cdot s = s \text{ for all } s \in S\}. \]
<p>It is a subgroup of \(G\), by the same argument as for a stabilizer carried out for all \(s\) at once; equivalently it is the intersection \(\bigcap_{s \in S} G_s\) of all the stabilizers.</p>` },
    { k: 'ex', t: String.raw`Two actions of \(D_8\)`, h: String.raw`
<p>(1) \(D_8\) acts on the set of four vertices of a square. The stabilizer of any vertex \(a\) is the subgroup \(\{1, t\}\), where \(t\) is the reflection about the line of symmetry through \(a\) and the center of the square. The kernel of this action is the identity subgroup, since only the identity symmetry fixes every vertex.</p>
<p>(2) \(D_8\) also acts on the set \(\{\{1, 3\}, \{2, 4\}\}\) whose elements are the two unordered pairs of opposite vertices. The kernel of this action is the subgroup \(\{1, s, r^2, sr^2\}\), and for either pair the stabilizer equals the kernel.</p>` },
    { k: 'rem', t: 'Normalizers, centralizers and the center as stabilizers and kernels', h: String.raw`
<p>That centralizers, normalizers and the center are subgroups is a special case of the facts that stabilizers and kernels of actions are subgroups.</p>
<ol>
<li>Let \(S = \mathcal{P}(G)\), the collection of all subsets of \(G\), and let \(G\) act on \(S\) by conjugation: \(g \cdot B = gBg^{-1}\). Then \(N_G(A)\) is precisely the stabilizer of the point \(A \in \mathcal{P}(G)\), so \(N_G(A) \le G\).</li>
<li>Let the group \(N_G(A)\) act on the set \(A\) by conjugation: \(g \cdot a = gag^{-1}\). This maps \(A\) to \(A\) by the definition of \(N_G(A)\). The kernel of this action is \(C_G(A)\), so \(C_G(A) \le N_G(A)\), and by transitivity \(C_G(A) \le G\).</li>
<li>\(Z(G)\) is the kernel of \(G\) acting on \(S = G\) by conjugation, so \(Z(G) \le G\).</li>
</ol>` }
  ]);
})();
