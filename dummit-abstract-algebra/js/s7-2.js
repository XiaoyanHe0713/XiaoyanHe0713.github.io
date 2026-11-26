/* §7.2 Examples: Polynomial Rings, Matrix Rings, and Group Rings */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c7', {
    id: 's7-2', num: '7.2', title: 'Examples: Polynomial Rings, Matrix Rings, and Group Rings', page: 233,
    blurb: 'Three ways to build a new ring from an old one, and what each inherits from its coefficients.',
    html: String.raw`
<p class="lede">Three constructions produce new rings from a ring you already have: polynomials \(R[x]\), matrices \(M_n(R)\), and group rings \(RG\). They supply most of the examples and counterexamples of ring theory, and each shows how a property of the coefficient ring (commutativity, an identity, the absence of zero divisors) is or is not inherited.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: coefficients, plus a rule for multiplying the labels">
<p>In all three rings an element is a finite list of coefficients from \(R\), each attached to a label, and addition just adds the coefficients of matching labels. The rings differ in how two labels multiply.</p>
<div class="scroll-x"><table class="tbl">
<tr><th>Ring</th><th>Labels</th><th>How labels multiply</th></tr>
<tr><td>\(R[x]\)</td><td>the powers \(1, x, x^2, \dots\)</td><td>\(x^i \cdot x^j = x^{i+j}\)</td></tr>
<tr><td>\(M_n(R)\)</td><td>the positions \((i, j)\), i.e. the matrices \(E_{ij}\) with a single entry \(1\)</td><td>\(E_{ij}E_{kl} = E_{il}\) if \(j = k\), and \(0\) otherwise</td></tr>
<tr><td>\(RG\)</td><td>the elements \(g\) of the group \(G\)</td><td>the product \(gh\) in \(G\)</td></tr>
</table></div>
<p>Once the labels know how to multiply, the distributive laws force the product of any two elements. Associativity of the new ring is associativity of the label rule: adding exponents, chaining positions, the group law.</p>
<p>The label rule also predicts the character of the ring. Exponents add commutatively and never collapse, so \(R[x]\) is commutative and tends to inherit good behavior from \(R\). Positions chain in one order only (\(E_{11}E_{12} = E_{12}\) but \(E_{12}E_{11} = 0\)), so \(M_n(R)\) is noncommutative and full of zero divisors. A group ring is commutative exactly when the group is.</p>
</div>

<h2>Polynomial rings</h2>
<div class="def" data-label="Definition: the polynomial ring">
<p>Let \(R\) be a commutative ring with identity. A <b>polynomial</b> in the indeterminate \(x\) with coefficients in \(R\) is a formal sum \(a_n x^n + a_{n-1}x^{n-1} + \cdots + a_1 x + a_0\) with \(n \ge 0\) and each \(a_i \in R\). If \(a_n \ne 0\) it has <b>degree</b> \(n\), <b>leading term</b> \(a_n x^n\) and <b>leading coefficient</b> \(a_n\); it is <b>monic</b> if \(a_n = 1\). The set of all such polynomials is \(R[x]\). Addition is coefficientwise, and</p>
\[\Big(\sum_{i} a_i x^i\Big)\Big(\sum_{j} b_j x^j\Big) = \sum_{k} \Big(\sum_{i=0}^{k} a_i b_{k-i}\Big) x^k .\]
<p>With these operations \(R[x]\) is a commutative ring with identity, and it contains \(R\) as the constant polynomials.</p>
</div>
<div class="idea" data-label="A polynomial is its list of coefficients, not a function">
<p>Two polynomials are equal when their coefficients are equal. Over \(\Z/2\Z\) the polynomial \(x^2 + x\) is not the zero polynomial, although it takes the value \(\bar 0\) at both elements \(\bar 0\) and \(\bar 1\). Treating \(x\) as a formal symbol is what makes \(R[x]\) behave the same way for every \(R\), and it is what makes "degree" meaningful.</p>
</div>
<div class="thm" data-label="Proposition 4">
<p>Let \(R\) be an integral domain and let \(p(x), q(x)\) be nonzero elements of \(R[x]\). Then</p>
<ol>
<li>\(\deg p(x)q(x) = \deg p(x) + \deg q(x)\);</li>
<li>the units of \(R[x]\) are just the units of \(R\);</li>
<li>\(R[x]\) is an integral domain.</li>
</ol>
</div>
<div class="idea" data-label="Why it is true: watch the leading terms">
<p>If the leading terms are \(a_n x^n\) and \(b_m x^m\), the top term of the product is \(a_n b_m x^{n+m}\), and \(a_n b_m \ne 0\) because \(R\) has no zero divisors. So the product is nonzero, which is (3), and its degree is \(n + m\), which is (1). If \(pq = 1\) then \(\deg p + \deg q = 0\), so both are constants whose product is \(1\), which is (2).</p>
<p>Degree does for \(R[x]\) what the norm did for \(\Z[\sqrt D]\) in <a href="#s7-1">§7.1</a>: it is a map to the nonnegative integers that turns products into sums, so questions about factoring become questions about integers.</p>
</div>
<div class="warn" data-label="Pitfall: over a ring with zero divisors, degrees need not add">
<p>In \((\Z/4\Z)[x]\): \((\bar 2x)(\bar 2x) = \bar 4x^2 = 0\), a product of two polynomials of degree \(1\) that is zero. And \((\bar 2x + \bar 1)^2 = \bar 4x^2 + \bar 4x + \bar 1 = \bar 1\), so \(\bar 2x + \bar 1\) is a unit of degree \(1\). All three parts of Proposition 4 fail, each time because two leading coefficients multiply to \(0\).</p>
</div>
<div class="eg" data-label="Example: the coefficient ring matters">
<p>In \((\Z/3\Z)[x]\), with \(p = x^2 + 2x + 1\) and \(q = x^3 + x + 2\): \(p + q = x^3 + x^2\) (because \(3x = 0\) and \(3 = 0\)) and \(pq = x^5 + 2x^4 + 2x^3 + x^2 + 2x + 2\). The polynomial \(x^2 + 1\) is not a square in \(\Z[x]\), but in \((\Z/2\Z)[x]\) it is: \((x + 1)^2 = x^2 + 2x + 1 = x^2 + 1\).</p>
</div>

<h2>Matrix rings</h2>
<div class="def" data-label="Definition: the matrix ring">
<p>For any ring \(R\) and any \(n \ge 1\), \(M_n(R)\) is the set of \(n \times n\) matrices with entries from \(R\), with entrywise addition and with the product \((a_{ij})(b_{ij})\) whose \(i, j\) entry is \(\sum_{k=1}^{n} a_{ik}b_{kj}\). It is a ring. If \(R\) has an identity, so does \(M_n(R)\) (the identity matrix), and its group of units is the <b>general linear group</b> \(\GL_n(R)\).</p>
</div>
<div class="idea" data-label="The standard source of noncommutative examples">
<p>For \(n = 2\) and any ring with \(1 \ne 0\), take \(A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}\) and \(B = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}\). Then \(AB = B\) but \(BA = 0\), and \(B^2 = 0\). So for \(n \ge 2\) the ring \(M_n(R)\) is never commutative and always has zero divisors, even when \(R\) is a field. Whenever a statement about commutative rings needs a noncommutative counterexample (one-sided ideals in <a href="#s7-3">§7.3</a>, a ring whose only two-sided ideals are \(0\) and itself but which is not a division ring in <a href="#s7-4">§7.4</a>), look here first.</p>
<p>Inside \(M_n(R)\) the <b>scalar matrices</b> (one element \(a\) down the diagonal, \(0\) elsewhere) form a copy of \(R\), and the upper triangular matrices form a subring.</p>
</div>

<h2>Group rings</h2>
<div class="def" data-label="Definition: the group ring">
<p>Let \(R\) be a commutative ring with identity \(1 \ne 0\) and let \(G = \{g_1, \dots, g_n\}\) be a finite group. The <b>group ring</b> \(RG\) is the set of formal sums \(a_1 g_1 + a_2 g_2 + \cdots + a_n g_n\) with \(a_i \in R\). Addition is componentwise. Multiplication is defined by \((ag_i)(bg_j) = (ab)g_k\), where \(g_k = g_i g_j\) in \(G\), extended by the distributive laws. \(RG\) is commutative if and only if \(G\) is abelian.</p>
</div>
<div class="eg" data-label="Example: multiplying in a group ring">
<p>In \(\Z D_8\), with \(D_8 = \gen{r, s \mid r^4 = s^2 = 1,\ rs = sr^{-1}}\), let \(\alpha = r + r^2 - 2s\) and \(\beta = -3r^2 + rs\). Distribute, keeping the order of the factors, then rewrite each label using \(sr^i = r^{-i}s\):</p>
\[\begin{aligned} \alpha\beta & = -3r^3 + r^2 s - 3r^4 + r^3 s + 6sr^2 - 2srs \\ & = -3r^3 + r^2 s - 3 + r^3 s + 6r^2 s - 2r^3 \\ & = -3 - 5r^3 + 7r^2 s + r^3 s . \end{aligned}\]
</div>
<div class="idea" data-label="What a group ring remembers, and what it adds">
<p>\(RG\) contains a copy of \(R\) (the multiples of the identity of \(G\)) and a copy of \(G\) (the sums \(1g\)), and the elements of \(G\) are units of \(RG\). What is new is that group elements can now be <em>added</em>. That at once creates zero divisors: if \(g \in G\) has order \(m \gt 1\),</p>
\[(1 - g)(1 + g + g^2 + \cdots + g^{m-1}) = 1 - g^m = 0 .\]
<p>A second use of addition: the sum of the coefficients of a product is the product of the two sums of coefficients. So "add up the coefficients" is a ring homomorphism \(RG \to R\), the augmentation map of <a href="#s7-3">§7.3</a>.</p>
</div>
<div class="warn" data-label="Pitfall: the real group ring of the quaternion group is not the quaternions">
<p>Both \(\R Q_8\) and \(\mathbb{H}\) contain a copy of \(Q_8\), but they are different rings. In \(\R Q_8\) the eight group elements are independent labels, so the group element \(-1\) is <em>not</em> the additive inverse of the group element \(1\): their sum is a nonzero element of \(\R Q_8\), while in \(\mathbb{H}\) that sum is \(0\). Also \(\R Q_8\) has zero divisors by the computation above, and \(\mathbb{H}\) is a division ring.</p>
</div>

<h2>See it</h2>
<p>Multiply polynomials with coefficients in \(\Z/n\Z\). For prime \(n\) the degree of a product is always the sum of the degrees. For \(n = 4\) try \((2x + 1)(2x + 1)\), and for \(n = 6\) try \((2x + 1)(3x + 1)\): the leading coefficients are zero divisors and the top term vanishes.</p>
<div class="demo" data-demo="polymul"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>In \((\Z/5\Z)[x]\), compute \((2x + 1)(3x + 4)\).</summary><div class="sol">
<p>Over \(\Z\) the product is \(6x^2 + 11x + 4\). Reducing the coefficients mod \(5\) gives \(x^2 + x + 4\). The degree is \(1 + 1 = 2\), as Proposition 4 promises for the field \(\Z/5\Z\).</p>
</div></details>
<details class="ex"><summary>What are the units of \(\Z[x]\)? Of \(\Q[x]\)? Of \((\Z/4\Z)[x]\)?</summary><div class="sol">
<p>\(\Z\) and \(\Q\) are integral domains, so by Proposition 4 the units are the constant units: \(\pm 1\) in \(\Z[x]\), and all nonzero constants in \(\Q[x]\). For \(\Z/4\Z\) the proposition does not apply, and there are more units than \(\bar 1, \bar 3\): for example \((\bar 2x + \bar 1)^2 = \bar 1\).</p>
</div></details>
<details class="ex"><summary>Find a nonzero \(A \in M_2(\Z)\) with \(A^2 = 0\). What does it say about cancellation in \(M_2(\Z)\)?</summary><div class="sol">
<p>\(A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}\). Then \(A \cdot A = A \cdot 0\) with \(A \ne 0\), so \(A\) cannot be cancelled: \(M_2(\Z)\) has zero divisors although \(\Z\) has none. Absence of zero divisors passes to \(R[x]\) and not to \(M_n(R)\).</p>
</div></details>
<details class="ex"><summary>Let \(G = \gen{g}\) be cyclic of order \(3\). Find two nonzero elements of \(\Q G\) whose product is \(0\).</summary><div class="sol">
<p>\((1 - g)(1 + g + g^2) = 1 - g^3 = 0\). Each factor is a nonzero formal sum: its coefficient at the identity is \(1\). So \(\Q G\) is not an integral domain, even though \(\Q\) is a field and \(G\) is abelian.</p>
</div></details>
<details class="ex"><summary>Why is \(RG\) commutative exactly when \(G\) is abelian?</summary><div class="sol">
<p>If \(G\) is abelian, the product formula is symmetric in the two factors, because both \(R\) and \(G\) are commutative. Conversely \(G\) sits inside \(RG\) as the elements \(1g\), and \((1g)(1h) = 1(gh)\). If \(RG\) is commutative then \(1(gh) = 1(hg)\) as formal sums, and since \(1 \ne 0\) the labels must agree: \(gh = hg\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>To work in one of these rings, name the coefficient ring first, then multiply by distributing and applying the rule for the labels. Degrees add and units are constants <em>only over an integral domain</em>. Matrix rings with \(n \ge 2\) and group rings with \(|G| \gt 1\) always have zero divisors, whatever the coefficients.</p>
</div>`
  });

  DF.detail('s7-2', [
    { k: 'def', t: String.raw`Polynomial; degree; leading term; monic; the ring \(R[x]\)`, h: String.raw`
<p>Fix a commutative ring \(R\) with identity and let \(x\) be an indeterminate. A <b>polynomial</b> in \(x\) with coefficients in \(R\) is a formal sum</p>
\[a_n x^n + a_{n-1}x^{n-1} + \cdots + a_1 x + a_0, \qquad n \ge 0,\ a_i \in R .\]
<p>If \(a_n \ne 0\), the polynomial is of <b>degree</b> \(n\), \(a_n x^n\) is its <b>leading term</b> and \(a_n\) its <b>leading coefficient</b> (the leading coefficient of the zero polynomial is defined to be \(0\)). The polynomial is <b>monic</b> if \(a_n = 1\). The set of all such polynomials is the <b>ring of polynomials in \(x\) with coefficients in \(R\)</b>, denoted \(R[x]\).</p>` },
    { k: 'def', t: 'Addition and multiplication of polynomials', h: String.raw`
<p>Addition is componentwise (terms with zero coefficient may be added so that both polynomials have the same length):</p>
\[\sum_{i=0}^{n} a_i x^i + \sum_{i=0}^{n} b_i x^i = \sum_{i=0}^{n} (a_i + b_i) x^i .\]
<p>Multiplication is performed by first defining \((ax^i)(bx^j) = abx^{i+j}\) and then extending to all polynomials by the distributive laws:</p>
\[\Big(\sum_{i=0}^{n} a_i x^i\Big) \times \Big(\sum_{i=0}^{m} b_i x^i\Big) = \sum_{k=0}^{n+m} \Big(\sum_{i=0}^{k} a_i b_{k-i}\Big) x^k .\]
<p>With these operations \(R[x]\) is a commutative ring with identity (the identity \(1\) of \(R\)). The ring \(R\) appears in \(R[x]\) as the <b>constant polynomials</b>. The same formulas define a ring \(R[x]\) when \(R\) is not commutative or has no identity; then \(R[x]\) need not be commutative or have an identity either.</p>` },
    { k: 'ex', t: 'Polynomials over the integers, the rationals, and the integers mod 3', h: String.raw`
<p>\(\Z[x]\) and \(\Q[x]\) are the rings of polynomials with integer and with rational coefficients. In \((\Z/3\Z)[x]\) the coefficients are residue classes mod \(3\): for</p>
\[p(x) = x^2 + 2x + 1, \qquad q(x) = x^3 + x + 2\]
<p>one finds \(p(x) + q(x) = x^3 + x^2\) and \(p(x)q(x) = x^5 + 2x^4 + 2x^3 + x^2 + 2x + 2\).</p>
<p>The coefficient ring changes the behavior of polynomials substantially. The polynomial \(x^2 + 1\) is not a perfect square in \(\Z[x]\), but it is one in \((\Z/2\Z)[x]\), since there \((x + 1)^2 = x^2 + 2x + 1 = x^2 + 1\).</p>` },
    { k: 'prop', n: 'Proposition 4', t: String.raw`Degree, units and zero divisors in \(R[x]\) over an integral domain`, h: String.raw`
<p>Let \(R\) be an integral domain and let \(p(x), q(x)\) be nonzero elements of \(R[x]\). Then</p>
<ol>
<li>\(\deg p(x)q(x) = \deg p(x) + \deg q(x)\);</li>
<li>the units of \(R[x]\) are just the units of \(R\);</li>
<li>\(R[x]\) is an integral domain.</li>
</ol>`, pl: 'Proof', p: String.raw`
<p>Let \(p(x)\) and \(q(x)\) have leading terms \(a_n x^n\) and \(b_m x^m\). In the product, the only contribution to \(x^{n+m}\) is \(a_n b_m\), no higher power of \(x\) occurs, and \(a_n b_m \ne 0\) because \(R\) has no zero divisors. So the leading term of \(p(x)q(x)\) is \(a_n b_m x^{n+m}\). This shows the product of nonzero polynomials is nonzero, proving (3), and gives the degree formula (1).</p>
<p>If \(p(x)\) is a unit, say \(p(x)q(x) = 1\), then \(\deg p(x) + \deg q(x) = 0\), so both \(p(x)\) and \(q(x)\) are elements of \(R\), and they are units of \(R\) since their product is \(1\). Conversely a unit of \(R\) is a unit of \(R[x]\). This proves (2).</p>` },
    { k: 'rem', t: String.raw`Zero divisors in \(R[x]\); subrings of \(R[x]\)`, h: String.raw`
<p>If \(R\) has zero divisors then so does \(R[x]\), because \(R \subseteq R[x]\). Moreover, if \(f(x)\) is a zero divisor in \(R[x]\) (that is, \(f(x)g(x) = 0\) for some nonzero \(g(x) \in R[x]\)), then in fact \(cf(x) = 0\) for some nonzero \(c \in R\). The book leaves this as Exercise 2 of the section.</p>
<p>If \(S\) is a subring of \(R\) then \(S[x]\) is a subring of \(R[x]\); for instance \(\Z[x]\) is a subring of \(\Q[x]\). Other subrings of \(R[x]\): the polynomials in \(x^2\) (only even powers of \(x\) appear), and the polynomials with zero constant term. The latter subring has no identity.</p>` },
    { k: 'def', t: String.raw`The matrix ring \(M_n(R)\)`, h: String.raw`
<p>Fix an arbitrary ring \(R\) and a positive integer \(n\). \(M_n(R)\) is the set of all \(n \times n\) matrices \((a_{ij})\) with entries from \(R\). Addition is componentwise: the \(i, j\) entry of \((a_{ij}) + (b_{ij})\) is \(a_{ij} + b_{ij}\). The \(i, j\) entry of the product \((a_{ij}) \times (b_{ij})\) is</p>
\[\sum_{k=1}^{n} a_{ik}b_{kj} .\]
<p>These operations make \(M_n(R)\) a ring (a direct calculation; the order of the factors \(a_{ik}b_{kj}\) matters when \(R\) is not commutative).</p>` },
    { k: 'ex', t: String.raw`For \(n \ge 2\), \(M_n(R)\) is not commutative and has zero divisors`, h: String.raw`
<p>Let \(R\) be any nontrivial ring (even a commutative one) and \(n \ge 2\). If \(ab \ne 0\) in \(R\), let \(A\) be the matrix with \(a\) in position \(1, 1\) and zeros elsewhere, and \(B\) the matrix with \(b\) in position \(1, 2\) and zeros elsewhere. Then \(AB\) has the nonzero entry \(ab\) in position \(1, 2\), whereas \(BA\) is the zero matrix. So \(M_n(R)\) is not commutative.</p>
<p>The same two matrices show that \(M_n(R)\) has zero divisors for every nonzero ring \(R\) whenever \(n \ge 2\): for any nonzero \(a\) and \(b\), both \(A\) and \(B\) are nonzero and \(BA = 0\). (Also \(B^2 = 0\).)</p>` },
    { k: 'def', t: String.raw`Scalar matrices; the identity matrix; \(\GL_n(R)\)`, h: String.raw`
<p>A matrix \((a_{ij})\) is a <b>scalar matrix</b> if for some \(a \in R\), \(a_{ii} = a\) for all \(i\) and \(a_{ij} = 0\) for all \(i \ne j\). The scalar matrices form a subring of \(M_n(R)\) that is a copy of \(R\) (isomorphic to \(R\)): sums and products of scalar matrices correspond to \(a + b\) and \(ab\). If \(R\) is commutative, the scalar matrices commute with all elements of \(M_n(R)\).</p>
<p>If \(R\) has a \(1\), the scalar matrix with \(1\)'s down the diagonal (the \(n \times n\) <b>identity matrix</b>) is the \(1\) of \(M_n(R)\). In this case the group of units of \(M_n(R)\), the invertible \(n \times n\) matrices with entries in \(R\), is denoted \(\GL_n(R)\), the <b>general linear group of degree \(n\) over \(R\)</b>.</p>` },
    { k: 'ex', t: 'Subrings of matrix rings', h: String.raw`
<p>If \(S\) is a subring of \(R\) then \(M_n(S)\) is a subring of \(M_n(R)\). For instance \(M_n(\Z)\) is a subring of \(M_n(\Q)\), and \(M_n(2\Z)\) is a subring of both.</p>
<p>The set of <b>upper triangular matrices</b>, \(\{(a_{ij}) : a_{pq} = 0 \text{ whenever } p \gt q\}\), is a subring of \(M_n(R)\): sums and products of upper triangular matrices are upper triangular. (In a product, a nonzero term \(a_{ik}b_{kj}\) needs \(i \le k \le j\).)</p>` },
    { k: 'def', t: String.raw`The group ring \(RG\)`, h: String.raw`
<p>Fix a commutative ring \(R\) with identity \(1 \ne 0\) and let \(G = \{g_1, g_2, \dots, g_n\}\) be any finite group with group operation written multiplicatively. The <b>group ring</b> \(RG\) of \(G\) with coefficients in \(R\) is the set of all formal sums</p>
\[a_1 g_1 + a_2 g_2 + \cdots + a_n g_n, \qquad a_i \in R,\ 1 \le i \le n .\]
<p>If \(g_1\) is the identity of \(G\), write \(a_1 g_1\) simply as \(a_1\); write \(1g\) as \(g\). Addition is componentwise:</p>
\[(a_1 g_1 + \cdots + a_n g_n) + (b_1 g_1 + \cdots + b_n g_n) = (a_1 + b_1)g_1 + \cdots + (a_n + b_n)g_n .\]
<p>Multiplication is performed by first defining \((ag_i)(bg_j) = (ab)g_k\), where the product \(ab\) is taken in \(R\) and \(g_i g_j = g_k\) is the product in \(G\), and then extending to all formal sums by the distributive laws. So the coefficient of \(g_k\) in the product \((a_1 g_1 + \cdots + a_n g_n)(b_1 g_1 + \cdots + b_n g_n)\) is \(\sum_{g_i g_j = g_k} a_i b_j\).</p>
<p>These operations make \(RG\) a ring; associativity follows from associativity in \(G\). \(RG\) is commutative if and only if \(G\) is an abelian group.</p>` },
    { k: 'ex', t: String.raw`A computation in \(\Z D_8\)`, h: String.raw`
<p>Let \(G = D_8 = \gen{r, s \mid r^4 = s^2 = 1,\ rs = sr^{-1}}\) and \(R = \Z\). The elements \(\alpha = r + r^2 - 2s\) and \(\beta = -3r^2 + rs\) are typical members of \(\Z D_8\). Then \(\alpha + \beta = r - 2r^2 - 2s + rs\) and</p>
\[\begin{aligned} \alpha\beta & = (r + r^2 - 2s)(-3r^2 + rs) \\ & = r(-3r^2 + rs) + r^2(-3r^2 + rs) - 2s(-3r^2 + rs) \\ & = -3r^3 + r^2 s - 3 + r^3 s + 6r^2 s - 2r^3 \\ & = -3 - 5r^3 + 7r^2 s + r^3 s, \end{aligned}\]
<p>using \(r^4 = 1\), \(sr^2 = r^2 s\) and \(srs = r^{-1} = r^3\). The coefficient \(-3\) stands for \(-3 \cdot 1\), where \(1\) is the identity of \(D_8\).</p>` },
    { k: 'rem', t: String.raw`\(R\) and \(G\) sit inside \(RG\)`, h: String.raw`
<p>The ring \(R\) appears in \(RG\) as the "constant" formal sums, the \(R\)-multiples of the identity of \(G\). These elements commute with all elements of \(RG\), and the identity of \(R\) is the identity of \(RG\).</p>
<p>The group \(G\) also appears in \(RG\): the element \(g_i\) appears as \(1g_i\), and multiplication in \(RG\) restricted to \(G\) is the group operation. In particular each element of \(G\) has a multiplicative inverse in \(RG\) (its inverse in \(G\)), so \(G\) is a subgroup of the group of units of \(RG\).</p>` },
    { k: 'ex', t: 'Group rings always have zero divisors', h: String.raw`
<p>If \(|G| \gt 1\) then \(RG\) always has zero divisors. Let \(g\) be any element of \(G\) of order \(m \gt 1\). Then</p>
\[(1 - g)(1 + g + \cdots + g^{m-1}) = 1 - g^m = 1 - 1 = 0,\]
<p>so \(1 - g\) is a zero divisor. Neither factor is zero as a formal sum: \(1, g, \dots, g^{m-1}\) are distinct elements of \(G\) and the coefficient of the identity is \(1\) in each factor.</p>` },
    { k: 'ex', t: 'Subrings of group rings', h: String.raw`
<p>If \(S\) is a subring of \(R\) then \(SG\) is a subring of \(RG\). For instance \(\Z G\), the <b>integral group ring</b> of \(G\), is a subring of \(\Q G\), the <b>rational group ring</b> of \(G\). If \(H\) is a subgroup of \(G\) then \(RH\) is a subring of \(RG\).</p>
<p>The set of all elements of \(RG\) whose coefficients sum to zero is a subring; it does not contain the identity of \(RG\). (It is closed under multiplication because the coefficient sum of a product is the product of the coefficient sums.) If \(|G| \gt 1\), the set of elements whose coefficient at the identity of \(G\) is zero is <em>not</em> a subring: it is not closed under multiplication, since \(g \cdot g^{-1} = 1\) for \(g \ne 1\).</p>` },
    { k: 'ex', t: String.raw`\(\R Q_8\) is not the ring of Hamilton quaternions`, h: String.raw`
<p>The group ring \(\R Q_8\) is not the same ring as the Hamilton quaternions \(\mathbb{H}\), even though \(\mathbb{H}\) contains a copy of the quaternion group \(Q_8\) under multiplication. The unique element of order \(2\) in \(Q_8\) (usually written \(-1\)) is not the additive inverse of \(1\) in \(\R Q_8\): if \(g_1\) is the identity of \(Q_8\) and \(g_2\) is the element of order \(2\), then \(g_1 + g_2\) is not zero in \(\R Q_8\), whereas \(1 + (-1)\) is zero in \(\mathbb{H}\). Furthermore \(\R Q_8\) contains zero divisors, so it is not a division ring. (As a real vector space \(\R Q_8\) has dimension \(8\) and \(\mathbb{H}\) has dimension \(4\).)</p>
<p>Group rings over fields are studied in Chapter 18 of the book.</p>` }
  ]);
})();
