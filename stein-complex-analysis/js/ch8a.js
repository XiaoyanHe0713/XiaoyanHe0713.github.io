/* Chapter 8, part A: conformal equivalence and examples; the Dirichlet problem in a strip */
(function () {
  'use strict';
  const CA = window.CA, C = CA.C, TAU = CA.TAU, fmt = CA.fmt, fz = CA.fz;
  const PI = Math.PI, I = [0, 1], ONE = [1, 0];

  CA.chapter({
    id: 'c8', num: 8, title: 'Conformal Mappings', page: 205,
    blurb: 'When two regions are the same to a holomorphic function: explicit maps, the Schwarz lemma, the Riemann mapping theorem, polygons.',
    intro: String.raw`<p class="lede">Earlier chapters studied one holomorphic function at a time. Chapter 8 studies the regions themselves. Two open sets are conformally equivalent when a holomorphic bijection carries one onto the other, and then every question about holomorphic or harmonic functions on one can be moved to the other.</p>
<p>The chapter first collects explicit maps between standard regions and uses them to solve a boundary value problem. It then proves the Riemann mapping theorem: every simply connected proper open subset of the plane is equivalent to the unit disc. The last section returns to explicit formulas, for polygons.</p>`
  });

  /* ------------------------------------------------------------------ 8.1 */
  CA.section('c8', {
    id: 'c8-conformal', num: '8.1', title: 'Conformal equivalence and examples', ref: '§1 Conformal equivalence and examples, §1.1 The disc and upper half-plane, §1.2 Further examples', page: 206,
    blurb: 'Holomorphic bijections, why the derivative never vanishes, and the book’s dictionary of standard maps.',
    html: String.raw`
<p class="lede">A <b>conformal map</b> (or biholomorphism) from \(U\) to \(V\) is a holomorphic bijection \(f : U \to V\). If one exists, \(U\) and \(V\) are <b>conformally equivalent</b>. The name comes from the fact that such maps preserve angles, which follows from \(f' \neq 0\).</p>

<div class="thm" data-label="Proposition 1.1 and Theorem 1.2">
<p><b>Injective implies non-vanishing derivative.</b> If \(f : U \to V\) is holomorphic and injective, then \(f'(z) \neq 0\) for all \(z \in U\). In particular the inverse of \(f\), defined on its range, is holomorphic, so the inverse of a conformal map is conformal.</p>
<p><b>The disc and the half-plane.</b> The map \(F(z) = \dfrac{i - z}{i + z}\) is a conformal map from the upper half-plane \(\H\) onto the unit disc \(\D\), with inverse \(G(w) = i\,\dfrac{1 - w}{1 + w}\).</p>
</div>

<div class="idea" data-label="Why it is true">
<p><b>Proposition 1.1.</b> Suppose \(f'(z_0) = 0\). Then \(f(z) - f(z_0) = a(z - z_0)^k + G(z)\) with \(a \neq 0\), \(k \ge 2\), and \(G\) vanishing to order \(k + 1\). For small \(w \neq 0\) write \(f(z) - f(z_0) - w = \big(a(z - z_0)^k - w\big) + G(z)\). On a small circle the first part dominates \(G\), so by <a href="#c3-argument">Rouché</a> the left side has \(k \ge 2\) zeros inside, and they are distinct because \(f' \neq 0\) near but not at \(z_0\). That contradicts injectivity. The proof idea: near a critical point a holomorphic map is \(k\)-to-one.</p>
<p><b>Theorem 1.2.</b> \(|F(z)| < 1\) says \(z\) is closer to \(i\) than to \(-i\), which is \(\im z > 0\). And \(\im G(w) = \re\dfrac{1 - w}{1 + w} = \dfrac{1 - |w|^2}{|1 + w|^2} > 0\). A direct computation gives \(F \circ G = G \circ F = \mathrm{id}\).</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="mapgallery" data-title="The book’s dictionary of conformal maps">Each entry is one of the examples of Section 1.2. A grid in the domain and its image are drawn in matching colours, and the thick coloured pieces of the boundary show where each part of the boundary goes. The grid lines cross at right angles on both sides. The probe \(z_0\) reports \(f'(z_0)\): its modulus is the local magnification and its argument the local rotation.</div>

<h2>The standard examples</h2>
<div class="scroll-x"><table class="tbl">
<tr><th>Map</th><th>From</th><th>Onto</th><th>What it does</th></tr>
<tr><td>\(z \mapsto z^n\)</td><td>sector \(0 < \arg z < \pi/n\)</td><td>\(\H\)</td><td>opens an angle by the factor \(n\)</td></tr>
<tr><td>\(z \mapsto \dfrac{1 + z}{1 - z}\)</td><td>upper half-disc</td><td>first quadrant</td><td>sends the corner \(1\) to \(\infty\), so two circular arcs become two rays</td></tr>
<tr><td>\(z \mapsto \log z\)</td><td>\(\H\)</td><td>strip \(0 < \im w < \pi\)</td><td>rays become horizontal lines</td></tr>
<tr><td>\(z \mapsto \log z\)</td><td>upper half-disc</td><td>half-strip \(\re w < 0,\ 0 < \im w < \pi\)</td><td>the same map on a smaller region</td></tr>
<tr><td>\(z \mapsto e^{iz}\)</td><td>half-strip \(|\re z| < \tfrac\pi2,\ \im z > 0\)</td><td>right half-disc</td><td>vertical lines become radii</td></tr>
<tr><td>\(z \mapsto -\tfrac12\big(z + \tfrac1z\big)\)</td><td>upper half-disc</td><td>\(\H\)</td><td>flattens the semicircle onto \([-1, 1]\)</td></tr>
<tr><td>\(z \mapsto \sin z\)</td><td>half-strip \(|\re z| < \tfrac\pi2,\ \im z > 0\)</td><td>\(\H\)</td><td>the composition of the previous two with a quarter turn</td></tr>
</table></div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Checking bijectivity by solving the equation.</b> \(f(z) = -\tfrac12(z + 1/z)\) is a conformal map from the upper half-disc to \(\H\). <span class="src">Exercise 5</span></summary><div class="sol">
<p>For \(z = x + iy\), \(\im f(z) = -\tfrac12\big(y - \tfrac{y}{|z|^2}\big) = \tfrac{y}{2}\big(\tfrac{1}{|z|^2} - 1\big)\), positive exactly when \(y > 0\) and \(|z| < 1\) (or \(y < 0\) and \(|z| > 1\)). So \(f\) maps the half-disc into \(\H\). Given \(w \in \H\), the equation \(f(z) = w\) is \(z^2 + 2wz + 1 = 0\). Its two roots have product \(1\), and neither has modulus \(1\) (on the unit circle \(f\) is real), so exactly one lies in the unit disc. By the sign computation that root has \(y > 0\). One solution for each \(w\): a bijection.</p>
</div></details>

<details class="ex"><summary><b>Building a map by composition.</b> Why \(\sin z\) maps the half-strip onto \(\H\).</summary><div class="sol">
<p>With \(\zeta = e^{iz}\), \(\sin z = \dfrac{\zeta - 1/\zeta}{2i} = -\dfrac12\Big(i\zeta + \dfrac{1}{i\zeta}\Big)\). So \(\sin = h \circ r \circ e^{iz}\), where \(e^{iz}\) takes the half-strip to the right half-disc, \(r(\zeta) = i\zeta\) turns it into the upper half-disc, and \(h(w) = -\tfrac12(w + 1/w)\) takes that to \(\H\). Each factor is a bijection between the stated regions, so the composition is. Almost every explicit conformal map is assembled this way, from powers, exponentials, logarithms and fractional linear maps.</p>
</div></details>

<details class="ex"><summary><b>A holomorphic surjection from the disc onto the plane.</b> <span class="src">Exercise 4</span></summary><div class="sol">
<p>Such a map cannot be injective (by Liouville applied to the inverse), but it exists. Map \(\D\) to \(\H\) by \(G\), shift down by \(z \mapsto z - i\) to get the half-plane \(\im z > -1\), and square. The half-plane \(\im z > -1\) contains the closed upper half-plane, whose image under \(z \mapsto z^2\) is already all of \(\C\).</p>
</div></details>

<details class="ex"><summary><b>What a critical point looks like.</b> If \(F(z_0) = F'(z_0) = 0\) and \(F''(z_0) \neq 0\), two curves through \(z_0\) cross at a right angle, with \(F\) real on both, having a minimum on one and a maximum on the other. <span class="src">Exercise 2</span></summary><div class="sol">
<p>Near \(z_0\), \(F(z) = (z - z_0)^2\cdot(\text{non-vanishing})\), and the non-vanishing factor has a holomorphic square root, so \(F = g^2\) with \(g(z_0) = 0\), \(g'(z_0) \neq 0\). Then \(g\) is a local conformal map. \(F\) is real and non-negative where \(g\) is real, real and non-positive where \(g\) is purely imaginary. Pull the real and imaginary axes back by \(g^{-1}\): two curves through \(z_0\), perpendicular because \(g^{-1}\) preserves angles. The same factorisation \(F = g^k\) explains the \(k\)-to-one behaviour used in Proposition 1.1.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>To map a region to the disc or half-plane, simplify it in stages. A fractional linear map sends a boundary point to infinity and turns circles into lines. A power opens or closes an angle. The exponential and logarithm trade strips for sectors. Check each stage on the boundary first: boundaries go to boundaries.</p>
</div>`
  });

  /* helpers that build families of curves */
  const seg = (a, b, n) => { const out = []; for (let k = 0; k <= n; k++) out.push(C.lerp(a, b, k / n)); return out; };
  const arc = (r, t0, t1, n) => { const out = []; for (let k = 0; k <= n; k++) out.push(C.polar(r, t0 + (t1 - t0) * k / n)); return out; };
  const polarGrid = (radii, angles, rmin, rmax, t0, t1) => {
    const cs = [];
    radii.forEach(r => cs.push({ pts: arc(r, t0, t1, 90), c: 'p2' }));
    angles.forEach(t => { const pts = []; for (let k = 0; k <= 80; k++) pts.push(C.polar(rmin * Math.pow(rmax / rmin, k / 80), t)); cs.push({ pts, c: 'p1' }); });
    return cs;
  };
  const cartGrid = (xs, ys, x0, x1, y0, y1) => {
    const cs = [];
    xs.forEach(x => { const pts = []; for (let k = 0; k <= 90; k++) pts.push([x, y0 + (y1 - y0) * Math.pow(k / 90, 1.6)]); cs.push({ pts, c: 'p1' }); });
    ys.forEach(y => cs.push({ pts: seg([x0, y], [x1, y], 120), c: 'p2' }));
    return cs;
  };
  const eighths = [1, 2, 3, 4, 5, 6, 7].map(k => PI * k / 8);
  const thick = (pts, c) => ({ pts, c, w: 3.2 });

  const MAPS = {
    cayley: {
      name: 'F(z) = (i − z)/(i + z): half-plane → disc', f: z => C.div(C.sub(I, z), C.add(I, z)),
      dom: [[0, 1.7], 3.4], img: [[0, 0], 1.25], z0: [0.6, 0.9],
      curves: () => {
        const cs = [];
        [0.25, 0.5, 1, 2, 4].forEach(y => { const pts = []; for (let k = 0; k <= 400; k++) pts.push([3 * Math.tan(-1.54 + 3.08 * k / 400), y]); cs.push({ pts, c: 'p2' }); });
        [-3, -2, -1, 0, 1, 2, 3].forEach(x => { const pts = []; for (let k = 0; k <= 120; k++) pts.push([x, 60 * Math.pow(k / 120, 3)]); cs.push({ pts, c: 'p1' }); });
        const ax = []; for (let k = 0; k <= 400; k++) ax.push([Math.tan(-1.565 + 3.13 * k / 400), 0]);
        cs.push(thick(ax, 'p4'));
        return cs;
      }
    },
    power: {
      name: 'z³: sector of angle π/3 → half-plane', f: z => C.powi(z, 3),
      dom: [[0.8, 0.75], 1.25], img: [[0, 1.5], 3.3], z0: [0.8, 0.4],
      curves: () => polarGrid([0.5, 0.8, 1.1, 1.4], [1, 2, 3, 4, 5].map(k => PI * k / 18), 0.02, 1.9, 0, PI / 3)
        .concat([thick(seg([0, 0], [1.9, 0], 60), 'p4'), thick(seg([0, 0], C.polar(1.9, PI / 3), 60), 'p5')])
    },
    quad: {
      name: '(1 + z)/(1 − z): half-disc → first quadrant', f: z => C.div(C.add(ONE, z), C.sub(ONE, z)),
      dom: [[0, 0.5], 1.2], img: [[2.2, 2.2], 2.6], z0: [0.2, 0.5],
      curves: () => polarGrid([0.3, 0.5, 0.7, 0.9], eighths, 0.02, 1, 0, PI).concat([thick(seg([-1, 0], [1, 0], 200), 'p4'), thick(arc(1, 0, PI, 200), 'p5')])
    },
    logH: {
      name: 'log z: half-plane → strip 0 < Im w < π', f: C.log,
      dom: [[0, 1.6], 3.3], img: [[0, 1.57], 2.7], z0: [1, 1],
      curves: () => polarGrid([0.25, 0.5, 1, 2, 4], eighths, 0.02, 30, 0, PI)
        .concat([thick(seg([0.001, 0], [30, 0], 400).map(p => [0.001 * Math.pow(30000, (p[0] - 0.001) / 29.999), 0]), 'p4'), thick(seg([0, 0], [1, 0], 400).map(p => [-0.001 * Math.pow(30000, p[0]), 1e-12]), 'p5')])
    },
    logD: {
      name: 'log z: half-disc → half-strip', f: C.log,
      dom: [[0, 0.5], 1.2], img: [[-1.5, 1.57], 2.4], z0: [0.3, 0.4],
      curves: () => polarGrid([0.1, 0.2, 0.4, 0.7], eighths, 0.005, 1, 0, PI)
        .concat([thick(arc(1, 0, PI, 120), 'p6'), thick(seg([0, 0], [1, 0], 300).map(p => [0.005 * Math.pow(200, p[0]), 0]), 'p4'), thick(seg([0, 0], [1, 0], 300).map(p => [-0.005 * Math.pow(200, p[0]), 1e-12]), 'p5')])
    },
    expi: {
      name: 'e^{iz}: half-strip → right half-disc', f: z => C.exp([-z[1], z[0]]),
      dom: [[0, 1.5], 2.3], img: [[0.5, 0], 1.15], z0: [0.5, 0.6],
      curves: () => cartGrid([-3, -2, -1, 0, 1, 2, 3].map(k => PI * k / 8), [0.25, 0.5, 1, 1.5, 2.2], -PI / 2, PI / 2, 0, 6)
        .concat([thick(seg([-PI / 2, 0], [PI / 2, 0], 120), 'p4'), thick(seg([PI / 2, 0], [PI / 2, 8], 200), 'p5'), thick(seg([-PI / 2, 0], [-PI / 2, 8], 200), 'p6')])
    },
    jouk: {
      name: '−½(z + 1/z): half-disc → half-plane', f: z => C.sc(C.add(z, C.inv(z)), -0.5),
      dom: [[0, 0.5], 1.2], img: [[0, 1.6], 3.3], z0: [0.3, 0.5],
      curves: () => polarGrid([0.15, 0.25, 0.4, 0.6, 0.8], eighths, 0.03, 1, 0, PI)
        .concat([thick(arc(1, 0, PI, 200), 'p5'), thick(seg([0, 0], [1, 0], 300).map(p => [0.03 * Math.pow(1 / 0.03, p[0]), 0]), 'p4'), thick(seg([0, 0], [1, 0], 300).map(p => [-0.03 * Math.pow(1 / 0.03, p[0]), 0]), 'p6')])
    },
    sine: {
      name: 'sin z: half-strip → half-plane', f: C.sin,
      dom: [[0, 1.5], 2.3], img: [[0, 1.6], 3.3], z0: [0.5, 0.6],
      curves: () => cartGrid([-3, -2, -1, 0, 1, 2, 3].map(k => PI * k / 8), [0.25, 0.5, 1, 1.5, 2], -PI / 2, PI / 2, 0, 4)
        .concat([thick(seg([-PI / 2, 0], [PI / 2, 0], 120), 'p4'), thick(seg([PI / 2, 0], [PI / 2, 4], 200), 'p5'), thick(seg([-PI / 2, 0], [-PI / 2, 4], 200), 'p6')])
    }
  };

  CA.demo('mapgallery', box => {
    const P = box.plane({ span: 3, label: 'domain' });
    const Q = box.plane({ span: 3, label: 'image; slide “morph” to watch the domain turn into it' });
    const h0 = P.handle({ z: [0.6, 0.9], c: 'p3', label: 'z₀' });
    let cache = null;
    const sel = box.select('map', Object.keys(MAPS).map(k => [k, MAPS[k].name]), 'cayley', v => { h0.z = MAPS[v].z0.slice(); cache = null; });
    const mo = box.slider('morph', { min: 0, max: 1, step: 0.01, value: 1 });
    box.tries([
      { label: 'Watch it happen', note: 'Every point slides in a straight line from z to f(z). The grid lines cross at right angles at the start and again at the end.', go: async a => { await a.slide(mo, 0, 0.7); await a.slide(mo, 1, 4.5); } },
      { label: 'Open a sector', note: 'z³ triples every angle at 0, turning a 60° wedge into a half-plane.', go: async a => { a.pick(sel, 'power'); await a.slide(mo, 0, 0.5); await a.slide(mo, 1, 4.5); } },
      { label: 'Unroll a half-strip', note: 'sin z: the two vertical sides of the half-strip fold down onto the real axis beyond ±1.', go: async a => { a.pick(sel, 'sine'); await a.slide(mo, 0, 0.5); await a.slide(mo, 1, 4.5); } }
    ]);
    box.draw = () => {
      const M = MAPS[sel.value], tau = mo.value;
      if (!cache) { const cs = M.curves(); cache = cs.map(c => ({ pts: c.pts, img: c.pts.map(M.f), c: c.c, w: c.w })); }
      P.view(M.dom[0], M.dom[1]).begin();
      Q.view(C.lerp(M.dom[0], M.img[0], tau), M.dom[1] + (M.img[1] - M.dom[1]) * tau).begin();
      cache.forEach(c => {
        const st = { c: c.c, w: c.w || 1.2, alpha: c.w ? 1 : 0.75, jump: 260 };
        P.poly(c.pts, st);
        Q.poly(tau >= 1 ? c.img : c.pts.map((p, i) => C.lerp(p, c.img[i], tau)), st);
      });
      const z0 = h0.z, w0 = M.f(z0), d = C.d(M.f, z0), e = M.dom[1] * 0.09;
      P.arrow(z0, C.add(z0, [e, 0]), { c: 'ink', w: 2.4 }).arrow(z0, C.add(z0, [0, e]), { c: 'ink', w: 2.4 });
      if (tau >= 1) {
        const s = M.img[1] * 0.09 / Math.max(C.abs(d), 1e-9);
        Q.arrow(w0, C.add(w0, C.sc(d, s)), { c: 'ink', w: 2.4 }).arrow(w0, C.add(w0, C.sc(C.mul(I, d), s)), { c: 'ink', w: 2.4 });
        Q.dot(w0, { c: 'p3', r: 5, label: 'f(z₀)' });
      } else Q.dot(C.lerp(z0, w0, tau), { c: 'p3', r: 5 });
      P.end(); Q.end();
      box.stats([
        { k: 'magnification |f ′(z₀)|', v: fmt(C.abs(d), 3), c: 'big' },
        { k: 'rotation arg f ′(z₀)', v: fmt(C.arg(d) * 180 / PI, 1) + '°', c: 'big' },
        { k: 'f(z₀)', v: fz(w0, 3), s: 'f ′(z₀) = ' + fz(d, 3) }
      ]);
      box.say('The two black arrows at z₀ are perpendicular. Their images (drawn at a fixed length) are f ′(z₀) times them, so they are perpendicular too.');
    };
  });

  /* ------------------------------------------------------------------ 8.2 */
  CA.section('c8', {
    id: 'c8-dirichlet', num: '8.2', title: 'The Dirichlet problem in a strip', ref: '§1.3 The Dirichlet problem in a strip', page: 212,
    blurb: 'Solve a boundary value problem by transplanting it to the disc with a conformal map.',
    html: String.raw`
<p class="lede">The Dirichlet problem asks for a function \(u\) harmonic in \(\Om\) with prescribed values on the boundary: a steady temperature with the boundary held at given temperatures. In the disc the Poisson integral solves it. Conformal maps carry that solution to other regions, because harmonic functions stay harmonic under holomorphic changes of variable.</p>

<div class="thm" data-label="Lemma 1.3 and the solution in the strip">
<p><b>Lemma 1.3.</b> If \(F : V \to U\) is holomorphic and \(u\) is harmonic on \(U\), then \(u \circ F\) is harmonic on \(V\).</p>
<p><b>The strip.</b> Let \(\Om = \{x + iy : 0 < y < 1\}\) with boundary data \(f_0\) on \(y = 0\) and \(f_1\) on \(y = 1\), continuous and vanishing at infinity. The maps
\[ F(w) = \frac1\pi\log\Big(i\,\frac{1 - w}{1 + w}\Big) : \D \to \Om, \qquad G(z) = \frac{i - e^{\pi z}}{i + e^{\pi z}} : \Om \to \D \]
are inverse conformal maps, and transplanting the Poisson integral gives
\[ u(x, y) = \frac{\sin\pi y}{2}\left(\int_{-\infty}^{\infty}\frac{f_0(x - t)}{\cosh\pi t - \cos\pi y}\,dt + \int_{-\infty}^{\infty}\frac{f_1(x - t)}{\cosh\pi t + \cos\pi y}\,dt\right). \]</p>
</div>

<div class="idea" data-label="Why it is true">
<p><b>The lemma.</b> Harmonicity is local. Near any point of \(U\), \(u = \re H\) for a holomorphic \(H\) (<a href="#c3-fourier">Section 3.7</a>). Then \(u \circ F = \re(H \circ F)\) is the real part of a holomorphic function. The chain rule did all the work.</p>
<p><b>The strip.</b> \(z \mapsto e^{\pi z}\) takes the strip to \(\H\) (the bottom edge to the positive real axis, the top edge to the negative real axis), and the Cayley map takes \(\H\) to \(\D\). Pull the boundary data back to the circle with \(F\), solve there with the Poisson kernel, and push the solution forward with \(G\). Changing variables in the Poisson integral produces the two kernels above (Exercise 7).</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="dirichlet" data-title="One temperature distribution in two regions">The bottom edge of the strip is hot between the two gold handles and cold elsewhere; the top edge switches temperature at the violet handle. Left: the harmonic function with these boundary values. Right: the same function transplanted to the disc by \(F\), where the edges of the strip become arcs of the circle. The level curves correspond under the map. The value at the probe is computed twice, once by the transplant and once by numerically integrating the book's formula for the strip.</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Piecewise constant data in the half-plane.</b> The basic building block.</summary><div class="sol">
<p>In \(\H\) the function \(\frac1\pi\arg(w - a)\), with the argument in \((0, \pi)\), is harmonic (it is the imaginary part of \(\frac1\pi\log(w - a)\)), equals \(0\) on the real axis to the right of \(a\) and \(1\) to the left. So for data equal to \(c_0, c_1, \dots, c_n\) on the intervals cut out by \(a_1 < \cdots < a_n\),
\[ u(w) = c_n + \frac1\pi\sum_{j=1}^{n}(c_{j-1} - c_j)\arg(w - a_j). \]
Geometrically \(\frac1\pi\big(\arg(w - b) - \arg(w - a)\big)\) is the angle under which the interval \([a, b]\) is seen from \(w\), divided by \(\pi\). The demo evaluates exactly this after mapping the strip to \(\H\) by \(e^{\pi z}\).</p>
</div></details>

<details class="ex"><summary><b>A quadrant with mixed boundary values.</b> Find \(u\) harmonic in the first quadrant with \(u = 1\) on \(\{y = 0, x > 1\}\) and on \(\{x = 0, y > 0\}\), and \(u = 0\) on \(\{y = 0, 0 < x < 1\}\). <span class="src">Exercise 8</span></summary><div class="sol">
<p>The map \(w = z^2\) takes the quadrant to \(\H\). The positive real axis goes to itself (\(x \mapsto x^2\)), the positive imaginary axis to the negative real axis. So the data on the real \(w\)-axis are \(1\) for \(w < 0\), \(0\) for \(0 < w < 1\), \(1\) for \(w > 1\). By the building block,
\[ u = 1 + \frac1\pi\big(\arg w - \arg(w - 1)\big), \qquad w = z^2 . \]
Check: for \(w > 1\) both arguments are \(0\); for \(0 < w < 1\), \(\arg(w - 1) = \pi\); for \(w < 0\) both are \(\pi\). The book's hint reaches the same function through a longer chain of maps.</p>
</div></details>

<details class="ex"><summary><b>Uniqueness needs a hypothesis at the boundary.</b> <span class="src">Exercise 9</span></summary><div class="sol">
<p>\(u(z) = \re\dfrac{i + z}{i - z}\) is harmonic in \(\D\) and vanishes on the unit circle except at \(z = i\): for \(|z| = 1\), \(\dfrac{i + z}{i - z}\) is purely imaginary. Yet \(u\) is not zero; it is unbounded near \(i\). So "harmonic with boundary values \(0\)" does not force \(u = 0\) unless \(u\) is bounded, or continuous on the closed disc. With that hypothesis uniqueness follows from the maximum principle (<a href="#c3-fourier">Exercise 19 of Chapter 3</a>).</p>
</div></details>

<details class="ex"><summary><b>The lemma by direct computation.</b> <span class="src">Exercise 6</span></summary><div class="sol">
<p>Using \(\Delta = 4\,\partial_z\partial_{\conj z}\) (<a href="#c1-holomorphic">Exercise 10 of Chapter 1</a>) and \(\partial_{\conj z}F = 0\): \(\partial_{\conj z}(u \circ F) = (u_{\conj w} \circ F)\,\conj{F'}\), and then \(\partial_z\) of that is \((u_{w\conj w} \circ F)\,F'\,\conj{F'}\). So
\[ \Delta(u \circ F) = |F'|^2\,(\Delta u) \circ F . \]
The Laplacian is multiplied by the area magnification, which is why harmonicity is conformally invariant.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>To solve a Dirichlet problem on a region, map it conformally to the disc or half-plane, track where each piece of the boundary goes, solve there, and compose. The solution formula on the new region is the old kernel after a change of variables.</p>
</div>`
  });

  CA.demo('dirichlet', box => {
    box.tries([
      { label: 'Heat the whole top edge', note: 'Every interior temperature rises: each one is a weighted average of the boundary values.', go: async a => { await a.slide(tl, 1, 1.8); await a.slide(tr, 1, 1.8); } },
      { label: 'Narrow the hot spot', note: 'A short hot interval warms only its neighbourhood. Its influence decays exponentially along the strip.', go: a => a.move(b2, [b1.z[0] + 0.15, 0], 2.4) },
      { label: 'Probe near the hot edge', note: 'Close to the boundary the temperature is almost the boundary value right next to it.', go: a => a.move(probe, [(b1.z[0] + b2.z[0]) / 2, 0.06], 2.4) }
    ]);
    const P = box.plane({ center: [0, 0.5], span: 2.3, ratio: 0.46, label: 'the strip 0 < y < 1' });
    const Q = box.plane({ center: [0, 0], span: 1.6, ratio: 0.72, label: 'the disc, via w = G(z)' });
    const onLine = y => z => [CA.clamp(z[0], -2.1, 2.1), y];
    const b1 = P.handle({ z: [-0.6, 0], c: 'p4', constrain: onLine(0) }), b2 = P.handle({ z: [0.5, 0], c: 'p4', constrain: onLine(0) });
    const c1 = P.handle({ z: [0.2, 1], c: 'p5', constrain: onLine(1) });
    const probe = P.handle({ z: [0.9, 0.45], c: 'p3', label: 'probe', constrain: z => [CA.clamp(z[0], -2.1, 2.1), CA.clamp(z[1], 0.04, 0.96)] });
    const tl = box.slider('top edge, left of the handle', { min: 0, max: 1, step: 0.05, value: 0 });
    const tr = box.slider('top edge, right of the handle', { min: 0, max: 1, step: 0.05, value: 0.6 });
    const G = z => { const e = C.exp(C.sc(z, PI)); return C.div(C.sub(I, e), C.add(I, e)); };
    const F = w => C.sc(C.log(C.mul(I, C.div(C.sub(ONE, w), C.add(ONE, w)))), 1 / PI);
    box.draw = () => {
      const x1 = Math.min(b1.z[0], b2.z[0]), x2 = Math.max(b1.z[0], b2.z[0]), xc = c1.z[0];
      // data on the real axis of the half-plane w = e^{πz}: breakpoints and values
      const a = [-Math.exp(PI * xc), 0, Math.exp(PI * x1), Math.exp(PI * x2)], cv = [tr.value, tl.value, 0, 1, 0];
      const uH = (wx, wy) => { let s = cv[4]; for (let j = 0; j < 4; j++) s += (cv[j] - cv[j + 1]) * Math.atan2(wy, wx - a[j]) / PI; return s; };
      const uStrip = (x, y) => { const e = Math.exp(PI * x); return uH(e * Math.cos(PI * y), e * Math.sin(PI * y)); };
      P.begin({ grid: false }).heat(uStrip, { res: 2, lo: 0, hi: 1, bands: 10, mask: (x, y) => y > 0 && y < 1 });
      P.grid({ axesOnly: true });
      P.seg([-9, 0], [9, 0], { c: 'ink', w: 1.5 }).seg([-9, 1], [9, 1], { c: 'ink', w: 1.5 });
      P.end();
      Q.begin({ grid: false }).heat((x, y) => { const z = F([x, y]); return uStrip(z[0], z[1]); }, { res: 2, lo: 0, hi: 1, bands: 10, mask: (x, y) => x * x + y * y < 1 });
      Q.circle([0, 0], 1, { c: 'ink', w: 1.5 });
      Q.dot(G([x1, 0]), { c: 'p4', r: 5 }).dot(G([x2, 0]), { c: 'p4', r: 5 }).dot(G([xc, 1]), { c: 'p5', r: 5 });
      Q.dot(G(probe.z), { c: 'p3', r: 5 });
      Q.dot([1, 0], { c: 'ink', r: 3, label: 'x → −∞' }).dot([-1, 0], { c: 'ink', r: 3, label: 'x → +∞', dx: -52 });
      Q.end();
      // the book's formula, by numerical integration
      const x = probe.z[0], y = probe.z[1], f0 = t => (t > x1 && t < x2 ? 1 : 0), f1 = t => (t < xc ? tl.value : tr.value);
      let s = 0;
      const n = 6000, T = 8, h = 2 * T / n, cy = Math.cos(PI * y);
      for (let k = 0; k < n; k++) { const t = -T + h * (k + 0.5), ch = Math.cosh(PI * t); s += h * (f0(x - t) / (ch - cy) + f1(x - t) / (ch + cy)); }
      s *= Math.sin(PI * y) / 2;
      box.say('u at the probe: by conformal transplant <b>' + fmt(uStrip(x, y), 4) + '</b> &nbsp; by the strip formula (numerical integral) <b>' + fmt(s, 4) + '</b>' +
        '<br>Colours run from blue (0) to red (1); the dark bands are isotherms at multiples of 0.1.');
    };
  });
})();
