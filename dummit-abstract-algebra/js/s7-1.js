/* §7.1 Basic Definitions and Examples */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c7', {
    id: 's7-1', num: '7.1', title: 'Basic Definitions and Examples', page: 223,
    blurb: 'The ring axioms, units and zero divisors, integral domains and fields, subrings, and quadratic integer rings with their norm.',
    html: String.raw`
<p class="lede">A ring is a set with an addition and a multiplication, linked by the distributive laws. This section fixes the axioms, names the two kinds of elements that decide how a ring behaves (units and zero divisors), sorts rings into integral domains, division rings and fields, and ends with the quadratic integer rings, where one integer-valued function, the norm, answers the question "which elements are units?"</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: a ring is a number system">
<p>Start from \(\Z\). You can add, subtract and multiply integers; you usually cannot divide. A ring keeps exactly that much.</p>
<ul>
<li><b>Addition</b> makes \(R\) an abelian group, so everything from Chapters 1 to 5 applies to \((R, +)\): subgroups, cosets, quotients, orders of elements.</li>
<li><b>Multiplication</b> is only asked to be associative.</li>
<li><b>The distributive laws</b> are the only link between the two. Every general fact about rings is squeezed out of them.</li>
</ul>
<p>What is <em>not</em> demanded: that \(ab = ba\), that there is a \(1\), that nonzero elements have inverses, or that \(ab = 0\) forces \(a = 0\) or \(b = 0\). Each of these can fail. The names in this section (commutative, ring with identity, division ring, integral domain, field) record which of them hold.</p>
</div>

<h2>Rings, division rings, fields</h2>
<div class="def" data-label="Definition: ring">
<p>A <b>ring</b> is a set \(R\) with two binary operations \(+\) and \(\times\) such that</p>
<ol>
<li>\((R, +)\) is an abelian group;</li>
<li>\(\times\) is associative: \((a \times b) \times c = a \times (b \times c)\) for all \(a, b, c \in R\);</li>
<li>the distributive laws hold: \((a + b) \times c = (a \times c) + (b \times c)\) and \(a \times (b + c) = (a \times b) + (a \times c)\) for all \(a, b, c \in R\).</li>
</ol>
<p>\(R\) is <b>commutative</b> if multiplication is commutative. \(R\) <b>has an identity</b> if there is an element \(1 \in R\) with \(1 \times a = a \times 1 = a\) for all \(a \in R\). We write \(ab\) for \(a \times b\), \(0\) for the additive identity and \(-a\) for the additive inverse of \(a\).</p>
</div>
<div class="def" data-label="Definition: division ring, field">
<p>A ring \(R\) with identity \(1 \ne 0\) is a <b>division ring</b> (or skew field) if every nonzero \(a \in R\) has a multiplicative inverse, that is, some \(b \in R\) with \(ab = ba = 1\). A commutative division ring is a <b>field</b>.</p>
</div>
<div class="eg" data-label="The examples to keep at hand">
<ul>
<li>\(\Z\) is commutative with \(1\) and is not a field. \(\Q\), \(\R\), \(\C\) are fields.</li>
<li>\(\Z/n\Z\), with addition and multiplication of residue classes, is commutative with \(1\). It is a field exactly when \(n\) is prime.</li>
<li>\(2\Z\) is a commutative ring with no identity.</li>
<li>The real Hamilton quaternions \(\mathbb{H} = \{a + bi + cj + dk : a, b, c, d \in \R\}\), with \(i^2 = j^2 = k^2 = -1\) and \(ij = -ji = k\), form a division ring that is not commutative.</li>
<li>The functions from a set \(X\) to a ring \(A\), added and multiplied pointwise, form a ring.</li>
<li>Any abelian group becomes a <b>trivial ring</b> if every product is declared to be \(0\).</li>
</ul>
</div>
<div class="thm" data-label="Proposition 1">
<p>Let \(R\) be a ring. Then \(0a = a0 = 0\); \((-a)b = a(-b) = -(ab)\); \((-a)(-b) = ab\); and if \(R\) has an identity \(1\), then the identity is unique and \(-a = (-1)a\).</p>
</div>
<div class="idea" data-label="Why it is true: distribute, then cancel">
<p>The only tool is a distributive law followed by cancellation in the additive group. \(0a = (0 + 0)a = 0a + 0a\), so \(0a = 0\). Then \(ab + (-a)b = (a + (-a))b = 0b = 0\), so \((-a)b\) is the additive inverse of \(ab\). "A negative times a negative is a positive" is not a convention; distributivity forces it.</p>
<p>One consequence: if \(1 = 0\) then \(a = 1a = 0a = 0\) for every \(a\), so the only ring with \(1 = 0\) is the zero ring \(\{0\}\). That is why the interesting definitions say "\(1 \ne 0\)".</p>
</div>

<h2>Units and zero divisors</h2>
<div class="def" data-label="Definition: zero divisor, unit">
<p>Let \(R\) be a ring. A nonzero element \(a \in R\) is a <b>zero divisor</b> if there is a nonzero \(b \in R\) with \(ab = 0\) or \(ba = 0\). If \(R\) has an identity \(1 \ne 0\), an element \(u \in R\) is a <b>unit</b> if there is some \(v \in R\) with \(uv = vu = 1\). The units form a group under multiplication, the <b>group of units</b> \(R^\times\).</p>
</div>
<div class="idea" data-label="How to picture it: what multiplying by a does">
<p>Fix a nonzero \(a\) in a commutative ring with \(1\) and look at the map \(x \mapsto ax\) from \(R\) to itself. By the distributive law it is a homomorphism of the additive group.</p>
<ul>
<li>\(a\) is a <b>unit</b> exactly when this map can be undone: it is a bijection, with inverse \(x \mapsto a^{-1}x\).</li>
<li>\(a\) is a <b>zero divisor</b> exactly when the map has a nonzero kernel: it crushes some \(b \ne 0\) to \(0\), and information is lost.</li>
</ul>
<p>A map cannot both be invertible and crush something, so a unit is never a zero divisor. There is a middle ground: multiplication by \(2\) on \(\Z\) is injective and not surjective, so \(2\) is neither a unit nor a zero divisor in \(\Z\).</p>
</div>
<div class="eg" data-label="Example: the integers mod 12">
<p>In \(\Z/12\Z\) the units are the classes prime to \(12\): \(\bar 1, \bar 5, \bar 7, \overline{11}\), each its own inverse (\(\bar 5 \cdot \bar 5 = \overline{25} = \bar 1\)). Every other nonzero class is a zero divisor: \(\bar 2 \cdot \bar 6 = \bar 3 \cdot \bar 4 = \bar 8 \cdot \bar 3 = \bar 9 \cdot \bar 4 = \overline{10} \cdot \bar 6 = \bar 0\). In general, if \(d = \gcd(a, n) \gt 1\) then \(\bar a \cdot \overline{n/d} = \bar 0\). So in \(\Z/n\Z\) every nonzero element is a unit or a zero divisor, and there are no zero divisors exactly when \(n\) is prime.</p>
</div>
<div class="def" data-label="Definition: integral domain">
<p>A commutative ring with identity \(1 \ne 0\) is an <b>integral domain</b> if it has no zero divisors.</p>
</div>
<div class="thm" data-label="Proposition 2 and Corollary 3">
<p><b>Cancellation.</b> Assume \(a, b, c\) are elements of any ring with \(a\) not a zero divisor. If \(ab = ac\), then either \(a = 0\) or \(b = c\). In particular this holds for any \(a, b, c\) in an integral domain.</p>
<p><b>Finite domains.</b> Any finite integral domain is a field.</p>
</div>
<div class="idea" data-label="Why it is true">
<p><b>Cancellation without division.</b> \(ab = ac\) means \(a(b - c) = 0\). If \(a \ne 0\) is not a zero divisor, the other factor must be \(0\). No inverse of \(a\) is used: in \(\Z\) you cancel a \(2\) without ever writing \(\tfrac12\).</p>
<p><b>On a finite set, injective means surjective.</b> In a finite integral domain, \(x \mapsto ax\) (with \(a \ne 0\)) is injective by cancellation, hence surjective because \(R\) is finite, hence it hits \(1\): some \(b\) has \(ab = 1\). This is the counting move that made the rows of a group table permutations. For \(\Z\) it fails only because \(\Z\) is infinite: \(x \mapsto 2x\) is injective and misses \(1\).</p>
</div>
<div class="warn" data-label="Pitfall: cancelling a zero divisor">
<p>In \(\Z/6\Z\), \(\bar 2 \cdot \bar 1 = \bar 2 \cdot \bar 4\) although \(\bar 1 \ne \bar 4\). Whether you may cancel depends on the element being cancelled, and \(\bar 2\) is a zero divisor there (\(\bar 2 \cdot \bar 3 = \bar 0\)). For the same reason a polynomial of degree \(2\) can have more than two roots over such a ring: \(x^2 - 1\) has the four roots \(\bar 1, \bar 3, \bar 5, \bar 7\) in \(\Z/8\Z\).</p>
</div>

<h2>Subrings and quadratic integer rings</h2>
<div class="def" data-label="Definition: subring">
<p>A <b>subring</b> of the ring \(R\) is a subgroup of \((R, +)\) that is closed under multiplication. Equivalently, it is a nonempty subset closed under subtraction and under multiplication.</p>
</div>
<div class="warn" data-label="Pitfall: the identity is not part of the definition">
<p>In this book a subring need not contain the \(1\) of \(R\), and need not have an identity at all: \(2\Z\) is a subring of \(\Z\). A subring can even have a <em>different</em> identity: \(\{\bar 0, \bar 3\}\) is a subring of \(\Z/6\Z\) whose identity is \(\bar 3\), since \(\bar 3 \cdot \bar 3 = \bar 9 = \bar 3\). Being a unit is also relative: \(2\) is not a unit in \(\Z\) and is a unit in \(\Q\).</p>
</div>
<div class="eg" data-label="Quadratic fields and quadratic integer rings">
<p>Let \(D\) be a squarefree integer other than \(1\). Then \(\Q(\sqrt D) = \{a + b\sqrt D : a, b \in \Q\}\) is a subfield of \(\C\): it is closed under multiplication because \((a + b\sqrt D)(c + d\sqrt D) = (ac + bdD) + (ad + bc)\sqrt D\), and inverses come from rationalizing the denominator. Inside it sits the subring \(\Z[\sqrt D] = \{a + b\sqrt D : a, b \in \Z\}\). When \(D \equiv 1 \pmod{4}\) there is a slightly larger subring \(\Z[\omega]\) with \(\omega = \frac{1 + \sqrt D}{2}\), closed under multiplication because \(\omega^2 = \omega + \frac{D - 1}{4}\). The <b>ring of integers</b> in \(\Q(\sqrt D)\) is \(\mathcal{O} = \Z[\omega] = \{a + b\omega : a, b \in \Z\}\), where</p>
\[\omega = \begin{cases} \sqrt D & \text{if } D \equiv 2, 3 \pmod{4}, \\[4pt] \dfrac{1 + \sqrt D}{2} & \text{if } D \equiv 1 \pmod{4}. \end{cases}\]
<p>For \(D = -1\) this is the ring \(\Z[i]\) of <b>Gaussian integers</b>.</p>
</div>
<div class="def" data-label="Definition: the field norm">
<p>For \(\alpha = a + b\sqrt D \in \Q(\sqrt D)\) write \(\bar\alpha = a - b\sqrt D\). The <b>field norm</b> is \(N(\alpha) = \alpha\bar\alpha = a^2 - Db^2 \in \Q\). It is multiplicative, \(N(\alpha\beta) = N(\alpha)N(\beta)\), it is nonzero for \(\alpha \ne 0\), and it takes integer values on \(\mathcal{O}\).</p>
</div>
<div class="idea" data-label="The norm turns a question about units into integer arithmetic">
<p>\(N\) is a multiplicative map from \(\mathcal{O}\) to \(\Z\), so it carries any factorization in \(\mathcal{O}\) to a factorization in \(\Z\), where everything is known. If \(\alpha\beta = 1\) then \(N(\alpha)N(\beta) = 1\) in \(\Z\), which forces \(N(\alpha) = \pm 1\). Conversely if \(\alpha\bar\alpha = \pm 1\), then \(\pm\bar\alpha\) is an inverse of \(\alpha\), and it lies in \(\mathcal{O}\). So <b>\(\alpha \in \mathcal{O}\) is a unit if and only if \(N(\alpha) = \pm 1\)</b>.</p>
<p>In \(\Z[i]\) the equation \(a^2 + b^2 = 1\) gives exactly four units, \(\pm 1\) and \(\pm i\). In \(\Z[\sqrt 2]\), \(N(1 + \sqrt 2) = 1 - 2 = -1\), so \(1 + \sqrt 2\) is a unit with inverse \(-1 + \sqrt 2\), and so is every power of it: infinitely many units. The same device drives the factorization theory of Chapter 8 (<a href="#s8-1">§8.1</a>, <a href="#s8-3">§8.3</a>).</p>
</div>

<h2>See it</h2>
<p>The figure colors the elements of \(\Z/n\Z\) by type. Try a prime \(n\) (no zero divisors at all), then \(n = 12\), then a prime power such as \(n = 8\) or \(n = 9\), where every zero divisor is nilpotent: some power of it is \(\bar 0\).</p>
<div class="demo" data-demo="znring" data-n="12"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>In \(\Z/18\Z\), is \(\bar 6\) a unit or a zero divisor?</summary><div class="sol">
<p>A zero divisor: \(\gcd(6, 18) = 6 \gt 1\), and \(\bar 6 \cdot \bar 3 = \overline{18} = \bar 0\) with \(\bar 3 \ne \bar 0\). It cannot also be a unit, because multiplying \(\bar 6 \cdot \bar 3 = \bar 0\) by an inverse of \(\bar 6\) would give \(\bar 3 = \bar 0\).</p>
</div></details>
<details class="ex"><summary>Is \(2 + \sqrt 3\) a unit in \(\Z[\sqrt 3]\)?</summary><div class="sol">
<p>Yes. \(N(2 + \sqrt 3) = 2^2 - 3 \cdot 1^2 = 1\), and the inverse is the conjugate: \((2 + \sqrt 3)(2 - \sqrt 3) = 1\). All powers \((2 + \sqrt 3)^n\) are units too, so \(\Z[\sqrt 3]\) has infinitely many units.</p>
</div></details>
<details class="ex"><summary>The set \(\{\bar 0, \bar 2, \bar 4\}\) is a subring of \(\Z/6\Z\). Does it have an identity? Is it a field?</summary><div class="sol">
<p>Yes to both. \(\bar 4 \cdot \bar 2 = \bar 8 = \bar 2\) and \(\bar 4 \cdot \bar 4 = \overline{16} = \bar 4\), so \(\bar 4\) is the identity of this subring, although it is not the identity of \(\Z/6\Z\). And \(\bar 2 \cdot \bar 2 = \bar 4\), so \(\bar 2\) is its own inverse. The subring is a field with three elements, sitting inside a ring that is not even an integral domain.</p>
</div></details>
<details class="ex"><summary>Where does the proof that a finite integral domain is a field use finiteness?</summary><div class="sol">
<p>In passing from "\(x \mapsto ax\) is injective" to "\(x \mapsto ax\) is surjective". Injectivity is cancellation and holds in every integral domain. In \(\Z\) the map \(x \mapsto 2x\) is injective but its image, the even integers, misses \(1\), so \(2\) gets no inverse.</p>
</div></details>
<details class="ex"><summary>Can a zero divisor of \(R\) become a unit in a larger ring \(S \supseteq R\)?</summary><div class="sol">
<p>No. If \(ab = 0\) with \(a, b \ne 0\) in \(R\), the same equation holds in \(S\), so \(a\) is still a zero divisor there, and a zero divisor is never a unit. An element that is neither can become a unit, as \(2 \in \Z \subseteq \Q\) shows. <a href="#s7-5">§7.5</a> proves this always works in a commutative ring.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>Sort the nonzero elements of a ring into units, zero divisors, and the rest. A unit can be divided by; a non-zero-divisor can at least be cancelled; a zero divisor allows neither. Integral domain means "no zero divisors", field means "every nonzero element is a unit", and for finite rings the two coincide. In \(\Z[\sqrt D]\) and its relatives, test for units with the norm.</p>
</div>`
  });

  DF.detail('s7-1', [
    { k: 'def', t: 'Ring; commutative ring; ring with identity', h: String.raw`
<p>(1) A <b>ring</b> \(R\) is a set together with two binary operations \(+\) and \(\times\) (called addition and multiplication) satisfying the following axioms:</p>
<ol>
<li>\((R, +)\) is an abelian group;</li>
<li>\(\times\) is associative: \((a \times b) \times c = a \times (b \times c)\) for all \(a, b, c \in R\);</li>
<li>the distributive laws hold in \(R\): for all \(a, b, c \in R\), \((a + b) \times c = (a \times c) + (b \times c)\) and \(a \times (b + c) = (a \times b) + (a \times c)\).</li>
</ol>
<p>(2) The ring \(R\) is <b>commutative</b> if multiplication is commutative.</p>
<p>(3) The ring \(R\) is said to <b>have an identity</b> (or contain a \(1\)) if there is an element \(1 \in R\) with \(1 \times a = a \times 1 = a\) for all \(a \in R\).</p>
<p>One writes \(ab\) for \(a \times b\). The additive identity is denoted \(0\) and the additive inverse of \(a\) is denoted \(-a\).</p>` },
    { k: 'rem', t: 'With an identity, commutativity of addition is forced', h: String.raw`
<p>If \(R\) has a \(1\), the axiom that \((R, +)\) is <em>abelian</em> follows from the other axioms. Expand \((1 + 1)(a + b)\) with each distributive law:</p>
\[\begin{aligned} (1 + 1)(a + b) & = 1(a + b) + 1(a + b) = a + b + a + b, \\ (1 + 1)(a + b) & = (1 + 1)a + (1 + 1)b = a + a + b + b . \end{aligned}\]
<p>Cancelling \(a\) on the left and \(b\) on the right in the group \((R, +)\) gives \(b + a = a + b\).</p>` },
    { k: 'def', t: 'Division ring; field', h: String.raw`
<p>A ring \(R\) with identity \(1\), where \(1 \ne 0\), is called a <b>division ring</b> (or <b>skew field</b>) if every nonzero element \(a \in R\) has a multiplicative inverse, i.e., there exists \(b \in R\) such that \(ab = ba = 1\). A commutative division ring is called a <b>field</b>.</p>` },
    { k: 'ex', t: 'First examples: trivial rings, the integers, the classical fields, residue classes', h: String.raw`
<p>(1) If \((R, +)\) is any abelian group, defining \(a \times b = 0\) for all \(a, b\) makes \(R\) a commutative ring, called a <b>trivial ring</b>. If \(R \ne \{0\}\) it has no identity. The <b>zero ring</b> \(R = \{0\}\) is the only ring in which \(1 = 0\).</p>
<p>(2) The integers \(\Z\) under the usual operations form a commutative ring with identity. \(\Z - \{0\}\) is not a group under multiplication, so \(\Z\) is not a field.</p>
<p>(3) \(\Q\), \(\R\) and \(\C\) are commutative rings with identity; in fact they are fields.</p>
<p>(4) The quotient group \(\Z/n\Z\) is a commutative ring with identity (the class of \(1\)) under addition and multiplication of residue classes. That multiplication of classes is well defined is a special case of the quotient ring construction of <a href="#s7-3">§7.3</a>.</p>` },
    { k: 'ex', t: 'The Hamilton quaternions', h: String.raw`
<p>(5) The <b>real Hamilton quaternions</b> \(\mathbb{H}\) are the elements \(a + bi + cj + dk\) with \(a, b, c, d \in \R\). Addition is componentwise. Multiplication is defined by expanding with the distributive law and simplifying with</p>
\[i^2 = j^2 = k^2 = -1, \qquad ij = -ji = k, \quad jk = -kj = i, \quad ki = -ik = j,\]
<p>where real coefficients commute with \(i, j, k\). For example</p>
\[\begin{aligned} (1 + i + 2j)(j + k) & = j + k + ij + ik + 2j^2 + 2jk \\ & = j + k + k - j - 2 + 2i = -2 + 2i + 2k . \end{aligned}\]
<p>\(\mathbb{H}\) is a noncommutative ring with identity \(1 = 1 + 0i + 0j + 0k\) (associativity is a longer direct check). It is a division ring: for a nonzero quaternion,</p>
\[(a + bi + cj + dk)^{-1} = \frac{a - bi - cj - dk}{a^2 + b^2 + c^2 + d^2} .\]
<p>The <b>rational Hamilton quaternions</b>, with \(a, b, c, d \in \Q\), form a division ring in the same way.</p>` },
    { k: 'ex', t: 'Rings of functions; rings without an identity', h: String.raw`
<p>(6) Let \(X\) be a nonempty set and \(A\) a ring. The set of all functions \(f : X \to A\) is a ring under pointwise operations \((f + g)(x) = f(x) + g(x)\), \((fg)(x) = f(x)g(x)\). It is commutative if and only if \(A\) is, and has a \(1\) if and only if \(A\) does (the constant function \(1\)). If \(X\) and \(A\) carry more structure one obtains other rings of functions, for example the continuous functions \([0, 1] \to \R\), a commutative ring with \(1\).</p>
<p>(7) The even integers \(2\Z\) form a commutative ring without identity. So do the functions \(f : \R \to \R\) with <b>compact support</b> (those vanishing outside some bounded interval \([a, b]\)), and the continuous functions with compact support: an identity would have to take the value \(1\) everywhere, and then it would not have compact support.</p>` },
    { k: 'prop', n: 'Proposition 1', t: 'Arithmetic with 0 and with negatives', h: String.raw`
<p>Let \(R\) be a ring. Then</p>
<ol>
<li>\(0a = a0 = 0\) for all \(a \in R\);</li>
<li>\((-a)b = a(-b) = -(ab)\) for all \(a, b \in R\);</li>
<li>\((-a)(-b) = ab\) for all \(a, b \in R\);</li>
<li>if \(R\) has an identity \(1\), then the identity is unique and \(-a = (-1)a\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p><span class="step">(1)</span> \(0a = (0 + 0)a = 0a + 0a\). Cancelling \(0a\) in the additive group gives \(0a = 0\). Likewise \(a0 = a(0 + 0) = a0 + a0\) gives \(a0 = 0\).</p>
<p><span class="step">(2)</span> \(ab + (-a)b = (a + (-a))b = 0b = 0\), so \((-a)b\) is the additive inverse of \(ab\). Similarly \(ab + a(-b) = a(b + (-b)) = a0 = 0\).</p>
<p><span class="step">(3)</span> Apply (2) twice: \((-a)(-b) = -(a(-b)) = -(-(ab)) = ab\).</p>
<p><span class="step">(4)</span> If \(1\) and \(1'\) are both identities then \(1 = 1 \cdot 1' = 1'\). By (2), \((-1)a = -(1a) = -a\).</p>` },
    { k: 'def', t: 'Zero divisor; unit; group of units', h: String.raw`
<p>Let \(R\) be a ring.</p>
<p>(1) A nonzero element \(a\) of \(R\) is called a <b>zero divisor</b> if there is a nonzero element \(b\) in \(R\) such that either \(ab = 0\) or \(ba = 0\).</p>
<p>(2) Assume \(R\) has an identity \(1 \ne 0\). An element \(u\) of \(R\) is called a <b>unit</b> in \(R\) if there is some \(v\) in \(R\) such that \(uv = vu = 1\). The set of units in \(R\) is denoted \(R^\times\).</p>` },
    { k: 'rem', t: 'Units form a group; a zero divisor is never a unit', h: String.raw`
<p>The units of \(R\) form a group under multiplication, the <b>group of units</b> \(R^\times\). In this language a field is a commutative ring \(F\) with identity \(1 \ne 0\) in which every nonzero element is a unit, i.e., \(F^\times = F - \{0\}\).</p>
<p>A zero divisor can never be a unit. In particular a field has no zero divisors.</p>`, pl: 'Proof', p: String.raw`
<p>\(1\) is a unit; if \(u, v\) are units then \(v^{-1}u^{-1}\) is a two-sided inverse of \(uv\); the inverse of a unit is a unit; associativity is inherited from \(R\). So \(R^\times\) is a group.</p>
<p>Suppose \(a\) is a unit, with \(va = 1\), and \(ab = 0\) for some \(b\). Then \(b = 1b = (va)b = v(ab) = v0 = 0\). Similarly \(ba = 0\) forces \(b = 0\) (multiply on the right by an inverse of \(a\)). So no nonzero \(b\) is annihilated by \(a\), and \(a\) is not a zero divisor.</p>` },
    { k: 'ex', t: String.raw`Units and zero divisors in \(\Z\) and \(\Z/n\Z\)`, h: String.raw`
<p>(1) \(\Z\) has no zero divisors and its only units are \(\pm 1\): \(\Z^\times = \{\pm 1\}\). Every nonzero integer has an inverse in the larger ring \(\Q\), so being a unit depends on the ring in which the element is viewed.</p>
<p>(2) Let \(n \ge 2\). In \(\Z/n\Z\) the elements \(\bar u\) with \(\gcd(u, n) = 1\) are units (if \(ux + ny = 1\) then \(\bar u \bar x = \bar 1\); the existence of \(x, y\) is proved in Chapter 8). So the notation \((\Z/n\Z)^\times\) of Chapter 1 agrees with the group of units.</p>
<p>If \(a\) is a nonzero integer not relatively prime to \(n\), then \(\bar a\) is zero or a zero divisor: let \(d = \gcd(a, n) \gt 1\) and \(b = n/d\). Then \(0 \lt b \lt n\), so \(\bar b \ne \bar 0\), while \(ab = (a/d)n\) is divisible by \(n\), so \(\bar a \bar b = \bar 0\).</p>
<p>Hence every nonzero element of \(\Z/n\Z\) is either a unit or a zero divisor, and \(\Z/n\Z\) is a field if and only if \(n\) is prime.</p>` },
    { k: 'ex', t: 'Units and zero divisors in rings of functions', h: String.raw`
<p>(3) Let \(R\) be the ring of all functions \([0, 1] \to \R\). The units are the functions that are nonzero at every point. If \(f\) is not a unit and not zero, then \(f\) is a zero divisor: let \(g(x) = 0\) where \(f(x) \ne 0\) and \(g(x) = 1\) where \(f(x) = 0\); then \(g \ne 0\) and \(fg = 0\).</p>
<p>(4) Let \(R\) be the ring of all <em>continuous</em> functions \([0, 1] \to \R\). The units are still the functions that are nonzero at every point, but now there are elements that are neither units nor zero divisors, for instance \(f(x) = x - \tfrac12\): if \(fg = 0\) then \(g(x) = 0\) for all \(x \ne \tfrac12\), and then \(g = 0\) by continuity. There are zero divisors too: let \(f(x) = 0\) for \(0 \le x \le \tfrac12\) and \(f(x) = x - \tfrac12\) for \(\tfrac12 \le x \le 1\), and let \(g(x) = f(1 - x)\). Both are nonzero and continuous, and \(fg = 0\).</p>` },
    { k: 'ex', t: String.raw`Quadratic fields \(\Q(\sqrt D)\)`, h: String.raw`
<p>(5) Let \(D\) be a rational number that is not a perfect square in \(\Q\) and define</p>
\[\Q(\sqrt D) = \{a + b\sqrt D : a, b \in \Q\} \subseteq \C .\]
<p>It is closed under subtraction, and \((a + b\sqrt D)(c + d\sqrt D) = (ac + bdD) + (ad + bc)\sqrt D\) shows it is closed under multiplication, so it is a commutative ring with identity (a subring of \(\C\)). Since \(D\) is not a square, every element is written uniquely as \(a + b\sqrt D\), and \(a^2 - Db^2 \ne 0\) unless \(a = b = 0\). Hence for a nonzero element</p>
\[(a + b\sqrt D)^{-1} = \frac{a - b\sqrt D}{a^2 - Db^2} \in \Q(\sqrt D),\]
<p>and \(\Q(\sqrt D)\) is a field, called a <b>quadratic field</b>.</p>
<p>Writing \(D = f^2 D'\) with \(f \in \Q\) and \(D'\) a squarefree integer, \(\sqrt D = f\sqrt{D'}\) and so \(\Q(\sqrt D) = \Q(\sqrt{D'})\). Thus one may always take \(D\) to be a squarefree integer. For example \(\Q(\sqrt{8/5}) = \Q(\sqrt{10})\), since \(8/5 = (2/5)^2 \cdot 10\).</p>` },
    { k: 'def', t: 'Integral domain', h: String.raw`
<p>A commutative ring with identity \(1 \ne 0\) is called an <b>integral domain</b> if it has no zero divisors.</p>` },
    { k: 'prop', n: 'Proposition 2', t: 'Cancellation by an element that is not a zero divisor', h: String.raw`
<p>Assume \(a\), \(b\) and \(c\) are elements of any ring with \(a\) not a zero divisor. If \(ab = ac\), then either \(a = 0\) or \(b = c\) (so a nonzero \(a\) that is not a zero divisor may be cancelled). In particular, if \(a, b, c\) are any elements in an integral domain and \(ab = ac\), then either \(a = 0\) or \(b = c\).</p>`, pl: 'Proof', p: String.raw`
<p>If \(ab = ac\) then \(a(b - c) = 0\) by the distributive law (and Proposition 1). If \(a \ne 0\) and \(b - c \ne 0\), this equation would exhibit \(a\) as a zero divisor. So either \(a = 0\) or \(b - c = 0\). The second statement follows because an integral domain has no zero divisors at all.</p>` },
    { k: 'cor', n: 'Corollary 3', t: 'A finite integral domain is a field', h: String.raw`
<p>Any finite integral domain is a field.</p>`, pl: 'Proof', p: String.raw`
<p>Let \(R\) be a finite integral domain and let \(a\) be a nonzero element of \(R\). By the cancellation law the map \(x \mapsto ax\) from \(R\) to \(R\) is injective. Since \(R\) is finite, this map is also surjective. In particular there is some \(b \in R\) with \(ab = 1\), so \(a\) is a unit (\(R\) is commutative). Since \(a\) was an arbitrary nonzero element, \(R\) is a field.</p>` },
    { k: 'rem', t: 'Wedderburn’s Theorem (stated only)', h: String.raw`
<p>A finite division ring is necessarily commutative, i.e., is a field (Wedderburn). The book does not prove this here; a proof is outlined in the exercises of §13.6. Together with Corollary 3 it shows that for finite rings with \(1 \ne 0\) and no zero divisors, commutativity comes for free.</p>` },
    { k: 'def', t: 'Subring', h: String.raw`
<p>A <b>subring</b> of the ring \(R\) is a subgroup of \(R\) that is closed under multiplication.</p>
<p>In other words, a subset \(S\) of \(R\) is a subring if the operations of \(R\), restricted to \(S\), make \(S\) a ring. To show that a subset is a subring it suffices to check that it is nonempty and closed under subtraction and under multiplication.</p>` },
    { k: 'ex', t: 'Subrings', h: String.raw`
<p>(1) \(\Z\) is a subring of \(\Q\) and \(\Q\) is a subring of \(\R\). The relation "is a subring of" is transitive.</p>
<p>(2) \(2\Z\) is a subring of \(\Z\), as is \(n\Z\) for any integer \(n\). The ring \(\Z/n\Z\) is <em>not</em> a subring (or a subgroup) of \(\Z\) for any \(n \ge 2\).</p>
<p>(3) The ring of all continuous functions from \(\R\) to \(\R\) is a subring of the ring of all functions from \(\R\) to \(\R\). The ring of all differentiable functions from \(\R\) to \(\R\) is a subring of both.</p>
<p>(4) \(\Z + \Z i + \Z j + \Z k\), the <b>integral quaternions</b>, form a subring of the real or the rational quaternions. This ring is not a division ring (\(2\) has no inverse in it).</p>
<p>(5) If \(R\) is a subring of a field \(F\) that contains the identity of \(F\), then \(R\) is an integral domain. The converse is also true: any integral domain is contained in a field (<a href="#s7-5">§7.5</a>).</p>` },
    { k: 'ex', t: 'Quadratic integer rings; the Gaussian integers', h: String.raw`
<p>Let \(D\) be a squarefree integer. The subset \(\Z[\sqrt D] = \{a + b\sqrt D : a, b \in \Z\}\) is a subring of the quadratic field \(\Q(\sqrt D)\). If \(D \equiv 1 \pmod{4}\), the slightly larger subset</p>
\[\Z\Big[\tfrac{1 + \sqrt D}{2}\Big] = \Big\{a + b\,\tfrac{1 + \sqrt D}{2} : a, b \in \Z\Big\}\]
<p>is also a subring: with \(\omega = \frac{1 + \sqrt D}{2}\),</p>
\[(a + b\omega)(c + d\omega) = \Big(ac + bd\,\frac{D - 1}{4}\Big) + (ad + bc + bd)\,\omega,\]
<p>and \(\frac{D - 1}{4}\) is an integer by the congruence on \(D\). Define \(\mathcal{O} = \mathcal{O}_{\Q(\sqrt D)} = \Z[\omega] = \{a + b\omega : a, b \in \Z\}\), where</p>
\[\omega = \begin{cases} \sqrt D & \text{if } D \equiv 2, 3 \pmod{4}, \\[4pt] \dfrac{1 + \sqrt D}{2} & \text{if } D \equiv 1 \pmod{4}. \end{cases}\]
<p>This is the <b>ring of integers</b> in the quadratic field \(\Q(\sqrt D)\). (It is the integral closure of \(\Z\) in \(\Q(\sqrt D)\); see §15.3 of the book.)</p>
<p>For \(D = -1\) one obtains the ring \(\Z[i]\) of <b>Gaussian integers</b>, the complex numbers \(a + bi\) with \(a, b \in \Z\).</p>` },
    { k: 'rem', t: String.raw`The field norm, and the units of \(\mathcal{O}\)`, h: String.raw`
<p>Define the <b>field norm</b> \(N : \Q(\sqrt D) \to \Q\) by</p>
\[N(a + b\sqrt D) = (a + b\sqrt D)(a - b\sqrt D) = a^2 - Db^2 .\]
<p>It is nonzero on nonzero elements and multiplicative: \(N(\alpha\beta) = N(\alpha)N(\beta)\). On \(\mathcal{O}\) it is \(N(a + b\omega) = (a + b\omega)(a + b\bar\omega)\), that is,</p>
\[N(a + b\omega) = \begin{cases} a^2 - Db^2 & \text{if } D \equiv 2, 3 \pmod{4}, \\[4pt] a^2 + ab + \dfrac{1 - D}{4}\,b^2 & \text{if } D \equiv 1 \pmod{4}, \end{cases}\]
<p>where \(\bar\omega = -\sqrt D\) or \(\frac{1 - \sqrt D}{2}\) respectively; so \(N(\alpha) \in \Z\) for \(\alpha \in \mathcal{O}\).</p>
<p><b>An element \(\alpha \in \mathcal{O}\) is a unit in \(\mathcal{O}\) if and only if \(N(\alpha) = \pm 1\).</b></p>`, pl: 'Proof', p: String.raw`
<p>If \(\alpha = a + b\omega\) has norm \(\pm 1\), then \(\alpha \cdot (a + b\bar\omega) = \pm 1\), so \(\pm(a + b\bar\omega)\) is an inverse of \(\alpha\). It lies in \(\mathcal{O}\) because \(\bar\omega = -\omega\) or \(1 - \omega\).</p>
<p>Conversely, if \(\alpha\beta = 1\) with \(\alpha, \beta \in \mathcal{O}\), then \(N(\alpha)N(\beta) = N(1) = 1\). Both factors are integers, so \(N(\alpha) = \pm 1\).</p>
<p>Multiplicativity itself: writing \(\bar\alpha\) for the conjugate \(a - b\sqrt D\), one checks \(\overline{\alpha\beta} = \bar\alpha\bar\beta\), so \(N(\alpha\beta) = \alpha\beta\,\bar\alpha\bar\beta = N(\alpha)N(\beta)\).</p>` },
    { k: 'ex', t: 'Units in quadratic integer rings; Pell’s equation', h: String.raw`
<p>\(D = -1\): the units of \(\Z[i]\) are the \(a + bi\) with \(a^2 + b^2 = \pm 1\), so \(\Z[i]^\times = \{\pm 1, \pm i\}\).</p>
<p>\(D = -3\): the units of \(\mathcal{O} = \Z[(1 + \sqrt{-3})/2]\) are given by \(a^2 + ab + b^2 = \pm 1\), i.e. \((2a + b)^2 + 3b^2 = 4\). This gives the six units \(\{\pm 1, \pm\rho, \pm\rho^2\}\) with \(\rho = (-1 + \sqrt{-3})/2\).</p>
<p>For any other \(D \lt 0\) the only units are \(\pm 1\).</p>
<p>\(D \gt 0\): the group of units \(\mathcal{O}^\times\) is always infinite (stated without proof). For example \(1 + \sqrt 2\) is a unit in \(\Z[\sqrt 2]\) of norm \(-1\), with inverse \(-1 + \sqrt 2\), and its powers are distinct units; in fact \(\Z[\sqrt 2]^\times = \{\pm(1 + \sqrt 2)^n : n \in \Z\}\). Finding the units amounts to solving \(x^2 - Dy^2 = \pm 1\) in integers (<b>Pell's equation</b>, when \(D \equiv 2, 3 \pmod{4}\)).</p>` }
  ]);
})();
