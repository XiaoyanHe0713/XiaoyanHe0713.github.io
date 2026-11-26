/* §14.6 Galois Groups of Polynomials */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c14', {
    id: 's14-6', num: '14.6', title: 'Galois Groups of Polynomials', page: 606,
    blurb: 'Galois groups as permutations of the roots: symmetric functions, discriminants, cubics, quartics, the Fundamental Theorem of Algebra.',
    html: String.raw`
<p class="lede">Number the roots of a polynomial and every automorphism of its splitting field becomes a permutation of \(\{1, \dots, n\}\). This section asks which permutations occur. For the "general" polynomial all of them do. For a particular cubic or quartic, two quantities computed from the coefficients, the discriminant and the resolvent cubic, decide the group without ever finding a root.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: the Galois group is the set of root shuffles that algebra cannot detect">
<p>An automorphism \(\sigma \in \Gal(K/F)\) of the splitting field of \(f\) sends roots of \(f\) to roots of \(f\) and is determined by what it does to them. So after labeling the roots \(\alpha_1, \dots, \alpha_n\), the group is a subgroup of \(S_n\). Which subgroup? A permutation of the roots comes from an automorphism exactly when it preserves <em>every algebraic relation among the roots with coefficients in \(F\)</em>.</p>
<p>So relations shrink the group. The roots of \(x^4 - 2\) are \(\theta, i\theta, -\theta, -i\theta\) with \(\theta = \sqrt[4]{2}\), the corners of a square. The relations \(\alpha_1 + \alpha_3 = 0\) and \(\alpha_2 + \alpha_4 = 0\) say that opposite corners cancel, and a permutation that keeps them true must send opposite corners to opposite corners. Only the \(8\) symmetries of the square survive: the group is \(D_8\), not \(S_4\). If the roots satisfy no relations at all, nothing is forbidden and the group is \(S_n\).</p>
<p>Since \(|\Gal(K/F)| = [K : F]\), the size of the group measures how far the roots are from being independent: \(n!\) is the maximum, and every relation costs something.</p>
</div>

<h2>Roots as permutations</h2>
<div class="def" data-label="Definition: the Galois group as a permutation group; transitive">
<p>Let \(f(x) \in F[x]\) be separable with roots \(\alpha_1, \dots, \alpha_n\) and splitting field \(K\). Sending \(\sigma\) to the permutation it induces on the subscripts is an injective homomorphism \(\Gal(K/F) \hookrightarrow S_n\). If \(f = f_1 \cdots f_k\) with \(f_i\) irreducible of degree \(n_i\), the group permutes the roots of each factor among themselves, so \(\Gal(K/F) \le S_{n_1} \times \cdots \times S_{n_k}\).</p>
<p>A group of permutations is <b>transitive</b> if it can move any point to any other. If \(f\) is irreducible, its Galois group is transitive on the roots.</p>
</div>
<div class="warn" data-label="Pitfall: isomorphic groups can be different permutation groups">
<p>The Galois group of \((x^2 - 2)(x^2 - 3)\), with roots \(\pm\sqrt 2, \pm\sqrt 3\) in that order, is \(\{1, (1\,2), (3\,4), (1\,2)(3\,4)\}\). It is a Klein four-group, but it is not transitive, as it must not be for a reducible polynomial. The Galois group of the irreducible \(x^4 + 1\) is also a Klein four-group, but it is the transitive one, \(V = \{1, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}\). Relabeling the roots conjugates the subgroup of \(S_n\); it cannot turn one of these into the other.</p>
</div>

<h2>Symmetric functions and the general polynomial</h2>
<div class="def" data-label="Definition: elementary symmetric functions, general polynomial">
<p>For indeterminates \(x_1, \dots, x_n\), the <b>elementary symmetric functions</b> are \(s_1 = \sum x_i\), \(s_2 = \sum_{i \lt j} x_i x_j\), ..., \(s_n = x_1 x_2 \cdots x_n\): \(s_i\) is the sum of all products of \(i\) distinct \(x_j\)'s. The <b>general polynomial of degree \(n\)</b> is</p>
\[ (x - x_1)(x - x_2) \cdots (x - x_n) = x^n - s_1 x^{n-1} + s_2 x^{n-2} - \cdots + (-1)^n s_n . \]
<p>A rational function in \(x_1, \dots, x_n\) is <b>symmetric</b> if no permutation of the variables changes it.</p>
</div>
<div class="thm" data-label="Proposition 30, Corollary 31, Theorem 32">
<p><b>Proposition 30.</b> The fixed field of \(S_n\) acting on \(F(x_1, \dots, x_n)\) by permuting the variables is \(F(s_1, \dots, s_n)\).</p>
<p><b>Corollary 31 (Fundamental Theorem on Symmetric Functions).</b> Every symmetric function in \(x_1, \dots, x_n\) is a rational function in \(s_1, \dots, s_n\).</p>
<p><b>Theorem 32.</b> The general polynomial \(x^n - s_1x^{n-1} + \cdots + (-1)^n s_n\) over \(F(s_1, \dots, s_n)\) is separable with Galois group \(S_n\).</p>
</div>
<div class="idea" data-label="Why it is true: squeeze the degree from both sides">
<p>\(F(x_1, \dots, x_n)\) is the splitting field of a polynomial of degree \(n\) over \(F(s_1, \dots, s_n)\), so its degree is <em>at most</em> \(n!\). On the other hand \(S_n\) is a group of \(n!\) automorphisms, so the degree over its fixed field is <em>exactly</em> \(n!\), and that fixed field contains every \(s_i\). A field squeezed between the two must equal both.</p>
<p>What it means in practice: any expression in the roots that does not depend on how you numbered them can be computed from the coefficients. For example \(x_1^2 + x_2^2 + x_3^2 = s_1^2 - 2s_2\), so the sum of the squares of the roots of \(x^3 + ax^2 + bx + c\) is \(a^2 - 2b\), whatever the roots are.</p>
</div>

<h2>The discriminant</h2>
<div class="def" data-label="Definition: discriminant">
<p>The <b>discriminant</b> of \(x_1, \dots, x_n\) is \(D = \prod_{i \lt j} (x_i - x_j)^2\). The discriminant of a polynomial is the discriminant of its roots. It is symmetric in the roots, so it lies in the field of coefficients, and \(D = 0\) exactly when the polynomial has a repeated root.</p>
</div>
<div class="thm" data-label="Propositions 33 and 34">
<p>Assume \(\ch(F) \ne 2\). A permutation \(\sigma \in S_n\) lies in \(A_n\) if and only if it fixes \(\sqrt D = \prod_{i \lt j}(x_i - x_j)\). Consequently, the Galois group of a separable \(f(x) \in F[x]\) is a subgroup of \(A_n\) if and only if the discriminant \(D \in F\) is the square of an element of \(F\).</p>
</div>
<div class="idea" data-label="How to picture it: the discriminant is a parity detector">
<p>Swapping two roots changes the sign of \(\sqrt D = \prod_{i \lt j}(\alpha_i - \alpha_j)\); in general \(\sigma(\sqrt D) = \sgn(\sigma)\sqrt D\), which is how the sign of a permutation was defined in <a href="#s3-5">§3.5</a>. The number \(\sqrt D\) always lies in the splitting field. It lies in \(F\) exactly when every element of the Galois group fixes it, that is, when no element is odd. In general \(F(\sqrt D)\) is the fixed field of the even permutations in the group.</p>
<p>For \(x^2 + ax + b\) this is the familiar \(D = a^2 - 4b\). For a cubic, the substitution \(x = y - a/3\) removes the square term without changing differences of roots, and</p>
\[ y^3 + py + q: \quad D = -4p^3 - 27q^2, \qquad x^3 + ax^2 + bx + c: \quad D = a^2b^2 - 4b^3 - 4a^3c - 27c^2 + 18abc . \]
</div>

<h2>Cubics and quartics</h2>
<div class="thm" data-label="Galois group of a cubic (characteristic not 2)">
<p>Let \(f\) be a cubic over \(F\). If \(f\) is reducible its group is trivial (three roots in \(F\)) or of order \(2\) (a linear factor times an irreducible quadratic). If \(f\) is irreducible, its group is \(A_3 \cong Z_3\) when \(D\) is a square in \(F\), and \(S_3\) otherwise. In both irreducible cases the splitting field is \(F(\theta, \sqrt D)\) for any root \(\theta\).</p>
</div>
<div class="eg" data-label="Examples">
<p>\(x^3 - 2\): \(D = -27 \cdot 4 = -108\), not a square in \(\Q\), so the group is \(S_3\). \(x^3 - 3x + 1\): irreducible (no rational root), \(D = -4(-3)^3 - 27 = 81 = 9^2\), so the group is \(A_3\) and adjoining one root already gives all three.</p>
</div>
<p>For a quartic, substitute \(x = y - a/4\) to reach \(g(y) = y^4 + py^2 + qy + r\) with roots \(\alpha_1, \dots, \alpha_4\). If \(g\) is irreducible, its group is one of the five transitive subgroups of \(S_4\): \(S_4\), \(A_4\), \(D_8\), the normal Klein group \(V\), or a cyclic group \(C\) of order \(4\).</p>
<div class="def" data-label="Definition: resolvent cubic">
<p>Put \(\theta_1 = (\alpha_1 + \alpha_2)(\alpha_3 + \alpha_4)\), \(\theta_2 = (\alpha_1 + \alpha_3)(\alpha_2 + \alpha_4)\), \(\theta_3 = (\alpha_1 + \alpha_4)(\alpha_2 + \alpha_3)\). They are the roots of the <b>resolvent cubic</b></p>
\[ h(x) = x^3 - 2p\,x^2 + (p^2 - 4r)\,x + q^2 \in F[x], \]
<p>and \(h\) has the same discriminant as \(g\).</p>
</div>
<div class="idea" data-label="What the resolvent cubic is: the three ways to split four roots into two pairs">
<p>Four objects can be split into two pairs in three ways: \(12\,|\,34\), \(13\,|\,24\), \(14\,|\,23\). A permutation of the four roots permutes the three pairings, which gives a surjective homomorphism \(S_4 \to S_3\) whose kernel is \(V\). The elements \(\theta_1, \theta_2, \theta_3\) are attached to the pairings, so the Galois group \(G\) of \(g\) permutes them through this homomorphism: the Galois group of \(h\) is the image \(G/(G \cap V)\). A cubic we already understand tells us what \(G\) looks like modulo \(V\); the discriminant tells us whether \(G \le A_4\). Together they nearly determine \(G\).</p>
</div>
<div class="thm" data-label="Galois group of an irreducible quartic (characteristic not 2 or 3)">
<div class="scroll-x"><table class="tbl">
<tr><th>Resolvent cubic \(h(x)\) over \(F\)</th><th>\(D\)</th><th>Further test</th><th>Group</th></tr>
<tr><td>irreducible</td><td>not a square</td><td></td><td>\(S_4\)</td></tr>
<tr><td>irreducible</td><td>a square</td><td></td><td>\(A_4\)</td></tr>
<tr><td>three roots in \(F\)</td><td>a square</td><td></td><td>\(V\)</td></tr>
<tr><td>exactly one root in \(F\)</td><td>not a square</td><td>\(g\) irreducible over \(F(\sqrt D)\)</td><td>\(D_8\)</td></tr>
<tr><td>exactly one root in \(F\)</td><td>not a square</td><td>\(g\) reducible over \(F(\sqrt D)\)</td><td>\(C \cong Z_4\)</td></tr>
</table></div>
</div>
<div class="eg" data-label="Examples: one quartic for each row">
<div class="scroll-x"><table class="tbl">
<tr><th>\(g\)</th><th>\(h\)</th><th>\(D\)</th><th>Group</th></tr>
<tr><td>\(x^4 + x + 1\)</td><td>\(x^3 - 4x + 1\), irreducible</td><td>\(229\)</td><td>\(S_4\)</td></tr>
<tr><td>\(x^4 + 8x + 12\)</td><td>\(x^3 - 48x + 64\), irreducible</td><td>\(576^2\)</td><td>\(A_4\)</td></tr>
<tr><td>\(x^4 + 1\)</td><td>\(x(x - 2)(x + 2)\)</td><td>\(16^2\)</td><td>\(V\)</td></tr>
<tr><td>\(x^4 - 2\)</td><td>\(x(x^2 + 8)\)</td><td>\(-2^{11}\)</td><td>\(D_8\): irreducible over \(\Q(\sqrt{-2})\)</td></tr>
<tr><td>\(x^4 - 4x^2 + 2\)</td><td>\(x(x^2 + 8x + 8)\)</td><td>\(2^{11}\)</td><td>\(C\): equals \((x^2 - 2 - \sqrt 2)(x^2 - 2 + \sqrt 2)\) over \(\Q(\sqrt 2)\)</td></tr>
</table></div>
</div>

<h2>The Fundamental Theorem of Algebra</h2>
<div class="thm" data-label="Theorem 35 (Fundamental Theorem of Algebra)">
<p>Every polynomial \(f(x) \in \C[x]\) of degree \(n\) has precisely \(n\) roots in \(\C\), counted with multiplicity. Equivalently, \(\C\) is algebraically closed.</p>
</div>
<div class="idea" data-label="Why it is true: two facts from calculus, then Sylow">
<p>Analysis supplies only this: (a) a real polynomial of odd degree has a real root, so \(\R\) has no proper extension of odd degree; (b) every complex number has a square root, so \(\C\) has no quadratic extension. Now take any finite Galois extension \(K/\R\) containing \(\C\), with group \(G\). The fixed field of a Sylow \(2\)-subgroup has odd degree over \(\R\), so it is \(\R\): \(G\) is a \(2\)-group. Then \(\Gal(K/\C)\) is a \(2\)-group too. A nontrivial \(2\)-group has a subgroup of index \(2\), whose fixed field would be a quadratic extension of \(\C\). So \(\Gal(K/\C) = 1\) and \(K = \C\). The Galois correspondence converted "no extensions of these two kinds" into "no extensions at all".</p>
</div>

<h2>See it</h2>
<p>The figure runs the tests of this section on a cubic or quartic with integer coefficients. Try \(x^4 - 4x^2 + 2\) and \(x^4 + 8x + 12\) after \(x^4 - 2\), and watch which test separates them.</p>
<div class="demo" data-demo="galgroup" data-coeffs="1,0,0,0,-2"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Write \(x_1^3 + x_2^3 + x_3^3\) in terms of \(s_1, s_2, s_3\).</summary><div class="sol">
<p>Expand \(s_1^3 = \sum x_i^3 + 3\sum_{i \ne j} x_i^2 x_j + 6x_1x_2x_3\) and \(s_1 s_2 = \sum_{i \ne j} x_i^2 x_j + 3x_1x_2x_3\). Eliminating the mixed sum gives \(x_1^3 + x_2^3 + x_3^3 = s_1^3 - 3s_1s_2 + 3s_3\). For the roots of \(y^3 + py + q\) (\(s_1 = 0\), \(s_3 = -q\)) this is \(-3q\).</p>
</div></details>
<details class="ex"><summary>An irreducible cubic over \(\Q\) has exactly one real root. What is its Galois group?</summary><div class="sol">
<p>\(S_3\). Complex conjugation fixes the real root and swaps the other two, so the group contains a transposition and is not inside \(A_3\). Equivalently, with roots \(a\) and \(b \pm ic\) one finds \(\sqrt D = 2ic\,[(a - b)^2 + c^2]\), purely imaginary, so \(D \lt 0\) is not a square in \(\Q\).</p>
</div></details>
<details class="ex"><summary>The resolvent cubic of an irreducible quartic has all three roots in \(F\). Why is \(D\) automatically a square?</summary><div class="sol">
<p>\(D\) is also the discriminant of the resolvent cubic, so \(\sqrt D = \pm(\theta_1 - \theta_2)(\theta_1 - \theta_3)(\theta_2 - \theta_3) \in F\). On the group side: every element of \(G\) fixes each \(\theta_i\), so \(G \le V \le A_4\).</p>
</div></details>
<details class="ex"><summary>An irreducible quartic over \(\Q\) has a resolvent cubic with exactly one rational root, and \(D \lt 0\). Why is the group \(D_8\) and not \(C\)?</summary><div class="sol">
<p>Suppose the group were cyclic of order \(4\). Its only subgroup of index \(2\) is its only subgroup of order \(2\), so the unique quadratic subfield \(\Q(\sqrt D)\) is fixed by the unique element of order \(2\). Complex conjugation restricts to an automorphism of the splitting field of order \(2\) (it is not the identity, because \(\sqrt D\) is not real). So it would be that element and would fix \(\sqrt D\), which is false for \(D \lt 0\). Hence the group is \(D_8\).</p>
</div></details>
<details class="ex"><summary>Where exactly do the proofs of the Fundamental Theorem of Algebra use analysis?</summary><div class="sol">
<p>Only in two places: the Intermediate Value Theorem for real polynomials of odd degree, and the existence of square roots of complex numbers (which reduces to square roots of nonnegative reals). Everything else is the Galois correspondence and the fact that a \(2\)-group has subgroups of every possible order.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>The Galois group of \(f\) is a subgroup of \(S_n\), transitive exactly when \(f\) is irreducible. It lies in \(A_n\) exactly when the discriminant is a square. Irreducible cubic: \(A_3\) or \(S_3\), decided by \(D\). Irreducible quartic: the resolvent cubic and \(D\) decide among \(S_4, A_4, V, D_8, C\). With no relations among the roots, the group is all of \(S_n\).</p>
</div>`
  });

  DF.detail('s14-6', [
    { k: 'note', t: 'The Galois group of a polynomial as a group of permutations', h: String.raw`
<p>The Galois group of a separable polynomial \(f(x) \in F[x]\) is the Galois group of its splitting field \(K\) over \(F\). Every \(\sigma \in \Gal(K/F)\) maps a root of an irreducible factor of \(f\) to another root of the same factor and is determined by its action on the roots. Fixing a labeling \(\alpha_1, \dots, \alpha_n\) of the roots, \(\sigma\) defines a permutation of \(\{1, \dots, n\}\), and this gives an injective homomorphism</p>
\[ \Gal(K/F) \hookrightarrow S_n . \]
<p>Since \([K : F] = |\Gal(K/F)|\), this explains again why the splitting field of a polynomial of degree \(n\) has degree at most \(n!\) (<a href="#s13-4">§13.4</a>). If \(f = f_1 \cdots f_k\) with \(f_i\) irreducible of degree \(n_i\), then \(\Gal(K/F) \le S_{n_1} \times \cdots \times S_{n_k}\).</p>` },
    { k: 'def', t: 'Transitive group', h: String.raw`
<p>A group \(G\) of permutations of a set is <b>transitive</b> if for any two points there is an element of \(G\) taking the first to the second. If \(f(x)\) is irreducible, its Galois group is transitive on the roots: for any two roots there is an automorphism of the splitting field mapping one to the other (by the extension theorem of <a href="#s13-4">§13.4</a>). In general the Galois group is transitive on the roots of each irreducible factor.</p>` },
    { k: 'ex', t: String.raw`\(\Q(\sqrt 2, \sqrt 3)\) and \(x^3 - 2\) as permutation groups`, h: String.raw`
<p>(1) \(\Q(\sqrt 2, \sqrt 3)\) is the splitting field of \((x^2 - 2)(x^2 - 3)\). Label the roots \(\alpha_1 = \sqrt 2\), \(\alpha_2 = -\sqrt 2\), \(\alpha_3 = \sqrt 3\), \(\alpha_4 = -\sqrt 3\). The automorphism \(\sigma\) (negating \(\sqrt 2\), fixing \(\sqrt 3\)) is \((1\,2)\) and \(\tau\) (fixing \(\sqrt 2\), negating \(\sqrt 3\)) is \((3\,4)\), so</p>
\[ \Gal(\Q(\sqrt 2, \sqrt 3)/\Q) \cong \{1, (1\,2), (3\,4), (1\,2)(3\,4)\} \subset S_4 . \]
<p>A different labeling gives a different (conjugate) subgroup: exchanging the second and third roots gives \(\{1, (1\,3), (2\,4), (1\,3)(2\,4)\}\).</p>
<p>(2) For \(x^3 - 2\) with roots \(\sqrt[3]{2}, \rho\sqrt[3]{2}, \rho^2\sqrt[3]{2}\) (\(\rho\) a primitive cube root of unity) in this order, the generators \(\sigma, \tau\) of <a href="#s14-2">§14.2</a> become \(\sigma = (1\,2\,3)\), \(\tau = (2\,3)\), and the Galois group is all of \(S_3\).</p>` },
    { k: 'def', t: 'Elementary symmetric functions', h: String.raw`
<p>Let \(x_1, x_2, \dots, x_n\) be indeterminates. The <b>elementary symmetric functions</b> \(s_1, s_2, \dots, s_n\) are</p>
\[ \begin{aligned}
s_1 & = x_1 + x_2 + \cdots + x_n, \\
s_2 & = x_1x_2 + x_1x_3 + \cdots + x_2x_3 + x_2x_4 + \cdots + x_{n-1}x_n, \\
& \ \ \vdots \\
s_n & = x_1x_2 \cdots x_n,
\end{aligned} \]
<p>that is, \(s_i\) is the sum of all products of the \(x_j\) taken \(i\) at a time.</p>` },
    { k: 'def', t: 'General polynomial of degree n', h: String.raw`
<p>The <b>general polynomial of degree \(n\)</b> is the polynomial \((x - x_1)(x - x_2) \cdots (x - x_n)\) whose roots are the indeterminates \(x_1, \dots, x_n\). Its coefficients are, up to sign, the elementary symmetric functions of the roots:</p>
\[ (x - x_1)(x - x_2) \cdots (x - x_n) = x^n - s_1x^{n-1} + s_2x^{n-2} - \cdots + (-1)^n s_n . \]
<p>For any field \(F\), the extension \(F(x_1, \dots, x_n)/F(s_1, \dots, s_n)\) is therefore Galois: it is the splitting field of the general polynomial.</p>` },
    { k: 'prop', n: 'Proposition 30', t: String.raw`The fixed field of \(S_n\) is \(F(s_1, \dots, s_n)\)`, h: String.raw`
<p>The fixed field of the symmetric group \(S_n\) acting on the field of rational functions in \(n\) variables \(F(x_1, x_2, \dots, x_n)\) by permuting the variables is the field of rational functions in the elementary symmetric functions \(F(s_1, s_2, \dots, s_n)\).</p>`, pl: 'Proof', p: String.raw`
<p>Each \(\sigma \in S_n\) acts on \(F(x_1, \dots, x_n)\) by permuting the subscripts of the variables, and this is an automorphism; so \(S_n \le \Aut(F(x_1, \dots, x_n))\). The \(s_i\) are unchanged by any permutation, so \(F(s_1, \dots, s_n)\) is contained in the fixed field of \(S_n\).</p>
<p>By the Fundamental Theorem of Galois Theory, \(F(x_1, \dots, x_n)\) has degree exactly \(n!\) over the fixed field of \(S_n\). But \(F(x_1, \dots, x_n)\) is the splitting field over \(F(s_1, \dots, s_n)\) of a polynomial of degree \(n\), so</p>
\[ [F(x_1, \dots, x_n) : F(s_1, \dots, s_n)] \le n! . \]
<p>Hence equality holds and \(F(s_1, \dots, s_n)\) is precisely the fixed field.</p>` },
    { k: 'def', t: 'Symmetric function', h: String.raw`
<p>A rational function \(f(x_1, x_2, \dots, x_n)\) is called <b>symmetric</b> if it is not changed by any permutation of the variables \(x_1, x_2, \dots, x_n\).</p>` },
    { k: 'cor', n: 'Corollary 31', t: 'Fundamental Theorem on Symmetric Functions', h: String.raw`
<p>Any symmetric function in the variables \(x_1, x_2, \dots, x_n\) is a rational function in the elementary symmetric functions \(s_1, s_2, \dots, s_n\).</p>`, pl: 'Proof', p: String.raw`
<p>A symmetric function lies in the fixed field of \(S_n\), which by Proposition 30 is \(F(s_1, \dots, s_n)\).</p>` },
    { k: 'rem', t: 'Symmetric polynomials are polynomials in the elementary symmetric functions', h: String.raw`
<p>If \(f(x_1, \dots, x_n)\) is a symmetric <em>polynomial</em>, then \(f\) is in fact a polynomial in \(s_1, \dots, s_n\), which strengthens the corollary. More generally, a symmetric polynomial with coefficients in any commutative ring \(R\) with identity is a polynomial in the elementary symmetric functions with coefficients in \(R\). The proof is implicit in an algorithm given in the exercises of the book.</p>` },
    { k: 'ex', t: 'Writing symmetric polynomials in the elementary symmetric functions', h: String.raw`
<p>(1) \((x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1x_2 = s_1^2 - 4s_2\).</p>
<p>(2) \(x_1^2 + x_2^2 + x_3^2 = (x_1 + x_2 + x_3)^2 - 2(x_1x_2 + x_1x_3 + x_2x_3) = s_1^2 - 2s_2\).</p>
<p>(3) Since \((x_1x_2 + x_1x_3 + x_2x_3)^2 = x_1^2x_2^2 + x_1^2x_3^2 + x_2^2x_3^2 + 2x_1x_2x_3(x_1 + x_2 + x_3)\), we get \(x_1^2x_2^2 + x_1^2x_3^2 + x_2^2x_3^2 = s_2^2 - 2s_1s_3\).</p>` },
    { k: 'thm', n: 'Theorem 32', t: String.raw`The general polynomial has Galois group \(S_n\)`, h: String.raw`
<p>The general polynomial</p>
\[ x^n - s_1x^{n-1} + s_2x^{n-2} - \cdots + (-1)^n s_n \]
<p>over the field \(F(s_1, s_2, \dots, s_n)\), where \(s_1, \dots, s_n\) are indeterminates, is separable with Galois group \(S_n\).</p>`, pl: 'Proof', p: String.raw`
<p>Start with indeterminates \(s_1, \dots, s_n\) and let \(x_1, \dots, x_n\) be the roots of the polynomial in a splitting field. Then the \(s_i\) are the elementary symmetric functions of the \(x_i\). We claim the roots satisfy no polynomial relation over \(F\). Suppose \(p(t_1, \dots, t_n)\) is a nonzero polynomial with \(p(x_1, \dots, x_n) = 0\). The product</p>
\[ \tilde p = \prod_{\sigma \in S_n} p(t_{\sigma(1)}, \dots, t_{\sigma(n)}) \]
<p>is a nonzero symmetric polynomial with \(\tilde p(x_1, \dots, x_n) = 0\). Being symmetric, it is a polynomial in the elementary symmetric functions, which gives a nonzero polynomial relation over \(F\) among \(s_1, \dots, s_n\), a contradiction.</p>
<p>So \(x_1, \dots, x_n\) are independent indeterminates (in particular distinct, so the polynomial is separable), and Proposition 30 applies: \(F(x_1, \dots, x_n)\) is Galois over \(F(s_1, \dots, s_n)\) with group \(S_n\). Conversely, if the roots are independent indeterminates then so are the coefficients (<a href="#s14-9">§14.9</a>); the two ways of defining the general polynomial agree.</p>` },
    { k: 'rem', t: 'Generic polynomials', h: String.raw`
<p>Theorem 32 says: if there are no relations among the coefficients of a polynomial of degree \(n\), its Galois group over the field generated by the coefficients is all of \(S_n\). Loosely, the "generic" polynomial of degree \(n\) has group \(S_n\). Over \(\Q\) this can be made precise, and most polynomials do have group \(S_n\). Over a finite field it fails completely: every extension of finite fields is cyclic, so every polynomial has a cyclic Galois group.</p>
<p>For \(n \ge 5\) the only proper nontrivial normal subgroup of \(S_n\) is \(A_n\), of index \(2\). So \(F(x_1, \dots, x_n)\) contains exactly one proper normal extension of \(F(s_1, \dots, s_n)\) other than the base field, and it has degree \(2\).</p>` },
    { k: 'def', t: 'Discriminant', h: String.raw`
<p>The <b>discriminant</b> \(D\) of \(x_1, x_2, \dots, x_n\) is</p>
\[ D = \prod_{i \lt j} (x_i - x_j)^2 . \]
<p>The discriminant of a polynomial is the discriminant of its roots. For a non-monic polynomial \(a_nx^n + \cdots + a_0\) the discriminant is defined to be \(a_n^{2n-2}\) times this product.</p>
<p>\(D\) is a symmetric function of \(x_1, \dots, x_n\), hence an element of \(F(s_1, \dots, s_n)\).</p>` },
    { k: 'prop', n: 'Proposition 33', t: String.raw`\(A_n\) is the group fixing \(\sqrt D\)`, h: String.raw`
<p>If \(\ch(F) \ne 2\), then the permutation \(\sigma \in S_n\) is an element of \(A_n\) if and only if it fixes the square root of the discriminant,</p>
\[ \sqrt D = \prod_{i \lt j} (x_i - x_j) \in \Z[x_1, x_2, \dots, x_n] . \]
<p>Consequently \(\sqrt D\) generates the fixed field of \(A_n\), a quadratic extension of \(F(s_1, \dots, s_n)\).</p>`, pl: 'Proof', p: String.raw`
<p>Applying \(\sigma\) to the product \(\prod_{i \lt j}(x_i - x_j)\) permutes the factors up to sign, and \(\sigma(\sqrt D) = \sgn(\sigma)\sqrt D\); this is how the sign of a permutation and the group \(A_n\) were defined (<a href="#s3-5">§3.5</a>). If \(\ch(F) \ne 2\) then \(\sqrt D \ne -\sqrt D\), so \(\sigma\) fixes \(\sqrt D\) exactly when \(\sgn(\sigma) = 1\). (In characteristic \(2\), \(-1 = 1\) and every permutation fixes \(\sqrt D\).) By the Fundamental Theorem the fixed field of \(A_n\) has degree \(2\) over the fixed field of \(S_n\), and it contains \(\sqrt D\), which is not fixed by \(S_n\).</p>` },
    { k: 'note', t: 'The discriminant of a specific polynomial', h: String.raw`
<p>Let \(f(x) = x^n + a_{n-1}x^{n-1} + \cdots + a_0 \in F[x]\) have roots \(\alpha_1, \dots, \alpha_n\), so \(D = \prod_{i \lt j}(\alpha_i - \alpha_j)^2\).</p>
<ul>
<li>\(D = 0\) if and only if \(f\) is not separable (the roots are not distinct). Over a perfect field this forces \(f\) to be reducible.</li>
<li>\(D\) is symmetric in the roots, so it is fixed by the Galois group and \(D \in F\). By Corollary 31 it is a polynomial in the coefficients of \(f\).</li>
<li>\(\sqrt D = \prod_{i \lt j}(\alpha_i - \alpha_j)\) always lies in the splitting field of \(f\).</li>
</ul>
<p>Over \(\Q\) or a finite field (any perfect field) the splitting field of an arbitrary polynomial is the splitting field of the product of its distinct irreducible factors, which is separable. So for Galois groups one may always assume \(f\) is separable.</p>` },
    { k: 'prop', n: 'Proposition 34', t: String.raw`The Galois group lies in \(A_n\) exactly when \(D\) is a square`, h: String.raw`
<p>Let \(f(x) \in F[x]\) be separable, \(\ch(F) \ne 2\), and view its Galois group as a subgroup of \(S_n\) by ordering the roots. The Galois group of \(f(x)\) is a subgroup of \(A_n\) if and only if the discriminant \(D \in F\) is the square of an element of \(F\).</p>`, pl: 'Proof', p: String.raw`
<p>By Proposition 33, the Galois group is contained in \(A_n\) if and only if every element of it fixes \(\sqrt D = \prod_{i \lt j}(\alpha_i - \alpha_j)\). By the Fundamental Theorem of Galois Theory this happens if and only if \(\sqrt D \in F\).</p>
<p>This, together with the fact that \(D = 0\) detects multiple roots, is why \(D\) is called the discriminant.</p>` },
    { k: 'ex', t: 'Polynomials of degree 2', h: String.raw`
<p>For \(x^2 + ax + b\) with roots \(\alpha, \beta\): \(D = (\alpha - \beta)^2 = s_1^2 - 4s_2 = a^2 - 4b\). The polynomial is separable if and only if \(a^2 - 4b \ne 0\). Its Galois group is a subgroup of \(S_2\); it is trivial (that is, \(A_2\)) if and only if \(a^2 - 4b\) is a square in \(F\), in which case the polynomial is reducible. Otherwise the polynomial is irreducible, the splitting field is \(F(\sqrt D)\), and the group is \(\Z/2\Z\).</p>` },
    { k: 'ex', t: 'The discriminant of a cubic', h: String.raw`
<p>For \(f(x) = x^3 + ax^2 + bx + c\), the substitution \(x = y - a/3\) gives</p>
\[ g(y) = y^3 + py + q, \qquad p = \tfrac13(3b - a^2), \qquad q = \tfrac1{27}(2a^3 - 9ab + 27c). \]
<p>The roots of \(f\) and \(g\) differ by the constant \(a/3 \in F\), so the two polynomials have the same splitting field and the same discriminant:</p>
\[ D = -4p^3 - 27q^2 = a^2b^2 - 4b^3 - 4a^3c - 27c^2 + 18abc . \]`, pl: 'Proof', p: String.raw`
<p>Let \(\alpha, \beta, \gamma\) be the roots of \(g\). Differentiating \(g(y) = (y - \alpha)(y - \beta)(y - \gamma)\) gives \(g'(\alpha) = (\alpha - \beta)(\alpha - \gamma)\), \(g'(\beta) = (\beta - \alpha)(\beta - \gamma)\), \(g'(\gamma) = (\gamma - \alpha)(\gamma - \beta)\), so \(D = -g'(\alpha)g'(\beta)g'(\gamma)\). Since \(g'(y) = 3y^2 + p\),</p>
\[ -D = 27\alpha^2\beta^2\gamma^2 + 9p(\alpha^2\beta^2 + \alpha^2\gamma^2 + \beta^2\gamma^2) + 3p^2(\alpha^2 + \beta^2 + \gamma^2) + p^3 . \]
<p>Here \(s_1 = 0\), \(s_2 = p\), \(s_3 = -q\), so by the examples above \(\alpha^2 + \beta^2 + \gamma^2 = -2p\) and \(\alpha^2\beta^2 + \alpha^2\gamma^2 + \beta^2\gamma^2 = p^2\). Hence \(-D = 27q^2 + 9p^3 - 6p^3 + p^3 = 27q^2 + 4p^3\). Substituting the formulas for \(p, q\) gives the expression in \(a, b, c\).</p>` },
    { k: 'thm', t: 'Galois group of a cubic', h: String.raw`
<p>Let \(f(x) \in F[x]\) be a separable cubic, \(\ch(F) \ne 2\), with discriminant \(D\). (The book states this as an unnumbered summary.)</p>
<ol type="a">
<li>If \(f\) is reducible, it splits either into three linear factors, and the Galois group is trivial, or into a linear factor and an irreducible quadratic, and the Galois group has order \(2\).</li>
<li>If \(f\) is irreducible, the Galois group is \(A_3\) (cyclic of order \(3\)) if \(D\) is a square in \(F\), and \(S_3\) otherwise.</li>
</ol>
<p>If \(D\) is a square, the splitting field is \(F(\theta)\) for any single root \(\theta\), of degree \(3\). If not, the splitting field is \(F(\theta, \sqrt D)\), of degree \(6\). In both cases the splitting field of an irreducible cubic is obtained by adjoining \(\sqrt D\) and one root.</p>`, pl: 'Proof', p: String.raw`
<p>Part (a) is clear. For (b), a root generates an extension of degree \(3\), so \(3\) divides the order of the Galois group, which is a subgroup of \(S_3\): it is \(A_3\) or \(S_3\). By Proposition 34 it is \(A_3\) exactly when \(D\) is a square.</p>
<p>If the group is \(A_3\), the splitting field has degree \(3\) and so equals \(F(\theta)\). If the group is \(S_3\), the splitting field has degree \(6\) and contains \(F(\theta, \sqrt D)\), which has degree \(6\) because \(\sqrt D \notin F\) generates a quadratic extension and \(\theta\) a cubic one. Generators of the group: \(\sigma\) taking \(\theta\) to another root and fixing \(\sqrt D\), and \(\tau\) taking \(\sqrt D\) to \(-\sqrt D\) and fixing \(\theta\).</p>` },
    { k: 'note', t: 'Quartics: reduction and the reducible cases', h: String.raw`
<p>For \(f(x) = x^4 + ax^3 + bx^2 + cx + d\), the substitution \(x = y - a/4\) gives \(g(y) = y^4 + py^2 + qy + r\) with</p>
\[ p = \tfrac18(-3a^2 + 8b), \qquad q = \tfrac18(a^3 - 4ab + 8c), \qquad r = \tfrac1{256}(-3a^4 + 16a^2b - 64ac + 256d). \]
<p>Let \(G\) be the Galois group. If \(g\) splits into a linear factor and a cubic, \(G\) is the Galois group of the cubic. If \(g\) splits into two irreducible quadratics with discriminants \(D_1, D_2\), the splitting field is \(F(\sqrt{D_1}, \sqrt{D_2})\): if \(D_1\) and \(D_2\) do not differ by a square factor this is biquadratic and \(G\) is a Klein four-group; if \(D_1\) is a square times \(D_2\) it is quadratic and \(G \cong \Z/2\Z\).</p>` },
    { k: 'note', t: String.raw`The transitive subgroups of \(S_4\)`, h: String.raw`
<p>If \(g\) is irreducible, \(G\) is a transitive subgroup of \(S_4\). The only ones are</p>
<ul>
<li>\(S_4\) and \(A_4\);</li>
<li>\(D_8 = \{1, (1\,3\,2\,4), (1\,2)(3\,4), (1\,4\,2\,3), (1\,3)(2\,4), (1\,4)(2\,3), (1\,2), (3\,4)\}\) and its conjugates (the Sylow \(2\)-subgroups of \(S_4\); three conjugate subgroups);</li>
<li>\(V = \{1, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}\), the Klein four-subgroup that is normal in \(S_4\);</li>
<li>\(C = \{1, (1\,2\,3\,4), (1\,3)(2\,4), (1\,4\,3\,2)\}\) and its conjugates (cyclic of order \(4\); three conjugate subgroups).</li>
</ul>` },
    { k: 'def', t: 'Resolvent cubic of a quartic', h: String.raw`
<p>Let \(\alpha_1, \alpha_2, \alpha_3, \alpha_4\) be the roots of \(g(y) = y^4 + py^2 + qy + r\) and set</p>
\[ \theta_1 = (\alpha_1 + \alpha_2)(\alpha_3 + \alpha_4), \qquad \theta_2 = (\alpha_1 + \alpha_3)(\alpha_2 + \alpha_4), \qquad \theta_3 = (\alpha_1 + \alpha_4)(\alpha_2 + \alpha_3). \]
<p>\(S_4\) permutes \(\theta_1, \theta_2, \theta_3\). The stabilizer of \(\theta_1\) in \(S_4\) is the dihedral group \(D_8\) listed above, the stabilizers of \(\theta_2, \theta_3\) are its conjugates, and the subgroup fixing all three is their intersection \(V\). The elementary symmetric functions of the \(\theta_i\) are \(2p\), \(p^2 - 4r\), \(-q^2\), so the \(\theta_i\) are the roots of the <b>resolvent cubic</b></p>
\[ h(x) = x^3 - 2px^2 + (p^2 - 4r)x + q^2 \in F[x]. \]
<p>Since \(\theta_1 - \theta_2 = -(\alpha_1 - \alpha_4)(\alpha_2 - \alpha_3)\), \(\theta_1 - \theta_3 = -(\alpha_1 - \alpha_3)(\alpha_2 - \alpha_4)\), \(\theta_2 - \theta_3 = -(\alpha_1 - \alpha_2)(\alpha_3 - \alpha_4)\), the resolvent cubic has the <em>same discriminant</em> as \(g\) (and as \(f\)). The splitting field of \(h\) is a subfield of the splitting field of \(g\), so the Galois group of \(h\) is a quotient of \(G\).</p>` },
    { k: 'ex', t: 'The discriminant of a quartic', h: String.raw`
<p>Applying the cubic formula to the resolvent cubic,</p>
\[ D = 16p^4r - 4p^3q^2 - 128p^2r^2 + 144pq^2r - 27q^4 + 256r^3, \]
<p>and in terms of the original coefficients</p>
\[ \begin{aligned} D = {} & -128b^2d^2 - 4a^3c^3 + 16b^4d - 4b^3c^2 - 27a^4d^2 + 18abc^3 \\ & + 144a^2bd^2 - 192acd^2 + a^2b^2c^2 - 4a^2b^3d - 6a^2c^2d \\ & + 144bc^2d + 256d^3 - 27c^4 - 80ab^2cd + 18a^3bcd . \end{aligned} \]` },
    { k: 'thm', t: 'Galois group of an irreducible quartic', h: String.raw`
<p>Let \(g(y) = y^4 + py^2 + qy + r\) be irreducible and separable over \(F\) (\(\ch(F) \ne 2, 3\)), with resolvent cubic \(h(x)\), discriminant \(D\) and Galois group \(G\). (The book states this as an unnumbered summary.)</p>
<ol type="a">
<li>If \(h\) is irreducible and \(D\) is not a square in \(F\), then \(G = S_4\).</li>
<li>If \(h\) is irreducible and \(D\) is a square in \(F\), then \(G = A_4\).</li>
</ol>
<p>If \(h\) is reducible:</p>
<ul>
<li>(c1) if \(h\) has three roots in \(F\), then \(G = V\);</li>
<li>(c2) if \(h\) splits into a linear factor and an irreducible quadratic, then \(G = D_8\) if \(g\) is irreducible over \(F(\sqrt D)\), and \(G = C\) (cyclic of order \(4\)) if \(g\) is reducible over \(F(\sqrt D)\).</li>
</ul>
<p>Over \(\Q\), the group cannot be cyclic of order \(4\) if \(D\) is not a sum of two squares, in particular if \(D \lt 0\) (exercises of the book).</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">(a)</span> \(G \not\le A_4\) by Proposition 34, and the Galois group of \(h\), a quotient of \(G\), is \(S_3\). So \(6\) divides \(|G|\). The only transitive subgroup of \(S_4\) not in \(A_4\) with order divisible by \(6\) is \(S_4\).</p>
<p><span class="step">(b)</span> \(G \le A_4\) and \(3\) divides \(|G|\) (the Galois group of \(h\) is \(A_3\)). The only such transitive subgroup is \(A_4\).</p>
<p><span class="step">(c1)</span> Every element of \(G\) fixes \(\theta_1, \theta_2, \theta_3 \in F\), so \(G \subseteq V\). A transitive group on four points has order at least \(4\), so \(G = V\).</p>
<p><span class="step">(c2)</span> Exactly one \(\theta_i\) is in \(F\), say \(\theta_1\). Then \(G\) fixes \(\theta_1\) but not \(\theta_2, \theta_3\): \(G \subseteq D_8\) and \(G \not\subseteq V\), so \(G = D_8\) or \(G = C\). The field \(F(\sqrt D)\) is the fixed field of \(G \cap A_4\). Now \(D_8 \cap A_4 = V\) is transitive on the roots, while \(C \cap A_4 = \{1, (1\,3)(2\,4)\}\) is not. So \(G = D_8\) if and only if the Galois group of \(g\) over \(F(\sqrt D)\) is transitive, that is, if and only if \(g\) is irreducible over \(F(\sqrt D)\).</p>` },
    { k: 'note', t: 'Two facts about the real and complex numbers', h: String.raw`
<p>(a) Every polynomial with real coefficients of odd degree has a root in \(\R\). Equivalently, there are no nontrivial finite extensions of \(\R\) of odd degree.</p>
<p>(b) Quadratic polynomials with coefficients in \(\C\) have roots in \(\C\). Equivalently, there are no quadratic extensions of \(\C\).</p>`, pl: 'Proof', p: String.raw`
<p>(a) A monic real polynomial of odd degree is negative for large negative \(x\) and positive for large positive \(x\), so by the Intermediate Value Theorem it has a real root. A finite extension of \(\R\) is simple; if its degree is odd, the minimal polynomial of a primitive element is irreducible of odd degree with a real root, so has degree \(1\).</p>
<p>(b) By the quadratic formula it suffices that every \(\alpha \in \C\) has a square root in \(\C\). Write \(\alpha = re^{i\theta}\) with \(r \ge 0\); then \(\sqrt r\, e^{i\theta/2}\) is a square root. Explicitly, for \(\alpha = a + bi\) take real \(c, d\) with \(c^2 = \tfrac12\big(a + \sqrt{a^2 + b^2}\big)\), \(d^2 = \tfrac12\big({-a} + \sqrt{a^2 + b^2}\big)\) and signs chosen so that \(cd\) has the sign of \(b\); then \((c + di)^2 = a + bi\).</p>` },
    { k: 'thm', n: 'Theorem 35', t: 'Fundamental Theorem of Algebra', h: String.raw`
<p>Every polynomial \(f(x) \in \C[x]\) of degree \(n\) has precisely \(n\) roots in \(\C\) (counted with multiplicity). Equivalently, \(\C\) is algebraically closed.</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Reduction to real coefficients.</span> It suffices to show every \(f \in \C[x]\) has a root in \(\C\). If \(f\) has no root, neither does its complex conjugate \(\bar f\), and \(f\bar f\) has real coefficients. So it suffices to treat \(f \in \R[x]\).</p>
<p><span class="step">Proof I (Laplace): induction on the power of 2 in the degree.</span> Write \(n = 2^k m\) with \(m\) odd. If \(k = 0\), fact (a) gives a real root. If \(k \ge 1\), let \(\alpha_1, \dots, \alpha_n\) be the roots in a splitting field and, for \(t \in \R\), let \(L_t = \prod_{i \lt j} [x - (\alpha_i + \alpha_j + t\alpha_i\alpha_j)]\). Its coefficients are fixed by the Galois group, so \(L_t \in \R[x]\), and its degree \(n(n-1)/2 = 2^{k-1}m'\) with \(m'\) odd has a smaller power of \(2\). By induction \(L_t\) has a root in \(\C\). There are infinitely many \(t\) and finitely many pairs, so for one pair \(i, j\) and two values \(s \ne t\) both \(\alpha_i + \alpha_j + s\alpha_i\alpha_j\) and \(\alpha_i + \alpha_j + t\alpha_i\alpha_j\) lie in \(\C\). Then \(\alpha_i + \alpha_j \in \C\) and \(\alpha_i\alpha_j \in \C\), so \(\alpha_i, \alpha_j\) are roots of a quadratic over \(\C\) and lie in \(\C\) by fact (b).</p>
<p><span class="step">Proof II (Artin): Sylow.</span> Let \(K\) be the splitting field of \(f\) over \(\R\); then \(K(i)/\R\) is Galois with group \(G\). Let \(P_2\) be a Sylow \(2\)-subgroup. Its fixed field has odd degree \(|G : P_2|\) over \(\R\), so by (a) it is \(\R\) and \(G = P_2\) is a \(2\)-group. Hence \(\Gal(K(i)/\C)\) is a \(2\)-group. A \(2\)-group has subgroups of every order dividing its order; if this group were nontrivial, a subgroup of index \(2\) would give a quadratic extension of \(\C\), contradicting (b). So \(K(i) = \C\).</p>` },
    { k: 'rem', t: 'History of the proofs', h: String.raw`
<p>The Fundamental Theorem of Algebra was first rigorously proved by Gauss in 1816 (his 1798 dissertation used geometric considerations needing topological justification). The first proof above is essentially Laplace's of 1795, which was not accepted at the time because it assumed a splitting field exists. The second is a simplification due to Artin.</p>` }
  ]);
})();
