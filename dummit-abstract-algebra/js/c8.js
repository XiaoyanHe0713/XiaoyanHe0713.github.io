/* Chapter 8: Euclidean Domains, Principal Ideal Domains, and Unique Factorization Domains */
(function () {
  'use strict';
  const DF = window.DF;

  DF.chapter({
    id: 'c8', num: 8, title: 'Euclidean Domains, Principal Ideal Domains, and Unique Factorization Domains', page: 270,
    blurb: 'Three ways a ring can behave like the integers (division with remainder, principal ideals, unique factorization) and the strict chain that links them.',
    intro: String.raw`
<p class="lede">The integers have three good habits. You can divide with a remainder; every ideal is the set of multiples of one number; every number factors into primes in only one way. This chapter turns each habit into a definition and asks how they depend on one another. The answer is a chain: a division algorithm forces every ideal to be principal, and principal ideals force unique factorization, but neither implication can be reversed.</p>
<div class="idea" data-label="How to read this chapter">
<p>Each section is one rung. <b>§8.1:</b> a <em>Euclidean Domain</em> has a size function for which remainders shrink; the Euclidean Algorithm then computes greatest common divisors and writes them as \(ax + by\). <b>§8.2:</b> a <em>Principal Ideal Domain</em> keeps only the consequence "every ideal is \((d)\)"; gcds still exist and are still linear combinations, but there may be no algorithm that finds them. <b>§8.3:</b> a <em>Unique Factorization Domain</em> keeps only the factorization; gcds still exist, but they need no longer be linear combinations.</p>
<p>Two habits of mind carry the chapter. First, translate divisibility into ideals: \(b \mid a\) means \((a) \subseteq (b)\), so <em>to divide is to contain</em>. Second, keep <b>irreducible</b> (cannot be factored) apart from <b>prime</b> (\(p \mid ab\) forces \(p \mid a\) or \(p \mid b\)). In \(\Z\) these describe the same numbers. In \(\Z[\sqrt{-5}]\) they do not, and that one difference is what destroys unique factorization. Every proof that a ring is a UFD is, at bottom, a proof that its irreducibles are prime.</p>
<p>All rings in this chapter are commutative, and every inclusion in the chain below is strict. Learn the four witnesses together with the one-line reason each fails the stronger property.</p>
</div>
<div class="scroll-x"><table class="tbl">
<tr><th>Class of rings</th><th>What it guarantees</th><th>A ring here that is not in the row above</th><th>Why it fails the row above</th></tr>
<tr><td>Fields</td><td>Exact division: every nonzero element is a unit.</td><td></td><td></td></tr>
<tr><td>Euclidean Domains</td><td>Division with a remainder of smaller norm; an algorithm for gcds.</td><td>\(\Z\)</td><td>\(2\) has no inverse.</td></tr>
<tr><td>Principal Ideal Domains</td><td>Every ideal is \((d)\); a gcd of \(a, b\) has the form \(ax + by\).</td><td>\(\Z\big[\tfrac{1 + \sqrt{-19}}{2}\big]\)</td><td>The only units are \(\pm 1\), and no nonunit \(u\) leaves every element congruent to \(0\) or \(\pm 1\) mod \(u\) (§8.1). It is a PID by a Dedekind–Hasse norm (§8.2).</td></tr>
<tr><td>Unique Factorization Domains</td><td>Unique factorization into irreducibles; gcds exist.</td><td>\(\Z[x]\)</td><td>The ideal \((2, x)\) is not principal. (That \(\Z[x]\) is a UFD is proved in Chapter 9.)</td></tr>
<tr><td>Integral domains</td><td>Cancellation only.</td><td>\(\Z[\sqrt{-5}]\)</td><td>\(6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})\); the element \(3\) is irreducible but not prime.</td></tr>
</table></div>`
  });
})();
