/* §8.3 Unique Factorization Domains (U.F.D.s) */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c8', {
    id: 's8-3', num: '8.3', title: 'Unique Factorization Domains (U.F.D.s)', page: 283,
    blurb: 'Irreducible versus prime, why every PID is a UFD, the failure in Z[√−5], Gaussian primes and sums of two squares.',
    html: String.raw`
<p class="lede">A Unique Factorization Domain is an integral domain in which every nonzero nonunit is a product of irreducible elements in exactly one way, up to order and unit factors. This section pins down what "prime" has to mean for that to be true, proves that every PID is a UFD (the Fundamental Theorem of Arithmetic is the case \(\Z\)), and then uses unique factorization in \(\Z[i]\) to decide which integers are sums of two squares.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: two meanings of prime that the integers cannot tell apart">
<p>In school a prime is a number you cannot factor. There is a second property, used every time you say "\(p\) divides a product, so it divides one of the factors". In a general ring these are different properties, and they get different names.</p>
<ul>
<li><b>Irreducible</b>: an atom. \(r = ab\) forces \(a\) or \(b\) to be a unit. This is what you need to <em>produce</em> a factorization: keep splitting until only atoms are left.</li>
<li><b>Prime</b>: \(p \mid ab\) forces \(p \mid a\) or \(p \mid b\). This is what you need to <em>compare</em> two factorizations: a prime factor on one side must reappear on the other.</li>
</ul>
<p>Prime always implies irreducible. The converse is the crux of the chapter: in a domain where factorizations into irreducibles exist, they are unique exactly when every irreducible is prime. (Proposition 12 is one direction; the uniqueness half of the proof of Theorem 14 is the other.) In \(\Z[\sqrt{-5}]\) there are irreducibles that are not prime, and unique factorization fails.</p>
</div>

<h2>Irreducibles, primes and associates</h2>
<div class="def" data-label="Definition: irreducible, prime, associate">
<p>Let \(R\) be an integral domain.</p>
<ol>
<li>A nonzero nonunit \(r \in R\) is <b>irreducible</b> if whenever \(r = ab\) with \(a, b \in R\), at least one of \(a, b\) is a unit. Otherwise \(r\) is <b>reducible</b>.</li>
<li>A nonzero \(p \in R\) is <b>prime</b> if the ideal \((p)\) is a prime ideal: \(p\) is not a unit, and \(p \mid ab\) implies \(p \mid a\) or \(p \mid b\).</li>
<li>\(a\) and \(b\) are <b>associate</b> if \(a = ub\) for some unit \(u\) of \(R\).</li>
</ol>
</div>
<div class="thm" data-label="Proposition 10">
<p>In an integral domain a prime element is always irreducible.</p>
</div>
<div class="idea" data-label="Why it is true, and why the converse needs help">
<p>If \(p\) is prime and \(p = ab\), then \(p\) divides \(a\) or \(b\), say \(a = pr\). Then \(p = prb\), and cancelling \(p\) gives \(rb = 1\), so \(b\) is a unit.</p>
<p>Now try the converse: \(p\) irreducible, \(p \mid ab\), and you want \(p \mid a\) or \(p \mid b\). Irreducibility speaks only about factorizations <em>of \(p\)</em>. It says nothing about how \(p\) sits inside a product of other elements, so some extra structure has to bridge the gap. In a PID the bridge is the ideal \((p, a)\). If \(p \nmid a\), then \((p, a) = (1)\): a generator \(d\) divides \(p\), so it is a unit or an associate of \(p\), and an associate of \(p\) would divide \(a\). So \(1 = px + ay\), and \(b = pbx + aby\) is divisible by \(p\). This is Euclid's own argument, and it needs \(1\) to be a linear combination of \(p\) and \(a\).</p>
</div>
<div class="eg" data-label="Example: irreducibles that are not prime">
<p>In \(R = \Z[\sqrt{-5}]\) use the norm \(N(a + b\sqrt{-5}) = a^2 + 5b^2\). It is multiplicative, the units are the elements of norm \(1\), namely \(\pm 1\), and <em>no element has norm \(2\) or \(3\)</em>. The elements \(2,\ 3,\ 1 + \sqrt{-5},\ 1 - \sqrt{-5}\) have norms \(4, 9, 6, 6\), so a proper factor of any of them would have norm \(2\) or \(3\). All four are irreducible, and no two are associates. Yet
\[ 6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5}). \]
So \(2\) divides the product \((1 + \sqrt{-5})(1 - \sqrt{-5})\) but neither factor, since \((1 \pm \sqrt{-5})/2 \notin R\). The element \(2\) is irreducible and not prime. The book's version uses \(3\): \(3\) divides \((2 + \sqrt{-5})(2 - \sqrt{-5}) = 9\) and neither factor.</p>
</div>
<div class="idea" data-label="What goes wrong, seen through ideals">
<p>The ideal \((3)\) of \(\Z[\sqrt{-5}]\) is not prime, but it factors: \((3) = P_3 P_3'\) with \(P_3 = (3, 1 + \sqrt{-5})\) and \(P_3' = (3, 1 - \sqrt{-5})\), both prime ideals and neither principal. With \(P_2 = (2, 1 + \sqrt{-5})\) one finds
\[ \begin{aligned} & (6) = P_2^2\, P_3\, P_3', \qquad (2) = P_2^2, \qquad (3) = P_3 P_3', \\ & (1 + \sqrt{-5}) = P_2 P_3, \qquad (1 - \sqrt{-5}) = P_2 P_3' . \end{aligned} \]
The two factorizations of \(6\) are two ways of grouping the same four prime ideals into principal products. The true atoms of this ring are ideals with no single generator, so the elements cannot see them. In a PID every ideal is an element and this cannot happen. That is the reason to expect Theorem 14.</p>
</div>

<h2>Unique factorization, and which rings have it</h2>
<div class="def" data-label="Definition: Unique Factorization Domain">
<p>A <b>Unique Factorization Domain</b> (U.F.D.) is an integral domain \(R\) in which every nonzero element \(r\) that is not a unit has two properties:</p>
<ol>
<li>\(r\) is a finite product of irreducibles \(p_i\) of \(R\) (not necessarily distinct): \(r = p_1 p_2 \cdots p_n\);</li>
<li>this decomposition is <b>unique up to associates</b>: if \(r = q_1 q_2 \cdots q_m\) is another factorization into irreducibles, then \(m = n\) and the factors can be renumbered so that \(p_i\) is associate to \(q_i\) for \(i = 1, \dots, n\).</li>
</ol>
</div>
<div class="thm" data-label="Propositions 11 and 12">
<p>In a Principal Ideal Domain, and more generally in a Unique Factorization Domain, a nonzero element is prime if and only if it is irreducible.</p>
</div>
<div class="thm" data-label="Theorem 14">
<p>Every Principal Ideal Domain is a Unique Factorization Domain. In particular, every Euclidean Domain is a Unique Factorization Domain.</p>
</div>
<div class="idea" data-label="Why it is true: two separate arguments">
<p><b>Existence: splitting must stop.</b> If \(r\) is not irreducible, split it as \(r = r_1 r_2\) with neither factor a unit, and keep splitting the factors. In \(\Z\) this stops because absolute values drop. A PID has no notion of size, but each split moves to a strictly larger ideal: \((r) \subsetneq (r_1)\). An endless run of splits would give an endless strictly increasing chain of ideals \(I_1 \subsetneq I_2 \subsetneq \cdots\). The union of such a chain is an ideal, so it is \((a)\) for a single element \(a\). That \(a\) already lies in some \(I_n\), and then the chain cannot grow past \(I_n\). A single generator cannot be approached gradually.</p>
<p><b>Uniqueness: primes can be matched.</b> Given \(p_1 \cdots p_n = q_1 \cdots q_m\), the irreducible \(p_1\) is prime by Proposition 11, so it divides some \(q_j\). Since \(q_j\) is irreducible, \(p_1\) and \(q_j\) are associates. Cancel them and repeat.</p>
</div>
<div class="warn" data-label="Pitfall: arguing in a circle">
<p>"In a PID irreducibles are prime, because a PID is a UFD and in a UFD irreducibles are prime" is circular. The proof that a PID is a UFD uses Proposition 11 for its uniqueness half. Proposition 11 has to be proved directly from principal ideals (an irreducible generates a maximal ideal), and it is.</p>
</div>
<p>Corollary 15 is the case \(\Z\), the <b>Fundamental Theorem of Arithmetic</b>. Corollary 16 uses the number of irreducible factors as a norm and finishes <a href="#s8-2/i-proposition-9">Proposition 9</a>. And in any UFD a gcd can be read off from factorizations by taking the smaller exponent at each prime (Proposition 13). That gives a clean way to tell the three classes of the chapter apart:</p>
<div class="scroll-x"><table class="tbl">
<tr><th>In a</th><th>a gcd of two elements</th><th>is a linear combination?</th><th>is found by</th></tr>
<tr><td>UFD</td><td>exists (Proposition 13)</td><td>not always: \(\gcd(2, x) = 1\) in \(\Z[x]\), but \(1 \ne 2p + xq\)</td><td>factoring both elements</td></tr>
<tr><td>PID</td><td>exists and generates \((a, b)\)</td><td>yes: \(d = ax + by\)</td><td>no general method</td></tr>
<tr><td>Euclidean Domain</td><td>exists and generates \((a, b)\)</td><td>yes: \(d = ax + by\)</td><td>the Euclidean Algorithm, with no factoring</td></tr>
</table></div>

<h2>Gaussian integers and sums of two squares</h2>
<div class="idea" data-label="A sum of two squares is a norm">
<p>\(A^2 + B^2 = (A + Bi)(A - Bi) = N(A + Bi)\). So "which integers are sums of two squares?" is the question "which integers are norms of Gaussian integers?" The norm is multiplicative and \(\Z[i]\) is a UFD (it is Euclidean), so it is enough to know the norms of the irreducibles. Those are found by asking how each ordinary prime \(p\) factors in \(\Z[i]\). Since \(N(p) = p^2\), either \(p\) stays irreducible, or \(p = \pi\pi'\) with \(N(\pi) = N(\pi') = p\), and the second happens exactly when \(p = a^2 + b^2\).</p>
</div>
<div class="thm" data-label="Lemma 17 and Proposition 18 (Fermat’s theorem on sums of squares)">
<p>A prime \(p \in \Z\) divides an integer of the form \(n^2 + 1\) if and only if \(p = 2\) or \(p \equiv 1 \pmod 4\). Consequently:</p>
<ol>
<li>A prime \(p\) is a sum of two integer squares, \(p = a^2 + b^2\), if and only if \(p = 2\) or \(p \equiv 1 \pmod 4\). Except for interchanging \(a\) and \(b\) or changing their signs, the representation is unique.</li>
<li>The irreducible elements of \(\Z[i]\) are, up to units: \(1 + i\) (norm \(2\)); the primes \(p \in \Z\) with \(p \equiv 3 \pmod 4\) (norm \(p^2\)); and \(a + bi\), \(a - bi\), the distinct irreducible factors of \(p = a^2 + b^2\), for the primes \(p \equiv 1 \pmod 4\) (norm \(p\)).</li>
</ol>
</div>
<div class="scroll-x"><table class="tbl">
<tr><th>Ordinary prime</th><th>In the Gaussian integers it is</th><th>Examples</th></tr>
<tr><td>\(p = 2\)</td><td>a unit times the square of one irreducible</td><td>\(2 = -i(1 + i)^2\)</td></tr>
<tr><td>\(p \equiv 1 \pmod 4\)</td><td>a product of two irreducibles that are not associates</td><td>\(5 = (2 + i)(2 - i)\), \(13 = (3 + 2i)(3 - 2i)\)</td></tr>
<tr><td>\(p \equiv 3 \pmod 4\)</td><td>still irreducible</td><td>\(3,\ 7,\ 11,\ 19\)</td></tr>
</table></div>
<div class="idea" data-label="Why it is true: fail the prime test">
<p><b>\(p \equiv 3 \pmod 4\).</b> Squares are \(0\) or \(1\) modulo \(4\), so \(a^2 + b^2\) is never \(3\) modulo \(4\). No Gaussian integer has norm \(p\), so \(p\) cannot factor.</p>
<p><b>\(p \equiv 1 \pmod 4\).</b> The abelian group \((\Z/p\Z)^\times\) has order \(p - 1\) divisible by \(4\), so it has a subgroup of order \(4\). Its only element of order \(2\) is \(-1\), so that subgroup is not the Klein 4-group and must be cyclic; let \(n\) generate it. Then \(n^2\) has order \(2\), so \(n^2 = -1\) in \(\Z/p\Z\), that is, \(p \mid n^2 + 1\). Now move to \(\Z[i]\), where \(n^2 + 1 = (n + i)(n - i)\). The integer \(p\) divides this product but neither factor, since \((n \pm i)/p\) is not a Gaussian integer. So \(p\) is not prime in \(\Z[i]\). In a UFD that means \(p\) is not irreducible, so \(p = \pi\pi'\) with both norms equal to \(p\), and \(p = a^2 + b^2\).</p>
<p>This is the distinction between irreducible and prime used as a tool: to show that \(p\) factors, show that it fails the <em>prime</em> property.</p>
</div>
<div class="thm" data-label="Corollary 19">
<p>Let \(n\) be a positive integer and write \(n = 2^k p_1^{a_1} \cdots p_r^{a_r} q_1^{b_1} \cdots q_s^{b_s}\), where the \(p_i\) are distinct primes congruent to \(1\) modulo \(4\) and the \(q_j\) are distinct primes congruent to \(3\) modulo \(4\). Then \(n = A^2 + B^2\) with \(A, B \in \Z\) if and only if each \(b_j\) is even. In that case the number of representations of \(n\) as a sum of two squares is \(4(a_1 + 1)(a_2 + 1) \cdots (a_r + 1)\).</p>
</div>
<div class="eg" data-label="Example: 493">
<p>\(493 = 17 \cdot 29\), and both primes are \(1\) modulo \(4\): \(17 = (4 + i)(4 - i)\), \(29 = (5 + 2i)(5 - 2i)\). A Gaussian integer of norm \(493\) must take one factor from each pair:
\[ (4 + i)(5 + 2i) = 18 + 13i, \qquad (4 + i)(5 - 2i) = 22 - 3i, \]
and the two conjugates of these. So \(493 = 18^2 + 13^2 = 22^2 + 3^2\). The count is \(4 \cdot 2 \cdot 2 = 16\): pairs \((A, B)\) are counted with order and signs, and each of the two essentially different ways gives \(8\) of them.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="gauss-primes"></div>
<p>Try \(8 + i\) and \(7 + 4i\). Both have norm \(65 = 5 \cdot 13\); they differ in which of the two conjugate factors of \(13\) they contain, and that choice is exactly what Corollary 19 counts.</p>

<h2>The chain, complete</h2>
<svg class="fig" viewBox="0 0 420 220" style="max-width:460px" role="img" aria-label="Nested classes of rings: fields inside Euclidean domains inside principal ideal domains inside unique factorization domains inside integral domains, each band labeled with a ring that lies in it but not in the next class inward">
<rect x="4" y="4" width="412" height="212" rx="8" class="fn sm" stroke-width="1.4"/>
<rect x="16" y="40" width="388" height="168" rx="7" class="fn sm" stroke-width="1.4"/>
<rect x="28" y="76" width="364" height="124" rx="6" class="fn sm" stroke-width="1.4"/>
<rect x="40" y="112" width="340" height="80" rx="5" class="fn sm" stroke-width="1.4"/>
<rect x="52" y="148" width="316" height="36" rx="4" class="fn sa" stroke-width="1.4"/>
<text x="16" y="27" font-size="14">Integral domains</text>
<text x="404" y="27" text-anchor="end" font-size="14" class="fa">ℤ[√−5]</text>
<text x="28" y="63" font-size="14">UFDs</text>
<text x="392" y="63" text-anchor="end" font-size="14" class="fa">ℤ[x]</text>
<text x="40" y="99" font-size="14">PIDs</text>
<text x="380" y="99" text-anchor="end" font-size="14" class="fa">ℤ[(1+√−19)/2]</text>
<text x="52" y="135" font-size="14">Euclidean domains</text>
<text x="368" y="135" text-anchor="end" font-size="14" class="fa">ℤ, F[x], ℤ[i]</text>
<text x="64" y="171" font-size="14">Fields</text>
<text x="356" y="171" text-anchor="end" font-size="14" class="fa">ℚ, ℝ, ℂ</text>
</svg>
<p>Each band names a ring that lies in that class and not in the next one inward. Moving inward you gain, in order: unique factorization (irreducibles are prime), a single generator for every ideal (gcds become linear combinations), a division algorithm (gcds become computable), and finally exact division.</p>

<h2>Check yourself</h2>
<details class="ex"><summary>Factor \(30\) into irreducibles in \(\Z[i]\).</summary><div class="sol">
<p>Factor in \(\Z\) first, then treat each prime: \(2 = -i(1 + i)^2\), \(3\) stays irreducible because \(3 \equiv 3 \pmod 4\), and \(5 = (2 + i)(2 - i)\). So \(30 = -i\,(1 + i)^2 \cdot 3 \cdot (2 + i)(2 - i)\). As a check, the norms multiply to \(2^2 \cdot 9 \cdot 5 \cdot 5 = 900 = N(30)\).</p>
</div></details>
<details class="ex"><summary>\(5 = (2 + i)(2 - i) = (1 + 2i)(1 - 2i)\). Does this contradict unique factorization in \(\Z[i]\)?</summary><div class="sol">
<p>No. \(1 + 2i = i(2 - i)\) and \(1 - 2i = -i(2 + i)\), so the second factorization is the first with the factors swapped and multiplied by the units \(i\) and \(-i\). Uniqueness is only up to order and associates. Note that \(2 + i\) and \(1 + 2i\) are <em>not</em> associates: the associates of \(2 + i\) are \(2 + i,\ -2 - i,\ -1 + 2i,\ 1 - 2i\).</p>
</div></details>
<details class="ex"><summary>Which of \(45\), \(75\), \(441\) are sums of two squares, and in how many ways?</summary><div class="sol">
<p>\(45 = 3^2 \cdot 5\): the prime \(3\) occurs to an even power, so yes, in \(4(1 + 1) = 8\) ways, namely \((\pm 6, \pm 3)\) and \((\pm 3, \pm 6)\). \(75 = 3 \cdot 5^2\): the exponent of \(3\) is odd, so no. \(441 = 3^2 \cdot 7^2\): yes, but there are no primes congruent to \(1\) modulo \(4\), so the count is \(4\): only \((\pm 21, 0)\) and \((0, \pm 21)\).</p>
</div></details>
<details class="ex"><summary>In \(\Z[2i]\), \(4 = 2 \cdot 2 = (-2i)(2i)\) shows unique factorization fails. Why is this not a problem in \(\Z[i]\)?</summary><div class="sol">
<p>In \(\Z[i]\) the element \(i\) is a unit, so \(2i\) and \(2\) are associates and the two factorizations are the same. (They are not even factorizations into irreducibles there, since \(2 = -i(1 + i)^2\).) In \(\Z[2i]\) the only units are \(\pm 1\), so \(2\) and \(2i\) are different irreducibles. "Irreducible", "associate" and "UFD" all depend on which ring you are in, and a subring of a UFD need not be a UFD.</p>
</div></details>
<details class="ex"><summary>An element of \(\Z[i]\) has prime norm. Why is it irreducible? Is the converse true?</summary><div class="sol">
<p>If \(N(\alpha) = p\) and \(\alpha = \beta\gamma\), then \(p = N(\beta)N(\gamma)\) in the positive integers, so one factor has norm \(1\) and is a unit. The converse is false: \(3\) is irreducible in \(\Z[i]\) and has norm \(9\). The irreducibles are exactly the elements of prime norm together with the associates of the primes \(p \equiv 3 \pmod 4\), whose norm is \(p^2\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>Irreducible means "has no proper factorization"; prime means "divides a factor of any product it divides". Prime implies irreducible, and a domain with factorizations is a UFD exactly when the converse holds. PID implies UFD: ascending chains of ideals stop (existence), and irreducibles generate maximal ideals, hence are prime (uniqueness). In \(\Z[i]\): \(2 = -i(1 + i)^2\), primes \(p \equiv 1 \pmod 4\) split as \((a + bi)(a - bi)\), primes \(p \equiv 3 \pmod 4\) stay irreducible; so \(n\) is a sum of two squares exactly when each prime \(q \equiv 3 \pmod 4\) divides \(n\) to an even power.</p>
</div>`
  });

  DF.detail('s8-3', [
    { k: 'def', t: 'Irreducible, reducible, prime, associate', h: String.raw`
<p>Let \(R\) be an integral domain.</p>
<p>(1) Suppose \(r \in R\) is nonzero and is not a unit. Then \(r\) is called <b>irreducible</b> in \(R\) if whenever \(r = ab\) with \(a, b \in R\), at least one of \(a\) or \(b\) must be a unit in \(R\). Otherwise \(r\) is said to be <b>reducible</b>.</p>
<p>(2) The nonzero element \(p \in R\) is called <b>prime</b> in \(R\) if the ideal \((p)\) generated by \(p\) is a prime ideal. In other words, a nonzero element \(p\) is a prime if it is not a unit and whenever \(p \mid ab\) for any \(a, b \in R\), then either \(p \mid a\) or \(p \mid b\).</p>
<p>(3) Two elements \(a\) and \(b\) of \(R\) differing by a unit are said to be <b>associate</b> in \(R\) (i.e. \(a = ub\) for some unit \(u\) in \(R\)).</p>
<p>By <a href="#s8-1/i-proposition-3">Proposition 3</a>, \(a\) and \(b\) are associate exactly when \((a) = (b)\).</p>` },
    { k: 'prop', n: 'Proposition 10', t: 'Prime elements are irreducible', h: String.raw`
<p>In an integral domain a prime element is always irreducible.</p>`, pl: 'Proof', p: String.raw`
<p>Suppose \((p)\) is a nonzero prime ideal and \(p = ab\). Then \(ab = p \in (p)\), so by the definition of prime ideal one of \(a\) or \(b\), say \(a\), is in \((p)\). Thus \(a = pr\) for some \(r\). This implies \(p = ab = prb\), so \(rb = 1\) (cancel \(p \ne 0\) in the integral domain) and \(b\) is a unit. This shows that \(p\) is irreducible.</p>` },
    { k: 'ex', t: String.raw`An irreducible that is not prime: \(3\) in \(\Z[\sqrt{-5}]\)`, h: String.raw`
<p>It is not true in general that an irreducible element is prime. In the quadratic integer ring \(R = \Z[\sqrt{-5}]\) the element \(3\) is irreducible, but \(3\) is not prime: \((2 + \sqrt{-5})(2 - \sqrt{-5}) = 3^2\) is divisible by \(3\), while neither \(2 + \sqrt{-5}\) nor \(2 - \sqrt{-5}\) is divisible by \(3\) in \(R\).</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Irreducible.</span> With \(N(a + b\sqrt{-5}) = a^2 + 5b^2\), a factorization \(3 = \alpha\beta\) gives \(9 = N(\alpha)N(\beta)\). No element has norm \(3\), so one factor has norm \(1\) and is \(\pm 1\). (This is the computation of §8.1.)</p>
<p><span class="step">Not prime.</span> If \(2 \pm \sqrt{-5} = 3(a + b\sqrt{-5})\) with \(a, b \in \Z\), then \(3a = 2\), which is impossible.</p>` },
    { k: 'prop', n: 'Proposition 11', t: 'In a P.I.D., prime is the same as irreducible', h: String.raw`
<p>In a Principal Ideal Domain a nonzero element is a prime if and only if it is irreducible.</p>
<p>In particular the two notions coincide in \(\Z\) and in \(F[x]\), where \(F\) is a field.</p>`, pl: 'Proof', p: String.raw`
<p>Prime implies irreducible by Proposition 10. Conversely, let \(p\) be irreducible; we show that \((p)\) is a prime ideal. If \(M\) is any ideal containing \((p)\), then \(M = (m)\) is principal. Since \(p \in (m)\), \(p = rm\) for some \(r\). As \(p\) is irreducible, either \(r\) or \(m\) is a unit. This means either \((p) = (m)\) or \((m) = (1)\), respectively. Thus the only ideals containing \((p)\) are \((p)\) and \((1)\), i.e. \((p)\) is a maximal ideal (it is proper because \(p\) is not a unit). Since maximal ideals are prime ideals (<a href="#s7-4/i-corollary-14">Corollary 14 of §7.4</a>), \(p\) is prime.</p>` },
    { k: 'ex', t: String.raw`Another proof that \(\Z[\sqrt{-5}]\) is not a P.I.D.`, h: String.raw`
<p>Proposition 11 gives another proof that the quadratic integer ring \(\Z[\sqrt{-5}]\) is not a P.I.D., since \(3\) is irreducible but not prime in this ring.</p>` },
    { k: 'rem', t: String.raw`The model: factorization in \(\Z\)`, h: String.raw`
<p>The irreducible elements of \(\Z\) are the prime numbers and their negatives, and two integers \(a\) and \(b\) are associates if and only if \(a = \pm b\).</p>
<p>Any integer \(n\) (not \(0, \pm 1\)) can be written as a product of primes as follows. If \(n\) is not itself prime, write \(n = n_1 n_2\) with neither factor \(\pm 1\). Both \(n_1\) and \(n_2\) are smaller in absolute value than \(n\). If one of them is not prime, factor it again. Since integers cannot decrease in absolute value indefinitely, the process stops with only prime factors. For example \(2210 = 2 \cdot 1105 = 2 \cdot 5 \cdot 221 = 2 \cdot 5 \cdot 13 \cdot 17\), and similarly \(1131 = 3 \cdot 13 \cdot 29\).</p>
<p>This decomposition is moreover <em>unique</em>: two prime factorizations of the same positive integer differ only in the order of the positive prime factors. (The restriction to positive integers and positive primes is there so that \((3)(5)\) and \((-3)(-5)\) are not counted as different factorizations of \(15\).)</p>` },
    { k: 'def', t: 'Unique Factorization Domain (U.F.D.)', h: String.raw`
<p>A <b>Unique Factorization Domain</b> (U.F.D.) is an integral domain \(R\) in which every nonzero element \(r \in R\) which is not a unit has the following two properties:</p>
<ol>
<li>\(r\) can be written as a finite product of irreducibles \(p_i\) of \(R\) (not necessarily distinct): \(r = p_1 p_2 \cdots p_n\), and</li>
<li>the decomposition in (i) is <b>unique up to associates</b>: namely, if \(r = q_1 q_2 \cdots q_m\) is another factorization of \(r\) into irreducibles, then \(m = n\) and there is some renumbering of the factors so that \(p_i\) is associate to \(q_i\) for \(i = 1, 2, \dots, n\).</li>
</ol>` },
    { k: 'ex', t: String.raw`Examples (1) to (3): fields, P.I.D.s, and \(R[x]\)`, h: String.raw`
<p>(1) A field \(F\) is trivially a Unique Factorization Domain: every nonzero element is a unit, so there are no elements for which properties (i) and (ii) must be verified.</p>
<p>(2) Every Principal Ideal Domain is a Unique Factorization Domain (Theorem 14 below). In particular \(\Z\) and \(F[x]\), for \(F\) a field, are both U.F.D.s.</p>
<p>(3) The ring \(R[x]\) of polynomials is a Unique Factorization Domain whenever \(R\) itself is one (proved in Chapter 9). This is in contrast to the properties of being a P.I.D. or a Euclidean Domain, which do not carry over from \(R\) to \(R[x]\). Together with (2) it shows that \(\Z[x]\) is a Unique Factorization Domain.</p>` },
    { k: 'ex', t: String.raw`Example (4): \(\Z[2i]\) is not a U.F.D.`, h: String.raw`
<p>The subring \(R = \Z[2i] = \{a + 2bi \mid a, b \in \Z\}\) of the Gaussian integers is an integral domain but not a Unique Factorization Domain. The elements \(2\) and \(2i\) are irreducibles which are not associates in \(R\), since \(i \notin R\), and
\[ 4 = 2 \cdot 2 = (-2i) \cdot (2i) \]
has two distinct factorizations in \(R\).</p>
<p>One may also check directly that \(2i\) is irreducible but not prime in \(R\), since \(R/(2i) \cong \Z/4\Z\). In the larger ring \(\Z[i]\), which is a U.F.D., \(2\) and \(2i\) <em>are</em> associates, since \(i\) is a unit there. (A slightly different proof that \(\Z[2i]\) is not a U.F.D. is given at the end of §9.3.)</p>`, pl: 'Proof', p: String.raw`
<p>The norm \(N(a + 2bi) = a^2 + 4b^2\) is multiplicative. An element of \(R\) of norm \(1\) is \(\pm 1\), so these are the only units, and no element of \(R\) has norm \(2\). Since \(N(2) = N(2i) = 4\), a factorization of \(2\) or \(2i\) into two nonunits would need two factors of norm \(2\). Hence both are irreducible. They are not associates because \(2i \ne \pm 2\).</p>
<p>For the quotient: \(2i(a + 2bi) = -4b + 2ai\), so \((2i)\) consists of the elements \(c + 2di\) with \(c \equiv 0 \pmod 4\). The map \(a + 2bi \mapsto a \bmod 4\) is a surjective ring homomorphism \(R \to \Z/4\Z\) with exactly this kernel. As \(\Z/4\Z\) is not an integral domain, \((2i)\) is not a prime ideal.</p>` },
    { k: 'ex', t: String.raw`Example (5): \(\Z[\sqrt{-5}]\), where ideals factor uniquely and elements do not`, h: String.raw`
<p>The quadratic integer ring \(\Z[\sqrt{-5}]\) is another integral domain that is not a Unique Factorization Domain, since
\[ 6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5}) \]
gives two distinct factorizations of \(6\) into irreducibles.</p>
<p>The principal ideal \((6)\) can be written as a product of four nonprincipal prime ideals, \((6) = P_2^2 P_3 P_3'\), and the two factorizations of the element \(6\) arise from two rearrangements of this product into products of principal ideals: the product of \(P_2^2 = (2)\) with \(P_3 P_3' = (3)\), and the product of \(P_2 P_3 = (1 + \sqrt{-5})\) with \(P_2 P_3' = (1 - \sqrt{-5})\) (Exercise 8). Here one may take \(P_2 = (2, 1 + \sqrt{-5})\), \(P_3 = (3, 1 + \sqrt{-5})\), \(P_3' = (3, 1 - \sqrt{-5})\).</p>
<p>While the <em>elements</em> of a quadratic integer ring \(\mathcal{O}\) need not have unique factorization, it is a theorem (Corollary 16.16) that every <em>ideal</em> in \(\mathcal{O}\) can be written uniquely as a product of prime ideals. This holds in general for rings of integers of algebraic number fields and leads to the notion of a Dedekind Domain (Chapter 16). The failure of unique factorization for elements of such rings is what originally led to the definition of an ideal: the unique decomposition into prime ideals gave these objects the "ideal" behavior the elements lacked.</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">The elements.</span> With \(N(a + b\sqrt{-5}) = a^2 + 5b^2\), the four factors have norms \(4, 9, 6, 6\), and no element has norm \(2\) or \(3\). So each is irreducible. The units are \(\pm 1\), so \(2\) is associate to neither \(1 \pm \sqrt{-5}\).</p>
<p><span class="step">The ideals.</span> Write \(s = \sqrt{-5}\). \(P_2^2\) is generated by \(4,\ 2(1 + s),\ (1 + s)^2 = -4 + 2s\); it contains \(2(1 + s) - (-4 + 2s) - 4 = 2\), and all its generators are multiples of \(2\), so \(P_2^2 = (2)\). \(P_3 P_3'\) is generated by \(9,\ 3(1 \pm s),\ 6\), contains \(9 - 6 = 3\), and all generators are multiples of \(3\), so \(P_3 P_3' = (3)\). \(P_2 P_3\) is generated by \(6,\ 2(1 + s),\ 3(1 + s),\ (1 + s)^2\); it contains \(3(1 + s) - 2(1 + s) = 1 + s\), and all generators are multiples of \(1 + s\) (note \(6 = (1 + s)(1 - s)\)), so \(P_2 P_3 = (1 + s)\). Conjugating, and using \(P_2 = (2, 1 - s)\), gives \(P_2 P_3' = (1 - s)\). The quotients by \(P_2, P_3, P_3'\) are \(\Z/2\Z, \Z/3\Z, \Z/3\Z\), so these ideals are prime.</p>` },
    { k: 'prop', n: 'Proposition 12', t: 'In a U.F.D., prime is the same as irreducible', h: String.raw`
<p>In a Unique Factorization Domain a nonzero element is a prime if and only if it is irreducible.</p>
<p>One might hope to deduce Proposition 11 from this together with the theorem that every P.I.D. is a U.F.D. That would be circular: Proposition 11 is used in the proof of that theorem.</p>`, pl: 'Proof', p: String.raw`
<p>Let \(R\) be a Unique Factorization Domain. By Proposition 10 primes are irreducible, so let \(p\) be irreducible and assume \(p \mid ab\) for some \(a, b \in R\); we must show that \(p\) divides \(a\) or \(b\). Write \(ab = pc\) for some \(c \in R\). Writing \(a\) and \(b\) as products of irreducibles, we see from this equation and from the <em>uniqueness</em> of the decomposition of \(ab\) into irreducibles that \(p\) must be associate to one of the irreducibles occurring in the factorization of \(a\) or in the factorization of \(b\). Say it is associate to one in the factorization of \(a\), so that \(a = (up)p_2 \cdots p_n\) for a unit \(u\) and some (possibly empty set of) irreducibles \(p_2, \dots, p_n\). Then \(p\) divides \(a\), since \(a = pd\) with \(d = up_2 \cdots p_n\).</p>
<p>(If \(a\) or \(b\) is zero or a unit the claim is immediate: \(p\) divides \(0\), and if \(a\) is a unit then \(b = p\,c\,a^{-1}\).)</p>` },
    { k: 'note', t: 'Primes and irreducibles in a U.F.D.', h: String.raw`
<p>In a Unique Factorization Domain the terms "prime" and "irreducible" are used interchangeably from now on. The book usually speaks of the "primes" in \(\Z\) and the "irreducibles" in \(F[x]\).</p>` },
    { k: 'prop', n: 'Proposition 13', t: 'Greatest common divisors in a U.F.D.: take the smaller exponents', h: String.raw`
<p>Let \(a\) and \(b\) be two nonzero elements of the Unique Factorization Domain \(R\) and suppose
\[ a = u\,p_1^{e_1} p_2^{e_2} \cdots p_n^{e_n} \qquad \text{and} \qquad b = v\,p_1^{f_1} p_2^{f_2} \cdots p_n^{f_n} \]
are prime factorizations for \(a\) and \(b\), where \(u\) and \(v\) are units, the primes \(p_1, p_2, \dots, p_n\) are distinct (no two of them associate) and the exponents \(e_i\) and \(f_i\) are \(\ge 0\). Then the element
\[ d = p_1^{\min(e_1, f_1)} p_2^{\min(e_2, f_2)} \cdots p_n^{\min(e_n, f_n)} \]
(where \(d = 1\) if all the exponents are \(0\)) is a greatest common divisor of \(a\) and \(b\).</p>
<p>In particular any two nonzero elements of a U.F.D. have a greatest common divisor.</p>`, pl: 'Proof', p: String.raw`
<p>Since the exponent of each prime occurring in \(d\) is no larger than its exponents in \(a\) and in \(b\), \(d\) divides both \(a\) and \(b\).</p>
<p>Now let \(c\) be any common divisor of \(a\) and \(b\), with prime factorization \(c = q_1^{g_1} q_2^{g_2} \cdots q_m^{g_m}\). Each \(q_i\) divides \(c\), hence divides \(a\) and \(b\), so by Proposition 12 it must divide one of the primes \(p_j\). So, up to associates, the primes occurring in \(c\) are among \(p_1, \dots, p_n\). Similarly (comparing the factorizations in \(a = ca'\) and \(b = cb'\) and using uniqueness) the exponent of each prime in \(c\) is no larger than its exponent in \(a\) and in \(b\), hence no larger than its exponent in \(d\). This implies that \(c\) divides \(d\).</p>` },
    { k: 'ex', t: String.raw`\(\gcd(2210, 1131)\) from factorizations; factoring versus the Euclidean Algorithm`, h: String.raw`
<p>From \(2210 = 2 \cdot 5 \cdot 13 \cdot 17\) and \(1131 = 3 \cdot 13 \cdot 29\) one reads off immediately that \((2210, 1131) = 13\).</p>
<p>If the prime factorizations of \(a\) and \(b\) are known, Proposition 13 gives their greatest common divisor instantly, but finding the factorizations is computationally very time-consuming. The Euclidean Algorithm is the fastest method for determining the g.c.d. of two integers, and it gives almost no information about their prime factorizations.</p>` },
    { k: 'thm', n: 'Theorem 14', t: 'Every P.I.D. is a U.F.D.', h: String.raw`
<p>Every Principal Ideal Domain is a Unique Factorization Domain. In particular, every Euclidean Domain is a Unique Factorization Domain.</p>`, pl: 'Proof idea', p: String.raw`
<p>The second assertion follows from the first, since Euclidean Domains are Principal Ideal Domains. Let \(R\) be a P.I.D. and \(r \in R\) a nonzero nonunit.</p>
<p><span class="step">Step 1: failure of existence would give an infinite chain.</span> If \(r\) is irreducible we are done. If not, \(r = r_1 r_2\) with neither factor a unit; if these are not both irreducible, one of them, say \(r_1\), factors again as \(r_1 = r_{11} r_{12}\), and so on. From \(r = r_1 r_2\) we get <em>proper</em> inclusions \((r) \subset (r_1) \subset R\): the first is proper because \(r_2\) is not a unit, the second because \(r_1\) is not a unit. If the process never terminated we would obtain an infinite ascending chain of ideals
\[ (r) \subset (r_1) \subset (r_{11}) \subset \cdots \subset R \]
with all containments proper (the Axiom of Choice ensures that an infinite chain exists).</p>
<p><span class="step">Step 2: in a P.I.D. every ascending chain becomes stationary.</span> Let \(I_1 \subseteq I_2 \subseteq \cdots \subseteq R\) be ideals and \(I = \bigcup_{i \ge 1} I_i\). Then \(I\) is an ideal (as in the proof of Proposition 11 in <a href="#s7-4">§7.4</a>), so \(I = (a)\). The element \(a\) lies in some \(I_n\), and then \(I_n \subseteq I = (a) \subseteq I_n\), so \(I_k = I_n\) for all \(k \ge n\). This contradicts Step 1, so every nonzero nonunit has a factorization into irreducibles. (The same argument works in any commutative ring whose ideals are all finitely generated; it returns in Chapter 12.)</p>
<p><span class="step">Step 3: uniqueness, by induction on the number \(n\) of factors.</span> If \(n = 0\), \(r\) is a unit, and it has no factorization \(r = qc\) with \(q\) irreducible, since \(q\) would divide a unit. Let \(n \ge 1\) and
\[ r = p_1 p_2 \cdots p_n = q_1 q_2 \cdots q_m, \qquad m \ge n, \]
with all \(p_i, q_j\) irreducible. Since \(p_1\) divides the product on the right and is prime by Proposition 11, \(p_1\) divides one of the factors; renumbering, \(p_1 \mid q_1\). Then \(q_1 = p_1 u\), and \(u\) is a unit because \(q_1\) is irreducible. So \(p_1\) and \(q_1\) are associates. Cancelling \(p_1\) gives \(p_2 \cdots p_n = (u q_2) q_3 \cdots q_m\), where \(u q_2\) is again irreducible. By induction \(n - 1 = m - 1\) and the remaining factors match up to associates.</p>` },
    { k: 'cor', n: 'Corollary 15', t: 'Fundamental Theorem of Arithmetic', h: String.raw`
<p>The integers \(\Z\) are a Unique Factorization Domain.</p>`, pl: 'Proof', p: String.raw`
<p>The integers \(\Z\) are a Euclidean Domain (with norm \(\abs{a}\)), hence are a Unique Factorization Domain by Theorem 14. Since the units of \(\Z\) are \(\pm 1\), this says that every integer \(n \gt 1\) is a product of positive primes in a way that is unique up to the order of the factors.</p>` },
    { k: 'cor', n: 'Corollary 16', t: 'A P.I.D. has a multiplicative Dedekind–Hasse norm', h: String.raw`
<p>Let \(R\) be a P.I.D. Then there exists a multiplicative Dedekind–Hasse norm on \(R\).</p>
<p>This completes the equivalence of <a href="#s8-2/i-proposition-9">Proposition 9</a>: an integral domain is a P.I.D. if and only if it has a Dedekind–Hasse norm.</p>`, pl: 'Proof', p: String.raw`
<p>If \(R\) is a P.I.D. then \(R\) is a U.F.D. Define \(N\) by \(N(0) = 0\), \(N(u) = 1\) if \(u\) is a unit, and \(N(a) = 2^n\) if \(a = p_1 p_2 \cdots p_n\) with the \(p_i\) irreducible in \(R\). This is well defined because the number of irreducible factors of \(a\) is unique. Clearly \(N(ab) = N(a)N(b)\), so \(N\) is positive and multiplicative.</p>
<p>Let \(a, b\) be nonzero elements of \(R\), and write \((a, b) = (r)\). If \(a\) is not contained in \((b)\), then \(r\) is not contained in \((b)\) either (otherwise \(a \in (r) \subseteq (b)\)), i.e. \(r\) is not divisible by \(b\). Since \(b = xr\) for some \(x \in R\), it follows that \(x\) is not a unit, and so \(N(b) = N(x)N(r) \gt N(r)\). Hence \((a, b)\) contains a nonzero element, \(r = sa - tb\), with norm strictly smaller than the norm of \(b\).</p>` },
    { k: 'rem', t: 'Norms and prime elements in a quadratic integer ring', h: String.raw`
<p>Let \(\mathcal{O}\) be a quadratic integer ring and let \(N\) be the associated field norm (<a href="#s7-1">§7.1</a>). Recall that \(N\) is multiplicative and that \(N(\alpha) = \pm 1\) if and only if \(\alpha\) is a unit of \(\mathcal{O}\).</p>
<p>(1) <b>If \(N(\alpha)\) is \(\pm\) a prime in \(\Z\), then \(\alpha\) is irreducible in \(\mathcal{O}\).</b> For if \(\alpha = \beta\gamma\), then \(\pm p = N(\beta)N(\gamma)\), so one of \(N(\beta), N(\gamma)\) is \(\pm 1\) and that factor is a unit.</p>
<p>(2) <b>Every prime element \(\pi\) of \(\mathcal{O}\) divides a unique prime \(p\) of \(\Z\).</b> The ideal \((\pi) \cap \Z\) is a prime ideal of \(\Z\): if \(a, b\) are integers with \(ab \in (\pi)\), then \(a\) or \(b\) is in \((\pi)\). It is nonzero, since it contains the nonzero integer \(N(\pi) = \pi\bar\pi\). So \((\pi) \cap \Z = p\Z\) for a prime \(p\), and \(p \in (\pi)\) says that \(\pi\) divides \(p\) in \(\mathcal{O}\). Thus the prime elements of \(\mathcal{O}\) are found by determining how the primes of \(\Z\) factor in \(\mathcal{O}\).</p>
<p>(3) If \(p = \pi\pi'\), then \(N(\pi)N(\pi') = N(p) = p^2\), and since \(\pi\) is not a unit there are two possibilities. Either \(N(\pi) = \pm p^2\): then \(\pi'\) is a unit and \(p\) is an associate of \(\pi\). Or \(N(\pi) = \pm p\): then \(N(\pi') = \pm p\) as well, \(\pi'\) is irreducible by (1), and \(p = \pi\pi'\) is a product of precisely two irreducibles.</p>` },
    { k: 'rem', t: String.raw`How the primes of \(\Z\) factor in \(\Z[i]\)`, h: String.raw`
<p>Take \(D = -1\). The units of \(\Z[i]\) are \(\pm 1\) and \(\pm i\). Since \(\Z[i]\) is a Euclidean Domain (§8.1), it is a P.I.D. and a U.F.D., so its irreducible elements are the same as its prime elements, and they are found by factoring the primes of \(\Z\). Here \(N(a + bi) = a^2 + b^2\), and the previous remark gives:</p>
<p><b>A prime \(p\) of \(\Z\) factors in \(\Z[i]\) into precisely two irreducibles if and only if \(p = a^2 + b^2\) is the sum of two integer squares; otherwise \(p\) remains irreducible in \(\Z[i]\).</b> If \(p = a^2 + b^2\), the corresponding irreducible elements are \(a \pm bi\).</p>
<ul>
<li>\(2 = 1^2 + 1^2\), giving \(2 = (1 + i)(1 - i) = -i(1 + i)^2\). The irreducibles \(1 + i\) and \(1 - i = -i(1 + i)\) are associates. This is the only situation in which conjugate irreducibles \(a + bi\) and \(a - bi\) can be associates.</li>
<li>The square of any integer is congruent to \(0\) or \(1\) modulo \(4\), so an odd prime that is a sum of two squares must be congruent to \(1\) modulo \(4\). Thus a prime \(p \equiv 3 \pmod 4\) is not a sum of two squares and remains irreducible in \(\Z[i]\).</li>
<li>A prime \(p \equiv 1 \pmod 4\) cannot be irreducible in \(\Z[i]\) (Lemma 17 and the argument that follows it), so \(p = (a + bi)(a - bi)\) is a product of two distinct irreducibles; equivalently, \(p = a^2 + b^2\).</li>
</ul>` },
    { k: 'lem', n: 'Lemma 17', t: String.raw`Which primes divide a number of the form \(n^2 + 1\)`, h: String.raw`
<p>The prime number \(p \in \Z\) divides an integer of the form \(n^2 + 1\) if and only if \(p\) is either \(2\) or is an odd prime congruent to \(1\) modulo \(4\).</p>`, pl: 'Proof', p: String.raw`
<p>For \(p = 2\): \(2 \mid 1^2 + 1\). Let \(p\) be odd.</p>
<p><span class="step">Reduction to group theory.</span> The group \((\Z/p\Z)^\times\) has a unique element of order \(2\), namely \(-1\): if \(m^2 \equiv 1 \pmod p\), then \(p\) divides \((m - 1)(m + 1)\), so \(m \equiv \pm 1\). Now \(p \mid n^2 + 1\) is equivalent to \(n^2 = -1\) in \(\Z/p\Z\), and this in turn is equivalent to the residue class of \(n\) having order \(4\) in \((\Z/p\Z)^\times\) (the square of an element of order \(4\) has order \(2\)). So \(p\) divides an integer of the form \(n^2 + 1\) if and only if \((\Z/p\Z)^\times\) contains an element of order \(4\).</p>
<p><span class="step">Only if.</span> By <a href="#s3-2/i-theorem-8">Lagrange's Theorem</a>, an element of order \(4\) forces \(4\) to divide \(\abs{(\Z/p\Z)^\times} = p - 1\).</p>
<p><span class="step">If.</span> Suppose \(4 \mid p - 1\). The abelian group \((\Z/p\Z)^\times\) contains a subgroup \(H\) of order \(4\): the quotient by \(\{\pm 1\}\) has even order \((p - 1)/2\), so it contains a subgroup of order \(2\) (Cauchy's Theorem for abelian groups, <a href="#s3-4/i-proposition-21">Proposition 21 of §3.4</a>), whose preimage has order \(4\). The Klein 4-group has three elements of order \(2\), whereas \(H\) has only one. So \(H\) is cyclic of order \(4\), and a generator of \(H\) is an element of order \(4\).</p>
<p>(The book later proves, in §9.5, that \((\Z/p\Z)^\times\) is cyclic, from which the lemma is immediate.)</p>` },
    { k: 'prop', n: 'Proposition 18', t: String.raw`Fermat's theorem on sums of squares; the irreducibles of \(\Z[i]\)`, h: String.raw`
<p>(1) (<b>Fermat's Theorem on sums of squares</b>) The prime \(p\) is the sum of two integer squares, \(p = a^2 + b^2\) with \(a, b \in \Z\), if and only if \(p = 2\) or \(p \equiv 1 \pmod 4\). Except for interchanging \(a\) and \(b\) or changing the signs of \(a\) and \(b\), the representation of \(p\) as a sum of two squares is unique.</p>
<p>(2) The irreducible elements in the Gaussian integers \(\Z[i]\) are as follows (up to multiplication by the units \(\pm 1, \pm i\)):</p>
<ol>
<li>\(1 + i\) (which has norm \(2\)),</li>
<li>the primes \(p \in \Z\) with \(p \equiv 3 \pmod 4\) (which have norm \(p^2\)), and</li>
<li>\(a + bi\), \(a - bi\), the distinct irreducible factors of \(p = a^2 + b^2 = (a + bi)(a - bi)\) for the primes \(p \in \Z\) with \(p \equiv 1 \pmod 4\) (both of which have norm \(p\)).</li>
</ol>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: reduce to rational primes.</span> By the two remarks above, every irreducible of \(\Z[i]\) divides a prime \(p\) of \(\Z\), and \(p\) is either irreducible in \(\Z[i]\) or a product of two irreducibles \(a \pm bi\) of norm \(p\); the latter happens exactly when \(p = a^2 + b^2\). The cases \(p = 2\) and \(p \equiv 3 \pmod 4\) are settled there.</p>
<p><span class="step">Step 2: primes \(p \equiv 1 \pmod 4\) are reducible.</span> By Lemma 17, \(p\) divides \(n^2 + 1 = (n + i)(n - i)\) for some \(n \in \Z\). If \(p\) were irreducible in \(\Z[i]\), it would be prime, so it would divide \(n + i\) or \(n - i\). Since \(p\) is real, it would then divide both \(n + i\) and its complex conjugate \(n - i\), hence their difference \(2i\). It does not. So \(p\) factors, and \(p = a^2 + b^2\).</p>
<p><span class="step">Step 3: the two factors are not associates.</span> If \(a + bi = u(a - bi)\) with \(u \in \{\pm 1, \pm i\}\), then \(b = 0\), \(a = 0\), \(a = b\) or \(a = -b\), and \(p = a^2 + b^2\) would be a square or twice a square. For a prime this happens only when \(p = 2\).</p>
<p><span class="step">Step 4: uniqueness of the representation.</span> If \(p = a^2 + b^2 = c^2 + d^2\), then \(c + di\) is an irreducible of norm \(p\) dividing \(p = (a + bi)(a - bi)\), so by unique factorization it is an associate of \(a + bi\) or of \(a - bi\). Multiplying by \(\pm 1, \pm i\) and conjugating only changes signs and interchanges the two coordinates.</p>` },
    { k: 'cor', n: 'Corollary 19', t: 'Which integers are sums of two squares, and in how many ways', h: String.raw`
<p>Let \(n\) be a positive integer and write
\[ n = 2^k\, p_1^{a_1} \cdots p_r^{a_r}\, q_1^{b_1} \cdots q_s^{b_s}, \]
where \(p_1, \dots, p_r\) are distinct primes congruent to \(1\) modulo \(4\) and \(q_1, \dots, q_s\) are distinct primes congruent to \(3\) modulo \(4\). Then \(n\) can be written as a sum of two squares in \(\Z\), i.e. \(n = A^2 + B^2\) with \(A, B \in \Z\), if and only if each \(b_i\) is even. Further, if this condition on \(n\) is satisfied, then the number of representations of \(n\) as a sum of two squares is \(4(a_1 + 1)(a_2 + 1) \cdots (a_r + 1)\).</p>
<p>(Representations are counted as ordered pairs \((A, B)\) of integers, signs included.)</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">The criterion.</span> \(n = A^2 + B^2\) if and only if \(n = N(A + Bi)\). Write \(A + Bi = \pi_1 \pi_2 \cdots \pi_k\) as a product of irreducibles of \(\Z[i]\). By Proposition 18 each \(N(\pi_j)\) is \(2\), a prime \(p \equiv 1 \pmod 4\), or \(q^2\) for a prime \(q \equiv 3 \pmod 4\). So in a norm each \(q_j\) occurs to an even power; conversely, if all \(b_j\) are even, the element displayed below has norm \(n\).</p>
<p><span class="step">The count.</span> Assume all \(b_j\) are even, and for each \(i\) write \(p_i = \pi_i \bar\pi_i\) with \(\pi_i, \bar\pi_i\) the irreducibles of Proposition 18(2)(c). If \(N(A + Bi) = n\), then examining norms shows that, up to units, the factorization of \(A + Bi\) into irreducibles is
\[ A + Bi = (1 + i)^k \big(\pi_1^{a_{1,1}} \bar\pi_1^{\,a_{1,2}}\big) \cdots \big(\pi_r^{a_{r,1}} \bar\pi_r^{\,a_{r,2}}\big)\, q_1^{b_1/2} \cdots q_s^{b_s/2} \]
with nonnegative integers satisfying \(a_{i,1} + a_{i,2} = a_i\). Since \(a_{i,1}\) can have the values \(0, 1, \dots, a_i\) (and then \(a_{i,2}\) is determined), there are \((a_1 + 1)(a_2 + 1) \cdots (a_r + 1)\) distinct elements \(A + Bi\) of norm \(n\), up to units; they are distinct by unique factorization, because \(\pi_i\) and \(\bar\pi_i\) are not associates. Finally there are four units in \(\Z[i]\), which gives the factor \(4\).</p>` },
    { k: 'ex', t: String.raw`The sixteen representations of \(493\), and \(58000957\)`, h: String.raw`
<p>Since \(493 = 17 \cdot 29\) and both primes are congruent to \(1\) modulo \(4\), \(493 = A^2 + B^2\) is a sum of two integer squares. Since \(17 = (4 + i)(4 - i)\) and \(29 = (5 + 2i)(5 - 2i)\), the possible factorizations of \(A + Bi\) in \(\Z[i]\) up to units are
\[ \begin{aligned} (4 + i)(5 + 2i) & = 18 + 13i, \qquad & (4 + i)(5 - 2i) & = 22 - 3i, \\ (4 - i)(5 + 2i) & = 22 + 3i, \qquad & (4 - i)(5 - 2i) & = 18 - 13i. \end{aligned} \]
Multiplying by \(-1\) reverses both signs, and multiplying by \(i\) interchanges \(A\) and \(B\) and introduces one sign change. Then
\[ 493 = (\pm 18)^2 + (\pm 13)^2 = (\pm 22)^2 + (\pm 3)^2 \]
with all possible choices of signs gives \(8\) of the \(16\) representations of \(493\) as a sum of two squares; the remaining \(8\) are obtained by interchanging the two summands.</p>
<p>Similarly, the integer \(58000957 = 7^6 \cdot 17 \cdot 29\) can be written as a sum of two squares in precisely \(16\) ways, obtained by multiplying each of the integers \(A, B\) in \(493 = A^2 + B^2\) by \(7^3\).</p>` },
    { k: 'rem', t: 'Summary: the chain of classes', h: String.raw`
<p>Among commutative rings with identity there are the inclusions</p>
<p><em>fields</em> \(\subset\) <em>Euclidean Domains</em> \(\subset\) <em>P.I.D.s</em> \(\subset\) <em>U.F.D.s</em> \(\subset\) <em>integral domains</em></p>
<p>with all containments being proper:</p>
<ul>
<li>\(\Z\) is a Euclidean Domain that is not a field;</li>
<li>the quadratic integer ring \(\Z[(1 + \sqrt{-19})/2]\) is a Principal Ideal Domain that is not a Euclidean Domain (§8.1 and §8.2);</li>
<li>\(\Z[x]\) is a Unique Factorization Domain (Theorem 7 in Chapter 9) that is not a Principal Ideal Domain;</li>
<li>\(\Z[\sqrt{-5}]\) is an integral domain that is not a Unique Factorization Domain.</li>
</ul>` }
  ]);
})();
