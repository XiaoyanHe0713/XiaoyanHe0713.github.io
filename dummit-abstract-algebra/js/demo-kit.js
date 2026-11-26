/* demo-kit.js: helpers shared by the figures (group picker, group tables, lattice drawings). Exported on DF.K. */
(function () {
  'use strict';
  const DF = window.DF, A = DF.A, S = DF.S;
  const K = DF.K = {};

  K.esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  K.clampInt = (v, lo, hi, dflt) => { v = parseInt(v, 10); if (isNaN(v)) return dflt; return Math.max(lo, Math.min(hi, v)); };
  /* an element name as HTML */
  K.nm = (G, i) => '<span class="mono">' + G.names[i] + '</span>';
  K.list = (G, elts) => elts.map(i => K.nm(G, i)).join(', ');
  K.setOf = (G, elts) => '{' + K.list(G, elts) + '}';

  /* a "group" select control. keys: list of group keys; the figure's data-group attribute presets it.
     Returns { get G() , key, set(key) }. */
  K.groupSelect = (box, keys, dflt, onChange) => {
    let key = box.opts.group && (() => { try { DF.group(box.opts.group); return true; } catch (e) { return false; } })() ? box.opts.group : dflt;
    if (keys.indexOf(key) < 0) keys = keys.concat(key);
    const sel = box.select('group', keys.map(k => [k, A.GROUP_LABELS[k] || k]), key, v => { key = v; if (onChange) onChange(DF.group(v)); });
    return { get G() { return DF.group(key); }, get key() { return key; }, set(k) { key = k; sel.value = k; if (onChange) onChange(DF.group(k)); }, control: sel };
  };

  /* HTML for a multiplication table.
     o.order: list of element indices for rows and columns (default all)
     o.cell(i, j, k): extra class for the cell holding k = order[i] * order[j]
     o.head(x): extra class for the header of element x;  o.clickable: headers and cells get data-x
     o.rowOrder / o.colOrder override the order separately; o.text(k): cell text (default the name) */
  K.tableHTML = (G, o) => {
    o = o || {};
    const rows = o.rowOrder || o.order || A.range(G.n), cols = o.colOrder || o.order || A.range(G.n);
    const size = Math.max(rows.length, cols.length);
    const cls = 'gt' + (size > 16 ? ' tiny' : size > 10 ? ' small' : '');
    const txt = o.text || (k => G.names[k]);
    let h = '<table class="' + cls + '"><thead><tr><th>' + (G.additive ? '+' : '·') + '</th>';
    cols.forEach(x => { h += '<th class="' + (o.clickable ? 'click ' : '') + (o.head ? o.head(x) || '' : '') + '" data-x="' + x + '" title="' + K.esc(G.names[x]) + '">' + G.names[x] + '</th>'; });
    h += '</tr></thead><tbody>';
    rows.forEach(a => {
      h += '<tr><th class="' + (o.clickable ? 'click ' : '') + (o.head ? o.head(a) || '' : '') + '" data-x="' + a + '" title="' + K.esc(G.names[a]) + '">' + G.names[a] + '</th>';
      cols.forEach(b => { const k = G.m(a, b); h += '<td class="' + (o.clickable ? 'click ' : '') + (o.cell ? o.cell(a, b, k) || '' : '') + '" data-x="' + k + '" data-a="' + a + '" data-b="' + b + '" title="' + K.esc(G.names[a] + (G.additive ? ' + ' : ' · ') + G.names[b] + ' = ' + G.names[k]) + '">' + txt(k) + '</td>'; });
      h += '</tr>';
    });
    return h + '</tbody></table>';
  };
  /* calls fn(elementIndex, cellElement) when a header or cell with data-x is clicked inside root */
  K.onPick = (root, fn) => root.addEventListener('click', e => { const t = e.target.closest('[data-x]'); if (t && root.contains(t)) fn(parseInt(t.dataset.x, 10), t); });

  /* Draw a Hasse diagram into an <svg> created by box.svg(label, W, H).
     nodes: [{ label, sub (small second line, optional), up: [indices of nodes directly above] }]
     pos: [{x, y}] in the unit square (y = 1 is the top)
     o.cls(i): class for the node box ('on', 'dim', 'mark', ...);  o.edgeCls(i, j);  o.onClick(i);  o.w, o.h: node box size */
  K.hasse = (svg, nodes, pos, o) => {
    o = o || {};
    svg.clear();
    const vb = svg.viewBox.baseVal, W = vb.width, H = vb.height;
    const bw = o.w || 64, bh = o.h || 26, padX = bw / 2 + 6, padY = bh / 2 + 8;
    const X = i => padX + pos[i].x * (W - 2 * padX), Y = i => padY + (1 - pos[i].y) * (H - 2 * padY);
    nodes.forEach((nd, i) => (nd.up || []).forEach(j => {
      S('line', { x1: X(i), y1: Y(i), x2: X(j), y2: Y(j), class: 'hasse-edge ' + (o.edgeCls ? o.edgeCls(i, j) || '' : ''), 'stroke-width': 1.3 }, svg);
    }));
    nodes.forEach((nd, i) => {
      const g = S('g', { class: 'hasse-node ' + (o.cls ? o.cls(i) || '' : '') + (o.onClick ? ' click' : ''), transform: 'translate(' + X(i) + ',' + Y(i) + ')' }, svg);
      const w = Math.max(bw, 12 + 7.2 * String(nd.label).length);
      S('rect', { x: -w / 2, y: -bh / 2, width: w, height: bh, rx: 6 }, g);
      S('text', { x: 0, y: nd.sub ? -1 : 4.5, 'text-anchor': 'middle', 'font-size': 13 }, g, nd.label);
      if (nd.sub) S('text', { x: 0, y: 10, 'text-anchor': 'middle', 'font-size': 9.5, class: 'hasse-sub' }, g, nd.sub);
      if (o.onClick) { g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.addEventListener('click', () => o.onClick(i)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.onClick(i); } }); }
    });
  };
  /* the subgroup lattice of G as a Hasse diagram; o as for K.hasse but indices are positions in A.subgroups(G) */
  K.subgroupLattice = (svg, G, o) => {
    const subs = A.subgroups(G), lay = A.latticeLayout(subs);
    const nodes = subs.map(H => ({ label: (o && o.label) ? o.label(H) : H.label, sub: (o && o.sub) ? o.sub(H) : null, up: H.up }));
    K.hasse(svg, nodes, lay.pos, o);
    return { subs, lay };
  };
  /* a sensible viewBox size for the lattice of G */
  K.latticeSize = G => {
    const subs = A.subgroups(G), lay = A.latticeLayout(subs);
    /* the spacing is set by the widest label that has a neighbor in its row; a lone long label may be wider */
    let node = 64;
    lay.rows.forEach(r => { if (r.length > 1) r.forEach(id => { node = Math.max(node, 12 + 7.2 * subs[id].label.length); }); });
    return { node, w: Math.max(340, lay.widest * (node + 12) + 12), h: Math.max(230, lay.rows.length * 78) };
  };

  /* points of a regular n-gon centered at (cx, cy), vertex 0 on top, going clockwise */
  K.ngon = (n, cx, cy, r) => A.range(n).map(i => { const t = -Math.PI / 2 + 2 * Math.PI * i / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; });
  /* an arrowhead marker; returns the url to use in marker-end */
  K.arrowDef = (svg, id, cls) => {
    const defs = S('defs', {}, svg), m = S('marker', { id, viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    S('path', { d: 'M0 0 L10 5 L0 10 z', class: cls || 'fm' }, m);
    return 'url(#' + id + ')';
  };
})();
