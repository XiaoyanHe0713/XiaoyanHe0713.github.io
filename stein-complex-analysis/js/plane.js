/* plane.js: a canvas view of the complex plane (drawing in complex coordinates,
   draggable handles, domain colouring, heat maps), a 3D relief of |f|, and a small chart class. */
(function () {
  'use strict';
  const CA = window.CA, C = CA.C, TAU = CA.TAU;

  /* ---------- theme colours, read from CSS custom properties ---------- */
  let palette = {};
  function refreshColors() {
    const cs = getComputedStyle(document.documentElement);
    palette = {};
    ['bg', 'surface', 'ink', 'muted', 'line', 'accent', 'accent2', 'plot-bg', 'plot-grid', 'plot-axis',
      'p1', 'p2', 'p3', 'p4', 'p5', 'p6'].forEach(k => { palette[k] = cs.getPropertyValue('--' + k).trim() || '#888'; });
    const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(palette['plot-bg']);
    CA.dark = !!m && (parseInt(m[1], 16) * 0.299 + parseInt(m[2], 16) * 0.587 + parseInt(m[3], 16) * 0.114) < 110;
    CA.reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function col(name) {
    if (!name) return palette.ink;
    return palette[name] || name;
  }
  const FONT = '"IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif';
  const isWhite = c => /^(#fff|#ffffff|rgba\(255, ?255, ?255)/i.test(c);

  /* phase (hue) and modulus (brightness) colouring of a complex value:
     small values are dark, large values bright, and the bands mark each doubling of |f| */
  /* four-tone wheel: coral for positive real values, gold for positive imaginary,
     mint for negative real, indigo for negative imaginary, blended smoothly in between */
  const TONES = [[240, 112, 127], [242, 193, 78], [95, 208, 176], [106, 123, 234]];
  function tone(h, l, out, k) {
    const x = h * 4, i = Math.floor(x) & 3, u = x - Math.floor(x), t = u * u * (3 - 2 * u);
    const p = TONES[i], q = TONES[(i + 1) & 3], s = l / 0.5;
    for (let c = 0; c < 3; c++) { const v = p[c] + (q[c] - p[c]) * t; out[k + c] = s <= 1 ? v * s : v + (255 - v) * (s - 1) * 0.8; }
    out[k + 3] = 255;
  }
  function phaseColor(v, out, k, mode) {
    const re = v[0], im = v[1];
    if (re !== re || im !== im) { out[k] = out[k + 1] = out[k + 2] = 128; out[k + 3] = 255; return; }
    const m = Math.hypot(re, im);
    if (m === 0) { out[k] = out[k + 1] = out[k + 2] = 0; out[k + 3] = 255; return; }
    if (!isFinite(m)) { out[k] = out[k + 1] = out[k + 2] = 255; out[k + 3] = 255; return; }
    let h = Math.atan2(im, re) / TAU; if (h < 0) h += 1;
    const lm = Math.log(m);
    let l = 0.5 + 0.105 * Math.atan(0.55 * lm);
    if (mode !== 'plain') { const b = lm * 1.4426950408889634; l += 0.11 * (b - Math.floor(b)) - 0.055; }
    if (mode === 'grid') { const ph = h * 12; if (ph - Math.floor(ph) < 0.08) l *= 0.72; }
    tone(h, l, out, k);
  }
  /* diverging blue-white-red map for t in [0,1] */
  function tempColor(t) {
    t = CA.clamp(t, 0, 1);
    const a = [44, 92, 168], m = [244, 244, 240], b = [196, 52, 62];
    const u = t < 0.5 ? t * 2 : (t - 0.5) * 2, p = t < 0.5 ? a : m, q = t < 0.5 ? m : b;
    return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u];
  }
  /* sequential map (dark blue -> teal -> yellow) for t in [0,1] */
  function seqColor(t) {
    t = CA.clamp(t, 0, 1);
    const stops = [[24, 30, 74], [34, 96, 150], [40, 160, 150], [150, 205, 110], [250, 232, 110]];
    const x = t * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(x)), u = x - i;
    const p = stops[i], q = stops[i + 1];
    return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u];
  }

  class Surface {
    constructor(host, ratio, cls) {
      const wrap = this.wrap = document.createElement('div');
      wrap.className = 'cv-wrap';
      host.appendChild(wrap);
      const cv = this.cv = document.createElement('canvas');
      cv.className = cls;
      cv.style.aspectRatio = '1 / ' + ratio;
      wrap.appendChild(cv);
      this.ctx = cv.getContext('2d');
      this.ratio = ratio; this.W = 300; this.H = 300 * ratio; this.dpr = 1;
      this.onchange = null; this.quality = 'fine';
      this.resize();
      if (window.ResizeObserver) {
        this._ro = new ResizeObserver(() => { if (this.resize() && this.onchange) this.onchange(); });
        this._ro.observe(cv);
      }
    }
    resize() {
      const w = this.cv.clientWidth, h = this.cv.clientHeight || Math.round(w * this.ratio);
      if (!w || !h) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.round(w * dpr), H = Math.round(h * dpr);
      if (W === this.cv.width && H === this.cv.height) return false;
      this.cv.width = W; this.cv.height = H; this.W = w; this.H = h; this.dpr = dpr;
      return true;
    }
    destroy() { if (this._ro) this._ro.disconnect(); }
  }

  /* ---------- the complex plane ---------- */
  class Plane extends Surface {
    constructor(host, o) {
      o = Object.assign({ center: [0, 0], span: 2, ratio: 1, grid: true, axes: true }, o || {});
      super(host, o.ratio, 'plane');
      this.o = o;
      this.center = o.center.slice(); this.span = o.span;
      this.handles = [];
      this._drag = null; this._hintEls = []; this.touched = false;
      this.onTap = null;
      const cv = this.cv;
      const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      const hit = (x, y, touch) => {
        let best = null, bd = touch ? 28 : 16;
        for (const h of this.handles) {
          if (h.hidden) continue;
          const q = this.px(h.z), d = Math.hypot(q[0] - x, q[1] - y);
          if (d < bd) { bd = d; best = h; }
        }
        return best;
      };
      cv.addEventListener('pointerdown', e => {
        this.clearHints();
        const [x, y] = pos(e), h = hit(x, y, e.pointerType === 'touch');
        if (h) {
          this._drag = h; try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
          cv.style.cursor = 'grabbing'; e.preventDefault();
        } else if (this.onTap) { this.onTap(this.z(x, y)); e.preventDefault(); }
      });
      cv.addEventListener('pointermove', e => {
        const [x, y] = pos(e);
        if (this._drag) {
          let z = this.z(x, y);
          const h = this._drag;
          if (h.constrain) z = h.constrain(z);
          h.z = z;
          if (h.onMove) h.onMove(z);
          if (this.onchange) this.onchange();
          e.preventDefault();
        } else {
          cv.style.cursor = hit(x, y, false) ? 'grab' : (this.onTap ? 'crosshair' : 'default');
        }
      });
      const up = () => { this._drag = null; cv.style.cursor = 'default'; };
      cv.addEventListener('pointerup', up);
      cv.addEventListener('pointercancel', up);
    }
    get s() { return this.W / (2 * this.span); }
    px(z) { const s = this.s; return [this.W / 2 + (z[0] - this.center[0]) * s, this.H / 2 - (z[1] - this.center[1]) * s]; }
    z(x, y) { const s = this.s; return [this.center[0] + (x - this.W / 2) / s, this.center[1] - (y - this.H / 2) / s]; }
    view(center, span) { this.center = center.slice(); this.span = span; return this; }
    /* add a draggable point */
    handle(h) {
      h = Object.assign({ z: [0, 0], c: 'p1', label: '' }, h);
      this.handles.push(h);
      this.cv.style.touchAction = 'none';
      return h;
    }
    /* pulsing rings that mark the draggable points until the picture is first touched */
    clearHints() {
      this.touched = true;
      this._hintEls.forEach(e => e.remove());
      this._hintEls = [];
    }
    _hints() {
      const vis = this.handles.filter(h => !h.hidden);
      while (this._hintEls.length < vis.length) { const e = document.createElement('div'); e.className = 'hint'; this.wrap.appendChild(e); this._hintEls.push(e); }
      while (this._hintEls.length > vis.length) this._hintEls.pop().remove();
      vis.forEach((h, i) => {
        const q = this.px(h.z), e = this._hintEls[i];
        e.style.left = (q[0] / this.W * 100) + '%'; e.style.top = (q[1] / this.H * 100) + '%';
        e.style.borderColor = col(h.c);
        e.hidden = q[0] < 0 || q[1] < 0 || q[0] > this.W || q[1] > this.H;
      });
    }
    begin(o) {
      o = o || {};
      const c = this.ctx;
      c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      c.globalAlpha = 1; c.setLineDash([]); c.shadowBlur = 0;
      c.fillStyle = col('plot-bg'); c.fillRect(0, 0, this.W, this.H);
      if (o.grid !== false && this.o.grid) this.grid();
      return this;
    }
    grid(o) {
      o = o || {};
      const c = this.ctx, st = CA.niceStep(this.span / 3.2);
      const tl = this.z(0, 0), br = this.z(this.W, this.H);
      c.lineWidth = 1; c.setLineDash([]);
      if (!o.axesOnly) {
        c.strokeStyle = col('plot-grid'); c.beginPath();
        for (let x = Math.ceil(tl[0] / st) * st; x <= br[0]; x += st) { const X = Math.round(this.px([x, 0])[0]) + 0.5; c.moveTo(X, 0); c.lineTo(X, this.H); }
        for (let y = Math.ceil(br[1] / st) * st; y <= tl[1]; y += st) { const Y = Math.round(this.px([0, y])[1]) + 0.5; c.moveTo(0, Y); c.lineTo(this.W, Y); }
        c.stroke();
      }
      if (this.o.axes) {
        const o0 = this.px([0, 0]);
        c.strokeStyle = o.axisColor || col('plot-axis'); c.globalAlpha = o.alpha || 1; c.beginPath();
        c.moveTo(0, Math.round(o0[1]) + 0.5); c.lineTo(this.W, Math.round(o0[1]) + 0.5);
        c.moveTo(Math.round(o0[0]) + 0.5, 0); c.lineTo(Math.round(o0[0]) + 0.5, this.H);
        c.stroke();
        c.font = '11px ' + FONT; c.fillStyle = o.axisColor || col('muted');
        const ly = CA.clamp(o0[1] + 13, 12, this.H - 4), lx = CA.clamp(o0[0] - 5, 22, this.W - 4);
        const tick = v => { const s = Math.abs(v) < 1e-9 ? '0' : String(parseFloat(v.toFixed(4))); return s.replace('-', '−'); };
        c.textAlign = 'center';
        for (let x = Math.ceil(tl[0] / st) * st; x <= br[0]; x += st) { if (Math.abs(x) < st / 2) continue; const X = this.px([x, 0])[0]; if (X < 14 || X > this.W - 14) continue; c.fillText(tick(x), X, ly); }
        c.textAlign = 'right';
        for (let y = Math.ceil(br[1] / st) * st; y <= tl[1]; y += st) { if (Math.abs(y) < st / 2) continue; const Y = this.px([0, y])[1]; if (Y < 10 || Y > this.H - 8) continue; const t = tick(y); c.fillText((t === '1' ? '' : t === '−1' ? '−' : t) + 'i', lx, Y + 4); }
        c.globalAlpha = 1;
      }
      return this;
    }
    _stroke(st) {
      const c = this.ctx, colr = col(st.c || 'ink'), w = st.w || 1.75;
      c.lineWidth = w; c.setLineDash(st.dash || []); c.lineJoin = 'round'; c.lineCap = 'round';
      c.globalAlpha = st.alpha == null ? 1 : st.alpha; c.strokeStyle = colr;
      if (CA.dark && w >= 2 && st.glow !== false && !st.dash && !isWhite(colr)) { c.shadowColor = colr; c.shadowBlur = 8; }
      c.stroke();
      c.shadowBlur = 0; c.globalAlpha = 1; c.setLineDash([]);
    }
    _fill(st) {
      const c = this.ctx;
      c.globalAlpha = st.fa == null ? 0.16 : st.fa; c.fillStyle = col(st.fill); c.fill(); c.globalAlpha = 1;
    }
    /* polyline in complex coordinates; st: {c, w, dash, alpha, fill, fa, close, jump, glow} */
    poly(pts, st) {
      st = st || {};
      const c = this.ctx, jump = st.jump || 0;
      c.beginPath();
      let pen = false, lx = 0, ly = 0;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!p || !isFinite(p[0]) || !isFinite(p[1])) { pen = false; continue; }
        const q = this.px(p), X = CA.clamp(q[0], -4000, 4000), Y = CA.clamp(q[1], -4000, 4000);
        if (pen && jump && Math.hypot(X - lx, Y - ly) > jump) pen = false;
        if (pen) c.lineTo(X, Y); else { c.moveTo(X, Y); pen = true; }
        lx = X; ly = Y;
      }
      if (st.close) c.closePath();
      if (st.fill) this._fill(st);
      if (st.c !== null) this._stroke(st);
      return this;
    }
    curve(zt, t0, t1, n, st) {
      const pts = [];
      for (let k = 0; k <= n; k++) pts.push(zt(t0 + (t1 - t0) * k / n));
      return this.poly(pts, st);
    }
    circle(c0, r, st) {
      st = st || {};
      const c = this.ctx, q = this.px(c0);
      c.beginPath(); c.arc(q[0], q[1], Math.max(0, r * this.s), 0, TAU);
      if (st.fill) this._fill(st);
      if (st.c !== null) this._stroke(st);
      return this;
    }
    /* circular arc about c0 from angle a0 to a1 (counter-clockwise if a1 > a0) */
    arc(c0, r, a0, a1, st) {
      const pts = [], n = Math.max(8, Math.ceil(Math.abs(a1 - a0) * 16));
      for (let k = 0; k <= n; k++) pts.push(C.add(c0, C.polar(r, a0 + (a1 - a0) * k / n)));
      return this.poly(pts, st);
    }
    seg(a, b, st) { return this.poly([a, b], st); }
    arrowHead(tip, dir, st) {
      const c = this.ctx, q = this.px(tip), a = Math.atan2(-dir[1], dir[0]), L = (st && st.size) || 8;
      c.beginPath();
      c.moveTo(q[0], q[1]);
      c.lineTo(q[0] - L * Math.cos(a - 0.42), q[1] - L * Math.sin(a - 0.42));
      c.lineTo(q[0] - L * Math.cos(a + 0.42), q[1] - L * Math.sin(a + 0.42));
      c.closePath(); c.globalAlpha = (st && st.alpha) || 1; c.fillStyle = col((st && st.c) || 'ink'); c.fill(); c.globalAlpha = 1;
      return this;
    }
    arrow(a, b, st) {
      st = st || {};
      this.poly([a, b], st);
      if (C.dist(a, b) * this.s > 6) this.arrowHead(b, C.sub(b, a), st);
      return this;
    }
    /* direction arrows along a polyline at the given fractions of its length */
    arrows(pts, st, fracs) {
      fracs = fracs || [0.3, 0.8];
      const n = pts.length;
      for (const f of fracs) {
        const i = Math.max(1, Math.min(n - 1, Math.round(f * (n - 1))));
        const a = pts[i - 1], b = pts[i];
        if (a && b && isFinite(a[0]) && isFinite(b[0]) && C.dist(a, b) > 0) this.arrowHead(b, C.sub(b, a), st);
      }
      return this;
    }
    /* bright beads travelling along a polyline, to show its direction; t is a clock in seconds */
    flow(pts, st, t) {
      st = st || {};
      const P = [], L = [0];
      for (const p of pts) { if (p && isFinite(p[0]) && isFinite(p[1])) P.push(this.px(p)); }
      for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      const total = L[L.length - 1];
      if (!(total > 8)) return this;
      const n = Math.max(1, Math.round(total / (st.gap || 110))), speed = (st.speed || 46) / total, c = this.ctx, colr = col(st.c || 'ink');
      let i = 1;
      c.fillStyle = colr;
      if (CA.dark || isWhite(colr)) { c.shadowColor = colr; c.shadowBlur = 9; }
      for (let k = 0; k < n; k++) {
        const s = ((((k / n + (t || 0) * speed) % 1) + 1) % 1) * total;
        if (L[i - 1] > s) i = 1;
        while (i < L.length - 1 && L[i] < s) i++;
        const u = (s - L[i - 1]) / Math.max(L[i] - L[i - 1], 1e-9);
        c.beginPath(); c.arc(P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u, st.r || 3, 0, TAU); c.fill();
      }
      c.shadowBlur = 0;
      return this;
    }
    dot(z, st) {
      st = st || {};
      if (!isFinite(z[0]) || !isFinite(z[1])) return this;
      const c = this.ctx, q = this.px(z), r = st.r || 4;
      c.beginPath(); c.arc(q[0], q[1], r, 0, TAU);
      if (st.hollow) { c.fillStyle = col('plot-bg'); c.fill(); c.lineWidth = 1.75; c.strokeStyle = col(st.c || 'ink'); c.stroke(); }
      else { c.fillStyle = col(st.c || 'ink'); c.fill(); }
      if (st.label) this.label(z, st.label, { c: st.lc || st.c, dx: st.dx == null ? 8 : st.dx, dy: st.dy == null ? -8 : st.dy, bold: st.bold });
      return this;
    }
    cross(z, st) {
      st = st || {};
      const c = this.ctx, q = this.px(z), r = st.r || 5;
      c.beginPath(); c.moveTo(q[0] - r, q[1] - r); c.lineTo(q[0] + r, q[1] + r); c.moveTo(q[0] - r, q[1] + r); c.lineTo(q[0] + r, q[1] - r);
      c.lineWidth = st.w || 2; c.strokeStyle = col(st.c || 'ink'); c.stroke();
      if (st.label) this.label(z, st.label, { c: st.c, dx: 8, dy: -8 });
      return this;
    }
    label(z, text, st) {
      st = st || {};
      const c = this.ctx, q = this.px(z);
      c.font = (st.bold ? '600 ' : '') + (st.size || 12.5) + 'px ' + FONT;
      c.textAlign = st.align || 'left';
      const x = q[0] + (st.dx || 0), y = q[1] + (st.dy || 0);
      if (st.halo !== false) {
        const light = isWhite(col(st.c || 'ink'));
        c.lineWidth = 3; c.strokeStyle = light ? 'rgba(0,0,0,.6)' : col('plot-bg'); c.globalAlpha = light ? 1 : 0.85; c.strokeText(text, x, y); c.globalAlpha = 1;
      }
      c.fillStyle = col(st.c || 'ink'); c.fillText(text, x, y);
      return this;
    }
    /* text anchored to a canvas corner: pos = 'tl' | 'tr' | 'bl' | 'br' */
    note(text, pos, st) {
      st = st || {};
      const c = this.ctx; pos = pos || 'tl';
      c.font = (st.bold ? '600 ' : '') + '12px ' + FONT;
      c.textAlign = pos[1] === 'r' ? 'right' : 'left';
      const x = pos[1] === 'r' ? this.W - 8 : 8, y = pos[0] === 'b' ? this.H - 8 : 18;
      c.lineWidth = 3; c.strokeStyle = col('plot-bg'); c.globalAlpha = 0.85; c.strokeText(text, x, y); c.globalAlpha = 1;
      c.fillStyle = col(st.c || 'muted'); c.fillText(text, x, y);
      return this;
    }
    /* small key in a corner: items = [{c, text}] */
    legend(items, pos) {
      const c = this.ctx; pos = pos || 'tr';
      c.font = '11.5px ' + FONT;
      let w = 0;
      items.forEach(it => { w = Math.max(w, c.measureText(it.text).width); });
      const bw = w + 30, bh = items.length * 16 + 8, x0 = pos[1] === 'r' ? this.W - bw - 8 : 8, y0 = pos[0] === 'b' ? this.H - bh - 8 : 8;
      c.globalAlpha = 0.82; c.fillStyle = col('plot-bg'); c.fillRect(x0, y0, bw, bh); c.globalAlpha = 1;
      c.textAlign = 'left';
      items.forEach((it, i) => {
        const y = y0 + 16 * i + 16;
        c.fillStyle = col(it.c); c.fillRect(x0 + 8, y - 6, 12, 3.5);
        c.fillStyle = col('ink'); c.fillText(it.text, x0 + 26, y);
      });
      return this;
    }
    _raster(o, paint) {
      const fast = this.quality === 'fast';
      const res = fast ? Math.max(o.res || 2, 3) : (o.fine || (o.res && o.res > 2 ? 2 : (this.W * this.H > 330000 ? 1.5 : 1)));
      this._rastered = true;
      const w = Math.max(2, Math.ceil(this.W / res)), h = Math.max(2, Math.ceil(this.H / res));
      if (!this._off) this._off = document.createElement('canvas');
      const off = this._off, ctx = this.ctx;
      const ck = o.key == null ? null : [o.key, res, w, h, this.center[0], this.center[1], this.span, col('plot-bg')].join('|');
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      if (ck !== null && ck === this._ck && off.width === w && off.height === h) { ctx.drawImage(off, 0, 0, w, h, 0, 0, w * res, h * res); return; }
      if (off.width !== w || off.height !== h) { off.width = w; off.height = h; this._img = null; }
      const octx = off.getContext('2d');
      if (!this._img) this._img = octx.createImageData(w, h);
      const data = this._img.data, s = this.s;
      for (let j = 0; j < h; j++) {
        const y = this.center[1] - ((j + 0.5) * res - this.H / 2) / s;
        for (let i = 0; i < w; i++) {
          const x = this.center[0] + ((i + 0.5) * res - this.W / 2) / s;
          paint(x, y, data, 4 * (j * w + i));
        }
      }
      octx.putImageData(this._img, 0, 0);
      this._ck = ck;
      ctx.drawImage(off, 0, 0, w, h, 0, 0, w * res, h * res);
    }
    /* domain colouring of f; o: {res, fine, key, mode: 'bands' | 'plain' | 'grid', mask(x,y)->bool}.
       Drawn coarsely while something is moving and sharply once it rests; `key` lets an unchanged picture be reused. */
    domain(f, o) {
      o = o || {};
      const mode = o.mode || 'bands', mask = o.mask, bg = [0, 0, 0];
      const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(col('plot-bg'));
      if (m) { bg[0] = parseInt(m[1], 16); bg[1] = parseInt(m[2], 16); bg[2] = parseInt(m[3], 16); }
      this._raster(o, (x, y, data, k) => {
        if (mask && !mask(x, y)) { data[k] = bg[0]; data[k + 1] = bg[1]; data[k + 2] = bg[2]; data[k + 3] = 255; return; }
        phaseColor(f([x, y]), data, k, mode);
      });
      return this;
    }
    /* scalar field; o: {res, fine, key, lo, hi, map: t->[r,g,b], bands, mask} */
    heat(fn, o) {
      o = o || {};
      const lo = o.lo == null ? 0 : o.lo, hi = o.hi == null ? 1 : o.hi, map = o.map || tempColor, bands = o.bands || 0, mask = o.mask;
      const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(col('plot-bg'));
      const bg = m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [255, 255, 255];
      this._raster(o, (x, y, data, k) => {
        if (mask && !mask(x, y)) { data[k] = bg[0]; data[k + 1] = bg[1]; data[k + 2] = bg[2]; data[k + 3] = 255; return; }
        const v = fn(x, y);
        if (v !== v) { data[k] = data[k + 1] = data[k + 2] = 128; data[k + 3] = 255; return; }
        const t = (v - lo) / (hi - lo), rgb = map(t);
        let sh = 1;
        if (bands) { const u = t * bands; if (u - Math.floor(u) < 0.07) sh = 0.8; }
        data[k] = rgb[0] * sh; data[k + 1] = rgb[1] * sh; data[k + 2] = rgb[2] * sh; data[k + 3] = 255;
      });
      return this;
    }
    /* draw the handles last */
    end() {
      const c = this.ctx;
      for (const h of this.handles) {
        if (h.hidden) continue;
        const q = this.px(h.z), colr = col(h.c);
        if (CA.dark) { c.shadowColor = colr; c.shadowBlur = 10; }
        c.beginPath(); c.arc(q[0], q[1], 7, 0, TAU); c.fillStyle = colr; c.fill();
        c.shadowBlur = 0;
        c.lineWidth = 2; c.strokeStyle = col('plot-bg'); c.stroke();
        c.beginPath(); c.arc(q[0], q[1], 8.5, 0, TAU); c.lineWidth = 1; c.strokeStyle = colr; c.stroke();
        if (h.label) this.label(h.z, h.label, { c: h.lc || h.c, dx: 11, dy: -10, bold: true });
      }
      if (!this.touched && this.handles.length) this._hints();
      return this;
    }
  }

  /* ---------- a 3D relief: height = log|f| (compressed), colour = phase; drag to turn ---------- */
  class Relief extends Surface {
    constructor(host, o) {
      o = Object.assign({ ratio: 0.8, az: -0.6, el: 0.62, n: 64 }, o || {});
      super(host, o.ratio, 'plane relief');
      this.o = o; this.az = o.az; this.el = o.el; this.spin = true;
      const cv = this.cv;
      cv.style.touchAction = 'none';
      let drag = null;
      cv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, this.az, this.el]; this.spin = false; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } cv.style.cursor = 'grabbing'; });
      cv.addEventListener('pointermove', e => {
        if (!drag) return;
        this.az = drag[2] + (e.clientX - drag[0]) * 0.01;
        this.el = CA.clamp(drag[3] + (e.clientY - drag[1]) * 0.006, 0.22, 1.4);
        if (this.onchange) this.onchange();
      });
      const up = () => { drag = null; cv.style.cursor = 'grab'; };
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    }
    /* f: complex function; view: {center, span, ratio}; key: reuse the samples while it is unchanged */
    draw(f, view, key) {
      const n = this.o.n, N = n + 1, c = this.ctx, asp = view.ratio || 1;
      c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      c.globalAlpha = 1; c.shadowBlur = 0;
      c.fillStyle = col('plot-bg'); c.fillRect(0, 0, this.W, this.H);
      const ck = key == null ? null : key + '|' + view.center[0] + '|' + view.center[1] + '|' + view.span + '|' + asp;
      if (ck === null || ck !== this._ck) {
        const Z = this._Z || (this._Z = new Float32Array(N * N)), R = this._R || (this._R = new Uint8ClampedArray(N * N * 4));
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
          const v = f([view.center[0] + view.span * (-1 + 2 * i / n), view.center[1] + view.span * asp * (-1 + 2 * j / n)]);
          const m = Math.hypot(v[0], v[1]), id = j * N + i;
          Z[id] = m !== m ? 0 : !isFinite(m) ? 1 : m === 0 ? -1 : Math.atan(0.75 * Math.log(m)) * 0.6366;
          phaseColor(v, R, 4 * id, 'bands');
        }
        this._ck = ck;
      }
      const Z = this._Z, R = this._R, ca = Math.cos(this.az), sa = Math.sin(this.az), ce = Math.cos(this.el), se = Math.sin(this.el);
      const S = Math.min(this.W / 2.9, this.H / 2.3), ox = this.W / 2, oy = this.H * 0.6, Hh = 0.85;
      const X = this._X || (this._X = new Float32Array(N * N)), Y = this._Y || (this._Y = new Float32Array(N * N));
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const x = -1 + 2 * i / n, y = (-1 + 2 * j / n) * asp, id = j * N + i;
        const xr = x * ca - y * sa, yr = x * sa + y * ca;
        X[id] = ox + xr * S; Y[id] = oy - (yr * se + Z[id] * Hh * ce) * S;
      }
      /* painter's order: far rows first */
      const jFar = ca > 0, iFar = sa > 0, outerJ = Math.abs(ca) >= Math.abs(sa), k = n * Hh * 0.5;
      const cell = (i, j) => {
        const a = j * N + i, b = a + 1, d = a + N, e = d + 1;
        const dzx = (Z[b] - Z[a]) * k, dzy = (Z[d] - Z[a]) * k;
        const sh = CA.clamp(0.62 + 0.5 * (0.5 * dzx + 0.4 * dzy + 0.76) / Math.sqrt(dzx * dzx + dzy * dzy + 1), 0.4, 1.08);
        const colr = 'rgb(' + ((R[4 * a] * sh) | 0) + ',' + ((R[4 * a + 1] * sh) | 0) + ',' + ((R[4 * a + 2] * sh) | 0) + ')';
        c.beginPath(); c.moveTo(X[a], Y[a]); c.lineTo(X[b], Y[b]); c.lineTo(X[e], Y[e]); c.lineTo(X[d], Y[d]); c.closePath();
        c.fillStyle = colr; c.fill(); c.strokeStyle = colr; c.stroke();
      };
      c.lineWidth = 0.7; c.lineJoin = 'round';
      for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) {
        const a = outerJ ? u : v, b = outerJ ? v : u;
        cell(iFar ? n - 1 - b : b, jFar ? n - 1 - a : a);
      }
      c.font = '11px ' + FONT; c.textAlign = 'left'; c.fillStyle = col('muted');
      c.fillText('drag to turn', 8, this.H - 8);
      return this;
    }
  }

  /* ---------- small chart (lines, bars, dots) ---------- */
  class Chart extends Surface {
    constructor(host, o) {
      o = Object.assign({ ratio: 0.6 }, o || {});
      super(host, o.ratio, 'chart');
      this.o = o;
    }
    /* v: {x0,x1,y0,y1, logy, xlabel, ylabel, xint} */
    begin(v) {
      this.v = v;
      const c = this.ctx;
      c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      c.globalAlpha = 1; c.setLineDash([]); c.shadowBlur = 0;
      c.fillStyle = col('plot-bg'); c.fillRect(0, 0, this.W, this.H);
      const m = this.m = { l: 50, r: 14, t: 14, b: v.xlabel ? 40 : 26 };
      const pw = this.W - m.l - m.r, ph = this.H - m.t - m.b;
      const ly = y => v.logy ? Math.log10(Math.max(y, 1e-300)) : y;
      const Y0 = ly(v.y0), Y1 = ly(v.y1);
      this.X = x => m.l + (x - v.x0) / (v.x1 - v.x0) * pw;
      this.Y = y => m.t + ph - (ly(y) - Y0) / (Y1 - Y0) * ph;
      c.font = '11px ' + FONT; c.lineWidth = 1;
      // y ticks
      c.textAlign = 'right';
      const yt = [];
      if (v.logy) { const stp = Math.max(1, Math.ceil((Y1 - Y0) / 6)); for (let e = Math.ceil(Y0); e <= Y1 + 1e-9; e += stp) yt.push(Math.pow(10, e)); }
      else { const stp = CA.niceStep((v.y1 - v.y0) / 4.5); for (let y = Math.ceil(v.y0 / stp - 1e-9) * stp; y <= v.y1 + 1e-9; y += stp) yt.push(y); }
      for (const y of yt) {
        const Y = Math.round(this.Y(y)) + 0.5;
        c.strokeStyle = col('plot-grid'); c.beginPath(); c.moveTo(m.l, Y); c.lineTo(this.W - m.r, Y); c.stroke();
        c.fillStyle = col('muted');
        let lab;
        if (v.logy) { const e = Math.round(Math.log10(y)); lab = e === 0 ? '1' : '10' + String(e).split('').map(ch => ({ '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }[ch])).join(''); }
        else lab = String(parseFloat(y.toFixed(6))).replace('-', '−');
        c.fillText(lab, m.l - 6, Y + 4);
      }
      // x ticks
      c.textAlign = 'center';
      let xs = CA.niceStep((v.x1 - v.x0) / 6); if (v.xint) xs = Math.max(1, Math.round(xs));
      for (let x = Math.ceil(v.x0 / xs - 1e-9) * xs; x <= v.x1 + 1e-9; x += xs) {
        const X = Math.round(this.X(x)) + 0.5;
        c.strokeStyle = col('plot-grid'); c.beginPath(); c.moveTo(X, m.t); c.lineTo(X, m.t + ph); c.stroke();
        c.fillStyle = col('muted'); c.fillText(String(parseFloat(x.toFixed(6))).replace('-', '−'), X, m.t + ph + 15);
      }
      c.strokeStyle = col('plot-axis'); c.strokeRect(m.l + 0.5, m.t + 0.5, pw, ph);
      c.fillStyle = col('muted');
      if (v.xlabel) c.fillText(v.xlabel, m.l + pw / 2, this.H - 8);
      if (v.ylabel) { c.save(); c.translate(13, m.t + ph / 2); c.rotate(-Math.PI / 2); c.fillText(v.ylabel, 0, 0); c.restore(); }
      c.save(); c.beginPath(); c.rect(m.l, m.t, pw, ph); c.clip();
      this._clipped = true;
      return this;
    }
    line(pts, st) {
      st = st || {};
      const c = this.ctx, colr = col(st.c || 'p2'); c.beginPath(); let pen = false;
      for (const p of pts) {
        if (!p || !isFinite(p[0]) || !isFinite(p[1]) || (this.v.logy && p[1] <= 0)) { pen = false; continue; }
        const X = this.X(p[0]), Y = CA.clamp(this.Y(p[1]), -2000, 4000);
        if (pen) c.lineTo(X, Y); else { c.moveTo(X, Y); pen = true; }
      }
      c.lineWidth = st.w || 2; c.setLineDash(st.dash || []); c.lineJoin = 'round'; c.strokeStyle = colr;
      if (CA.dark && (st.w || 2) >= 2 && !st.dash) { c.shadowColor = colr; c.shadowBlur = 7; }
      c.stroke(); c.shadowBlur = 0; c.setLineDash([]);
      return this;
    }
    dots(pts, st) {
      st = st || {};
      const c = this.ctx; c.fillStyle = col(st.c || 'p2');
      for (const p of pts) {
        if (!isFinite(p[0]) || !isFinite(p[1]) || (this.v.logy && p[1] <= 0)) continue;
        c.beginPath(); c.arc(this.X(p[0]), this.Y(p[1]), st.r || 3, 0, TAU); c.fill();
      }
      return this;
    }
    bars(pts, st) {
      st = st || {};
      const c = this.ctx, bw = Math.max(2, (st.width || 0.7) * Math.abs(this.X(1) - this.X(0)));
      const base = this.Y(this.v.logy ? this.v.y0 : Math.max(this.v.y0, 0));
      c.fillStyle = col(st.c || 'p2'); c.globalAlpha = st.alpha || 1;
      for (const p of pts) {
        if (!isFinite(p[1]) || (this.v.logy && p[1] <= 0)) continue;
        const X = this.X(p[0]), Y = CA.clamp(this.Y(p[1]), -50, 5000);
        c.fillRect(X - bw / 2, Math.min(Y, base), bw, Math.abs(base - Y));
      }
      c.globalAlpha = 1;
      return this;
    }
    hline(y, st, text) {
      st = st || {};
      const c = this.ctx, Y = this.Y(y);
      c.beginPath(); c.moveTo(this.m.l, Y); c.lineTo(this.W - this.m.r, Y);
      c.lineWidth = st.w || 1.5; c.setLineDash(st.dash || [5, 4]); c.strokeStyle = col(st.c || 'p1'); c.stroke(); c.setLineDash([]);
      if (text) { c.font = '11.5px ' + FONT; c.textAlign = 'right'; c.fillStyle = col(st.c || 'p1'); c.fillText(text, this.W - this.m.r - 6, Y - 5); }
      return this;
    }
    vline(x, st, text) {
      st = st || {};
      const c = this.ctx, X = this.X(x);
      c.beginPath(); c.moveTo(X, this.m.t); c.lineTo(X, this.H - this.m.b);
      c.lineWidth = st.w || 1.5; c.setLineDash(st.dash || [5, 4]); c.strokeStyle = col(st.c || 'p1'); c.stroke(); c.setLineDash([]);
      if (text) { c.font = '11.5px ' + FONT; c.textAlign = 'left'; c.fillStyle = col(st.c || 'p1'); c.fillText(text, X + 5, this.m.t + 14); }
      return this;
    }
    legend(items) {
      const c = this.ctx; c.font = '11.5px ' + FONT; c.textAlign = 'left';
      let y = this.m.t + 16;
      for (const it of items) {
        c.fillStyle = col(it.c); c.fillRect(this.m.l + 10, y - 8, 12, 3 + (it.bar ? 6 : 0));
        c.fillStyle = col('ink'); c.fillText(it.text, this.m.l + 28, y);
        y += 16;
      }
      return this;
    }
    end() { if (this._clipped) { this.ctx.restore(); this._clipped = false; } return this; }
  }

  refreshColors();
  Object.assign(CA, { Plane, Chart, Relief, col, refreshColors, phaseColor, tempColor, seqColor, FONT });
})();
