(() => {
  const format = (x, digits = 3) => {
    if (Math.abs(x) < 1e-15) return '0';
    const number = Math.abs(x) < 10 ** -digits ? x.toExponential(2) : (+x.toFixed(digits)).toString();
    return number.replace(/-/g, '−');
  };

  lab(1, {
    title: 'When does a tangent support the curve?',
    intro: String.raw`The dashed line is tangent to $f_a(x)=x^4/4+ax^2/2+x/4$ at zero. Move the test point, then make $a$ negative. Can you push the curve below the line?`,
    controls: [['a', 'Curvature at zero', -1, 1, 0.05, 0.3], ['x', 'Test point', -1.3, 1.3, 0.05, 0.9]],
    draw({a, x}, g) {
      const f = t => t ** 4 / 4 + a * t * t / 2 + t / 4;
      const gap = f(x) - x / 4;
      g.axes(-1.45, 1.45, -0.7, Math.max(0.9, f(1.4) + 0.08));
      g.fn(f, 'teal', 3);
      g.fn(t => t / 4, 'blue', 2, '6 4');
      g.dot(0, 0, 'ink', 4);
      g.line(x, x / 4, x, f(x), 'orange', 3);
      g.dot(x, x / 4, 'blue', 4);
      g.dot(x, f(x), 'orange', 5);
      return [['Tangent value', format(x / 4, 4)], ['Curve value', format(f(x), 4)], ['Signed gap', format(gap, 4)]];
    },
    note: String.raw`The gap is $x^2(x^2+2a)/4$. For $a<0$ it is negative when $0<|x|<\sqrt{-2a}$. At $a=0$ the tangent still lies below the curve, but the gap shrinks too fast near zero for strong convexity.`
  });

  lab(3, {
    title: 'Find a step that passes both Wolfe tests',
    intro: String.raw`Try a step $\eta$ on the blue curve $\phi(\eta)=(1-\eta)^2$. The dashed line gives the Armijo ceiling. The orange tangent shows the trial slope. The thick teal arc passes both tests.`,
    controls: [['t', 'Trial step', 0.05, 2.2, 0.05, 1.2], ['c1', 'Decrease c₁', 0.05, 0.45, 0.05, 0.2], ['c2', 'Curvature c₂', 0.5, 0.95, 0.05, 0.65]],
    draw({t, c1, c2}, g) {
      const f = x => (1 - x) ** 2;
      const lo = 1 - c2, hi = 2 * (1 - c1), slope = 2 * (t - 1);
      g.axes(-0.1, 2.3, Math.min(-0.2, 0.9 - 4.4 * c1), 1.6);
      g.fn(f, 'blue', 2.5);
      g.line(0, 1, 2.25, 1 - 4.5 * c1, 'muted', 2, '6 4');
      g.path(Array.from({length: 81}, (_, i) => {
        const x = lo + (hi - lo) * i / 80;
        return [x, f(x)];
      }), 'teal', 5);
      g.dot(lo, f(lo), 'teal', 4);
      g.dot(hi, f(hi), 'teal', 4);
      g.line(t - 0.25, f(t) - slope / 4, t + 0.25, f(t) + slope / 4, 'orange', 2);
      g.dot(t, f(t), 'orange', 5);
      return [['Armijo', t <= hi + 1e-10 ? 'Pass' : 'Fail'], ['Curvature', t >= lo - 1e-10 ? 'Pass' : 'Fail'], ['Wolfe interval', '[' + format(lo) + ', ' + format(hi) + ']']];
    },
    note: String.raw`Armijo requires $(1-\eta)^2\le 1-2c_1\eta$, so $\eta\le 2(1-c_1)$ for positive steps. The curvature test requires $2(\eta-1)\ge -2c_2$, ruling out steps smaller than $1-c_2$.`
  });

  lab(14, {
    title: 'Approach a saddle or escape it',
    intro: String.raw`Run gradient descent on $f(x,y)=(x^2-1)^2/4+y^2/2$ from $(x_0,0.7)$. Set $x_0=0$ to follow the blue line, then nudge it one tick to either side. Trace the orange path across the level curves.`,
    controls: [['start', 'Starting x', -0.5, 0.5, 0.01, 0.04], ['step', 'Step size', 0.05, 0.45, 0.05, 0.25], ['k', 'Iterations', 0, 50, 1, 16]],
    draw({start, step, k}, g) {
      g.axes(-1.75, 1.75, -0.82, 0.82);
      // Parameterize the circle in ((x² − 1)/2, y/√2), then lift both branches.
      for (const level of [0.025, 0.1, 0.18, 0.25, 0.35, 0.5, 0.75]) {
        const r = Math.sqrt(level), angle = Math.acos(Math.max(-1, -0.5 / r));
        for (const sign of [-1, 1]) {
          g.path(Array.from({length: 121}, (_, i) => {
            const t = angle * (i / 60 - 1);
            return [sign * Math.sqrt(Math.max(0, 1 + 2 * r * Math.cos(t))), Math.SQRT2 * r * Math.sin(t)];
          }), 'muted', 0.9);
        }
      }
      g.line(0, -0.82, 0, 0.82, 'blue', 2.5, '5 4');
      g.dot(-1, 0, 'teal', 6);
      g.dot(1, 0, 'teal', 6);
      g.dot(0, 0, 'blue', 5);
      let x = start, y = 0.7;
      const path = [[x, y]];
      for (let i = 0; i < k; i++) {
        x += step * x * (1 - x * x);
        y *= 1 - step;
        path.push([x, y]);
      }
      if (k) g.path(path, 'orange', 2.5);
      path.forEach(([u, v]) => g.dot(u, v, 'orange', 2.8));
      g.dot(start, 0.7, 'ink', 4);
      g.dot(x, y, 'orange', 5);
      return [['Current x', format(x)], ['Current y', format(y)], ['Limit', start === 0 ? '(0, 0)' : start > 0 ? '(1, 0)' : '(−1, 0)']];
    },
    note: String.raw`Every step multiplies $y$ by $1-\eta$. Near zero, $x$ grows by a factor close to $1+\eta$. The gradient is not globally Lipschitz here. We can still prove the displayed limits. For $0<r=|x|<1$, $r^+-r=\eta r(1-r^2)>0$ and $1-r^+=(1-r)[1-\eta r(1+r)]>0$ since $\eta\le0.45$. Thus $r$ increases to the only possible positive fixed point, $1$. Among the displayed starts, only those with $x_0=0$ lead to the saddle.`
  });

  lab(15, {
    title: 'How flat is the minimum?',
    intro: String.raw`Start at $x_0=1$ and minimize $f(x)=x^d/d$ for even degree $d=2p$ in the notation of §15.4. The static figure starts at $0.8$. The teal curve tracks distance to zero versus iteration. Compare it with the dashed quadratic run at the same step size. Set $d=2$ to make them coincide.`,
    controls: [['p', 'Degree d', 2, 10, 2, 4], ['step', 'Step size', 0.05, 0.4, 0.05, 0.2], ['k', 'Inspect iteration', 0, 60, 1, 24]],
    draw({p, step, k}, g) {
      const path = [[0, 1]], ref = [[0, 1]];
      let x = 1;
      for (let i = 1; i <= 60; i++) {
        x -= step * x ** (p - 1);
        path.push([i, x]);
        ref.push([i, (1 - step) ** i]);
      }
      g.axes(-1, 62, -0.06, 1.06);
      g.path(path, 'teal', 3);
      g.path(ref, 'blue', 2, '6 4');
      g.line(k, 0, k, path[k][1], 'muted', 1.5, '4 3');
      g.dot(k, ref[k][1], 'blue', 4);
      g.dot(k, path[k][1], 'orange', 5);
      return [['KL exponent', (p - 1) + '/' + p], ['Distance', format(path[k][1], 4)], ['Quadratic', format(ref[k][1], 4)]];
    },
    note: String.raw`Here $\theta=1-1/d$. For $d=2$, the distance is $(1-\eta)^k$. For $d>2$, each step subtracts $\eta x_k^{d-1}$, so progress slows near zero and the distance decays like $k^{-1/(d-2)}$.`
  });

  lab(16, {
    title: 'What happens at a hard threshold?',
    intro: String.raw`For each input $z$, minimize $(u-z)^2+\lambda\mathbf{1}_{u\ne0}$ over $u$. The graph shows every minimizing output against its input. Move $z$ through $1$ with $\lambda=1$ and watch the orange dots.`,
    controls: [['z', 'Input z', -2, 2, 0.05, 1], ['cost', 'Penalty λ', 0.25, 2.25, 0.05, 1]],
    draw({z, cost}, g) {
      const t = Math.sqrt(cost), delta = z * z - cost, tie = Math.abs(delta) < 1e-10;
      g.axes(-2.2, 2.2, -2.2, 2.2);
      g.line(-t, 0, t, 0, 'blue', 3);
      for (const s of [-1, 1]) {
        g.line(s * t, s * t, s * 2.2, s * 2.2, 'teal', 3);
        g.dot(s * t, s * t, 'teal', 4);
        g.dot(s * t, 0, 'blue', 4);
      }
      g.line(z, -2.2, z, 2.2, 'orange', 1.5, '5 4');
      if (tie || delta < 0) g.dot(z, 0, 'orange', 5);
      if (tie || delta > 0) g.dot(z, z, 'orange', 5);
      return [['Cost at 0', format(z * z, 4)], ['Cost at z', format(z === 0 ? 0 : cost)], ['Minimizers', tie ? '0 and ' + format(z) : delta < 0 ? '0' : format(z)]];
    },
    note: String.raw`Here $\eta=1/2$, so the threshold $\sqrt{2\eta\lambda}$ simplifies to $\sqrt\lambda$. For $z\ne0$ the candidates are $0$ and $z$, with costs $z^2$ and $\lambda$. Exactly at $|z|=\sqrt{\lambda}$ both minimize the objective. This is why a proximal step can be set-valued.`
  });
})();


