/* Chapter 3, part A: zeros and poles, the residue formula */
(function () {
  'use strict';
  const CA = window.CA, C = CA.C, TAU = CA.TAU, fmt = CA.fmt, fz = CA.fz;
  const WHITE = CA.WHITE, PI = Math.PI;

  /* small colour-wheel legend: how the phase colours run around a simple zero */
  CA.wheel = function (P, label) {
    const c = P.ctx, x = 34, y = P.H - 34, r = 20;
    if (!label && P.W < 400) label = 'around a zero';
    for (let k = 0; k < 48; k++) {
      const a0 = TAU * k / 48, a1 = TAU * (k + 1.2) / 48, col = [0, 0, 0, 0];
      CA.phaseColor([Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2)], col, 0, 'plain');
      c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, -a0, -a1, true); c.closePath();
      c.fillStyle = 'rgb(' + (col[0] | 0) + ',' + (col[1] | 0) + ',' + (col[2] | 0) + ')'; c.fill();
    }
    c.beginPath(); c.arc(x, y, r, 0, TAU); c.lineWidth = 1.5; c.strokeStyle = '#fff'; c.stroke();
    c.font = '11px ' + CA.FONT; c.textAlign = 'left'; c.lineWidth = 3; c.strokeStyle = 'rgba(0,0,0,.55)';
    c.strokeText(label || 'around a zero · dark = small, bright = large', x + r + 7, y + 4); c.fillStyle = '#fff'; c.fillText(label || 'around a zero · dark = small, bright = large', x + r + 7, y + 4);
  };

  CA.chapter({
    id: 'c3', num: 3, title: 'Meromorphic Functions and the Logarithm', page: 71,
    blurb: 'Singularities, residues, counting zeros, simply connected regions, and the logarithm.',
    intro: String.raw`<p class="lede">Chapter 2 dealt with functions that are holomorphic everywhere inside the contour. Chapter 3 lets them misbehave at isolated points and asks what the contour integral sees. The answer is a single number per singularity, the residue, and with it contour integration becomes a method for evaluating real integrals, counting zeros, and proving that non-constant holomorphic maps are open.</p>
<p>The second half makes "no holes" precise through homotopy, builds the logarithm on simply connected regions, and closes with the link between Taylor coefficients and Fourier coefficients.</p>`
  });

  /* ------------------------------------------------------------------ 3.1 */
  CA.section('c3', {
    id: 'c3-zeros-poles', num: '3.1', title: 'Zeros and poles', ref: '§1 Zeros and poles', page: 72,
    blurb: 'Order of a zero, order of a pole, the principal part, and the residue.',
    html: String.raw`
<p class="lede">Near a zero \(z_0\) a holomorphic function looks like \((z - z_0)^n\) times something harmless. Near a pole it looks like \((z - z_0)^{-n}\) times something harmless. Everything in this chapter is extracted from those two factorisations.</p>

<div class="thm" data-label="Theorems 1.1 to 1.4">
<p><b>Zeros.</b> If \(f\) is holomorphic on a region, vanishes at \(z_0\) and is not identically zero, then near \(z_0\)
\[ f(z) = (z - z_0)^n g(z), \qquad g \text{ holomorphic}, \quad g(z_0) \neq 0, \]
for a unique integer \(n \ge 1\), the <b>order</b> (multiplicity) of the zero.</p>
<p><b>Poles.</b> \(f\), defined in a punctured neighbourhood of \(z_0\), has a <b>pole</b> there if \(1/f\), set equal to \(0\) at \(z_0\), is holomorphic near \(z_0\). Then \(f(z) = (z - z_0)^{-n}h(z)\) with \(h\) holomorphic and non-vanishing near \(z_0\), for a unique \(n \ge 1\), the order of the pole.</p>
<p><b>Principal part and residue.</b> At a pole of order \(n\),
\[ f(z) = \underbrace{\frac{a_{-n}}{(z - z_0)^n} + \cdots + \frac{a_{-1}}{z - z_0}}_{\text{principal part}} + G(z), \qquad G \text{ holomorphic near } z_0 . \]
The coefficient \(a_{-1}\) is the <b>residue</b> \(\res_{z_0}f\). It is computed by
\[ \res_{z_0}f = \lim_{z \to z_0}\frac{1}{(n-1)!}\Big(\frac{d}{dz}\Big)^{n-1}\big[(z - z_0)^n f(z)\big], \]
which for a simple pole is \(\lim_{z \to z_0}(z - z_0)f(z)\).</p>
</div>

<div class="idea" data-label="Why it is true">
<p>Expand \(f\) in its power series at \(z_0\). Not all coefficients vanish (else \(f \equiv 0\) by the identity theorem), so let \(a_n\) be the first non-zero one and factor out \((z - z_0)^n\). For a pole, apply this to \(1/f\) and invert: \(1/f = (z - z_0)^n g\) gives \(f = (z - z_0)^{-n}\cdot\frac1g\). Expanding \(h = 1/g\) in its power series and dividing by \((z - z_0)^n\) produces the principal part.</p>
<p>The residue matters because it is the only term of the principal part without a primitive: \((z - z_0)^{-k}\) is the derivative of \(\frac{(z - z_0)^{1-k}}{1 - k}\) for \(k \ge 2\), and those terms integrate to \(0\) around any closed curve.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="zerospoles" data-title="Reading orders from the colours">The function is \((z - a)^m/(z - b)^n\). Walk counter-clockwise around the zero \(a\): the colours run through the wheel \(m\) times in the standard order. Around the pole \(b\) they run through it \(n\) times in reverse. The bands of brightness mark levels of \(|f|\), closing in on a zero and on a pole alike. The count of colour cycles is the winding number that <a href="#c3-argument">the argument principle</a> will turn into a theorem.</div>

<div class="demo" data-demo="laurent" data-title="The coefficients around a singular point">Each bar is the size of the coefficient \(a_k\) of \((z - z_0)^k\), computed numerically as \(\frac{1}{2\pi i}\oint f(z)(z - z_0)^{-k-1}dz\) on a small circle. Red bars are the principal part. A pole has finitely many of them, a removable singularity has none, and \(e^{1/z}\) has infinitely many: that is an essential singularity, the subject of <a href="#c3-singularities">Section 3.3</a>. The highlighted bar \(a_{-1}\) is the residue.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>The quotient rule for residues.</b> If \(f = g/h\) with \(h\) having a simple zero at \(z_0\) and \(g(z_0) \neq 0\), then \(\res_{z_0}f = g(z_0)/h'(z_0)\).</summary><div class="sol">
<p>\((z - z_0)f(z) = g(z)\Big/\dfrac{h(z) - h(z_0)}{z - z_0} \to g(z_0)/h'(z_0)\). This one formula handles most residues that occur in practice:</p>
<p>\(\res_{z = i}\dfrac{1}{1 + z^2} = \dfrac{1}{2i}\); \(\quad\res_{z = z_0}\dfrac{1}{1 + z^4} = \dfrac{1}{4z_0^3} = -\dfrac{z_0}{4}\) at each root of \(z^4 = -1\); \(\quad\res_{z = n}\dfrac{1}{\sin\pi z} = \dfrac{1}{\pi\cos\pi n} = \dfrac{(-1)^n}{\pi}\) (Exercise 1).</p>
</div></details>

<details class="ex"><summary><b>Zeros of \(\sin\pi z\).</b> They are exactly the integers, each of order 1. <span class="src">Exercise 1</span></summary><div class="sol">
<p>\(\sin\pi z = \dfrac{e^{i\pi z} - e^{-i\pi z}}{2i} = 0\) means \(e^{2\pi i z} = 1\), so \(2\pi i z \in 2\pi i\Z\), i.e. \(z \in \Z\). Writing \(z = x + iy\), \(|e^{2\pi i z}| = e^{-2\pi y}\) forces \(y = 0\), so there are no non-real zeros. The order is 1 because the derivative \(\pi\cos\pi n = \pm\pi\) is not zero: a zero has order \(n\) exactly when \(f, f', \dots, f^{(n-1)}\) vanish there and \(f^{(n)}\) does not.</p>
</div></details>

<details class="ex"><summary><b>Factor out the leading term, then expand.</b> Find the order of the pole of \(\dfrac{1}{\sin z - z}\) at \(0\) and its residue.</summary><div class="sol">
<p>\(\sin z - z = -\dfrac{z^3}{6} + \dfrac{z^5}{120} - \cdots = -\dfrac{z^3}{6}\Big(1 - \dfrac{z^2}{20} + \cdots\Big)\), a zero of order 3. So
\[ \frac{1}{\sin z - z} = -\frac{6}{z^3}\Big(1 + \frac{z^2}{20} + \cdots\Big) = -\frac{6}{z^3} - \frac{3}{10}\cdot\frac1z + \cdots, \]
a pole of order 3 with residue \(-3/10\). The geometric series for \(1/(1 - w)\) with \(w = z^2/20 - \cdots\) does the inversion. This is usually faster than the derivative formula.</p>
</div></details>

<details class="ex"><summary><b>The derivative formula for a double pole.</b> \(\res_{z = i}\dfrac{1}{(1 + z^2)^2}\).</summary><div class="sol">
<p>\((z - i)^2 f(z) = (z + i)^{-2}\). Its derivative is \(-2(z + i)^{-3}\), which at \(z = i\) equals \(-2/(2i)^3 = -2/(-8i) = \dfrac{1}{4i}\). So the residue is \(-\dfrac i4\), and \(\int_{-\infty}^\infty\dfrac{dx}{(1 + x^2)^2} = 2\pi i\cdot\dfrac{1}{4i} = \dfrac\pi2\), the case \(n = 1\) of Exercise 6.</p>
</div></details>

<details class="ex"><summary><b>The same factorisation gives the logarithmic derivative.</b></summary><div class="sol">
<p>If \(f = (z - z_0)^n g\) with \(g(z_0) \neq 0\), then
\[ \frac{f'(z)}{f(z)} = \frac{n}{z - z_0} + \frac{g'(z)}{g(z)} . \]
So \(f'/f\) has a simple pole with residue \(n\) at a zero of order \(n\), and by the same computation residue \(-n\) at a pole of order \(n\). The product rule has turned multiplicities into residues. Integrating this identity is the entire proof of the argument principle.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>Near a zero or pole, write \(f(z) = (z - z_0)^{\pm n}\cdot(\text{holomorphic and non-zero})\) before doing anything else. Orders add under multiplication, and the residue is one Taylor coefficient of the harmless factor.</p>
</div>`
  });

  CA.demo('zerospoles', box => {
    const P = box.plane({ span: 2.4, ratio: 0.8, label: 'phase portrait: drag the zero a and the pole b' });
    const Rl = box.relief({ ratio: 0.8, label: 'landscape of log |f|: a zero is a pit, a pole is a tower' });
    const ha = P.handle({ z: [-0.9, 0.2], c: 'p3', label: 'a (zero)', lc: '#fff' });
    const hb = P.handle({ z: [1, -0.3], c: 'p1', label: 'b (pole)', lc: '#fff' });
    const m = box.slider('order m of the zero', { min: 0, max: 4, step: 1, value: 2 });
    const n = box.slider('order n of the pole', { min: 0, max: 4, step: 1, value: 1 });
    box.animated = true;
    box.tries([
      { label: 'A triple zero', note: 'Three full colour cycles around a, and a wider pit: near a the function behaves like (z − a)³.', go: async a => { await a.slide(n, 1); await a.slide(m, 3, 1.4); } },
      { label: 'Raise the order of the pole', note: 'The tower gets steeper, and the colours wind once more, backwards, for each extra order.', go: async a => { await a.slide(m, 1); await a.slide(n, 4, 2.4); } },
      { label: 'Let them collide', note: 'A simple zero and a simple pole at the same point cancel: f becomes the constant 1.', go: async a => { await a.slide(m, 1); await a.slide(n, 1); await a.move(hb, [ha.z[0] + 0.02, ha.z[1]], 2.8); } }
    ]);
    box.draw = () => {
      const a = ha.z, b = hb.z, M = m.value, N = n.value;
      const f = z => C.div(C.powi(C.sub(z, a), M), C.powi(C.sub(z, b), N));
      const key = [a[0], a[1], b[0], b[1], M, N].join(',');
      P.begin({ grid: false }).domain(f, { key });
      const rr = Math.max(0.05, Math.min(0.4, C.dist(a, b) * 0.45));
      const wind = c0 => { const pts = []; for (let k = 0; k < 400; k++) pts.push(f(C.add(c0, C.polar(rr, TAU * k / 400)))); const w = CA.winding(pts, [0, 0]); return isFinite(w) ? Math.round(w) : 0; };
      [a, b].forEach(c0 => {
        const pts = [];
        for (let k = 0; k <= 80; k++) pts.push(C.add(c0, C.polar(rr, TAU * k / 80)));
        P.poly(pts, { c: '#fff', w: 1.6 }).flow(pts, { c: '#fff', gap: 70, speed: 34, r: 2.6 }, box.t);
      });
      CA.wheel(P);
      P.end();
      if (Rl.spin) Rl.az = -0.6 + box.t * 0.1;
      Rl.draw(f, { center: P.center, span: P.span, ratio: 0.8 }, key);
      const wa = wind(a), wb = wind(b), sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
      box.stats([
        { k: 'colour cycles around a', v: sg(wa), c: 'c3 big', s: 'a zero of order m = ' + M },
        { k: 'colour cycles around b', v: sg(wb), c: 'c1 big', s: 'a pole of order n = ' + N },
        { k: 'the function', v: '(z − a)<sup>' + M + '</sup> / (z − b)<sup>' + N + '</sup>', s: 'beads show the counter-clockwise walk' }
      ]);
      box.say('A zero of order m contributes +m turns of the colour wheel, a pole of order n contributes −n.');
    };
  });

  CA.demo('laurent', box => {
    box.tries([
      { label: 'An essential singularity', note: 'The red bars never stop: e^{1/z} has infinitely many negative powers, with coefficients 1/k!.', go: a => { a.pick(sel, 'ess'); } },
      { label: 'A removable point', note: 'No red bars at all. The function extends holomorphically across the point.', go: a => { a.pick(sel, 'rem'); } },
      { label: 'A double pole away from 0', note: 'Two bars in the principal part. The gold one is the residue, −i/4.', go: a => { a.pick(sel, 'dbl'); } }
    ]);
    const ch = box.chart({ ratio: 0.42, label: 'size of the coefficient of (z − z₀)ᵏ' });
    const I = [0, 1];
    const F = {
      exp3: { name: 'eᶻ / z³ at 0', f: z => C.div(C.exp(z), C.powi(z, 3)), z0: [0, 0], rho: 1, note: 'pole of order 3; residue 1/2' },
      two: { name: '1/(z²(z − 1)) at 0', f: z => C.inv(C.mul(C.mul(z, z), C.sub(z, [1, 0]))), z0: [0, 0], rho: 0.5, note: 'pole of order 2; residue −1' },
      csc: { name: '1/sin z at 0', f: z => C.inv(C.sin(z)), z0: [0, 0], rho: 1, note: 'simple pole; residue 1' },
      dbl: { name: '1/(1 + z²)² at i', f: z => { const q = C.add([1, 0], C.mul(z, z)); return C.inv(C.mul(q, q)); }, z0: I, rho: 0.7, note: 'pole of order 2; residue −i/4' },
      rem: { name: '(1 − cos z)/z² at 0', f: z => C.div(C.sub([1, 0], C.cos(z)), C.mul(z, z)), z0: [0, 0], rho: 1, note: 'removable: no principal part' },
      ess: { name: 'e^{1/z} at 0', f: z => C.exp(C.inv(z)), z0: [0, 0], rho: 1, note: 'essential: the principal part never ends; residue 1' }
    };
    const sel = box.select('function and point', Object.keys(F).map(k => [k, F[k].name]), 'exp3');
    box.draw = () => {
      const S = F[sel.value], M = 512, K = 8, vals = [];
      for (let j = 0; j < M; j++) vals.push(S.f(C.add(S.z0, C.polar(S.rho, TAU * j / M))));
      const a = {};
      for (let k = -K; k <= K; k++) {
        let sr = 0, si = 0;
        for (let j = 0; j < M; j++) { const th = -TAU * j * k / M, c = Math.cos(th), s = Math.sin(th); sr += vals[j][0] * c - vals[j][1] * s; si += vals[j][0] * s + vals[j][1] * c; }
        const sc = 1 / (M * Math.pow(S.rho, k));
        a[k] = [sr * sc, si * sc];
        if (C.abs(a[k]) < 1e-9) a[k] = [0, 0];
      }
      let mx = 0;
      for (let k = -K; k <= K; k++) mx = Math.max(mx, C.abs(a[k]));
      ch.begin({ x0: -K - 0.6, x1: K + 0.6, y0: 0, y1: mx * 1.12 || 1, xlabel: 'k', xint: true });
      const neg = [], res = [], pos = [];
      for (let k = -K; k <= K; k++) (k === -1 ? res : k < 0 ? neg : pos).push([k, C.abs(a[k])]);
      ch.bars(neg, { c: 'p1' }).bars(res, { c: 'p4' }).bars(pos, { c: 'p2' });
      ch.legend([{ c: 'p1', text: 'principal part', bar: true }, { c: 'p4', text: 'a₋₁ = residue', bar: true }, { c: 'p2', text: 'holomorphic part', bar: true }]);
      ch.end();
      let row1 = '', row2 = '';
      for (let k = -5; k <= 3; k++) { row1 += '<th>a<sub>' + String(k).replace('-', '−') + '</sub></th>'; row2 += '<td class="num">' + (C.abs(a[k]) === 0 ? '0' : fz(a[k], 3)) + '</td>'; }
      box.say('<table><tr>' + row1 + '</tr><tr>' + row2 + '</tr></table><span class="tagline">' + S.note + '</span>');
    };
  });

  /* ------------------------------------------------------------------ 3.2 */
  CA.section('c3', {
    id: 'c3-residues', num: '3.2', title: 'The residue formula', ref: '§2 The residue formula, §2.1 Examples', page: 76,
    blurb: 'A contour integral is 2πi times the sum of enclosed residues. Three worked contours.',
    html: String.raw`
<p class="lede">Cauchy's theorem says the integral is \(0\) when there are no singularities inside. The residue formula says what it is when there are poles: each one contributes \(2\pi i\) times its residue, and nothing else about the function matters.</p>

<div class="thm" data-label="Theorem 2.1 and Corollaries 2.2, 2.3">
<p>Suppose \(f\) is holomorphic in an open set containing a circle \(C\) and its interior, except for poles at \(z_1, \dots, z_N\) inside \(C\). Then
\[ \int_C f(z)\dz = 2\pi i\sum_{k=1}^{N}\res_{z_k}f . \]
The same holds for any toy contour with positive orientation.</p>
</div>

<div class="idea" data-label="Why it is true">
<p>A keyhole around each pole reduces the integral over \(C\) to integrals over small circles \(C_\eps\) around the poles. On \(C_\eps\) write \(f = \sum_{k=1}^{n}a_{-k}(z - z_0)^{-k} + G\). The holomorphic part \(G\) integrates to \(0\) by Cauchy's theorem. Each term with \(k \ge 2\) has a primitive and integrates to \(0\). The term \(a_{-1}/(z - z_0)\) gives \(2\pi i\,a_{-1}\) by <a href="#c1-integration">the basic computation</a>.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="residue" data-title="Enclose poles, add residues">Drag the centre and the radius of the circle. The integral, computed numerically from 1440 points on the circle, always equals \(2\pi i\) times the sum of the residues of the poles inside. Try \(\pi\cot\pi z\), which has residue \(1\) at every integer: the integral divided by \(2\pi i\) counts the integers inside the circle.</div>

<h2>The book's three examples</h2>
<h3>Example 1. A semicircle</h3>
<p>\(\displaystyle\int_{-\infty}^{\infty}\frac{dx}{1 + x^2} = \pi\). The function \(1/(1 + z^2)\) has one pole in the upper half-plane, at \(i\), with residue \(1/2i\). On the arc of radius \(R\) the integrand is at most \(B/R^2\), so that piece is \(O(1/R)\).</p>
<div class="demo" data-demo="semi2" data-title="Semicircle for 1/(1 + z²)">Once \(R > 1\) the contour encloses the pole and the total is \(2\pi i\cdot\frac{1}{2i} = \pi\) exactly, for every \(R\). What changes with \(R\) is how the total is shared between the real segment and the arc.</div>

<h3>Example 2. A rectangle whose top repeats the bottom</h3>
<p>\(\displaystyle\int_{-\infty}^{\infty}\frac{e^{ax}}{1 + e^x}\,dx = \frac{\pi}{\sin\pi a}\) for \(0 < a < 1\). Let \(f(z) = e^{az}/(1 + e^z)\) and use the rectangle with vertices \(\pm R\), \(\pm R + 2\pi i\). Since \(e^{z + 2\pi i} = e^z\), on the top side \(f(x + 2\pi i) = e^{2\pi i a}f(x)\): the top is \(-e^{2\pi i a}\) times the bottom. The only pole inside is \(z = \pi i\), with residue \(e^{a\pi i}/e^{\pi i} = -e^{a\pi i}\). The vertical sides are \(O(e^{(a-1)R})\) and \(O(e^{-aR})\). So \(I\,(1 - e^{2\pi i a}) = -2\pi i e^{a\pi i}\), which rearranges to \(\pi/\sin\pi a\).</p>
<div class="demo" data-demo="rectexp" data-title="Rectangle of height 2π for e^{az}/(1 + eᶻ)">The integrand does not decay in the imaginary direction, so a semicircle is useless. The height \(2\pi\) is chosen because it is the period of \(e^z\).</div>

<h3>Example 3. Another Fourier transform</h3>
<p>\(\displaystyle\int_{-\infty}^{\infty}\frac{e^{-2\pi i x\xi}}{\cosh\pi x}\,dx = \frac{1}{\cosh\pi\xi}\). Here \(f(z) = e^{-2\pi i z\xi}/\cosh\pi z\), and the rectangle has height \(2\), because \(\cosh\pi(x + 2i) = \cosh\pi x\). Inside are the poles \(i/2\) and \(3i/2\), with residues \(\dfrac{e^{\pi\xi}}{\pi i}\) and \(-\dfrac{e^{3\pi\xi}}{\pi i}\). The top is \(-e^{4\pi\xi}\) times the bottom, so
\(I(1 - e^{4\pi\xi}) = 2(e^{\pi\xi} - e^{3\pi\xi})\), giving \(I = \dfrac{2}{e^{\pi\xi} + e^{-\pi\xi}}\).</p>
<div class="demo" data-demo="rectcosh" data-title="Rectangle of height 2 for the reciprocal of cosh">The function \(1/\cosh\pi x\), like the Gaussian, is its own Fourier transform.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Two poles in the upper half-plane.</b> \(\displaystyle\int_{-\infty}^{\infty}\frac{dx}{1 + x^4} = \frac{\pi}{\sqrt2}\). <span class="src">Exercise 2</span></summary><div class="sol">
<p>The roots of \(z^4 = -1\) in the upper half-plane are \(z_1 = e^{i\pi/4}\) and \(z_2 = e^{3i\pi/4}\), with residues \(-z_k/4\). Their sum is \(-\tfrac14(e^{i\pi/4} + e^{3i\pi/4}) = -\tfrac{i\sqrt2}{4}\). The arc is \(O(R^{-3})\). So the integral is \(2\pi i\cdot(-\tfrac{i\sqrt2}{4}) = \tfrac{\pi\sqrt2}{2}\).</p>
</div></details>

<details class="ex"><summary><b>Fourier-type integrals.</b> \(\displaystyle\int_{-\infty}^{\infty}\frac{\cos x}{x^2 + a^2}\,dx = \frac{\pi e^{-a}}{a}\) for \(a > 0\). <span class="src">Exercise 3</span></summary><div class="sol">
<p>Do not integrate \(\cos z\), which grows in both vertical directions. Use \(f(z) = e^{iz}/(z^2 + a^2)\), bounded by \(1/|z^2 + a^2|\) in the upper half-plane. Its pole there is \(ia\), with residue \(\dfrac{e^{-a}}{2ia}\). So \(\int\dfrac{e^{ix}}{x^2 + a^2}dx = \dfrac{\pi e^{-a}}{a}\), and the real part is the answer. Replacing a trigonometric function by the exponential that decays in the half-plane you close in is the standard first move.</p>
</div></details>

<details class="ex"><summary><b>Trigonometric integrals over a full period.</b> \(\displaystyle\int_0^{2\pi}\frac{d\theta}{a + b\cos\theta} = \frac{2\pi}{\sqrt{a^2 - b^2}}\) for \(a > |b|\). <span class="src">Exercise 8</span></summary><div class="sol">
<p>Put \(z = e^{i\theta}\), so \(\cos\theta = \tfrac12(z + 1/z)\) and \(d\theta = dz/(iz)\). The integral becomes
\[ \frac{2}{i}\int_{|z| = 1}\frac{dz}{bz^2 + 2az + b} . \]
The roots \(z_\pm = \dfrac{-a \pm\sqrt{a^2 - b^2}}{b}\) have product \(1\), so exactly one, \(z_+\), lies in the disc. The residue there is \(\dfrac{1}{b(z_+ - z_-)} = \dfrac{1}{2\sqrt{a^2 - b^2}}\). Multiply by \(2\pi i\cdot\frac2i\).</p>
</div></details>

<details class="ex"><summary><b>Summing a series with a function that has poles at the integers.</b> \(\displaystyle\sum_{n = -\infty}^{\infty}\frac{1}{(u + n)^2} = \frac{\pi^2}{\sin^2\pi u}\). <span class="src">Exercise 12</span></summary><div class="sol">
<p>Integrate \(f(z) = \dfrac{\pi\cot\pi z}{(u + z)^2}\) over \(|z| = N + \tfrac12\). At each integer \(n\), \(\pi\cot\pi z\) has a simple pole with residue \(1\), so \(f\) has residue \((u + n)^{-2}\). At \(z = -u\) there is a double pole with residue \(\frac{d}{dz}\pi\cot\pi z\big|_{-u} = -\dfrac{\pi^2}{\sin^2\pi u}\). On the circles \(|z| = N + \tfrac12\), \(\cot\pi z\) is bounded independently of \(N\), so the integral is \(O(N \cdot N^{-2}) \to 0\). The sum of all residues is therefore \(0\).</p>
</div></details>

<details class="ex"><summary><b>Why the rectangle works.</b> The general principle behind Examples 2 and 3.</summary><div class="sol">
<p>Both integrands satisfy \(f(z + \omega) = c\,f(z)\) for a fixed period \(\omega\) and a constant \(c \neq 1\). Then on a rectangle of height \(\omega\), top \(= -c\,\cdot\) bottom, and the residue formula becomes \((1 - c)I = 2\pi i\sum\res\): one equation for the unknown \(I\). Whenever an integrand is built from \(e^z\), \(\cosh\), \(\sinh\), look for the shift that reproduces it up to a factor.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>Every piece of the contour must be accounted for: the piece you want, the pieces that vanish (with an estimate), and the pieces related to the one you want by symmetry or periodicity. Then locate the poles inside and add residues.</p>
</div>`
  });

  CA.demo('residue', box => {
    const P = box.plane({ span: 3.4, ratio: 0.7, label: 'drag the centre and the radius handle' });
    const mk = (z, res) => ({ z, res });
    const r4 = [1, 3, 5, 7].map(k => C.polar(1, PI * k / 4));
    const S = {
      q4: { name: '1/(1 + z⁴)', f: z => C.inv(C.add([1, 0], C.powi(z, 4))), poles: r4.map(z => mk(z, C.sc(z, -0.25))) },
      q2: { name: '1/(1 + z²)', f: z => C.inv(C.add([1, 0], C.mul(z, z))), poles: [mk([0, 1], [0, -0.5]), mk([0, -1], [0, 0.5])] },
      e2: { name: 'eᶻ/z²', f: z => C.div(C.exp(z), C.mul(z, z)), poles: [mk([0, 0], [1, 0])] },
      cot: { name: 'π cot πz', f: z => { const w = C.sc(z, PI); return C.sc(C.div(C.cos(w), C.sin(w)), PI); }, poles: [-3, -2, -1, 0, 1, 2, 3].map(k => mk([k, 0], [1, 0])) },
      three: { name: '1/((z − 1)(z + 1)(z − 2i))', f: z => C.inv(C.mul(C.mul(C.sub(z, [1, 0]), C.add(z, [1, 0])), C.sub(z, [0, 2]))),
        poles: [mk([1, 0], C.inv(C.mul([2, 0], [1, -2]))), mk([-1, 0], C.inv(C.mul([-2, 0], [-1, -2]))), mk([0, 2], [-0.2, 0])] }
    };
    const hc = P.handle({ z: [0, 0.9], c: 'p4', label: 'centre', lc: '#fff' });
    const hr = P.handle({ z: [1.05, 0.9], c: 'p2', label: 'radius', lc: '#fff' });
    const sel = box.select('f(z)', Object.keys(S).map(k => [k, S[k].name]), 'q4');
    box.animated = true;
    box.tries([
      { label: 'Take in all four poles', note: 'The four residues of 1/(1 + z⁴) add up to 0, so the integral vanishes with every pole inside.', go: async a => { a.pick(sel, 'q4'); await a.move(hc, [0, 0]); await a.move(hr, [1.7, 0], 1.8); } },
      { label: 'Just the upper two', note: 'This is the contour behind ∫ dx/(1 + x⁴): the two upper residues give π/√2 = 2.2214.', go: async a => { a.pick(sel, 'q4'); await a.move(hc, [0, 0.9]); await a.move(hr, [1.05, 0.9], 1.6); } },
      { label: 'Count integers', note: 'π cot πz has residue 1 at every integer, so the integral over 2πi is the number of integers inside.', go: async a => { a.pick(sel, 'cot'); await a.move(hc, [0, 0]); await a.move(hr, [0.5, 0], 0.8); await a.move(hr, [3.3, 0], 6); } }
    ]);
    box.draw = () => {
      const s = S[sel.value], c = hc.z, r = Math.max(0.05, C.dist(hc.z, hr.z));
      P.begin({ grid: false }).domain(s.f, { key: sel.value });
      P.grid({ axesOnly: true, axisColor: WHITE });
      const pts = [];
      for (let k = 0; k <= 160; k++) pts.push(C.add(c, C.polar(r, TAU * k / 160)));
      P.poly(pts, { c: '#fff', w: 2.6 }).arrows(pts, { c: '#fff', size: 10 }, [0.15, 0.65]).flow(pts, { c: '#fff' }, box.t);
      let sum = [0, 0];
      const inside = [];
      s.poles.forEach(p => {
        const inn = C.dist(p.z, c) < r;
        if (inn) { sum = C.add(sum, p.res); inside.push(p); P.circle(p.z, 9 / P.s, { c: '#fff', w: 1.6 }); }
        P.dot(p.z, { c: inn ? '#fff' : 'rgba(255,255,255,.45)', r: inn ? 4.5 : 3 });
      });
      P.end();
      const I = CA.circInt(s.f, c, r, 1440), pred = C.mul([0, TAU], sum), match = C.dist(I, pred) < 2e-3 * (1 + C.abs(pred));
      box.stats([
        { k: '∮ f dz, measured on the circle', v: fz(I, 4) },
        { k: '2π<i>i</i> × (sum of enclosed residues)', v: fz(pred, 4), state: match ? 'good' : 'bad', s: match ? 'the two agree' : 'the circle runs too close to a pole' },
        { k: 'poles inside', v: String(inside.length), c: 'big' }
      ]);
      box.say(inside.length ? 'enclosed: ' + inside.map(p => 'pole ' + fz(p.z, 2) + ' with residue ' + fz(p.res, 3)).join(' &nbsp;·&nbsp; ') + (inside.length > 1 ? '<br>sum of residues = ' + fz(sum, 4) : '') :
        'No poles inside: the integral is 0 by Cauchy’s theorem.');
    };
  });

  CA.demo('semi2', box => CA.pieces(box, {
    target: () => [PI, 0],
    tries: par => [
      { label: 'Barely past the pole', note: 'With R just above 1 the arc still carries a large share of the total. The total itself is already exactly π.', go: a => a.slide(par.R, 1.2, 2) },
      { label: 'Grow R', note: 'The arc’s arrow shrinks like 1/R, and the real segment takes over the whole of π.', go: a => a.slide(par.R, 4.4, 3) }
    ],
    view: { center: [0, 1.7], span: 4.6, ratio: 0.56, label: 'semicircle of radius R' },
    params: [{ key: 'R', label: 'R', min: 1.2, max: 4.4, step: 0.05, value: 2.5 }],
    f: () => z => C.inv(C.add([1, 0], C.mul(z, z))),
    pieces: v => [
      { name: 'real segment, −R → R', c: 'p2', z: t => [-v.R + 2 * v.R * t, 0], note: '= 2 arctan R → π' },
      { name: 'arc', c: 'p4', z: t => C.polar(v.R, PI * t), note: '→ 0, at most πR/(R² − 1) = ' + fmt(PI * v.R / (v.R * v.R - 1)) }],
    marks: () => [{ z: [0, 1], label: 'pole i, residue 1/(2i)', c: 'p1' }],
    totalNote: () => '= 2π<i>i</i> · 1/(2<i>i</i>) = π = 3.1416, for every R > 1'
  }));

  CA.demo('rectexp', box => CA.pieces(box, {
    target: v => C.mul([0, -TAU], C.polar(1, v.a * PI)),
    tries: par => [
      { label: 'Grow R', note: 'The two gold side arrows vanish. The red top arrow is the blue one turned by e^{2πia} and reversed: one equation for the unknown integral.', go: a => a.slide(par.R, 12.5, 3) },
      { label: 'a = 1/2', note: 'Here the top is exactly minus the bottom turned by a half-turn, so the two add: 2I = 2π, and I = π.', go: async a => { await a.slide(par.R, 12.5); await a.slide(par.a, 0.5, 2); } }
    ],
    view: { center: [0, 3.14], span: 13.5, ratio: 0.5, label: 'rectangle with vertices ±R and ±R + 2πi' },
    params: [{ key: 'R', label: 'R', min: 1, max: 12.5, step: 0.1, value: 8 }, { key: 'a', label: 'a', min: 0.1, max: 0.9, step: 0.02, value: 0.4 }],
    f: v => z => C.div(C.exp(C.sc(z, v.a)), C.add([1, 0], C.exp(z))),
    pieces: v => [
      { name: 'bottom, −R → R', c: 'p2', z: t => [-v.R + 2 * v.R * t, 0], note: '→ I, the integral we want' },
      { name: 'right side', c: 'p4', z: t => [v.R, TAU * t], note: '→ 0 like e<sup>(a−1)R</sup>' },
      { name: 'top, R + 2πi → −R + 2πi', c: 'p1', z: t => [v.R - 2 * v.R * t, TAU], note: '= −e<sup>2πia</sup> × bottom' },
      { name: 'left side', c: 'p4', z: t => [-v.R, TAU * (1 - t)], note: '→ 0 like e<sup>−aR</sup>' }],
    marks: () => [{ z: [0, PI], label: 'pole πi', c: 'p1' }],
    totalNote: v => '= 2π<i>i</i> · (−e<sup>aπi</sup>) = ' + fz(C.mul([0, -TAU], C.polar(1, v.a * PI)), 4),
    summary: (v, I) => 'bottom = <b>' + fz(I[0], 4) + '</b> &nbsp; target π / sin πa = <b>' + fmt(PI / Math.sin(PI * v.a), 4) + '</b> &nbsp; check: −top / bottom = ' + fz(C.div(C.neg(I[2]), I[0]), 3) + ' against e<sup>2πia</sup> = ' + fz(C.polar(1, TAU * v.a), 3)
  }));

  CA.demo('rectcosh', box => CA.pieces(box, {
    target: v => [2 * (Math.exp(PI * v.xi) - Math.exp(3 * PI * v.xi)), 0],
    tries: par => [
      { label: 'Grow R', note: 'The side arrows disappear, and the top is −e^{4πξ} times the bottom.', go: a => a.slide(par.R, 3, 2.5) },
      { label: 'ξ = 0', note: 'At ξ = 0 the two residues cancel and top and bottom cancel too: the equation degenerates, which is why the general ξ is needed first.', go: a => a.slide(par.xi, 0, 2) }
    ],
    view: { center: [0, 1], span: 3.4, ratio: 0.56, label: 'rectangle with vertices ±R and ±R + 2i' },
    params: [{ key: 'R', label: 'R', min: 0.6, max: 3, step: 0.05, value: 2 }, { key: 'xi', label: 'ξ', min: -0.6, max: 0.6, step: 0.02, value: 0.2 }],
    f: v => z => C.div(C.exp(C.mul([0, -TAU * v.xi], z)), C.cosh(C.sc(z, PI))),
    pieces: v => [
      { name: 'bottom, −R → R', c: 'p2', z: t => [-v.R + 2 * v.R * t, 0], note: '→ I(ξ)' },
      { name: 'right side', c: 'p4', z: t => [v.R, 2 * t], note: '→ 0 like e<sup>−πR</sup>' },
      { name: 'top', c: 'p1', z: t => [v.R - 2 * v.R * t, 2], note: '= −e<sup>4πξ</sup> × bottom' },
      { name: 'left side', c: 'p4', z: t => [-v.R, 2 * (1 - t)], note: '→ 0' }],
    marks: () => [{ z: [0, 0.5], label: 'i/2', c: 'p1' }, { z: [0, 1.5], label: '3i/2', c: 'p1' }],
    totalNote: v => '= 2(e<sup>πξ</sup> − e<sup>3πξ</sup>) = ' + fmt(2 * (Math.exp(PI * v.xi) - Math.exp(3 * PI * v.xi)), 4),
    summary: (v, I) => 'bottom = <b>' + fz(I[0], 4) + '</b> &nbsp; target 1 / cosh πξ = <b>' + fmt(1 / Math.cosh(PI * v.xi), 4) + '</b>'
  }));
})();
