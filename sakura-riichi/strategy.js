// SPDX-License-Identifier: AGPL-3.0-or-later
// Public information only. All indices refer to the original v.choices.
// The scales below are teaching heuristics, not probabilities or model outputs.
;(function () {
  'use strict'
  const seats = ['', '下家', '对家', '上家']
  const suits = {m:'万',p:'筒',s:'索'}
  const honors = {E:'东风',S:'南风',W:'西风',N:'北风',P:'白板',F:'发财',C:'红中'}
  const base = t => t.replace(/r$/, '')
  const digits = '零一二三四五六七八九'
  const name = t => honors[t] || (t.endsWith('r') ? '赤' : '') + digits[t[0]] + suits[t[1]]
  const shape = n => n === 0 ? '听牌' : digits[n] + '向听'
  const limit = n => Math.max(0, Math.min(100, Math.round(n)))
  const riskLabel = n => n === 0 ? '现物' : n < 30 ? '低' : n < 58 ? '中' : '高'
  const intent = {push:'进攻',balance:'攻守兼顾',fold:'防守'}
  const wind = (v,p) => 'ESWN'[(p - v.dealer + 4) % 4]
  const valueHonor = (v,p,t) => 'PFC'.includes(t) || t === v.round || t === wind(v,p)
  const meldTiles = groups => groups.flatMap(g => g.tiles)
  function bonus(v,t) {
    return Number(t.endsWith('r')) + (v.bonus || []).filter(b => b === base(t)).length
  }

  function board(v, options) {
    const visible = new Map()
    const add = t => visible.set(base(t), (visible.get(base(t)) || 0) + 1)
    for (const t of v.hand) add(t)
    for (const t of v.dora) add(t)
    // A claimed discard is now in the caller's meld. It still counts for furiten.
    for (const river of v.rivers) for (const d of river) if (!d.called) add(d.tile)
    for (const groups of v.melds) for (const t of meldTiles(groups)) add(t)
    const safe = v.rivers.map(r => new Set(r.map(d => base(d.tile))))
    // The session also records tiles that passed after each riichi declaration.
    for (const a of options) if (a.type === 'discard') {
      for (const p of a.safe || []) safe[p].add(base(a.tile))
    }
    return {seen:t => visible.get(t) || 0, safe}
  }

  function opponent(v,p) {
    const river = v.rivers[p], groups = v.melds[p], declared = !!v.riichi[p]
    const dealer = v.dealer === p
    const exposed = meldTiles(groups)
    const calls = groups.filter(g => g.type !== 'ankan').length
    const sets = groups.length
    const triplets = groups.filter(g => g.type !== 'chi')
    const yakuhai = triplets.filter(g => valueHonor(v,p,g.tiles[0])).length
    const dora = exposed.reduce((n,t) => n + bonus(v,t),0)
    const colors = new Set(exposed.map(t => t[1]).filter(Boolean))
    let flush = ''
    if (colors.size === 1) {
      const color = [...colors][0]
      const same = river.filter(d => d.tile[1] === color).length
      const other = river.filter(d => d.tile[1] && d.tile[1] !== color)
      const exposedSuit = groups.filter(g => g.tiles[0][1] === color).length
      // Require both calls and discard evidence before reading a possible flush.
      if (other.length >= 3 && same <= 1 && (exposedSuit >= 2 || sets >= 3 ||
          (other.length >= 6 && same === 0 && new Set(other.map(d=>d.tile[1])).size === 2))) {
        flush = color
      }
    }
    const simple = exposed.length > 0 && exposed.every(t => t[1] && +t[0] >= 2 && +t[0] <= 8)
    const pairs = triplets.length >= 2 && triplets.length === sets
    let run = 0
    for (let i = river.length-1; i >= 0 && river[i].tsumogiri; i--) run++
    const late = v.remaining <= 16 || river.length >= 13
    const stable = !declared && run >= 3 && (river.length >= 7 || sets >= 2)
    const turn = Math.max(river.length, (70-v.remaining)/4)
    const pace = 7 + turn*1.7 + Math.max(0,turn-7)*1.3
    const open = [0,7,18,33,58][Math.min(sets,4)]
    const price = Math.min(18, dora*5 + yakuhai*3 + (flush ? 6 : 0))
    const level = limit(declared ? 84 + 10*dealer + price/2 :
      pace + open + price + 5*stable + 5*dealer + 3*late)
    const facts = []
    if (dealer) facts.push('庄家')
    if (declared) facts.push('已立直')
    else if (calls) facts.push(calls+' 副露')
    else if (sets) facts.push('有暗杠')
    else facts.push('未副露')
    if (yakuhai) facts.push('役牌成组')
    if (dora) facts.push('宝牌 '+dora+' 番')
    else if (!yakuhai) facts.push('已打 '+river.length+' 张')
    let read
    if (declared) read = '已听牌，先找其打过或立直后通过的牌'
    else if (sets === 4) read = '四组成形，留意单骑，筋不适用'
    else if (flush) read = '可能做'+suits[flush]+'子染手，字牌也要防'
    else if (pairs) read = '刻杠集中，留意对对和与双碰'
    else if (stable) read = '连续摸切 '+run+' 次，可能已接近听牌'
    else if (sets === 3) read = '已有三组面子，留意听牌可能'
    else if (simple && sets >= 2) read = '明牌都在二至八，留意断幺九'
    else if (yakuhai) read = '已有役牌，可继续鸣牌提速'
    else if (late) read = '进入终盘，即使未立直也可能听牌'
    else if (sets) read = '已有成组的牌，尚难判断听牌'
    else read = '暂无明确听牌信号，继续观察手切'
    return {p,level,label:level < 35 ? '低' : level < 65 ? '中' : '高',
      reason:facts.join('·'), read, declared, sets, flush, pairs, simple}
  }

  // Enumerate every sequence that could be completed by the candidate.
  // A suji blocks only the matching two-sided wait. A wall blocks only
  // combinations needing that particular tile. Keep residual pair risk.
  function danger(v,a,opp,b) {
    const {p,sets} = opp, t = base(a.tile), suit = t[1]
    const safe = b.safe[p]
    if (safe.has(t)) {
      const own = v.rivers[p].some(d => base(d.tile) === t)
      return {p,risk:0,label:'现物',reason:own ? '这家打过同牌，不能荣和这张' : '立直后已通过，对这家是现物'}
    }
    const visible = b.seen(t), left = 4-visible
    let weight, reason
    if (sets === 4) {
      weight = left === 0 ? 2 : left === 1 ? 23 : 48
      reason = '四组面子已成，需防单骑'
    } else if (!suit) {
      const value = valueHonor(v,p,t)
      weight = [3,15,31,45,50][Math.max(0,left)] + (value && left >= 2 ? 9 : 0)
      reason = left <= 0 ? '四枚都可见，仍留意国士无双' :
        left === 1 ? '已见三枚，仍要防单骑' :
        (value ? '是这家的役牌' : '字牌无法组成顺子') + '，防双碰或单骑'
    } else {
      const n = Number(t[0])
      let two = 0, suji = 0, wall = '', thin = '', live = 0
      weight = left <= 0 ? 3 : left === 1 ? 9 : 16
      function wait(x,y,opposite,points) {
        if (x < 1 || y > 9) return
        const open = opposite >= 1 && opposite <= 9
        if (open) {
          two++
          if (safe.has(opposite+suit)) {suji++; return}
        }
        const needed = [x+suit,y+suit]
        const exhausted = needed.find(k => b.seen(k) >= 4)
        if (exhausted) { wall = exhausted; return }
        const scarce = needed.find(k => b.seen(k) === 3)
        if (scarce) thin = scarce
        if (open) live++
        weight += (open ? 30 : points) * (scarce ? .58 : 1)
      }
      wait(n-2,n-1,n-3,12)
      wait(n+1,n+2,n+3,12)
      wait(n-1,n+1,0,12)
      if (opp.pairs) weight = weight*.78 + (left >= 2 ? 17 : 5)
      if (wall) reason = name(wall)+'已见四枚，挡住部分顺子'
      else if (suji === two) reason = (suji === 2 ? '双筋' : '有筋')+'，仍防单骑等其他听法'
      else if (suji) reason = '只有一侧有筋，另一侧两面仍可能'
      else if (thin) reason = name(thin)+'已见三枚，仍有一枚未见'
      else if (live >= 2) reason = '两侧都无筋，要防两组两面搭子'
      else reason = '无筋，仍可能放铳给两面听牌'
    }
    if (opp.flush) {
      if (suit === opp.flush) {
        weight *= 1.32
        reason = '与明牌同色，留意染手'
      } else if (suit) {
        weight *= .68
        reason = '与疑似染手不同色，仍有其他可能'
      } else if (left > 0) {
        weight *= 1.17
        reason = '疑似染手，字牌也可能成为和牌张'
      }
    }
    if (opp.simple && sets >= 2 && (!suit || [1,9].includes(+t[0]))) weight *= .86
    if (bonus(v,a.tile)) {
      weight *= 1.17
      reason = '宝牌放铳代价较高，' + (reason.includes('无筋') ? '且无筋' : '优先比较现物')
    }
    const risk = Math.max(1,limit(weight*(.16+.84*opp.level/100)))
    return {p,risk,label:riskLabel(risk),reason}
  }

  function candidate(v,a,opponents,b) {
    if (a.type !== 'discard') return null
    const details = opponents.map(o => danger(v,a,o,b))
    const ordered = details.slice().sort((a,b) => b.risk-a.risk)
    const [x,y,z] = ordered
    const risk = limit(x.risk + .23*y.risk + .10*z.risk)
    const safe = details.filter(d => !d.risk).map(d => seats[d.p])
    const text = !risk ? '三家现物' : safe.length ?
      safe.join('、')+'现物，仍要防'+seats[x.p] : '对'+seats[x.p]+'，'+x.reason
    return {risk,label:riskLabel(risk),details,text}
  }

  function placement(v) {
    const others = v.scores.slice(1).sort((a,b) => b-a)
    const lead = v.scores[0]-others[0], gap = others[2]-v.scores[0]
    const finalWind = v.mode === 'east' ? 0 : 1, round = 'ESWN'.indexOf(v.round)
    const end = v.mode !== 'single' && (round > finalWind || (round === finalWind && v.kyoku === 4))
    const late = !end && v.mode !== 'single' && round === finalWind && v.kyoku === 3
    if (v.mode === 'single') return {tilt:0,note:v.dealer===0 ? '本局坐庄，和牌收益较高。' : '单局练习，无需考虑跨局追分。'}
    if (lead > 0) return {tilt: end ? -21 : late ? -12 : lead >= 8000 ? -6 : -2,
      note:'领先第二名 '+lead+' 点，'+(end || late ? '优先守住顺位。' : '进攻时也要留安全牌。')}
    if (gap > 0) return {tilt:end ? 25 : late ? 14 : gap >= 8000 ? 6 : 2,
      note:'落后第三名 '+gap+' 点，'+(end || late ? '需要争取追分机会。' : '还有时间调整牌值。')}
    const below = v.scores[0]-others[2]
    if (end && below > 0 && below <= 4000)
      return {tilt:-10,note:'只领先第四名 '+below+' 点，谨慎对待高风险牌。'}
    return {tilt:0,note:v.dealer === 0 ? '本局坐庄，和牌收益较高，可争取连庄。' : '结合点差和剩余巡数决定是否追听。'}
  }

  function stance(v,options,rows,speed,pressure,tilt) {
    if (v.riichi[0] || v.declaring || ['ron','tsumo','riichi'].includes(options[0]?.type)) return 'push'
    if (speed < 0) return pressure >= 86 && v.shanten >= 2 ? 'fold' : pressure > 40 ? 'balance' : 'push'
    const a = options[speed], n = a.shanten
    if (v.remaining === 0 && n > 0) return 'fold'
    const own = v.hand.concat(meldTiles(v.melds[0]))
    const dora = own.reduce((k,t) => k+bonus(v,t),0) - bonus(v,a.tile)
    const yaku = v.melds[0].some(g => g.type !== 'chi' && valueHonor(v,0,g.tiles[0]))
    let attack = n === 0 ? 72 + Math.min(20, a.count*3) :
      n === 1 ? 38 + Math.min(24,a.count*1.45) :
      n === 2 ? 17 + Math.min(18,a.count*.62) : 12
    attack += Math.min(16, dora*5 + 4*yaku) + 6*(v.dealer===0) + Math.min(5, v.sticks*2)
    attack += tilt
    if (a.furiten) attack -= 16
    if (a.count === 0) attack -= 28
    if (rows[speed].risk < 20) attack += 8
    if (n > 0 && v.remaining <= 15) attack -= n*8
    if (n > 0 && v.remaining <= 4) attack -= 18
    if (pressure < 36 && v.remaining > 12) return 'push'
    if (attack >= pressure + 7) return 'push'
    if (attack <= pressure - 23 && (pressure >= 53 || v.remaining <= 8)) return 'fold'
    return 'balance'
  }

  function recommendation(v,options,rows,discards,mode,pressure) {
    if (!options.length) return -1
    if (!rows[0] || v.riichi[0] || v.declaring || options.some(a=>a.type==='ron'||a.type==='tsumo')) return 0
    // A relative preference within this decision. Never alter the network
    // ordering and never turn a call or winning choice into a discard.
    const top = options[0], fold = mode === 'fold', push = mode === 'push'
    const cap = fold ? (pressure >= 88 ? 4.2 : 2.6) : push ? .16 : .85
    let pick = 0, best = 0
    for (const i of discards) {
      const a = options[i], gain = rows[0].risk - rows[i].risk, gap = top.q - a.q
      if (gain < (fold ? 8 : push ? 30 : 15) || gap > cap) continue
      const delay = Math.max(0,a.shanten - top.shanten)
      const lost = a.shanten === top.shanten ? Math.max(0,top.count-a.count) : 0
      if (!fold && (delay || lost > (push ? 0 : Math.max(2,top.count*.22)))) continue
      if (a.furiten && !top.furiten && !fold) continue
      const score = gain * (fold ? .065 : push ? .009 : .029) - gap -
        delay*.48 - lost*(fold ? .018 : .095) - (a.furiten && !top.furiten ? .45 : 0)
      if (score > best) {best = score; pick = i}
    }
    return pick
  }

  function shapeHint(v,a,speed,row,defense) {
    const t = base(a.tile), suit = t[1]
    const held = v.hand.map(base)
    held.splice(held.indexOf(t),1)
    const ownDora = v.hand.concat(meldTiles(v.melds[0])).reduce((k,x) => k+bonus(v,x),0)-bonus(v,a.tile)
    if (a.shanten === 0) {
      const outs = Object.keys(a.useful || {})
      if (!outs.length) return '牌形已听，但和牌张已全部可见。留意能否换听。'
      const tiles = outs.slice(0,2).map(name).join('、') + (outs.length > 2 ? '等' : '')
      return '听'+tiles+'，'+(a.count <= 2 ? '剩余和牌张较少，注意换听机会。' : '荣和前还要确认有役。')
    }
    const loose = !held.includes(t) && (!suit || !held.some(x=>x[1] === suit && Math.abs(+x[0]- +t[0]) <= 2))
    if (loose && a.dora) return name(a.tile)+'是孤张宝牌。切掉可保留搭子，但会损失牌值。'
    if (loose && !suit && valueHonor(v,0,t)) {
      return name(t)+'是单张役牌。留到成刻有役，切掉则保留现有搭子。'
    }
    if (loose) {
      const head = name(t)+'是'+(suit ? '孤张' : '孤张客风')
      // Show an actual two-sided block only when both completions improve
      // this hand and at least one of each tile is still unseen.
      for (const c of 'mps') for (let n=2;n<=7;n++) {
        if (held.includes(n+c) && held.includes((n+1)+c) &&
            a.useful?.[(n-1)+c] && a.useful?.[(n+2)+c]) {
          return head+'，留下'+digits[n]+digits[n+1]+suits[c]+'可接'+name((n-1)+c)+'或'+name((n+2)+c)+'。'
        }
      }
      return head+'，切掉能保留现有搭子，优先推进听牌。'
    }
    if (ownDora >= 2 && a.shanten <= 1)
      return '切后还留有 '+ownDora+' 番宝牌，值得争取听牌，仍要确认有役。'
    if (a.shanten > speed.shanten) return '这手牺牲速度。想先听牌，可比较打'+name(speed.tile)+'。'
    if (a.shanten === speed.shanten && a.count < speed.count)
      return '同向听下，打'+name(speed.tile)+'多 '+(speed.count-a.count)+' 枚进张，也要比较后续好形。'
    if (defense.shanten > a.shanten && row.risk >= 25)
      return '比打'+name(defense.tile)+'更接近听牌，但要承担更高的放铳风险。'
    if (a.dora) return '切掉宝牌能保留较多进张，也会放弃加番机会。'
    return '同向听的切法中，这手进张最多。继续留意两面搭子。'
  }

  function explain(v,s,options,ordered) {
    const a = options[s.pick], row = s.rows[s.pick]
    if (!a) return {summary:'',reason:''}
    const threats = ordered.filter(o=>o.declared), main = threats[0] || ordered[0], seat = seats[main.p]
    const focus = threats.length > 1 ? (threats.length === 2 ? '两家立直' : '三家立直') : main.declared ?
      seat+'立直' : main.sets >= 3 ? seat+'已有'+digits[main.sets]+'组面子' :
      main.level >= 50 ? seat+'进攻压力较高' : '三家暂未立直'
    if (!row) {
      const win = a.type === 'ron' || a.type === 'tsumo'
      const summary = win ? '已能和牌，无需继续承担舍牌风险。' :
        a.type === 'riichi' ? focus+'，立直能增加番数，但之后不能自由换牌。' :
        a.type === 'kyushu' ? '选择九种九牌结束本局，可避免起手过散带来的风险。' :
        a.type === 'pass' && options.some(x=>x.type==='ron') ? '留意放弃荣和会振听，立直后将只能自摸。' :
        a.type === 'pass' ? focus+'，跳过能保留手中可供防守的牌。' :
        a.type.includes('kan') ? focus+'，开杠会增加宝牌，也可能提高对手的打点。' :
        focus+'，鸣牌能直接组成面子，也会减少可供防守的手牌。'
      return {summary,reason:summary}
    }
    const through = ordered.filter(o=>o.level >= 48 && row.details[o.p-1].risk === 0)
    const safe = through.length === 3 ? '三家' : through.map(o=>seats[o.p]).join('、')
    const play = '打'+name(a.tile)
    const speed = options[s.speed], defense = options[s.defense]
    const caution = row.details.slice().sort((a,b)=>b.risk-a.risk)[0]
    const benefit = a.shanten > speed.shanten ? '牺牲一点速度来防守' :
      a.shanten === 0 ? '还能保持听牌' : '仍能保持'+shape(a.shanten)
    let summary
    if (v.riichi[0] && !v.declaring) summary = '已经立直，按合法动作处理摸牌。'
    else if (a.furiten) summary = play+'会振听，'+(v.declaring ? '立直后将只能自摸。' : '只能自摸或调整听牌。')
    else if (v.declaring) summary = play+'作为宣言牌，立直后不能再自由换听。'
    else if (safe && caution.risk >= 32) summary = '这张是'+safe+'的现物，仍需留意'+seats[caution.p]+'。'
    else if (safe) summary = '这张是'+safe+'的现物，'+benefit+'。'
    else if (s.mode==='fold' || (s.mode==='balance' && main.level>=50)) {
      if (s.pick) summary = focus+'。相比打'+name(options[0].tile)+'，这张综合风险更低。'
      else if (row.risk >= 45 && row.risk - s.rows[s.defense].risk >= 15)
        summary = focus+'。这张仍有风险，若以避险为主可打'+name(defense.tile)+'。'
      else summary = focus+'。'+(main.p === caution.p ? '' : '对'+seats[caution.p]+'，')+caution.reason+'。'
    } else summary = shapeHint(v,a,speed,row,defense)
    let reason = ''
    if (a.shanten > speed.shanten) reason = '打'+name(speed.tile)+'可到'+shape(speed.shanten)+'，这手退到'+shape(a.shanten)+'。'
    else if (a.count < speed.count) reason = '与打'+name(speed.tile)+'同向听，少 '+(speed.count-a.count)+' 枚有效牌。'
    else reason = '这手保留'+shape(a.shanten)+'，在同向听下进张最多。'
    if (s.pick !== 0) reason += '相比模型首选'+name(options[0].tile)+'，这张综合风险更低。'
    else if (s.defense !== s.pick && s.rows[s.defense].risk < row.risk) {
      reason += '打'+name(defense.tile)+'的综合风险更低，切后'+shape(defense.shanten)+'。'
    } else reason += '这张也是当前综合风险最低的切法之一。'
    if (a.furiten) reason += '切后振听，无法荣和。'
    return {summary,reason}
  }

  globalThis.riichiStrategy = function riichiStrategy(v) {
    const options = v.choices || []
    const b = board(v,options)
    const opponents = [1,2,3].map(p=>opponent(v,p))
    const ordered = opponents.slice().sort((a,b)=>b.level-a.level)
    const pressure = ordered[0].level + .23*ordered[1].level + .10*ordered[2].level
    const rows = options.map(a=>candidate(v,a,opponents,b))
    const discards = rows.map((r,i)=>r ? i : -1).filter(i=>i>=0)
    const faster = (i,j) => options[i].shanten-options[j].shanten || options[j].count-options[i].count || i-j
    const speed = discards.slice().sort(faster)[0] ?? -1
    const defense = discards.slice().sort((i,j)=>rows[i].risk-rows[j].risk || faster(i,j))[0] ?? -1
    const {tilt,note} = placement(v)
    const mode = stance(v,options,rows,speed,pressure,tilt)
    const pick = recommendation(v,options,rows,discards,mode,pressure)
    const s = {mode,label:intent[mode],pick,defense,speed,scoreNote:note,opponents,rows}
    return {...s,...explain(v,s,options,ordered)}
  }
})()