(() => {
  'use strict';

  // Replay the same coin flips as the other controls change.
  function coin(seed) {
    let state = Math.imul(seed, 0x9e3779b9);
    return () => {
      state ^= state << 13;
      state ^= state >>> 17;
      state ^= state << 5;
      return state < 0;
    };
  }

  function ellipse(a, b) {
    return Array.from({ length: 181 }, (_, j) => {
      const t = Math.PI * j / 90;
      return [a * Math.cos(t), b * Math.sin(t)];
    });
  }

  // Equal data units for the 488 by 220 plotting rectangle.
  function plane(g, height) {
    const width = height * 488 / 220;
    g.axes(-width, width, -height, height);
  }

  lab(9, {
    title: 'From a random walk to the heat kernel',
    intro: String.raw`Increase the step count $n$ by one. The orange dots show the exact walk density at reachable sites. Compare them with the teal heat kernel at the same time $t$.`,
    controls: [
      ['n', 'Steps', 2, 100, 1, 15],
      ['t', 'Time', 0.25, 2, 0.05, 1]
    ],
    draw({n, t}, g) {
      const dx = Math.sqrt(2 * t / n);
      const peak = 1 / Math.sqrt(4 * Math.PI * t);
      g.axes(-6.5, 6.5, 0, 0.62);
      g.fn(x => peak * Math.exp(-x * x / (4 * t)), 'teal', 2.8);
      // Probability of k rightward steps, starting at k = 0.
      let mass = 2 ** (-n), origin = 0;
      for (let k = 0; k <= n; k++) {
        const j = 2 * k - n, x = j * dx;
        const density = mass / (2 * dx);
        if (j === 0) origin = mass;
        if (Math.abs(x) < 6.5 && density > 0.0001) {
          g.line(x, 0, x, density, 'orange', 1.6);
          g.dot(x, density, 'orange', 3.5);
        }
        mass *= (n - k) / (k + 1);
      }
      return [['Step length', dx.toFixed(3)], ['Mass at zero', origin.toFixed(3)], ['E[X²]', (2 * t).toFixed(2)]];
    },
    note: String.raw`With $\Delta x=\sqrt{2t/n}$ we get $\mathbb E[X_n^2]=n(\Delta x)^2=2t$. Parity leaves every other site empty, so each stem shows the probability mass divided by $2\Delta x$.`
  });

  lab(10, {
    title: 'Which minimizer does the coin select?',
    intro: String.raw`Minimize $\tfrac12(x+y)^2$ from $(-\tfrac12,-\tfrac12)$. Each flip selects one coordinate to update. Follow the orange path toward the teal line of minima, then change the sample path. The dashed paths use other flips.`,
    controls: [
      ['seed', 'Sample path', 1, 50, 1, 3],
      ['steps', 'Updates', 0, 16, 1, 7],
      ['eta', 'Step size η', 0.1, 0.9, 0.05, 0.5]
    ],
    draw({seed, steps, eta}, g) {
      plane(g, 0.62);
      g.line(-0.62, 0.62, 0.62, -0.62, 'teal', 2.8);
      function path(s) {
        const flip = coin(s), points = [[-0.5, -0.5]];
        let x = -0.5, y = -0.5;
        for (let k = 0; k < steps; k++) {
          if (flip()) x -= eta * (x + y);
          else y -= eta * (x + y);
          points.push([x, y]);
        }
        return points;
      }
      for (const s of [18, 1, 9, 19]) {
        if (s === seed) continue;
        const pts = path(s);
        if (steps) g.path(pts, 'muted', 1.4, '4 4');
        g.dot(...pts[steps], 'muted', 3);
      }
      const points = path(seed), [x, y] = points[steps];
      if (steps) g.path(points, 'orange', 2.8);
      for (const [a, b] of points.slice(0, -1)) g.dot(a, b, 'orange', 2.6);
      g.dot(-0.5, -0.5, 'ink', 4);
      g.dot(x, y, 'orange', 5);
      const dist = (1 - eta) ** steps / Math.SQRT2;
      return [['x', x.toFixed(4)], ['y', y.toFixed(4)], ['Distance to line', dist < 0.001 ? dist.toExponential(1) : dist.toFixed(4)]];
    },
    note: String.raw`Either update multiplies $x+y$ by $1-\eta$. For $\eta=1/2$, the choices of $x$ or $y$ supply the binary digits of $x_\infty+1/2$. Independent fair flips therefore select a uniform limit along the segment from $(-1/2,1/2)$ to $(1/2,-1/2)$.`
  });

  lab(11, {
    title: 'How much noise survives in SGD?',
    intro: String.raw`Both runs use the same random signs $s_k=\pm1$ and update $x_{k+1}=(1-\eta_k)x_k+\eta_k s_k$. Compare the orange fixed step with the teal running average, which uses $\eta_k=1/(k+1)$.`,
    controls: [
      ['eta', 'Fixed step η', 0.02, 0.8, 0.02, 0.24],
      ['seed', 'Sample path', 1, 50, 1, 6],
      ['steps', 'Updates', 20, 240, 10, 120]
    ],
    draw({eta, seed, steps}, g) {
      g.axes(0, steps, -1.12, 1.12);
      const flip = coin(seed), rms = Math.sqrt(eta / (2 - eta));
      const fixed = [[0, 1]], average = [[0, 1]];
      let x = 1, sum = 0;
      for (let k = 1; k <= steps; k++) {
        const s = flip() ? 1 : -1;
        x += eta * (s - x);
        sum += s;
        fixed.push([k, x]);
        average.push([k, sum / k]);
      }
      for (const y of [-rms, rms]) g.line(0, y, steps, y, 'muted', 1.5, '5 5');
      g.path(fixed, 'orange', 1.9);
      g.path(average, 'teal', 2.7);
      return [['Fixed |xₖ|', Math.abs(x).toFixed(3)], ['Average |xₖ|', Math.abs(sum / steps).toFixed(3)], ['Limiting RMS', rms.toFixed(3)]];
    },
    note: String.raw`The dashed lines mark the limiting root mean square distance $\sqrt{\eta/(2-\eta)}$ on either side of zero. A single run can cross them. For the running average, the mean square distance falls as $1/k$.`
  });

  lab(12, {
    title: 'How a chord becomes a tangent',
    intro: String.raw`Move the blue point $p$ around the unit circle. Shrink its angular separation from the orange point $q$ and watch the secant approach the teal tangent at $p$.`,
    controls: [
      ['angle', 'Position (°)', 0, 360, 5, 40],
      ['gap', 'Separation (°)', 1, 170, 1, 65]
    ],
    draw({angle, gap}, g) {
      plane(g, 1.35);
      const a = angle * Math.PI / 180, h = gap * Math.PI / 180;
      const x = Math.cos(a), y = Math.sin(a);
      const u = Math.cos(a + h), v = Math.sin(a + h);
      const chord = 2 * Math.sin(h / 2);
      const dx = (u - x) / chord, dy = (v - y) / chord;
      g.path(ellipse(1, 1), 'ink', 2);
      g.line(0, 0, x, y, 'blue', 1.6, '5 4');
      g.line(x + 5 * y, y - 5 * x, x - 5 * y, y + 5 * x, 'teal', 2.6);
      g.line(x - 5 * dx, y - 5 * dy, x + 5 * dx, y + 5 * dy, 'orange', 1.6, '6 4');
      g.line(x, y, u, v, 'orange', 3);
      g.dot(x, y, 'blue', 5);
      g.dot(u, v, 'orange', 4.5);
      return [['Chord length', chord.toFixed(4)], ['Normal length', (1 - Math.cos(h)).toFixed(4)], ['Tangent length', Math.sin(h).toFixed(4)]];
    },
    note: String.raw`For a small separation $h$ in radians, the normal component of $q-p$ has length $1-\cos h\sim h^2/2$. The tangential length is $\sin h\sim h$. Dividing the chord by $h$ leaves a tangent vector in the limit.`
  });

  lab(13, {
    title: 'One gradient step on the circle',
    intro: String.raw`Minimize $f(x,y)=(x^2+4y^2)/2$ on the unit circle. From the blue point, follow the orange tangent step and normalize to the teal point. At $25^\circ$, raise $\eta$ until the teal point crosses the dashed starting contour.`,
    controls: [
      ['angle', 'Start angle (°)', 0, 90, 1, 25],
      ['eta', 'Step size η', 0.05, 1.25, 0.05, 0.7]
    ],
    draw({angle, eta}, g) {
      plane(g, 1.24);
      const a = angle * Math.PI / 180;
      const x = angle === 90 ? 0 : Math.cos(a), y = Math.sin(a);
      const before = (x * x + 4 * y * y) / 2;
      // grad f = 3xy(-y, x) for the metric induced from the plane.
      const step = 3 * eta * x * y;
      const u = x + step * y, v = y - step * x;
      const len = Math.hypot(u, v), X = u / len, Y = v / len;
      const after = (X * X + 4 * Y * Y) / 2;
      const radius = Math.sqrt(2 * before);
      g.path(ellipse(radius, radius / 2), 'blue', 1.7, '5 5');
      g.path(ellipse(1, 1), 'ink', 2);
      g.line(0, 0, u, v, 'teal', 1.6, '4 4');
      g.line(x, y, u, v, 'orange', 2.8);
      g.line(u, v, X, Y, 'teal', 3);
      g.dot(u, v, 'orange', 4);
      g.dot(x, y, 'blue', 5.5);
      g.dot(X, Y, 'teal', 4.5);
      return [['Initial f', before.toFixed(4)], ['Updated f', after.toFixed(4)], ['Gradient norm', (3 * x * y).toFixed(4)]];
    },
    note: String.raw`Split the ambient gradient $(x,4y)$ into its radial component $(x^2+4y^2)(x,y)$ and its tangent component $3xy(-y,x)$. The orange step follows the negative tangent component. Normalizing the trial point restores feasibility, even when a large step raises $f$. At $90^\circ$ the gradient vanishes and the method stays at the maximum.`
  });
})();

