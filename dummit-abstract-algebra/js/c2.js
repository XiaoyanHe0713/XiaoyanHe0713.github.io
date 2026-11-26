/* Chapter 2: Subgroups */
(function () {
  'use strict';
  const DF = window.DF;

  DF.chapter({
    id: 'c2', num: 2, title: 'Subgroups', page: 46,
    blurb: 'Groups inside a group: a one-line test for recognizing them, the subgroups that commuting and actions hand you for free, cyclic subgroups, generation, and the lattice that organizes them all.',
    intro: String.raw`
<p class="lede">The first way to take a group apart is to look for smaller groups sitting inside it. A subgroup is a subset that is closed under the group's own multiplication and inversion, so it is a group in its own right with nothing new to check. This chapter is about finding subgroups, describing them, and drawing how they fit together. The second way to take a group apart, quotients, is Chapter 3, and it is built on what is done here.</p>
<div class="idea" data-label="How to read this chapter">
<p>There are three ways to produce a subgroup, and the chapter visits each. <b>Test a subset:</b> the Subgroup Criterion (§2.1) reduces "is this a subgroup?" to one closure check. <b>Preserve something:</b> the elements that commute with a given set, or that fix a point under an action, always form a subgroup (§2.2); centralizers, normalizers, the center, stabilizers and kernels are all one construction. <b>Generate:</b> start from a few elements and close up under products and inverses. With one generator you get a cyclic subgroup, where every question becomes arithmetic of exponents and greatest common divisors (§2.3); with several generators the answer is "all words" (§2.4), and it is far less predictable.</p>
<p>The lattice of subgroups (§2.5) then puts all the subgroups of a group in one picture, ordered by containment. Keep \(\Z/12\Z\), \(S_3\), \(D_8\) and \(Q_8\) at hand throughout: compute their centralizers, their cyclic subgroups and their lattices, and the definitions will stop being abstract. Two results are quoted before they are proved: Lagrange's Theorem (subgroup orders divide the group order, <a href="#s3-2">§3.2</a>) and the full story of actions (<a href="#s4-1">§4.1</a>).</p>
</div>`
  });
})();
