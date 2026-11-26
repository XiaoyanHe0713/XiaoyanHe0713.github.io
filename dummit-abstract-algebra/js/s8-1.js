/* §8.1 Euclidean Domains */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c8', {
    id: 's8-1', num: '8.1', title: 'Euclidean Domains', page: 270,
    blurb: 'Norms, division with a smaller remainder, the Euclidean Algorithm, gcds as linear combinations, and two tests for not being Euclidean.',
    html: String.raw`
<p class="lede">A Euclidean Domain is an integral domain in which you can divide with a remainder that is smaller than the divisor, where "smaller" is measured by a function to the nonnegative integers. That single ability drives the Euclidean Algorithm, writes a greatest common divisor as a linear combination \(ax + by\), and forces every ideal to consist of the multiples of one element.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: remainders that are forced to shrink">
<p>Long division in \(\Z\) never asks for an exact quotient. It asks for a multiple \(qb\) of the divisor that lands <em>close</em> to \(a\), close enough that the leftover \(r = a - qb\) is smaller than \(b\) itself. A <b>norm</b> is a gauge of size with values in \(\{0, 1, 2, \dots\}\), and a Euclidean Domain is a ring in which such a close multiple always exists.</p>
<p>The only property of the nonnegative integers that gets used is that they cannot decrease forever. That allows two moves, and the whole section consists of these two moves:</p>
<ul>
<li><b>Keep dividing.</b> Each new remainder is smaller than the last, so the process stops. This is the Euclidean Algorithm.</li>
<li><b>Take the smallest.</b> Any nonempty set of elements has a member of least norm. Divide another member by it: if the remainder is again in the set, it is too small to be there, so it must be \(0\). This is why ideals are principal.</li>
</ul>
</div>

<h2>Norms and the Division Algorithm</h2>
<div class="def" data-label="Definition: norm, Euclidean Domain">
<p>A <b>norm</b> on an integral domain \(R\) is any function \(N : R \to \Z^+ \cup \{0\}\) with \(N(0) = 0\). It is a <b>positive norm</b> if \(N(a) \gt 0\) for all \(a \ne 0\).</p>
<p>\(R\) is a <b>Euclidean Domain</b> (or possesses a <b>Division Algorithm</b>) if there is a norm \(N\) on \(R\) such that for any \(a, b \in R\) with \(b \ne 0\) there exist \(q, r \in R\) with
\[ a = qb + r, \qquad r = 0 \ \text{ or } \ N(r) \lt N(b). \]
The element \(q\) is the <b>quotient</b> and \(r\) the <b>remainder</b> of the division.</p>
</div>
<div class="idea" data-label="What the definition does not ask for">
<p>Nothing ties \(N\) to the ring operations. It need not be multiplicative, and \(N(a) \le N(ab)\) is not assumed. The quotient and remainder need not be unique either: in \(\Z\) with \(N(a) = \abs{a}\), both \(5 = 2 \cdot 2 + 1\) and \(5 = 3 \cdot 2 - 1\) are legal divisions of \(5\) by \(2\).</p>
<p>The norm is scaffolding. It is there to make descent arguments stop, and a ring is Euclidean if <em>some</em> norm works. So to show that a ring is <em>not</em> Euclidean you must defeat every conceivable norm at once, and that takes an indirect argument (the last heading below).</p>
</div>
<div class="scroll-x"><table class="tbl">
<tr><th>Ring</th><th>Norm</th><th>How to divide one element by another</th></tr>
<tr><td>A field \(F\)</td><td>any, for instance \(N = 0\)</td><td>\(q = ab^{-1}\) and \(r = 0\). No remainder ever appears.</td></tr>
<tr><td>\(\Z\)</td><td>\(\abs{a}\)</td><td>For \(b \gt 0\), \(a\) lies in one interval \([kb, (k+1)b)\); take \(q = k\).</td></tr>
<tr><td>\(F[x]\), \(F\) a field</td><td>\(\deg p(x)\)</td><td>Long division: cancel the top term by dividing leading coefficients (Chapter 9).</td></tr>
<tr><td>\(\Z[i]\)</td><td>\(a^2 + b^2\)</td><td>Compute \(\alpha/\beta\) in \(\Q(i)\) and round both coordinates to the nearest integers.</td></tr>
<tr><td>A discrete valuation ring</td><td>the valuation \(\nu\)</td><td>If \(\nu(a) \ge \nu(b)\) then \(b \mid a\) and \(r = 0\); otherwise \(q = 0\), \(r = a\).</td></tr>
</table></div>
<div class="idea" data-label="How to picture division in the Gaussian integers">
<p>The multiples of \(\beta\) are the points \(q\beta\) with \(q \in \Z[i]\). They form a square grid in the plane: the grid \(\Z[i]\) rotated and stretched by \(\beta\), with squares of side \(\abs{\beta} = \sqrt{N(\beta)}\). The point \(\alpha\) sits in one of these squares, and no point of a square is farther than half a diagonal, \(\abs{\beta}/\sqrt 2\), from the nearest corner. If that corner is \(q\beta\), the remainder \(r = \alpha - q\beta\) has \(N(r) \le \tfrac12 N(\beta)\). The second figure below draws exactly this.</p>
<p>The same picture shows why \(\Z[\sqrt{-5}]\) is in trouble. There the multiples of \(\beta\) form a grid of rectangles with sides \(\abs{\beta}\) and \(\sqrt 5\,\abs{\beta}\), and the center of a rectangle is at distance \(\tfrac{\sqrt 6}{2}\abs{\beta} \gt \abs{\beta}\) from every corner. Rounding no longer produces a smaller remainder. (That defeats only this one norm; the proof that no norm works comes below.)</p>
</div>
<div class="eg" data-label="Example: one division, then a gcd">
<p>Divide \(\alpha = 7 + 5i\) by \(\beta = 3 + i\) in \(\Z[i]\). In \(\Q(i)\),
\[ \frac{7 + 5i}{3 + i} = \frac{(7 + 5i)(3 - i)}{10} = \frac{13}{5} + \frac{4}{5}\,i . \]
The nearest Gaussian integer is \(q = 3 + i\), and \(r = (7 + 5i) - (3 + i)(3 + i) = -1 - i\), with \(N(r) = 2 \lt 10 = N(\beta)\). One more step: \(3 + i = (-2 + i)(-1 - i)\) exactly. The last nonzero remainder is \(-1 - i\), so \(1 + i\) (the same element up to a unit) is a greatest common divisor of \(7 + 5i\) and \(3 + i\).</p>
</div>

<h2>Divisibility, ideals and greatest common divisors</h2>
<div class="def" data-label="Definition: divides, greatest common divisor">
<p>Let \(R\) be a commutative ring and \(a, b \in R\) with \(b \ne 0\). Then \(b\) <b>divides</b> \(a\), written \(b \mid a\), if \(a = bx\) for some \(x \in R\). A <b>greatest common divisor</b> of \(a\) and \(b\) is a nonzero element \(d\) such that (i) \(d \mid a\) and \(d \mid b\), and (ii) if \(d' \mid a\) and \(d' \mid b\) then \(d' \mid d\).</p>
</div>
<div class="idea" data-label="To divide is to contain">
<p>In a commutative ring with \(1\), \(b \mid a \iff a \in (b) \iff (a) \subseteq (b)\). The order reverses: a <em>divisor</em> generates a <em>bigger</em> ideal. Through this dictionary a common divisor of \(a\) and \(b\) is a principal ideal \((d)\) containing the ideal \((a, b)\), and a gcd generates the <em>smallest principal</em> ideal containing \((a, b)\). "Greatest" means greatest in the divisibility order; a general ring has no other way to compare sizes.</p>
<p>Two consequences are immediate. If \((a, b)\) happens to be principal, \((a, b) = (d)\), then \(d\) is a gcd, and because \(d \in (a, b)\) it comes with a formula \(d = ax + by\) (Proposition 2). And two generators of the same principal ideal in an integral domain differ by a unit, so a gcd is determined up to a unit (Proposition 3): up to sign in \(\Z\), and up to the four units \(\pm 1, \pm i\) in the Gaussian integers.</p>
</div>
<div class="thm" data-label="Proposition 1">
<p>Every ideal in a Euclidean Domain is principal. More precisely, if \(I\) is any nonzero ideal in the Euclidean Domain \(R\), then \(I = (d)\), where \(d\) is any nonzero element of \(I\) of minimum norm.</p>
</div>
<div class="idea" data-label="Why it is true">
<p>Take the smallest. Let \(d \ne 0\) have least norm in \(I\), and divide any \(a \in I\) by it: \(a = qd + r\). The remainder \(r = a - qd\) is again in \(I\), because an ideal is closed under subtraction and under multiplication by ring elements. A nonzero \(r\) would be an element of \(I\) with norm below the minimum. So \(r = 0\) and \(a \in (d)\). This is the proof that every subgroup of \(\Z\) is \(d\Z\), with the absolute value replaced by \(N\).</p>
</div>
<div class="thm" data-label="Theorem 4 (the Euclidean Algorithm finds the gcd)">
<p>Let \(R\) be a Euclidean Domain and let \(a, b \in R\) be nonzero. Divide repeatedly,
\[ \begin{aligned} & a = q_0 b + r_0, \quad b = q_1 r_0 + r_1, \quad r_0 = q_2 r_1 + r_2, \quad \dots \\ & r_{n-2} = q_n r_{n-1} + r_n, \quad r_{n-1} = q_{n+1} r_n, \end{aligned} \]
and let \(d = r_n\) be the last nonzero remainder. Then \(d\) is a greatest common divisor of \(a\) and \(b\), and \((d) = (a, b)\). In particular \(d = ax + by\) for some \(x, y \in R\).</p>
</div>
<div class="idea" data-label="Why it is true: the ideal never changes">
<p>One division \(a = qb + r\) gives \((a, b) = (b, r)\): the element \(r = a - qb\) lies in \((a, b)\), and \(a = qb + r\) lies in \((b, r)\). So the algorithm walks along a chain of equal ideals
\[ (a, b) = (b, r_0) = (r_0, r_1) = \cdots = (r_{n-1}, r_n) = (r_n), \]
trading the pair of generators for a smaller pair each time, until one generator is redundant. It stops because \(N(b) \gt N(r_0) \gt N(r_1) \gt \cdots\) cannot go on forever. Back-substitution through the same equations is the bookkeeping that expresses \(r_n\) through \(a\) and \(b\).</p>
</div>
<div class="eg" data-label="Example: the book’s pair 2210 and 1131">
<p>\[ \begin{aligned} 2210 & = 1 \cdot 1131 + 1079 \\ 1131 & = 1 \cdot 1079 + 52 \\ 1079 & = 20 \cdot 52 + 39 \\ 52 & = 1 \cdot 39 + 13 \\ 39 & = 3 \cdot 13 \end{aligned} \]
The last nonzero remainder is \(13\). Solving upward,
\[ \begin{aligned} 13 & = 52 - 39 = 21 \cdot 52 - 1079 \\ & = 21 \cdot 1131 - 22 \cdot 1079 = (-22) \cdot 2210 + 43 \cdot 1131 . \end{aligned} \]
Since \((2210, 1131) = (13)\), the equation \(2210x + 1131y = N\) has integer solutions exactly when \(13 \mid N\).</p>
</div>
<div class="warn" data-label="Pitfall: a gcd is not always a linear combination">
<p>The formula \(d = ax + by\) belongs to rings where \((a, b)\) is principal. It is not a property of gcds as such. In \(\Z[x]\) the only principal ideal containing both \(2\) and \(x\) is the whole ring, so \(1\) is a gcd of \(2\) and \(x\). But \(1 \ne 2p(x) + xq(x)\) for any \(p, q \in \Z[x]\), because the right side has even constant term. The ideal \((2, x)\) is strictly smaller than the smallest principal ideal \((1)\) above it. "Gcds exist" and "gcds are linear combinations" are different properties, and §8.3 separates them for good.</p>
</div>

<h2>Showing that a ring is not Euclidean</h2>
<p>Since any norm at all is allowed, a non-Euclidean ring has to be caught by a consequence that does not mention the norm. The book uses two.</p>
<p><b>Test 1: a nonprincipal ideal.</b> By Proposition 1, a single ideal that is not principal rules out every norm. \(\Z[x]\) is not Euclidean because of \((2, x)\). \(\Z[\sqrt{-5}]\) is not Euclidean because of \(I = (3, 2 + \sqrt{-5})\): a generator \(a + b\sqrt{-5}\) would have norm \(a^2 + 5b^2\) dividing \(N(3) = 9\). Norm \(3\) is impossible. Norm \(9\) forces the generator to be \(\pm 3\), which does not divide \(2 + \sqrt{-5}\). Norm \(1\) would make \(I\) the whole ring, and it is not.</p>
<p><b>Test 2: no universal side divisor.</b> This test is for rings in which every ideal <em>is</em> principal, where Test 1 has nothing to find.</p>
<div class="def" data-label="Definition: universal side divisor">
<p>For an integral domain \(R\) let \(\widetilde R = R^\times \cup \{0\}\), the units of \(R\) together with \(0\). An element \(u \in R - \widetilde R\) is a <b>universal side divisor</b> if for every \(x \in R\) there is some \(z \in \widetilde R\) such that \(u\) divides \(x - z\). In other words, every \(x\) can be written \(x = qu + z\) with \(z\) either zero or a unit.</p>
</div>
<div class="thm" data-label="Proposition 5">
<p>Let \(R\) be an integral domain that is not a field. If \(R\) is a Euclidean Domain, then there are universal side divisors in \(R\).</p>
</div>
<div class="idea" data-label="Why it is true, and how to picture it">
<p>Take the smallest again, this time among the nonzero nonunits. If \(u\) has least norm among them, then dividing any \(x\) by \(u\) leaves a remainder that is \(0\) or has norm below \(N(u)\), hence is \(0\) or a unit.</p>
<p>In terms of the quotient ring, \(u\) is a universal side divisor exactly when every coset of \((u)\) contains \(0\) or a unit. In \(\Z\), \(u = 2\) works (cosets of \(0, 1\)) and \(u = 3\) works (cosets of \(0, 1, -1\)); nothing larger can, since \(\Z\) has only two units. In \(F[x]\), \(u = x - c\) works, because remainders are constants. In \(\Z[i]\), \(u = 1 + i\) works: modulo \(1 + i\) we have \(i \equiv -1\) and \(2 \equiv 0\), so every element is congruent to \(0\) or \(1\). A ring with few units and no small elements has no room for such a \(u\).</p>
</div>
<div class="eg" data-label="Example: a ring that fails Test 2">
<p>Let \(R = \Z[\omega]\) with \(\omega = (1 + \sqrt{-19})/2\), and field norm \(N(a + b\omega) = a^2 + ab + 5b^2 = (a + b/2)^2 + \tfrac{19}{4}b^2\). If \(b \ne 0\) this is at least \(5\), so the only elements of norm less than \(4\) are \(0\) and \(\pm 1\). The units are \(\pm 1\) and \(\widetilde R = \{0, \pm 1\}\).</p>
<p>Suppose \(u\) is a universal side divisor. Taking \(x = 2\), \(u\) divides one of \(2 - 0\), \(2 - 1\), \(2 + 1\), so \(u\) is a nonunit divisor of \(2\) or of \(3\). If \(2 = \alpha\beta\) then \(4 = N(\alpha)N(\beta)\), and since norm \(2\) does not occur, one factor has norm \(1\). The same works for \(3\) and \(9\). So \(u \in \{\pm 2, \pm 3\}\). Now take \(x = \omega\): none of \(\omega,\ \omega + 1,\ \omega - 1\) is divisible by \(2\) or \(3\), because a multiple of \(2\) or \(3\) has both of its coordinates divisible by that number, and here the coefficient of \(\omega\) is \(1\). No \(u\) exists, so \(R\) is not Euclidean with respect to any norm. §8.2 shows that every ideal of \(R\) is nevertheless principal.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="euclid" data-a="2210" data-b="1131"></div>
<p>The first figure starts with the book's pair. Try two consecutive Fibonacci numbers such as \(89\) and \(55\): every quotient except the last is \(1\), so the remainders shrink as slowly as they possibly can. The second figure is the grid picture of division in \(\Z[i]\).</p>
<div class="demo" data-demo="gauss-div"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>In \(\Z[i]\), how many valid quotient and remainder pairs are there for \(3 + 2i\) divided by \(1 + i\)?</summary><div class="sol">
<p>Four. In \(\Q(i)\), \(\dfrac{3 + 2i}{1 + i} = \dfrac{(3 + 2i)(1 - i)}{2} = \dfrac52 - \dfrac12\,i\), and both coordinates are halfway between integers. The four nearest Gaussian integers \(2,\ 3,\ 2 - i,\ 3 - i\) give remainders \(1,\ -i,\ i,\ -1\), each of norm \(1 \lt 2 = N(1 + i)\). All four are legal. Since every remainder is a unit, \(\gcd(3 + 2i, 1 + i) = 1\) whichever you choose.</p>
</div></details>
<details class="ex"><summary>Does \(2210x + 1131y = 39\) have an integer solution? What about \(= 40\)?</summary><div class="sol">
<p>\(ax + by = N\) is solvable exactly when \(N \in (a, b) = (13)\). Since \(39 = 3 \cdot 13\), multiply \(13 = (-22) \cdot 2210 + 43 \cdot 1131\) by \(3\): \(x = -66\), \(y = 129\). Since \(13 \nmid 40\), the second equation has no solution.</p>
</div></details>
<details class="ex"><summary>Run the proof of Proposition 1 on the ideal \((2, x)\) of \(\Z[x]\), using degree as the norm. Where does it break?</summary><div class="sol">
<p>The nonzero elements of least degree in \((2, x)\) are the nonzero even constants, so the proof picks one of them, say \(d = 2\), and then divides \(x\) by it. That needs \(x = 2q + r\) with \(r = 0\) or \(\deg r \lt 0\). The second is impossible, and the first would require \(x/2 \in \Z[x]\). The descent step needs a division that \(\Z[x]\) does not have. In \(\Q[x]\) the constant \(2\) is a unit and \((2, x) = (1)\).</p>
</div></details>
<details class="ex"><summary>Which integers are universal side divisors in \(\Z\)?</summary><div class="sol">
<p>Exactly \(\pm 2\) and \(\pm 3\). Here \(\widetilde{\Z} = \{0, 1, -1\}\), so \(u\) qualifies when the classes of \(0, 1, -1\) fill \(\Z/u\Z\). They fill it for \(\abs{u} = 2\) and \(\abs{u} = 3\), and for \(\abs{u} \ge 4\) there are more classes than candidates.</p>
</div></details>
<details class="ex"><summary>A field is a Euclidean Domain. Why does Proposition 5 exclude fields?</summary><div class="sol">
<p>A universal side divisor must lie in \(R - \widetilde R\), the nonzero nonunits, and in a field that set is empty. The proof picks an element of least norm in \(R - \widetilde R\), and "not a field" is exactly the hypothesis that there is something to pick.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>Euclidean means: some norm makes remainders shrink. Use it two ways. <em>Keep dividing</em>: each step keeps the ideal, \((a, b) = (b, r)\), so the last nonzero remainder generates \((a, b)\), and back-substitution gives \(ax + by\). <em>Take the smallest</em>: a least nonzero element of an ideal generates it, and a least nonunit is a universal side divisor. To show a ring is not Euclidean, exhibit a nonprincipal ideal, or show that no nonunit \(u\) has every coset of \((u)\) represented by \(0\) or a unit.</p>
</div>`
  });

  DF.detail('s8-1', [
    { k: 'def', t: 'Norm; positive norm', h: String.raw`
<p>Let \(R\) be an integral domain. Any function \(N : R \to \Z^+ \cup \{0\}\) with \(N(0) = 0\) is called a <b>norm</b> on \(R\). If \(N(a) \gt 0\) for all \(a \ne 0\), then \(N\) is a <b>positive norm</b>.</p>
<p>This notion is weak on purpose: a norm is only a measure of "size", and the same integral domain may possess several different norms.</p>` },
    { k: 'def', t: 'Euclidean Domain; Division Algorithm; quotient and remainder', h: String.raw`
<p>The integral domain \(R\) is a <b>Euclidean Domain</b> (or possesses a <b>Division Algorithm</b>) if there is a norm \(N\) on \(R\) such that for any two elements \(a\) and \(b\) of \(R\) with \(b \ne 0\) there exist elements \(q\) and \(r\) in \(R\) with
\[ a = qb + r \qquad \text{with } r = 0 \text{ or } N(r) \lt N(b). \]
The element \(q\) is called the <b>quotient</b> and the element \(r\) the <b>remainder</b> of the division.</p>` },
    { k: 'rem', t: 'The Euclidean Algorithm', h: String.raw`
<p>Let \(R\) be a Euclidean Domain with norm \(N\), and let \(a, b \in R\) with \(b \ne 0\). Successive divisions give
\[ \begin{aligned} a & = q_0 b + r_0 \\ b & = q_1 r_0 + r_1 \\ r_0 & = q_2 r_1 + r_2 \\ & \ \ \vdots \\ r_{n-2} & = q_n r_{n-1} + r_n \\ r_{n-1} & = q_{n+1} r_n \end{aligned} \]
where \(r_n\) is the last nonzero remainder. Such an \(r_n\) exists because \(N(b) \gt N(r_0) \gt N(r_1) \gt \cdots \gt N(r_n)\) is a decreasing sequence of nonnegative integers as long as the remainders are nonzero, and such a sequence cannot continue indefinitely. There is no guarantee that the quotients and remainders are unique.</p>
<p>These are genuine divisions in the field of fractions of \(R\): each \(q\) is an element of \(R\) approximating the fraction being formed. If the first division is already exact (\(r_0 = 0\)), read \(b\) as the last nonzero remainder.</p>` },
    { k: 'ex', t: String.raw`Examples (0) to (2): fields, \(\Z\), and \(F[x]\)`, h: String.raw`
<p>(0) <b>Fields.</b> A field is a Euclidean Domain for any norm whatever (for instance \(N(a) = 0\) for all \(a\)), because for every \(a, b\) with \(b \ne 0\) we have \(a = qb + 0\) with \(q = ab^{-1}\).</p>
<p>(1) <b>The integers.</b> \(\Z\) is a Euclidean Domain with \(N(a) = \abs{a}\). For \(b \gt 0\) the half-open intervals \([nb, (n+1)b)\), \(n \in \Z\), partition the real line; if \(a \in [kb, (k+1)b)\), then \(q = k\) gives \(r = a - qb \in [0, \abs{b})\). For \(b \lt 0\), divide by \(-b\) to get \(a = q(-b) + r\), so that \(a = (-q)b + r\).</p>
<p>If \(a\) is not a multiple of \(b\) there are always two valid pairs \(q, r\): for \(b \gt 0\) and \(0 \lt r \lt b\), also \(a = (q + 1)b + (r - b)\) with \(\abs{r - b} \lt b\). Thus \(5 = 2 \cdot 2 + 1 = 3 \cdot 2 - 1\). The quotient and remainder are unique if the remainder is required to be nonnegative.</p>
<p>(2) <b>Polynomials over a field.</b> If \(F\) is a field, then \(F[x]\) is a Euclidean Domain with \(N(p(x)) = \deg p(x)\). The Division Algorithm is long division of polynomials. The proof is given in Chapter 9, where the quotient and remainder are also shown to be unique. The coefficients must come from a field because the algorithm rests on dividing by arbitrary nonzero leading coefficients: by <a href="#s8-2/i-corollary-8">Corollary 8</a> of §8.2, \(R[x]\) is not a Euclidean Domain if \(R\) is not a field.</p>` },
    { k: 'ex', t: String.raw`Example (3): quadratic integer rings; \(\Z[i]\) is a Euclidean Domain`, h: String.raw`
<p>The quadratic integer rings \(\mathcal{O}\) of <a href="#s7-1">§7.1</a> are integral domains with a norm given by the absolute value of the field norm (for \(D \lt 0\) the field norm is itself nonnegative). In general \(\mathcal{O}\) is not Euclidean with respect to this norm, or any other.</p>
<p>The Gaussian integers \(\Z[i]\) (the case \(D = -1\)) are a Euclidean Domain with respect to \(N(a + bi) = a^2 + b^2\). In fact, for \(\alpha, \beta \in \Z[i]\) with \(\beta \ne 0\) there are integers \(p, q\) and a Gaussian integer \(\gamma\) with
\[ \alpha = (p + qi)\beta + \gamma, \qquad N(\gamma) \le \tfrac12 N(\beta), \]
which is stronger than required. The quotient need not be unique.</p>
<p>The same proof shows that \(\mathcal{O}\) is a Euclidean Domain with respect to the field norm for \(D = -2, -3, -7, -11\) (exercises). By contrast \(\Z[\sqrt{-5}]\) and \(\Z[(1 + \sqrt{-19})/2]\) are not Euclidean with respect to any norm; both are shown later in this section.</p>`, pl: 'Proof', p: String.raw`
<p>Write \(\alpha = a + bi\) and \(\beta = c + di\). In the field \(\Q(i)\),
\[ \frac{\alpha}{\beta} = r + si, \qquad r = \frac{ac + bd}{c^2 + d^2}, \quad s = \frac{bc - ad}{c^2 + d^2}, \]
with \(r, s \in \Q\). Let \(p\) be an integer closest to \(r\) and \(q\) an integer closest to \(s\), so that \(\abs{r - p} \le \tfrac12\) and \(\abs{s - q} \le \tfrac12\). Put \(\theta = (r - p) + (s - q)i\) and \(\gamma = \beta\theta\). Then \(\gamma = \alpha - (p + qi)\beta\), so \(\gamma\) is a Gaussian integer and \(\alpha = (p + qi)\beta + \gamma\). The norm \(N(x + yi) = x^2 + y^2\) is multiplicative on \(\Q(i)\), and \(N(\theta) = (r - p)^2 + (s - q)^2 \le \tfrac14 + \tfrac14\). Hence
\[ N(\gamma) = N(\theta)N(\beta) \le \tfrac12 N(\beta). \]
If \(r\) or \(s\) is half of an odd integer there are two closest integers, and so more than one valid quotient.</p>` },
    { k: 'ex', t: 'Example (4): discrete valuation rings', h: String.raw`
<p>Let \(K\) be a field. A <b>discrete valuation</b> on \(K\) is a function \(\nu : K^\times \to \Z\) such that</p>
<ol>
<li>\(\nu(ab) = \nu(a) + \nu(b)\) (so \(\nu\) is a homomorphism from the multiplicative group \(K^\times\) to \(\Z\));</li>
<li>\(\nu\) is surjective;</li>
<li>\(\nu(x + y) \ge \min\{\nu(x), \nu(y)\}\) for all \(x, y \in K^\times\) with \(x + y \ne 0\).</li>
</ol>
<p>The set \(\{x \in K^\times \mid \nu(x) \ge 0\} \cup \{0\}\) is a subring of \(K\), the <b>valuation ring</b> of \(\nu\). An integral domain \(R\) is a <b>discrete valuation ring</b> if there is a valuation \(\nu\) on its field of fractions such that \(R\) is the valuation ring of \(\nu\) (§7.1, Exercise 26). For example, the ring of all rational numbers whose denominators are relatively prime to a fixed prime \(p\) is a discrete valuation ring contained in \(\Q\).</p>
<p>A discrete valuation ring is a Euclidean Domain with respect to the norm \(N(0) = 0\), \(N = \nu\) on the nonzero elements.</p>`, pl: 'Proof', p: String.raw`
<p>Let \(a, b \in R\) with \(b \ne 0\). If \(a = 0\), then \(a = 0 \cdot b + 0\). Otherwise:</p>
<p><span class="step">(a)</span> if \(N(a) \lt N(b)\), then \(a = 0 \cdot b + a\) is a valid division;</p>
<p><span class="step">(b)</span> if \(N(a) \ge N(b)\), then \(q = ab^{-1} \in K\) has \(\nu(q) = \nu(a) - \nu(b) \ge 0\) by property 1, so \(q \in R\) and \(a = qb + 0\).</p>
<p>The picture: of any two nonzero elements, the one of smaller valuation divides the other. Divisibility is a total order, and a remainder is never needed unless the divisor is the "bigger" element.</p>` },
    { k: 'prop', n: 'Proposition 1', t: 'Every ideal in a Euclidean Domain is principal', h: String.raw`
<p>Every ideal in a Euclidean Domain is principal. More precisely, if \(I\) is any nonzero ideal in the Euclidean Domain \(R\), then \(I = (d)\), where \(d\) is any nonzero element of \(I\) of minimum norm.</p>`, pl: 'Proof', p: String.raw`
<p>If \(I\) is the zero ideal there is nothing to prove. Otherwise the set of norms of the nonzero elements of \(I\) is a nonempty set of nonnegative integers, so by the Well Ordering of \(\Z\) it has a least element; let \(d \in I\), \(d \ne 0\), have that norm. Since \(d \in I\), \((d) \subseteq I\).</p>
<p>Conversely let \(a \in I\) and use the Division Algorithm to write \(a = qd + r\) with \(r = 0\) or \(N(r) \lt N(d)\). Then \(r = a - qd\), and both \(a\) and \(qd\) are in \(I\), so \(r \in I\). By the minimality of the norm of \(d\), \(r\) must be \(0\). Thus \(a = qd \in (d)\), which shows \(I = (d)\).</p>` },
    { k: 'ex', t: 'Using Proposition 1: the integers, and two rings that are not Euclidean', h: String.raw`
<p>Proposition 1 shows that every ideal of \(\Z\) is principal. This was found earlier (<a href="#s7-3">§7.3</a>) from the additive group structure of \(\Z\), using the classification of subgroups of cyclic groups in <a href="#s2-3">§2.3</a>. These are really the same proof, since §2.3 ultimately relied on the Euclidean Algorithm in \(\Z\).</p>
<p>Read contrapositively, Proposition 1 proves that an integral domain is <em>not</em> a Euclidean Domain, with respect to any norm, as soon as it has one ideal that is not principal.</p>
<p>(1) In \(\Z[x]\) the ideal \((2, x)\) is not principal (<a href="#s7-4">§7.4</a>). So \(\Z[x]\) is not a Euclidean Domain for any choice of norm, even though \(\Q[x]\) is a Euclidean Domain.</p>
<p>(2) In the quadratic integer ring \(R = \Z[\sqrt{-5}]\) the ideal \(I = (3, 2 + \sqrt{-5})\) is not principal. So \(\Z[\sqrt{-5}]\) is not a Euclidean Domain with respect to any norm.</p>`, pl: 'Proof of (2)', p: String.raw`
<p>Let \(N(a + b\sqrt{-5}) = a^2 + 5b^2\) be the field norm, which is multiplicative. Suppose \(I = (a + b\sqrt{-5})\) with \(a, b \in \Z\). Then \(3 = \alpha(a + b\sqrt{-5})\) and \(2 + \sqrt{-5} = \beta(a + b\sqrt{-5})\) for some \(\alpha, \beta \in R\). Taking norms in the first equation, \(9 = N(\alpha)(a^2 + 5b^2)\), so \(a^2 + 5b^2\) is \(1\), \(3\) or \(9\).</p>
<p><span class="step">Value 9.</span> Then \(N(\alpha) = 1\), so \(\alpha = \pm 1\) and \(a + b\sqrt{-5} = \pm 3\). This contradicts the second equation, since the coefficients of \(2 + \sqrt{-5}\) are not divisible by \(3\).</p>
<p><span class="step">Value 3.</span> Impossible: \(a^2 + 5b^2 = 3\) has no integer solutions.</p>
<p><span class="step">Value 1.</span> Then \(a + b\sqrt{-5} = \pm 1\) and \(I = R\), so \(3\gamma + (2 + \sqrt{-5})\delta = 1\) for some \(\gamma, \delta \in R\). Multiplying by \(2 - \sqrt{-5}\) gives \(2 - \sqrt{-5} = 3\gamma(2 - \sqrt{-5}) + 9\delta\), a multiple of \(3\) in \(R\), which it is not.</p>` },
    { k: 'def', t: 'Multiple, divisor, greatest common divisor', h: String.raw`
<p>Let \(R\) be a commutative ring and let \(a, b \in R\) with \(b \ne 0\).</p>
<p>(1) \(a\) is said to be a <b>multiple</b> of \(b\) if there exists an element \(x \in R\) with \(a = bx\). In this case \(b\) is said to <b>divide</b> \(a\) or be a <b>divisor</b> of \(a\), written \(b \mid a\).</p>
<p>(2) A <b>greatest common divisor</b> of \(a\) and \(b\) is a nonzero element \(d\) such that</p>
<ol>
<li>\(d \mid a\) and \(d \mid b\), and</li>
<li>if \(d' \mid a\) and \(d' \mid b\) then \(d' \mid d\).</li>
</ol>
<p>A greatest common divisor of \(a\) and \(b\) is denoted \(\text{g.c.d.}(a, b)\), or, abusing notation, simply \((a, b)\).</p>` },
    { k: 'rem', t: 'Greatest common divisors in the language of ideals', h: String.raw`
<p>In a commutative ring \(R\) with \(1\): \(b \mid a\) if and only if \(a \in (b)\), if and only if \((a) \subseteq (b)\). In particular, if \(d\) is any divisor of both \(a\) and \(b\), then \((d)\) contains \(a\) and \(b\) and hence contains the ideal they generate. With \(I = (a, b)\), the two defining properties of a greatest common divisor \(d\) become:</p>
<ol>
<li>\(I\) is contained in the principal ideal \((d)\), and</li>
<li>if \((d')\) is any principal ideal containing \(I\), then \((d) \subseteq (d')\).</li>
</ol>
<p>Thus a greatest common divisor of \(a\) and \(b\), if one exists, is a generator for the unique smallest principal ideal containing \(a\) and \(b\). There are rings in which greatest common divisors do not exist. (One instance: \(6\) and \(2 + 2\sqrt{-5}\) in \(\Z[\sqrt{-5}]\). Both \(2\) and \(1 + \sqrt{-5}\) are common divisors, so a gcd would have norm divisible by \(4\) and by \(6\) and dividing \(36\) and \(24\); that forces norm \(12\), and \(a^2 + 5b^2 = 12\) has no solution.)</p>` },
    { k: 'prop', n: 'Proposition 2', t: 'A generator of (a, b) is a greatest common divisor', h: String.raw`
<p>If \(a\) and \(b\) are nonzero elements in the commutative ring \(R\) such that the ideal generated by \(a\) and \(b\) is a principal ideal \((d)\), then \(d\) is a greatest common divisor of \(a\) and \(b\).</p>
<p>This is a <em>sufficient</em> condition for a gcd to exist, and it explains why the symbol \((a, b)\) is used both for the ideal generated by \(a\) and \(b\) and for a greatest common divisor of them.</p>`, pl: 'Proof', p: String.raw`
<p>This is the translation above. Since \(a, b \in (d)\), \(d\) divides both. If \(d'\) divides both \(a\) and \(b\), then \((d')\) contains \(a\) and \(b\), hence contains \((a, b) = (d)\), so \(d' \mid d\). Finally \(d \ne 0\), because \((d)\) contains \(a \ne 0\).</p>` },
    { k: 'def', t: 'Bezout Domain', h: String.raw`
<p>An integral domain in which every ideal \((a, b)\) generated by two elements is principal is called a <b>Bezout Domain</b>.</p>
<p>By induction every finitely generated ideal of a Bezout Domain is principal, so a nonprincipal ideal in such a ring is necessarily infinitely generated. Bezout Domains containing nonprincipal ideals do exist; the exercises of this and later sections explore them.</p>` },
    { k: 'ex', t: String.raw`The condition in Proposition 2 is not necessary: \(2\) and \(x\) in \(\Z[x]\)`, h: String.raw`
<p>In \(R = \Z[x]\) the elements \(2\) and \(x\) generate a maximal, nonprincipal ideal (<a href="#s7-4">§7.4</a>). A principal ideal containing \((2, x)\) is either \((2, x)\) itself, which is impossible, or all of \(R\). Thus \(R = (1)\) is the unique principal ideal containing both \(2\) and \(x\), and so \(1\) is a greatest common divisor of \(2\) and \(x\).</p>
<p>Yet \(1 \notin (2, x)\): every element \(2p(x) + xq(x)\) has even constant term. A greatest common divisor can exist without generating \((a, b)\) and without being a linear combination of \(a\) and \(b\). More examples of this kind appear in §8.3.</p>` },
    { k: 'prop', n: 'Proposition 3', t: 'Generators of a principal ideal, and gcds, are unique up to units', h: String.raw`
<p>Let \(R\) be an integral domain. If two elements \(d\) and \(d'\) of \(R\) generate the same principal ideal, i.e. \((d) = (d')\), then \(d' = ud\) for some unit \(u\) in \(R\). In particular, if \(d\) and \(d'\) are both greatest common divisors of \(a\) and \(b\), then \(d' = ud\) for some unit \(u\).</p>`, pl: 'Proof', p: String.raw`
<p>If either \(d\) or \(d'\) is zero, both are, and \(d' = 1 \cdot d\). Otherwise, since \(d \in (d')\) there is \(x \in R\) with \(d = xd'\), and since \(d' \in (d)\) there is \(y \in R\) with \(d' = yd\). Then \(d = xyd\), so \(d(1 - xy) = 0\). Since \(d \ne 0\) and \(R\) is an integral domain, \(xy = 1\). So \(x\) and \(y\) are units and \(d' = yd\).</p>
<p>For the second statement: if \(d\) and \(d'\) are both greatest common divisors, then each divides the other by property (ii) of the definition, so \((d) = (d')\) and the first statement applies.</p>` },
    { k: 'thm', n: 'Theorem 4', t: 'The last nonzero remainder is a gcd and a linear combination', h: String.raw`
<p>Let \(R\) be a Euclidean Domain and let \(a\) and \(b\) be nonzero elements of \(R\). Let \(d = r_n\) be the last nonzero remainder in the Euclidean Algorithm for \(a\) and \(b\). Then</p>
<ol>
<li>\(d\) is a greatest common divisor of \(a\) and \(b\), and</li>
<li>the principal ideal \((d)\) is the ideal generated by \(a\) and \(b\). In particular, \(d\) can be written as an \(R\)-linear combination of \(a\) and \(b\): there are elements \(x\) and \(y\) in \(R\) such that
\[ d = ax + by. \]</li>
</ol>`, pl: 'Proof', p: String.raw`
<p>By Proposition 1 the ideal \((a, b)\) is principal, so by Proposition 2 any generator of it is a greatest common divisor. Both parts follow once we show that \(d = r_n\) generates \((a, b)\), that is, (i) \(d \mid a\) and \(d \mid b\), so that \((a, b) \subseteq (d)\), and (ii) \(d \in (a, b)\), so that \((d) \subseteq (a, b)\).</p>
<p><span class="step">(i) Work upward.</span> The last equation \(r_{n-1} = q_{n+1} r_n\) shows \(r_n \mid r_{n-1}\). If \(r_n\) divides \(r_{k+1}\) and \(r_k\), then the equation \(r_{k-1} = q_{k+1} r_k + r_{k+1}\) shows that \(r_n\) divides \(r_{k-1}\). Continuing up the list, \(r_n\) divides \(b\) (from \(b = q_1 r_0 + r_1\)) and then \(a\) (from \(a = q_0 b + r_0\)).</p>
<p><span class="step">(ii) Work downward.</span> From the first equation \(r_0 = a - q_0 b \in (a, b)\), and from the second \(r_1 = b - q_1 r_0 \in (b, r_0) \subseteq (a, b)\). If \(r_{k-1}, r_k \in (a, b)\), then \(r_{k+1} = r_{k-1} - q_{k+1} r_k \in (a, b)\). By induction \(r_n \in (a, b)\).</p>` },
    { k: 'ex', t: String.raw`The gcd of \(2210\) and \(1131\), with coefficients`, h: String.raw`
<p>In \(\Z\), with \(a = 2210\) and \(b = 1131\), the Euclidean Algorithm is
\[ \begin{aligned} 2210 & = 1 \cdot 1131 + 1079 \\ 1131 & = 1 \cdot 1079 + 52 \\ 1079 & = 20 \cdot 52 + 39 \\ 52 & = 1 \cdot 39 + 13 \\ 39 & = 3 \cdot 13 \end{aligned} \]
so \(13 = (2210, 1131)\) is the last nonzero remainder. Solving the next-to-last equation for \(13\) and then substituting for \(39\), \(52\) and \(1079\) from the earlier equations:
\[ \begin{aligned} 13 & = 52 - 1 \cdot 39 = 52 - (1079 - 20 \cdot 52) = 21 \cdot 52 - 1079 \\ & = 21(1131 - 1079) - 1079 = 21 \cdot 1131 - 22 \cdot 1079 \\ & = 21 \cdot 1131 - 22(2210 - 1131) = (-22) \cdot 2210 + 43 \cdot 1131 . \end{aligned} \]</p>` },
    { k: 'rem', t: String.raw`Speed of the algorithm; all solutions of \(ax + by = N\)`, h: String.raw`
<p><b>Speed.</b> The Euclidean Algorithm in \(\Z\) is fast. It is a theorem (quoted in the book without proof) that the number of divisions needed is at worst \(5\) times the number of decimal digits of the smaller of the two numbers, so the algorithm is <em>logarithmic</em> in the size of the integers. For \(2210\) and \(1131\) the bound is \(5 \cdot 4 = 20\) divisions, and five were used. For integers of the order of \(10^{100}\) at most \(500\) divisions are needed.</p>
<p><b>The coefficients are not unique.</b> If \((a, b) = ax + by\), then also \((a, b) = ax' + by'\) with \(x' = x + b\) and \(y' = y - a\). In \(\Z\) this is essentially the only freedom: if \(x_0, y_0\) is one solution of \(ax + by = N\), then every solution has the form
\[ x = x_0 + m\,\frac{b}{(a, b)}, \qquad y = y_0 - m\,\frac{a}{(a, b)} \]
for some integer \(m\), positive or negative (the proof is outlined in the exercises).</p>
<p><b>The first order Diophantine equation.</b> The equation \(ax + by = N\) says exactly that \(N\) is an element of the ideal generated by \(a\) and \(b\), which is \((d)\) for \(d\) the greatest common divisor of \(a\) and \(b\). Hence \(ax + by = N\) is solvable in integers \(x\) and \(y\) if and only if \(N\) is divisible by the g.c.d. of \(a\) and \(b\), and then the formula above gives the full set of solutions.</p>` },
    { k: 'def', t: 'Universal side divisor', h: String.raw`
<p>For any integral domain \(R\) let \(\widetilde R = R^\times \cup \{0\}\) denote the collection of units of \(R\) together with \(0\). An element \(u \in R - \widetilde R\) is called a <b>universal side divisor</b> if for every \(x \in R\) there is some \(z \in \widetilde R\) such that \(u\) divides \(x - z\) in \(R\).</p>
<p>So there is a kind of division algorithm for \(u\): every \(x\) may be written \(x = qu + z\), where \(z\) is either zero or a unit. The existence of universal side divisors is a weakening of the Euclidean condition.</p>` },
    { k: 'prop', n: 'Proposition 5', t: 'A Euclidean Domain that is not a field has universal side divisors', h: String.raw`
<p>Let \(R\) be an integral domain that is not a field. If \(R\) is a Euclidean Domain, then there are universal side divisors in \(R\).</p>`, pl: 'Proof', p: String.raw`
<p>Suppose \(R\) is Euclidean with respect to some norm \(N\). The set \(R - \widetilde R\) is nonempty because \(R\) is not a field; let \(u\) be an element of it of minimal norm. For any \(x \in R\) write \(x = qu + r\), where \(r\) is either \(0\) or \(N(r) \lt N(u)\). In either case the minimality of \(u\) implies \(r \in \widetilde R\). Hence \(u\) is a universal side divisor in \(R\).</p>` },
    { k: 'ex', t: String.raw`\(\Z[(1 + \sqrt{-19})/2]\) is not a Euclidean Domain`, h: String.raw`
<p>The quadratic integer ring \(R = \Z[(1 + \sqrt{-19})/2]\) is not a Euclidean Domain with respect to any norm, because it contains no universal side divisors. (All ideals of \(R\) are principal, as §8.2 shows, so the method of exhibiting a nonprincipal ideal cannot be used for this ring.)</p>`, pl: 'Proof', p: String.raw`
<p>Write \(\omega = (1 + \sqrt{-19})/2\). The only units of \(R\) are \(\pm 1\) (§7.1), so \(\widetilde R = \{0, \pm 1\}\). Let \(N(a + b\omega) = a^2 + ab + 5b^2\) be the field norm; it is multiplicative. For \(a, b \in \Z\) with \(b \ne 0\),
\[ a^2 + ab + 5b^2 = (a + b/2)^2 + \tfrac{19}{4} b^2 \ge 5, \]
so the smallest nonzero values of \(N\) on \(R\) are \(1\) (for \(\pm 1\)) and \(4\) (for \(\pm 2\)).</p>
<p><span class="step">Step 1: \(u\) divides \(2\) or \(3\).</span> Suppose \(u\) is a universal side divisor. Taking \(x = 2\), \(u\) divides one of \(2 - 0\) or \(2 \pm 1\), and \(u\) does not divide \(1\) since it is not a unit. So \(u\) is a nonunit divisor of \(2\) or of \(3\).</p>
<p><span class="step">Step 2: \(u = \pm 2\) or \(\pm 3\).</span> If \(2 = \alpha\beta\), then \(4 = N(\alpha)N(\beta)\), and by the remark on small norms one of \(\alpha, \beta\) has norm \(1\), that is, equals \(\pm 1\). So the only divisors of \(2\) are \(\pm 1, \pm 2\). Similarly \(9 = N(\alpha)N(\beta)\) with no element of norm \(3\) shows that the only divisors of \(3\) are \(\pm 1, \pm 3\).</p>
<p><span class="step">Step 3: neither works.</span> Take \(x = \omega\). Because \(1, \omega\) is a \(\Z\)-basis of \(R\), an element \(a + b\omega\) is divisible by \(2\) (or \(3\)) only if \(a\) and \(b\) both are. None of \(\omega,\ \omega + 1,\ \omega - 1\) qualifies. So none of \(\pm 2, \pm 3\) is a universal side divisor, and by Proposition 5 the ring \(R\) is not Euclidean.</p>` }
  ]);
})();
