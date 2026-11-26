/* Chapter 3: Quotient Groups and Homomorphisms */
(function () {
  'use strict';
  const DF = window.DF;

  DF.chapter({
    id: 'c3', num: 3, title: 'Quotient Groups and Homomorphisms', page: 73,
    blurb: 'Collapsing a normal subgroup to a point: cosets, quotient groups, Lagrange’s Theorem, the Isomorphism Theorems, composition series, and the alternating group.',
    intro: String.raw`
<p class="lede">A subgroup keeps some of the elements of a group. A quotient keeps all of them but stops telling some of them apart: it sorts \(G\) into equal blocks and multiplies the blocks. This chapter finds exactly which blockings can be multiplied (the cosets of a <b>normal</b> subgroup), shows that this is the same thing as a homomorphism seen from the side of its domain, and then uses quotients to count, to compare groups, and to break a finite group into simple pieces.</p>
<div class="idea" data-label="How to read this chapter">
<p>One picture runs through all five sections. A homomorphism \(\varphi : G \to H\) stacks the elements of \(G\) in columns, the <b>fibers</b>, one over each element of its image. The column over the identity is the kernel \(K\), every other column is a translate \(gK\), and multiplying columns is multiplying in the image.</p>
<p><a href="#s3-1">§3.1</a> builds this picture and finds the condition, normality, under which a subgroup \(N\) can play the role of \(K\); the group of columns is \(G/N\). <a href="#s3-2">§3.2</a> counts columns: that is Lagrange's Theorem. <a href="#s3-3">§3.3</a> gives the four Isomorphism Theorems, each one saying that two ways of collapsing produce the same group. <a href="#s3-4">§3.4</a> collapses repeatedly until the pieces are simple groups, and the Jordan–Hölder Theorem says the pieces depend only on \(G\). <a href="#s3-5">§3.5</a> constructs the most important quotient of order \(2\): the sign map \(S_n \to \{\pm 1\}\), whose kernel is the alternating group \(A_n\).</p>
<p>Keep two habits. An element of \(G/N\) is a <em>set</em> \(gN\), and \(g\) is only a name for it; whenever a rule on cosets is written with representatives, ask whether another name gives the same answer. And normality describes how \(N\) sits inside \(G\), not \(N\) by itself: always say "normal in what".</p>
</div>`
  });
})();
