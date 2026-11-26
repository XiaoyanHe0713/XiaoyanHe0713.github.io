/* Chapter 4: Group Actions */
(function () {
  'use strict';
  const DF = window.DF;

  DF.chapter({
    id: 'c4', num: 4, title: 'Group Actions', page: 112,
    blurb: 'Let a group move a set, its own elements, its cosets or its subgroups, and count orbits: Cayley’s Theorem, the class equation, Sylow’s Theorem and the simplicity of the alternating groups.',
    intro: String.raw`
<p class="lede">A group shows its structure when it moves something. This chapter lets a group act on a set, then on its own elements, on the cosets of a subgroup and on its own subgroups, and each time does the same thing: split the set into orbits and count. Cayley's Theorem, the class equation, Sylow's Theorem and the simplicity of \(A_n\) are four outcomes of that one count.</p>
<div class="idea" data-label="How to read this chapter">
<p>There is a single formula, proved in §4.1: <b>the size of an orbit is the index of the stabilizer of any of its points</b>. Everything after that is a choice of what to act on.</p>
<ul>
<li><b>§4.2, left multiplication on the cosets of \(H\).</b> One orbit, stabilizer \(H\), kernel the largest normal subgroup inside \(H\). This manufactures homomorphisms \(G \to S_n\) and, from them, normal subgroups.</li>
<li><b>§4.3, conjugation on the elements of \(G\).</b> Orbits are conjugacy classes, stabilizers are centralizers, fixed points are the center. Adding up orbit sizes is the class equation.</li>
<li><b>§4.4, conjugation on a normal subgroup \(H\).</b> The permutations it produces respect the multiplication of \(H\), so they land in the much smaller group \(\Aut(H)\).</li>
<li><b>§4.5, conjugation on the Sylow \(p\)-subgroups.</b> One orbit again, stabilizer a normalizer, and a count modulo \(p\).</li>
<li><b>§4.6</b> uses all of it to show \(A_n\) has no normal subgroups for \(n \ge 5\).</li>
</ul>
<p>For every action ask four questions: what is the set, what are the orbits, what is the stabilizer of a point, what is the kernel? And keep one trick ready: when a group of order \(p^k\) acts on a finite set, every orbit has size \(1\) or a multiple of \(p\), so the size of the set is congruent modulo \(p\) to the number of fixed points. That congruence proves that \(p\)-groups have nontrivial centers and it proves Sylow's Theorem.</p>
</div>`
  });
})();
