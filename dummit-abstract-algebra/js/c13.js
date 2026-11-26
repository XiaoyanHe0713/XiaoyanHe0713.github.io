/* Chapter 13: Field Theory */
(function () {
  'use strict';
  const DF = window.DF;

  DF.chapter({
    id: 'c13', num: 13, title: 'Field Theory', page: 510,
    blurb: 'Extensions as vector spaces: adjoining roots by computing modulo a polynomial, degrees and towers, straightedge-and-compass impossibility, splitting fields, separability, finite fields and roots of unity.',
    intro: String.raw`
<p class="lede">A field extension \(K/F\) is a field \(K\) with a smaller field \(F\) inside it. The first move is to forget most of what \(K\) is: it is a vector space over \(F\) in which you can also multiply, and its dimension \([K : F]\) is a number you can compute. This chapter builds extensions by adjoining roots of polynomials, measures them by that number, and uses it to settle questions that look as if they have nothing to do with linear algebra.</p>
<div class="idea" data-label="How to read this chapter">
<p>Three ideas carry everything. <b>Build:</b> to adjoin a root of an irreducible \(p(x)\), compute with polynomials modulo \(p(x)\). The field \(F[x]/(p(x))\) contains a root by construction, and you never need to know where the root lives (§13.1). <b>Measure:</b> \([F(\alpha) : F]\) is the degree of the minimal polynomial of \(\alpha\), and degrees multiply in towers, \([L : F] = [L : K][K : F]\) (§13.2). That one fact proves that you cannot double the cube or trisect \(60^\circ\) with straightedge and compass: constructible numbers have degree a power of \(2\), and \(\sqrt[3]{2}\) has degree \(3\) (§13.3). <b>Compare:</b> all roots of an irreducible polynomial are algebraically indistinguishable, because each one generates a copy of the same field \(F[x]/(p(x))\). This makes splitting fields and algebraic closures unique (§13.4), and it is the seed of Galois theory in Chapter 14, where the maps that exchange roots become the object of study.</p>
<p>§13.5 asks when the roots of an irreducible polynomial are distinct (always in characteristic \(0\) and over finite fields) and builds the field \(\F_{p^n}\) for every prime power. §13.6 works out one family completely: the roots of unity.</p>
<p>For every extension you meet, ask two questions. What is a basis over the field below, so that equal elements look equal? What is the minimal polynomial of each generator <em>over the field just below it</em>, not over \(\Q\)? Almost every computation in the chapter answers one of these.</p>
</div>`
  });
})();
