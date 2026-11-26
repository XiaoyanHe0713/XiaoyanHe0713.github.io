/* Chapter 8, part B: the Schwarz lemma and automorphisms; the Riemann mapping theorem */
(function () {
  'use strict';
  const CA = window.CA, C = CA.C, TAU = CA.TAU, fmt = CA.fmt, fz = CA.fz;
  const PI = Math.PI, I = [0, 1], ONE = [1, 0];
  const psi = (al, z) => C.div(C.sub(al, z), C.sub(ONE, C.mul(C.conj(al), z)));
  const inD = z => { const a = C.abs(z); return a > 0.95 ? C.sc(z, 0.95 / a) : z; };

  /* ------------------------------------------------------------------ 8.3 */
  CA.section('c8', {
    id: 'c8-schwarz', num: '8.3', title: 'The Schwarz lemma and automorphisms', ref: '§2 The Schwarz lemma; automorphisms of the disc and upper half-plane', page: 218,
    blurb: 'A self-map of the disc fixing 0 shrinks distances. All conformal self-maps of the disc and half-plane.',
    html: String.raw`
<p class="lede">The Schwarz lemma is a few lines long and controls every holomorphic map of the disc into itself. Its first use is to list all conformal maps of the disc onto itself; its second, in the next section, is to drive the proof of the Riemann mapping theorem.</p>

<div class="thm" data-label="Lemma 2.1 (Schwarz)">
<p>Let \(f : \D \to \D\) be holomorphic with \(f(0) = 0\). Then</p>
<p>(i) \(|f(z)| \le |z|\) for all \(z \in \D\);</p>
<p>(ii) if \(|f(z_0)| = |z_0|\) for some \(z_0 \neq 0\), then \(f\) is a rotation;</p>
<p>(iii) \(|f'(0)| \le 1\), and if equality holds then \(f\) is a rotation.</p>
</div>
<div class="idea" data-label="Why it is true">
<p>Since \(f(0) = 0\), the quotient \(g(z) = f(z)/z\) is holomorphic in \(\D\), with \(g(0) = f'(0)\). On \(|z| = r\), \(|g| \le 1/r\), so by the maximum modulus principle \(|g| \le 1/r\) on \(|z| \le r\). Let \(r \to 1\): \(|g| \le 1\). If \(|g|\) equals \(1\) at an interior point, \(g\) attains its maximum inside, so it is a constant of modulus \(1\).</p>
</div>

<div class="demo" data-demo="schwarz" data-title="Every circle about 0 is mapped inside itself">Each \(f\) maps \(\D\) into \(\D\) and fixes \(0\). The image of the circle \(|z| = r\) stays inside the dashed circle \(|w| = r\). The chart shows \(M(r) = \max_{|z| = r}|f|\) lying under the diagonal, and touching it only for a rotation. The ratio \(M(r)/r\) increases with \(r\): that is the maximum principle for \(f(z)/z\).</div>

<div class="thm" data-label="Theorems 2.2, 2.4 and Corollary 2.3">
<p><b>Automorphisms of the disc.</b> For \(\alpha \in \D\) let \(\psi_\alpha(z) = \dfrac{\alpha - z}{1 - \conj\alpha z}\). It is a conformal map of \(\D\) onto itself that interchanges \(0\) and \(\alpha\), and \(\psi_\alpha \circ \psi_\alpha = \mathrm{id}\). Every automorphism of \(\D\) has the form
\[ f(z) = e^{i\theta}\,\frac{\alpha - z}{1 - \conj\alpha z}, \qquad \theta \in \R,\ \alpha \in \D . \]
The automorphisms that fix the origin are the rotations.</p>
<p><b>Automorphisms of the half-plane.</b> Every automorphism of \(\H\) is \(f_M(z) = \dfrac{az + b}{cz + d}\) with \(a, b, c, d\) real and \(ad - bc = 1\), and \(M\) and \(-M\) give the same map: \(\Aut(\H) \cong \mathrm{PSL}_2(\R)\).</p>
</div>
<div class="idea" data-label="Why it is true">
<p><b>Disc.</b> Let \(f\) be an automorphism and \(\alpha\) the point with \(f(\alpha) = 0\). Then \(g = f \circ \psi_\alpha\) is an automorphism with \(g(0) = 0\). Schwarz applied to \(g\) gives \(|g(z)| \le |z|\), and applied to \(g^{-1}\) gives \(|z| \le |g(z)|\). So \(|g(z)| = |z|\) and \(g\) is a rotation. Since \(\psi_\alpha^{-1} = \psi_\alpha\), \(f = g \circ \psi_\alpha\).</p>
<p><b>Half-plane.</b> Conjugate by the Cayley map: \(\Aut(\H) = F^{-1}\Aut(\D)F\). That \(f_M\) preserves \(\H\) is the identity \(\im f_M(z) = \dfrac{\im z}{|cz + d|^2}\). These maps act transitively (use \(z \mapsto az + b\)), and the ones fixing \(i\) correspond to rotations of the disc and are given by rotation matrices. An arbitrary automorphism, followed by some \(f_M\) bringing its value at \(i\) back to \(i\) and by a rotation matrix to correct the derivative, becomes an automorphism fixing \(i\) with derivative \(1\) there, hence the identity.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="autdisc" data-title="Moving the centre of the disc">The map \(e^{i\theta}\psi_\alpha\) sends \(\alpha\) to the centre and the centre to \(e^{i\theta}\alpha\). Circles and diameters of the polar grid become circles orthogonal to the unit circle and circles around a new "centre". Euclidean sizes change a great deal, but the pseudo-hyperbolic distance \(\rho(p, q) = \left|\dfrac{p - q}{1 - \conj q p}\right|\) between the two marked points is unchanged.</div>

<div class="demo" data-demo="auth" data-title="The group of the half-plane">Every automorphism of \(\H\) is a rotation about \(i\), followed by a dilation and a translation. The grey grid is the polar grid of the disc carried to \(\H\) by the Cayley map: circles around \(i\) in the hyperbolic sense and geodesics through \(i\). The coloured grid is its image under \(f_M\).</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>Schwarz in the half-plane.</b> If \(F : \H \to \C\) is holomorphic with \(|F| \le 1\) and \(F(i) = 0\), then \(|F(z)| \le \left|\dfrac{z - i}{z + i}\right|\). <span class="src">Exercise 10</span></summary><div class="sol">
<p>Transplant to the disc. With \(G : \D \to \H\) the inverse Cayley map, \(f = F \circ G\) maps \(\D\) into the closed disc and \(f(0) = F(i) = 0\). If \(f\) is not constant it maps into \(\D\), so \(|f(w)| \le |w|\). Put \(w = \dfrac{i - z}{i + z}\). The general principle: a statement about maps into the disc that vanish at a point becomes a statement on any region once you know the conformal map taking that point to \(0\).</p>
</div></details>

<details class="ex"><summary><b>Normalise, then apply Schwarz.</b> If \(|f| \le M\) on \(D(0, R)\) then \(\left|\dfrac{f(z) - f(0)}{M^2 - \conj{f(0)}f(z)}\right| \le \dfrac{|z|}{MR}\). <span class="src">Exercise 11</span></summary><div class="sol">
<p>Let \(g(z) = f(Rz)/M\), a map \(\D \to \overline\D\), and \(a = g(0)\). If \(|a| < 1\), \(h = \psi_a \circ g\) maps \(\D\) to \(\D\) with \(h(0) = 0\), so \(|h(z)| \le |z|\), that is \(\left|\dfrac{g(0) - g(z)}{1 - \conj{g(0)}g(z)}\right| \le |z|\). Substituting back \(g = f(R\,\cdot)/M\) and replacing \(z\) by \(z/R\) gives the claim. Two normalisations, a dilation in the domain and an automorphism in the target, reduce any bounded function to the hypotheses of the lemma.</p>
</div></details>

<details class="ex"><summary><b>Schwarz–Pick.</b> Every holomorphic \(f : \D \to \D\) satisfies \(\rho(f(z), f(w)) \le \rho(z, w)\) and \(\dfrac{|f'(z)|}{1 - |f(z)|^2} \le \dfrac{1}{1 - |z|^2}\). <span class="src">Exercise 13</span></summary><div class="sol">
<p>Fix \(w\) and apply the lemma to \(h = \psi_{f(w)} \circ f \circ \psi_w\), which maps \(\D\) to \(\D\) and fixes \(0\). \(|h(\zeta)| \le |\zeta|\) with \(\zeta = \psi_w(z)\) reads \(|\psi_{f(w)}(f(z))| \le |\psi_w(z)|\), which is the first inequality since \(\rho(a, b) = |\psi_b(a)|\). \(|h'(0)| \le 1\), computed by the chain rule with \(\psi_w'(0) = |w|^2 - 1\) and \(\psi_{f(w)}'(f(w)) = \dfrac{-1}{1 - |f(w)|^2}\), is the second. Automorphisms give equality because the lemma applies to their inverses as well. Holomorphic self-maps of the disc never increase hyperbolic distance.</p>
</div></details>

<details class="ex"><summary><b>Fixed points.</b> A holomorphic \(f : \D \to \D\) with two distinct fixed points is the identity. Must every such \(f\) have a fixed point? <span class="src">Exercise 12</span></summary><div class="sol">
<p>Let \(a \neq b\) be fixed. Then \(g = \psi_a \circ f \circ \psi_a\) fixes \(0\) and fixes \(c = \psi_a(b) \neq 0\). So \(|g(c)| = |c|\), and by part (ii) of the lemma \(g\) is a rotation; a rotation fixing \(c \neq 0\) is the identity. Hence \(f\) is. For the second question: no. On \(\H\), \(z \mapsto z + 1\) has no fixed point, and conjugating by the Cayley map gives a fixed-point-free automorphism of \(\D\).</p>
</div></details>

<details class="ex"><summary><b>Uniqueness in the Riemann mapping theorem.</b></summary><div class="sol">
<p>If \(F_1, F_2 : \Om \to \D\) are conformal with \(F_j(z_0) = 0\) and \(F_j'(z_0) > 0\), then \(H = F_1 \circ F_2^{-1}\) is an automorphism of \(\D\) fixing \(0\), so \(H(z) = e^{i\theta}z\). Its derivative at \(0\) is \(F_1'(z_0)/F_2'(z_0) > 0\), so \(e^{i\theta} = 1\). The three real parameters of \(\Aut(\D)\) are exactly used up by choosing which point goes to \(0\) and the direction of the derivative there.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>Whenever a holomorphic map sends a disc-like region into a disc-like region, move the relevant points to \(0\) with automorphisms and apply the Schwarz lemma. Equality cases identify the extremal maps.</p>
</div>`
  });

  CA.demo('schwarz', box => {
    box.tries([
      { label: 'Let r tend to 1', note: 'The red image stays inside the dashed circle at every r, and the ratio M(r)/r only increases.', go: async a => { await a.slide(rs, 0.05, 0.6); await a.slide(rs, 0.99, 4.5); } },
      { label: 'The equality case', note: 'For a rotation the image is the dashed circle itself: the only way to touch the bound.', go: a => { a.pick(sel, 'rot'); } },
      { label: 'A function with f ′(0) = 0', note: 'z² is far inside the bound near 0, since its derivative vanishes there.', go: async a => { a.pick(sel, 'sq'); await a.slide(rs, 0.5); } }
    ]);
    const P = box.plane({ span: 1.15, label: 'circles |z| = r' });
    const Q = box.plane({ span: 1.15, label: 'their images under f' });
    const ch = box.chart({ ratio: 1, label: 'M(r) = max of |f| on |z| = r, against r' });
    const a = [0.5, 0];
    const F = {
      bl: ['z(z − ½)/(1 − ½z)', z => C.mul(z, C.div(C.sub(z, a), C.sub(ONE, C.mul(a, z))))],
      sq: ['z²', z => C.mul(z, z)], ex: ['z e^{z − 1}', z => C.mul(z, C.exp(C.sub(z, ONE)))],
      mix: ['(z + z³)/2', z => C.sc(C.add(z, C.powi(z, 3)), 0.5)], sn: ['sin z / sinh 1', z => C.sc(C.sin(z), 1 / Math.sinh(1))],
      rot: ['e^{i}z, a rotation', z => C.mul(C.polar(1, 1), z)]
    };
    const sel = box.select('f(z)', Object.keys(F).map(k => [k, F[k][0]]), 'bl');
    const rs = box.slider('r', { min: 0.05, max: 0.99, step: 0.01, value: 0.7 });
    box.draw = () => {
      const f = F[sel.value][1], r = rs.value;
      const img = rho => { const pts = []; for (let k = 0; k <= 240; k++) pts.push(f(C.polar(rho, TAU * k / 240))); return pts; };
      const M = rho => { let m = 0; for (let k = 0; k < 240; k++) m = Math.max(m, C.abs(f(C.polar(rho, TAU * k / 240)))); return m; };
      P.begin(); Q.begin();
      [P, Q].forEach(pl => pl.circle([0, 0], 1, { c: 'ink', w: 1.6 }));
      [0.2, 0.4, 0.6, 0.8].forEach(rho => { P.circle([0, 0], rho, { c: 'p2', w: 1, alpha: 0.6 }); Q.poly(img(rho), { c: 'p2', w: 1, alpha: 0.6 }); });
      P.circle([0, 0], r, { c: 'p1', w: 2.4 });
      Q.circle([0, 0], r, { c: 'p3', w: 1.6, dash: [5, 4] });
      Q.poly(img(r), { c: 'p1', w: 2.4 });
      P.end(); Q.end();
      const line = [];
      for (let k = 1; k <= 99; k++) line.push([k / 100, M(k / 100)]);
      ch.begin({ x0: 0, x1: 1, y0: 0, y1: 1, xlabel: 'r' });
      ch.line([[0, 0], [1, 1]], { c: 'p3', w: 1.5, dash: [5, 4] }).line(line, { c: 'p1', w: 2.2 }).vline(r, { c: 'muted' });
      ch.legend([{ c: 'p1', text: 'M(r)' }, { c: 'p3', text: 'the bound r' }]);
      ch.end();
      const d = C.d(f, [0, 0]);
      box.say('M(r) = <b>' + fmt(M(r), 4) + '</b> ≤ r = ' + fmt(r, 2) + ' &nbsp; M(r)/r = ' + fmt(M(r) / r, 4) + ' &nbsp; |f ′(0)| = <b>' + fmt(C.abs(d), 4) + '</b> ≤ 1' +
        (Math.abs(C.abs(d) - 1) < 1e-6 ? ' &nbsp;<span class="c4">equality: f is a rotation</span>' : ''));
    };
  });

  CA.demo('autdisc', box => {
    box.tries([
      { label: 'Push α to the edge', note: 'The grid is squeezed towards one side. Euclidean sizes change wildly, the hyperbolic distance not at all.', go: a => a.move(ha, [0.88, 0.25], 3) },
      { label: 'α = 0', note: 'With α at the centre the map is z ↦ −z, a rotation. Rotations are the only automorphisms fixing 0.', go: a => a.move(ha, [0, 0], 1.8) },
      { label: 'Add a rotation', note: 'Turning θ spins the whole picture about the centre.', go: async a => { await a.move(ha, [0.5, 0.25]); await a.slide(th, -180, 0.6); await a.slide(th, 180, 4.5); await a.slide(th, 0, 0.8); } }
    ]);
    const P = box.plane({ span: 1.15, label: 'drag α and the two points p, q' });
    const Q = box.plane({ span: 1.15, label: 'image under e^{iθ} ψ_α' });
    const ha = P.handle({ z: [0.5, 0.25], c: 'p1', label: 'α', constrain: inD });
    const hp = P.handle({ z: [-0.35, 0.4], c: 'p3', label: 'p', constrain: inD }), hq = P.handle({ z: [-0.55, -0.25], c: 'p5', label: 'q', constrain: inD });
    const th = box.slider('θ', { min: -180, max: 180, step: 1, value: 0, fmt: v => v + '°' });
    box.draw = () => {
      const al = ha.z, rot = C.polar(1, th.value * PI / 180), f = z => C.mul(rot, psi(al, z));
      P.begin(); Q.begin();
      [0.2, 0.4, 0.6, 0.8].forEach(r => { const pts = []; for (let k = 0; k <= 160; k++) pts.push(C.polar(r, TAU * k / 160)); P.poly(pts, { c: 'p2', w: 1.1, alpha: 0.75 }); Q.poly(pts.map(f), { c: 'p2', w: 1.1, alpha: 0.75 }); });
      for (let j = 0; j < 12; j++) { const pts = []; for (let k = 0; k <= 80; k++) pts.push(C.polar(0.999 * k / 80, TAU * j / 12)); P.poly(pts, { c: j === 0 ? 'p4' : 'p6', w: j === 0 ? 2 : 1.1, alpha: 0.85 }); Q.poly(pts.map(f), { c: j === 0 ? 'p4' : 'p6', w: j === 0 ? 2 : 1.1, alpha: 0.85 }); }
      [P, Q].forEach(pl => pl.circle([0, 0], 1, { c: 'ink', w: 1.8 }));
      const p = hp.z, q = hq.z, fp = f(p), fq = f(q);
      P.seg(p, q, { c: 'muted', w: 1, dash: [3, 3] }); Q.seg(fp, fq, { c: 'muted', w: 1, dash: [3, 3] });
      P.dot([0, 0], { c: 'ink', r: 3.5 });
      Q.dot(f([0, 0]), { c: 'ink', r: 3.5, label: 'f(0)' }).dot(f(al), { c: 'p1', r: 5, label: 'f(α) = 0', dy: 16 }).dot(fp, { c: 'p3', r: 5, label: 'f(p)' }).dot(fq, { c: 'p5', r: 5, label: 'f(q)' });
      P.end(); Q.end();
      const rho = (u, v) => C.abs(C.div(C.sub(u, v), C.sub(ONE, C.mul(C.conj(v), u))));
      box.say('Euclidean distance: |p − q| = ' + fmt(C.dist(p, q), 4) + ' &nbsp;→&nbsp; |f(p) − f(q)| = ' + fmt(C.dist(fp, fq), 4) +
        '<br>pseudo-hyperbolic distance: ρ(p, q) = <b>' + fmt(rho(p, q), 5) + '</b> &nbsp;→&nbsp; ρ(f(p), f(q)) = <b>' + fmt(rho(fp, fq), 5) + '</b> &nbsp;<span class="ok">preserved</span>');
    };
  });

  CA.demo('auth', box => {
    box.tries([
      { label: 'Rotate about i', note: 'With no dilation or translation the point i stays fixed and the grid turns around it.', go: async a => { await a.slide(sc, 0); await a.slide(tr, 0); await a.slide(th, -180, 0.6); await a.slide(th, 180, 5.5); } },
      { label: 'Dilate', note: 'z ↦ λz slides everything along rays from 0. The point i moves straight up or down.', go: async a => { await a.slide(th, 0); await a.slide(tr, 0); await a.slide(sc, -1.2, 1); await a.slide(sc, 1.2, 3.5); } },
      { label: 'Translate', note: 'z ↦ z + b shifts the picture sideways.', go: async a => { await a.slide(th, 0); await a.slide(sc, 0); await a.slide(tr, -2, 1); await a.slide(tr, 2, 3.5); } }
    ]);
    const P = box.plane({ center: [0, 1.7], span: 3.6, ratio: 0.6, label: 'the upper half-plane: grey = grid at i, colour = its image under f_M' });
    const th = box.slider('rotation about i', { min: -180, max: 180, step: 1, value: 40, fmt: v => v + '°' });
    const sc = box.slider('dilation', { min: -1.5, max: 1.5, step: 0.02, value: 0.3, fmt: v => '×' + fmt(Math.exp(v), 2) });
    const tr = box.slider('translation', { min: -2.5, max: 2.5, step: 0.02, value: 0.8 });
    const G = w => C.mul(I, C.div(C.sub(ONE, w), C.add(ONE, w)));
    const base = [];
    [0.3, 0.55, 0.75, 0.88].forEach(r => { const pts = []; for (let k = 0; k <= 200; k++) pts.push(G(C.polar(r, TAU * k / 200))); base.push({ pts, c: 'p2' }); });
    for (let j = 0; j < 6; j++) { const pts = []; for (let k = 0; k <= 240; k++) { const t = -0.9995 + 1.999 * k / 240; pts.push(G(C.polar(t, PI * j / 6))); } base.push({ pts, c: j === 0 ? 'p4' : 'p1' }); }
    box.draw = () => {
      const h = th.value * PI / 360, c = Math.cos(h), s = Math.sin(h), e = Math.exp(sc.value / 2), b = tr.value;
      let a11 = e * c, a12 = e * s, a21 = -s / e, a22 = c / e;
      a11 += b * a21; a12 += b * a22;
      const f = z => C.div(C.add(C.sc(z, a11), [a12, 0]), C.add(C.sc(z, a21), [a22, 0]));
      P.begin();
      base.forEach(cv => P.poly(cv.pts, { c: 'muted', w: 1, alpha: 0.45, jump: 300 }));
      base.forEach(cv => P.poly(cv.pts.map(f), { c: cv.c, w: cv.c === 'p4' ? 2.2 : 1.4, jump: 300 }));
      P.seg([-99, 0], [99, 0], { c: 'ink', w: 2 });
      const fi = f(I);
      P.dot(I, { c: 'muted', r: 4, label: 'i' }).dot(fi, { c: 'p3', r: 5.5, label: 'f(i)' });
      P.end();
      box.say('M = [ ' + fmt(a11, 3) + ' &nbsp; ' + fmt(a12, 3) + ' ; ' + fmt(a21, 3) + ' &nbsp; ' + fmt(a22, 3) + ' ] &nbsp; ad − bc = <b>' + fmt(a11 * a22 - a12 * a21, 4) + '</b> &nbsp; f(i) = ' + fz(fi, 3) +
        '<br>Im f(z) = Im z / |cz + d|² keeps the half-plane invariant. Three real parameters, as for the disc.');
    };
  });

  /* ------------------------------------------------------------------ 8.4 */
  CA.section('c8', {
    id: 'c8-riemann', num: '8.4', title: 'The Riemann mapping theorem', ref: '§3 The Riemann mapping theorem (necessary conditions, Montel’s theorem, the proof)', page: 224,
    blurb: 'Every simply connected proper region is conformally a disc. Normal families and the square-root trick.',
    html: String.raw`
<p class="lede">Which regions are conformally equivalent to the unit disc? Two conditions are obviously necessary: the region is not all of \(\C\) (Liouville), and it is simply connected (the disc is). The theorem says nothing else is needed, however irregular the boundary.</p>

<div class="thm" data-label="Theorem 3.1 (Riemann mapping theorem) and Corollary 3.2">
<p>Suppose \(\Om\) is a simply connected open set, non-empty and not all of \(\C\). For each \(z_0 \in \Om\) there is a unique conformal map \(F : \Om \to \D\) with
\[ F(z_0) = 0 \quad\text{and}\quad F'(z_0) > 0 . \]
Consequently any two proper simply connected open subsets of \(\C\) are conformally equivalent.</p>
</div>

<h2>The tool: Montel's theorem</h2>
<div class="thm" data-label="Theorem 3.3 (Montel) and Proposition 3.5">
<p>A family \(\mathcal F\) of holomorphic functions on \(\Om\) is <b>normal</b> if every sequence in it has a subsequence converging uniformly on every compact subset of \(\Om\).</p>
<p><b>Montel.</b> If \(\mathcal F\) is uniformly bounded on each compact subset of \(\Om\), then \(\mathcal F\) is equicontinuous on each compact subset, and \(\mathcal F\) is normal.</p>
<p><b>Limits of injective maps.</b> If \(\Om\) is connected and \(f_n\) are injective holomorphic functions converging uniformly on compact subsets to \(f\), then \(f\) is either injective or constant.</p>
</div>
<div class="idea" data-label="Why">
<p><b>Montel.</b> For \(z, w\) in a disc of radius \(r\) whose double lies in \(\Om\), the Cauchy formula on the larger circle gives \(|f(z) - f(w)| \le \frac{C}{r}\sup|f|\cdot|z - w|\) (<a href="#c2-sequences">the derivative estimate of Section 2.5</a>). So a bounded family is uniformly Lipschitz on compact sets. Arzelà–Ascoli gives a convergent subsequence on each compact set, and a diagonal argument over an exhaustion \(K_1 \subset K_2 \subset \cdots\) of \(\Om\) gives one subsequence that works for all of them.</p>
<p><b>Injectivity of limits.</b> If \(f(z_1) = f(z_2)\) with \(z_1 \neq z_2\) and \(f\) is not constant, then \(g = f - f(z_1)\) has an isolated zero at \(z_2\), so \(\frac{1}{2\pi i}\int_\gamma g'/g = 1\) on a small circle around \(z_2\). But \(g_n = f_n - f_n(z_1)\) has no zero near \(z_2\), so the same integral for \(g_n\) is \(0\), and the integrals converge. An integer cannot jump: <a href="#c3-argument">the argument principle</a> again.</p>
</div>

<div class="demo" data-demo="montel" data-title="Which families are normal?">The chart shows, for each \(n\), the largest value of \(|f_n|\) and of \(|f_n'|\) on the disc \(|z| \le \rho\). A normal family keeps both bounded as \(n\) grows, for every \(\rho < 1\). The family \(\sin(nz)\) is the instructive failure: it is bounded on the real axis, where real analysis looks, but explodes in every complex neighbourhood.</div>

<h2>The proof in three steps</h2>
<div class="idea" data-label="Step 1: make room">
<p>\(\Om\) omits some point \(\alpha\). Because \(\Om\) is simply connected, \(f(z) = \log(z - \alpha)\) is defined on it, and it is injective. Fix \(w \in \Om\). Then \(f\) never takes the value \(f(w) + 2\pi i\), and in fact stays a positive distance from it (otherwise exponentiating would give \(z_n \to w\) and \(f(z_n) \to f(w)\)). So \(z \mapsto \dfrac{1}{f(z) - (f(w) + 2\pi i)}\) is a bounded conformal map of \(\Om\). Translate and scale: we may assume \(\Om \subset \D\) and \(0 \in \Om\).</p>
</div>
<div class="idea" data-label="Step 2: an extremal problem">
<p>Let \(\mathcal F\) be the family of injective holomorphic \(f : \Om \to \D\) with \(f(0) = 0\). It contains the identity and is bounded by \(1\). Let \(s = \sup_{\mathcal F}|f'(0)|\), finite by Cauchy's inequality and at least \(1\). Choose \(f_n\) with \(|f_n'(0)| \to s\). By Montel a subsequence converges on compact sets to some \(f\) with \(|f'(0)| = s \ge 1\). So \(f\) is not constant, hence injective, and \(|f| < 1\) by the maximum principle: \(f \in \mathcal F\) attains the supremum.</p>
</div>
<div class="idea" data-label="Step 3: the extremal map is onto">
<p>Suppose \(f\) misses \(\alpha \in \D\). Then \(\psi_\alpha \circ f\) misses \(0\) on the simply connected \(\Om\), so it has a holomorphic square root \(g\). Set \(F = \psi_{g(0)} \circ g\). Then \(F \in \mathcal F\), and unwinding the definitions \(f = \Phi \circ F\) with \(\Phi = \psi_\alpha \circ h \circ \psi_{g(0)}\), \(h(w) = w^2\). The map \(\Phi : \D \to \D\) fixes \(0\) and is not injective (because of the square), so by the Schwarz lemma \(|\Phi'(0)| < 1\). Hence \(|F'(0)| > |f'(0)| = s\), a contradiction.</p>
</div>

<h2>See it</h2>
<div class="demo" data-demo="koebe" data-title="Step 3 as an algorithm: square roots push the region out to the disc">Start with a region \(\Om \subset \D\) containing \(0\). Take the boundary point \(\alpha\) nearest to \(0\) (red), move it to the origin with \(\psi_\alpha\), take the square root, move the image of \(0\) back to the centre and rotate so the derivative is positive. Step 3 of the proof says this map has derivative greater than \(1\) at the origin, exactly \(\dfrac{1 + r}{2\sqrt r}\) where \(r = |\alpha|\). Repeating it makes the image swallow the disc. The limit of these maps is the Riemann map of \(\Om\). The spokes and rings are the images of straight radial segments and scaled copies of the boundary of \(\Om\).</div>

<h2>Use it elsewhere</h2>
<details class="ex"><summary><b>An explicit Riemann map, built the way Step 1 suggests.</b> The slit plane \(\C \setminus (-\infty, 0]\).</summary><div class="sol">
<p>The region omits \(0\) and is simply connected, so it carries a square root. \(w = \sqrt z\) (principal branch) maps it onto the right half-plane \(\re w > 0\): the square root halves the opening angle \(2\pi\) to \(\pi\). Then \(\zeta = \dfrac{w - 1}{w + 1}\) maps the right half-plane to \(\D\). So \(F(z) = \dfrac{\sqrt z - 1}{\sqrt z + 1}\), with \(F(1) = 0\) and \(F'(1) = \tfrac14 > 0\). Taking a root to create space and then using a fractional linear map is Step 1 with \(\sqrt{\ }\) in place of \(\log\).</p>
</div></details>

<details class="ex"><summary><b>Existence by maximising.</b> The pattern of Step 2 elsewhere.</summary><div class="sol">
<p>To prove that an object with an optimal property exists: set up a family that is non-empty and uniformly bounded, take a sequence approaching the supremum of a continuous functional such as \(f \mapsto |f'(z_0)|\), extract a convergent subsequence by Montel, and check the limit is still in the family. The last check is where Proposition 3.5 and the maximum principle come in. The same scheme proves, for instance, that among all holomorphic \(f : \Om \to \D\) there is one maximising \(|f'(z_0)|\) for any bounded region \(\Om\), simply connected or not.</p>
</div></details>

<details class="ex"><summary><b>The gain in one square-root step, computed.</b></summary><div class="sol">
<p>Let \(r = |\alpha|\), \(\varphi_1 = \) the automorphism sending \(\alpha\) to \(0\), and \(\beta = \sqrt{\varphi_1(0)}\), so \(|\beta| = \sqrt r\). The step is \(\varphi_2 \circ \sqrt{\ } \circ \varphi_1\), with \(\varphi_2\) the automorphism sending \(\beta\) to \(0\). By the chain rule its derivative at \(0\) has modulus
\[ (1 - r^2)\cdot\frac{1}{2\sqrt r}\cdot\frac{1}{1 - r} = \frac{1 + r}{2\sqrt r} > 1 \]
by the inequality between arithmetic and geometric means. The gain is large when \(r\) is small and tends to \(1\) as \(r \to 1\), which is why the demo converges quickly at first and slowly at the end.</p>
</div></details>

<details class="ex"><summary><b>Why both hypotheses are necessary.</b></summary><div class="sol">
<p>A conformal map \(\C \to \D\) would be a bounded entire function, constant by Liouville. And conformal maps are homeomorphisms, so they preserve simple connectivity (<a href="#c3-homotopy">Section 3.5</a>): an annulus is not equivalent to a disc. In the proof, simple connectivity is used exactly twice, each time to take a logarithm or square root of a non-vanishing function.</p>
</div></details>

<div class="pattern" data-label="Pattern to keep">
<p>Three ideas carry the proof and recur throughout function theory: use a root or logarithm to turn "omits a point" into "bounded"; get existence from compactness of a bounded family; show optimality by a Schwarz lemma comparison.</p>
</div>`
  });

  CA.demo('montel', box => {
    box.tries([
      { label: 'Bounded only on the real axis', note: 'sin(nz) explodes off the axis: both curves shoot up with n. No subsequence can converge.', go: async a => { a.pick(sel, 'sin'); await a.slide(ns, 1, 0.5); await a.slide(ns, 30, 4.5); } },
      { label: 'Injective maps, constant limit', note: 'The zero of fₙ runs to the boundary and the functions flatten to the constant −1 on every smaller disc.', go: async a => { a.pick(sel, 'bl'); await a.slide(ns, 1, 0.5); await a.slide(ns, 40, 4.5); } },
      { label: 'Closer to the boundary', note: 'For zⁿ the bounds hold on each |z| ≤ ρ < 1 but worsen as ρ → 1: normal means locally uniform.', go: async a => { a.pick(sel, 'zn'); await a.slide(rs, 0.95, 3.5); } }
    ]);
    const P = box.plane({ span: 1.15, label: 'phase of f_n on the unit disc, with the circle |z| = ρ' });
    const ch = box.chart({ ratio: 1, label: 'sup on |z| ≤ ρ of |f_n| (blue) and |f_n′| (gold), log scale' });
    const FAM = {
      zn: { name: 'f_n(z) = zⁿ', f: n => z => C.powi(z, n), v: '<span class="ok">Normal.</span> Bounded by 1 on 𝔻. On each |z| ≤ ρ < 1 both curves stay bounded and fₙ → 0, although the sup of |fₙ′| over all of 𝔻 is n.' },
      bl: { name: 'f_n(z) = (z − aₙ)/(1 − aₙz), aₙ = 1 − 1/n', f: n => { const a = 1 - 1 / n; return z => C.div(C.sub(z, [a, 0]), C.sub(ONE, C.sc(z, a))); }, v: '<span class="ok">Normal.</span> Each fₙ is an automorphism, hence injective, and fₙ → −1 on compact sets: a limit of injective maps is injective or constant.' },
      nz: { name: 'f_n(z) = n z', f: n => z => C.sc(z, n), v: '<span class="no">Not normal.</span> Unbounded on every disc; no subsequence converges away from 0.' },
      sin: { name: 'f_n(z) = sin(nz)', f: n => z => C.sin(C.sc(z, n)), v: '<span class="no">Not normal.</span> Bounded by 1 on the real axis but equal to sinh(nρ) in size at z = iρ. Montel needs bounds on open subsets of ℂ.' }
    };
    const sel = box.select('family', Object.keys(FAM).map(k => [k, FAM[k].name]), 'zn');
    const ns = box.slider('n', { min: 1, max: 40, step: 1, value: 6 });
    const rs = box.slider('ρ', { min: 0.1, max: 0.95, step: 0.01, value: 0.7 });
    box.draw = () => {
      const S = FAM[sel.value], rho = rs.value, f = S.f(ns.value);
      P.begin({ grid: false }).domain(f, { res: 2, mask: (x, y) => x * x + y * y < 1 });
      P.circle([0, 0], 1, { c: 'ink', w: 1.6 }).circle([0, 0], rho, { c: '#fff', w: 2, dash: [6, 5] });
      P.end();
      const a = [], b = [];
      for (let n = 1; n <= 40; n++) {
        const g = S.f(n);
        let m = 0, d = 0;
        for (let k = 0; k < 120; k++) { const z = C.polar(rho, TAU * k / 120); m = Math.max(m, C.abs(g(z))); d = Math.max(d, C.abs(C.d(g, z, 1e-5))); }
        a.push([n, Math.max(m, 1e-12)]); b.push([n, Math.max(d, 1e-12)]);
      }
      ch.begin({ x0: 0, x1: 41, y0: 1e-6, y1: 1e6, logy: true, xlabel: 'n', xint: true });
      ch.line(a, { c: 'p2', w: 2 }).line(b, { c: 'p4', w: 2 }).hline(1, { c: 'muted' }).vline(ns.value, { c: 'p1' });
      ch.end();
      box.say(S.v);
    };
  });

  CA.demo('koebe', box => {
    box.tries([
      { label: 'Run 40 steps', note: 'The inner radius creeps towards 1 and the derivative at 0 levels off at its limit: the image is filling the disc.', go: async a => { for (let k = 0; k < 40; k++) { if (!(await a.wait(70))) return; if (!step()) break; box.redraw(); } } },
      { label: 'Start from a star', note: 'The deepest notches are pushed out first, because each step works on the boundary point nearest to 0.', go: async a => { sel.value = 'star'; init(); box.redraw(); for (let k = 0; k < 40; k++) { if (!(await a.wait(70))) return; if (!step()) break; box.redraw(); } } },
      { label: 'An off-centre disc', note: 'Here the Riemann map is a disc automorphism, and the iteration is finding it by square roots.', go: async a => { sel.value = 'off'; init(); box.redraw(); for (let k = 0; k < 40; k++) { if (!(await a.wait(70))) return; if (!step()) break; box.redraw(); } } }
    ]);
    const P0 = box.plane({ span: 1.12, label: 'the starting region Ω' });
    const P = box.plane({ span: 1.12, label: 'its image after the square-root steps' });
    const ch = box.chart({ ratio: 1, label: 'inner radius of the image (blue), |Fₙ′(0)| (gold)' });
    const SH = {
      square: ['square', t => 0.55 / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t)))],
      star: ['five-lobed star', t => 0.55 + 0.3 * Math.cos(5 * t)],
      off: ['off-centre disc', t => 0.4 * Math.cos(t) + Math.sqrt(0.25 - 0.16 * Math.sin(t) * Math.sin(t))],
      ell: ['thin ellipse', t => 0.27 / Math.hypot(0.3 * Math.cos(t), 0.9 * Math.sin(t))],
      card: ['cardioid', t => 0.5 * (1 + 0.65 * Math.cos(t))]
    };
    const M = 540, K = 32;
    let Z, Z0, hist, deriv;
    const inner = () => { let m = Infinity, jm = 0; for (let j = 0; j < M; j++) { const a = C.abs(Z[j][K]); if (a < m) { m = a; jm = j; } } return [m, jm]; };
    const sel = box.select('region', Object.keys(SH).map(k => [k, SH[k][0]]), 'square', () => init());
    function init() {
      const r = SH[sel.value][1];
      Z = [];
      for (let j = 0; j < M; j++) { const th = TAU * j / M, B = C.polar(r(th), th), row = []; for (let k = 0; k <= K; k++) row.push(C.sc(B, k / K)); Z.push(row); }
      Z0 = Z; hist = [inner()[0]]; deriv = [1];
    }
    function step() {
      const im = inner(), r = im[0];
      if (r > 0.9995 || hist.length > 3000) return false;
      const al = Z[im[1]][K], alc = C.conj(al), be = C.sqrt(C.neg(al)), bec = C.conj(be), rot = C.sc(be, 1 / C.abs(be));
      const NZ = [];
      for (let j = 0; j < M; j++) {
        const row = Z[j], nr = [];
        let prev = be;
        for (let k = 0; k <= K; k++) {
          const z = row[k], w1 = C.div(C.sub(z, al), C.sub(ONE, C.mul(alc, z)));
          let s = C.sqrt(w1);
          if (C.dist(s, prev) > C.dist(C.neg(s), prev)) s = C.neg(s);
          prev = s;
          nr.push(C.mul(rot, C.div(C.sub(s, be), C.sub(ONE, C.mul(bec, s)))));
        }
        NZ.push(nr);
      }
      Z = NZ;
      deriv.push(deriv[deriv.length - 1] * (1 + r) / (2 * Math.sqrt(r)));
      hist.push(inner()[0]);
      return true;
    }
    init();
    box.button('One step', () => { step(); });
    const run = box.player('Run', () => step());
    box.button('Reset', () => { run.stop(); init(); }).classList.add('ghost');
    const web = (pl, W) => {
      for (let q = 1; q <= 3; q++) { const k = K * q / 4, pts = []; for (let j = 0; j <= M; j++) pts.push(W[j % M][k]); pl.poly(pts, { c: 'p2', w: 1, alpha: 0.8 }); }
      for (let s = 0; s < 18; s++) pl.poly(W[s * M / 18], { c: 'p6', w: 1, alpha: 0.8 });
      const bd = []; for (let j = 0; j <= M; j++) bd.push(W[j % M][K]);
      pl.poly(bd, { c: 'ink', w: 2, fill: 'p2', fa: 0.07 });
    };
    box.draw = () => {
      const im = inner(), n = hist.length - 1;
      P0.begin(); P0.circle([0, 0], 1, { c: 'plot-axis', w: 1.6 }); web(P0, Z0); P0.dot([0, 0], { c: 'ink', r: 3 }); P0.end();
      P.begin(); P.circle([0, 0], 1, { c: 'plot-axis', w: 1.6 }); web(P, Z);
      P.circle([0, 0], im[0], { c: 'p3', w: 1.3, dash: [4, 4] });
      P.dot(Z[im[1]][K], { c: 'p1', r: 5, label: 'α' }).dot([0, 0], { c: 'ink', r: 3 });
      P.end();
      const xmax = Math.max(30, n + 5), dmax = Math.max(1.6, deriv[n] * 1.08);
      ch.begin({ x0: 0, x1: xmax, y0: 0, y1: dmax, xlabel: 'number of steps', xint: true });
      ch.hline(1, { c: 'muted' }).line(hist.map((v, i) => [i, v]), { c: 'p2', w: 2.2 }).line(deriv.map((v, i) => [i, v]), { c: 'p4', w: 2.2 });
      ch.end();
      box.say('steps: <b>' + n + '</b> &nbsp; inner radius r = dist(0, boundary) = <b>' + fmt(im[0], 4) + '</b> &nbsp; |F<sub>n</sub>′(0)| = <b>' + fmt(deriv[n], 4) + '</b> &nbsp; gain of the next step (1 + r)/(2√r) = ' + fmt((1 + im[0]) / (2 * Math.sqrt(im[0])), 4) +
        '<br>The derivative increases at every step and is bounded (by Schwarz, by 1/r₀ where r₀ is the inner radius of Ω). Its limit is F′(0) for the Riemann map F of Ω.');
    };
  });
})();
