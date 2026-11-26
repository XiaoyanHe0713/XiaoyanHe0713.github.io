/* §5.3 Table of Groups of Small Order */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c5', {
    id: 's5-3', num: '5.3', title: 'Table of Groups of Small Order', page: 167,
    blurb: 'Every group of order at most 20 up to isomorphism, presentations of the unfamiliar ones, and how to read the table.',
    html: String.raw`
<p class="lede">This short section is a reference table: every group of order at most \(20\), up to isomorphism (the nine nonabelian groups of order \(16\) are counted but not named). The abelian column is computed by <a href="#s5-2">§5.2</a>. The nonabelian column shows where the chapter is heading: each unfamiliar entry is a semidirect product, constructed in <a href="#s5-5">§5.5</a>.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: the factorization of the order decides how much room there is">
<p>The number of groups of order \(n\) has little to do with the size of \(n\) and everything to do with its prime factorization. There are \(14\) groups of order \(16\), and one each of orders \(15\) and \(17\).</p>
<ul>
<li><b>\(n\) prime:</b> only \(Z_n\). A nonidentity element generates a subgroup whose order divides \(n\), so it generates the whole group.</li>
<li><b>\(n = p^2\):</b> two groups, \(Z_{p^2}\) and \(Z_p \times Z_p\). Groups of order \(p^2\) are abelian (<a href="#s4-3/i-corollary-9">§4.3</a>), and the exponent \(2\) has two partitions.</li>
<li><b>\(n = pq\) with primes \(p \lt q\):</b> always \(Z_{pq}\), plus one nonabelian group exactly when \(p\) divides \(q - 1\). For \(n = 2q\) that group is \(D_{2q}\). For \(n = 15\) there is none, since \(3 \nmid 5 - 1\).</li>
<li><b>Higher prime powers or more prime factors</b> (\(8, 12, 16, 18, 20\)): more ways for one piece of the group to act on another, so more groups.</li>
</ul>
</div>

<h2>The table</h2>
<div class="scroll-x"><table class="tbl">
<thead><tr><th>Order</th><th>Number of groups</th><th>Abelian groups</th><th>Nonabelian groups</th></tr></thead>
<tbody>
<tr><td>\(1\)</td><td>\(1\)</td><td>\(Z_1\)</td><td>none</td></tr>
<tr><td>\(2\)</td><td>\(1\)</td><td>\(Z_2\)</td><td>none</td></tr>
<tr><td>\(3\)</td><td>\(1\)</td><td>\(Z_3\)</td><td>none</td></tr>
<tr><td>\(4\)</td><td>\(2\)</td><td>\(Z_4,\ \ Z_2 \times Z_2\)</td><td>none</td></tr>
<tr><td>\(5\)</td><td>\(1\)</td><td>\(Z_5\)</td><td>none</td></tr>
<tr><td>\(6\)</td><td>\(2\)</td><td>\(Z_6\)</td><td>\(S_3\)</td></tr>
<tr><td>\(7\)</td><td>\(1\)</td><td>\(Z_7\)</td><td>none</td></tr>
<tr><td>\(8\)</td><td>\(5\)</td><td>\(Z_8,\ \ Z_4 \times Z_2,\ \ Z_2 \times Z_2 \times Z_2\)</td><td>\(D_8,\ \ Q_8\)</td></tr>
<tr><td>\(9\)</td><td>\(2\)</td><td>\(Z_9,\ \ Z_3 \times Z_3\)</td><td>none</td></tr>
<tr><td>\(10\)</td><td>\(2\)</td><td>\(Z_{10}\)</td><td>\(D_{10}\)</td></tr>
<tr><td>\(11\)</td><td>\(1\)</td><td>\(Z_{11}\)</td><td>none</td></tr>
<tr><td>\(12\)</td><td>\(5\)</td><td>\(Z_{12},\ \ Z_6 \times Z_2\)</td><td>\(A_4,\ \ D_{12},\ \ Z_3 \rtimes Z_4\)</td></tr>
<tr><td>\(13\)</td><td>\(1\)</td><td>\(Z_{13}\)</td><td>none</td></tr>
<tr><td>\(14\)</td><td>\(2\)</td><td>\(Z_{14}\)</td><td>\(D_{14}\)</td></tr>
<tr><td>\(15\)</td><td>\(1\)</td><td>\(Z_{15}\)</td><td>none</td></tr>
<tr><td>\(16\)</td><td>\(14\)</td><td>\(Z_{16},\ \ Z_8 \times Z_2,\ \ Z_4 \times Z_4,\ \ Z_4 \times Z_2 \times Z_2,\ \ Z_2 \times Z_2 \times Z_2 \times Z_2\)</td><td>not listed (there are \(9\))</td></tr>
<tr><td>\(17\)</td><td>\(1\)</td><td>\(Z_{17}\)</td><td>none</td></tr>
<tr><td>\(18\)</td><td>\(5\)</td><td>\(Z_{18},\ \ Z_6 \times Z_3\)</td><td>\(D_{18},\ \ S_3 \times Z_3,\ \ (Z_3 \times Z_3) \rtimes Z_2\)</td></tr>
<tr><td>\(19\)</td><td>\(1\)</td><td>\(Z_{19}\)</td><td>none</td></tr>
<tr><td>\(20\)</td><td>\(5\)</td><td>\(Z_{20},\ \ Z_{10} \times Z_2\)</td><td>\(D_{20},\ \ Z_5 \rtimes Z_4,\ \ F_{20}\)</td></tr>
</tbody></table></div>

<h2>How to read it</h2>
<div class="idea" data-label="Each row is a list of isomorphism types">
<p>A group that has two familiar names appears once. \(D_6\) is \(S_3\). \(S_3 \times Z_2\) is not missing from the row of order \(12\): it is \(D_{12}\) (<a href="#s5-4">§5.4</a>). The abelian groups are written by invariant factors, so \(Z_6 \times Z_2\) stands for \(Z_2 \times Z_2 \times Z_3\) and \(Z_{12}\) for \(Z_4 \times Z_3\).</p>
<p>The abelian column is pure arithmetic. For \(16 = 2^4\) there are five partitions of \(4\), hence five abelian groups. For \(12 = 2^2 \cdot 3\) there are \(2 \cdot 1\), for \(18 = 2 \cdot 3^2\) there are \(1 \cdot 2\).</p>
</div>
<div class="idea" data-label="A table entry is a claim of completeness">
<p>A classification has three jobs: construct the groups, show that no two of them are isomorphic, and show that there are no others. The table records the outcome of all three. The third job is the hard one. The book carries it out for orders \(pq\) and \(12\) in §5.5, and the same method handles \(18\) and \(20\).</p>
</div>

<h2>The unfamiliar groups</h2>
<p>Four entries are new. Until §5.5 explains the symbol \(\rtimes\), the book describes them by generators and relations.</p>
<div class="eg" data-label="Presentations">
<p>Order \(12\): \(\ Z_3 \rtimes Z_4 = \gen{x, y \mid x^4 = y^3 = 1,\ x^{-1}yx = y^{-1}}\).</p>
<p>Order \(18\): \(\ (Z_3 \times Z_3) \rtimes Z_2 = \gen{x, y, z \mid x^2 = y^3 = z^3 = 1,\ yz = zy,\ x^{-1}yx = y^{-1},\ x^{-1}zx = z^{-1}}\).</p>
<p>Order \(20\): \(\ Z_5 \rtimes Z_4 = \gen{x, y \mid x^4 = y^5 = 1,\ x^{-1}yx = y^{-1}}\).</p>
<p>Order \(20\): \(\ F_{20} = \gen{x, y \mid x^4 = y^5 = 1,\ xyx^{-1} = y^2}\), the <b>Frobenius group</b> of order \(20\).</p>
</div>
<div class="idea" data-label="How to read a presentation as a twist">
<p>In each presentation the letters \(y\) (and \(z\)) generate a normal subgroup, the letter \(x\) generates a second subgroup, and the relations that mix them say what conjugation by \(x\) does to the normal subgroup. Every element can be written as (an element of the normal subgroup) times (a power of \(x\)), and the mixed relations are the rule for moving an \(x\) past a \(y\).</p>
<p>"Inverts" means \(y \mapsto y^{-1}\). Inverting twice does nothing, so in \(Z_3 \rtimes Z_4\) and \(Z_5 \rtimes Z_4\) the element \(x\) has order \(4\) but \(x^2\) commutes with \(y\): the twist has order \(2\) and \(x^2\) lies in the center. In \(F_{20}\) conjugation by \(x\) squares \(y\). Squaring repeatedly sends the exponent through \(1 \to 2 \to 4 \to 3 \to 1\) modulo \(5\), so the twist has order \(4\), no power of \(x\) except the identity commutes with \(y\), and the center is trivial.</p>
</div>
<div class="warn" data-label="Pitfall: the symbol for a semidirect product does not name one group">
<p>\(Z_5\) and \(Z_4\) fit together in three ways: with no twist (\(Z_5 \times Z_4 \cong Z_{20}\)), with \(x\) inverting \(y\) (the group the table calls \(Z_5 \rtimes Z_4\)), and with \(x\) squaring \(y\) (\(F_{20}\)). The notation \(H \rtimes K\) only makes sense once the action of \(K\) on \(H\) has been specified.</p>
</div>
<div class="idea" data-label="A concrete model of the Frobenius group">
<p>\(F_{20}\) is the group of maps \(t \mapsto at + b\) of \(\Z/5\Z\) to itself with \(a \ne 0\): five choices of \(b\), four of \(a\). Take \(y : t \mapsto t + 1\) and \(x : t \mapsto 2t\). Then \(xyx^{-1}\) sends \(t\) to \(2(t/2 + 1) = t + 2\), which is \(y^2\). The book realizes the same group inside \(S_5\) as \(\gen{(2\,3\,5\,4),\ (1\,2\,3\,4\,5)}\), the normalizer of a Sylow \(5\)-subgroup.</p>
</div>

<h2>Telling the entries of a row apart</h2>
<div class="eg" data-label="Invariants that separate the groups">
<p><b>Order 8.</b> \(D_8\) has five elements of order \(2\) (the half turn and four reflections); \(Q_8\) has one (\(-1\)).</p>
<p><b>Order 12.</b> \(Z_3 \rtimes Z_4\) has an element of order \(4\), so its Sylow \(2\)-subgroups are cyclic; in \(A_4\) and \(D_{12}\) they are Klein 4-groups. \(D_{12}\) has an element of order \(6\); \(A_4\) has none.</p>
<p><b>Order 18.</b> \(D_{18}\) has elements of order \(9\). \(S_3 \times Z_3\) has elements of order \(6\) but none of order \(9\). In \((Z_3 \times Z_3) \rtimes Z_2\) every element outside the subgroup of order \(9\) has order \(2\), so there are no elements of order \(6\) or \(9\).</p>
<p><b>Order 20.</b> \(D_{20}\) has no element of order \(4\). \(Z_5 \rtimes Z_4\) and \(F_{20}\) both do, but the first has center \(\gen{x^2}\) of order \(2\) and the second has trivial center.</p>
</div>

<h2>Check yourself</h2>
<details class="ex"><summary>Orders \(6\), \(10\) and \(14\) have two groups each, but order \(15\) has only one. Why?</summary><div class="sol">
<p>All four orders are products \(pq\) of two primes \(p \lt q\). A nonabelian group of order \(pq\) exists exactly when \(p \mid q - 1\). With \(p = 2\) this always holds (\(q - 1\) is even), and the group is \(D_{2q}\). For \(15\) we would need \(3 \mid 4\).</p>
</div></details>
<details class="ex"><summary>\(S_3 \times Z_3\) appears in the row of order \(18\). Why does \(S_3 \times Z_2\) not appear in the row of order \(12\)?</summary><div class="sol">
<p>It does, under the name \(D_{12}\). The symmetries of a hexagon split as the symmetries of an inscribed triangle times the half turn, so \(D_{12} \cong S_3 \times Z_2\) (§5.4). There is no such coincidence for \(S_3 \times Z_3\): it is not \(D_{18}\), because it has no element of order \(9\).</p>
</div></details>
<details class="ex"><summary>In \(F_{20}\), does \(x^2\) commute with \(y\)? What about in \(Z_5 \rtimes Z_4\)?</summary><div class="sol">
<p>In \(F_{20}\): \(x^2yx^{-2} = x(y^2)x^{-1} = (xyx^{-1})^2 = y^4 = y^{-1} \ne y\), so no. In \(Z_5 \rtimes Z_4\): conjugating by \(x\) twice inverts twice, so \(x^2\) commutes with \(y\).</p>
</div></details>
<details class="ex"><summary>Where do the five abelian groups of order \(16\) come from, and why is there no nonabelian group of order \(9\)?</summary><div class="sol">
<p>\(16 = 2^4\), and \(4\) has five partitions: \(4\), \(3 + 1\), \(2 + 2\), \(2 + 1 + 1\), \(1 + 1 + 1 + 1\). They give \(Z_{16}\), \(Z_8 \times Z_2\), \(Z_4 \times Z_4\), \(Z_4 \times Z_2 \times Z_2\), \(Z_2 \times Z_2 \times Z_2 \times Z_2\). Order \(9 = 3^2\) is the square of a prime, and every group of order \(p^2\) is abelian.</p>
</div></details>
<details class="ex"><summary>A nonabelian group of order \(18\) has an element of order \(6\). Which group in the table is it?</summary><div class="sol">
<p>\(S_3 \times Z_3\). In \(D_{18}\) the rotations have orders dividing \(9\) and the reflections have order \(2\). In \((Z_3 \times Z_3) \rtimes Z_2\) elements have order \(1\), \(2\) or \(3\). In \(S_3 \times Z_3\) a transposition paired with a generator of \(Z_3\) has order \(\lcm(2, 3) = 6\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>Prime order: one group. Prime squared: two, both abelian. Order \(pq\): one, or two when \(p \mid q - 1\). The abelian column is partitions; the nonabelian column is a normal subgroup, a complement and a twist. The same two pieces can be fitted together with different twists to give different groups, so a semidirect product is only specified once the action is.</p>
</div>`
  });

  DF.detail('s5-3', [
    { k: 'note', t: 'Notation in the table', h: String.raw`
<p>\(Z_n\) is the cyclic group of order \(n\), \(D_{2n}\) the dihedral group of order \(2n\), \(Q_8\) the quaternion group, \(A_4\) the alternating group of degree \(4\), \(S_3\) the symmetric group of degree \(3\). The symbol \(\rtimes\) denotes a semidirect product (<a href="#s5-5">§5.5</a>), with the normal factor on the left. Each of the unfamiliar nonabelian groups in the table is constructed in §5.5; in this section they are specified by generators and relations.</p>` },
    { k: 'ex', t: String.raw`The group \(Z_3 \rtimes Z_4\) of order 12`, h: String.raw`
<p>The group \(Z_3 \rtimes Z_4\) of order \(12\) can be described by the generators and relations</p>
\[\gen{x, y \mid x^4 = y^3 = 1,\ x^{-1}yx = y^{-1}}.\]
<p>It has a normal Sylow \(3\)-subgroup \(\gen{y}\) which is inverted by an element \(x\) of order \(4\) acting by conjugation; \(x^2\) centralizes \(y\).</p>` },
    { k: 'ex', t: String.raw`The group \((Z_3 \times Z_3) \rtimes Z_2\) of order 18`, h: String.raw`
<p>The group \((Z_3 \times Z_3) \rtimes Z_2\) has generators and relations</p>
\[\gen{x, y, z \mid x^2 = y^3 = z^3 = 1,\ yz = zy,\ x^{-1}yx = y^{-1},\ x^{-1}zx = z^{-1}}.\]
<p>It has a normal Sylow \(3\)-subgroup \(\gen{y, z}\) isomorphic to \(Z_3 \times Z_3\), inverted by an element \(x\) of order \(2\) acting by conjugation.</p>
<p>Every element outside \(\gen{y, z}\) has the form \(hx\) with \(h \in \gen{y, z}\), and \((hx)^2 = h(xhx^{-1})x^2 = hh^{-1} = 1\). So this group has \(9\) elements of order \(2\) and no element of order \(6\), which distinguishes it from \(S_3 \times Z_3\).</p>` },
    { k: 'ex', t: String.raw`The group \(Z_5 \rtimes Z_4\) of order 20`, h: String.raw`
<p>The group \(Z_5 \rtimes Z_4\) of order \(20\) has generators and relations</p>
\[\gen{x, y \mid x^4 = y^5 = 1,\ x^{-1}yx = y^{-1}}.\]
<p>It has a normal Sylow \(5\)-subgroup \(\gen{y}\) which is inverted by an element \(x\) of order \(4\) acting by conjugation; \(x^2\) centralizes \(y\).</p>` },
    { k: 'ex', t: 'The table: number of groups of each order from 1 to 20', h: String.raw`
<p>The numbers of isomorphism types of groups of orders \(1, 2, \dots, 20\) are</p>
\[1,\ 1,\ 1,\ 2,\ 1,\ 2,\ 1,\ 5,\ 2,\ 2,\ 1,\ 5,\ 1,\ 2,\ 1,\ 14,\ 1,\ 5,\ 1,\ 5.\]
<p>The numbers of abelian types are \(1, 1, 1, 2, 1, 1, 1, 3, 2, 1, 1, 2, 1, 1, 1, 5, 1, 2, 1, 2\).</p>
<p>The nonabelian groups are: \(S_3\) (order \(6\)); \(D_8, Q_8\) (order \(8\)); \(D_{10}\) (order \(10\)); \(A_4, D_{12}, Z_3 \rtimes Z_4\) (order \(12\)); \(D_{14}\) (order \(14\)); nine groups of order \(16\), not listed by the book; \(D_{18}, S_3 \times Z_3, (Z_3 \times Z_3) \rtimes Z_2\) (order \(18\)); \(D_{20}, Z_5 \rtimes Z_4, F_{20}\) (order \(20\)). The full table is displayed above.</p>` },
    { k: 'ex', t: String.raw`The Frobenius group \(F_{20}\)`, h: String.raw`
<p>The group \(F_{20}\) of order \(20\) has generators and relations</p>
\[\gen{x, y \mid x^4 = y^5 = 1,\ xyx^{-1} = y^2}.\]
<p>It has a normal Sylow \(5\)-subgroup \(\gen{y}\) which is squared by an element \(x\) of order \(4\) acting by conjugation. This group occurs as the normalizer of a Sylow \(5\)-subgroup in \(S_5\), for example</p>
\[F_{20} = \gen{(2\,3\,5\,4),\ (1\,2\,3\,4\,5)}.\]
<p>It is called the <b>Frobenius group</b> of order \(20\).</p>
<p>Check of the relation: with \(x = (2\,3\,5\,4)\) and \(y = (1\,2\,3\,4\,5)\), conjugating by \(x\) replaces each entry of the cycle \(y\) by its image under \(x\), so \(xyx^{-1} = (1\,3\,5\,2\,4) = y^2\).</p>` },
    { k: 'rem', t: 'Where each row comes from', h: String.raw`
<p><b>Orders 2, 3, 5, 7, 11, 13, 17, 19.</b> A group of prime order is cyclic, by Lagrange's Theorem (<a href="#s3-2/i-corollary-10">Corollary 10</a> of §3.2).</p>
<p><b>Orders 4, 9.</b> A group of order \(p^2\) is abelian (<a href="#s4-3/i-corollary-9">Corollary 9</a> of §4.3), so it is \(Z_{p^2}\) or \(Z_p \times Z_p\) by <a href="#s5-2/i-theorem-5">Theorem 5</a>.</p>
<p><b>Orders 6, 10, 14, 15.</b> Groups of order \(pq\) are classified in <a href="#s5-5">§5.5</a>: \(Z_{pq}\), together with one nonabelian group when \(p \mid q - 1\).</p>
<p><b>Order 12.</b> Classified in §5.5 using the Sylow analysis of <a href="#s4-5">§4.5</a>.</p>
<p><b>Orders 8, 16, 18, 20.</b> The abelian groups come from Theorem 5. The nonabelian entries are stated here without proof. For \(18\) and \(20\) a Sylow subgroup (of order \(9\), respectively \(5\)) is normal and the semidirect product method of §5.5 applies.</p>` },
    { k: 'rem', t: 'Nonabelian groups of order 16', h: String.raw`
<p>The table does not list the nine nonabelian groups of order \(16\). The exercise at the end of the section asks for a proof that six of them, \(D_{16}\), \(Z_2 \times D_8\), \(Z_2 \times Q_8\), \(Z_4 * D_8\), \(QD_{16}\) and \(M\), are nonisomorphic nonabelian groups of order \(16\). Here \(Z_4 * D_8\) is a central product defined in the exercises of §5.1, and the quasidihedral group \(QD_{16}\) and the modular group \(M\) are defined in the exercises of §2.5.</p>` }
  ]);
})();
