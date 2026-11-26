/* Chapter 5: Direct and Semidirect Products and Abelian Groups */
(function () {
  'use strict';
  const DF = window.DF;

  DF.chapter({
    id: 'c5', num: 5, title: 'Direct and Semidirect Products and Abelian Groups', page: 152,
    blurb: 'Building groups from smaller ones and recognizing when a group is such a product: direct products, the classification of finitely generated abelian groups, and semidirect products.',
    intro: String.raw`
<p class="lede">Chapters 3 and 4 took groups apart: quotients, composition factors, Sylow subgroups. This chapter puts the pieces back together. It gives two ways to build a group from two smaller ones, tests that tell you when a group you already have was built that way, and, as the payoff, complete lists of the groups of many small orders.</p>
<div class="idea" data-label="How to read this chapter">
<p>Keep one picture throughout: <b>coordinates</b>. In a direct product \(H \times K\) every element is a pair \((h, k)\) and the two coordinates never interact (§5.1). Every finitely generated abelian group is such a product of cyclic groups, which turns "find all abelian groups of order \(n\)" into arithmetic with the prime factorization of \(n\) (§5.2). A reference table of the groups of order at most \(20\) follows (§5.3). Then the construction is turned around: two normal subgroups that meet only in the identity are automatically a pair of coordinate axes (§5.4). Finally the coordinates are kept but one factor is allowed to <b>twist</b> the other: in a semidirect product \(H \rtimes K\), moving \(k\) past \(h\) replaces \(h\) by its image under an automorphism (§5.5).</p>
<p>Ask two questions of every group in the chapter. Can each element be written as \(hk\) in exactly one way? What happens when you push a \(k\) past an \(h\)? If nothing happens, the group is a direct product. If \(h\) turns into \(khk^{-1}\), it is a semidirect product, and the whole group is recorded by one homomorphism \(K \to \Aut(H)\). The classifications that close §5.5 (orders \(pq\), \(12\), \(30\), \(p^3\)) all run the same three steps: Sylow's Theorem supplies \(H\) and \(K\), the structure of \(\Aut(H)\) limits the possible twists, and a change of generators shows which twists give the same group.</p>
</div>`
  });
})();
