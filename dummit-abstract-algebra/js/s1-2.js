/* §1.2 Dihedral Groups */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c1', {
    id: 's1-2', num: '1.2', title: 'Dihedral Groups', page: 23,
    blurb: 'The 2n symmetries of a regular n-gon, computing with r and s, and what a presentation by generators and relations really says.',
    html: String.raw`
<p class="lede">The symmetries of a regular \(n\)-gon form a group \(D_{2n}\) with \(2n\) elements, the first nonabelian family in the book. One rotation \(r\) and one reflection \(s\) produce all the others, and three equations between them are enough to multiply any two elements without looking at the polygon again.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: pick the tile up and put it back">
<p>Cut a regular \(n\)-gon out of cardboard, number its corners, and trace its outline on the table. A <b>symmetry</b> is any way of picking the tile up, moving it through space, and setting it back down inside the outline. Only the final placement counts, not the route taken.</p>
<p>A placement is fixed by two decisions: which of the \(n\) corners of the outline receives corner \(1\), and whether the tile lies face up or face down. That gives \(n \cdot 2 = 2n\) placements. Face up, the tile has been rotated; face down, it has been reflected. Multiplying two symmetries means doing one after the other, and "turn, then flip" does not land where "flip, then turn" does.</p>
</div>

<h2>The group of symmetries</h2>
<div class="def" data-label="Definition: dihedral group of order 2n">
<p>Fix \(n \ge 3\) and label the vertices of a regular \(n\)-gon \(1, 2, \dots, n\). \(D_{2n}\) is the set of symmetries of the \(n\)-gon: the rigid motions, carried out in 3-space, that put a copy of the \(n\)-gon back so that it exactly covers the original. A symmetry \(s\) is recorded by the permutation \(\sigma\) of \(\{1, \dots, n\}\) with \(\sigma(i) = j\) when \(s\) puts vertex \(i\) in the place where vertex \(j\) was. The product \(st\) is the symmetry "apply \(t\) first, then \(s\)", which is composition of functions. Under this operation \(D_{2n}\) is a group, and \(|D_{2n}| = 2n\).</p>
</div>
<div class="idea" data-label="Why the order is exactly 2n">
<p>Follow two neighboring vertices. Vertex \(1\) can be sent to any of the \(n\) positions \(i\). Vertex \(2\) is adjacent to vertex \(1\), so it must land on one of the two neighbors \(i + 1\) or \(i - 1\); both happen, because following a symmetry by the reflection through position \(i\) exchanges those two neighbors. Once the positions of vertices \(1\) and \(2\) are known, rigidity leaves no freedom for the rest. So there are exactly \(n \cdot 2\) symmetries: the \(n\) rotations through \(2\pi i/n\) and the \(n\) reflections in the \(n\) lines of symmetry.</p>
</div>
<div class="warn" data-label="Pitfall: the subscript is the order, not the number of vertices">
<p>In this book \(D_8\) is the group of the <em>square</em> and \(D_6\) the group of the triangle. Many other texts write \(D_4\) and \(D_3\) for the same groups. Also, an element of \(D_{2n}\) is a motion of the whole polygon, not a vertex: \(D_8\) has \(8\) elements although the square has \(4\) corners.</p>
</div>

<h2>Computing with r and s</h2>
<p>Label the vertices clockwise. Let \(r\) be the clockwise rotation through \(2\pi/n\) and let \(s\) be the reflection in the line through vertex \(1\) and the center. On vertex labels, read mod \(n\), \(r\) sends \(i \mapsto i + 1\) and \(s\) sends \(i \mapsto 2 - i\).</p>
<div class="thm" data-label="Calculations (1) to (6) in the book">
<ol>
<li>\(1, r, r^2, \dots, r^{n-1}\) are all distinct and \(r^n = 1\), so \(|r| = n\).</li>
<li>\(|s| = 2\).</li>
<li>\(s \ne r^i\) for every \(i\).</li>
<li>\(sr^i \ne sr^j\) for \(0 \le i, j \le n - 1\) with \(i \ne j\). Hence
\[D_{2n} = \{1, r, r^2, \dots, r^{n-1}, s, sr, sr^2, \dots, sr^{n-1}\},\]
and every element is written <em>uniquely</em> as \(s^k r^i\) with \(k \in \{0, 1\}\) and \(0 \le i \le n - 1\).</li>
<li>\(rs = sr^{-1}\). In particular \(r\) and \(s\) do not commute, so \(D_{2n}\) is nonabelian.</li>
<li>\(r^i s = sr^{-i}\) for all \(0 \le i \le n\).</li>
</ol>
</div>
<div class="idea" data-label="Why rs = sr⁻¹: a flip reverses the sense of rotation">
<p>Flip the tile over, turn it clockwise, flip it back: the tile has turned counterclockwise. In symbols \(srs = r^{-1}\), which is the same equation as \(rs = sr^{-1}\) because \(s^{-1} = s\). Check it on labels: \(rs\) sends \(i \mapsto 2 - i \mapsto 3 - i\), and \(sr^{-1}\) sends \(i \mapsto i - 1 \mapsto 2 - (i - 1) = 3 - i\). By contrast \(sr\) sends \(i \mapsto 1 - i\), which is a different map as soon as \(n \ge 3\).</p>
<p>The practical reading: you may move \(s\) to the left past a power of \(r\), at the price of inverting that power. This is not commuting; the factor changes.</p>
</div>
<div class="eg" data-label="Example: multiplying in normal form">
<p>In \(D_{24}\) (so \(n = 12\)): \((sr^9)(sr^6) = s(r^9 s)r^6 = s(sr^{-9})r^6 = s^2 r^{-3} = r^9\). The same two moves give the whole multiplication table of \(D_{2n}\), with exponents read mod \(n\):</p>
\[\begin{aligned}
r^i \cdot r^j & = r^{i+j}, & \qquad r^i \cdot sr^j & = sr^{j-i}, \\
sr^i \cdot r^j & = sr^{i+j}, & \qquad sr^i \cdot sr^j & = r^{j-i}.
\end{aligned}\]
<p>The last rule with \(i = j\) says \((sr^i)^2 = 1\): every element outside the rotations has order \(2\). They are the \(n\) reflections.</p>
</div>

<h2>Generators and relations</h2>
<div class="def" data-label="Definition: generators, relations, presentation">
<p>A subset \(S\) of a group \(G\) is a set of <b>generators</b> of \(G\), written \(G = \gen{S}\), if every element of \(G\) is a finite product of elements of \(S\) and their inverses. An equation satisfied by the generators is a <b>relation</b>. If \(G = \gen{S}\) and \(R_1, \dots, R_m\) are relations from which <em>every</em> relation among the elements of \(S\) can be deduced, these generators and relations are a <b>presentation</b> of \(G\), written \(G = \gen{S \mid R_1, R_2, \dots, R_m}\). The standard example is</p>
\[D_{2n} = \gen{r, s \mid r^n = s^2 = 1,\ rs = sr^{-1}}.\]
</div>
<div class="idea" data-label="What a presentation claims: an upper bound and a lower bound">
<p>A presentation describes the <em>largest</em> group generated by the given letters in which the given equations hold: two words are equal only if the relations force them to be. Finding out how big that group is takes two separate arguments.</p>
<ul>
<li><b>Upper bound, by rewriting.</b> Use the relations to push every word into a short list of normal forms. For \(D_{2n}\): move each \(s\) to the left with \(r^i s = sr^{-i}\), then reduce exponents with \(r^n = s^2 = 1\). Every word becomes some \(s^k r^i\), so there are at most \(2n\) elements.</li>
<li><b>Lower bound, by a model.</b> Exhibit an actual group in which the relations hold, and count. For \(D_{2n}\) the model is the polygon: its \(2n\) symmetries are generated by \(r\) and \(s\) and satisfy the three relations, so the relations cannot force any two of the \(2n\) normal forms to coincide.</li>
</ul>
<p>Rewriting alone never gives a lower bound, because you cannot see which further equalities are hiding in the relations.</p>
</div>
<div class="warn" data-label="Pitfall: presentations can collapse">
<p>Imitate \(D_{2n}\) with \(X_{2n} = \gen{x, y \mid x^n = y^2 = 1,\ xy = yx^2}\). Words again reduce to \(y^k x^i\), which suggests order \(2n\). But the relations hide another one:</p>
\[\begin{aligned}
x = xy^2 = (xy)y = (yx^2)y & = (yx)(xy) = (yx)(yx^2) \\
& = y(xy)x^2 = y(yx^2)x^2 = y^2x^4 = x^4,
\end{aligned}\]
<p>so \(x^3 = 1\) and \(X_{2n}\) has order at most \(6\) whatever \(n\) is. Worse, \(Y = \gen{u, v \mid u^4 = v^3 = 1,\ uv = v^2u^2}\) looks like a group of order \(12\) and is the trivial group. A relation \(x^n = 1\) says only that the order of \(x\) divides \(n\), never that it equals \(n\).</p>
</div>

<h2>See it</h2>
<p>Apply \(r\) and then \(s\); start over and apply \(s\) and then \(r\). The polygon ends in two different positions. Then build a long word and watch it shrink to \(s^k r^i\) using only \(rs = sr^{-1}\) and the two exponent rules.</p>
<div class="demo" data-demo="dihedral" data-n="4"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>In \(D_{12}\), write \(r^2 s\, r^5\, s r\) in the form \(s^k r^i\).</summary><div class="sol">
<p>Move the first \(s\) left: \(r^2 s = sr^{-2} = sr^4\). So the product is \(sr^4 \cdot r^5 \cdot sr = sr^9 \cdot sr = sr^3 \cdot sr\). By the rule \(sr^i \cdot sr^j = r^{j-i}\) this is \(r^{1-3} = r^{-2} = r^4\). A product containing two reflections is a rotation.</p>
</div></details>
<details class="ex"><summary>How many elements of order \(2\) does \(D_{2n}\) have?</summary><div class="sol">
<p>All \(n\) reflections \(sr^i\) have order \(2\). Among the rotations, \(r^i\) has order \(2\) only when \(n\) is even and \(i = n/2\) (the half-turn). So the answer is \(n\) for odd \(n\) and \(n + 1\) for even \(n\). For the square: five elements of order \(2\), two of order \(4\), and the identity.</p>
</div></details>
<details class="ex"><summary>The group \(\gen{a, b \mid a^n = b^2 = 1,\ ab = ba}\) also has order \(2n\). Why is it not \(D_{2n}\)?</summary><div class="sol">
<p>Its generators commute, so the whole group is abelian, while \(D_{2n}\) is not. (The order really is \(2n\): words reduce to \(b^k a^i\), and \(\Z/n\Z \times \Z/2\Z\) with \(a = (\bar 1, \bar 0)\), \(b = (\bar 0, \bar 1)\) is a model with \(2n\) elements.) The same generators with the same orders can give different groups; the relation between \(r\) and \(s\) is where the structure is.</p>
</div></details>
<details class="ex"><summary>What is the order of \(X_{2n} = \gen{x, y \mid x^n = y^2 = 1,\ xy = yx^2}\) for \(n = 4\)? For \(n = 6\)?</summary><div class="sol">
<p>The hidden relation is \(x^3 = 1\). For \(n = 4\) we also have \(x^4 = 1\), so \(x = x^4 x^{-3} = 1\); what remains is \(\gen{y \mid y^2 = 1}\), of order \(2\). For \(n = 6\), \(x^6 = 1\) follows from \(x^3 = 1\) and \(xy = yx^2 = yx^{-1}\), so the presentation is that of \(D_6\) and the order is \(6\). In general the order is \(6\) when \(3\) divides \(n\) and \(2\) otherwise.</p>
</div></details>
<details class="ex"><summary>Show that \(\gen{x, y \mid x^2 = y^2 = (xy)^2 = 1}\) has order exactly \(4\).</summary><div class="sol">
<p>Upper bound: \(xyxy = 1\); multiply on the left by \(x\) and on the right by \(y\) to get \(yx = xy\). So the generators commute and every word reduces to \(x^a y^b\) with \(a, b \in \{0, 1\}\): at most \(4\) elements. Lower bound: in \(\Z/2\Z \times \Z/2\Z\) the elements \(x = (\bar 1, \bar 0)\), \(y = (\bar 0, \bar 1)\) satisfy all three relations and generate \(4\) distinct elements. Both halves are needed.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>Every element of \(D_{2n}\) is \(s^k r^i\) in exactly one way (\(k \in \{0,1\}\), \(0 \le i \le n - 1\)), and you multiply using \(r^n = 1\), \(s^2 = 1\), \(r^i s = sr^{-i}\). For any presentation ask two questions: which normal forms do the relations give (an upper bound), and which concrete group satisfies them (a lower bound)?</p>
</div>`
  });

  DF.detail('s1-2', [
    { k: 'def', t: String.raw`Symmetries of a regular \(n\)-gon; the group \(D_{2n}\)`, h: String.raw`
<p>For \(n \in \Z^+\), \(n \ge 3\), \(D_{2n}\) is the set of <b>symmetries</b> of a regular \(n\)-gon. A symmetry is a rigid motion of the \(n\)-gon obtained by taking a copy of it, moving the copy in any way in 3-space, and placing it back on the original so that it exactly covers it.</p>
<p>Fix a labeling \(1, 2, \dots, n\) of the vertices. Each symmetry \(s\) is described uniquely by a permutation \(\sigma\) of \(\{1, 2, \dots, n\}\): if \(s\) puts vertex \(i\) in the place where vertex \(j\) was originally, then \(\sigma(i) = j\).</p>
<p>For \(s, t \in D_{2n}\), the product \(st\) is the symmetry obtained by first applying \(t\) and then \(s\) (composition of functions, read from right to left). If \(s, t\) effect the permutations \(\sigma, \tau\) of the vertices, then \(st\) effects \(\sigma \circ \tau\). With this operation \(D_{2n}\) is a group: composition is associative, the identity is the symmetry leaving all vertices fixed (written \(1\)), and the inverse of \(s\) is the symmetry that reverses the motion \(s\) (it effects \(\sigma^{-1}\)). It is called the <b>dihedral group of order \(2n\)</b>.</p>` },
    { k: 'fact', t: String.raw`The order of \(D_{2n}\)`, h: String.raw`
<p>\(|D_{2n}| = 2n\).</p>`, pl: 'Proof', p: String.raw`
<p>Read vertex labels mod \(n\). For any position \(i\) there is a symmetry (a rotation) sending vertex \(1\) to position \(i\). Vertex \(2\) is adjacent to vertex \(1\), so it must end in position \(i + 1\) or \(i - 1\). Both occur: follow the rotation by the reflection in the line through position \(i\) and the center, which fixes position \(i\) and exchanges its two neighbors. So the ordered pair of vertices \(1, 2\) can be sent to exactly \(n \cdot 2\) positions.</p>
<p>A symmetry is a rigid motion, so once the positions of the adjacent vertices \(1\) and \(2\) are specified, the positions of all other vertices are determined. Different symmetries therefore give different positions of the pair, and the number of symmetries is exactly \(2n\).</p>` },
    { k: 'ex', t: 'The 2n symmetries listed; the square', h: String.raw`
<p>The \(2n\) symmetries are the \(n\) rotations about the center through \(2\pi i/n\) radians, \(0 \le i \le n - 1\), and the \(n\) reflections in the \(n\) lines of symmetry. If \(n\) is odd, each line of symmetry passes through a vertex and the midpoint of the opposite side. If \(n\) is even, \(n/2\) lines pass through two opposite vertices and \(n/2\) lines perpendicularly bisect two opposite sides.</p>
<p>For \(n = 4\), draw the square centered at the origin with vertices \(1, 2, 3, 4\) at \((1,1), (1,-1), (-1,-1), (-1,1)\). The lines of symmetry are \(x = 0\), \(y = 0\), \(y = x\) and \(y = -x\). The map \((x, y) \mapsto (-x, -y)\), sometimes called "reflection through the origin", is not a reflection: it is the rotation through \(\pi\).</p>` },
    { k: 'note', t: String.raw`\(D_{2n}\) versus \(D_n\)`, h: String.raw`
<p>The subscript in \(D_{2n}\) is the order of the group, not the number of vertices. Some texts write \(D_n\) for the same group. The book uses \(D_{2n}\) throughout, so \(D_6\) is the group of the triangle and \(D_8\) the group of the square.</p>` },
    { k: 'note', t: String.raw`The standard rotation \(r\) and reflection \(s\)`, h: String.raw`
<p>Fix a regular \(n\)-gon centered at the origin of the \(x, y\) plane and label its vertices consecutively from \(1\) to \(n\) in a clockwise manner. Then</p>
<ul>
<li>\(r\) is the rotation clockwise about the origin through \(2\pi/n\) radians;</li>
<li>\(s\) is the reflection about the line of symmetry through vertex \(1\) and the origin.</li>
</ul>
<p>The same letters are used for every \(n\). As permutations of the vertex labels (read mod \(n\)), \(r\) is \(i \mapsto i + 1\), the \(n\)-cycle \((1\ 2\ \dots\ n)\), and \(s\) is \(i \mapsto 2 - i\), which fixes \(1\) and exchanges \(2\) with \(n\), \(3\) with \(n - 1\), and so on.</p>` },
    { k: 'fact', t: String.raw`Calculations (1) to (6) for \(r\) and \(s\)`, h: String.raw`
<ol>
<li>\(1, r, r^2, \dots, r^{n-1}\) are all distinct and \(r^n = 1\), so \(|r| = n\).</li>
<li>\(|s| = 2\).</li>
<li>\(s \ne r^i\) for any \(i\).</li>
<li>\(sr^i \ne sr^j\) for all \(0 \le i, j \le n - 1\) with \(i \ne j\), so
\[D_{2n} = \{1, r, r^2, \dots, r^{n-1}, s, sr, sr^2, \dots, sr^{n-1}\};\]
that is, each element can be written uniquely in the form \(s^k r^i\) for some \(k = 0\) or \(1\) and \(0 \le i \le n - 1\).</li>
<li>\(rs = sr^{-1}\). In particular \(r\) and \(s\) do not commute, so \(D_{2n}\) is non-abelian.</li>
<li>\(r^i s = sr^{-i}\) for all \(0 \le i \le n\).</li>
</ol>
<p>The book leaves the verifications as an exercise.</p>`, pl: 'Proof', p: String.raw`
<p>A symmetry is determined by its permutation of the vertex labels, so compute with \(r : i \mapsto i + 1\) and \(s : i \mapsto 2 - i\) (mod \(n\)).</p>
<p><span class="step">(1)</span> \(r^k\) is \(i \mapsto i + k\), which is the identity exactly when \(n \mid k\).</p>
<p><span class="step">(2)</span> \(s^2\) is \(i \mapsto 2 - (2 - i) = i\), and \(s \ne 1\) because \(s\) sends \(2\) to \(n \ne 2\).</p>
<p><span class="step">(3)</span> \(s\) fixes vertex \(1\) and is not the identity, while the only power of \(r\) fixing vertex \(1\) is the identity.</p>
<p><span class="step">(4)</span> If \(sr^i = sr^j\), cancel \(s\) to get \(r^i = r^j\), so \(i = j\) by (1). If \(sr^i = r^j\), then \(s = r^{j-i}\), contradicting (3). So the \(2n\) elements \(r^i, sr^i\) are distinct, and since \(|D_{2n}| = 2n\) they are all of \(D_{2n}\).</p>
<p><span class="step">(5)</span> \(rs\) is \(i \mapsto 2 - i \mapsto 3 - i\), and \(sr^{-1}\) is \(i \mapsto i - 1 \mapsto 2 - (i - 1) = 3 - i\). They agree. Also \(rs = sr^{n-1} \ne sr\) by (4), since \(n - 1 \ne 1\).</p>
<p><span class="step">(6)</span> Induction on \(i\): \(r^{i+1}s = r(r^i s) = r(sr^{-i}) = (rs)r^{-i} = sr^{-1}r^{-i} = sr^{-(i+1)}\).</p>` },
    { k: 'ex', t: String.raw`Reducing a product to the form \(s^k r^i\)`, h: String.raw`
<p>The whole multiplication table of \(D_{2n}\) can be written in terms of \(r\) and \(s\) alone: a product of two elements \(s^k r^i\) is brought back to that form using only \(r^n = 1\), \(s^2 = 1\) and \(r^i s = sr^{-i}\), with exponents of \(r\) reduced mod \(n\). For example, if \(n = 12\),</p>
\[(sr^9)(sr^6) = s(r^9 s)r^6 = s(sr^{-9})r^6 = s^2 r^{-9+6} = r^{-3} = r^9.\]
<p>In general \(r^i \cdot sr^j = sr^{j-i}\) and \(sr^i \cdot sr^j = r^{j-i}\).</p>` },
    { k: 'def', t: 'Generators of a group', h: String.raw`
<p>A subset \(S\) of elements of a group \(G\) with the property that every element of \(G\) can be written as a (finite) product of elements of \(S\) and their inverses is called a set of <b>generators</b> of \(G\). One writes \(G = \gen{S}\) and says \(G\) is <b>generated by</b> \(S\), or \(S\) <b>generates</b> \(G\).</p>
<p>Examples: \(\Z = \gen{1}\), since every integer is a sum of finitely many \(+1\)'s and \(-1\)'s; and \(D_{2n} = \gen{r, s}\) by calculation (4). In a finite group the inverses are not needed: \(S\) generates \(G\) if every element is a finite product of elements of \(S\) (shown later). Generators are studied in <a href="#s2-4">§2.4</a>.</p>` },
    { k: 'def', t: 'Relations; presentation of a group', h: String.raw`
<p>Any equations in a group \(G\) that the generators satisfy are called <b>relations</b> in \(G\). In \(D_{2n}\): \(r^n = 1\), \(s^2 = 1\), \(rs = sr^{-1}\).</p>
<p>If \(G\) is generated by a subset \(S\) and there is a collection of relations \(R_1, R_2, \dots, R_m\) (each \(R_i\) an equation in the elements of \(S \cup \{1\}\)) such that any relation among the elements of \(S\) can be deduced from these, then these generators and relations are called a <b>presentation</b> of \(G\), written</p>
\[G = \gen{S \mid R_1, R_2, \dots, R_m}.\]
<p>One presentation of the dihedral group, equation (1.1) of the book, is</p>
\[D_{2n} = \gen{r, s \mid r^n = s^2 = 1,\ rs = sr^{-1}}.\]
<p>Presentations are treated rigorously in §6.3 of the book, with free groups.</p>` },
    { k: 'rem', t: 'The order of a presented group can be hard to find', h: String.raw`
<p>In an arbitrary presentation it may be difficult, or even impossible, to tell when two words in the generators are equal. So it may not be evident what the order of the presented group is, or even whether it is finite. For example,</p>
\[\begin{aligned}
& \gen{x_1, y_1 \mid x_1^2 = y_1^2 = (x_1y_1)^2 = 1} \quad \text{is a group of order } 4, \text{ whereas} \\
& \gen{x_2, y_2 \mid x_2^3 = y_2^3 = (x_2y_2)^3 = 1} \quad \text{is an infinite group.}
\end{aligned}\]
<p>The book refers both claims to the exercises.</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Order 4.</span> From \((x_1y_1)^2 = 1\) and \(x_1^2 = y_1^2 = 1\) one gets \(x_1y_1 = y_1x_1\), so every word reduces to \(x_1^a y_1^b\) with \(a, b \in \{0, 1\}\). The group \(\Z/2\Z \times \Z/2\Z\) satisfies the relations and has \(4\) elements, so no further collapse occurs.</p>
<p><span class="step">Infinite.</span> A model is enough for a lower bound. Let \(x_2\) and \(y_2\) be the rotations of the plane through \(2\pi/3\) about two different points. Their product is a rotation through \(4\pi/3\) about a third point, so \(x_2^3 = y_2^3 = (x_2y_2)^3 = 1\) holds. But \(x_2y_2^{-1}\) is a nontrivial translation, which has infinite order. A group satisfying the relations can be infinite, so the presented group is infinite.</p>` },
    { k: 'ex', t: String.raw`The presentation \(X_{2n}\) collapses`, h: String.raw`
<p>Equation (1.2) of the book mimics the presentation of \(D_{2n}\):</p>
\[X_{2n} = \gen{x, y \mid x^n = y^2 = 1,\ xy = yx^2}.\]
<p>The relation \(xy = yx^2\) lets one move \(y\) to the left of \(x\), so every element can be written \(y^k x^i\) with \(k \in \{0, 1\}\) and \(0 \le i \le n - 1\), and one might guess that the order is \(2n\). It is not: the relations imply the hidden relation \(x^3 = 1\), so \(X_{2n}\) has order at most \(6\) for every \(n\). More collapsing may occur, depending on \(n\).</p>`, pl: 'Proof', p: String.raw`
<p>Using \(y^2 = 1\), associativity, and the relation \(xy = yx^2\) repeatedly:</p>
\[\begin{aligned}
x = xy^2 = (xy)y = (yx^2)y = (yx)(xy) & = (yx)(yx^2) = y(xy)x^2 \\
& = y(yx^2)x^2 = y^2x^4 = x^4.
\end{aligned}\]
<p>Cancelling \(x\) gives \(x^3 = 1\). So the exponent of \(x\) may be reduced mod \(3\), and every element is one of \(1, x, x^2, y, yx, yx^2\).</p>
<p>The exercises finish the count. If \(3 \mid n\), then \(x^n = 1\) is a consequence of \(x^3 = 1\) and \(xy = yx^2 = yx^{-1}\), so \(X_{2n}\) has the presentation of \(D_6\) and order \(6\). If \(3 \nmid n\), then \(x^3 = x^n = 1\) forces \(x = 1\), and \(X_{2n}\) has order \(2\).</p>` },
    { k: 'ex', t: String.raw`The presentation \(Y\) gives the trivial group`, h: String.raw`
<p>Equation (1.3) of the book is</p>
\[Y = \gen{u, v \mid u^4 = v^3 = 1,\ uv = v^2u^2}.\]
<p>It is tempting to guess that \(Y\) has order \(12\). In fact \(Y\) is the trivial group: the relations imply \(u = 1\) and \(v = 1\). The book outlines the proof in the exercises.</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Step 1: \(v\) commutes with \(u^3\).</span> Since \(v^2u^2 = uv\), we get \(v^2u^3v = (v^2u^2)(uv) = (uv)(uv) = (uv)(v^2u^2) = uv^3u^2 = u^3\). As \(v^2 = v^{-1}\), this says \(v^{-1}u^3v = u^3\).</p>
<p><span class="step">Step 2: \(v\) commutes with \(u\).</span> \(u^9 = u\) because \(u^4 = 1\), and \(v\) commutes with \((u^3)^3 = u^9\).</p>
<p><span class="step">Step 3: \(uv = 1\).</span> Now \(uv = v^2u^2 = u^2v^2\). Cancel \(u\) on the left and \(v\) on the right: \(1 = uv\).</p>
<p><span class="step">Step 4.</span> Since \(u\) and \(v\) commute, \(1 = (uv)^3 = u^3v^3 = u^3\). With \(u^4 = 1\) this gives \(u = 1\), and then \(v = 1\).</p>` },
    { k: 'fact', t: String.raw`The presentation (1.1) defines a group of order exactly \(2n\)`, h: String.raw`
<p>The group with generators \(r, s\) and relations \(r^n = s^2 = 1\), \(rs = sr^{-1}\) has order exactly \(2n\), and it is the group of symmetries of the regular \(n\)-gon. The collapsing seen in \(X_{2n}\) and \(Y\) does not occur.</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">At most \(2n\).</span> As for \(X_{2n}\): the relation \(rs = sr^{-1}\) moves every \(s\) to the left of every power of \(r\), and \(r^n = s^2 = 1\) reduces exponents. So every element of any group defined by these generators and relations is some \(s^k r^i\) with \(k \in \{0,1\}\), \(0 \le i \le n - 1\).</p>
<p><span class="step">At least \(2n\).</span> We know by independent, geometric means that there <em>is</em> a group of order \(2n\) generated by elements \(r, s\) satisfying these relations, namely the symmetries of the \(n\)-gon. Any equality forced by the relations would hold there too, so a group with only these relations has order at least \(2n\).</p>
<p>For \(X_{2n}\) and \(Y\) there is no such independently known group, which is why no lower bound was available.</p>` }
  ]);
})();
