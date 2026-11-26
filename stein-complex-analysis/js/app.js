/* app.js: chapter registry, hash router, sidebar, demo framework, math typesetting. */
(function () {
  'use strict';
  const CA = window.CA;
  CA.chapters = [];
  CA.demos = {};
  CA.chapter = def => { def.sections = def.sections || []; CA.chapters.push(def); };
  CA.section = (chId, sec) => { CA.chapters.find(c => c.id === chId).sections.push(sec); };
  CA.demo = (name, build) => { CA.demos[name] = build; };

  /* Full details of a section: every definition and result in the book's order, each with a complete
     proof. An entry is { k: kind, n: 'Theorem 1.2' (numbered results only), t: short title,
     h: statement, p: proof, pl: label of the proof toggle }. */
  CA.details = {};
  const KIND = { def: 'Definition', thm: 'Theorem', prop: 'Proposition', lem: 'Lemma', cor: 'Corollary', ex: 'Example', rem: 'Remark', fact: 'Fact', note: 'Notation' };
  const slug = s => String(s).replace(/<[^>]+>/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const itemLabel = it => it.n || KIND[it.k] || '';
  CA.detail = (secId, items) => {
    const list = CA.details[secId] || (CA.details[secId] = []);
    items.forEach(it => {
      const base = 'i-' + slug(it.n ? it.n : itemLabel(it) + ' ' + (it.t || ''));
      let id = base, k = 2;
      while (list.some(x => x.id === id)) id = base + '-' + (k++);
      it.id = id; list.push(it);
    });
  };

  const el =(tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  CA.el = el;

  const MACROS = {
    '\\C': '\\mathbb{C}', '\\R': '\\mathbb{R}', '\\Z': '\\mathbb{Z}', '\\N': '\\mathbb{N}',
    '\\D': '\\mathbb{D}', '\\H': '\\mathbb{H}', '\\Om': '\\Omega', '\\eps': '\\varepsilon',
    '\\res': '\\operatorname{res}', '\\re': '\\operatorname{Re}', '\\im': '\\operatorname{Im}',
    '\\Log': '\\operatorname{Log}', '\\Arg': '\\operatorname{Arg}', '\\Aut': '\\operatorname{Aut}',
    '\\conj': '\\overline{#1}', '\\abs': '\\left|#1\\right|', '\\dz': '\\,dz', '\\dzeta': '\\,d\\zeta',
    '\\pd': '\\dfrac{\\partial #1}{\\partial #2}'
  };
  /* Math is typeset by the bundled KaTeX when it is present (the local site), and otherwise by
     MathJax if the page loaded it (the hosted copy, which cannot ship KaTeX's font files). */
  CA.mathjaxConfig = () => {
    const macros = {};
    Object.keys(MACROS).forEach(k => { const v = MACROS[k], n = v.indexOf('#2') >= 0 ? 2 : v.indexOf('#1') >= 0 ? 1 : 0; macros[k.slice(1)] = n ? [v, n] : v; });
    return { tex: { inlineMath: [['\\(', '\\)']], displayMath: [['\\[', '\\]']], macros }, svg: { fontCache: 'local' }, startup: { typeset: false }, options: { enableMenu: false } };
  };
  function typeset(node) {
    try {
      if (window.renderMathInElement) {
        window.renderMathInElement(node, {
          delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
          macros: MACROS, throwOnError: false, strict: false
        });
      } else if (window.MathJax && window.MathJax.typeset) {
        if (window.MathJax.typesetClear) window.MathJax.typesetClear();
        window.MathJax.typeset([node]);
      }
    } catch (e) { console.error(e); }
  }
  CA.typeset = typeset;

  /* ---------- demo framework ---------- */
  let uid = 0;
  const active = new Set();
  CA.active = active;

  class DemoBox {
    constructor(host, name) {
      this.name = name; this.host = host; this.id = name + '-' + (uid++);
      const caption = host.innerHTML.trim();
      host.innerHTML = '';
      const head = el('div', 'demo-head');
      head.appendChild(el('span', 'demo-kicker', 'Interactive'));
      head.appendChild(el('span', 'demo-title', host.dataset.title || ''));
      host.appendChild(head);
      this.stage = el('div', 'demo-stage'); host.appendChild(this.stage);
      this.tryRow = el('div', 'demo-tries'); host.appendChild(this.tryRow);
      this.controls = el('div', 'demo-controls'); host.appendChild(this.controls);
      this.noteEl = el('div', 'demo-note'); host.appendChild(this.noteEl);
      this.statsEl = el('div', 'demo-stats'); host.appendChild(this.statsEl);
      this.out = el('div', 'demo-readout'); this.out.setAttribute('aria-live', 'off'); host.appendChild(this.out);
      if (caption) { const cap = el('div', 'demo-caption', caption); host.appendChild(cap); }
      this.surfaces = []; this._pending = false; this._cleanup = []; this._n = 0; this.draw = null;
      this.t = 0; this._tok = 0; this.animated = false; this._visible = true; this._tries = [];
    }
    _pane(label, cls) {
      const pane = el('div', 'pane' + (cls ? ' ' + cls : ''));
      if (label) pane.appendChild(el('div', 'pane-label', label));
      this.stage.appendChild(pane);
      this.stage.dataset.count = this.stage.children.length;
      return pane;
    }
    plane(o) {
      o = o || {};
      const p = new CA.Plane(this._pane(o.label, (o.cls || '') + ((o.ratio || 1) > 0.85 ? ' square' : '')), o);
      p.onchange = () => this.redraw();
      this.surfaces.push(p);
      return p;
    }
    chart(o) {
      o = o || {};
      const ch = new CA.Chart(this._pane(o.label, o.cls), o);
      ch.onchange = () => this.redraw();
      this.surfaces.push(ch);
      return ch;
    }
    /* 3D relief of log|f|, coloured by phase */
    relief(o) {
      o = o || {};
      const r = new CA.Relief(this._pane(o.label, o.cls), o);
      r.onchange = () => { if (this._pending) return; this._pending = true; requestAnimationFrame(() => { this._pending = false; this._paint(); }); };
      this.surfaces.push(r);
      return r;
    }
    _wrap(label) {
      const w = el('label', 'ctl');
      if (label) w.appendChild(el('span', 'ctl-label', label));
      this.controls.appendChild(w);
      return w;
    }
    slider(label, o) {
      const w = this._wrap(label), inp = el('input');
      inp.type = 'range'; inp.min = o.min; inp.max = o.max; inp.step = o.step || 'any'; inp.value = o.value;
      inp.id = this.id + '-c' + (this._n++);
      const val = el('span', 'ctl-val');
      const f = o.fmt || (v => CA.fmt(v, (String(o.step || '').split('.')[1] || '').length));
      const show = () => { val.innerHTML = f(parseFloat(inp.value)); };
      inp.addEventListener('input', () => { show(); if (o.onInput) o.onInput(parseFloat(inp.value)); this.redraw(); });
      w.appendChild(inp); w.appendChild(val); show();
      return { get value() { return parseFloat(inp.value); }, set value(v) { inp.value = v; show(); }, el: inp, wrap: w };
    }
    select(label, options, value, onChange) {
      const w = this._wrap(label), sel = el('select');
      sel.id = this.id + '-c' + (this._n++);
      for (const op of options) { const o = el('option'); o.value = op[0]; o.textContent = op[1]; sel.appendChild(o); }
      if (value != null) sel.value = value;
      sel.addEventListener('change', () => { if (onChange) onChange(sel.value); this.redraw(); });
      w.appendChild(sel);
      return { get value() { return sel.value; }, set value(v) { sel.value = v; }, el: sel, wrap: w };
    }
    check(label, value, onChange) {
      const w = el('label', 'ctl ctl-check'), inp = el('input');
      inp.type = 'checkbox'; inp.checked = !!value; inp.id = this.id + '-c' + (this._n++);
      inp.addEventListener('change', () => { if (onChange) onChange(inp.checked); this.redraw(); });
      w.appendChild(inp); w.appendChild(el('span', 'ctl-label', label));
      this.controls.appendChild(w);
      return { get value() { return inp.checked; }, set value(v) { inp.checked = v; }, el: inp, wrap: w };
    }
    button(label, fn) {
      const b = el('button', 'btn', label);
      b.type = 'button'; b.id = this.id + '-c' + (this._n++);
      b.addEventListener('click', () => { fn(); this.redraw(); });
      this.controls.appendChild(b);
      return b;
    }
    /* text box holding a formula in z; returns {f, value} and keeps the last valid function */
    formula(label, value, onChange) {
      const w = this._wrap(label), inp = el('input', 'ctl-text');
      inp.type = 'text'; inp.value = value; inp.spellcheck = false; inp.autocomplete = 'off';
      inp.id = this.id + '-c' + (this._n++);
      const msg = el('span', 'ctl-msg');
      const state = { f: CA.compile(value), value, el: inp, wrap: w };
      const apply = () => {
        try { state.f = CA.compile(inp.value); state.value = inp.value; msg.textContent = ''; inp.classList.remove('bad'); if (onChange) onChange(state); this.redraw(); }
        catch (e) { msg.textContent = e.message; inp.classList.add('bad'); }
      };
      inp.addEventListener('change', apply);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { apply(); e.preventDefault(); } });
      state.set = v => { inp.value = v; apply(); };
      w.appendChild(inp); w.appendChild(msg);
      return state;
    }
    say(html) { this.out.innerHTML = html; }
    /* headline numbers as tiles: [{k: label, v: value html, c: colour class, s: small print, state: 'good' | 'bad'}] */
    stats(list) {
      this.statsEl.innerHTML = list.map(s => '<div class="stat' + (s.state ? ' ' + s.state : '') + '"><div class="stat-k">' + s.k + '</div><div class="stat-v' + (s.c ? ' ' + s.c : '') + '">' + s.v + '</div>' + (s.s ? '<div class="stat-s">' + s.s + '</div>' : '') + '</div>').join('');
    }
    /* guided experiments: [{label, note, go(api)}]. `go` may be async; api animates handles, sliders and selects. */
    tries(list) {
      this._tries = list;
      this.tryRow.innerHTML = '';
      this.tryRow.appendChild(el('span', 'tries-label', 'Try'));
      list.forEach((t, i) => {
        const b = el('button', 'chip', t.label);
        b.type = 'button'; b.id = this.id + '-t' + i;
        b.addEventListener('click', () => this._try(i, b));
        this.tryRow.appendChild(b);
      });
    }
    _try(i, btn) {
      const t = this._tries[i], token = ++this._tok;
      this.tryRow.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === btn));
      this.noteEl.innerHTML = t.note ? '<span class="note-label">Notice</span>' + t.note : '';
      this.surfaces.forEach(s => { if (s.clearHints) s.clearHints(); });
      const alive = () => token === this._tok && this.host.isConnected;
      const anim = (dur, step) => new Promise(res => {
        if (CA.reduced) { step(1, 1); this.redraw(); return res(true); }
        const t0 = performance.now();
        const frame = now => {
          if (!alive()) return res(false);
          const u = Math.min(1, (now - t0) / (dur * 1000));
          step(u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, u);
          this.redraw();
          if (u < 1) requestAnimationFrame(frame); else res(true);
        };
        requestAnimationFrame(frame);
      });
      const api = {
        alive, run: anim,
        move: (h, z, dur) => { const a = h.z.slice(); return anim(dur || 0.9, e => { const p = [a[0] + (z[0] - a[0]) * e, a[1] + (z[1] - a[1]) * e]; h.z = h.constrain ? h.constrain(p) : p; if (h.onMove) h.onMove(h.z); }); },
        path: (h, fn, dur) => anim(dur || 2.5, (e, u) => { h.z = fn(e, u); if (h.onMove) h.onMove(h.z); }),
        slide: (s, v, dur) => { const a = s.value; return anim(dur || 0.9, e => { s.value = a + (v - a) * e; }); },
        pick: (s, v) => { if (s.el.value !== String(v)) { s.el.value = v; s.el.dispatchEvent(new Event('change', { bubbles: true })); } },
        check: (s, v) => { if (s.el.checked !== v) { s.el.checked = v; s.el.dispatchEvent(new Event('change', { bubbles: true })); } },
        wait: ms => new Promise(res => setTimeout(() => res(alive()), CA.reduced ? 0 : ms))
      };
      Promise.resolve().then(() => t.go(api)).catch(e => console.error('try ' + this.name, e));
      this.redraw();
    }
    _q(q) { this.surfaces.forEach(s => { s.quality = q; }); }
    _paint() {
      if (!this.host.isConnected || !this.draw) return;
      try { this.draw(); } catch (e) { console.error('demo ' + this.name, e); }
    }
    /* draw coarsely now and sharply once things stop moving */
    redraw() {
      this._q('fast');
      clearTimeout(this._ft);
      this._ft = setTimeout(() => { this._q('fine'); if (this.surfaces.some(s => s._rastered)) this._paint(); }, 180);
      if (this._pending) return;
      this._pending = true;
      requestAnimationFrame(() => { this._pending = false; this._paint(); });
    }
    /* first paint, then a gentle animation clock (box.t, in seconds) for demos that ask for one */
    start() {
      this._q('fine'); this._paint();
      if (window.IntersectionObserver) { this._io = new IntersectionObserver(es => { this._visible = es[0].isIntersecting; }); this._io.observe(this.host); }
      if (!this.animated || CA.reduced) return;
      let last = performance.now();
      const tick = now => {
        if (!this.host.isConnected) return;
        this._raf = requestAnimationFrame(tick);
        if (!this._visible || document.hidden || now - last < 33) return;
        this.t += Math.min(0.1, (now - last) / 1000); last = now;
        if (!this._pending) this._paint();
      };
      this._raf = requestAnimationFrame(tick);
    }
    /* play / pause button driving step(dt) every frame */
    player(label, step) {
      let running = false, last = 0, raf = 0;
      const btn = el('button', 'btn btn-play');
      btn.type = 'button'; btn.id = this.id + '-c' + (this._n++);
      const paint = () => { btn.innerHTML = (running ? '❚❚ Pause' : '▶ ' + label); };
      const tick = t => {
        if (!running || !this.host.isConnected) { running = false; paint(); return; }
        const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
        if (step(dt) === false) { running = false; paint(); }
        this.redraw();
        if (running) raf = requestAnimationFrame(tick);
      };
      const api = {
        start() { if (!running) { running = true; last = performance.now(); paint(); raf = requestAnimationFrame(tick); } },
        stop() { running = false; cancelAnimationFrame(raf); paint(); },
        get running() { return running; }
      };
      btn.addEventListener('click', () => { running ? api.stop() : api.start(); });
      this.controls.appendChild(btn); paint();
      this._cleanup.push(() => api.stop());
      return api;
    }
    destroy() {
      this._tok++;
      clearTimeout(this._ft); cancelAnimationFrame(this._raf);
      if (this._io) this._io.disconnect();
      this._cleanup.forEach(f => f());
      this.surfaces.forEach(s => s.destroy());
      active.delete(this);
    }
  }
  CA.DemoBox = DemoBox;

  function mountDemos(root) {
    root.querySelectorAll('.demo[data-demo]').forEach(host => {
      const name = host.dataset.demo, build = CA.demos[name];
      if (!build) { host.innerHTML = '<p class="err">Demo “' + name + '” is not available.</p>'; return; }
      const box = new DemoBox(host, name);
      try { build(box); active.add(box); box.start(); }
      catch (e) { console.error('demo ' + name, e); box.say('<span class="err">This demo failed to start: ' + e.message + '</span>'); }
    });
  }
  function unmountDemos() { [...active].forEach(b => b.destroy()); active.clear(); }

  /* ---------- theme ---------- */
  function store(key, val) { try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; } }
  function applyTheme(t) {
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
    CA.refreshColors();
    active.forEach(b => b.redraw());
  }
  function currentTheme() {
    const t = document.documentElement.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  /* ---------- routing and rendering ---------- */
  const flat = () => { const out = []; CA.chapters.forEach(ch => ch.sections.forEach(s => out.push({ ch, s }))); return out; };
  const visited = () => { try { return JSON.parse(store('ss-visited') || '[]'); } catch (e) { return []; } };
  const local = () => false;
  const bookLink = page => local() && page ? ' · <a class="book" href="#page=' + (page + 19) + '" target="_blank" rel="noopener">open the book at p. ' + page + '</a>' : '';

  function buildNav() {
    const nav = document.getElementById('nav');
    const seen = visited();
    let html = '<a class="nav-home" href="#home">Overview</a>';
    CA.chapters.forEach(ch => {
      html += '<div class="nav-ch"><a class="nav-ch-title" href="#' + ch.id + '"><span class="nav-num">' + ch.num + '</span>' + ch.title + '</a><ol>';
      ch.sections.forEach(s => {
        html += '<li><a href="#' + s.id + '" data-id="' + s.id + '"' + (seen.includes(s.id) ? ' class="seen"' : '') + '><span class="nav-sec">' + s.num + '</span>' + s.title + '</a></li>';
      });
      html += '</ol></div>';
    });
    nav.innerHTML = html;
  }

  function homeView() {
    let html = '<header class="hero"><p class="eyebrow">Stein &amp; Shakarchi, <i>Complex Analysis</i> · Chapters 1, 2, 3 and 8</p>' +
      '<h1>An interactive companion</h1>' +
      '<p class="lede">Every section of the four chapters, rebuilt around things you can drag. Each page states the result, shows why it is true, lets you test it with your hands, and then reuses the same idea on a different problem.</p></header>';
    html += '<div class="demo" data-demo="home-phase" data-title="A function you can read at a glance">Left: the colour is the argument of \\(f(z)\\): coral where \\(f\\) is positive real, gold where it is positive imaginary, mint where it is negative real, indigo where it is negative imaginary. Dark means \\(|f|\\) is small, bright means it is large, and each band marks \\(|f|\\) doubling. Right: the same function as a landscape whose height is \\(\\log|f|\\). A zero is a dark pit where every colour meets; a pole is a bright tower. Around a zero the colours run in the same order as around the origin for \\(f(z) = z\\), and around a pole they run backwards. Type any formula in \\(z\\). These two pictures are used throughout the site.</div>';
    html += '<section class="how"><h2>How each page is organised</h2><ol class="steps">' +
      '<li><b>The idea.</b> What the result says in plain terms, then the precise statement with the book’s numbering.</li>' +
      '<li><b>Why it is true.</b> The mechanism of the proof, reduced to the two or three moves worth remembering.</li>' +
      '<li><b>See it.</b> A live picture. Drag the points with a pulsing ring, move the sliders, change the function. The <b>Try</b> buttons under each picture set up an experiment for you and say what to notice.</li>' +
      '<li><b>Definitions, statements and proofs.</b> Every definition and numbered result of the book’s section, in order, each with a complete proof you can open. The chapter pages list them all.</li>' +
      '<li><b>Use it elsewhere.</b> Worked problems that reuse the statement or the proof technique, many of them exercises from the book.</li></ol>' +
      '<p class="fine">These are unofficial study notes. Theorem and exercise numbers follow Stein and Shakarchi, <i>Complex Analysis</i> (Princeton Lectures in Analysis II); the wording, proof sketches and demonstrations are written for this site. Numbers shown in the demos are computed live in your browser.</p></section>';
    html += '<section class="toc"><h2>Contents</h2>';
    CA.chapters.forEach(ch => {
      html += '<div class="toc-ch"><h3><a href="#' + ch.id + '"><span class="toc-num">Chapter ' + ch.num + '</span>' + ch.title + '</a></h3><p>' + ch.blurb + '</p><ul>';
      ch.sections.forEach(s => { html += '<li><a href="#' + s.id + '"><span class="toc-sec">' + s.num + '</span><span><b>' + s.title + '</b><br><span class="toc-note">' + (s.blurb || '') + '</span></span></a></li>'; });
      html += '</ul></div>';
    });
    html += '</section>';
    return html;
  }
  function chapterView(ch) {
    let html = '<header class="sec-head"><p class="eyebrow">Chapter ' + ch.num + bookLink(ch.page) + '</p><h1>' + ch.title + '</h1></header>';
    html += '<div class="prose">' + ch.intro + '</div><section class="toc"><div class="toc-ch"><ul>';
    ch.sections.forEach(s => { html += '<li><a href="#' + s.id + '"><span class="toc-sec">' + s.num + '</span><span><b>' + s.title + '</b><br><span class="toc-note">' + (s.blurb || '') + '</span></span></a></li>'; });
    html += '</ul></div></section>';
    const full = ch.sections.filter(s => CA.details[s.id]);
    if (full.length) {
      let count = 0; full.forEach(s => { count += CA.details[s.id].length; });
      html += '<section class="index"><h2>Every definition and result in this chapter</h2>' +
        '<p class="fine">' + count + ' entries in the book’s order. Each link opens the statement on its section page, with the full proof underneath.</p>';
      full.forEach(s => {
        html += '<div class="idx-sec"><h3><a href="#' + s.id + '"><span class="toc-sec">' + s.num + '</span>' + s.title + '</a></h3><ul class="idx">';
        CA.details[s.id].forEach(it => { html += '<li><a href="#' + s.id + '/' + it.id + '"><span class="idx-kind k-' + it.k + '">' + itemLabel(it) + '</span><span>' + (it.t || '') + '</span></a></li>'; });
        html += '</ul></div>';
      });
      html += '</section>';
    }
    return html;
  }
  function detailsHTML(s) {
    const items = CA.details[s.id];
    if (!items || !items.length) return '';
    const proofs = items.filter(it => it.p).length;
    let html = '<h2 id="details">Definitions, statements and proofs</h2>' +
      '<div class="details-bar"><span>Everything the book defines or proves in this part, in the book’s order: ' + items.length + ' entries, ' + proofs + ' of them with a full argument to open.</span>' +
      '<button type="button" class="chip" id="proofs-toggle">Open all proofs</button></div>';
    items.forEach(it => {
      html += '<article class="item k-' + it.k + '" id="' + it.id + '"><p class="item-head"><span class="item-kind">' + itemLabel(it) + '</span>' +
        (it.t ? '<span class="item-title">' + it.t + '</span>' : '') + '</p><div class="item-body">' + it.h + '</div>' +
        (it.p ? '<details class="proof"><summary>' + (it.pl || 'Proof') + '</summary><div class="proof-body">' + it.p + '</div></details>' : '') + '</article>';
    });
    return html;
  }
  /* row of buttons under the opening paragraph that jump to the parts of a section page */
  function buildJump(main) {
    const prose = main.querySelector('.prose');
    if (!prose) return;
    const heads = [...prose.children].filter(n => n.tagName === 'H2');
    if (heads.length < 2) return;
    const nav = el('nav', 'jump');
    nav.setAttribute('aria-label', 'On this page');
    nav.appendChild(el('span', 'jump-label', 'On this page'));
    heads.forEach(h => {
      const b = el('button', 'chip', h.innerHTML);
      b.type = 'button';
      b.addEventListener('click', () => h.scrollIntoView({ behavior: CA.reduced ? 'auto' : 'smooth', block: 'start' }));
      nav.appendChild(b);
    });
    const lede = [...prose.children].find(n => n.classList && n.classList.contains('lede'));
    if (lede) lede.after(nav); else prose.prepend(nav);
  }
  function wireProofs(main) {
    const btn = main.querySelector('#proofs-toggle');
    if (!btn) return;
    const all = [...main.querySelectorAll('details.proof')];
    const set = open => { all.forEach(d => { d.open = open; }); btn.textContent = open ? 'Close all proofs' : 'Open all proofs'; btn.classList.toggle('on', open); };
    set(store('ss-proofs') === 'open');
    btn.addEventListener('click', () => { const open = !btn.classList.contains('on'); store('ss-proofs', open ? 'open' : 'closed'); set(open); });
  }
  function sectionView(ch, s) {
    const all = flat(), i = all.findIndex(x => x.s === s);
    const prev = all[i - 1], next = all[i + 1];
    let html = '<header class="sec-head"><p class="eyebrow"><a href="#' + ch.id + '">Chapter ' + ch.num + ' · ' + ch.title + '</a> · ' + s.ref + bookLink(s.page) + '</p><h1>' + s.title + '</h1></header>';
    const marker = '<h2>Use it elsewhere</h2>', det = detailsHTML(s);
    html += '<div class="prose">' + (s.html.indexOf(marker) >= 0 ? s.html.replace(marker, () => det + marker) : s.html + det) + '</div>';
    html += '<nav class="pager">' +
      (prev ? '<a class="prev" href="#' + prev.s.id + '"><span>Previous</span>' + prev.s.num + ' ' + prev.s.title + '</a>' : '<span></span>') +
      (next ? '<a class="next" href="#' + next.s.id + '"><span>Next</span>' + next.s.num + ' ' + next.s.title + '</a>' : '<span></span>') + '</nav>';
    return html;
  }

  function route() {
    /* "#section/entry" opens the section and scrolls to one definition or result */
    const raw = (location.hash || '').replace(/^#/, '') || 'home';
    const cut = raw.indexOf('/'), id = cut < 0 ? raw : raw.slice(0, cut), sub = cut < 0 ? '' : raw.slice(cut + 1);
    const main = document.getElementById('main');
    unmountDemos();
    let html = null, title = 'Stein–Shakarchi Companion';
    const ch = CA.chapters.find(c => c.id === id);
    if (ch) { html = chapterView(ch); title = 'Chapter ' + ch.num + ' · ' + ch.title; }
    else {
      const hit = flat().find(x => x.s.id === id);
      if (hit) {
        html = sectionView(hit.ch, hit.s); title = hit.s.num + ' ' + hit.s.title;
        const seen = visited(); if (!seen.includes(id)) { seen.push(id); store('ss-visited', JSON.stringify(seen)); }
      }
    }
    if (html == null) html = homeView();
    main.innerHTML = html;
    document.title = title === 'Stein–Shakarchi Companion' ? title : title + ' · Stein–Shakarchi Companion';
    buildJump(main);
    typeset(main);
    wireProofs(main);
    mountDemos(main);
    document.querySelectorAll('#nav a').forEach(a => {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('on', on);
      if (on && a.dataset.id) a.classList.add('seen');
    });
    document.body.classList.remove('nav-open');
    const target = sub ? document.getElementById(sub) : null;
    if (target) {
      /* the pictures above the entry get their height a moment after mounting, so keep the entry
         in place for a second unless the reader starts scrolling */
      target.classList.add('flash');
      let n = 0, stop = false;
      ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(ev => window.addEventListener(ev, () => { stop = true; }, { once: true, passive: true }));
      const settle = () => { if (stop || !target.isConnected) return; target.scrollIntoView({ block: 'start' }); if (++n < 9) setTimeout(settle, 120); };
      settle();
    } else window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  CA.start = function () {
    const saved = store('ss-theme');
    if (saved === 'light' || saved === 'dark') applyTheme(saved); else CA.refreshColors();
    buildNav();
    document.getElementById('theme-btn').addEventListener('click', () => {
      const t = currentTheme() === 'dark' ? 'light' : 'dark';
      store('ss-theme', t); applyTheme(t);
    });
    document.getElementById('menu-btn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
    document.getElementById('scrim').addEventListener('click', () => document.body.classList.remove('nav-open'));
    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const fn = () => { CA.refreshColors(); active.forEach(b => b.redraw()); };
      if (mq.addEventListener) mq.addEventListener('change', fn);
    }
    window.addEventListener('hashchange', route);
    route();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => active.forEach(b => b.redraw()));
  };

  /* demo on the overview page: a phase portrait beside the same function as a landscape */
  CA.demo('home-phase', box => {
    const P = box.plane({ span: 3, ratio: 0.8, label: 'phase portrait: colour = argument, dark = small, bright = large' });
    const Rl = box.relief({ ratio: 0.8, label: 'the same function as a landscape: height = log |f|' });
    const f = box.formula('f(z) =', '(z^2 - 1)(z - 2 - i)^2 / (z^2 + 2 + 2i)');
    box.select('more examples', [['', '— choose —'], ['z^3 - 1', 'z³ − 1'], ['sin(z)', 'sin z'], ['(z - 1)/(z + 1)', '(z−1)/(z+1)'], ['z^5 + 3z + 1', 'z⁵ + 3z + 1'], ['log(z)', 'log z'], ['1/(1 + z^2)', '1/(1+z²)'], ['(z^2 - 1)(z - 2 - i)^2 / (z^2 + 2 + 2i)', 'the opening example']], '', v => { if (v) f.set(v); });
    box.animated = true;
    box.tries([
      { label: 'One simple zero', note: 'f(z) = z. Walking once around the pit, the colours run once through the wheel: coral, gold, mint, indigo.', go: () => f.set('z') },
      { label: 'A double pole', note: 'f(z) = 1/z². A tower instead of a pit, and the colours run twice around it in the reverse order.', go: () => f.set('1/z^2') },
      { label: 'An essential singularity', note: 'f(z) = e^{1/z}. Near 0 the landscape is neither a pit nor a tower: every colour and every height crowd in. Section 3.3 explains why.', go: () => f.set('exp(1/z)') }
    ]);
    box.draw = () => {
      P.begin({ grid: false }).domain(f.f, { key: f.value });
      P.grid({ axesOnly: true, axisColor: 'rgba(255,255,255,.75)' });
      if (CA.wheel) CA.wheel(P);
      P.end();
      if (Rl.spin) Rl.az = -0.6 + box.t * 0.1;
      Rl.draw(f.f, { center: P.center, span: P.span, ratio: 0.8 }, f.value);
      box.say('Each full turn of the colour wheel around a point counts one zero (same order as the wheel at the origin of <i>f</i>(<i>z</i>) = <i>z</i>) or one pole (reversed order).');
    };
  });
})();
