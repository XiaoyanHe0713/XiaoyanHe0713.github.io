/* Figures for Chapters 3 and 4: composition series, cycle types in S_n, Sylow counting. */
(function () {
  'use strict';
  const DF = window.DF, A = DF.A, K = DF.K;
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

  /* ---------- series: composition series and Jordan-Hölder ---------- */
  /* all normal subgroups of the subgroup H of G (H is a sorted list of element indices) */
  function normalsIn(G, H) {
    const found = new Map();
    const add = e => { const k = A.keyOf(e); if (found.has(k)) return false; found.set(k, e); return true; };
    add([G.e]); add(H);
    const seen = new Set();
    for (const x of H) { if (seen.has(x)) continue; const cls = [...new Set(H.map(h => G.conj(h, x)))]; cls.forEach(y => seen.add(y)); add(A.closure(G, cls)); }
    let grew = true;
    while (grew) { grew = false; const list = [...found.values()]; for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) if (add(A.closure(G, list[i].concat(list[j])))) grew = true; }
    return [...found.values()];
  }
  function maximalNormals(G, H) {
    const proper = normalsIn(G, H).filter(N => N.length < H.length), sets = proper.map(N => new Set(N));
    return proper.filter((N, i) => !proper.some((M, j) => j !== i && M.length > N.length && N.every(x => sets[j].has(x))));
  }
  function allSeries(G, cap) {
    const memo = new Map();
    const rec = H => {
      const k = A.keyOf(H);
      if (memo.has(k)) return memo.get(k);
      let out;
      if (H.length === 1) out = [[H]];
      else { out = []; for (const N of maximalNormals(G, H)) for (const tail of rec(N)) { if (out.length < cap) out.push([H].concat(tail)); } }
      memo.set(k, out);
      return out;
    };
    return rec(A.range(G.n));
  }
  DF.demo('series', {
    title: 'Composition series: breaking a group into simple pieces',
    caption: 'Each row is a composition series \\(G \\rhd N_1 \\rhd \\cdots \\rhd 1\\), read from left to right: every subgroup is normal in the one before it, and each quotient (written above the arrow) is simple, so the chain cannot be refined. A group usually has several such series, but the Jordan–Hölder Theorem says they all have the same length and the same simple factors up to order. The factors are the "atoms" of the group; they do not determine how the atoms are glued together.'
  }, box => {
    const KEYS = ['Z12', 'S3', 'D8', 'Q8', 'Z8', 'A4', 'D12', 'S4', 'A5', 'S5'];
    const gs = K.groupSelect(box, KEYS, 'S4');
    const pane = box.pane('');
    box.tries([
      { label: 'Same factors, different order', note: '\\(\\Z/12\\Z\\) has three composition series. The factors \\(Z_2, Z_2, Z_3\\) appear in a different order in each, but it is always the same list: this is unique factorization of 12 in disguise.', go: () => gs.set('Z12') },
      { label: 'Same atoms, different groups', note: '\\(D_8\\), \\(Q_8\\) and \\(\\Z/8\\Z\\) all have composition factors \\(Z_2, Z_2, Z_2\\). Knowing the simple pieces is not enough to know the group; how they are assembled is the extension problem.', go: () => gs.set('Q8') },
      { label: 'A solvable group', note: 'In \\(S_4 \\rhd A_4 \\rhd V_4 \\rhd Z_2 \\rhd 1\\) every factor is cyclic of prime order. That is what "solvable" means for a finite group, and it is the reason quartic equations can be solved by radicals (§14.7).', go: () => gs.set('S4') },
      { label: 'Not solvable', note: '\\(S_5\\) has only one composition series, \\(S_5 \\rhd A_5 \\rhd 1\\), and the factor \\(A_5\\) is a nonabelian simple group. No chain with abelian factors exists, so the general quintic cannot be solved by radicals.', go: () => gs.set('S5') }
    ]);
    box.draw = () => {
      const G = gs.G, cap = 24, list = allSeries(G, cap);
      const subs = G.n <= 24 ? A.subgroups(G) : null;
      const name = H => { if (H.length === 1) return G.additive ? '0' : '1'; if (H.length === G.n) return G.name; if (subs) { const k = A.keyOf(H), f = subs.find(x => x.key === k); if (f) return f.label; } return A.idGroup(A.restrict(G, H)); };
      const factor = (H, N) => { const q = H.length / N.length; if (A.isPrime(q)) return 'Z' + A.sub(q); const R = A.restrict(G, H), pos = new Map(); H.forEach((x, i) => pos.set(x, i)); return A.idGroup(A.quotient(R, N.map(x => pos.get(x)))); };
      let h = '';
      list.forEach(sr => {
        h += '<div class="group-row" style="margin:9px 0;gap:4px 6px">';
        sr.forEach((H, i) => {
          h += '<span class="elt">' + name(H) + '</span>';
          if (i < sr.length - 1) h += '<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;min-width:30px"><span style="font:600 11.5px var(--sans);color:var(--accent2)">' + factor(H, sr[i + 1]) + '</span><span class="dim" style="font-size:15px">⊳</span></span>';
        });
        h += '</div>';
      });
      pane.innerHTML = h;
      const first = list[0], facs = first.slice(0, -1).map((H, i) => factor(H, first[i + 1]));
      const solvable = first.slice(0, -1).every((H, i) => A.isPrime(H.length / first[i + 1].length));
      box.stats([
        { k: 'group', v: G.name, s: 'order ' + G.n + ' = ' + A.factorStr(G.n) },
        { k: 'composition factors', v: facs.slice().sort().join(', '), s: 'length ' + facs.length + '; the product of their orders is ' + G.n },
        { k: 'composition series', v: list.length >= cap ? cap + '+' : String(list.length), s: 'all with the same factors' },
        { k: 'solvable?', v: solvable ? 'yes' : 'no', state: solvable ? 'good' : 'bad', s: solvable ? 'every factor is cyclic of prime order' : 'a nonabelian simple factor occurs' }
      ]);
      box.say('Reading a row from the right builds the group up: start with 1, then repeatedly put a simple group "on top". Reading from the left takes it apart: at each step pass to a maximal normal subgroup, so that the quotient has no normal subgroups left.');
    };
  });

  /* ---------- cycletype: conjugacy classes of S_n and A_n ---------- */
  function partitions(n, max) {
    if (n === 0) return [[]];
    const out = [];
    for (let k = Math.min(n, max || n); k >= 1; k--) for (const rest of partitions(n - k, k)) out.push([k].concat(rest));
    return out;
  }
  const fact = n => { let f = 1; for (let k = 2; k <= n; k++) f *= k; return f; };
  DF.demo('cycletype', {
    title: 'Conjugacy classes of the symmetric group',
    caption: 'Two permutations are conjugate in \\(S_n\\) exactly when they have the same cycle type: conjugating by \\(\\tau\\) just relabels the entries of each cycle. So the classes of \\(S_n\\) are counted by the partitions of \\(n\\). An element with \\(m_k\\) cycles of length \\(k\\) commutes with \\(\\prod_k k^{m_k}\\, m_k!\\) permutations (rotate each cycle, permute cycles of equal length), and its class has \\(n!\\) divided by that many elements. Inside \\(A_n\\) a class of even permutations either stays one class or splits into two of half the size.'
  }, box => {
    let n = K.clampInt(box.opts.n, 2, 8, 5);
    const sn = box.slider('n', { min: 2, max: 8, value: n, onInput: v => { n = v; } });
    const pane = box.pane('');
    const set = v => { n = v; sn.value = v; };
    box.tries([
      { label: 'S₄ and its normal subgroups', note: 'Class sizes 1, 6, 3, 8, 6. The unions \\(1 + 3 = 4\\) and \\(1 + 3 + 8 = 12\\) are the only ones (besides 1 and 24) whose size divides 24 and that are closed: they are \\(V_4\\) and \\(A_4\\).', go: () => set(4) },
      { label: 'The 5-cycles split in A₅', note: 'The 24 five-cycles form one class in \\(S_5\\) but two classes of 12 in \\(A_5\\): the centralizer of a 5-cycle is just the 5 powers of it, all even, so only half of \\(S_5\\) is available to conjugate with. This gives the class equation \\(60 = 1 + 15 + 20 + 12 + 12\\).', go: () => set(5) },
      { label: 'When does a class split?', note: 'A class of \\(S_n\\) inside \\(A_n\\) splits exactly when the cycle lengths are all odd and all different. Otherwise some odd permutation commutes with the element, and conjugating by it makes up for the missing half.', go: () => set(7) }
    ]);
    box.draw = () => {
      const N = fact(n), parts = partitions(n);
      let h = '<table class="tbl" style="font-size:13.5px"><tr><th>cycle type</th><th>example</th><th>centralizer</th><th>class size</th><th>parity</th><th>in A' + A.sub(n) + '</th></tr>';
      let classesA = 0; const eqS = [], eqA = [];
      parts.forEach(lam => {
        const m = {}; lam.forEach(k => { m[k] = (m[k] || 0) + 1; });
        let cent = 1; const centStr = [];
        Object.keys(m).map(Number).sort((a, b) => b - a).forEach(k => { cent *= Math.pow(k, m[k]) * fact(m[k]); if (k > 1 || m[k] > 1) centStr.push((k > 1 ? k + (m[k] > 1 ? A.sup(m[k]) : '') : '') + (m[k] > 1 ? (k > 1 ? '·' : '') + m[k] + '!' : '')); });
        const size = N / cent, even = (n - lam.length) % 2 === 0;
        const split = even && lam.every(k => k % 2 === 1) && new Set(lam).size === lam.length;
        let next = 1; const ex = lam.filter(k => k > 1).map(k => { const c = []; for (let i = 0; i < k; i++) c.push(next++); return '(' + c.join(' ') + ')'; }).join('') || '1';
        eqS.push(size);
        let inA = '<span class="dim">not in A' + A.sub(n) + '</span>';
        if (even) { if (split && n > 1) { inA = '<span class="c1">splits: ' + (size / 2) + ' + ' + (size / 2) + '</span>'; classesA += 2; eqA.push(size / 2, size / 2); } else { inA = 'one class of ' + size; classesA += 1; eqA.push(size); } }
        h += '<tr><td class="mono">' + lam.join(' + ') + '</td><td class="mono">' + ex + '</td><td class="mono">' + (centStr.length && centStr.join('·') !== String(cent) ? centStr.join('·') + ' = ' : '') + cent + '</td><td class="mono"><b>' + size + '</b></td><td>' + (even ? 'even' : 'odd') + '</td><td>' + inA + '</td></tr>';
      });
      pane.innerHTML = '<div class="scroll-x">' + h + '</table></div>';
      const eq = list => list.slice().sort((a, b) => a - b);
      const sum = list => (list.length <= 12 ? eq(list).join(' + ') : plural(list.length, 'term'));
      box.stats([
        { k: 'classes of S' + A.sub(n), v: String(parts.length), s: 'the number of partitions of ' + n },
        { k: 'class equation of S' + A.sub(n), v: N + ' = ' + sum(eqS) },
        { k: 'classes of A' + A.sub(n), v: String(classesA), s: (N / 2) + ' = ' + sum(eqA) }
      ]);
      box.say('A normal subgroup is a union of classes containing the identity whose total size divides the order of the group. For \\(n \\ge 5\\) the class sizes of \\(A_n\\) leave no room for one, which is the counting behind the simplicity of \\(A_n\\).');
    };
  });

  /* ---------- sylow: what Sylow's Theorem allows for a given order ---------- */
  const SIMPLE = { 60: 'A₅', 168: 'PSL₂(F₇)', 360: 'A₆', 504: 'PSL₂(F₈)', 660: 'PSL₂(F₁₁)', 1092: 'PSL₂(F₁₃)', 2448: 'PSL₂(F₁₇)', 2520: 'A₇' };
  /* does n divide k!/2 ? */
  function dividesHalfFactorial(n, k) {
    return A.factor(n).every(([q, e]) => { let v = 0, pw = q; while (pw <= k) { v += Math.floor(k / pw); pw *= q; } if (q === 2) v -= 1; return v >= e; });
  }
  DF.demo('sylow', {
    title: 'What Sylow’s Theorem allows',
    caption: 'Write \\(|G| = p^a m\\) with \\(p \\nmid m\\). Sylow’s Theorem says subgroups of order \\(p^a\\) exist, they are all conjugate, and their number \\(n_p\\) satisfies \\(n_p \\equiv 1 \\pmod p\\) and \\(n_p \\mid m\\). The table lists every value of \\(n_p\\) that survives these two tests. If only \\(n_p = 1\\) survives, the Sylow \\(p\\)-subgroup is normal in every group of that order. The verdict below combines the standard follow-up arguments.'
  }, box => {
    let n = K.clampInt(box.opts.n, 2, 5000, 12);
    const tx = box.text('|G| =', String(n), v => { const x = parseInt(v, 10); if (isNaN(x) || x < 2 || x > 5000) throw new Error('enter an integer from 2 to 5000'); n = x; if (x <= 200) sl.value = x; }, 80);
    const sl = box.slider('', { min: 2, max: 200, value: Math.min(n, 200), onInput: v => { n = v; tx.value = String(v); tx.error(''); } });
    const pane = box.pane('');
    const set = v => { n = v; tx.value = String(v); tx.error(''); if (v <= 200) sl.value = v; };
    box.tries([
      { label: '15', note: 'Both \\(n_3\\) and \\(n_5\\) are forced to be 1. With both Sylow subgroups normal, \\(G \\cong Z_3 \\times Z_5 \\cong Z_{15}\\): every group of order 15 is cyclic.', go: () => set(15) },
      { label: '12', note: 'Neither prime is forced. But if \\(n_3 = 4\\), the 4 subgroups of order 3 contain \\(4 \\cdot 2 = 8\\) elements of order 3, leaving only 4 other elements: exactly room for one Sylow 2-subgroup. So \\(n_3 = 1\\) or \\(n_2 = 1\\) (and \\(A_4\\) shows the second case happens).', go: () => set(12) },
      { label: '30', note: 'If \\(n_5 = 6\\) and \\(n_3 = 10\\) both held there would be \\(6 \\cdot 4 + 10 \\cdot 2 = 44\\) elements of order 5 or 3 in a group of order 30. So one of the two is normal.', go: () => set(30) },
      { label: '24', note: 'If \\(n_2 = 3\\), the action of \\(G\\) on its three Sylow 2-subgroups is a nontrivial homomorphism \\(G \\to S_3\\). Its kernel is a proper normal subgroup, and it is not trivial because 24 does not divide 6.', go: () => set(24) },
      { label: '60', note: 'Here the congruences allow \\(n_5 = 6\\), \\(n_3 = 10\\), \\(n_2 = 5\\) or 15, and no counting argument rules them out: \\(A_5\\) realizes \\(n_5 = 6\\), \\(n_3 = 10\\), \\(n_2 = 5\\) and is simple.', go: () => set(60) }
    ]);
    box.draw = () => {
      const fs = A.factor(n);
      const rows = fs.map(([p, a]) => { const q = Math.pow(p, a), m = n / q; return { p, a, q, m, cand: A.divisors(m).filter(d => d % p === 1) }; });
      let h = '<div class="scroll-x"><table class="tbl" style="font-size:14px"><tr><th>prime p</th><th>|G| = pᵃ·m</th><th>Sylow p-subgroups have order</th><th>divisors of m that are ≡ 1 mod p</th><th>conclusion</th></tr>';
      rows.forEach(r => {
        const forced = r.cand.length === 1;
        h += '<tr><td class="mono"><b>' + r.p + '</b></td><td class="mono">' + r.p + (r.a > 1 ? A.sup(r.a) : '') + ' · ' + r.m + '</td><td class="mono">' + r.q + '</td><td class="mono">n' + A.sub(r.p) + ' ∈ {' + r.cand.join(', ') + '}</td><td>' + (forced ? '<span class="ok">n' + A.sub(r.p) + ' = 1: the Sylow ' + r.p + '-subgroup is normal</span>' : '<span class="dim">not decided by the congruences</span>') + '</td></tr>';
      });
      pane.innerHTML = h + '</table></div>';
      /* the verdict */
      let verdict, state = '', why;
      const forced = rows.filter(r => r.cand.length === 1);
      if (fs.length === 1 && fs[0][1] === 1) { verdict = 'cyclic of prime order'; state = 'good'; why = 'A group of prime order is cyclic, and it is simple (it has no subgroups at all besides 1 and itself).'; }
      else if (fs.length === 1) { verdict = 'never simple'; why = 'A group of order ' + fs[0][0] + A.sup(fs[0][1]) + ' is a \\(p\\)-group. Its center is nontrivial (class equation), so it has a normal subgroup of order ' + fs[0][0] + '.'; }
      else if (forced.length) { verdict = 'never simple'; why = 'Every group of order ' + n + ' has a normal Sylow ' + forced.map(r => r.p).join('- and ') + '-subgroup.' + (forced.length === rows.length ? ' All Sylow subgroups are normal, so the group is the direct product of its Sylow subgroups (it is nilpotent).' : ''); }
      else {
        const emb = rows.find(r => r.cand.slice(1).every(k => !dividesHalfFactorial(n, k)));
        const singles = rows.filter(r => r.a === 1), multi = rows.filter(r => r.a > 1);
        const count = 1 + singles.reduce((s, r) => s + r.cand[1] * (r.p - 1), 0) + (multi.length === 1 ? multi[0].q - 1 : 0);
        if (emb) { verdict = 'never simple'; const k = emb.cand[1]; why = 'Suppose \\(n_{' + emb.p + '} \\ne 1\\), so \\(n_{' + emb.p + '} \\in \\{' + emb.cand.slice(1).join(', ') + '\\}\\). \\(G\\) permutes its Sylow ' + emb.p + '-subgroups transitively, which gives a nontrivial homomorphism \\(G \\to S_{n_{' + emb.p + '}}\\). If \\(G\\) were simple it would embed in \\(A_{n_{' + emb.p + '}}\\), but ' + n + ' does not divide \\(' + emb.cand.slice(1).map(x => x + '!/2').join('\\) or \\(') + '\\). So the kernel is a proper nontrivial normal subgroup, or \\(n_{' + emb.p + '} = 1\\).'; }
        else if (singles.length >= 1 && multi.length <= 1 && count > n) { verdict = 'never simple'; why = 'Count elements. If no Sylow subgroup is normal then for each prime \\(p\\) with \\(p^2 \\nmid ' + n + '\\) there are at least \\(n_p(p - 1)\\) elements of order \\(p\\): ' + singles.map(r => r.cand[1] + '·' + (r.p - 1)).join(' + ') + (multi.length ? ', plus ' + (multi[0].q - 1) + ' nonidentity elements in a Sylow ' + multi[0].p + '-subgroup' : '') + ', plus the identity, makes ' + count + ' &gt; ' + n + '. So some Sylow subgroup is normal.'; }
        else if (singles.length >= 1 && multi.length === 1 && count === n) { verdict = 'never simple'; why = 'Count elements. If \\(' + singles.map(r => 'n_{' + r.p + '} = ' + r.cand[1]).join(',\\ ') + '\\), the elements of order ' + singles.map(r => r.p).join(', ') + ' number ' + singles.map(r => r.cand[1] + '·' + (r.p - 1)).join(' + ') + ' = ' + (count - multi[0].q) + ', leaving exactly ' + multi[0].q + ' elements: room for only one Sylow ' + multi[0].p + '-subgroup, which is then normal.'; }
        else if (SIMPLE[n]) { verdict = 'a simple group exists'; state = 'good'; why = 'The congruences allow several values for every prime, and they really occur: ' + SIMPLE[n] + ' is a simple group of order ' + n + '.'; }
        else { verdict = 'not decided here'; why = 'The congruences and the two standard follow-ups (counting elements, and acting on the Sylow subgroups) do not settle this order. Finer arguments are needed, such as normalizers of Sylow subgroups and intersections of two of them (see §6.2 of the book).'; }
      }
      box.stats([
        { k: 'order', v: n + ' = ' + A.factorStr(n) },
        { k: 'can a group of this order be simple?', v: verdict, state: verdict === 'never simple' ? 'bad' : state },
        { k: 'primes forced to have a normal Sylow', v: forced.length ? forced.map(r => r.p).join(', ') : 'none' }
      ]);
      box.say(why);
    };
  });
})();
