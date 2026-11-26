/* Chapter 3, part B: singularities and meromorphic functions; the argument principle */
(function () {
  'use strict';
  const CA = window.CA, C = CA.C, TAU = CA.TAU, fmt = CA.fmt, fz = CA.fz;
  const WHITE = CA.WHITE, PI = Math.PI;

  /* compress the modulus so curves that run far from 0 stay on screen; arguments are unchanged */
  const logr = w => { const m = C.abs(w); if (!(m > 0) || !isFinite(m)) return m === 0 ? [0, 0] : [NaN, NaN]; const s = Math.log(1 + m) / m; return [w[0] * s, w[1] * s]; };
  function logPlane(Q, maxAbs) {
    const span = Math.max(1.1, Math.log(1 + maxAbs) * 1.12);
    Q.view([0, 0], span).begin({ grid: false });
    Q.seg([-99, 0], [99, 0], { c: 'plot-axis', w: 1 }).seg([0, -99], [0, 99], { c: 'plot-axis', w: 1 });
    [1, 10, 100, 1000].forEach(R => { const r = Math.log(1 + R); if (r < span * 1.4) { Q.circle([0, 0], r, { c: 'plot-grid', w: 1 }); if (r * 0.7071 < span * 0.8) Q.label([r * 0.7071, r * 0.7071], '|w| = ' + R, { c: 'muted', size: 10.5, dx: 3, dy: -3 }); } });
  }
  CA.logr = logr; CA.logPlane = logPlane;

  /* ------------------------------------------------------------------ 3.3 */
  CA.section('c3', {
    id: 'c3-singularities', num: '3.3', title: 'Singularities and meromorphic functions', ref: '§3 Singularities and meromorphic functions', page: 83,
    blurb: 'Removable, pole, essential. Casorati–Weierstrass and the Riemann sphere.',
    html: String.raw`
<p class="lede">An isolated singularity is a point \(z_0\) such that \(f\) is holomorphic in a punctured disc around it. There are exactly three possibilities, and they are distinguished by how \(|f(z)|\) behaves as \(z \to z_0\): it stays bounded, it tends to infinity, or it does neither.</p>

<div class="thm" data-label="Theorem 3.1, Corollary 3.2 and Theorem 3.3">
<p><b>Riemann's theorem on removable singularities.</b> If \(f\) is holomorphic on \(\Om \setminus \{z_0\}\) and bounded near \(z_0\), then \(f\) extends to a holomorphic function on \(\Om\).</p>
<p><b>Poles.</b> An isolated singularity \(z_0\) is a pole if and only if \(|f(z)| \to \infty\) as \(z \to z_0\).</p>
<p><b>Casorati–Weierstrass.</b> If \(z_0\) is an <i>essential</i> singularity (neither removable nor a pole), then the image of every punctured disc \(D_r(z_0) \setminus \{z_0\}\) under \(f\) is dense in \(\C\).</p>
</div>

<div class="idea" data-label="Why it is true">
<p><b>Riemann.</b> Take a disc \(D \ni z_0\) with boundary \(C\) and a point \(z \neq z_0\) in it. Use a keyhole with two holes, one around \(z\) and one around \(z_0\). The hole at \(z\) gives \(2\pi i f(z)\) as usual. The hole at \(z_0\) contributes at most \(\frac{\sup|f|}{\operatorname{dist}}\cdot 2\pi\eps \to 0\), because \(f\) is bounded. So \(f(z) = \frac{1}{2\pi i}\int_C\frac{f(\zeta)}{\zeta - z}\dzeta\) for all \(z \neq z_0\), and the right side is holomorphic in all of \(D\), including at \(z_0\).</p>
<p><b>Poles.</b> If \(|f| \to \infty\) then \(1/f\) is bounded near \(z_0\), hence removable, with value \(0\) there.</p>
<p><b>Casorati–Weierstrass.</b> Suppose the image misses a disc \(|w' - w| < \delta\). Then \(g = 1/(f - w)\) is bounded by \(1/\delta\), so it extends holomorphically. If \(g(z_0) \neq 0\), \(f = w + 1/g\) is holomorphic at \(z_0\). If \(g(z_0) = 0\), \(f\) has a pole. Either way the singularity was not essential.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="casorati" data-title="What a small punctured disc is mapped to">The right panel shows \(f(z)\) for several thousand points of the punctured disc \(0 < |z| < r\), coloured by the direction of \(z\). Shrink \(r\). For a removable singularity the image contracts to one point. For a pole it retreats towards infinity. For \(e^{1/z}\) it keeps covering the whole plane however small \(r\) is. Drag the target \(w\): the red points on the left are solutions of \(f(z) = w\) inside the disc, and for the essential singularity there are infinitely many, piling up at \(0\).</div>

<h2>The point at infinity</h2>
<div class="thm" data-label="Meromorphic functions, the extended plane, and Theorem 3.4">
<p>A function is <b>meromorphic</b> on \(\Om\) if it is holomorphic except at a set of poles with no limit point in \(\Om\). The behaviour of \(f\) at infinity is by definition the behaviour of \(F(z) = f(1/z)\) at \(0\): \(f\) has a pole, a removable or an essential singularity at \(\infty\) according to what \(F\) has at \(0\).</p>
<p><b>Theorem 3.4.</b> The functions meromorphic on the extended plane \(\C \cup \{\infty\}\) are exactly the rational functions.</p>
<p><b>Riemann sphere.</b> Stereographic projection from the north pole \(N = (0, 0, 1)\) of the sphere of diameter 1 resting on the plane at the origin identifies \(\C\) with the sphere minus \(N\):
\[ z = x + iy \;\longleftrightarrow\; (X, Y, Z) = \Big(\frac{x}{|z|^2 + 1}, \frac{y}{|z|^2 + 1}, \frac{|z|^2}{|z|^2 + 1}\Big), \]
and \(N\) plays the role of \(\infty\).</p>
</div>
<div class="idea" data-label="Why Theorem 3.4 holds: subtract the principal parts">
<p>A function meromorphic on the extended plane has finitely many poles: they cannot accumulate anywhere, including at \(\infty\). Subtract from \(f\) its principal part at each finite pole, and its principal part at infinity, which is a polynomial. What is left is entire and bounded, so it is constant by Liouville. Hence \(f\) is a sum of principal parts and a constant: a rational function, written in partial fractions.</p>
</div>

<div class="demo" data-demo="sphere" data-title="Stereographic projection">A point \(z\) of the plane and the point where the line from \(N\) to \(z\) meets the sphere. The circle \(|w| = |z|\) becomes a circle of latitude, and the line through \(0\) and \(z\) becomes a meridian through \(N\): lines are the circles that pass through \(\infty\). The violet point is \(1/z\). On the sphere, \(z \mapsto 1/z\) is a half-turn about the horizontal axis through the centre that lies over the real axis, which is why \(0\) and \(\infty\) are on an equal footing.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Classify by taking a limit.</b> \(\dfrac{\sin z}{z}\), \(\dfrac{1 - \cos z}{z^2}\), \(\dfrac{1}{e^z - 1}\), \(e^{1/z}\), and \(e^z\) at \(\infty\).</summary><div class="sol">
<p>\(\sin z/z \to 1\) and \((1 - \cos z)/z^2 \to \tfrac12\): bounded, hence removable. \(e^z - 1\) has a simple zero at \(0\) (derivative \(1\)), so \(1/(e^z - 1)\) has a simple pole, and likewise at each \(2\pi i k\). For \(e^{1/z}\): along \(z = t > 0\) it tends to \(\infty\), along \(z = -t\) it tends to \(0\), so the modulus has no limit, finite or infinite: essential. \(e^z\) at \(\infty\) is \(e^{1/z}\) at \(0\): essential. A polynomial of degree \(n\) has a pole of order \(n\) at \(\infty\).</p>
</div></details>

<details class="ex"><summary><b>A weaker hypothesis for removability.</b> If \(|f(z)| \le A|z - z_0|^{-1 + \eps}\) near \(z_0\), the singularity is removable. <span class="src">Exercise 13</span></summary><div class="sol">
<p>\(g(z) = (z - z_0)f(z)\) satisfies \(|g(z)| \le A|z - z_0|^\eps \to 0\), so \(g\) is bounded and extends holomorphically with \(g(z_0) = 0\). Then \(g(z) = (z - z_0)h(z)\) with \(h\) holomorphic, and \(f = h\) away from \(z_0\). The same reasoning shows that a pole of order \(n\) must grow at least like \(|z - z_0|^{-n}\): there is nothing between "bounded" and "at least \(1/|z - z_0|\)".</p>
</div></details>

<details class="ex"><summary><b>Casorati–Weierstrass against injectivity.</b> An injective entire function is \(az + b\) with \(a \neq 0\). <span class="src">Exercise 14</span></summary><div class="sol">
<p>Look at \(f\) at infinity, that is at \(g(z) = f(1/z)\) near \(0\). If the singularity were essential, \(g(\{0 < |z| < 1\}) = f(\{|z| > 1\})\) would be dense. But \(f(\{|z| < 1\})\) is a non-empty open set (<a href="#c3-argument">open mapping theorem</a>), so the two images would intersect, contradicting injectivity. If it were removable, \(f\) would be bounded, hence constant, not injective. So it is a pole, and \(f\) is a polynomial (subtract the principal part at infinity and apply Liouville). A polynomial of degree \(n \ge 2\) is not injective: either it has two distinct roots, or it is \(a(z - z_1)^n\), which takes each non-zero value \(n\) times. So \(n = 1\).</p>
</div></details>

<details class="ex"><summary><b>Partial fractions are a theorem about the sphere.</b></summary><div class="sol">
<p>The proof of Theorem 3.4 is an algorithm: a rational function equals the sum of its principal parts at its finite poles plus a polynomial, its principal part at infinity. For instance \(\dfrac{z^3}{z^2 - 1}\): at \(z = \pm 1\) the residues are \(\tfrac12\) each, and at infinity the function is \(z + O(1/z)\), so \(\dfrac{z^3}{z^2 - 1} = z + \dfrac{1/2}{z - 1} + \dfrac{1/2}{z + 1}\). No system of linear equations is needed.</p>
</div></details>

<details class="ex"><summary><b>The same keyhole with two holes.</b> Where else does the proof of Riemann's theorem appear?</summary><div class="sol">
<p>It is Exercise 6 of Chapter 2 again: a point where \(f\) is merely bounded costs nothing in a contour integral, because the contour around it can be made arbitrarily short. The Cauchy integral formula itself used this for \(\frac{f(\zeta) - f(z)}{\zeta - z}\). Whenever you can show a function is bounded near a point, you may treat it as holomorphic there.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>To classify a singularity, examine \(|f|\): bounded, tending to \(\infty\), or neither. To exploit a missed value \(w\), look at \(1/(f - w)\), which is bounded.</p>
</div>`
  });

  CA.demo('casorati', box => {
    box.tries([
      { label: 'Shrink the disc', note: 'For e^{1/z} the image never thins out: every neighbourhood of 0 is spread over the whole plane.', go: async a => { a.pick(sel, 'ess'); await a.slide(lr, 0, 0.6); await a.slide(lr, -2, 4.5); } },
      { label: 'Compare with a pole', note: 'For 1/z the image retreats outside a growing circle. That is |f| → ∞.', go: async a => { a.pick(sel, 'pole'); await a.slide(lr, 0, 0.6); await a.slide(lr, -1.2, 3.5); } },
      { label: 'Compare with a removable point', note: 'For sin z / z the image shrinks to the single point 1.', go: async a => { a.pick(sel, 'rem'); await a.slide(lr, 0, 0.6); await a.slide(lr, -2, 3.5); } }
    ]);
    const P = box.plane({ span: 1.1, label: 'the punctured disc 0 < |z| < r' });
    const Q = box.plane({ span: 3, label: 'its image under f; drag the target w' });
    const asin = w => { const s = C.sqrt(C.sub([1, 0], C.mul(w, w))); const l = C.log(C.add(C.mul([0, 1], w), s)); return [l[1], -l[0]]; };
    const F = {
      ess: { name: 'e^{1/z}: essential', f: z => C.exp(C.inv(z)), pre: w => { const L = C.log(w), out = []; for (let k = -400; k <= 400; k++) out.push(C.inv(C.add(L, [0, TAU * k]))); return out; }, inf: true },
      ess2: { name: 'sin(1/z): essential', f: z => C.sin(C.inv(z)), pre: w => { const a = asin(w), out = []; for (let k = -300; k <= 300; k++) { out.push(C.inv(C.add(a, [TAU * k, 0]))); out.push(C.inv(C.add(C.sub([PI, 0], a), [TAU * k, 0]))); } return out; }, inf: true },
      pole: { name: '1/z: simple pole', f: C.inv, pre: w => [C.inv(w)] },
      pole2: { name: '1/z²: double pole', f: z => C.inv(C.mul(z, z)), pre: w => { const s = C.inv(C.sqrt(w)); return [s, C.neg(s)]; } },
      rem: { name: 'sin z / z: removable', f: z => C.div(C.sin(z), z), pre: () => [] }
    };
    const sel = box.select('f(z)', Object.keys(F).map(k => [k, F[k].name]), 'ess');
    const lr = box.slider('r', { min: -2, max: 0, step: 0.02, value: -0.3, fmt: v => fmt(Math.pow(10, v), 3) });
    const hw = Q.handle({ z: [1.3, 0.9], c: 'p1', label: 'w' });
    box.draw = () => {
      const S = F[sel.value], r = Math.pow(10, lr.value);
      P.begin();
      P.circle([0, 0], r, { c: 'p2', w: 1.6, fill: 'p2', fa: 0.12 });
      Q.begin();
      const ctx = Q.ctx, rings = 64, per = 128, rgb = [0, 0, 0, 0];
      for (let i = 0; i < rings; i++) {
        const rad = r * Math.pow(10, -2.2 * i / rings) * 0.999;
        for (let j = 0; j < per; j++) {
          const th = TAU * (j + (i % 2) / 2) / per, w = S.f(C.polar(rad, th));
          if (!isFinite(w[0]) || !isFinite(w[1])) continue;
          const q = Q.px(w);
          if (q[0] < -2 || q[1] < -2 || q[0] > Q.W + 2 || q[1] > Q.H + 2) continue;
          CA.phaseColor([Math.cos(th), Math.sin(th)], rgb, 0, 'plain');
          ctx.fillStyle = 'rgb(' + (rgb[0] | 0) + ',' + (rgb[1] | 0) + ',' + (rgb[2] | 0) + ')';
          ctx.fillRect(q[0] - 0.9, q[1] - 0.9, 1.8, 1.8);
        }
      }
      const pre = S.pre(hw.z).filter(z => isFinite(z[0]) && C.abs(z) < r && C.abs(z) > 0);
      pre.forEach(z => P.dot(z, { c: 'p1', r: 2.6 }));
      P.dot([0, 0], { c: 'p2', hollow: true, r: 4 });
      P.end(); Q.end();
      box.say('r = ' + fmt(r, 3) + ' &nbsp; solutions of f(z) = w found in the punctured disc: <b>' + (S.inf ? pre.length + ' shown, infinitely many in all' : pre.length) + '</b><br>' +
        (sel.value === 'rem' ? 'As r → 0 the image shrinks to the single value 1: define f(0) = 1 and the singularity is gone.' :
          S.inf ? 'However small r is, the image is dense in ℂ and the target is hit again and again (here e^{1/z} omits only the value 0).' :
            'As r → 0 the image is pushed out past |w| = ' + CA.fsci(sel.value === 'pole' ? 1 / r : 1 / (r * r)) + '. A target w is reached only while r is large enough.'));
    };
  });

  CA.demo('sphere', box => {
    box.tries([
      { label: 'Send z far away', note: 'As z leaves every bounded set, its point on the sphere climbs to the north pole N.', go: a => { const t0 = C.arg(hz.z); return a.path(hz, e => C.polar(0.4 + 2.5 * e * e, t0 + 0.7 * e), 4); } },
      { label: 'Onto the unit circle', note: 'The unit circle is the equator; z and 1/z sit at the same height.', go: a => a.move(hz, [0.6, 0.8], 1.6) },
      { label: 'Towards 0', note: 'Near 0 the sphere point is at the south pole, and 1/z has flown off towards N.', go: a => a.move(hz, [0.16, 0.1], 2) }
    ]);
    const P = box.plane({ span: 3, label: 'the plane: drag z' });
    const Q = box.plane({ span: 1.3, center: [0, 0.42], grid: false, axes: false, label: 'the sphere, seen from the side' });
    const hz = P.handle({ z: [1.3, 0.8], c: 'p1', label: 'z' });
    const az = box.slider('turn the view', { min: -180, max: 180, step: 1, value: 28, fmt: v => v + '°' });
    const el = 0.4, ce = Math.cos(el), se = Math.sin(el);
    let spin = true;
    az.el.addEventListener('input', () => { spin = false; });
    box.animated = true;
    box.draw = () => {
      const a = (az.value + (spin ? box.t * 7 : 0)) * PI / 180, ca = Math.cos(a), sa = Math.sin(a), z = hz.z, rz = C.abs(z);
      const proj = p => { const x1 = p[0] * ca + p[1] * sa, y1 = -p[0] * sa + p[1] * ca; return [x1, y1 * se + p[2] * ce]; };
      const front = p => { const y1 = -p[0] * sa + p[1] * ca; return -y1 * ce + (p[2] - 0.5) * se > 0; };
      const st = w => { const d = w[0] * w[0] + w[1] * w[1] + 1; return [w[0] / d, w[1] / d, (d - 1) / d]; };
      const onSphere = (pts, style) => {
        let seg = [], cur = null;
        const flush = () => { if (seg.length > 1) Q.poly(seg.map(proj), cur ? style : Object.assign({}, style, { alpha: 0.28, w: (style.w || 1.5) * 0.8 })); };
        pts.forEach(p => { const f = front(p); if (cur !== null && f !== cur) { seg.push(p); flush(); seg = []; } cur = f; seg.push(p); });
        flush();
      };
      const lat = rho => { const out = []; for (let k = 0; k <= 96; k++) out.push(st(C.polar(rho, TAU * k / 96))); return out; };
      const mer = phi => { const out = [[0, 0, 0]]; for (let k = 1; k < 96; k++) out.push(st(C.polar(Math.tan(PI * k / 192), phi))); out.push([0, 0, 1]); return out; };
      // left: the plane
      P.begin();
      P.circle([0, 0], 1, { c: 'plot-axis', dash: [4, 4], w: 1 });
      P.circle([0, 0], rz, { c: 'p4', w: 1.8 });
      const dir = rz > 0 ? C.sc(z, 1 / rz) : [1, 0];
      P.seg(C.sc(dir, -9), C.sc(dir, 9), { c: 'p3', w: 1.8 });
      P.dot(C.inv(z), { c: 'p5', r: 4.5, label: '1/z' });
      P.end();
      // right: the sphere
      Q.begin({ grid: false });
      for (let k = -2; k <= 2; k++) {
        Q.poly([proj([k, -2.4, 0]), proj([k, 2.4, 0])], { c: k === 0 ? 'plot-axis' : 'plot-grid', w: 1 });
        Q.poly([proj([-2.4, k, 0]), proj([2.4, k, 0])], { c: k === 0 ? 'plot-axis' : 'plot-grid', w: 1 });
      }
      const ctr = proj([0, 0, 0.5]);
      Q.circle(ctr, 0.5, { c: 'muted', w: 1.2, fill: 'p2', fa: 0.07 });
      [0.5, 1, 2].forEach(rho => onSphere(lat(rho), { c: 'muted', w: 1 }));
      for (let k = 0; k < 6; k++) { onSphere(mer(PI * k / 6), { c: 'muted', w: 1 }); onSphere(mer(PI * k / 6 + PI), { c: 'muted', w: 1 }); }
      onSphere(lat(rz), { c: 'p4', w: 2.2 });
      const phi = C.arg(z);
      onSphere(mer(phi), { c: 'p3', w: 2.2 }); onSphere(mer(phi + PI), { c: 'p3', w: 2.2 });
      const N = [0, 0, 1], Zs = st(z), zp = [z[0], z[1], 0];
      Q.poly([proj(N), proj(zp)], { c: 'p1', w: 1.3, dash: [5, 4] });
      Q.dot(proj(zp), { c: 'p1', hollow: true, r: 4 });
      Q.dot(proj(st(C.inv(z))), { c: 'p5', r: 4.5 });
      Q.dot(proj(Zs), { c: 'p1', r: 5.5 });
      Q.dot(proj(N), { c: 'ink', r: 4, label: 'N = ∞' });
      Q.dot(proj([0, 0, 0]), { c: 'ink', r: 3, label: '0', dy: 15 });
      Q.end();
      box.say('z = ' + fz(z, 2) + ' &nbsp;↔&nbsp; (X, Y, Z) = (' + fmt(Zs[0], 3) + ', ' + fmt(Zs[1], 3) + ', ' + fmt(Zs[2], 3) + ') &nbsp; height Z = |z|²/(|z|² + 1). Drag z far away: the point climbs to N.');
    };
  });

  /* ------------------------------------------------------------------ 3.4 */
  CA.section('c3', {
    id: 'c3-argument', num: '3.4', title: 'The argument principle and applications', ref: '§4 The argument principle and applications', page: 89,
    blurb: 'Counting zeros by winding numbers. Rouché, the open mapping theorem, maximum modulus.',
    html: String.raw`
<p class="lede">The integral of \(f'/f\) around a closed curve counts zeros minus poles inside. Geometrically it measures how many times the image curve \(f \circ \gamma\) winds around the origin. Because the count is an integer, it cannot change under small perturbations, and three major theorems follow from that rigidity.</p>

<div class="thm" data-label="Theorems 4.1, 4.3, 4.4, 4.5 and Corollary 4.6">
<p><b>Argument principle.</b> If \(f\) is meromorphic in an open set containing a circle \(C\) and its interior, with no zeros or poles on \(C\), then
\[ \frac{1}{2\pi i}\int_C\frac{f'(z)}{f(z)}\dz = (\text{number of zeros inside } C) - (\text{number of poles inside } C), \]
counted with multiplicity. The same holds for toy contours.</p>
<p><b>Rouché.</b> If \(f\) and \(g\) are holomorphic in an open set containing \(C\) and its interior and \(|f(z)| > |g(z)|\) for all \(z \in C\), then \(f\) and \(f + g\) have the same number of zeros inside \(C\).</p>
<p><b>Open mapping.</b> A non-constant holomorphic function on a region maps open sets to open sets.</p>
<p><b>Maximum modulus.</b> A non-constant holomorphic function on a region \(\Om\) cannot attain a maximum of \(|f|\) in \(\Om\). If \(\Om\) has compact closure and \(f\) is continuous on \(\overline\Om\), then \(\sup_{\Om}|f| \le \sup_{\overline\Om \setminus \Om}|f|\).</p>
</div>

<div class="idea" data-label="Why it is true">
<p><b>Argument principle.</b> Near a zero of order \(n\), \(f = (z - z_0)^n g\) gives \(\dfrac{f'}{f} = \dfrac{n}{z - z_0} + \dfrac{g'}{g}\): a simple pole with residue \(n\). Near a pole of order \(n\) the residue is \(-n\). Apply the residue formula to \(f'/f\). Since \(f'/f\) is the derivative of \(\log f\), the integral is the total change of \(\arg f\) around the curve divided by \(2\pi\).</p>
<p><b>Rouché.</b> For \(t \in [0, 1]\) let \(f_t = f + tg\). On \(C\), \(|f_t| \ge |f| - |g| > 0\), so \(n_t = \frac{1}{2\pi i}\int_C f_t'/f_t\) is defined, continuous in \(t\), and integer valued. Hence constant: \(n_0 = n_1\).</p>
<p><b>Open mapping.</b> Let \(w_0 = f(z_0)\) and choose a small circle around \(z_0\) on which \(f(z) \neq w_0\), so \(|f(z) - w_0| \ge \eps\) there. For \(|w - w_0| < \eps\) write \(f(z) - w = \big(f(z) - w_0\big) + (w_0 - w)\). By Rouché it has as many zeros inside the circle as \(f(z) - w_0\), at least one. So the whole disc \(|w - w_0| < \eps\) is in the image.</p>
<p><b>Maximum modulus.</b> If \(|f|\) had a maximum at an interior point \(z_0\), the image of a small disc around \(z_0\) would be an open set containing \(f(z_0)\), and so would contain points of larger modulus.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="argprinciple" data-title="Count zeros by counting turns">Left: the phase portrait of \(f\) with a circle \(\gamma\). Right: the curve \(f \circ \gamma\), with the distance from the origin compressed logarithmically so that large loops stay visible. The number of times the right-hand curve winds around \(0\) equals zeros minus poles inside \(\gamma\). Enlarge the circle over another zero and the curve gains a turn; pass over a pole and it loses one.</div>

<div class="demo" data-demo="rouche" data-title="Rouché: the dog on a leash">Split a function as \(f + g\). A walker traces \(f(z)\) as \(z\) goes round the circle, and a dog at \(f(z) + g(z)\) is tied to the walker by the leash \(g(z)\). If the leash is always shorter than the walker's distance to the tree at \(0\), that is \(|g| < |f|\), the dog must circle the tree as many times as the walker does. Change which term plays the role of \(f\) and vary \(R\) to locate the zeros of \(z^4 - 6z + 3\): four in \(|z| < 2\), one in \(|z| < 1\).</div>

<div class="demo" data-demo="openmap" data-title="Open mapping and maximum modulus in one picture">The image of the disc \(D_r(z_0)\). The green disc around \(f(z_0)\) has radius \(\eps = \min_{|z - z_0| = r}|f(z) - f(z_0)|\) and is guaranteed by the proof to lie in the image. The gold point is where \(|f|\) is largest on the closed disc: for a holomorphic \(f\) it is always on the boundary circle. At a critical point, such as \(z_0 = 0\) for \(z^2\), the image is still open; it is covered twice. The last two functions are not holomorphic: one squashes the disc onto a segment and the other has an interior maximum.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Locating zeros in an annulus.</b> How many zeros of \(z^4 - 6z + 3\) satisfy \(1 < |z| < 2\)?</summary><div class="sol">
<p>On \(|z| = 2\): \(|z^4| = 16 > 15 \ge |-6z + 3|\). So the polynomial has as many zeros in \(|z| < 2\) as \(z^4\): four. On \(|z| = 1\): \(|-6z| = 6 > 4 \ge |z^4 + 3|\). So it has as many zeros in \(|z| < 1\) as \(-6z\): one. Neither circle carries a zero, since the strict inequality prevents it. Hence three zeros lie in the annulus. The recipe: on each circle, find the single term that beats the sum of the others.</p>
</div></details>

<details class="ex"><summary><b>The fundamental theorem of algebra, with the count.</b></summary><div class="sol">
<p>Let \(P(z) = a_nz^n + Q(z)\) with \(\deg Q < n\). For \(|z| = R\) large, \(|a_nz^n| = |a_n|R^n > |Q(z)|\). By Rouché \(P\) has exactly as many zeros in \(|z| < R\) as \(a_nz^n\), namely \(n\). Liouville's proof in <a href="#c2-cauchy-formula">Section 2.4</a> gave existence of one root; this gives all \(n\) and a disc that contains them.</p>
</div></details>

<details class="ex"><summary><b>Boundary modulus one forces surjectivity onto the disc.</b> If \(f\) is non-constant and holomorphic near \(\overline\D\) with \(|f| = 1\) on \(|z| = 1\), then \(f(\D) \supset \D\). <span class="src">Exercise 17</span></summary><div class="sol">
<p>First, \(f\) has a zero in \(\D\): otherwise \(1/f\) is holomorphic, and the maximum principle for \(f\) and for \(1/f\) gives \(|f| \le 1\) and \(|f| \ge 1\) in \(\D\), so \(|f| \equiv 1\) and \(f\) is constant (<a href="#c1-holomorphic">Exercise 13 of Chapter 1</a>). Now let \(|w_0| < 1\). On the circle \(|f| = 1 > |w_0| = |-w_0|\), so by Rouché \(f - w_0\) has as many zeros in \(\D\) as \(f\), at least one.</p>
</div></details>

<details class="ex"><summary><b>Maximum modulus as an existence theorem.</b> For points \(w_1, \dots, w_n\) on the unit circle, some \(z\) on the circle has \(\prod_j|z - w_j| \ge 1\), and some \(z\) has the product exactly \(1\). <span class="src">Exercise 15(c)</span></summary><div class="sol">
<p>Let \(f(z) = \prod(z - w_j)\). Then \(|f(0)| = \prod|w_j| = 1\), and the maximum of \(|f|\) on the closed disc is attained on the circle, so some \(|z| = 1\) has \(|f(z)| \ge 1\). At \(z = w_1\) the product is \(0\). The continuous function \(|f|\) on the connected circle takes a value \(\ge 1\) and the value \(0\), so it takes the value \(1\).</p>
</div></details>

<details class="ex"><summary><b>Zeros move continuously.</b> If \(f\) has a simple zero at \(0\) and no other zero in \(|z| \le 1\), then \(f_\eps = f + \eps g\) has a unique zero \(z_\eps\) in the disc for small \(\eps\), and \(\eps \mapsto z_\eps\) is continuous. <span class="src">Exercise 16</span></summary><div class="sol">
<p>Let \(m = \min_{|z| = 1}|f| > 0\) and \(M = \max_{|z| = 1}|g|\). For \(|\eps| < m/M\), \(|\eps g| < |f|\) on the circle, so \(f_\eps\) has exactly one zero inside. For continuity at \(\eps_0\): given a small circle around \(z_{\eps_0}\) on which \(f_{\eps_0} \neq 0\), the same Rouché comparison of \(f_{\eps_0}\) with \((\eps - \eps_0)g\) shows \(f_\eps\) has a zero inside that small circle when \(\eps\) is close to \(\eps_0\), and by uniqueness it is \(z_\eps\).</p>
</div></details>

<details class="ex"><summary><b>An impossible boundary value.</b> No \(f\) holomorphic in \(\D\) and continuous on \(\overline\D\) equals \(1/z\) on the circle. <span class="src">Exercise 22</span></summary><div class="sol">
<p>Consider \(g(z) = zf(z) - 1\), holomorphic in \(\D\), continuous on \(\overline\D\), and zero on the circle. By the maximum principle \(g \equiv 0\), so \(zf(z) = 1\) throughout the disc, which fails at \(z = 0\). Alternatively: \(\int_{|z| = r}f\dz = 0\) for \(r < 1\), and letting \(r \to 1\) gives \(\int_{|z| = 1}\frac{dz}{z} = 0\), which is false.</p>
</div></details>

<details class="ex"><summary><b>Divide out the zero, then use maximum modulus.</b> If \(f : \D \to \D\) is holomorphic with \(f(0) = 0\), then \(|f(z)| \le |z|\).</summary><div class="sol">
<p>\(g(z) = f(z)/z\) has a removable singularity at \(0\). On \(|z| = r < 1\), \(|g| \le 1/r\), so by the maximum principle \(|g| \le 1/r\) on \(|z| \le r\). Let \(r \to 1\): \(|g| \le 1\). This is the Schwarz lemma of <a href="#c8-schwarz">Section 8.3</a>. The technique is general: if you know \(f\) vanishes somewhere, divide by a function with the same zero and boundary modulus \(1\), then apply the maximum principle to the quotient.</p>
</div></details>

<details class="ex"><summary><b>Open mapping as a one-line proof.</b> If the real part of an entire function is bounded, the function is constant. <span class="src">Exercise 15(d)</span></summary><div class="sol">
<p>If \(\re f \le M\) then \(|e^f| = e^{\re f} \le e^M\), so \(e^f\) is a bounded entire function, hence constant, and then \(f\) is constant (it is continuous with values in a discrete set). Or: the image of a non-constant entire function is open, and by <a href="#c3-singularities">Casorati–Weierstrass or Liouville</a> dense, so it cannot lie in a half-plane.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>An integer that depends continuously on a parameter is constant. Rouché, the open mapping theorem, the continuity of zeros and, in Chapter 8, the injectivity of limits of injective maps are all this sentence applied to \(\frac{1}{2\pi i}\int f'/f\).</p>
</div>`
  });

  CA.demo('argprinciple', box => {
    const P = box.plane({ span: 2.4, label: 'z-plane: phase of f, and the circle γ' });
    const Q = box.plane({ span: 3, grid: false, axes: false, label: 'w-plane: the image curve f∘γ (log radial scale)' });
    const hc = P.handle({ z: [0.2, 0.1], c: 'p4', label: 'centre', lc: '#fff' });
    const hr = P.handle({ z: [1.5, 0.1], c: 'p2', label: 'radius', lc: '#fff' });
    const f = box.formula('f(z) =', 'z^3 - 1');
    box.select('examples', [['', '— choose —'], ['z^3 - 1', 'z³ − 1'], ['(z^2 + 1)/(z - 0.5)', '(z² + 1)/(z − ½)'], ['z^4 - 6z + 3', 'z⁴ − 6z + 3'], ['(z - 1)^2/(z + 1)^3', '(z − 1)²/(z + 1)³'], ['exp(z) - 1', 'eᶻ − 1'], ['sin(2z)', 'sin 2z'], ['z^5 + 3z + 1', 'z⁵ + 3z + 1']], '', v => { if (v) f.set(v); });
    let t = 0;
    box.player('travel along γ', dt => { t = (t + dt * 0.1) % 1; });
    box.tries([
      { label: 'Grow the circle over three zeros', note: 'Each zero the circle swallows adds one turn of the image curve around 0.', go: async a => { f.set('z^3 - 1'); await a.move(hc, [0, 0]); await a.move(hr, [0.45, 0], 0.8); await a.move(hr, [1.7, 0], 6); } },
      { label: 'A pole cancels a zero', note: '(z² + 1)/(z − ½): two zeros and one pole inside give winding number 2 − 1 = 1.', go: async a => { f.set('(z^2 + 1)/(z - 0.5)'); await a.move(hc, [0, 0]); await a.move(hr, [1.6, 0], 1.8); } },
      { label: 'Nothing inside', note: 'With no zeros or poles inside, the image curve does not go around 0 at all.', go: async a => { f.set('z^3 - 1'); await a.move(hc, [-1.3, 1]); await a.move(hr, [-0.8, 1], 1.4); } }
    ]);
    box.draw = () => {
      const c = hc.z, r = Math.max(0.05, C.dist(hc.z, hr.z)), n = 1800, img = [], zs = [];
      let mx = 0;
      for (let k = 0; k < n; k++) { const z = C.add(c, C.polar(r, TAU * k / n)); zs.push(z); const w = f.f(z); img.push(w); const m = C.abs(w); if (isFinite(m) && m > mx) mx = m; }
      const wind = CA.winding(img, [0, 0]);
      P.begin({ grid: false }).domain(f.f, { key: f.value });
      P.grid({ axesOnly: true, axisColor: WHITE });
      const closed = zs.concat([zs[0]]);
      P.poly(closed, { c: '#fff', w: 2.4 }).arrows(closed, { c: '#fff', size: 10 }, [0.13, 0.63]);
      const zt = C.add(c, C.polar(r, TAU * t));
      P.dot(zt, { c: '#fff', r: 5.5 });
      CA.wheel(P);
      P.end();
      CA.logPlane(Q, Math.min(mx, 1e6));
      const disp = img.map(CA.logr); disp.push(disp[0]);
      Q.poly(disp, { c: 'p2', w: 2.1, jump: 400 }).arrows(disp, { c: 'p2', size: 9 }, [0.1, 0.35, 0.6, 0.85]);
      Q.cross([0, 0], { c: 'p1', r: 6, label: '0' });
      const wt = CA.logr(f.f(zt));
      Q.seg([0, 0], wt, { c: 'p4', w: 1.2, dash: [4, 3] }).dot(wt, { c: 'p4', r: 5.5, label: 'f(z)' });
      Q.end();
      const ok = isFinite(wind) && Math.abs(wind - Math.round(wind)) < 0.02;
      box.stats(ok ? [
        { k: 'turns of f∘γ around 0', v: String(Math.round(wind)).replace('-', '−'), c: 'c2 big' },
        { k: 'which equals', v: 'zeros − poles', s: 'inside γ, counted with multiplicity' },
        { k: 'reading the left picture', v: 'colour cycles', s: 'count the cycles of the wheel along γ' }
      ] : [{ k: 'turns of f∘γ around 0', v: 'undefined', state: 'bad', s: 'γ passes through or very near a zero or pole. Move the circle.' }]);
      box.say('The dashed gold line joins 0 to the moving point f(z). Press play and count how many times it sweeps all the way round.');
    };
  });

  CA.demo('rouche', box => {
    box.tries([
      { label: 'R = 2, big term z⁴', note: 'On |z| = 2 the term z⁴ wins, so the polynomial has 4 zeros inside.', go: async a => { a.pick(psel, 'quartic'); a.pick(tsel, '0'); await a.slide(Rs, 2, 1.6); } },
      { label: 'R = 1, big term −6z', note: 'On |z| = 1 the term −6z wins, so exactly 1 zero is inside. Three are left in the annulus.', go: async a => { a.pick(psel, 'quartic'); a.pick(tsel, '1'); await a.slide(Rs, 1, 1.6); } },
      { label: 'Where no term wins', note: 'On |z| = 1.4 no single term dominates. Rouché says nothing here, though the count still exists.', go: async a => { a.pick(psel, 'quartic'); a.pick(tsel, '0'); await a.slide(Rs, 1.4, 1.6); } }
    ]);
    const P = box.plane({ span: 2.6, label: 'z-plane: phase of f + g and the circle |z| = R' });
    const Q = box.plane({ span: 3, grid: false, axes: false, label: 'w-plane: walker f (blue), dog f + g (red), leash g (log radial scale)' });
    const PRE = {
      quartic: { name: 'z⁴ − 6z + 3', terms: [['z⁴', z => C.powi(z, 4), 4], ['−6z', z => C.sc(z, -6), 1], ['3', () => [3, 0], 0]] },
      expo: { name: 'eᶻ − 3z⁵', terms: [['−3z⁵', z => C.sc(C.powi(z, 5), -3), 5], ['eᶻ', C.exp, 0]] },
      cubic: { name: 'z³ + z² + 4', terms: [['z³', z => C.powi(z, 3), 3], ['z²', z => C.mul(z, z), 2], ['4', () => [4, 0], 0]] }
    };
    const psel = box.select('function', Object.keys(PRE).map(k => [k, PRE[k].name]), 'quartic', () => fill());
    const tsel = box.select('the term playing f', [['0', '']], '0');
    function fill() { const T = PRE[psel.value].terms; tsel.el.innerHTML = ''; T.forEach((t, i) => { const o = document.createElement('option'); o.value = String(i); o.textContent = t[0] + '  (' + t[2] + ' zeros in any disc about 0)'; tsel.el.appendChild(o); }); tsel.value = '0'; }
    fill();
    const Rs = box.slider('R', { min: 0.2, max: 2.6, step: 0.02, value: 2 });
    box.draw = () => {
      const T = PRE[psel.value].terms, i0 = +tsel.value || 0, R = Rs.value;
      const ff = T[i0][1], gg = z => { let s = [0, 0]; T.forEach((t, i) => { if (i !== i0) s = C.add(s, t[1](z)); }); return s; };
      const tot = z => C.add(ff(z), gg(z));
      const n = 1440, fw = [], sw = [];
      let margin = Infinity, mx = 0;
      for (let k = 0; k < n; k++) { const z = C.polar(R, TAU * k / n), a = ff(z), b = gg(z), s = C.add(a, b); fw.push(a); sw.push(s); margin = Math.min(margin, C.abs(a) - C.abs(b)); mx = Math.max(mx, C.abs(a), C.abs(s)); }
      P.begin({ grid: false }).domain(tot, { res: 2 });
      P.grid({ axesOnly: true, axisColor: WHITE });
      P.circle([0, 0], R, { c: '#fff', w: 2.4 });
      P.end();
      logPlane(Q, mx);
      for (let k = 0; k < n; k += 30) Q.seg(logr(fw[k]), logr(sw[k]), { c: 'muted', w: 1 });
      const d1 = fw.map(logr), d2 = sw.map(logr); d1.push(d1[0]); d2.push(d2[0]);
      Q.poly(d1, { c: 'p2', w: 1.8 }).poly(d2, { c: 'p1', w: 1.8 });
      Q.cross([0, 0], { c: 'ink', r: 6, label: '0' });
      Q.end();
      const actual = Math.round(CA.winding(sw, [0, 0]));
      box.say('min over the circle of |f| − |g| = <b>' + fmt(margin, 3) + '</b> &nbsp; ' + (margin > 0 ?
        '<span class="ok">Rouché applies.</span> f + g has as many zeros in |z| < ' + fmt(R, 2) + ' as f: <b>' + T[i0][2] + '</b>.' :
        '<span class="no">|f| > |g| fails somewhere on this circle.</span> No conclusion from this choice of f.') +
        '<br>For comparison, the winding number of (f + g)∘γ about 0, which is the true count: <b>' + actual + '</b>');
    };
  });

  CA.demo('openmap', box => {
    box.tries([
      { label: 'A critical point', note: 'At 0 the map z² folds the disc twice over its image, which is still an open disc.', go: async a => { a.pick(sel, 'z2'); await a.move(h0, [0, 0], 1.6); } },
      { label: 'A map that is not open', note: 'Re z flattens the disc to a segment. No disc around the image point fits inside.', go: a => { a.pick(sel, 're'); } },
      { label: 'An interior maximum', note: '1 − |z|² peaks at the origin. A holomorphic function can never do this.', go: async a => { a.pick(sel, 'cap'); await a.move(h0, [0.15, 0.1], 1.4); } }
    ]);
    const P = box.plane({ span: 2, label: 'the disc D_r(z₀)' });
    const Q = box.plane({ span: 3.2, label: 'its image under f' });
    const h0 = P.handle({ z: [0.7, 0.4], c: 'p1', label: 'z₀', constrain: z => C.abs(z) < 0.08 ? [0, 0] : z });
    const F = {
      z2: ['z²', z => C.mul(z, z), true], z3: ['z³ − z', z => C.sub(C.powi(z, 3), z), true], exp: ['eᶻ', C.exp, true], mob: ['1/(z − 2)', z => C.inv(C.sub(z, [2, 0])), true],
      re: ['Re z (not holomorphic)', z => [z[0], 0], false], cap: ['1 − |z|² (not holomorphic)', z => [1 - C.abs2(z), 0], false]
    };
    const sel = box.select('f(z)', Object.keys(F).map(k => [k, F[k][0]]), 'z2');
    const rad = box.slider('r', { min: 0.05, max: 1.2, step: 0.01, value: 0.6 });
    box.draw = () => {
      const S = F[sel.value], f = S[1], z0 = h0.z, r = rad.value, w0 = f(z0);
      P.begin(); Q.begin();
      P.circle(z0, r, { c: 'p2', w: 2, fill: 'p2', fa: 0.14 });
      let eps = Infinity, best = -1, zb = z0;
      const rings = 16, per = 180;
      for (let i = 1; i <= rings; i++) {
        const pts = [];
        for (let j = 0; j <= per; j++) {
          const z = C.add(z0, C.polar(r * i / rings, TAU * j / per)), w = f(z);
          pts.push(w);
          const m = C.abs(w);
          if (m > best + 1e-12) { best = m; zb = z; }
          if (i === rings) eps = Math.min(eps, C.dist(w, w0));
        }
        Q.poly(pts, { c: 'p2', w: i === rings ? 2 : 1, alpha: i === rings ? 1 : 0.45 });
        if (i < rings) P.circle(z0, r * i / rings, { c: 'p2', w: 0.8, alpha: 0.35 });
      }
      if (C.abs(w0) > best) { best = C.abs(w0); zb = z0; }
      if (eps > 1e-6) Q.circle(w0, eps, { c: 'p3', w: 2, fill: 'p3', fa: 0.25 });
      Q.dot(w0, { c: 'p1', r: 4.5, label: 'f(z₀)' });
      const onB = Math.abs(C.dist(zb, z0) - r) < 1e-9;
      P.dot(zb, { c: 'p4', r: 5, label: 'max |f|' }); Q.dot(f(zb), { c: 'p4', r: 5 });
      P.end(); Q.end();
      box.say('ε = min on the boundary circle of |f(z) − f(z₀)| = <b>' + fmt(eps, 4) + '</b> &nbsp; ' + (eps > 1e-6 ? '<span class="ok">the green disc of radius ε lies in the image</span>' : '<span class="no">no disc around f(z₀) lies in the image</span>') +
        '<br>max of |f| on the closed disc = ' + fmt(best, 4) + ', attained ' + (onB ? '<span class="ok">on the boundary circle</span>' : '<span class="no">at an interior point</span>') + (S[2] ? '' : ' &nbsp;(this function is not holomorphic)'));
    };
  });
})();
