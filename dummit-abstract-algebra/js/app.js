/* app.js: chapter registry, hash router, sidebar with search, demo framework, math typesetting.
   Content files call DF.chapter / DF.section / DF.detail; demo files call DF.demo. */
(function () {
  'use strict';
  const DF = window.DF = window.DF || {};
  DF.chapters = [];
  DF.demos = {};
  DF.demoMeta = {};
  DF.details = {};
  DF.reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const PARTS = { 1: 'Group Theory', 2: 'Group Theory', 3: 'Group Theory', 4: 'Group Theory', 5: 'Group Theory', 6: 'Group Theory', 7: 'Ring Theory', 8: 'Ring Theory', 9: 'Ring Theory', 13: 'Field Theory and Galois Theory', 14: 'Field Theory and Galois Theory' };

  DF.chapter = def => {
    const old = DF.chapters.find(c => c.id === def.id);
    if (old) { Object.assign(old, def, { sections: old.sections }); return; }
    def.sections = def.sections || [];
    def.part = def.part || PARTS[def.num] || '';
    DF.chapters.push(def);
    DF.chapters.sort((a, b) => a.num - b.num);
  };
  DF.section = (chId, sec) => {
    let ch = DF.chapters.find(c => c.id === chId);
    if (!ch) { const num = parseInt(chId.replace(/\D/g, ''), 10); DF.chapter({ id: chId, num, title: 'Chapter ' + num, blurb: '', intro: '' }); ch = DF.chapters.find(c => c.id === chId); }
    ch.sections.push(sec);
  };
  /* DF.demo(name, {title, caption}, build): build(box) receives a DemoBox */
  DF.demo = (name, meta, build) => { if (typeof meta === 'function') { build = meta; meta = {}; } DF.demos[name] = build; DF.demoMeta[name] = meta || {}; };

  /* Inventory of a section: every definition and result in the book's order.
     An entry is { k: kind, n: 'Theorem 16' (numbered results only), t: short title,
     h: statement, p: argument, pl: label of the toggle (default 'Why it is true') }. */
  const KIND = { def: 'Definition', thm: 'Theorem', prop: 'Proposition', lem: 'Lemma', cor: 'Corollary', ex: 'Example', rem: 'Remark', fact: 'Fact', note: 'Notation' };
  const slug = s => String(s).replace(/<[^>]+>/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const itemLabel = it => it.n || KIND[it.k] || '';
  DF.detail = (secId, items) => {
    const list = DF.details[secId] || (DF.details[secId] = []);
    items.forEach(it => {
      const base = 'i-' + slug(it.n ? it.n : itemLabel(it) + ' ' + (it.t || ''));
      let id = base, k = 2;
      while (list.some(x => x.id === id)) id = base + '-' + (k++);
      it.id = id; list.push(it);
    });
  };

  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  DF.el = el;
  const SVGNS = 'http://www.w3.org/2000/svg';
  /* DF.S('circle', {cx: 1, cy: 2, r: 3, class: 'f1'}, parent, text) creates an SVG element */
  DF.S = (tag, attrs, parent, text) => {
    const e = document.createElementNS(SVGNS, tag);
    if (attrs) for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  };

  const MACROS = {
    '\\Z': '\\mathbb{Z}', '\\Q': '\\mathbb{Q}', '\\R': '\\mathbb{R}', '\\C': '\\mathbb{C}', '\\N': '\\mathbb{N}', '\\F': '\\mathbb{F}',
    '\\Aut': '\\operatorname{Aut}', '\\Inn': '\\operatorname{Inn}', '\\Gal': '\\operatorname{Gal}', '\\End': '\\operatorname{End}', '\\Hom': '\\operatorname{Hom}',
    '\\im': '\\operatorname{im}', '\\id': '\\operatorname{id}', '\\sgn': '\\operatorname{sgn}', '\\lcm': '\\operatorname{lcm}', '\\ch': '\\operatorname{ch}',
    '\\GL': '\\operatorname{GL}', '\\SL': '\\operatorname{SL}', '\\Syl': '\\operatorname{Syl}', '\\Fix': '\\operatorname{Fix}', '\\Frob': '\\operatorname{Frob}',
    '\\nsub': '\\trianglelefteq', '\\gen': '\\langle #1 \\rangle', '\\abs': '\\left|#1\\right|', '\\ol': '\\overline{#1}', '\\eps': '\\varepsilon'
  };
  /* Math is typeset by the bundled KaTeX when present (the local site), otherwise by MathJax if the page loaded it. */
  DF.mathjaxConfig = () => {
    const macros = {};
    Object.keys(MACROS).forEach(k => { const v = MACROS[k], n = v.indexOf('#2') >= 0 ? 2 : v.indexOf('#1') >= 0 ? 1 : 0; macros[k.slice(1)] = n ? [v, n] : v; });
    return { tex: { inlineMath: [['\\(', '\\)']], displayMath: [['\\[', '\\]']], macros }, svg: { fontCache: 'local' }, startup: { typeset: false }, options: { enableMenu: false } };
  };
  function typeset(node) {
    try {
      if (window.renderMathInElement) {
        window.renderMathInElement(node, {
          delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
          macros: Object.assign({}, MACROS), throwOnError: false, strict: false
        });
      } else if (window.MathJax && window.MathJax.typesetPromise) {
        mjChain = mjChain.then(() => { if (!node.isConnected) return null; window.MathJax.typesetClear([node]); return window.MathJax.typesetPromise([node]); }).catch(e => console.error(e));
      }
    } catch (e) { console.error(e); }
  }
  let mjChain = Promise.resolve();
  DF.typeset = typeset;
  /* resolves when all math requested so far has been typeset (immediately with KaTeX) */
  DF.typesetDone = () => mjChain;
  /* typeset one TeX string into HTML (used by demos for labels); falls back to the raw string */
  DF.tex = (src, display) => {
    try { if (window.katex) return window.katex.renderToString(src, { macros: Object.assign({}, MACROS), throwOnError: false, strict: false, displayMode: !!display }); } catch (e) { /* fall through */ }
    return display ? '\\[' + src + '\\]' : '\\(' + src + '\\)';
  };

  /* ---------- demo framework ---------- */
  let uid = 0;
  const active = new Set();
  DF.active = active;

  class DemoBox {
    constructor(host, name) {
      const meta = DF.demoMeta[name] || {};
      this.name = name; this.host = host; this.id = name + '-' + (uid++);
      this.opts = Object.assign({}, host.dataset);
      const extra = host.innerHTML.trim();
      host.innerHTML = '';
      const head = el('div', 'demo-head');
      head.appendChild(el('span', 'demo-kicker', 'Interactive'));
      head.appendChild(el('span', 'demo-title', host.dataset.title || meta.title || ''));
      host.appendChild(head);
      this.controls = el('div', 'demo-controls'); host.appendChild(this.controls);
      this.tryRow = el('div', 'demo-tries'); host.appendChild(this.tryRow);
      this.noteEl = el('div', 'demo-note'); host.appendChild(this.noteEl);
      this.stage = el('div', 'demo-stage'); host.appendChild(this.stage);
      this.statsEl = el('div', 'demo-stats'); host.appendChild(this.statsEl);
      this.out = el('div', 'demo-readout'); host.appendChild(this.out);
      const caption = [meta.caption || '', extra].filter(Boolean).join(' ');
      if (caption) host.appendChild(el('div', 'demo-caption', caption));
      this._pending = false; this._cleanup = []; this._n = 0; this.draw = null; this._tries = [];
    }
    /* a block inside the stage; several panes sit side by side when there is room */
    pane(label, cls) {
      const pane = el('div', 'pane' + (cls ? ' ' + cls : ''));
      if (label) pane.appendChild(el('div', 'pane-label', label));
      const body = el('div', 'pane-body'); pane.appendChild(body);
      this.stage.appendChild(pane);
      this.stage.dataset.count = this.stage.children.length;
      body.pane = pane;
      body.setLabel = t => { let l = pane.querySelector('.pane-label'); if (!l) { l = el('div', 'pane-label'); pane.prepend(l); } l.innerHTML = t; };
      return body;
    }
    /* an SVG drawing surface with the given viewBox size; returns the <svg> (svg.clear() empties it) */
    svg(label, w, h, cls) {
      const body = this.pane(label, 'pane-svg' + (cls ? ' ' + cls : ''));
      const svg = DF.S('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'fig', role: 'img' }, body);
      svg.style.maxWidth = (w * 1.25) + 'px';
      svg.clear = () => { while (svg.firstChild) svg.removeChild(svg.firstChild); return svg; };
      svg.setLabel = body.setLabel;
      return svg;
    }
    _wrap(label) {
      const w = el('label', 'ctl');
      if (label) w.appendChild(el('span', 'ctl-label', label));
      this.controls.appendChild(w);
      return w;
    }
    slider(label, o) {
      const w = this._wrap(label), inp = el('input');
      inp.type = 'range'; inp.min = o.min; inp.max = o.max; inp.step = o.step || 1; inp.value = o.value;
      inp.id = this.id + '-c' + (this._n++);
      const val = el('span', 'ctl-val');
      const f = o.fmt || (v => String(v));
      const show = () => { val.innerHTML = f(parseFloat(inp.value)); };
      inp.addEventListener('input', () => { show(); if (o.onInput) o.onInput(parseFloat(inp.value)); this.redraw(); });
      w.appendChild(inp); w.appendChild(val); show();
      return { get value() { return parseFloat(inp.value); }, set value(v) { inp.value = v; show(); }, el: inp, wrap: w, setMax(m) { inp.max = m; if (parseFloat(inp.value) > m) inp.value = m; show(); } };
    }
    select(label, options, value, onChange) {
      const w = this._wrap(label), sel = el('select');
      sel.id = this.id + '-c' + (this._n++);
      const fill = (ops, v) => { sel.innerHTML = ''; for (const op of ops) { const o = el('option'); o.value = op[0]; o.textContent = op[1]; sel.appendChild(o); } if (v != null) sel.value = v; };
      fill(options, value);
      sel.addEventListener('change', () => { if (onChange) onChange(sel.value); this.redraw(); });
      w.appendChild(sel);
      return { get value() { return sel.value; }, set value(v) { sel.value = v; }, el: sel, wrap: w, setOptions: fill };
    }
    check(label, value, onChange) {
      const w = el('label', 'ctl ctl-check'), inp = el('input');
      inp.type = 'checkbox'; inp.checked = !!value; inp.id = this.id + '-c' + (this._n++);
      inp.addEventListener('change', () => { if (onChange) onChange(inp.checked); this.redraw(); });
      w.appendChild(inp); w.appendChild(el('span', 'ctl-label', label));
      this.controls.appendChild(w);
      return { get value() { return inp.checked; }, set value(v) { inp.checked = v; }, el: inp, wrap: w };
    }
    button(label, fn, cls) {
      const b = el('button', 'btn' + (cls ? ' ' + cls : ''), label);
      b.type = 'button'; b.id = this.id + '-c' + (this._n++);
      b.addEventListener('click', () => { fn(); this.redraw(); });
      this.controls.appendChild(b);
      return b;
    }
    /* a text box; onChange(value) runs on Enter or when the box loses focus. Throw an Error inside onChange to show its message. */
    text(label, value, onChange, width) {
      const w = this._wrap(label), inp = el('input', 'ctl-text');
      inp.type = 'text'; inp.value = value; inp.spellcheck = false; inp.autocomplete = 'off';
      if (width) inp.style.width = width + 'px';
      inp.id = this.id + '-c' + (this._n++);
      const msg = el('span', 'ctl-msg');
      const apply = () => {
        try { if (onChange) onChange(inp.value); msg.textContent = ''; inp.classList.remove('bad'); }
        catch (e) { msg.textContent = e.message; inp.classList.add('bad'); }
        this.redraw();
      };
      inp.addEventListener('change', apply);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { apply(); e.preventDefault(); } });
      w.appendChild(inp); w.appendChild(msg);
      return { get value() { return inp.value; }, set value(v) { inp.value = v; }, set(v) { inp.value = v; apply(); }, el: inp, wrap: w, error(m) { msg.textContent = m || ''; inp.classList.toggle('bad', !!m); } };
    }
    say(html) { this.out.innerHTML = html; if (String(html).indexOf('\(') >= 0) typeset(this.out); }
    /* headline numbers as tiles: [{k: label, v: value html, s: small print, state: 'good' | 'bad'}] */
    stats(list) {
      this.statsEl.innerHTML = list.map(s => '<div class="stat' + (s.state ? ' ' + s.state : '') + '"><div class="stat-k">' + s.k + '</div><div class="stat-v' + (s.c ? ' ' + s.c : '') + '">' + s.v + '</div>' + (s.s ? '<div class="stat-s">' + s.s + '</div>' : '') + '</div>').join('');
    }
    /* guided experiments: [{label, note, go()}]; go sets the controls or the demo's state */
    tries(list) {
      this._tries = list;
      this.tryRow.innerHTML = '';
      this.tryRow.appendChild(el('span', 'tries-label', 'Try'));
      list.forEach((t, i) => {
        const b = el('button', 'chip', t.label);
        b.type = 'button'; b.id = this.id + '-t' + i;
        b.addEventListener('click', () => {
          this.tryRow.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
          this.noteEl.innerHTML = t.note ? '<span class="note-label">Notice</span>' + t.note : '';
          typeset(this.noteEl);
          try { t.go(); } catch (e) { console.error('try ' + this.name, e); }
          this.redraw();
        });
        this.tryRow.appendChild(b);
      });
    }
    _paint() {
      if (!this.host.isConnected || !this.draw) return;
      try { this.draw(); } catch (e) { console.error('demo ' + this.name, e); this.say('<span class="err">' + e.message + '</span>'); }
      if (!window.renderMathInElement && this.host.textContent.indexOf('\\(') >= 0) typeset(this.host);
    }
    redraw() {
      if (this._pending) return;
      this._pending = true;
      requestAnimationFrame(() => { this._pending = false; this._paint(); });
    }
    start() { this._paint(); }
    /* run fn(t) every frame for `seconds` (t goes 0 → 1); resolves when finished. Skips to the end under reduced motion. */
    animate(seconds, fn) {
      return new Promise(res => {
        if (DF.reduced || seconds <= 0) { fn(1); return res(); }
        const t0 = performance.now(), tok = (this._anim = (this._anim || 0) + 1);
        const frame = now => {
          if (!this.host.isConnected || tok !== this._anim) return res();
          const u = Math.min(1, (now - t0) / (seconds * 1000));
          fn(u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
          if (u < 1) requestAnimationFrame(frame); else res();
        };
        requestAnimationFrame(frame);
      });
    }
    /* call fn every `ms` milliseconds until the demo is removed; returns a stop function */
    every(ms, fn) {
      const h = setInterval(() => { if (!this.host.isConnected) { clearInterval(h); return; } fn(); }, ms);
      const stop = () => clearInterval(h);
      this._cleanup.push(stop);
      return stop;
    }
    destroy() { this._anim = -1; this._cleanup.forEach(f => f()); active.delete(this); }
  }
  DF.DemoBox = DemoBox;

  function mountDemos(root) {
    root.querySelectorAll('.demo[data-demo]').forEach(host => {
      const name = host.dataset.demo, build = DF.demos[name];
      if (!build) { host.innerHTML = '<p class="err">The interactive figure “' + name + '” is not available.</p>'; return; }
      if (!document.getElementById('fig-' + name)) host.id = 'fig-' + name;
      const box = new DemoBox(host, name);
      try { build(box); active.add(box); box.start(); typeset(host); }
      catch (e) { console.error('demo ' + name, e); box.say('<span class="err">This figure failed to start: ' + e.message + '</span>'); }
    });
  }
  function unmountDemos() { [...active].forEach(b => b.destroy()); active.clear(); }

  /* ---------- theme ---------- */
  function store(key, val) { try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; } }
  function applyTheme(t) {
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
    active.forEach(b => b.redraw());
  }
  function currentTheme() {
    const t = document.documentElement.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  /* ---------- routing and rendering ---------- */
  const SITE = 'Dummit–Foote Companion';
  const flat = () => { const out = []; DF.chapters.forEach(ch => ch.sections.forEach(s => out.push({ ch, s }))); return out; };
  const visited = () => { try { return JSON.parse(store('df-visited') || '[]'); } catch (e) { return []; } };
  /* the scan's PDF page is the printed page plus 13; the link only works when the site is opened from disk */
  const BOOK = '';
  const bookLink = page => location.protocol === 'file:' && page && BOOK ? ' · <a class="book" href="' + BOOK + '#page=' + (page + 13) + '" target="_blank" rel="noopener">open the book at p. ' + page + '</a>' : (page ? ' · p. ' + page : '');
  const plain = s => String(s || '').replace(/<\/?(i|b|em|strong|sub|sup|span)[^>]*>/g, '').replace(/<[^>]+>/g, ' ').replace(/\\[()[\]]/g, ' ').replace(/\s+/g, ' ').trim();

  function navHTML() {
    const seen = visited();
    let html = '<a class="nav-home" href="#home">Overview</a><a class="nav-home" href="#figures">Interactive figures</a>', part = '';
    DF.chapters.forEach(ch => {
      if (ch.part !== part) { part = ch.part; html += '<div class="nav-part">' + part + '</div>'; }
      html += '<div class="nav-ch" data-ch="' + ch.id + '"><a class="nav-ch-title" href="#' + ch.id + '"><span class="nav-num">' + ch.num + '</span><span>' + ch.title + '</span></a><ol>';
      ch.sections.forEach(s => {
        html += '<li><a href="#' + s.id + '" data-id="' + s.id + '"' + (seen.includes(s.id) ? ' class="seen"' : '') + '><span class="nav-sec">' + s.num + '</span><span>' + s.title + '</span></a></li>';
      });
      html += '</ol></div>';
    });
    return html;
  }
  let searchIndex = null;
  function buildIndex() {
    searchIndex = [];
    flat().forEach(({ ch, s }) => {
      searchIndex.push({ href: '#' + s.id, label: '§' + s.num, title: plain(s.title), where: 'Chapter ' + ch.num, text: (s.title + ' ' + (s.blurb || '')).toLowerCase() });
      (DF.details[s.id] || []).forEach(it => {
        searchIndex.push({ href: '#' + s.id + '/' + it.id, label: itemLabel(it), title: it.t || '', where: '§' + s.num, text: (itemLabel(it) + ' ' + plain(it.t)).toLowerCase(), body: plain(it.h).toLowerCase() });
      });
    });
  }
  function runSearch(q) {
    const list = document.getElementById('nav-list'), res = document.getElementById('nav-results');
    q = q.trim().toLowerCase();
    if (!q) { list.hidden = false; res.hidden = true; res.innerHTML = ''; return; }
    if (!searchIndex) buildIndex();
    const words = q.split(/\s+/);
    const hit = (e, field) => words.every(w => (e[field] || '').indexOf(w) >= 0);
    const first = searchIndex.filter(e => hit(e, 'text'));
    const second = searchIndex.filter(e => !hit(e, 'text') && e.body && words.every(w => (e.text + ' ' + e.body).indexOf(w) >= 0));
    const all = first.concat(second).slice(0, 60);
    res.innerHTML = all.length ? all.map(e => '<a href="' + e.href + '"><span class="res-kind">' + e.label + '</span><span class="res-title">' + e.title + '<span class="res-where"> · ' + e.where + '</span></span></a>').join('') : '<p class="res-none">Nothing matches “' + q.replace(/</g, '&lt;') + '”.</p>';
    typeset(res);
    list.hidden = true; res.hidden = false;
  }
  function buildNav() {
    const nav = document.getElementById('nav');
    nav.innerHTML = '<div class="nav-search"><input id="nav-q" type="search" placeholder="Find a definition or theorem" aria-label="Find a definition or theorem" autocomplete="off"></div><div id="nav-results" hidden></div><div id="nav-list">' + navHTML() + '</div>';
    const q = document.getElementById('nav-q');
    typeset(document.getElementById('nav-list'));
    q.addEventListener('input', () => runSearch(q.value));
    q.addEventListener('keydown', e => { if (e.key === 'Escape') { q.value = ''; runSearch(''); } });
  }

  function tocList(ch) {
    let html = '<ul>';
    ch.sections.forEach(s => { html += '<li><a href="#' + s.id + '"><span class="toc-sec">' + s.num + '</span><span><b>' + s.title + '</b><br><span class="toc-note">' + (s.blurb || '') + '</span></span></a></li>'; });
    return html + '</ul>';
  }
  function homeView() {
    const nums = DF.chapters.map(c => c.num).join(', ').replace(/, (\d+)$/, ' and $1');
    let html = '<header class="hero"><p class="eyebrow">Dummit &amp; Foote, <i>Abstract Algebra</i>, third edition · Chapters ' + nums + '</p>' +
      '<h1>An interactive companion</h1>' +
      '<p class="lede">Groups, rings, fields and Galois theory, one page per section of the book. Each page says what the section is about in plain terms, states every definition and result with the book’s numbering, explains why the main results are true, and gives you something to experiment with.</p></header>';
    html += '<div class="demo" data-demo="home-symmetry"></div>';
    html += '<section class="how"><h2>How each page is organized</h2><ol class="steps">' +
      '<li><b>The idea.</b> What the section is for and how to picture its main objects, before any formal statement.</li>' +
      '<li><b>Key concepts.</b> The central definitions and theorems, each followed by the intuition behind it and the mechanism of its proof.</li>' +
      '<li><b>See it.</b> Live figures: multiplication tables you can recolor by cosets, subgroup lattices, permutations, finite fields, Galois correspondences. The <b>Try</b> buttons set up an experiment and say what to notice.</li>' +
      '<li><b>Definitions and results.</b> Every definition and numbered result of the section in the book’s order, each with an argument you can open. Chapter pages index them all, and the search box in the contents finds any of them by name.</li>' +
      '<li><b>Check yourself.</b> Short questions with answers, aimed at the usual misunderstandings.</li></ol>' +
      '<p class="fine">These are unofficial study notes. Result numbers and page references follow Dummit and Foote, <i>Abstract Algebra</i>, 3rd edition (Wiley, 2004); the wording, explanations and figures are written for this site. Everything the figures show is computed live in your browser.</p></section>';
    html += '<section class="toc"><h2>Contents</h2>';
    let part = '';
    DF.chapters.forEach(ch => {
      if (ch.part !== part) { part = ch.part; html += '<p class="toc-part">' + part + '</p>'; }
      html += '<div class="toc-ch"><h3><a href="#' + ch.id + '"><span class="toc-num">Chapter ' + ch.num + '</span>' + ch.title + '</a></h3><p>' + (ch.blurb || '') + '</p>' + tocList(ch) + '</div>';
    });
    html += '</section>';
    return html;
  }
  /* index of the interactive figures: where each one is used */
  function figuresView() {
    const used = new Map();
    flat().forEach(({ s }) => { const re = /data-demo="([^"]+)"/g; let m; while ((m = re.exec(s.html))) { if (!used.has(m[1])) used.set(m[1], []); if (used.get(m[1]).indexOf(s) < 0) used.get(m[1]).push(s); } });
    let html = '<header class="sec-head"><p class="eyebrow">Index</p><h1>Interactive figures</h1></header>' +
      '<div class="prose"><p class="lede">' + used.size + ' figures you can experiment with, listed in the order the book reaches them. Each link opens the figure on the page where it is first used.</p></div>' +
      '<section class="toc"><div class="toc-ch"><ul>';
    used.forEach((secs, name) => {
      const meta = DF.demoMeta[name] || {}, first = secs[0];
      html += '<li><a href="#' + first.id + '/fig-' + name + '"><span class="toc-sec">' + first.num + '</span><span><b>' + (meta.title || name) + '</b><br><span class="toc-note">' +
        (secs.length > 1 ? 'also in ' + secs.slice(1).map(s => '§' + s.num).join(', ') : plain(first.title)) + '</span></span></a></li>';
    });
    return html + '</ul></div></section>';
  }
  function chapterView(ch) {
    let html = '<header class="sec-head"><p class="eyebrow">' + ch.part + ' · Chapter ' + ch.num + bookLink(ch.page) + '</p><h1>' + ch.title + '</h1></header>';
    html += '<div class="prose">' + (ch.intro || '') + '</div><section class="toc"><div class="toc-ch">' + tocList(ch) + '</div></section>';
    const full = ch.sections.filter(s => DF.details[s.id]);
    if (full.length) {
      let count = 0; full.forEach(s => { count += DF.details[s.id].length; });
      html += '<section class="index"><h2>Every definition and result in this chapter</h2>' +
        '<p class="fine">' + count + ' entries in the book’s order. Each link opens the statement on its section page.</p>';
      full.forEach(s => {
        html += '<div class="idx-sec"><h3><a href="#' + s.id + '"><span class="toc-sec">' + s.num + '</span>' + s.title + '</a></h3><ul class="idx">';
        DF.details[s.id].forEach(it => { html += '<li><a href="#' + s.id + '/' + it.id + '"><span class="idx-kind k-' + it.k + '">' + itemLabel(it) + '</span><span>' + (it.t || '') + '</span></a></li>'; });
        html += '</ul></div>';
      });
      html += '</section>';
    }
    return html;
  }
  function detailsHTML(s) {
    const items = DF.details[s.id];
    if (!items || !items.length) return '';
    const proofs = items.filter(it => it.p).length;
    let html = '<h2 id="details">Definitions and results</h2>' +
      '<div class="details-bar"><span>Everything the book defines or proves in this section, in the book’s order: ' + items.length + ' entries, ' + proofs + ' with an argument to open.</span>' +
      (proofs ? '<button type="button" class="chip" id="proofs-toggle">Open all arguments</button>' : '') + '</div>';
    items.forEach(it => {
      html += '<article class="item k-' + it.k + '" id="' + it.id + '"><p class="item-head"><span class="item-kind">' + itemLabel(it) + '</span>' +
        (it.t ? '<span class="item-title">' + it.t + '</span>' : '') + '</p><div class="item-body">' + it.h + '</div>' +
        (it.p ? '<details class="proof"><summary>' + (it.pl || 'Why it is true') + '</summary><div class="proof-body">' + it.p + '</div></details>' : '') + '</article>';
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
      b.addEventListener('click', () => h.scrollIntoView({ behavior: DF.reduced ? 'auto' : 'smooth', block: 'start' }));
      nav.appendChild(b);
    });
    const lede = [...prose.children].find(n => n.classList && n.classList.contains('lede'));
    if (lede) lede.after(nav); else prose.prepend(nav);
  }
  function wireProofs(main) {
    const btn = main.querySelector('#proofs-toggle');
    if (!btn) return;
    const all = [...main.querySelectorAll('details.proof')];
    const set = open => { all.forEach(d => { d.open = open; }); btn.textContent = open ? 'Close all arguments' : 'Open all arguments'; btn.classList.toggle('on', open); };
    set(store('df-proofs') === 'open');
    btn.addEventListener('click', () => { const open = !btn.classList.contains('on'); store('df-proofs', open ? 'open' : 'closed'); set(open); });
  }
  function sectionView(ch, s) {
    const all = flat(), i = all.findIndex(x => x.s === s);
    const prev = all[i - 1], next = all[i + 1];
    let html = '<header class="sec-head"><p class="eyebrow"><a href="#' + ch.id + '">Chapter ' + ch.num + ' · ' + ch.title + '</a> · §' + s.num + bookLink(s.page) + '</p><h1>' + s.title + '</h1></header>';
    const marker = '<h2>Check yourself</h2>', det = detailsHTML(s);
    html += '<div class="prose">' + (s.html.indexOf(marker) >= 0 ? s.html.replace(marker, () => det + marker) : s.html + det) + '</div>';
    html += '<nav class="pager">' +
      (prev ? '<a class="prev" href="#' + prev.s.id + '"><span>Previous</span>' + prev.s.num + ' ' + prev.s.title + '</a>' : '<span></span>') +
      (next ? '<a class="next" href="#' + next.s.id + '"><span>Next</span>' + next.s.num + ' ' + next.s.title + '</a>' : '<span></span>') + '</nav>';
    return html;
  }

  function route() {
    /* "#section/entry" opens the section and scrolls to one definition or result */
    const raw = decodeURIComponent((location.hash || '').replace(/^#/, '')) || 'home';
    const cut = raw.indexOf('/'), id = cut < 0 ? raw : raw.slice(0, cut), sub = cut < 0 ? '' : raw.slice(cut + 1);
    const main = document.getElementById('main');
    unmountDemos();
    let html = null, title = SITE, openCh = null;
    const ch = DF.chapters.find(c => c.id === id);
    if (id === 'figures') { html = figuresView(); title = 'Interactive figures'; }
    else if (ch) { html = chapterView(ch); title = 'Chapter ' + ch.num + ' · ' + plain(ch.title); openCh = ch.id; }
    else {
      const hit = flat().find(x => x.s.id === id);
      if (hit) {
        html = sectionView(hit.ch, hit.s); title = hit.s.num + ' ' + plain(hit.s.title); openCh = hit.ch.id;
        const seen = visited(); if (!seen.includes(id)) { seen.push(id); store('df-visited', JSON.stringify(seen)); }
      }
    }
    if (html == null) html = homeView();
    main.innerHTML = html;
    document.title = title === SITE ? title : title + ' · ' + SITE;
    buildJump(main);
    typeset(main);
    wireProofs(main);
    mountDemos(main);
    document.querySelectorAll('#nav-list a').forEach(a => {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('on', on);
      if (on && a.dataset.id) a.classList.add('seen');
    });
    document.querySelectorAll('#nav-list .nav-ch').forEach(d => d.classList.toggle('open', d.dataset.ch === openCh));
    document.body.classList.remove('nav-open');
    const target = sub ? document.getElementById(sub) : null;
    if (target) {
      /* figures above the entry get their height a moment after mounting, so hold the entry in place briefly */
      if (target.classList.contains('item')) target.classList.add('flash');
      let n = 0, stop = false;
      ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(ev => window.addEventListener(ev, () => { stop = true; }, { once: true, passive: true }));
      const settle = () => { if (stop || !target.isConnected) return; target.scrollIntoView({ block: 'start', behavior: 'instant' }); if (++n < 6) setTimeout(settle, 120); };
      settle();
    } else { try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); } }
    main.focus({ preventScroll: true });
  }

  DF.route = route;
  DF.start = function () {
    const saved = store('df-theme');
    if (saved === 'light' || saved === 'dark') applyTheme(saved);
    buildNav();
    document.getElementById('theme-btn').addEventListener('click', () => {
      const t = currentTheme() === 'dark' ? 'light' : 'dark';
      store('df-theme', t); applyTheme(t);
    });
    document.getElementById('menu-btn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
    document.getElementById('scrim').addEventListener('click', () => document.body.classList.remove('nav-open'));
    window.addEventListener('hashchange', route);
    route();
  };
})();
