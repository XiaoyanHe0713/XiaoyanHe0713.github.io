/* §1.3 Symmetric Groups */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c1', {
    id: 's1-3', num: '1.3', title: 'Symmetric Groups', page: 29,
    blurb: 'All permutations of a set, cycle notation as a normal form, multiplying right to left, and orders as least common multiples.',
    html: String.raw`
<p class="lede">\(S_\Omega\) is the group of all permutations of a set \(\Omega\): every rearrangement of the points that can be undone. Cycle notation is its working language. Written in disjoint cycles, a permutation shows at a glance where each point goes, what its inverse is, and what its order is.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: follow one point until it comes home">
<p>Picture \(n\) numbered chairs and a rule \(\sigma\) telling whoever sits in chair \(a\) to move to chair \(\sigma(a)\). Because \(\sigma\) is a bijection, nobody collides and every chair is refilled. Now watch one person: \(a \to \sigma(a) \to \sigma^2(a) \to \cdots\). There are finitely many chairs, so the trail must repeat, and the first chair to be revisited is the starting chair \(a\). The trail is a closed loop, a <b>cycle</b>.</p>
<p>Pick someone who is not on that loop and repeat. The chairs fall apart into separate loops, like several carousels turning side by side, and \(\sigma\) is "advance every carousel by one seat". That list of loops is the cycle decomposition of \(\sigma\).</p>
</div>
<div class="idea" data-label="Why the trail returns to its start and not to the middle">
<p>Suppose the first repeat were \(\sigma^i(a) = \sigma^j(a)\) with \(0 \lt i \lt j\). Apply \(\sigma^{-1}\) to both sides \(i\) times: \(a = \sigma^{j-i}(a)\), a return to \(a\) at the earlier step \(j - i\). So the first repeat is at \(a\) itself. A tail leading into a loop would need two different chairs feeding the same chair, and injectivity forbids exactly that.</p>
</div>

<h2>The group of all permutations</h2>
<div class="def" data-label="Definition: symmetric group">
<p>Let \(\Omega\) be a nonempty set. \(S_\Omega\) is the set of all bijections from \(\Omega\) to itself, the <b>permutations</b> of \(\Omega\). It is a group under composition, \((\sigma \circ \tau)(a) = \sigma(\tau(a))\), called the <b>symmetric group on \(\Omega\)</b>: the identity is the map \(1(a) = a\), and the inverse of \(\sigma\) is the inverse function \(\sigma^{-1}\). When \(\Omega = \{1, 2, \dots, n\}\) the group is written \(S_n\), the <b>symmetric group of degree \(n\)</b>, and \(|S_n| = n!\).</p>
</div>
<div class="idea" data-label="Why n!, and three numbers not to confuse">
<p>Build a permutation one value at a time: \(\sigma(1)\) can be any of \(n\) numbers, \(\sigma(2)\) any of the \(n - 1\) others, and so on down to a single choice for \(\sigma(n)\). An injective map from a finite set to itself is automatically surjective, so these \(n!\) maps are exactly the permutations.</p>
<p>The <b>degree</b> \(n\) counts the points being moved. The <b>order of the group</b> is \(n!\). The <b>order of an element</b> \(\sigma\) is how many times you must apply it before every point is home. In \(S_7\) these numbers are \(7\), \(5040\), and at most \(12\). And the elements of \(S_\Omega\) are the permutations, not the points of \(\Omega\).</p>
</div>

<h2>Cycle notation</h2>
<div class="def" data-label="Definition: cycle, cycle decomposition">
<p>For distinct \(a_1, \dots, a_m\), the <b>cycle</b> \((a_1\ a_2\ \dots\ a_m)\) is the permutation that sends \(a_i \mapsto a_{i+1}\) for \(1 \le i \le m - 1\), sends \(a_m \mapsto a_1\), and fixes every other number. Its <b>length</b> is \(m\), and a cycle of length \(t\) is a <b>\(t\)-cycle</b>. Two cycles are <b>disjoint</b> if they have no numbers in common. The <b>cycle decomposition</b> of \(\sigma \in S_n\) is the product of disjoint cycles obtained from \(\sigma\) by the algorithm below. By convention \(1\)-cycles are not written: a number that does not appear is fixed, and the identity is written \(1\).</p>
</div>
<div class="thm" data-label="Cycle Decomposition Algorithm">
<ol>
<li>To start a new cycle, take the smallest number \(a\) that has not yet appeared in a cycle (at the very beginning, \(a = 1\)) and open the cycle: \((a\).</li>
<li>Read off \(b = \sigma(a)\). If \(b = a\), close the cycle and return to step 1. Otherwise write \(b\) next to \(a\): \((a\ b\).</li>
<li>Read off \(c = \sigma(b)\). If \(c = a\), close the cycle and return to step 1. Otherwise write \(c\) next, and repeat this step with \(c\) in the role of \(b\) until the cycle closes.</li>
<li>Stop when every number from \(1\) to \(n\) has appeared. As a final step, remove all cycles of length \(1\).</li>
</ol>
</div>
<div class="eg" data-label="Example">
<p>Let \(\sigma \in S_7\) have the values \(\sigma(1) = 4\), \(\sigma(2) = 6\), \(\sigma(3) = 3\), \(\sigma(4) = 5\), \(\sigma(5) = 1\), \(\sigma(6) = 2\), \(\sigma(7) = 7\). Start at \(1\): \(1 \to 4 \to 5 \to 1\), which gives \((1\ 4\ 5)\). The smallest unused number is \(2\): \(2 \to 6 \to 2\), which gives \((2\ 6)\). Then \(3\) and \(7\) are fixed. So \(\sigma = (1\ 4\ 5)(2\ 6)(3)(7) = (1\ 4\ 5)(2\ 6)\).</p>
</div>
<div class="idea" data-label="When two cycle expressions are the same permutation">
<p>A loop has no first seat, so a cycle may be rotated: \((1\ 4\ 5) = (4\ 5\ 1) = (5\ 1\ 4)\). Separate carousels do not interact, so <b>disjoint cycles commute</b>: \((1\ 4\ 5)(2\ 6) = (2\ 6)(1\ 4\ 5)\). Up to these two freedoms the cycle decomposition is unique (the book proves this in Chapter 4), and that is what makes it a normal form: to decide whether two permutations are equal, put both in disjoint cycles and compare.</p>
<p>Reversing a cycle is not a rotation. It turns every arrow around, so it gives the inverse: \((1\ 4\ 5)^{-1} = (5\ 4\ 1) = (1\ 5\ 4)\).</p>
</div>

<h2>Products and orders</h2>
<div class="eg" data-label="Example: multiply from right to left">
<p>A product \(\sigma\tau\) means "\(\tau\) first, then \(\sigma\)". Take \(\sigma = (1\ 2\ 3)\) and \(\tau = (1\ 2)(3\ 4)\) and feed numbers in one at a time, starting a new trail from each output:</p>
<p>\(1 \xrightarrow{\tau} 2 \xrightarrow{\sigma} 3\), then \(3 \xrightarrow{\tau} 4 \xrightarrow{\sigma} 4\), then \(4 \xrightarrow{\tau} 3 \xrightarrow{\sigma} 1\), which closes \((1\ 3\ 4)\). Finally \(2 \xrightarrow{\tau} 1 \xrightarrow{\sigma} 2\) is fixed.</p>
<p>Hence \((1\ 2\ 3)(1\ 2)(3\ 4) = (1\ 3\ 4)\). Order matters: \((1\ 2)(1\ 3) = (1\ 3\ 2)\) but \((1\ 3)(1\ 2) = (1\ 2\ 3)\). So \(S_n\) is nonabelian for all \(n \ge 3\).</p>
</div>
<div class="thm" data-label="Inverses and orders read off from the cycle decomposition">
<p>The cycle decomposition of \(\sigma^{-1}\) is obtained by writing the numbers in each cycle of the cycle decomposition of \(\sigma\) in reverse order. The order of a permutation is the least common multiple of the lengths of the cycles in its cycle decomposition.</p>
</div>
<div class="idea" data-label="Why the order is the lcm">
<p>Disjoint cycles commute, so powers distribute over them: if \(\sigma = c_1 c_2 \cdots c_k\) with the \(c_i\) disjoint, then \(\sigma^N = c_1^N c_2^N \cdots c_k^N\), and the factors move disjoint sets of numbers. So \(\sigma^N = 1\) exactly when every \(c_i^N = 1\). A carousel with \(m\) seats is back in place exactly when \(N\) is a multiple of \(m\). All the carousels are home together for the first time when \(N = \lcm(m_1, \dots, m_k)\). For \(\sigma = (1\ 4\ 5)(2\ 6)\) the order is \(\lcm(3, 2) = 6\).</p>
</div>
<div class="warn" data-label="Pitfall: two reading directions, and the lcm needs disjoint cycles">
<p>Inside one cycle you read from left to right: in \((1\ 4\ 5)\), \(1\) goes to \(4\). Between the factors of a product you work from right to left. Mixing the two up is the most common error in \(S_n\).</p>
<p>The lcm rule applies only to <em>disjoint</em> cycles. \((1\ 2)(1\ 3)\) is a product of two \(2\)-cycles, but it equals \((1\ 3\ 2)\) and has order \(3\), not \(2\). Convert to disjoint cycles first.</p>
</div>

<h2>See it</h2>
<p>Enter two permutations and follow one number down through the two layers of arrows: \(\tau\) first, then \(\sigma\). The readout lists both \(\sigma\tau\) and \(\tau\sigma\). They differ for \((1\ 2)\) and \((1\ 3)\), and they agree whenever the two inputs are disjoint cycles.</p>
<div class="demo" data-demo="perm"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Compute \((1\ 2\ 3\ 4)(2\ 4\ 5)\) in \(S_5\) and find its order.</summary><div class="sol">
<p>Apply \((2\ 4\ 5)\) first. \(1 \to 1 \to 2\) and \(2 \to 4 \to 1\), closing \((1\ 2)\). Then \(3 \to 3 \to 4\), \(4 \to 5 \to 5\), \(5 \to 2 \to 3\), closing \((3\ 4\ 5)\). The product is \((1\ 2)(3\ 4\ 5)\), of order \(\lcm(2, 3) = 6\). Neither factor has order \(6\); the product of a \(4\)-cycle and a \(3\)-cycle that overlap can be anything.</p>
</div></details>
<details class="ex"><summary>Is \((1\ 2\ 3)\) equal to \((3\ 1\ 2)\)? To \((1\ 3\ 2)\)?</summary><div class="sol">
<p>\((3\ 1\ 2)\) is the same cycle started at a different seat: \(3 \to 1 \to 2 \to 3\). So yes. \((1\ 3\ 2)\) sends \(1\) to \(3\) while \((1\ 2\ 3)\) sends \(1\) to \(2\), so no; it is the reverse loop, the inverse of \((1\ 2\ 3)\).</p>
</div></details>
<details class="ex"><summary>What is the order of \((1\ 2)(2\ 3)(3\ 4)\)?</summary><div class="sol">
<p>The three \(2\)-cycles are not disjoint, so do not answer \(2\). Multiply: \(1 \to 1 \to 1 \to 2\), \(2 \to 2 \to 3 \to 3\), \(3 \to 4 \to 4 \to 4\), \(4 \to 3 \to 2 \to 1\). The product is the \(4\)-cycle \((1\ 2\ 3\ 4)\), of order \(4\).</p>
</div></details>
<details class="ex"><summary>What is the largest order of an element of \(S_7\)?</summary><div class="sol">
<p>The order depends only on the cycle lengths, which are positive integers adding up to at most \(7\). Lengths \(3\) and \(4\) give \(\lcm(3, 4) = 12\), for example \((1\ 2\ 3)(4\ 5\ 6\ 7)\). The other candidates are smaller: \(7\) gives \(7\), \(5 + 2\) gives \(10\), \(6\) gives \(6\), \(3 + 2 + 2\) gives \(6\). So the answer is \(12\), although \(|S_7| = 5040\).</p>
</div></details>
<details class="ex"><summary>How many \(3\)-cycles are there in \(S_4\)?</summary><div class="sol">
<p>Choose the three numbers that move: \(4\) ways. Three numbers can be arranged in a loop in \(2\) ways, \((a\ b\ c)\) and \((a\ c\ b)\), because the three rotations of each are the same cycle. So there are \(4 \cdot 2 = 8\) three-cycles.</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>A permutation is a set of disjoint loops; find them by following points. Multiply from right to left, tracing one number at a time. Invert by reversing each cycle. The order is the lcm of the cycle lengths, but only after the permutation is written in <em>disjoint</em> cycles.</p>
</div>`
  });

  DF.detail('s1-3', [
    { k: 'def', t: String.raw`Permutation; the symmetric group \(S_\Omega\)`, h: String.raw`
<p>Let \(\Omega\) be any nonempty set. \(S_\Omega\) denotes the set of all bijections from \(\Omega\) to itself, that is, the set of all <b>permutations</b> of \(\Omega\). Under function composition \(\circ\) it is a group, the <b>symmetric group on the set \(\Omega\)</b>.</p>
<p>The elements of \(S_\Omega\) are the permutations of \(\Omega\), not the elements of \(\Omega\) itself.</p>` },
    { k: 'fact', t: String.raw`\((S_\Omega, \circ)\) is a group`, h: String.raw`
<p>Composition is a binary operation on \(S_\Omega\), it is associative, the permutation \(1\) defined by \(1(a) = a\) for all \(a \in \Omega\) is an identity, and every \(\sigma \in S_\Omega\) has a 2-sided inverse \(\sigma^{-1} : \Omega \to \Omega\) with \(\sigma \circ \sigma^{-1} = \sigma^{-1} \circ \sigma = 1\).</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Closure.</span> If \(\sigma, \tau\) are bijections of \(\Omega\), so is \(\sigma \circ \tau\): from \(\sigma(\tau(a)) = \sigma(\tau(b))\), injectivity of \(\sigma\) and then of \(\tau\) gives \(a = b\); and any \(c\) equals \(\sigma(d)\) for some \(d\), which equals \(\tau(a)\) for some \(a\).</p>
<p><span class="step">Associativity.</span> Composition of functions is always associative: both \((\sigma\tau)\rho\) and \(\sigma(\tau\rho)\) send \(a\) to \(\sigma(\tau(\rho(a)))\).</p>
<p><span class="step">Identity and inverses.</span> The identity map composes trivially with any map. A bijection \(\sigma\) has an inverse function, which is again a bijection and satisfies \(\sigma \circ \sigma^{-1} = \sigma^{-1} \circ \sigma = 1\).</p>` },
    { k: 'def', t: String.raw`The symmetric group of degree \(n\), \(S_n\)`, h: String.raw`
<p>When \(\Omega = \{1, 2, 3, \dots, n\}\), the symmetric group on \(\Omega\) is denoted \(S_n\) and called the <b>symmetric group of degree \(n\)</b>.</p>
<p>The structure of \(S_\Omega\) depends only on the cardinality of \(\Omega\) (<a href="#s1-6">§1.6</a>), so if \(\Omega\) is any set with \(n\) elements, \(S_\Omega\) "looks like" \(S_n\).</p>` },
    { k: 'fact', t: String.raw`The order of \(S_n\)`, h: String.raw`
<p>\(|S_n| = n!\).</p>`, pl: 'Proof', p: String.raw`
<p>Because \(\{1, 2, \dots, n\}\) is finite, the permutations of it are precisely the injective functions from this set to itself, so count those. An injective function \(\sigma\) can send \(1\) to any of the \(n\) elements; then \(\sigma(2)\) can be any element except \(\sigma(1)\), which leaves \(n - 1\) choices; \(\sigma(3)\) can be any element except \(\sigma(1)\) and \(\sigma(2)\), which leaves \(n - 2\) choices; and so on. In total there are \(n(n-1)(n-2) \cdots 2 \cdot 1 = n!\) injective functions, hence \(n!\) permutations.</p>` },
    { k: 'def', t: 'Cycle; cycle decomposition; how to read it', h: String.raw`
<p>A <b>cycle</b> is a string of integers representing the element of \(S_n\) that cyclically permutes these integers and fixes all other integers. The cycle \((a_1\ a_2\ \dots\ a_m)\) is the permutation that sends \(a_i\) to \(a_{i+1}\) for \(1 \le i \le m - 1\) and sends \(a_m\) to \(a_1\). For example \((2\ 1\ 3)\) maps \(2\) to \(1\), \(1\) to \(3\) and \(3\) to \(2\).</p>
<p>For each \(\sigma \in S_n\) the numbers from \(1\) to \(n\) are rearranged and grouped into \(k\) cycles</p>
\[(a_1\ a_2\ \dots\ a_{m_1})(a_{m_1+1}\ a_{m_1+2}\ \dots\ a_{m_2}) \cdots (a_{m_{k-1}+1}\ a_{m_{k-1}+2}\ \dots\ a_{m_k}),\]
<p>and the product of all these cycles is called the <b>cycle decomposition</b> of \(\sigma\). To read \(\sigma(x)\) from it, locate \(x\). If \(x\) is not followed immediately by a right parenthesis, \(\sigma(x)\) is the integer immediately to the right of \(x\). If \(x\) is followed by a right parenthesis, \(\sigma(x)\) is the number at the start of the cycle that ends with \(x\).</p>` },
    { k: 'rem', t: 'Cycle Decomposition Algorithm', h: String.raw`
<p>To compute the cycle decomposition of \(\sigma \in S_n\):</p>
<ol>
<li>To start a new cycle, pick the smallest element of \(\{1, 2, \dots, n\}\) that has not yet appeared in a previous cycle; call it \(a\) (if you are just starting, \(a = 1\)). Begin the new cycle: \((a\).</li>
<li>Read off \(\sigma(a)\) and call it \(b\). If \(b = a\), close the cycle with a right parenthesis (without writing \(b\) down); this completes a cycle, so return to step 1. If \(b \ne a\), write \(b\) next to \(a\) in this cycle: \((a\ b\).</li>
<li>Read off \(\sigma(b)\) and call it \(c\). If \(c = a\), close the cycle with a right parenthesis and return to step 1. If \(c \ne a\), write \(c\) next to \(b\): \((a\ b\ c\). Repeat this step using \(c\) as the new value of \(b\) until the cycle closes.</li>
</ol>
<p>The process stops when all the numbers from \(\{1, 2, \dots, n\}\) have appeared in some cycle.</p>
<p><b>Final step.</b> Remove all cycles of length \(1\).</p>
<p>The book defers the proof that the algorithm works, and the full analysis of uniqueness, to Chapter 4.</p>`, pl: 'Proof idea', p: String.raw`
<p><span class="step">Each cycle closes at its starting point.</span> The values \(a, \sigma(a), \sigma^2(a), \dots\) lie in a finite set, so some value repeats. If \(\sigma^i(a) = \sigma^j(a)\) with \(0 \lt i \lt j\), applying \(\sigma^{-i}\) gives \(a = \sigma^{j-i}(a)\); so the first value to repeat is \(a\) itself, and the numbers written before that are distinct.</p>
<p><span class="step">Different cycles are disjoint.</span> If a number \(x\) lay on the trails of both \(a\) and \(a'\), then \(a' \) would be \(\sigma^k(a)\) for some \(k\), so \(a'\) would already have appeared in the cycle of \(a\) and could not have been chosen to start a new one.</p>
<p><span class="step">The product is \(\sigma\).</span> Each number \(x\) lies in exactly one cycle, that cycle sends \(x\) to \(\sigma(x)\), and the other cycles fix both \(x\) and \(\sigma(x)\).</p>
<p>In <a href="#s4-1">§4.1</a> the cycles reappear as the orbits of the subgroup generated by \(\sigma\) acting on \(\{1, \dots, n\}\), which also gives uniqueness.</p>` },
    { k: 'ex', t: String.raw`The book's example in \(S_{13}\)`, h: String.raw`
<p>Let \(n = 13\) and let \(\sigma \in S_{13}\) be defined by</p>
\[\begin{aligned}
& \sigma(1) = 12, \quad \sigma(2) = 13, \quad \sigma(3) = 3, \quad \sigma(4) = 1, \quad \sigma(5) = 11, \\
& \sigma(6) = 9, \quad \sigma(7) = 5, \quad \sigma(8) = 10, \quad \sigma(9) = 6, \quad \sigma(10) = 4, \\
& \sigma(11) = 7, \quad \sigma(12) = 8, \quad \sigma(13) = 2.
\end{aligned}\]
<p>Starting with \(1\): \(1 \to 12 \to 8 \to 10 \to 4 \to 1\). The algorithm gives</p>
\[\sigma = (1\ 12\ 8\ 10\ 4)(2\ 13)(3)(5\ 11\ 7)(6\ 9),\]
<p>a product of five pairwise disjoint cycles: a \(5\)-cycle, a \(2\)-cycle, a \(1\)-cycle, a \(3\)-cycle and another \(2\)-cycle. After the final step the cycle decomposition is</p>
\[\sigma = (1\ 12\ 8\ 10\ 4)(2\ 13)(5\ 11\ 7)(6\ 9).\]
<p>Its order is \(\lcm(5, 2, 3, 2) = 30\).</p>` },
    { k: 'def', t: String.raw`Length of a cycle; \(t\)-cycle; disjoint cycles`, h: String.raw`
<p>The <b>length</b> of a cycle is the number of integers that appear in it. A cycle of length \(t\) is called a <b>\(t\)-cycle</b>. Two cycles are called <b>disjoint</b> if they have no numbers in common.</p>` },
    { k: 'note', t: String.raw`Convention: \(1\)-cycles are not written`, h: String.raw`
<p>Cycles of length \(1\) are omitted. If an integer \(i\) does not appear in the cycle decomposition of a permutation \(\tau\), it is understood that \(\tau(i) = i\). The identity permutation of \(S_n\), whose cycle decomposition would be \((1)(2) \cdots (n)\), is written simply \(1\).</p>
<p>With this convention the cycle decomposition of an element \(\tau\) of \(S_n\) is also the cycle decomposition of the permutation in \(S_m\), \(m \ge n\), that acts as \(\tau\) on \(\{1, \dots, n\}\) and fixes each of \(n + 1, \dots, m\). For example \((1\ 2)\) interchanges \(1\) and \(2\) and fixes all larger integers, whether viewed in \(S_2\), \(S_3\) or \(S_4\).</p>` },
    { k: 'ex', t: String.raw`The six elements of \(S_3\)`, h: String.raw`
<div class="scroll-x"><table class="tbl">
<tr><th>Values of \(\sigma\)</th><th>Cycle decomposition</th></tr>
<tr><td>\(\sigma(1) = 1,\ \sigma(2) = 2,\ \sigma(3) = 3\)</td><td>\(1\)</td></tr>
<tr><td>\(\sigma(1) = 1,\ \sigma(2) = 3,\ \sigma(3) = 2\)</td><td>\((2\ 3)\)</td></tr>
<tr><td>\(\sigma(1) = 3,\ \sigma(2) = 2,\ \sigma(3) = 1\)</td><td>\((1\ 3)\)</td></tr>
<tr><td>\(\sigma(1) = 2,\ \sigma(2) = 1,\ \sigma(3) = 3\)</td><td>\((1\ 2)\)</td></tr>
<tr><td>\(\sigma(1) = 2,\ \sigma(2) = 3,\ \sigma(3) = 1\)</td><td>\((1\ 2\ 3)\)</td></tr>
<tr><td>\(\sigma(1) = 3,\ \sigma(2) = 1,\ \sigma(3) = 2\)</td><td>\((1\ 3\ 2)\)</td></tr>
</table></div>
<p>There are \(3! = 6\) permutations: the identity, three \(2\)-cycles and two \(3\)-cycles.</p>` },
    { k: 'fact', t: 'The inverse of a permutation in cycle notation', h: String.raw`
<p>For any \(\sigma \in S_n\), the cycle decomposition of \(\sigma^{-1}\) is obtained by writing the numbers in each cycle of the cycle decomposition of \(\sigma\) in reverse order. For example, if \(\sigma = (1\ 12\ 8\ 10\ 4)(2\ 13)(5\ 11\ 7)(6\ 9)\), then</p>
\[\sigma^{-1} = (4\ 10\ 8\ 12\ 1)(13\ 2)(7\ 11\ 5)(9\ 6).\]`, pl: 'Proof', p: String.raw`
<p>The reversed cycle \((a_m\ \dots\ a_2\ a_1)\) sends \(a_{i+1}\) to \(a_i\) and \(a_1\) to \(a_m\), so it turns around every arrow of \((a_1\ a_2\ \dots\ a_m)\). Let \(\rho\) be the product of the reversed cycles. Each number \(x\) lies in at most one cycle of \(\sigma\); if it does, \(\rho\) sends \(\sigma(x)\) back to \(x\), and if it does not, both \(\sigma\) and \(\rho\) fix \(x\). So \(\rho \circ \sigma = 1\), and therefore \(\rho = \sigma^{-1}\).</p>` },
    { k: 'ex', t: 'Products are computed from right to left', h: String.raw`
<p>In computing \(\sigma \circ \tau\) one reads the permutations from <em>right to left</em> and follows each element through the successive permutations. In the product \((1\ 2\ 3) \circ (1\ 2)(3\ 4)\):</p>
<ul>
<li>\(1\) is sent to \(2\) by the first permutation, then \(2\) is sent to \(3\) by the second, so the composite maps \(1\) to \(3\);</li>
<li>\(3\) is sent to \(4\), then \(4\) is fixed, so \(3\) maps to \(4\);</li>
<li>\(4\) is sent to \(3\), then \(3\) is sent to \(1\), completing the cycle \((1\ 3\ 4)\);</li>
<li>\(2\) is sent to \(1\), then \(1\) is sent to \(2\), so \(2\) is fixed.</li>
</ul>
<p>Hence \((1\ 2\ 3) \circ (1\ 2)(3\ 4) = (1\ 3\ 4)\). As further examples,</p>
\[(1\ 2) \circ (1\ 3) = (1\ 3\ 2) \qquad\text{and}\qquad (1\ 3) \circ (1\ 2) = (1\ 2\ 3).\]` },
    { k: 'fact', t: String.raw`\(S_n\) is non-abelian for \(n \ge 3\)`, h: String.raw`
<p>\(S_n\) is a non-abelian group for all \(n \ge 3\).</p>`, pl: 'Proof', p: String.raw`
<p>\((1\ 2)(1\ 3) = (1\ 3\ 2)\) sends \(1\) to \(3\), while \((1\ 3)(1\ 2) = (1\ 2\ 3)\) sends \(1\) to \(2\). The cycles \((1\ 2)\) and \((1\ 3)\) are elements of \(S_n\) for every \(n \ge 3\) (they fix \(4, \dots, n\)), and the two products still differ at \(1\). One pair of elements that do not commute is enough.</p>` },
    { k: 'fact', t: 'Disjoint cycles commute', h: String.raw`
<p>Disjoint cycles commute. Consequently, rearranging the cycles in any product of disjoint cycles (in particular, in a cycle decomposition) does not change the permutation.</p>`, pl: 'Proof', p: String.raw`
<p>Let \(\alpha\) and \(\beta\) be disjoint cycles and let \(a\) be any number. If \(a\) appears in \(\alpha\), then so does \(\alpha(a)\), and \(\beta\) fixes both; hence \(\alpha\beta(a) = \alpha(a) = \beta\alpha(a)\). If \(a\) appears in \(\beta\), the same argument with the roles exchanged applies. If \(a\) appears in neither, both products fix it. So \(\alpha\beta\) and \(\beta\alpha\) agree at every number.</p>` },
    { k: 'rem', t: 'The numbers within a cycle may be cyclically permuted', h: String.raw`
<p>Since \((a_1\ a_2\ \dots\ a_m)\) permutes \(\{a_1, \dots, a_m\}\) cyclically, the numbers in the cycle can be cyclically permuted without altering the permutation:</p>
\[\begin{aligned}
(a_1\ a_2\ \dots\ a_m) & = (a_2\ a_3\ \dots\ a_m\ a_1) = (a_3\ a_4\ \dots\ a_m\ a_1\ a_2) = \cdots \\
& = (a_m\ a_1\ a_2\ \dots\ a_{m-1}).
\end{aligned}\]
<p>For instance \((1\ 2) = (2\ 1)\) and \((1\ 2\ 3\ 4) = (3\ 4\ 1\ 2)\). By convention the smallest number appearing in the cycle is usually written first.</p>` },
    { k: 'fact', t: 'Uniqueness of the cycle decomposition', h: String.raw`
<p>A permutation can be written in many ways as an arbitrary product of cycles; for instance in \(S_3\),</p>
\[(1\ 2\ 3) = (1\ 2)(2\ 3) = (1\ 3)(1\ 3\ 2)(1\ 3).\]
<p>But the cycle decomposition of a permutation is the <em>unique</em> way of expressing it as a product of disjoint cycles, up to rearranging its cycles and cyclically permuting the numbers within each cycle. So reducing an arbitrary product of cycles to a product of disjoint cycles shows at a glance whether two permutations are the same.</p>`, pl: 'Proof', p: String.raw`
<p>The book does not prove this here; it is proved in Chapter 4 (<a href="#s4-1">§4.1</a>). The reason: in any expression of \(\sigma\) as a product of disjoint cycles, the cycle containing \(a\) must be \((a\ \sigma(a)\ \sigma^2(a)\ \dots)\), because the other cycles fix every number in it. So the cycles are forced by \(\sigma\); only the order of the cycles and the starting point of each are free.</p>` },
    { k: 'fact', t: 'The order of a permutation', h: String.raw`
<p>The order of a permutation is the l.c.m. of the lengths of the cycles in its cycle decomposition.</p>
<p>The book states this and leaves the proof as an exercise.</p>`, pl: 'Proof', p: String.raw`
<p>Let \(\sigma = c_1 c_2 \cdots c_k\) be the cycle decomposition, with \(c_i\) of length \(m_i\). Disjoint cycles commute, so \(\sigma^N = c_1^N c_2^N \cdots c_k^N\) for every \(N \ge 1\). If \(a\) appears in \(c_i\), the other cycles fix \(a\) and every power \(c_i^t(a)\), so \(\sigma^N(a) = c_i^N(a)\). Hence \(\sigma^N = 1\) if and only if \(c_i^N = 1\) for every \(i\).</p>
<p>An \(m\)-cycle \(c = (a_1\ \dots\ a_m)\) sends \(a_j\) to \(a_{j+N}\) under \(c^N\) (indices mod \(m\)), so \(c^N = 1\) if and only if \(m \mid N\). Therefore \(\sigma^N = 1\) if and only if every \(m_i\) divides \(N\), and the smallest such positive \(N\) is \(\lcm(m_1, \dots, m_k)\).</p>` }
  ]);
})();
