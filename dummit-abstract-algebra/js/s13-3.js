/* §13.3 Classical Straightedge and Compass Constructions */
(function () {
  'use strict';
  const DF = window.DF;

  DF.section('c13', {
    id: 's13-3', num: '13.3', title: 'Classical Straightedge and Compass Constructions', page: 531,
    blurb: 'Constructible lengths have degree a power of 2 over Q, so the cube cannot be doubled, nor every angle trisected.',
    html: String.raw`
<p class="lede">For two thousand years nobody could double a cube, trisect an arbitrary angle or square a circle with straightedge and compass. The reason is a statement about degrees of field extensions: every length you can construct has degree a power of \(2\) over \(\Q\), and the lengths these problems ask for do not.</p>

<h2>The idea</h2>
<div class="idea" data-label="Intuition: the straightedge is linear, the compass is quadratic">
<p>Put coordinates on the plane. A line through two known points has an equation of degree \(1\). A circle with known center and radius has an equation of degree \(2\). Intersecting two lines means solving linear equations, which never leaves the field you are working in. Intersecting a line with a circle, or two circles, means solving one quadratic equation, which costs at most one square root.</p>
<p>So each step of a construction either stays in the current field of coordinates or passes to an extension of degree \(2\). A whole construction is a tower</p>
\[ \Q = F_0 \subseteq F_1 \subseteq \cdots \subseteq F_m \subseteq \R, \qquad [F_{i+1} : F_i] = 1 \text{ or } 2. \]
<p>The tower law does the rest: \([F_m : \Q]\) is a power of \(2\), and so is the degree of every number in \(F_m\). A number of degree \(3\) is out of reach, however clever the construction.</p>
</div>

<h2>What can be constructed</h2>
<div class="def" data-label="Definition: constructible number">
<p>Fix a segment of length \(1\). A length is constructible if it can be obtained from the unit length by finitely many operations of four types: (1) connecting two given points by a straight line; (2) finding the point of intersection of two straight lines; (3) drawing a circle with given center and radius; (4) finding the points of intersection of a straight line and a circle, or of two circles. The <b>constructible</b> real numbers are these lengths together with their negatives.</p>
</div>
<div class="eg" data-label="Constructions: field operations and square roots">
<p>Given lengths \(a\) and \(b\): laying segments end to end gives \(a \pm b\), and a pair of similar triangles made with a parallel line gives \(ab\) and \(a/b\) (if two sides of the small triangle are \(1\) and \(b\) and the side corresponding to \(1\) in the large one is \(a\), the remaining side is \(ab\)). So the constructible numbers form a <em>subfield</em> of \(\R\), and it contains \(\Q\).</p>
<p>Square roots are constructible too. Draw a circle on a diameter of length \(a + 1\) and erect the perpendicular at the point dividing the diameter into pieces \(a\) and \(1\). Its length up to the circle is \(\sqrt{a}\).</p>
</div>
<div class="idea" data-label="Why the semicircle gives a square root">
<p>An angle inscribed in a semicircle is a right angle. The perpendicular of height \(h\) cuts that right triangle into two smaller right triangles, with legs \(a, h\) and \(h, 1\), and they are similar: \(a/h = h/1\), so \(h^2 = a\). In coordinates: the circle with diameter from \((-a, 0)\) to \((1, 0)\) has center \(\left(\frac{1-a}{2}, 0\right)\) and radius \(\frac{1+a}{2}\), so above the origin its height satisfies \(h^2 = \left(\frac{1+a}{2}\right)^2 - \left(\frac{1-a}{2}\right)^2 = a\).</p>
</div>

<h2>Why nothing else can be constructed</h2>
<div class="thm" data-label="Proposition 23">
<p>If the element \(\alpha \in \R\) is obtained from a field \(F \subset \R\) by a series of compass and straightedge constructions, then \([F(\alpha) : F] = 2^k\) for some integer \(k \ge 0\).</p>
</div>
<div class="idea" data-label="Why it is true">
<p>Suppose all coordinates found so far lie in a field \(F\). A line through two such points is \(ax + by = c\) with \(a, b, c \in F\), and two such lines meet in a point with coordinates in \(F\). A circle is \((x - h)^2 + (y - k)^2 = r^2\) with \(h, k, r \in F\). Substituting the equation of a line into it gives a quadratic equation in \(x\) over \(F\), so the intersection points have coordinates in \(F(\sqrt{d})\) for some \(d \in F\). For two circles, subtracting the two equations cancels \(x^2 + y^2\) and leaves a <em>linear</em> equation, the line through the two intersection points; so two circles are no worse than a circle and a line.</p>
<p>Each step therefore multiplies the degree by \(1\) or \(2\), a finished construction lives in a field \(K\) with \([K : F] = 2^m\), and \([F(\alpha) : F]\) divides \(2^m\) by <a href="#s13-2/i-corollary-15">Corollary 15</a>.</p>
</div>
<div class="warn" data-label="Pitfall: a power-of-2 degree is necessary, not sufficient">
<p>Proposition 23 says a constructible number has degree \(2^k\). It does not say that every number of degree \(4\) is constructible. What characterizes constructible numbers is membership in a <em>tower</em> of quadratic extensions inside \(\R\), and a field of degree \(4\) need not contain an intermediate field of degree \(2\). Deciding when such a tower exists is a job for Galois theory (<a href="#c14">Chapter 14</a>).</p>
</div>

<h2>The three Greek problems</h2>
<div class="thm" data-label="Theorem 24">
<p>None of the classical Greek problems is possible with straightedge and compass: (I) doubling the cube, (II) trisecting an arbitrary angle, (III) squaring the circle.</p>
</div>
<div class="idea" data-label="Why: name the number, compute its degree">
<ul>
<li><b>Doubling the cube.</b> A cube with twice the volume of the unit cube has side \(\sqrt[3]{2}\), and \([\Q(\sqrt[3]{2}) : \Q] = 3\).</li>
<li><b>Trisecting an angle.</b> Constructing an angle \(\theta\) is the same as constructing \(\cos\theta\). The angle \(60^\circ\) is constructible, since \(\cos 60^\circ = \frac{1}{2}\). The triple angle formula \(\cos\theta = 4\cos^3(\theta/3) - 3\cos(\theta/3)\) with \(\theta = 60^\circ\) shows that \(\alpha = 2\cos 20^\circ\) satisfies \(\alpha^3 - 3\alpha - 1 = 0\). This cubic has no rational root (\(\pm 1\) fail), so it is irreducible and \([\Q(\alpha) : \Q] = 3\).</li>
<li><b>Squaring the circle.</b> A square with the area of the unit circle has side \(\sqrt{\pi}\). But \(\pi\) is transcendental (a hard theorem, assumed here), so \([\Q(\pi) : \Q]\) is not even finite.</li>
</ul>
<p>Neither \(3\) nor \(\infty\) is a power of \(2\).</p>
</div>
<div class="idea" data-label="What kind of proof this is">
<p>An impossibility proof needs an <em>invariant</em>: something every allowed move preserves and the target violates. Geometry offers no obvious candidate, which is why these problems stood open for so long. Algebra supplies one: the degree over \(\Q\) of the field of all coordinates constructed so far is always a power of \(2\). You do not examine constructions one at a time. You bound all of them at once.</p>
</div>
<div class="warn" data-label="Pitfall: the theorem is about every angle, and about these tools">
<p>Some angles can be trisected: \(90^\circ\) and \(180^\circ\), for example, because \(30^\circ\) and \(60^\circ\) are constructible. The theorem says that no procedure works for all angles, and proves it by exhibiting one angle, \(60^\circ\), whose third is not constructible. The tools matter as well. With a ruler carrying two marks one unit apart, Archimedes trisects any angle and Conway constructs \(\sqrt[3]{2}\): sliding a marked ruler into position solves cubic equations, which a compass cannot do.</p>
</div>
<div class="eg" data-label="Example: which whole-number angles are constructible">
<p>\(20^\circ\) is not constructible, so neither are \(1^\circ\) and \(2^\circ\) (adding copies would give \(20^\circ\)). On the other hand \(72^\circ\) (regular pentagon) and \(60^\circ\) are constructible, so \(72^\circ - 60^\circ = 12^\circ\) is, and bisecting twice gives \(3^\circ\). Hence an angle of a whole number of degrees is constructible exactly when it is a multiple of \(3^\circ\). Which regular \(n\)-gons are constructible is settled in <a href="#s14-5/i-proposition-29">§14.5</a>, where a figure tests each \(n\) up to \(100\).</p>
</div>

<h2>See it</h2>
<p>Change the length \(a\) and watch the perpendicular in the semicircle follow \(\sqrt{a}\). The figure also records the classical problems as degree computations.</p>
<div class="demo" data-demo="sqrt-construct"></div>

<h2>Check yourself</h2>
<details class="ex"><summary>Are \(\sqrt[4]{2}\) and \(\sqrt{1 + \sqrt{2}}\) constructible?</summary><div class="sol">
<p>Yes, both. \(\sqrt[4]{2} = \sqrt{\sqrt{2}}\) is obtained from \(1\) by two square roots, and \(\sqrt{1 + \sqrt{2}}\) by a square root, an addition and another square root. Each is at the top of an explicit tower of quadratic extensions inside \(\R\).</p>
</div></details>
<details class="ex"><summary>Can the angles \(15^\circ\) and \(40^\circ\) be constructed?</summary><div class="sol">
<p>\(15^\circ\) can: bisect \(60^\circ\) twice. Bisection is always possible, in line with \(\cos(\theta/2) = \sqrt{(1 + \cos\theta)/2}\), which needs only a square root. \(40^\circ\) cannot: if it could, so could \(60^\circ - 40^\circ = 20^\circ\). So a regular \(9\)-gon, whose central angle is \(40^\circ\), is not constructible.</p>
</div></details>
<details class="ex"><summary>The number \(\alpha = 2\cos(2\pi/7)\) is a root of \(x^3 + x^2 - 2x - 1\). Is the regular \(7\)-gon constructible?</summary><div class="sol">
<p>No. The only possible rational roots of the cubic are \(\pm 1\), and they give \(-1\) and \(1\), so it has no rational root and is irreducible over \(\Q\). Hence \([\Q(\alpha) : \Q] = 3\), which is not a power of \(2\), so \(\cos(2\pi/7)\) is not constructible. A constructible \(7\)-gon would make its central angle \(2\pi/7\), and so its cosine, constructible.</p>
</div></details>
<details class="ex"><summary>Doubling the cube is impossible. What about doubling the square?</summary><div class="sol">
<p>A square of twice the area of the unit square has side \(\sqrt{2}\), of degree \(2\) over \(\Q\), and it is constructible: it is the diagonal of the unit square. The only difference between the two problems is the degree of the number required, \(2\) against \(3\).</p>
</div></details>

<div class="pattern" data-label="Keep this">
<p>The constructible numbers are exactly those obtained from \(\Q\) by \(+, -, \times, \div\) and square roots of positive numbers. Each lies in a tower of quadratic extensions, so its degree over \(\Q\) is a power of \(2\). To prove a construction impossible: name the length it would produce, find its minimal polynomial, and check that the degree is not a power of \(2\).</p>
</div>`
  });

  DF.detail('s13-3', [
    { k: 'rem', t: 'The three classical Greek problems', h: String.raw`
<p>Using only a straightedge (an unmarked ruler) and a compass:</p>
<ol>
<li><b>Doubling the cube:</b> can one construct a cube with precisely twice the volume of a given cube?</li>
<li><b>Trisecting an angle:</b> can one trisect any given angle \(\theta\)?</li>
<li><b>Squaring the circle:</b> can one construct a square whose area is precisely the area of a given circle?</li>
</ol>
<p>All three are impossible (Theorem 24). The proofs translate the geometric operations into algebra.</p>` },
    { k: 'def', t: 'Constructible numbers; the four operations', h: String.raw`
<p>Fix a unit distance \(1\); any distance is then a real number \(a\), and with coordinate axes drawn, the point \((x, y)\) can be located if and only if the lengths \(x\) and \(y\) can be constructed. A real number is <b>constructible</b> if its absolute value is a length that can be constructed by straightedge and compass starting from the unit distance; so the constructible elements of \(\R\) are the constructible lengths together with their negatives.</p>
<p>A straightedge and compass construction is a finite series of operations of four types:</p>
<ol>
<li>connecting two given points by a straight line;</li>
<li>finding a point of intersection of two straight lines;</li>
<li>drawing a circle with given radius and center;</li>
<li>finding the point(s) of intersection of a straight line and a circle, or of two circles.</li>
</ol>` },
    { k: 'ex', t: String.raw`Constructing \(a \pm b\), \(ab\) and \(a/b\): the constructible numbers form a field`, h: String.raw`
<p>If lengths \(a\) and \(b\) are given, then \(a \pm b\), \(ab\) and \(a/b\) can be constructed. The first two are clear. For the product, take a triangle with sides \(1\) and \(b\) along two rays from a common vertex; the line parallel to its third side through the point at distance \(a\) on the first ray cuts the second ray at distance \(ab\), by similar triangles. For the quotient, start instead from a triangle with sides \(b\) and \(a\) along the two rays and draw the parallel through the point at distance \(1\) on the first ray; it cuts off \(a/b\).</p>
<p>Hence straightedge and compass constructions give all the operations of addition, subtraction, multiplication and division (by nonzero elements) in the reals: the collection of constructible elements is a <b>subfield</b> of \(\R\). From the length \(1\) one gets all of \(\Q\), and so all points of \(\R^2\) with rational coordinates.</p>` },
    { k: 'ex', t: String.raw`Constructing \(\sqrt{a}\)`, h: String.raw`
<p>If \(a\) is a constructible length, so is \(\sqrt{a}\): construct the circle with diameter \(1 + a\) and erect the perpendicular to the diameter at the point where the segments of length \(a\) and \(1\) meet. The length of this perpendicular, from the diameter to the circle, is \(\sqrt{a}\).</p>
<p>So the constructible elements form a field strictly larger than \(\Q\), closed under square roots of positive elements.</p>`, pl: 'Why the length is the square root', p: String.raw`
<p>Place the diameter on the \(x\)-axis from \((-a, 0)\) to \((1, 0)\), so the perpendicular is the \(y\)-axis. The circle has center \(\left(\frac{1 - a}{2}, 0\right)\) and radius \(\frac{1 + a}{2}\), so it meets the \(y\)-axis at height \(h\) with</p>
\[ h^2 = \left(\frac{1 + a}{2}\right)^2 - \left(\frac{1 - a}{2}\right)^2 = a. \]
<p>Geometrically: the triangle on the diameter with third vertex \((0, h)\) has a right angle there, and its altitude \(h\) is the geometric mean of the two segments \(a\) and \(1\) of the hypotenuse.</p>` },
    { k: 'prop', n: 'Proposition 23', t: 'Constructible numbers have degree a power of 2', h: String.raw`
<p>If the element \(\alpha \in \R\) is obtained from a field \(F \subset \R\) by a series of compass and straightedge constructions, then \([F(\alpha) : F] = 2^k\) for some integer \(k \ge 0\).</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">Step 1: lines.</span> The line through two points with coordinates in a field \(F\) has an equation \(ax + by - c = 0\) with \(a, b, c \in F\). Solving two such equations simultaneously gives a solution in \(F\). So straightedge constructions alone produce no points with coordinates outside \(F\).</p>
<p><span class="step">Step 2: a line and a circle.</span> A circle with center \((h, k)\) and radius \(r\), where \(h, k, r \in F\), has equation \((x - h)^2 + (y - k)^2 = r^2\). Solving the equation of a line for \(y\) (say) and substituting gives a quadratic equation for \(x\) with coefficients in \(F\), and \(y\) is then given linearly in terms of \(x\). So the coordinates of the intersection points lie in \(F\) or in a quadratic extension of \(F\).</p>
<p><span class="step">Step 3: two circles.</span> For \((x - h)^2 + (y - k)^2 = r^2\) and \((x - h')^2 + (y - k')^2 = r'^2\), subtracting the second equation from the first replaces the system by the first circle together with the line</p>
\[ 2(h' - h)x + 2(k' - k)y = r^2 - h^2 - k^2 - r'^2 + h'^2 + k'^2, \]
<p>which is the case of Step 2.</p>
<p><span class="step">Step 4: degrees.</span> Each operation therefore produces elements in an extension of degree \(1\) or \(2\) of the field generated by what has been constructed so far. If \(\alpha\) is obtained by a finite series of operations, then \(\alpha\) lies in an extension \(K\) of \(F\) with \([K : F] = 2^m\) by the tower law. Since \([F(\alpha) : F]\) divides \([K : F]\), it is also a power of \(2\).</p>` },
    { k: 'thm', n: 'Theorem 24', t: 'The Greek problems are impossible', h: String.raw`
<p>None of the classical Greek problems: (I) Doubling the Cube, (II) Trisecting an Angle, and (III) Squaring the Circle, is possible.</p>`, pl: 'Proof', p: String.raw`
<p><span class="step">(I)</span> Doubling the cube amounts to constructing \(\sqrt[3]{2}\) starting from the unit \(1\). Since \([\Q(\sqrt[3]{2}) : \Q] = 3\) is not a power of \(2\), this is impossible by Proposition 23.</p>
<p><span class="step">(II)</span> If an angle \(\theta\) can be constructed, the point at distance \(1\) from the origin at angle \(\theta\) from the positive \(x\)-axis shows that \(\cos\theta\) (and then \(\sin\theta\)) can be constructed; conversely from \(\cos\theta\) one constructs \(\sin\theta\) and the angle. So trisecting \(\theta\) is equivalent to: given \(\cos\theta\), construct \(\cos(\theta/3)\). Take \(\theta = 60^\circ\), with \(\cos\theta = \frac{1}{2}\). The triple angle formula \(\cos\theta = 4\cos^3(\theta/3) - 3\cos(\theta/3)\) shows that \(\beta = \cos 20^\circ\) satisfies \(4\beta^3 - 3\beta - \frac{1}{2} = 0\), i.e. \((2\beta)^3 - 3(2\beta) - 1 = 0\). So \(\alpha = 2\beta\) is a real number between \(0\) and \(2\) with</p>
\[ \alpha^3 - 3\alpha - 1 = 0. \]
<p>This cubic is irreducible over \(\Q\) (no rational roots), so \([\Q(\alpha) : \Q] = 3\) and \(\alpha\) is not constructible. Hence \(60^\circ\) cannot be trisected.</p>
<p><span class="step">(III)</span> Squaring the circle is equivalent to constructing \(\pi\) (a square of area \(\pi\) has side \(\sqrt{\pi}\), and \(\pi\) is the square of that length). The number \(\pi\) is transcendental, which the book assumes without proof, so \([\Q(\pi) : \Q]\) is not finite, much less a power of \(2\).</p>` },
    { k: 'rem', t: 'Which integer-degree angles are constructible; regular polygons', h: String.raw`
<p>The proof shows that \(\cos 20^\circ\) and \(\sin 20^\circ\) are not constructible. The angles \(1^\circ\) and \(2^\circ\) are not constructible either, since the addition formulas would then give \(20^\circ\). On the other hand, the constructions of the regular \(5\)-gon (\(72^\circ\)) and the equilateral triangle (\(60^\circ\)), with the addition and half-angle formulas, show that \(\cos 3^\circ\) and \(\sin 3^\circ\) are constructible. So the trigonometric functions of an angle of an integer number of degrees are constructible precisely when the angle is a multiple of \(3^\circ\). Explicitly,</p>
\[ \begin{aligned} \cos 3^\circ & = \tfrac{1}{8}(\sqrt{3} + 1)\sqrt{5 + \sqrt{5}} + \tfrac{1}{16}(\sqrt{6} - \sqrt{2})(\sqrt{5} - 1), \\ \sin 3^\circ & = \tfrac{1}{16}(\sqrt{6} + \sqrt{2})(\sqrt{5} - 1) - \tfrac{1}{8}(\sqrt{3} - 1)\sqrt{5 + \sqrt{5}}, \end{aligned} \]
<p>which exhibits them as obtained from \(\Q\) by field operations and successive square roots.</p>
<p>The question of which regular \(n\)-gons can be constructed is answered with cyclotomic fields in <a href="#s14-5/i-proposition-29">§14.5</a>.</p>` },
    { k: 'ex', t: 'A marked ruler: the trisection of Archimedes', h: String.raw`
<p>A <em>straightedge</em> has no marks. With a <em>ruler</em>, on which the unit distance is marked, more can be constructed. Let \(\theta\) be a given angle, drawn as a central angle of a circle of radius \(1\) with one side along a horizontal line through the center. Slide the ruler so that it passes through the point where the other side of the angle meets the circle, and so that its two marks fall on a point \(A\) of the horizontal line (outside the circle) and a point \(B\) of the circle: \(AB = 1\). Then the angle \(\alpha\) between the ruler and the horizontal line at \(A\) is \(\theta/3\).</p>
<p>So the second Greek problem <em>can</em> be solved with ruler and compass.</p>`, pl: 'Why the angle is a third', p: String.raw`
<p>The book leaves this to the exercises; the argument is two isosceles triangles. Let \(O\) be the center and \(P\) the point where the side of the angle meets the circle. Since \(AB = OB = 1\), triangle \(ABO\) is isosceles, so its angle at \(O\) is \(\alpha\) and its exterior angle at \(B\) is \(\beta = 2\alpha\). Since \(OB = OP = 1\), triangle \(OBP\) is isosceles, so its angle at \(P\) is \(\gamma = \beta = 2\alpha\). Finally \(\theta\) is an exterior angle of triangle \(AOP\) at \(O\), so \(\theta = \alpha + \gamma = 3\alpha\).</p>` },
    { k: 'ex', t: String.raw`A marked ruler: Conway's construction of \(k^{1/3}\)`, h: String.raw`
<p>Let \(0 \lt k \lt 1\). Draw the circle of radius \(1\) with center \(A = (k, 0)\) to construct the point \(B = (0, \sqrt{1 - k^2})\). Construct the point \(\left(0, -\tfrac{1}{3}\sqrt{1 - k^2}\right)\) and draw the line connecting it with \(A\). Slide the ruler with its marked unit length so that it passes through \(B\) and so that the distance between its intersection \(C\) with that line and its intersection \(D\) with the \(x\)-axis is \(1\). Then</p>
\[ AD = 2k^{1/3}, \qquad BC = 2k^{2/3}. \]
<p>With \(k = \frac{1}{4}\) this gives \(AD = \sqrt[3]{2}\), so the cube can be doubled with ruler and compass. The verification is an exercise in the book (similar triangles).</p>` }
  ]);
})();
