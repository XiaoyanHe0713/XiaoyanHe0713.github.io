/* Chapter 7: Introduction to Rings */
(function () {
  'use strict';
  const DF = window.DF;

  DF.chapter({
    id: 'c7', num: 7, title: 'Introduction to Rings', page: 223,
    blurb: 'Number systems in general: units and zero divisors, the standard constructions, ideals as the things you may set to zero, quotient rings, fractions, and the Chinese Remainder Theorem.',
    intro: String.raw`
<p class="lede">A ring is a number system: a set in which you can add, subtract and multiply, with the distributive laws tying the two operations together. The integers are the model. The chapter asks how much of their arithmetic survives in polynomials, matrices, functions and residue classes, and what replaces it when it fails.</p>
<div class="idea" data-label="How to read this chapter">
<p>The chapter runs parallel to Chapters 1 to 3, so keep the dictionary open. A <b>subring</b> is the analogue of a subgroup. An <b>ideal</b> is the analogue of a normal subgroup: it is exactly the kind of subset you are allowed to set equal to zero. A <b>quotient ring</b> \(R/I\) is arithmetic in \(R\) with the elements of \(I\) ignored, just as \(\Z/n\Z\) is arithmetic in \(\Z\) with the multiples of \(n\) ignored. Kernels of ring homomorphisms are ideals, and the isomorphism theorems carry over word for word.</p>
<p>There are three threads. <b>Objects</b> (§7.1, §7.2): the axioms, units and zero divisors, and the families of examples. <b>Maps and quotients</b> (§7.3, §7.4): homomorphisms, ideals, and the central test of the chapter, that an ideal is judged by its quotient. For a commutative ring, \(R/P\) is an integral domain exactly when \(P\) is prime, and \(R/M\) is a field exactly when \(M\) is maximal. <b>Two constructions</b> (§7.5, §7.6): fractions enlarge a ring by forcing chosen elements to be invertible, and the Chinese Remainder Theorem splits a quotient into a product of simpler ones.</p>
<p>Watch the hypotheses. In this book a ring need not be commutative and need not have a \(1\), and a ring homomorphism is not required to send \(1\) to \(1\). Each section states what it assumes. Of every new ring ask two questions: which elements are units, and which are zero divisors?</p>
</div>`
  });
})();
