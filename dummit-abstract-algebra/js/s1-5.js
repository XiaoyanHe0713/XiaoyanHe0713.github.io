/* §1.5 The Quaternion Group */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c1', {
    id: 's1-5', num: '1.5', title: 'The Quaternion Group', page: 36,
    blurb: 'Q₈: eight elements ±1, ±i, ±j, ±k with i² = j² = k² = −1 and ij = k. Nonabelian of order 8, and not D₈.',
    html: String.raw`
<p class="lede">\(Q_8\) is a group of order \(8\) defined by a multiplication rule on the symbols \(\pm 1, \pm i, \pm j, \pm k\). It is nonabelian and has the same order as \(D_8\), yet it is a different group, which makes it the standard test case for any guess you form from the dihedral groups.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: three square roots of −1 that refuse to commute">
<p>In \(\C\) the number \(-1\) has one pair of square roots, \(\pm i\). In \(Q_8\) it has three pairs, \(\pm i, \pm j, \pm k\), and any two of the letters <em>anticommute</em>: \(ji = -ij\). Place \(i, j, k\) around a circle. Multiplying two neighbors in the direction of the arrows gives the third letter; multiplying them against the arrows gives minus the third letter.</p>
<svg class="fig" viewBox="0 0 220 184" style="max-width:220px" role="img" aria-label="The letters i, j, k placed clockwise around a circle, with arrows from i to j, from j to k and from k to i">
<path d="M 129.2 46 A 62 62 0 0 1 170.6 117.9" class="sa fn" stroke-width="1.6"/>
<path d="M 176.4 111 L 170.6 117.9 L 168.1 109.2" class="sa fn" stroke-width="1.6"/>
<path d="M 151.5 151.1 A 62 62 0 0 1 68.5 151.1" class="sa fn" stroke-width="1.6"/>
<path d="M 71.6 159.6 L 68.5 151.1 L 77.2 153.3" class="sa fn" stroke-width="1.6"/>
<path d="M 49.4 117.9 A 62 62 0 0 1 90.8 46" class="sa fn" stroke-width="1.6"/>
<path d="M 81.9 44.4 L 90.8 46 L 84.5 52.5" class="sa fn" stroke-width="1.6"/>
<text x="110" y="50" text-anchor="middle" font-size="20" font-style="italic">i</text>
<text x="164" y="143" text-anchor="middle" font-size="20" font-style="italic">j</text>
<text x="56" y="143" text-anchor="middle" font-size="20" font-style="italic">k</text>
<text x="110" y="102" text-anchor="middle" font-size="13" class="fm">with the arrows: +</text>
<text x="110" y="120" text-anchor="middle" font-size="13" class="fm">against: −</text>
</svg>
<p>This is the rule for the cross product of the unit vectors of \(\R^3\), with one change: a letter times itself is \(-1\), not \(0\).</p>
</div>

<h2>The multiplication rule</h2>
<div class="def" data-label="Definition: quaternion group">
<p>The <b>quaternion group</b> is \(Q_8 = \{1, -1, i, -i, j, -j, k, -k\}\) with the product \(\cdot\) computed as follows:</p>
\[\begin{aligned}
& 1 \cdot a = a \cdot 1 = a \quad \text{for all } a \in Q_8, \\
& (-1) \cdot (-1) = 1, \qquad (-1) \cdot a = a \cdot (-1) = -a \quad \text{for all } a \in Q_8, \\
& i \cdot i = j \cdot j = k \cdot k = -1, \\
& i \cdot j = k, \qquad j \cdot i = -k, \\
& j \cdot k = i, \qquad k \cdot j = -i, \\
& k \cdot i = j, \qquad i \cdot k = -j.
\end{aligned}\]
<p>With this product \(Q_8\) is a nonabelian group of order \(8\).</p>
</div>
<div class="idea" data-label="How to compute: signs first, then letters">
<p>The element \(-1\) commutes with everything, so pull all the signs to the front and multiply them as usual. What is left is a product of letters in a fixed order, which you evaluate two at a time with the circle. For example \((-j)(k)(-i) = (jk)i = i \cdot i = -1\), and \((-i)(-k) = ik = -j\): the two minus signs cancel, but \(ik\) runs against the arrows.</p>
<p>Here \(-a\) is only the name of the element \((-1) \cdot a\). The group has one operation, and \(i + j\) means nothing in \(Q_8\).</p>
</div>

<h2>The shape of the group</h2>
<div class="eg" data-label="Worked out: orders and inverses">
<p>\(i^2 = -1\), \(i^3 = -i\), \(i^4 = (-1)^2 = 1\), so \(|i| = 4\) and \(i^{-1} = i^3 = -i\). The same holds for \(j\), \(k\) and their negatives. So \(Q_8\) has one element of order \(1\), one of order \(2\) (namely \(-1\)), and six of order \(4\). All six elements of order \(4\) have the same square, \(-1\).</p>
</div>
<div class="idea" data-label="How to picture the whole group: three clocks glued along ±1">
<p>The powers of \(i\) are \(1, i, -1, -i\): a four-hour clock that multiplies exactly like the fourth roots of unity in \(\C\). The powers of \(j\) and the powers of \(k\) give two more such clocks. Any two of the three clocks meet in \(\{1, -1\}\) and nowhere else, and together they use up the group: \(2 + 3 \cdot 2 = 8\). Inside one clock everything commutes, as it does in \(\C\). Two elements of order \(4\) taken from different clocks anticommute.</p>
</div>
<div class="idea" data-label="Why Q₈ is not D₈ in disguise">
<p>Both groups are nonabelian of order \(8\). But \(D_8\) has five elements of order \(2\) (four reflections and the half-turn \(r^2\)) and two of order \(4\), while \(Q_8\) has a single element of order \(2\). An isomorphism preserves the order of every element (<a href="#s1-6">§1.6</a>), so no relabeling turns one group into the other. In geometric terms \(D_8\) is full of flips and \(Q_8\) has none.</p>
<div class="scroll-x"><table class="tbl">
<tr><th>Elements of order</th><th>\(1\)</th><th>\(2\)</th><th>\(4\)</th></tr>
<tr><td>in \(D_8\)</td><td>\(1\)</td><td>\(5\)</td><td>\(2\)</td></tr>
<tr><td>in \(Q_8\)</td><td>\(1\)</td><td>\(1\)</td><td>\(6\)</td></tr>
</table></div>
<p>The use of this later: a statement you believe about "nonabelian groups of order \(8\)" has to survive both examples. When \(D_8\) suggests a pattern, try it on \(Q_8\) before trusting it.</p>
</div>
<div class="idea" data-label="Where associativity comes from">
<p>The definition is a table, and a table carries no guarantee that \((ab)c = a(bc)\). Checking all \(8^3 = 512\) triples is what the book calls tedious, and it postpones the proof. One painless route is to find the same eight elements inside a group already known to be associative. In \(\GL_2(\C)\) put</p>
\[I = \begin{pmatrix} \sqrt{-1} & 0 \\ 0 & -\sqrt{-1} \end{pmatrix}, \qquad J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix},\]
\[K = IJ = \begin{pmatrix} 0 & -\sqrt{-1} \\ -\sqrt{-1} & 0 \end{pmatrix}.\]
<p>Then \(I^2 = J^2 = K^2 = -1\) (minus the identity matrix), \(JK = I\), \(KI = J\), and \(JI = -K\), \(KJ = -I\), \(IK = -J\). The eight matrices \(\pm 1, \pm I, \pm J, \pm K\) multiply exactly by the rules above, and matrix multiplication is associative. So the rules describe a set of invertible matrices closed under multiplication, and associativity is inherited.</p>
</div>

<h2>See it</h2>
<p>Click the elements one at a time and read off their orders: one element of order \(2\), six of order \(4\). Then switch the group to \(D_8\) and count again. The table of \(Q_8\) is not symmetric about its diagonal (compare the entries for \(ij\) and \(ji\)), which is what "nonabelian" looks like in a table.</p>
<div class="demo" data-demo="table" data-group="Q8"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Compute \(ijk\) and \(kji\).</summary><div class="sol">
<p>\(ijk = (ij)k = k \cdot k = -1\). In the other order \(kji = (kj)i = (-i)i = -(i \cdot i) = 1\). Reversing a product of three different letters changes the sign.</p>
</div></details>
<details class="ex"><summary>Which elements of \(Q_8\) commute with \(i\)?</summary><div class="sol">
<p>\(\pm 1\) commute with everything, and \(\pm i\) commute with \(i\) because they are powers of \(i\). But \(ij = k \ne -k = ji\) and \(ik = -j \ne j = ki\), so \(\pm j, \pm k\) do not. The answer is \(\{1, -1, i, -i\}\). The elements that commute with <em>everything</em> are just \(\pm 1\).</p>
</div></details>
<details class="ex"><summary>How many solutions does \(x^2 = -1\) have in \(Q_8\)? How many does \(x^2 = 1\) have?</summary><div class="sol">
<p>Six: \(\pm i, \pm j, \pm k\). And two: \(\pm 1\). In a field a quadratic equation has at most two roots, so the six square roots of \(-1\) are a sign that \(Q_8\) cannot sit inside the multiplicative group of any field. Commutativity is what the "at most two roots" argument needs.</p>
</div></details>
<details class="ex"><summary>Do \(i\) and \(j\) generate \(Q_8\)? Do \(i\) and \(-1\)?</summary><div class="sol">
<p>Yes for \(i, j\): \(k = ij\), \(-1 = i^2\), and then \(-i, -j, -k\) are products too. No for \(i, -1\): since \(-1 = i^2\), products of these stay inside \(\{1, i, -1, -i\}\), the powers of \(i\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>\(i^2 = j^2 = k^2 = -1\); \(ij = k\), \(jk = i\), \(ki = j\) with the arrows, and a minus sign against them; \(-1\) commutes with everything. One element of order \(2\), six of order \(4\). \(Q_8\) and \(D_8\) are the two nonabelian groups of order \(8\) to test every conjecture on.</p>
</div>`
  });

  DF.detail('s1-5', [
    { k: 'def', t: String.raw`The quaternion group \(Q_8\)`, h: String.raw`
<p>The <b>quaternion group</b> \(Q_8\) is defined by</p>
\[Q_8 = \{1, -1, i, -i, j, -j, k, -k\}\]
<p>with product \(\cdot\) computed as follows:</p>
\[\begin{aligned}
& 1 \cdot a = a \cdot 1 = a \quad \text{for all } a \in Q_8, \\
& (-1) \cdot (-1) = 1, \qquad (-1) \cdot a = a \cdot (-1) = -a \quad \text{for all } a \in Q_8, \\
& i \cdot i = j \cdot j = k \cdot k = -1, \\
& i \cdot j = k, \qquad j \cdot i = -k, \\
& j \cdot k = i, \qquad k \cdot j = -i, \\
& k \cdot i = j, \qquad i \cdot k = -j.
\end{aligned}\]
<p>As usual \(ab\) is written for \(a \cdot b\). Here \(-a\) denotes the element \((-1) \cdot a\), with \(-(-a) = a\); no addition is defined on \(Q_8\).</p>` },
    { k: 'fact', t: String.raw`\(Q_8\) is a non-abelian group of order \(8\)`, h: String.raw`
<p>With the product above, \(Q_8\) is a non-abelian group of order \(8\).</p>
<p>The book remarks that the associative law is tedious to check and will be proved later by less computational means, while the other axioms are easily checked.</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Closure and identity.</span> The rules, together with the sign conventions, assign to every ordered pair of the eight symbols one of the eight symbols, and \(1\) is a two-sided identity by the first rule.</p>
<p><span class="step">Inverses.</span> \(1\) and \(-1\) are their own inverses. For \(u \in \{i, j, k\}\), \(u(-u) = (-u)u = -(u \cdot u) = -(-1) = 1\), so \(u\) and \(-u\) are inverse to each other.</p>
<p><span class="step">Non-abelian.</span> \(ij = k\) and \(ji = -k\), and \(k \ne -k\).</p>
<p><span class="step">Associativity.</span> Not verified in this section. One way to obtain it is the matrix model in the entry below.</p>` },
    { k: 'ex', t: 'Orders and inverses of the elements', h: String.raw`
<p>(The book leaves this as an exercise.)</p>
<div class="scroll-x"><table class="tbl">
<tr><th>Element</th><th>\(1\)</th><th>\(-1\)</th><th>\(\pm i\)</th><th>\(\pm j\)</th><th>\(\pm k\)</th></tr>
<tr><td>Order</td><td>\(1\)</td><td>\(2\)</td><td>\(4\)</td><td>\(4\)</td><td>\(4\)</td></tr>
<tr><td>Inverse</td><td>\(1\)</td><td>\(-1\)</td><td>\(\mp i\)</td><td>\(\mp j\)</td><td>\(\mp k\)</td></tr>
</table></div>
<p>For instance \(i^2 = -1\), \(i^3 = -i\), \(i^4 = 1\), and \((-i)^2 = i^2 = -1\). Every element other than \(\pm 1\) has square \(-1\).</p>` },
    { k: 'rem', t: 'Generators and a presentation', h: String.raw`
<p>\(Q_8 = \gen{i, j}\): indeed \(k = ij\) and \(-1 = i^2\). The book asks for generators and relations in the exercises; one presentation is</p>
\[Q_8 = \gen{i, j \mid i^4 = 1,\ i^2 = j^2,\ ji = i^{-1}j}.\]`, pl: 'Proof', p: String.raw`
<p><span class="step">The relations hold in \(Q_8\).</span> \(i^4 = 1\) and \(i^2 = -1 = j^2\), and \(ji = -k = (-i)j = i^{-1}j\).</p>
<p><span class="step">At most \(8\) elements.</span> In any group with these generators and relations, \(ji = i^{-1}j\) moves each \(j\) to the right of the powers of \(i\); \(j^2 = i^2\) reduces the exponent of \(j\) to \(0\) or \(1\); and \(i^4 = 1\) reduces the exponent of \(i\) to \(0, 1, 2, 3\). (Inverses are not needed: \(j^4 = i^4 = 1\).) So every element is \(i^a j^b\) with \(0 \le a \le 3\), \(b \in \{0, 1\}\).</p>
<p><span class="step">At least \(8\).</span> \(Q_8\) itself is a group of order \(8\) generated by elements satisfying the relations. This is the upper bound and lower bound argument of <a href="#s1-2">§1.2</a>.</p>` },
    { k: 'rem', t: 'A matrix model, and associativity', h: String.raw`
<p>In \(\GL_2(\C)\) let</p>
\[I = \begin{pmatrix} \sqrt{-1} & 0 \\ 0 & -\sqrt{-1} \end{pmatrix}, \qquad J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix},\]
\[K = IJ = \begin{pmatrix} 0 & -\sqrt{-1} \\ -\sqrt{-1} & 0 \end{pmatrix}.\]
<p>Writing \(1\) for the identity matrix, the eight matrices \(\pm 1, \pm I, \pm J, \pm K\) are distinct and multiply by the rules that define \(Q_8\), with \(I, J, K\) in place of \(i, j, k\). Since matrix multiplication is associative, the product on \(Q_8\) is associative. (The matrices for \(i\) and \(j\) are those of an exercise in §1.6 of the book.)</p>`, pl: 'Proof', p: String.raw`
<p>Direct multiplication gives \(I^2 = J^2 = -1\) and</p>
\[IJ = \begin{pmatrix} 0 & -\sqrt{-1} \\ -\sqrt{-1} & 0 \end{pmatrix} = K, \qquad JI = \begin{pmatrix} 0 & \sqrt{-1} \\ \sqrt{-1} & 0 \end{pmatrix} = -K.\]
<p>The remaining rules follow from these three facts using only associativity of matrices and the fact that \(-1\) is a scalar matrix: \(K^2 = IJIJ = I(JI)J = -I(IJ)J = -I^2J^2 = -1\); \(JK = J(IJ) = (JI)J = -(IJ)J = -IJ^2 = I\); \(KJ = IJ^2 = -I\); \(KI = (IJ)I = I(JI) = -I(IJ) = -I^2J = J\); \(IK = I^2J = -J\).</p>` },
    { k: 'rem', t: String.raw`\(Q_8\) and \(D_8\) are not isomorphic`, h: String.raw`
<p>\(Q_8\) and \(D_8\) are both non-abelian groups of order \(8\), but they are not isomorphic: \(D_8\) has five elements of order \(2\) (\(r^2, s, sr, sr^2, sr^3\)) and two of order \(4\) (\(r, r^3\)), whereas \(Q_8\) has one element of order \(2\) and six of order \(4\). An isomorphism preserves orders of elements (<a href="#s1-6">§1.6</a>).</p>` },
    { k: 'rem', t: 'Where the name comes from', h: String.raw`
<p>The symbols \(i, j, k\) are the units of Hamilton's quaternions \(a + bi + cj + dk\) with \(a, b, c, d \in \R\), a number system in which multiplication is not commutative. \(Q_8\) is the set of eight quaternions \(\pm 1, \pm i, \pm j, \pm k\) under quaternion multiplication. The quaternions are constructed as a ring in <a href="#s7-1">§7.1</a>.</p>` }
  ]);
})();