lab(2, {
 title:'When does the path zigzag?',
 intro:String.raw`The overview uses the same quadratic, $f(u,v)=(u^2+10v^2)/2$, shown as a surface or as rotated contours. Here the axes follow the eigenvectors. Increase the step size through $0.1$ and then $0.2$.`,
 controls:[['step','Step size η',0.01,0.22,0.01,0.18],['k','Iterations',0,18,1,10]],
 draw({step,k},g){
  const v=Math.max(1.5,Math.abs(1-10*step)**k*1.14);
  const u=Math.max(4,v*488/220);
  g.axes(-u,u,-v,v);
  for(let r of [.5,1,1.6,2.4,3.2,4,5,6,8,12,20,35,60]){
   g.path(Array.from({length:201},(_,i)=>[r*Math.cos(i*Math.PI/100),r*Math.sin(i*Math.PI/100)/Math.sqrt(10)]),'axis',1)
  }
  const path=Array.from({length:k+1},(_,n)=>[-3*(1-step)**n,(1-10*step)**n]);
  if(k)g.path(path,'orange',2.6);
  path.forEach(([x,y])=>g.dot(x,y,'orange',3.3));
  g.dot(0,0,'teal',5);
  const [a,b]=path[k];g.dot(a,b,'ink',4.5);
  return [['Slow factor',(1-step).toFixed(2)],['Fast factor',(1-10*step).toFixed(2)],['Objective',((a*a+10*b*b)/2).toPrecision(4)]]
 },
 note:String.raw`The fast coordinate changes sign when $1-10\eta<0$. Its magnitude still shrinks until $\eta=0.2$, where it oscillates without decaying. Beyond that threshold the oscillations grow.`
});

