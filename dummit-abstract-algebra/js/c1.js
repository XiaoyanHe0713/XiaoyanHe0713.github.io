/* Chapter 1: Introduction to Groups */
(function () {
  'use strict';
  const DF = window.DF;

  DF.chapter({
    id: 'c1', num: 1, title: 'Introduction to Groups', page: 16,
    blurb: 'The axioms, and the families of examples the rest of the book keeps returning to: dihedral, symmetric, matrix and quaternion groups, then homomorphisms and actions.',
    intro: String.raw`
<p class="lede">A group is a set of things you can combine and undo. This chapter fixes the axioms, then spends most of its length on examples, because in group theory the examples are the theory's test bench: every later theorem should be tried on \(D_{2n}\), \(S_n\), \(\Z/n\Z\) and \(Q_8\) before you believe you understand it.</p>
<div class="idea" data-label="How to read this chapter">
<p>There are three threads. <b>Objects:</b> what a group is (§1.1) and five families of examples (§1.2 to §1.5). <b>Maps:</b> homomorphisms and isomorphisms (§1.6), which say when two groups are "the same" and how one group can be seen inside or on top of another. <b>Actions:</b> a group moving the points of a set (§1.7), which is where groups come from historically and how most of their structure is discovered in Chapters 4 and 5.</p>
<p>Keep two questions in mind for every example. How do I write down an element so that equal elements look equal (a normal form)? How do I multiply two elements written that way? Presentations such as \(D_{2n} = \gen{r, s \mid r^n = s^2 = 1,\ rs = sr^{-1}}\) and cycle notation in \(S_n\) are both answers to these two questions.</p>
</div>`
  });
})();
