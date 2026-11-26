/* §1.4 Matrix Groups */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c1', {
    id: 's1-4', num: '1.4', title: 'Matrix Groups', page: 34,
    blurb: 'Fields in brief, the general linear group GLₙ(F) of invertible matrices, and how many matrices it contains over a finite field.',
    html: String.raw`
<p class="lede">The invertible \(n \times n\) matrices with entries in a field \(F\) form a group \(\GL_n(F)\) under matrix multiplication. Taking \(F\) to be the finite field \(\F_p\) turns linear algebra into a supply of finite nonabelian groups whose orders can be counted exactly.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: the symmetries of a vector space">
<p>\(S_n\) is all reversible rearrangements of a set, and \(D_{2n}\) is all rigid motions of a polygon. \(\GL_n(F)\) is the same idea for the vector space \(F^n\): all reversible <em>linear</em> maps \(v \mapsto Av\). The product \(AB\) means "apply \(B\), then \(A\)", so this is once more a group of moves under composition.</p>
<p>A matrix is recorded by where it sends the standard basis: column \(j\) of \(A\) is \(Ae_j\). The map is reversible exactly when those \(n\) columns are again a basis. So an element of \(\GL_n(F)\) is the same thing as an ordered basis of \(F^n\), and the determinant is the single number that tests whether the columns form a basis: \(\det A \ne 0\).</p>
</div>

<h2>Fields</h2>
<div class="def" data-label="Definition: field">
<p>A <b>field</b> is a set \(F\) together with two binary operations \(+\) and \(\cdot\) on \(F\) such that \((F, +)\) is an abelian group (call its identity \(0\)), \((F - \{0\}, \cdot)\) is also an abelian group, and the distributive law \(a \cdot (b + c) = (a \cdot b) + (a \cdot c)\) holds for all \(a, b, c \in F\). For any field \(F\), write \(F^\times = F - \{0\}\).</p>
</div>
<div class="idea" data-label="What a field is for">
<p>A field is a number system in which you can add, subtract, multiply, and divide by anything nonzero. Gaussian elimination, determinants and the formula for \(A^{-1}\) use nothing else, so linear algebra over \(\R\) carries over to any field without change. In Part I the book uses only \(\Q\), \(\R\) and \(\F_p = \Z/p\Z\) for a prime \(p\).</p>
<p>The prime matters. In \(\Z/6\Z\), \(\bar 2 \cdot \bar 3 = \bar 0\), so the nonzero classes are not even closed under multiplication and \(\bar 2\) has no inverse. In \(\F_5\) every nonzero class has one: \(\bar 2 \cdot \bar 3 = \bar 1\) and \(\bar 4 \cdot \bar 4 = \bar 1\). There, "divide by \(3\)" means "multiply by \(2\)".</p>
</div>

<h2>The general linear group</h2>
<div class="def" data-label="Definition: general linear group of degree n">
<p>For a field \(F\) and \(n \in \Z^+\),</p>
\[\GL_n(F) = \{A \mid A \text{ is an } n \times n \text{ matrix with entries from } F \text{ and } \det(A) \ne 0\}.\]
<p>Under matrix multiplication \(\GL_n(F)\) is a group, the <b>general linear group of degree \(n\)</b>.</p>
</div>
<div class="idea" data-label="Why it is a group: the determinant does the bookkeeping">
<p>Matrix multiplication is associative (it is composition of maps), and the identity matrix \(I\) has \(\det I = 1\). Closure and inverses are where the determinant is needed. Since \(\det(AB) = \det(A)\det(B)\), and a product of nonzero elements of a field is nonzero, \(AB\) is invertible whenever \(A\) and \(B\) are. And \(\det A \ne 0\) holds exactly when \(A\) has a matrix inverse; that inverse has determinant \(\det(A)^{-1} \ne 0\), so it lies in the group too.</p>
<p>In the language of <a href="#s1-6">§1.6</a>, the rule \(\det(AB) = \det(A)\det(B)\) says that \(\det : \GL_n(F) \to F^\times\) is a homomorphism: it compresses a matrix to a single number in a way that respects multiplication.</p>
</div>
<div class="eg" data-label="Example: an inverse over F₅">
<p>Let \(A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\) over \(\F_5\). Then \(\det A = 4 - 6 = -2 = 3 \ne 0\), and \(3^{-1} = 2\) in \(\F_5\). The usual formula gives</p>
\[\begin{aligned}
A^{-1} & = 2 \begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix} = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}, \\
A A^{-1} & = \begin{pmatrix} 11 & 5 \\ 25 & 11 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.
\end{aligned}\]
<p>The same integer matrix is not in \(\GL_2(\F_2)\), where its determinant \(-2\) is \(0\).</p>
</div>
<div class="warn" data-label="Pitfall: the entries must come from a field">
<p>Over \(\Z\) the matrix \(\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}\) has nonzero determinant, but its inverse contains \(1/2\), which is not an integer. "Nonzero determinant" is the right test only because in a field you can divide by every nonzero number.</p>
<p>Keep the <b>degree</b> \(n\) (the size of the matrices) apart from the <b>order</b> \(|\GL_n(F)|\) (how many matrices there are). And the operation is matrix multiplication, not entrywise multiplication: for \(n \ge 2\) it is not commutative.</p>
</div>

<h2>Counting over a finite field</h2>
<div class="thm" data-label="Two facts recorded now and proved later in the book">
<ol>
<li>If \(F\) is a field and \(|F| \lt \infty\), then \(|F| = p^m\) for some prime \(p\) and integer \(m\).</li>
<li>If \(|F| = q \lt \infty\), then \(|\GL_n(F)| = (q^n - 1)(q^n - q)(q^n - q^2) \cdots (q^n - q^{n-1})\).</li>
</ol>
</div>
<div class="idea" data-label="Why the count is true: choose the columns one at a time">
<p>An invertible matrix is an ordered basis of \(F^n\), so count ordered bases. The first column can be any nonzero vector: \(q^n - 1\) choices. The second must not be a multiple of the first, and the first column has \(q\) multiples, which leaves \(q^n - q\). The third must avoid the plane spanned by the first two, which contains \(q^2\) vectors, leaving \(q^n - q^2\). In general the \(k\)-th column must avoid a subspace with \(q^{k-1}\) vectors.</p>
<p>For \(n = 2\) this is \(|\GL_2(\F_p)| = (p^2 - 1)(p^2 - p)\). So \(|\GL_2(\F_2)| = 3 \cdot 2 = 6\), \(|\GL_2(\F_3)| = 8 \cdot 6 = 48\) and \(|\GL_2(\F_5)| = 24 \cdot 20 = 480\), out of \(16\), \(81\) and \(625\) matrices in all.</p>
</div>

<h2>See it</h2>
<p>Choose a prime and a matrix. Change one entry until the determinant becomes \(0\): at that moment the second column lands on the line of multiples of the first column. For an invertible matrix, the powers \(M, M^2, M^3, \dots\) must return to the identity, and the number of steps is the order of \(M\) in \(\GL_2(\F_p)\).</p>
<div class="demo" data-demo="gl2"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>For which primes \(p\) does the integer matrix \(\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\) give an element of \(\GL_2(\F_p)\)?</summary><div class="sol">
<p>Its determinant is \(-2\), which is \(0\) in \(\F_p\) only for \(p = 2\). So it is invertible over \(\F_p\) for every odd prime \(p\), and not over \(\F_2\), where it becomes \(\begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}\). Membership in \(\GL_n(F)\) depends on the field in which the determinant is computed.</p>
</div></details>
<details class="ex"><summary>Find two elements of \(\GL_2(\F_2)\) that do not commute.</summary><div class="sol">
<p>Take \(A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\) and \(B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}\). Then \(AB = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}\) and \(BA = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}\). So \(\GL_2(\F_2)\) is a nonabelian group of order \(6\). The same two matrices fail to commute over every field, because the top left entries of \(AB\) and \(BA\) are \(1 + 1\) and \(1\).</p>
</div></details>
<details class="ex"><summary>What is the order of \(\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\) in \(\GL_2(\F_p)\)? In \(\GL_2(\Q)\)?</summary><div class="sol">
<p>By induction \(\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}^k = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}\). Over \(\F_p\) this is the identity exactly when \(p \mid k\), so the order is \(p\). Over \(\Q\) it is never the identity for \(k \ge 1\), so the order is infinite.</p>
</div></details>
<details class="ex"><summary>Compute \(|\GL_3(\F_2)|\).</summary><div class="sol">
<p>\((2^3 - 1)(2^3 - 2)(2^3 - 2^2) = 7 \cdot 6 \cdot 4 = 168\). In words: \(7\) nonzero vectors for the first column, \(6\) vectors off its line for the second, and \(4\) vectors outside the plane of the first two for the third.</p>
</div></details>
<details class="ex"><summary>\(\Z/4\Z\) has \(4 = 2^2\) elements. Is it a field?</summary><div class="sol">
<p>No: \(\bar 2 \cdot \bar 2 = \bar 0\), so \(\bar 2\) has no inverse. Fact 1 says a finite field has prime power order; it does not say that \(\Z/p^m\Z\) is a field. A field with \(4\) elements exists, but it is a different object, built in <a href="#s13-5">§13.5</a>. Among the rings \(\Z/n\Z\), only those with \(n\) prime are fields.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>\(\GL_n(F)\) is the group of reversible linear maps of \(F^n\); membership is tested by \(\det \ne 0\), computed in \(F\). An invertible matrix is an ordered basis, and counting ordered bases gives \(|\GL_n(\F_q)| = (q^n - 1)(q^n - q) \cdots (q^n - q^{n-1})\).</p>
</div>`
  });

  DF.detail('s1-4', [
    { k: 'def', t: String.raw`Field; the notation \(F^\times\)`, h: String.raw`
<p>(1) A <b>field</b> is a set \(F\) together with two binary operations \(+\) and \(\cdot\) on \(F\) such that \((F, +)\) is an abelian group (call its identity \(0\)) and \((F - \{0\}, \cdot)\) is also an abelian group, and the following <b>distributive law</b> holds:</p>
\[a \cdot (b + c) = (a \cdot b) + (a \cdot c) \qquad \text{for all } a, b, c \in F.\]
<p>(2) For any field \(F\) let \(F^\times = F - \{0\}\).</p>
<p>Informally, a field is the smallest structure in which all the arithmetic operations \(+, -, \times, \div\) (division by nonzero elements) can be performed; in particular every nonzero element has a multiplicative inverse.</p>` },
    { k: 'ex', t: String.raw`The fields used in Part I: \(\Q\), \(\R\), \(\F_p\)`, h: String.raw`
<p>In the group theory part of the book the only fields that occur are \(\Q\), \(\R\) and \(\Z/p\Z\), where \(p\) is a prime. The field \(\Z/p\Z\) is finite; to emphasize that it is a field it is denoted \(\F_p\).</p>
<p>If \(n\) is not prime, \(\Z/n\Z\) is not a field (an exercise in the book): if \(n = ab\) with \(1 \lt a, b \lt n\), then \(\bar a\) and \(\bar b\) are nonzero with \(\bar a \bar b = \bar 0\), so \(\Z/n\Z - \{\bar 0\}\) is not closed under multiplication.</p>` },
    { k: 'rem', t: 'Linear algebra over an arbitrary field', h: String.raw`
<p>All of vector space theory, the theory of matrices and linear transformations, and the theory of determinants, as developed when the scalars come from \(\R\), remains true when the scalars come from an arbitrary field \(F\). In particular the determinant of a matrix with entries from \(F\) is computed by the same formulas, the product of two matrices by the same rule, and the inverse by the same adjoint formula. The book treats this in detail in the chapters on vector spaces and states explicitly which facts it assumes when it uses them in Part I.</p>` },
    { k: 'def', t: String.raw`The general linear group \(\GL_n(F)\)`, h: String.raw`
<p>For each \(n \in \Z^+\) let \(\GL_n(F)\) be the set of all \(n \times n\) matrices whose entries come from \(F\) and whose determinant is nonzero:</p>
\[\GL_n(F) = \{A \mid A \text{ is an } n \times n \text{ matrix with entries from } F \text{ and } \det(A) \ne 0\}.\]
<p>With matrix multiplication as the operation it is called the <b>general linear group of degree \(n\)</b>.</p>` },
    { k: 'fact', t: String.raw`\(\GL_n(F)\) is a group under matrix multiplication`, h: String.raw`
<p>For every field \(F\) and every \(n \in \Z^+\), \(\GL_n(F)\) is a group under matrix multiplication. The identity is the \(n \times n\) identity matrix \(I\), and the inverse of \(A\) is the matrix inverse \(A^{-1}\), with \(AA^{-1} = A^{-1}A = I\).</p>`, pl: 'Proof', p: String.raw`
<p>The argument uses three facts of linear algebra over \(F\): matrix multiplication is associative; \(\det(AB) = \det(A) \cdot \det(B)\); and \(\det(A) \ne 0\) if and only if \(A\) has a matrix inverse.</p>
<p><span class="step">Closure.</span> If \(\det(A) \ne 0\) and \(\det(B) \ne 0\), then \(\det(AB) = \det(A)\det(B) \ne 0\), because \(F^\times\) is closed under multiplication.</p>
<p><span class="step">Associativity</span> holds for all matrices, so for these.</p>
<p><span class="step">Identity.</span> \(\det(I) = 1 \ne 0\), so \(I \in \GL_n(F)\), and \(IA = AI = A\).</p>
<p><span class="step">Inverses.</span> If \(\det(A) \ne 0\), then \(A^{-1}\) exists with \(AA^{-1} = A^{-1}A = I\). Taking determinants, \(\det(A)\det(A^{-1}) = 1\), so \(\det(A^{-1}) \ne 0\) and \(A^{-1} \in \GL_n(F)\).</p>` },
    { k: 'rem', t: String.raw`\(\GL_n(F)\) is non-abelian for \(n \ge 2\)`, h: String.raw`
<p>For any field \(F\) and any \(n \ge 2\) the group \(\GL_n(F)\) is non-abelian. (The book leaves this as an exercise.)</p>`, pl: 'Proof', p: String.raw`
<p>For \(n = 2\) take \(A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\) and \(B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}\), both of determinant \(1\). Then</p>
\[AB = \begin{pmatrix} 1 + 1 & 1 \\ 1 & 1 \end{pmatrix}, \qquad BA = \begin{pmatrix} 1 & 1 \\ 1 & 1 + 1 \end{pmatrix}.\]
<p>These differ, since \(1 + 1 = 1\) would force \(1 = 0\), which is false in a field. For \(n \gt 2\) put \(A\) and \(B\) in the upper left corner of the identity matrix.</p>` },
    { k: 'fact', t: 'The order of a finite field is a prime power', h: String.raw`
<p>If \(F\) is a field and \(|F| \lt \infty\), then \(|F| = p^m\) for some prime \(p\) and integer \(m\).</p>
<p>The book records this here and proves it later.</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: a copy of \(\F_p\).</span> Add \(1\) to itself repeatedly. Since \(F\) is finite the sums \(1, 1 + 1, \dots\) repeat, so some \(n \cdot 1 = 0\); the smallest such \(n\) is a prime \(p\) (if \(n = ab\), then \((a \cdot 1)(b \cdot 1) = 0\) forces one factor to be \(0\)). The elements \(0, 1, \dots, (p-1) \cdot 1\) form a copy of \(\F_p\) inside \(F\).</p>
<p><span class="step">Step 2: a vector space.</span> \(F\) is a vector space over this copy of \(\F_p\), of some finite dimension \(m\). Choosing a basis identifies \(F\) with \(\F_p^m\), which has \(p^m\) elements.</p>
<p>See <a href="#s13-1">§13.1</a> and <a href="#s13-5">§13.5</a>.</p>` },
    { k: 'fact', t: String.raw`The order of \(\GL_n(F)\) for a finite field \(F\)`, h: String.raw`
<p>If \(|F| = q \lt \infty\), then</p>
\[|\GL_n(F)| = (q^n - 1)(q^n - q)(q^n - q^2) \cdots (q^n - q^{n-1}).\]
<p>The book records this here and proves it later.</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Step 1: matrices and bases.</span> A matrix \(A\) is invertible if and only if its columns \(Ae_1, \dots, Ae_n\) form a basis of \(F^n\). So \(|\GL_n(F)|\) is the number of ordered bases \((v_1, \dots, v_n)\) of \(F^n\).</p>
<p><span class="step">Step 2: count one vector at a time.</span> \(v_1\) may be any nonzero vector: \(q^n - 1\) choices. Given linearly independent \(v_1, \dots, v_{k-1}\), the vector \(v_k\) may be any vector outside their span, a subspace of dimension \(k - 1\) with \(q^{k-1}\) elements: \(q^n - q^{k-1}\) choices. Multiply for \(k = 1, \dots, n\).</p>` },
    { k: 'ex', t: 'Small cases of the counting formula', h: String.raw`
<p>(1) \(n = 1\): \(\GL_1(F)\) is \(F^\times\), with \(q - 1\) elements.</p>
<p>(2) \(n = 2\), \(F = \F_p\): \(|\GL_2(\F_p)| = (p^2 - 1)(p^2 - p) = p^4 - p^3 - p^2 + p\). The book asks for a direct proof of this in the exercises: subtract from the \(p^4\) matrices those in which one row is a multiple of the other.</p>
<p>(3) \(|\GL_2(\F_2)| = 6\). The six matrices are</p>
\[\begin{aligned}
& \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix},\quad \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix},\quad \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \\
& \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix},\quad \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix},\quad \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix},
\end{aligned}\]
<p>of orders \(1, 2, 2, 2, 3, 3\). This is a non-abelian group of order \(6\), and it is isomorphic to \(S_3\) (<a href="#s1-6">§1.6</a>).</p>` },
    { k: 'ex', t: String.raw`An inverse computed in \(\GL_2(\F_5)\)`, h: String.raw`
<p>For \(A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\) over \(\F_5\): \(\det A = -2 = 3\) and \(3^{-1} = 2\), so</p>
\[A^{-1} = 2 \begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix} = \begin{pmatrix} 8 & -4 \\ -6 & 2 \end{pmatrix} = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}.\]
<p>Check: \(A A^{-1} = \begin{pmatrix} 11 & 5 \\ 25 & 11 \end{pmatrix} = I\) in \(\F_5\). The method is the one used over \(\R\); only the arithmetic of the scalars has changed.</p>` }
  ]);
})();
