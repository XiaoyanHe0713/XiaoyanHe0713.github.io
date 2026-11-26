/* §3.5 Transpositions and the Alternating Group */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c3', {
    id: 's3-5', num: '3.5', title: 'Transpositions and the Alternating Group', page: 106,
    blurb: 'Every permutation is a product of transpositions with a well-defined parity; the sign homomorphism and its kernel, the alternating group.',
    html: String.raw`
<p class="lede">Every permutation is a product of transpositions, in many different ways, but the parity of the number of transpositions is always the same. Making this precise produces a homomorphism \(\epsilon : S_n \to \{\pm 1\}\), the <b>sign</b>. Its kernel is the alternating group \(A_n\), a normal subgroup of index \(2\) that comes back in determinants, in the list of simple groups, and in Galois theory.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: parity is the one thing a swap cannot hide">
<p>Lay out cards numbered \(1\) to \(n\) in some order and sort them by swapping two cards at a time. How many swaps you need depends on how clever you are. Whether that number is even or odd does not.</p>
<p>The reason is a quantity that every swap flips. Count the <b>inversions</b> of the arrangement: the pairs of cards that are in the wrong order relative to each other. A single swap changes the number of inversions by an odd amount. The sorted arrangement has \(0\) inversions. So an arrangement with an odd number of inversions takes an odd number of swaps to sort, whatever route you take.</p>
<p>In the strand picture below, the inversions are the crossings. The book records the same count in a polynomial: \(\Delta = \prod_{i \lt j}(x_i - x_j)\) picks up one factor \(-1\) for each inversion when the variables are permuted.</p>
</div>

<h2>Transpositions generate the symmetric group</h2>
<div class="def" data-label="Definition: transposition">
<p>A \(2\)-cycle \((i\ j)\) is called a <b>transposition</b>. It swaps \(i\) and \(j\) and fixes everything else.</p>
</div>
<div class="eg" data-label="Every cycle is a product of transpositions">
<p>For any \(m\)-cycle,</p>
\[ (a_1\ a_2\ \dots\ a_m) = (a_1\ a_m)(a_1\ a_{m-1}) \cdots (a_1\ a_3)(a_1\ a_2), \]
<p>a product of \(m - 1\) transpositions (read right to left: each \(a_j\) is first sent to \(a_1\) and then, by the next factor, on to \(a_{j+1}\)). Since every permutation is a product of cycles, every element of \(S_n\) is a product of transpositions: \(S_n = \gen{T}\) with \(T = \{(i\ j) : 1 \le i \lt j \le n\}\). For example \((1\ 2\ 3\ 4) = (1\ 4)(1\ 3)(1\ 2)\).</p>
</div>
<div class="warn" data-label="Pitfall: the expression is far from unique">
<p>\[ (1\ 2\ 3) = (1\ 3)(1\ 2) = (1\ 2)(2\ 3) = (1\ 2)(1\ 3)(1\ 2)(1\ 3). \]
The lengths are \(2, 2, 4\), and inserting \((1\ 2)(1\ 2)\) anywhere gives longer ones. So you cannot <em>define</em> "even permutation" as "my expression has an even number of factors" until you know that all expressions agree in parity. The book avoids the circle by defining the sign first, with no reference to any expression.</p>
</div>

<h2>The sign of a permutation</h2>
<div class="def" data-label="Definition: the sign, even and odd permutations">
<p>Let \(x_1, \dots, x_n\) be independent variables and \(\Delta = \prod_{1 \le i \lt j \le n}(x_i - x_j)\). For \(\sigma \in S_n\) let \(\sigma(\Delta) = \prod_{1 \le i \lt j \le n}(x_{\sigma(i)} - x_{\sigma(j)})\). Then \(\sigma(\Delta) = \pm\Delta\), and the <b>sign</b> of \(\sigma\) is</p>
\[ \epsilon(\sigma) = \begin{cases} +1 & \text{if } \sigma(\Delta) = \Delta, \\ -1 & \text{if } \sigma(\Delta) = -\Delta. \end{cases} \]
<p>\(\sigma\) is an <b>even permutation</b> if \(\epsilon(\sigma) = 1\) and an <b>odd permutation</b> if \(\epsilon(\sigma) = -1\).</p>
</div>
<div class="idea" data-label="What the polynomial is counting">
<p>\(\Delta\) has one factor for each pair \(i \lt j\). After applying \(\sigma\), that factor is \(x_{\sigma(i)} - x_{\sigma(j)}\). If \(\sigma(i) \lt \sigma(j)\) it is again a factor of \(\Delta\). If \(\sigma(i) \gt \sigma(j)\) it is the negative of one. So \(\epsilon(\sigma) = (-1)^k\), where \(k\) is the number of pairs \(i \lt j\) with \(\sigma(i) \gt \sigma(j)\): the number of inversions of \(\sigma\).</p>
<p>For \(\sigma = (1\ 2\ 3\ 4)\) the values \(\sigma(1), \dots, \sigma(4)\) are \(2, 3, 4, 1\). The inverted pairs are \((1, 4), (2, 4), (3, 4)\), three of them, so \(\epsilon(\sigma) = -1\). This used no transpositions at all.</p>
</div>
<div class="thm" data-label="Propositions 23 and 24">
<p>The map \(\epsilon : S_n \to \{\pm 1\}\) is a homomorphism. Every transposition is an odd permutation, and (for \(n \ge 2\)) \(\epsilon\) is surjective.</p>
</div>
<div class="idea" data-label="Why it is true">
<p><b>Homomorphism.</b> A permutation acts on any polynomial by renaming the variables, and renaming does not touch a constant factor:</p>
\[ (\tau\sigma)(\Delta) = \tau(\sigma(\Delta)) = \tau(\epsilon(\sigma)\Delta) = \epsilon(\sigma)\,\tau(\Delta) = \epsilon(\sigma)\epsilon(\tau)\,\Delta. \]
<p><b>Transpositions.</b> Applying \((1\ 2)\) to \(\Delta\) reverses the single factor \(x_1 - x_2\) and merely exchanges \(x_1 - x_k\) with \(x_2 - x_k\) for each \(k \ge 3\). So \(\epsilon((1\ 2)) = -1\). Any other transposition is a conjugate \(\lambda(1\ 2)\lambda^{-1}\), and conjugate permutations have the same sign because \(\{\pm 1\}\) is abelian: \(\epsilon(\lambda)\,\epsilon((1\ 2))\,\epsilon(\lambda)^{-1} = \epsilon((1\ 2))\).</p>
<p><b>The payoff.</b> If \(\sigma = \tau_1\tau_2 \cdots \tau_k\) with every \(\tau_i\) a transposition, then \(\epsilon(\sigma) = (-1)^k\). The left side depends only on \(\sigma\). So the parity of \(k\) is the same for every way of writing \(\sigma\) as a product of transpositions.</p>
</div>

<h2>The alternating group</h2>
<div class="def" data-label="Definition: alternating group">
<p>The <b>alternating group of degree \(n\)</b>, denoted \(A_n\), is the kernel of \(\epsilon\): the set of even permutations in \(S_n\).</p>
</div>
<div class="idea" data-label="What the earlier sections give for free">
<p>Because \(A_n\) is a kernel, it is a normal subgroup of \(S_n\) (<a href="#s3-1/i-proposition-7">Proposition 7</a>). By the <a href="#s3-3/i-theorem-16">First Isomorphism Theorem</a>, \(S_n/A_n \cong \{\pm 1\}\) for \(n \ge 2\), so \(A_n\) has index \(2\) and \(|A_n| = n!/2\). The fibers of \(\epsilon\) are the two cosets: \(A_n\) itself and the set of odd permutations, which is \((1\ 2)A_n\). The odd permutations are a coset, not a subgroup. The rules even \(\cdot\) even = odd \(\cdot\) odd = even and even \(\cdot\) odd = odd are the multiplication table of the quotient group of order \(2\).</p>
</div>
<div class="thm" data-label="Proposition 25">
<p>The permutation \(\sigma\) is odd if and only if the number of cycles of even length in its cycle decomposition is odd.</p>
</div>
<div class="eg" data-label="Computing a sign from the cycle type">
<p>An \(m\)-cycle is a product of \(m - 1\) transpositions, so its sign is \((-1)^{m-1}\): an \(m\)-cycle is odd exactly when \(m\) is even. Multiply over the cycles. For</p>
\[ \sigma = (1\ 2\ 3\ 4\ 5\ 6)(7\ 8\ 9)(10\ 11)(12\ 13\ 14\ 15)(16\ 17\ 18) \]
<p>the cycle lengths are \(6, 3, 2, 4, 3\). Three of them are even, so \(\epsilon(\sigma) = (-1)^3 = -1\). In \(S_4\) the even permutations are the identity, the eight \(3\)-cycles and the three products of two disjoint transpositions: \(1 + 8 + 3 = 12 = 4!/2\).</p>
</div>
<div class="warn" data-label="Pitfall: two traps in the word even">
<p><b>A cycle of even length is an odd permutation.</b> A transposition has length \(2\) and sign \(-1\); a \(3\)-cycle has length \(3\) and sign \(+1\).</p>
<p><b>The parity of \(\sigma\) is not the parity of its order.</b> \((1\ 2)\) and \((1\ 2)(3\ 4)\) both have order \(2\); the first is odd and the second is even. One implication does hold: a permutation of odd order is even, because all its cycles have odd length.</p>
</div>
<div class="idea" data-label="Small cases, and where the sign goes next">
<p>\(A_1\) and \(A_2\) are trivial. \(A_3 = \gen{(1\ 2\ 3)} \cong Z_3\). \(A_4\) has order \(12\) and is the group of rotations of a regular tetrahedron; it is the group without a subgroup of order \(6\) from <a href="#s3-2">§3.2</a>. For \(n \ge 5\), \(A_n\) is a nonabelian simple group (<a href="#s4-6">§4.6</a>); this is the infinite family of simple groups promised in <a href="#s3-4">§3.4</a>.</p>
<p>The sign is the \(\pm\) in the formula \(\det A = \sum_{\sigma \in S_n} \epsilon(\sigma)\, a_{1\sigma(1)} \cdots a_{n\sigma(n)}\). And \(\Delta\) itself returns in Galois theory: \(\Delta^2\) is the discriminant of a polynomial with roots \(x_1, \dots, x_n\), and (in characteristic different from \(2\)) the Galois group of the polynomial lies inside \(A_n\) exactly when the discriminant is a square in the base field (<a href="#s14-6">§14.6</a>).</p>
</div>

<h2>See it</h2>
<p>Type a permutation in cycle notation and count the crossings of its strands. Then compare with the sign you get from the cycle type, and with the length of the factorization into transpositions that the figure prints. A good first test: a \(4\)-cycle (odd) and a product of two disjoint transpositions (even).</p>
<div class="demo" data-demo="perm-sign"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>What is the sign of \((1\ 2\ 3)(4\ 5)(6\ 7\ 8\ 9)\) in \(S_9\)?</summary><div class="sol">
<p>Even. There are two cycles of even length, \((4\ 5)\) and \((6\ 7\ 8\ 9)\), and \(2\) is even. Or count transpositions: \(2 + 1 + 3 = 6\).</p>
</div></details>
<details class="ex"><summary>Is the set of odd permutations in \(S_n\) a subgroup?</summary><div class="sol">
<p>No. It does not contain the identity, and the product of two odd permutations is even. It is the nonidentity coset \((1\ 2)A_n\) of \(A_n\), the fiber of \(\epsilon\) over \(-1\).</p>
</div></details>
<details class="ex"><summary>Let \(H\) be any subgroup of \(S_n\). Show that either every element of \(H\) is even or exactly half of them are.</summary><div class="sol">
<p>Restrict \(\epsilon\) to \(H\). Its kernel is \(H \cap A_n\) and its image is a subgroup of \(\{\pm 1\}\). By the First Isomorphism Theorem \(|H : H \cap A_n|\) is \(1\) or \(2\). In \(D_8 \le S_4\), for example, four of the eight elements are even.</p>
</div></details>
<details class="ex"><summary>Show, without cycle decompositions, that a permutation of odd order is even.</summary><div class="sol">
<p>Let \(|\sigma| = m\) be odd. Then \(1 = \epsilon(\sigma^m) = \epsilon(\sigma)^m\). If \(\epsilon(\sigma)\) were \(-1\), an odd power of it would be \(-1\). So \(\epsilon(\sigma) = 1\). A homomorphism to \(\{\pm 1\}\) kills every element of odd order.</p>
</div></details>
<details class="ex"><summary>Can \((1\ 2\ 3\ 4\ 5)\) be written as a product of \(7\) transpositions? Of \(8\)?</summary><div class="sol">
<p>A \(5\)-cycle is even (four transpositions), so every expression has even length: \(7\) is impossible. \(8\) is possible: take an expression with \(4\) factors and append \((1\ 2)(1\ 2)(1\ 2)(1\ 2)\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>The sign \(\epsilon : S_n \to \{\pm 1\}\) is a homomorphism with \(\epsilon(\text{transposition}) = -1\) and \(\epsilon(m\text{-cycle}) = (-1)^{m-1}\). To compute it, count the cycles of even length. Its kernel \(A_n\) is normal of index \(2\) and order \(n!/2\). The method is worth remembering too: to show that something read off from a non-unique expression is well defined, define it another way first, then show the expression computes it.</p>
</div>`
  });

  DF.detail('s3-5', [
    { k: 'rem', t: 'Products of non-disjoint cycles are not unique', h: String.raw`
<p>Every element of \(S_n\) is a product of disjoint cycles in an essentially unique way (§1.3). If the cycles are not required to be disjoint, there are many ways to write a permutation as a product of cycles. For example, in \(S_3\),</p>
\[ (1\ 2\ 3) = (1\ 3)(1\ 2) = (1\ 2)(1\ 3)(1\ 2)(1\ 3) = (1\ 2)(2\ 3), \]
<p>and there are infinitely many such expressions. Uniqueness is lost, but writing permutations as products of \(2\)-cycles still yields a "parity check", which is the subject of this section.</p>` },
    { k: 'def', t: 'Transposition', h: String.raw`
<p>A \(2\)-cycle is called a <b>transposition</b>.</p>` },
    { k: 'rem', t: String.raw`Transpositions generate \(S_n\)`, h: String.raw`
<p>For any \(m\)-cycle,</p>
\[ (a_1\ a_2\ \dots\ a_m) = (a_1\ a_m)(a_1\ a_{m-1})(a_1\ a_{m-2}) \cdots (a_1\ a_2). \]
<p>Any permutation in \(S_n\) is a product of cycles (for instance its cycle decomposition), and each cycle is a product of transpositions by this formula. Hence every element of \(S_n\) may be written as a product of transpositions; equivalently,</p>
\[ S_n = \gen{T} \qquad\text{where}\qquad T = \{(i\ j) : 1 \le i \lt j \le n\}. \]`, pl: 'Proof', p: String.raw`
<p>Check the formula by applying the right side, from right to left, to each symbol.</p>
<p>\(a_1\) is sent to \(a_2\) by \((a_1\ a_2)\), and no later factor moves \(a_2\). For \(2 \le j \lt m\), the symbol \(a_j\) is fixed until \((a_1\ a_j)\) sends it to \(a_1\); the next factor \((a_1\ a_{j+1})\) sends \(a_1\) to \(a_{j+1}\), which no later factor moves. Finally \(a_m\) is fixed until the last factor \((a_1\ a_m)\) sends it to \(a_1\). All other symbols are fixed by every factor. These are the values of the \(m\)-cycle. The identity is the empty product (or \((1\ 2)(1\ 2)\) when \(n \ge 2\)).</p>` },
    { k: 'ex', t: String.raw`A permutation in \(S_{13}\) as a product of transpositions`, h: String.raw`
<p>The permutation \(\sigma\) used as the running example in §1.3 can be written</p>
\[ \begin{aligned} \sigma & = (1\ 12\ 8\ 10\ 4)(2\ 13)(5\ 11\ 7)(6\ 9) \\ & = (1\ 4)(1\ 10)(1\ 8)(1\ 12)(2\ 13)(5\ 7)(5\ 11)(6\ 9). \end{aligned} \]
<p>The \(5\)-cycle contributes four transpositions, the \(3\)-cycle two, and each \(2\)-cycle one: eight in all.</p>` },
    { k: 'def', t: String.raw`The polynomial \(\Delta\) and the action of \(S_n\) on it`, h: String.raw`
<p>Let \(x_1, \dots, x_n\) be independent variables and let \(\Delta\) be the polynomial</p>
\[ \Delta = \prod_{1 \le i \lt j \le n} (x_i - x_j), \]
<p>the product of all the terms \(x_i - x_j\) for \(i \lt j\). For example, when \(n = 4\),</p>
\[ \Delta = (x_1 - x_2)(x_1 - x_3)(x_1 - x_4)(x_2 - x_3)(x_2 - x_4)(x_3 - x_4). \]
<p>For each \(\sigma \in S_n\) let \(\sigma\) act on \(\Delta\) by permuting the variables in the same way it permutes their indices:</p>
\[ \sigma(\Delta) = \prod_{1 \le i \lt j \le n} (x_{\sigma(i)} - x_{\sigma(j)}). \]
<p>\(\Delta\) contains one factor \(x_i - x_j\) for each pair \(i \lt j\). Since \(\sigma\) is a bijection of the indices, \(\sigma(\Delta)\) contains, for each pair \(i \lt j\), either \(x_i - x_j\) or \(x_j - x_i\), and not both. Writing each \(x_j - x_i\) with \(j \gt i\) as \(-(x_i - x_j)\) shows that</p>
\[ \sigma(\Delta) = \pm\Delta \qquad \text{for all } \sigma \in S_n. \]` },
    { k: 'ex', t: String.raw`\((1\ 2\ 3\ 4)\) acting on \(\Delta\)`, h: String.raw`
<p>Let \(n = 4\) and \(\sigma = (1\ 2\ 3\ 4)\). Applying \(\sigma\) to the factors of \(\Delta\) in the order written above,</p>
\[ \sigma(\Delta) = (x_2 - x_3)(x_2 - x_4)(x_2 - x_1)(x_3 - x_4)(x_3 - x_1)(x_4 - x_1). \]
<p>Exactly \(3\) factors, the third, fifth and sixth, are of the form \(x_j - x_i\) with \(j \gt i\), and each contributes a factor \(-1\). Hence \(\sigma(\Delta) = (-1)^3\Delta = -\Delta\), so \(\epsilon((1\ 2\ 3\ 4)) = -1\).</p>` },
    { k: 'def', t: 'Sign of a permutation; even and odd permutations', h: String.raw`
<p>For each \(\sigma \in S_n\) let</p>
\[ \epsilon(\sigma) = \begin{cases} +1, & \text{if } \sigma(\Delta) = \Delta, \\ -1, & \text{if } \sigma(\Delta) = -\Delta. \end{cases} \]
<p>(1) \(\epsilon(\sigma)\) is called the <b>sign</b> of \(\sigma\).</p>
<p>(2) \(\sigma\) is called an <b>even permutation</b> if \(\epsilon(\sigma) = 1\) and an <b>odd permutation</b> if \(\epsilon(\sigma) = -1\).</p>` },
    { k: 'prop', n: 'Proposition 23', t: 'The sign is a homomorphism', h: String.raw`
<p>The map \(\epsilon : S_n \to \{\pm 1\}\) is a homomorphism (where \(\{\pm 1\}\) is a multiplicative version of the cyclic group of order \(2\)).</p>`, pl: 'Proof', p: String.raw`
<p>By definition, \((\tau\sigma)(\Delta) = \prod_{1 \le i \lt j \le n} (x_{\tau\sigma(i)} - x_{\tau\sigma(j)})\).</p>
<p>Suppose \(\sigma(\Delta)\) has exactly \(k\) factors of the form \(x_j - x_i\) with \(j \gt i\), so \(\epsilon(\sigma) = (-1)^k\). Then \((\tau\sigma)(\Delta)\), computed by first applying \(\sigma\) to the indices, has exactly \(k\) factors of the form \(x_{\tau(j)} - x_{\tau(i)}\) with \(j \gt i\). Interchanging the two terms in each of these \(k\) factors introduces the sign \((-1)^k = \epsilon(\sigma)\), and then every factor has the form \(x_{\tau(p)} - x_{\tau(q)}\) with \(p \lt q\), each pair \(p \lt q\) occurring once. Thus</p>
\[ (\tau\sigma)(\Delta) = \epsilon(\sigma) \prod_{1 \le p \lt q \le n} (x_{\tau(p)} - x_{\tau(q)}) = \epsilon(\sigma)\,\tau(\Delta) = \epsilon(\sigma)\epsilon(\tau)\,\Delta. \]
<p>Hence \(\epsilon(\tau\sigma) = \epsilon(\sigma)\epsilon(\tau) = \epsilon(\tau)\epsilon(\sigma)\). In short: \((\tau\sigma)(\Delta) = \tau(\sigma(\Delta))\), and \(\tau\) passes through the constant \(\epsilon(\sigma)\).</p>` },
    { k: 'ex', t: 'The proof in action', h: String.raw`
<p>Let \(n = 4\), \(\sigma = (1\ 2\ 3\ 4)\) and \(\tau = (4\ 2\ 3)\), so \(\tau\sigma = (1\ 3\ 2\ 4)\). Directly,</p>
\[ (\tau\sigma)(\Delta) = (x_3 - x_4)(x_3 - x_2)(x_3 - x_1)(x_4 - x_2)(x_4 - x_1)(x_2 - x_1) = (-1)^5\Delta, \]
<p>since every factor except the first must be flipped. So \(\epsilon(\tau\sigma) = -1\).</p>
<p>On the other hand \(\epsilon(\sigma) = (-1)^3 = -1\) from the previous example. The values of \(\tau\) at \(1, 2, 3, 4\) are \(1, 3, 4, 2\), and the pairs out of order are \((2, 4)\) and \((3, 4)\), so \(\epsilon(\tau) = (-1)^2 = 1\). Indeed \(\epsilon(\tau\sigma) = -1 = \epsilon(\tau)\epsilon(\sigma)\).</p>` },
    { k: 'prop', n: 'Proposition 24', t: 'Transpositions are odd; the sign is surjective', h: String.raw`
<p>Transpositions are all odd permutations and \(\epsilon\) is a surjective homomorphism.</p>
<p>(Surjectivity requires \(n \ge 2\), so that \(S_n\) contains a transposition.)</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">The transposition \((1\ 2)\).</span> Applying \((1\ 2)\) to \(\Delta\) flips exactly one factor, namely \(x_1 - x_2\): for \(k \ge 3\) the factors \(x_1 - x_k\) and \(x_2 - x_k\) are exchanged, and factors involving neither \(1\) nor \(2\) are unchanged. Thus \(\epsilon((1\ 2)) = -1\).</p>
<p><span class="step">Any transposition \((i\ j)\).</span> Choose \(\lambda \in S_n\) with \(\lambda(1) = i\) and \(\lambda(2) = j\). Then \(\lambda(1\ 2)\lambda^{-1} = (i\ j)\): the right side sends \(i \mapsto 1 \mapsto 2 \mapsto j\), sends \(j \mapsto i\) likewise, and fixes every other symbol. Since \(\epsilon\) is a homomorphism into an abelian group,</p>
\[ \epsilon((i\ j)) = \epsilon(\lambda)\,\epsilon((1\ 2))\,\epsilon(\lambda)^{-1} = \epsilon((1\ 2)) = -1. \]
<p>(The book takes \(\lambda\) to be the permutation that interchanges \(1\) with \(i\) and \(2\) with \(j\), which is its own inverse, and writes \((i\ j) = \lambda(1\ 2)\lambda\).)</p>
<p><span class="step">Surjectivity.</span> \(\epsilon(1) = 1\) and \(\epsilon((1\ 2)) = -1\).</p>` },
    { k: 'def', t: 'Alternating group', h: String.raw`
<p>The <b>alternating group of degree \(n\)</b>, denoted by \(A_n\), is the kernel of the homomorphism \(\epsilon\) (that is, the set of even permutations).</p>` },
    { k: 'rem', t: String.raw`Order of \(A_n\); parity rules; parity of the number of transpositions`, h: String.raw`
<p>By the First Isomorphism Theorem \(S_n/A_n \cong \epsilon(S_n) = \{\pm 1\}\), so \(|A_n| = \tfrac{1}{2}|S_n| = \tfrac{1}{2}(n!)\) for \(n \ge 2\). Also \(S_n - A_n\) is the coset of \(A_n\) other than the identity coset, and it is the set of all odd permutations. The signs obey the laws of \(\Z/2\Z\):</p>
\[ (\text{even})(\text{even}) = (\text{odd})(\text{odd}) = \text{even}, \qquad (\text{even})(\text{odd}) = (\text{odd})(\text{even}) = \text{odd}. \]
<p>Moreover, if \(\sigma = \tau_1\tau_2 \cdots \tau_k\) is any expression of \(\sigma\) as a product of transpositions, then \(\epsilon(\sigma) = \epsilon(\tau_1) \cdots \epsilon(\tau_k) = (-1)^k\). So the parity of the number of transpositions is the same however \(\sigma\) is written:</p>
\[ \epsilon(\sigma) = \begin{cases} +1, & \text{if } \sigma \text{ is a product of an even number of transpositions,} \\ -1, & \text{if } \sigma \text{ is a product of an odd number of transpositions.} \end{cases} \]` },
    { k: 'prop', n: 'Proposition 25', t: 'Sign from the cycle decomposition', h: String.raw`
<p>The permutation \(\sigma\) is odd if and only if the number of cycles of even length in its cycle decomposition is odd.</p>`, pl: 'Proof', p: String.raw`
<p>An \(m\)-cycle is a product of \(m - 1\) transpositions, so its sign is \((-1)^{m-1}\): an \(m\)-cycle is an odd permutation if and only if \(m\) is even.</p>
<p>Let \(\sigma = \alpha_1\alpha_2 \cdots \alpha_k\) be the cycle decomposition of \(\sigma\). Since \(\epsilon\) is a homomorphism, \(\epsilon(\sigma) = \epsilon(\alpha_1) \cdots \epsilon(\alpha_k)\), and \(\epsilon(\alpha_i) = -1\) exactly when \(\alpha_i\) has even length. So \(\epsilon(\sigma) = (-1)^e\), where \(e\) is the number of cycles of even length, and \(\epsilon(\sigma) = -1\) if and only if \(e\) is odd.</p>` },
    { k: 'ex', t: 'Signs from cycle types; parity versus order', h: String.raw`
<p>(1) \(\sigma = (1\ 2\ 3\ 4\ 5\ 6)(7\ 8\ 9)(10\ 11)(12\ 13\ 14\ 15)(16\ 17\ 18)\) has \(3\) cycles of even length, so \(\epsilon(\sigma) = -1\).</p>
<p>(2) \(\tau = (1\ 12\ 8\ 10\ 4)(2\ 13)(5\ 11\ 7)(6\ 9)\) has exactly \(2\) cycles of even length, so \(\epsilon(\tau) = 1\). This agrees with its expression as a product of eight transpositions.</p>
<p>(3) Do not confuse "odd" and "even" for a permutation \(\sigma\) with the parity of the order of \(\sigma\). If \(\sigma\) has odd order, all cycles in its cycle decomposition have odd length, so it has zero cycles of even length and is an even permutation. If \(|\sigma|\) is even, \(\sigma\) may be either even or odd: \((1\ 2)\) is odd and \((1\ 2)(3\ 4)\) is even, but both have order \(2\).</p>` },
    { k: 'rem', t: String.raw`The groups \(A_n\) for small \(n\); simplicity for \(n \ge 5\)`, h: String.raw`
<p>\(A_n\) is a nonabelian simple group for all \(n \ge 5\). This is proved in the next chapter (<a href="#s4-6">§4.6</a>). The alternating groups are important for the solvability of polynomials (<a href="#s14-7">§14.7</a>).</p>
<p>For small \(n\): \(A_1\) and \(A_2\) are both the trivial group, and \(|A_3| = 3\), so \(A_3 = \gen{(1\ 2\ 3)} \cong Z_3\). The group \(A_4\) has order \(12\). It is isomorphic to the group of symmetries (rigid motions) of a regular tetrahedron (an exercise in the book).</p>
<p>The lattice of subgroups of \(A_4\) (the book's Figure 8; completeness is an exercise there) consists of: the trivial subgroup; three subgroups of order \(2\), generated by \((1\ 2)(3\ 4)\), \((1\ 3)(2\ 4)\), \((1\ 4)(2\ 3)\); four subgroups of order \(3\), generated by \((1\ 2\ 3)\), \((1\ 2\ 4)\), \((1\ 3\ 4)\), \((2\ 3\ 4)\); one subgroup of order \(4\), \(\gen{(1\ 2)(3\ 4), (1\ 3)(2\ 4)}\), which contains the three subgroups of order \(2\); and \(A_4\) itself. There is no subgroup of order \(6\). Unlike most subgroup lattices, this one can be drawn in the plane without crossing lines.</p>` }
  ]);
})();