(() => {
  const fmt = (v, digits = 2) => (Math.abs(v) < 0.5 * 10 ** -digits ? 0 : v)
    .toFixed(digits).replace('-', '−');
  const small = v => v > 0 && v < 0.0005 ? '< 0.001' : fmt(v, 3);

  lab(4, {
    title: 'Which slopes support the corner?',
    intro: String.raw`Tilt the graph of $f(x)=|x|+b x$. Rotate the orange line $y=sx$ until it lies on or below both branches of the graph.`,
    controls: [['b', 'Tilt b', -1.5, 1.5, 0.1, 0.4], ['s', 'Slope s', -2.5, 2.5, 0.1, -1]],
    draw({b, s}, g) {
      const f = x => Math.abs(x) + b * x;
      const valid = Math.abs(s - b) <= 1 + 1e-10;
      g.axes(-2, 2, -5, 5);
      g.path([[-2, f(-2)], [0, 0], [2, f(2)]], 'teal', 3.5);
      g.line(-2, -2 * s, 2, 2 * s, 'orange', 2.3, '7 4');
      if (!valid) {
        const x = 1.6 * Math.sign(s - b);
        g.line(x, f(x), x, s * x, 'blue', 2);
        g.dot(x, f(x), 'teal', 3);
        g.dot(x, s * x, 'orange', 3);
      }
      g.dot(0, 0, 'ink', 4);
      return [['Subgradients', '[' + fmt(b - 1, 1) + ', ' + fmt(b + 1, 1) + ']'],
        ['Supports f', valid ? 'Yes' : 'No'], ['0 minimizes f', Math.abs(b) <= 1 ? 'Yes' : 'No']];
    },
    note: String.raw`The left branch requires $s\ge b-1$ and the right requires $s\le b+1$. A blue segment marks a violation. Set $s=0$ to test whether the origin minimizes $f$.`
  });

  lab(5, {
    title: 'When does a coefficient vanish?',
    intro: String.raw`Move the input $z$ along the dashed identity line. The orange dot gives the minimizer of $\frac12(u-z)^2+\gamma|u|$ as a function of $z$.`,
    controls: [['z', 'Input z', -3, 3, 0.05, 2.2], ['gamma', 'Threshold γ', 0.1, 2.5, 0.05, 1]],
    draw({z, gamma}, g) {
      const u = Math.sign(z) * Math.max(0, Math.abs(z) - gamma);
      g.axes(-3.5, 3.5, -3.5, 3.5);
      g.line(-3.5, -3.5, 3.5, 3.5, 'muted', 1.5, '6 5');
      g.path([[-3.5, gamma - 3.5], [-gamma, 0], [gamma, 0], [3.5, 3.5 - gamma]], 'teal', 3);
      g.dot(-gamma, 0, 'teal', 4);
      g.dot(gamma, 0, 'teal', 4);
      g.line(z, z, z, u, 'orange', 2);
      g.dot(z, z, 'ink', 3.5);
      g.dot(z, u, 'orange', 5);
      return [['Input', fmt(z)], ['Proximal output', fmt(u)], ['Removed', fmt(Math.abs(z - u))]];
    },
    note: String.raw`Optimality means $z-u\in\gamma\partial |u|$. At zero the subdifferential is an entire interval, so every input in $[-\gamma,\gamma]$ maps to zero. Outside it the magnitude shrinks by exactly $\gamma$.`
  });

  lab(6, {
    title: 'Two reflections and a spiral',
    intro: String.raw`Start at $(1,0)$. Reflect across the horizontal line and then the tilted line. Move a fraction $\lambda/2$ of the way to that double reflection. Compare $\lambda=1$ with $\lambda=2$.`,
    controls: [['degrees', 'Angle (°)', 5, 90, 5, 25], ['lambda', 'Relaxation λ', 0.1, 2, 0.1, 1],
      ['k', 'Steps', 0, 40, 1, 12]],
    draw({degrees, lambda, k}, g) {
      // Reflections compose to a rotation through twice the angle.
      const a = degrees * Math.PI / 180;
      const c = 1 + lambda * (Math.cos(2 * a) - 1) / 2;
      const s = degrees === 90 ? 0 : lambda * Math.sin(2 * a) / 2;
      const points = [[1, 0]];
      let x = 1, y = 0;
      for (let i = 0; i < k; i++) {
        [x, y] = [c * x - s * y, s * x + c * y];
        points.push([x, y]);
      }
      // Equal units preserve both the angle and the norm of each reflection.
      const h = 1.15, w = h * 488 / 220;
      g.axes(-w, w, -h, h);
      g.path(Array.from({length: 101}, (_, i) =>
        [Math.cos(i * Math.PI / 50), Math.sin(i * Math.PI / 50)]), 'muted', 1, '3 5');
      g.line(-w, 0, w, 0, 'blue', 1.6);
      const dx = 3 * Math.cos(a), dy = 3 * Math.sin(a);
      g.line(-dx, -dy, dx, dy, 'blue', 1.6);
      if (k) g.path(points, 'teal', 2);
      for (const [px, py] of points) g.dot(px, py, 'teal', 2.6);
      g.dot(1, 0, 'ink', 4);
      g.dot(x, y, 'orange', 5);
      return [['Norm factor', fmt(Math.hypot(c, s), 4)], ['Distance to 0', small(Math.hypot(x, y))]];
    },
    note: String.raw`For lines meeting at angle $\theta$, the two reflections rotate by $2\theta$. Douglas–Rachford averages this rotation with the identity at $\lambda=1$, multiplying the distance by $\cos\theta$. At $\lambda=2$ the orbit stays on the unit circle.`
  });

  lab(7, {
    title: 'Read a conjugate from a maximum',
    intro: String.raw`For $f(x)=e^x$, the teal graph shows $px-e^x$ at a fixed price $p>0$. Move the orange point toward the blue maximum. Try $p=1$ and $x=0$.`,
    controls: [['p', 'Price p', 0.2, 2, 0.1, 1.5], ['x', 'Trial x', -2, 1.4, 0.05, -1]],
    draw({p, x}, g) {
      const objective = t => p * t - Math.exp(t);
      const opt = Math.log(p), conjugate = objective(opt);
      g.axes(-2.3, 1.7, -5.2, 0.6);
      g.fn(objective, 'teal', 3);
      g.line(-2.3, conjugate, 1.7, conjugate, 'blue', 1.5, '6 4');
      g.line(x, objective(x), x, conjugate, 'orange', 2.5);
      g.dot(opt, conjugate, 'blue', 6);
      g.dot(x, objective(x), 'orange', 4);
      return [['Maximizer', fmt(opt, 3)], ['Conjugate', fmt(conjugate, 3)],
        ['Fenchel gap', small(Math.max(0, conjugate - objective(x)))]];
    },
    note: String.raw`Differentiating gives $p-e^x=0$, so $f^*(p)=p\log p-p$. The vertical gap is $f(x)+f^*(p)-px$. It vanishes exactly when $p=f'(x)$.`
  });

  lab(8, {
    title: 'Denoise a stepped signal',
    intro: String.raw`Fit the dashed samples $d$ by minimizing $\frac12\|x-d\|^2+\lambda\|Dx\|_1$, where $D$ takes consecutive differences. Increase the TV weight and watch the short peak near sample 20.`,
    controls: [['lambda', 'TV weight λ', 0, 2, 0.05, 0.2], ['noise', 'Noise', 0, 0.8, 0.05, 0.4],
      ['k', 'PDHG steps', 0, 300, 1, 80]],
    draw({lambda, noise, k}, g) {
      const n = 36, step = 0.49;
      // Reuse a fixed perturbation so only its amplitude changes.
      const d = Array.from({length: n}, (_, i) => {
        const level = i < 8 ? 1 : i < 17 ? 3 : i < 19 ? 1.6 : i < 21 ? 2.7 : i < 28 ? 1.6 : 2.4;
        const t = Math.sin(41.3 * i + 7) * 2371;
        return level + noise * (2 * (t - Math.floor(t)) - 1);
      });
      let x = d.slice(), bar = d.slice();
      const y = new Float64Array(n - 1);
      const adjoint = i => (i > 0 ? y[i - 1] : 0) - (i < n - 1 ? y[i] : 0);
      // Dual-first PDHG with theta = 1 and step² ||D||² < 1.
      for (let j = 0; j < k; j++) {
        for (let i = 0; i < n - 1; i++) {
          const trial = y[i] + step * (bar[i + 1] - bar[i]);
          y[i] = Math.max(-lambda, Math.min(lambda, trial));
        }
        const next = x.map((v, i) => (v + step * (d[i] - adjoint(i))) / (1 + step));
        bar = next.map((v, i) => 2 * v - x[i]);
        x = next;
      }
      // With feasible y, the Fenchel gap is a sum of nonnegative terms.
      let tv = 0, gap = 0, fit = 0;
      for (let i = 0; i < n; i++) {
        fit += (x[i] - d[i]) ** 2 / 2;
        gap += (x[i] - d[i] + adjoint(i)) ** 2 / 2;
        if (i + 1 < n) {
          const jump = x[i + 1] - x[i];
          tv += Math.abs(jump);
          gap += lambda * Math.abs(jump) - y[i] * jump;
        }
      }
      g.axes(0, n + 1, 0, 4);
      const series = values => values.map((v, i) => [i + 1, v]);
      g.path(series(d), 'muted', 1.5, '4 3');
      d.forEach((v, i) => g.dot(i + 1, v, 'muted', 2.2));
      g.path(series(x), 'teal', 3);
      return [['Total variation', fmt(tv)], ['Objective', fmt(fit + lambda * tv)], ['Duality gap', small(gap)]];
    },
    note: String.raw`Here $\lambda$ weights TV. For $\lambda>0$ this corresponds to fidelity weight $1/\lambda$ in the notes. At zero the solution is $d$. Dual-first PDHG uses $\theta=1$, $\eta=\tau=0.49$ and $4(0.49)^2<1$. It clips each dual entry to $[-\lambda,\lambda]$. The duality gap bounds how far the current objective lies above the minimum. A large weight can erase real jumps even when the gap is tiny.`
  });
})();
