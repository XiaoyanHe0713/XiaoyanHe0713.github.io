/* §1.1 Basic Axioms and Examples */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c1', {
    id: 's1-1', num: '1.1', title: 'Basic Axioms and Examples', page: 16,
    blurb: 'Binary operations, the three group axioms, what follows from them at once, and the order of an element.',
    html: String.raw`
<p class="lede">A group is a set with one operation that is associative, has a do-nothing element, and lets every element be undone. Those three demands are weak enough to hold for numbers, symmetries, permutations and matrices alike, and strong enough that equations can always be solved.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: a group is a collection of reversible moves">
<p>Think of each element as a <b>move</b> you can perform: rotate a square by a quarter turn, shuffle a deck in a fixed way, add \(3\) to every integer. The operation is "do one move, then another."</p>
<ul>
<li><b>Closure</b> (built into the words "binary operation"): doing two moves in a row is again one of the moves.</li>
<li><b>Associativity:</b> a string of moves \(a\,b\,c\) means one thing. You never need brackets, only the left-to-right order.</li>
<li><b>Identity:</b> doing nothing counts as a move.</li>
<li><b>Inverses:</b> every move can be undone by another move in the collection.</li>
</ul>
<p>What is <em>not</em> demanded is commutativity. Putting on socks and then shoes is not the same as shoes and then socks, and most interesting groups behave that way.</p>
</div>

<h2>Binary operations and the axioms</h2>
<div class="def" data-label="Definition: binary operation">
<p>A <b>binary operation</b> \(\star\) on a set \(G\) is a function \(\star : G \times G \to G\); write \(a \star b\) for \(\star(a, b)\). It is <b>associative</b> if \(a \star (b \star c) = (a \star b) \star c\) for all \(a, b, c \in G\). Elements \(a, b\) <b>commute</b> if \(a \star b = b \star a\), and \(\star\) is <b>commutative</b> if this holds for all \(a, b\).</p>
</div>
<div class="eg" data-label="Examples to test the words on">
<p>Addition and multiplication are commutative, associative binary operations on \(\Z, \Q, \R, \C\). Subtraction on \(\Z\) is a binary operation that is neither: \((5 - 3) - 1 \ne 5 - (3 - 1)\). Subtraction is not a binary operation on \(\Z^+\) at all, since \(1 - 2 \notin \Z^+\). The cross product on \(\R^3\) is a binary operation that is not associative.</p>
</div>
<div class="def" data-label="Definition: group">
<p>A <b>group</b> is an ordered pair \((G, \star)\), where \(G\) is a set and \(\star\) is a binary operation on \(G\), such that</p>
<ol>
<li>\((a \star b) \star c = a \star (b \star c)\) for all \(a, b, c \in G\);</li>
<li>there is an element \(e \in G\), an <b>identity</b>, with \(a \star e = e \star a = a\) for all \(a \in G\);</li>
<li>for each \(a \in G\) there is an element \(a^{-1} \in G\), an <b>inverse</b> of \(a\), with \(a \star a^{-1} = a^{-1} \star a = e\).</li>
</ol>
<p>The group is <b>abelian</b> if \(a \star b = b \star a\) for all \(a, b \in G\). It is a <b>finite group</b> if \(G\) is a finite set.</p>
</div>
<div class="idea" data-label="How to read the quantifiers">
<p>Axiom 2 says <em>one</em> element \(e\) works for every \(a\). Axiom 3 says each \(a\) gets its <em>own</em> inverse. A group is the pair: the same set can be a group under one operation and fail under another. \((\Z, +)\) is a group, but \((\Z, \times)\) is not, because \(2\) has no multiplicative inverse in \(\Z\).</p>
</div>

<h2>The first examples</h2>
<div class="eg" data-label="Examples (the book's list)">
<ul>
<li>\(\Z, \Q, \R, \C\) under \(+\), with \(e = 0\) and \(a^{-1} = -a\).</li>
<li>\(\Q - \{0\}\), \(\R - \{0\}\), \(\C - \{0\}\), \(\Q^+\), \(\R^+\) under \(\times\), with \(e = 1\) and \(a^{-1} = 1/a\). But \(\Z - \{0\}\) under \(\times\) is not a group.</li>
<li>Any vector space under its addition.</li>
<li>\(\Z/n\Z\) under addition of residue classes, a group with \(n\) elements.</li>
<li>\((\Z/n\Z)^\times\), the residue classes \(\bar a\) with \(\gcd(a, n) = 1\), under multiplication.</li>
<li>If \((A, \star)\) and \((B, \diamond)\) are groups, the <b>direct product</b> \(A \times B\) with \((a_1, b_1)(a_2, b_2) = (a_1 \star a_2,\ b_1 \diamond b_2)\).</li>
</ul>
</div>
<div class="warn" data-label="Pitfall: two different groups live on the residues mod n">
<p>\(\Z/n\Z\) is a group under <em>addition</em>, with all \(n\) classes. Under <em>multiplication</em> only the classes prime to \(n\) have inverses, so the multiplicative group \((\Z/n\Z)^\times\) is smaller: \((\Z/12\Z)^\times = \{\bar 1, \bar 5, \bar 7, \overline{11}\}\). Always say which operation you mean.</p>
</div>

<h2>What the axioms force</h2>
<div class="thm" data-label="Propositions 1 and 2">
<p>In any group \(G\): the identity is unique; each element has a unique inverse; \((a^{-1})^{-1} = a\); \((ab)^{-1} = b^{-1}a^{-1}\); and a product \(a_1 a_2 \cdots a_n\) does not depend on how it is bracketed.</p>
<p>The equations \(ax = b\) and \(ya = b\) have unique solutions \(x = a^{-1}b\) and \(y = ba^{-1}\). In particular the <b>cancellation laws</b> hold: \(au = av\) implies \(u = v\), and \(ub = vb\) implies \(u = v\).</p>
</div>
<div class="idea" data-label="Why it is true, and how to remember it">
<p><b>Uniqueness by a shared expression.</b> If \(e\) and \(f\) are both identities, evaluate \(e \star f\) two ways: it is \(e\) because \(f\) is an identity, and \(f\) because \(e\) is. The same trick with \(b = b(ac) = (ba)c = c\) shows two inverses \(b, c\) of \(a\) agree.</p>
<p><b>Socks and shoes.</b> To undo "\(a\) then \(b\)" you undo \(b\) first. That is the whole content of \((ab)^{-1} = b^{-1}a^{-1}\), and the reason the order reverses.</p>
<p><b>Solving equations.</b> Multiply \(ax = b\) on the <em>left</em> by \(a^{-1}\). Because the group need not be abelian, the side matters: \(a^{-1}b\) and \(ba^{-1}\) are usually different elements.</p>
</div>
<div class="idea" data-label="Cancellation is why group tables are Latin squares">
<p>Fix \(a\). The map \(x \mapsto ax\) is injective by cancellation and surjective because \(ax = b\) can be solved. So the row of \(a\) in the multiplication table lists every element of \(G\) exactly once, and likewise each column. In the figure below, every row and every column is a rearrangement of the header row.</p>
</div>

<h2>Order of an element</h2>
<div class="def" data-label="Definition: order">
<p>For \(x \in G\), the <b>order</b> of \(x\) is the smallest positive integer \(n\) with \(x^n = 1\), written \(|x|\). If no positive power of \(x\) is the identity, \(x\) has <b>infinite order</b>.</p>
</div>
<div class="idea" data-label="Intuition">
<p>The order of \(x\) is how many times you must repeat the move \(x\) before everything is back where it started. A quarter turn has order \(4\). Adding \(1\) in \(\Z\) never returns, so it has infinite order. Do not confuse \(|x|\), the order of an element, with \(|G|\), the number of elements of the group; §2.3 shows they are related (\(|x|\) is the size of the subgroup \(x\) generates).</p>
</div>
<div class="eg" data-label="Examples">
<p>In \(\Z/9\Z\) (additive, so "powers" are multiples) the element \(\bar 6\) has order \(3\): \(\bar 6 \ne \bar 0\), \(\bar 6 + \bar 6 = \bar 3 \ne \bar 0\), \(\bar 6 + \bar 6 + \bar 6 = \overline{18} = \bar 0\). In \((\Z/7\Z)^\times\), the powers of \(\bar 2\) are \(\bar 2, \bar 4, \bar 1\), so \(|\bar 2| = 3\), while \(\bar 3\) has order \(6\). In \(\R - \{0\}\) under multiplication, \(-1\) has order \(2\) and every element other than \(\pm 1\) has infinite order.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="table"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Is \((\Z, \star)\) with \(a \star b = a + b + 1\) a group?</summary><div class="sol">
<p>Yes. It is associative: both bracketings of \(a \star b \star c\) give \(a + b + c + 2\). The identity is \(-1\), since \(a \star (-1) = a\). The inverse of \(a\) is \(-a - 2\), since \(a + (-a - 2) + 1 = -1\). The identity of a group does not have to be the element you would have guessed; it is whatever the operation says it is.</p>
</div></details>
<details class="ex"><summary>In a group, \(x^2 = 1\) for every \(x\). Why must the group be abelian?</summary><div class="sol">
<p>Every element is its own inverse. So \(ab = (ab)^{-1} = b^{-1}a^{-1} = ba\). The inverse-of-a-product rule does all the work.</p>
</div></details>
<details class="ex"><summary>Why can no element appear twice in a row of a group table?</summary><div class="sol">
<p>If \(ag_i = ag_j\), left cancellation gives \(g_i = g_j\). A table with a repeated entry in some row or column cannot be the table of a group. The converse is false: a Latin square need not be associative.</p>
</div></details>
<details class="ex"><summary>What is the order of \(\bar 5\) in \((\Z/12\Z)^\times\), and of \(\bar 5\) in \(\Z/12\Z\)?</summary><div class="sol">
<p>Multiplicatively \(\bar 5^2 = \overline{25} = \bar 1\), so the order is \(2\). Additively the multiples \(5, 10, 15 \equiv 3, \dots\) first reach \(\bar 0\) at \(12 \cdot 5\), so the order is \(12\). Same symbol, different groups, different orders.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>To show something is a group: name the set <em>and</em> the operation, check the operation lands back in the set, then associativity (usually inherited), identity, inverses. To work inside a group: you may cancel and solve equations, but only on a stated side, and \((ab)^{-1} = b^{-1}a^{-1}\).</p>
</div>`
  });

  DF.detail('s1-1', [
    { k: 'def', t: 'Binary operation; associative; commutative', h: String.raw`
<p>(1) A <b>binary operation</b> \(\star\) on a set \(G\) is a function \(\star : G \times G \to G\). For \(a, b \in G\) we write \(a \star b\) for \(\star(a, b)\).</p>
<p>(2) \(\star\) is <b>associative</b> if \(a \star (b \star c) = (a \star b) \star c\) for all \(a, b, c \in G\).</p>
<p>(3) Elements \(a, b \in G\) <b>commute</b> if \(a \star b = b \star a\). The operation \(\star\) (or \(G\)) is <b>commutative</b> if \(a \star b = b \star a\) for all \(a, b \in G\).</p>` },
    { k: 'def', t: 'Closed under an operation', h: String.raw`
<p>Suppose \(\star\) is a binary operation on \(G\) and \(H \subseteq G\). If the restriction of \(\star\) to \(H\) is a binary operation on \(H\), that is, \(a \star b \in H\) for all \(a, b \in H\), then \(H\) is <b>closed</b> under \(\star\). Associativity and commutativity pass from \(G\) to any closed subset automatically.</p>` },
    { k: 'def', t: 'Group; abelian group; finite group', h: String.raw`
<p>(1) A <b>group</b> is an ordered pair \((G, \star)\) where \(G\) is a set and \(\star\) is a binary operation on \(G\) satisfying:</p>
<ol>
<li>\((a \star b) \star c = a \star (b \star c)\) for all \(a, b, c \in G\) (associativity);</li>
<li>there exists \(e \in G\), called an <b>identity</b> of \(G\), such that \(a \star e = e \star a = a\) for all \(a \in G\);</li>
<li>for each \(a \in G\) there is an element \(a^{-1} \in G\), called an <b>inverse</b> of \(a\), such that \(a \star a^{-1} = a^{-1} \star a = e\).</li>
</ol>
<p>(2) The group is <b>abelian</b> (or commutative) if \(a \star b = b \star a\) for all \(a, b \in G\).</p>
<p>\(G\) is a <b>finite group</b> if \(G\) is a finite set. One usually says "\(G\) is a group under \(\star\)", or just "\(G\) is a group" when the operation is clear.</p>` },
    { k: 'ex', t: 'The standard examples', h: String.raw`
<p>(1) \(\Z, \Q, \R, \C\) are groups under \(+\) with \(e = 0\), \(a^{-1} = -a\).</p>
<p>(2) \(\Q - \{0\}, \R - \{0\}, \C - \{0\}, \Q^+, \R^+\) are groups under \(\times\) with \(e = 1\), \(a^{-1} = 1/a\). \(\Z - \{0\}\) is not a group under \(\times\): \(2\) has no inverse.</p>
<p>(3) A vector space \(V\) is an abelian group under vector addition.</p>
<p>(4) For \(n \in \Z^+\), \(\Z/n\Z\) is an abelian group under addition of residue classes, with identity \(\bar 0\) and \(\bar a^{-1} = \overline{-a}\).</p>
<p>(5) For \(n \in \Z^+\), \((\Z/n\Z)^\times\), the set of classes \(\bar a\) with a multiplicative inverse mod \(n\) (equivalently \(\gcd(a, n) = 1\)), is an abelian group under multiplication of residue classes.</p>
<p>(6) If \((A, \star)\) and \((B, \diamond)\) are groups, the <b>direct product</b> \(A \times B = \{(a, b) : a \in A, b \in B\}\) is a group under the componentwise operation \((a_1, b_1)(a_2, b_2) = (a_1 \star a_2, b_1 \diamond b_2)\).</p>` },
    { k: 'prop', n: 'Proposition 1', t: 'Uniqueness of identity and inverses; inverse of a product; generalized associativity', h: String.raw`
<p>If \(G\) is a group under the operation \(\star\), then</p>
<ol>
<li>the identity of \(G\) is unique;</li>
<li>for each \(a \in G\), \(a^{-1}\) is uniquely determined;</li>
<li>\((a^{-1})^{-1} = a\) for all \(a \in G\);</li>
<li>\((a \star b)^{-1} = b^{-1} \star a^{-1}\);</li>
<li>for any \(a_1, a_2, \dots, a_n \in G\) the value of \(a_1 \star a_2 \star \cdots \star a_n\) is independent of how the expression is bracketed (the <b>generalized associative law</b>).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p><span class="step">(1)</span> If \(f\) and \(g\) are both identities, then \(f \star g = f\) (because \(g\) is an identity) and \(f \star g = g\) (because \(f\) is an identity). So \(f = g\).</p>
<p><span class="step">(2)</span> Let \(b\) and \(c\) both be inverses of \(a\), and let \(e\) be the identity. Then \(c = c \star e = c \star (a \star b) = (c \star a) \star b = e \star b = b\).</p>
<p><span class="step">(3)</span> The defining equations \(a \star a^{-1} = a^{-1} \star a = e\), read with the roles exchanged, say that \(a\) is an inverse of \(a^{-1}\). By (2) it is the inverse.</p>
<p><span class="step">(4)</span> Let \(c = (a \star b)^{-1}\), so \((a \star b) \star c = e\). By associativity \(a \star (b \star c) = e\). Multiply on the left by \(a^{-1}\) to get \(b \star c = a^{-1}\), then on the left by \(b^{-1}\) to get \(c = b^{-1} \star a^{-1}\).</p>
<p><span class="step">(5)</span> Induction on \(n\). The cases \(n \le 3\) are trivial or the associative law itself. For larger \(n\), any bracketing splits the expression at its outermost operation into \((a_1 \star \cdots \star a_k) \star (a_{k+1} \star \cdots \star a_n)\), where each factor is well defined by induction. Using associativity one moves the split point one step at a time, so every bracketing equals the left-normed product \((\cdots((a_1 \star a_2) \star a_3) \cdots) \star a_n\).</p>` },
    { k: 'note', t: 'Multiplicative and additive notation', h: String.raw`
<p>For an abstract group the operation is written as juxtaposition \(ab\) and the identity as \(1\). For \(n \in \Z^+\), \(x^n = xx \cdots x\) (\(n\) factors), \(x^{-n} = (x^{-1})^n\) and \(x^0 = 1\). In an additive (abelian) group the operation is \(+\), the identity is \(0\), the inverse of \(a\) is \(-a\), and \(na = a + \cdots + a\) replaces \(a^n\).</p>` },
    { k: 'prop', n: 'Proposition 2', t: 'Equations have unique solutions; cancellation', h: String.raw`
<p>Let \(G\) be a group and \(a, b \in G\). The equations \(ax = b\) and \(ya = b\) have unique solutions for \(x, y \in G\). In particular the left and right cancellation laws hold in \(G\):</p>
<ol>
<li>if \(au = av\), then \(u = v\);</li>
<li>if \(ub = vb\), then \(u = v\).</li>
</ol>`, pl: 'Proof', p: String.raw`
<p>Multiplying \(ax = b\) on the left by \(a^{-1}\) shows any solution must be \(x = a^{-1}b\), and this element is a solution because \(a(a^{-1}b) = (aa^{-1})b = b\). Uniqueness of \(x\) rests on uniqueness of \(a^{-1}\). The equation \(ya = b\) is handled the same way on the right, giving \(y = ba^{-1}\). The cancellation laws are the uniqueness statements: \(u\) and \(v\) both solve \(ax = (au)\).</p>` },
    { k: 'rem', t: 'One-sided checks suffice', h: String.raw`
<p>If \(ab = e\) for some \(a, b \in G\), then \(b = a^{-1}\): one does not need to check \(ba = e\) separately. Likewise if \(ab = a\) then \(b\) is the identity. Both follow from cancellation, and both use that \(G\) is already known to be a group.</p>` },
    { k: 'def', t: 'Order of an element', h: String.raw`
<p>For a group \(G\) and \(x \in G\), the <b>order</b> of \(x\) is the smallest positive integer \(n\) such that \(x^n = 1\). It is denoted \(|x|\), and \(x\) is said to be of order \(n\). If no positive power of \(x\) is the identity, the order of \(x\) is defined to be infinity and \(x\) is said to be of <b>infinite order</b>.</p>` },
    { k: 'ex', t: 'Orders in familiar groups', h: String.raw`
<p>(1) \(|x| = 1\) if and only if \(x\) is the identity.</p>
<p>(2) In the additive groups \(\Z, \Q, \R, \C\) every nonzero element has infinite order.</p>
<p>(3) In \(\R - \{0\}\) or \(\Q - \{0\}\) under multiplication, \(-1\) has order \(2\) and all other nonidentity elements have infinite order.</p>
<p>(4) In \(\Z/9\Z\) the element \(\bar 6\) has order \(3\).</p>
<p>(5) In \((\Z/7\Z)^\times\) the powers of \(\bar 2\) are \(\bar 2, \bar 4, \bar 1\), so \(|\bar 2| = 3\). Similarly \(|\bar 3| = 6\).</p>` },
    { k: 'def', t: 'Multiplication table (group table)', h: String.raw`
<p>Let \(G = \{g_1, g_2, \dots, g_n\}\) be a finite group with \(g_1 = 1\). The <b>multiplication table</b> or <b>group table</b> of \(G\) is the \(n \times n\) matrix whose \(i, j\) entry is the group element \(g_i g_j\).</p>
<p>The table determines the group completely, but it hides the structure. Most of the book is about better descriptions: generators and relations, subgroups, quotients, actions.</p>` }
  ]);
})();
