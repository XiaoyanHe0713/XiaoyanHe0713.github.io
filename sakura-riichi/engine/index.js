// SPDX-License-Identifier: AGPL-3.0-or-later
// One RiichiEnv WebAssembly instance per table. A Web Worker owns it, never
// exposing the wall or another seat's observations in the player's view.
const TYPES = ['discard','chi','pon','daiminkan','ron','riichi','tsumo','pass','ankan','kakan','kyushu']
const GROUPS = ['chi','pon','daiminkan','ankan','kakan']
const MODES = ['single','east','half']
const DRAW = {
  exhaustive_draw:'荒牌流局', kyushu_kyuhai:'九种九牌', sufuurenta:'四风连打',
  suucha_riichi:'四家立直', suukansanra:'四杠散了', sanchaho:'三家和',
  nagashi_mangan:'流局满贯', nagashimangan:'流局满贯'
}
const YAKU = [
  '', '门前清自摸和', '立直', '抢杠', '岭上开花', '海底摸月','河底捞鱼',
  '役牌 白','役牌 发','役牌 中','自风牌','场风牌','断幺九','一杯口','平和','混全带幺九',
  '一气通贯','三色同顺','两立直','三色同刻','三杠子','对对和','三暗刻','小三元',
  '混老头','七对子','纯全带幺九','混一色','两杯口','清一色','一发','宝牌','赤宝牌','里宝牌',
  '拔北宝牌','天和','地和','大三元','四暗刻','字一色','绿一色','清老头','国士无双',
  '小四喜','四杠子','九莲宝灯','','纯正九莲宝灯','四暗刻单骑','国士无双十三面','大四喜'
]
const BASE = Array.from({length:34}, (_,i) => i < 27 ? (i%9+1)+'mps'[Math.floor(i/9)] : 'ESWNPFC'[i-27])
const base = s => s.endsWith('r') ? s.slice(0,-1) : s
const tile = n => n == null ? null : BASE[n>>2] + ([16,52,88].includes(n) ? 'r' : '')
const TILE_INDEX = new Map(Array.from({length:136}, (_,i) => [tile(i),i>>2]))
const decoder = new TextDecoder()
let compiled, evaluator

async function load() {
  const response = await fetch(new URL('./riichi.wasm',import.meta.url))
  if (!response.ok) throw Error('Cannot load RiichiEnv: '+response.status)
  return WebAssembly.compile(await response.arrayBuffer())
}

export function doraOf(marker) {
  const i = TILE_INDEX.get(marker)
  if (i == null) throw Error('Invalid indicator')
  return BASE[({8:0,17:9,26:18,30:27,33:31})[i] ?? i+1]
}

function packed(tiles) {
  if (tiles.length > 14) throw Error('Too many tiles')
  const out = [0,0,0,0]
  for (let i=0;i<tiles.length;i++) {
    const id = TILE_INDEX.get(tiles[i])
    if (id == null) throw Error('Invalid tile')
    out[i>>2] |= (id+1) << (8*(i%4))
  }
  return out
}

export function shanten(tiles) {
  return evaluator(...packed(tiles))
}

// "Visible" includes the discard still under consideration. Ukeire counts
// unseen physical tiles, including those in concealed hands or the dead wall.
export function ukeire(tiles, visible) {
  const hand = packed(tiles), s = evaluator(...hand)
  const live = new Int8Array(34).fill(4)
  for (const t of visible) live[TILE_INDEX.get(t)]--
  const offset = tiles.length>>2, shift = 8*(tiles.length%4), word = hand[offset]
  const useful = {}
  for (let i=0;i<34;i++) {
    if (live[i] <= 0) continue
    hand[offset] = word | ((i+1)<<shift)
    if (evaluator(...hand) < s) useful[BASE[i]] = live[i]
  }
  return useful
}

export function waits(tiles, melds=[]) {
  if (tiles.length%3!==1 || shanten(tiles)!==0) return []
  return Object.keys(ukeire(tiles, tiles.concat(melds.flatMap(m => m.tiles))))
}

function observation(player_id, obs) {
  const actions = obs.actions.map(([kind, tid, consumed, target, index], id) => {
    const drawn = kind===0 && obs.drawn===tid
    return {
      id, type:TYPES[kind], tile:tile(tid), consumed:consumed.map(tile),
      target, index:kind===0 ? index : -1, drawn, tsumogiri:drawn && !obs.forced
    }
  })
  return {player_id, actions, drawn:tile(obs.drawn), events:obs.events.map(JSON.parse)}
}

function exposed(seats, indicators) {
  const origin = new Map(), called = new Set(), ids = new Set([...seats[0].hand,...indicators])
  seats.forEach((s,p) => s.discards.forEach(t => {origin.set(t,p); ids.add(t)}))
  const melds = seats.map((s,p) => s.groups.map(([kind, ts]) => {
    ts.forEach(t => ids.add(t))
    const claim = ts.find(t => origin.has(t))
    if (claim != null) called.add(claim)
    return {type:GROUPS[kind], tiles:ts.map(tile), tile:tile(claim), from:origin.get(claim) ?? p}
  }))
  const rivers = seats.map(s => s.discards.map((t,i) => ({
    tile:tile(t), riichi:s.reach[i], tsumogiri:!s.tedashi[i], called:called.has(t)
  })))
  return {rivers, melds, visible:[...ids].sort((a,b)=>a-b).map(tile)}
}

function summary(data, view, events, before) {
  const {scores, rivers, melds, dora} = view
  const hands = data.seats.map(s => s.hand.map(tile))
  const order = [0,1,2,3].sort((a,b) => scores[b]-scores[a] || a-b)
  const wins = []
  let reason = ''
  for (const e of events) {
    if (e.type === 'ryukyoku') reason = DRAW[e.reason] ?? '流局'
    if (e.type !== 'hora') continue
    const p = e.actor, result = data.wins[p], winning = tile(result.tile)
    const ts = hands[p].concat(melds[p].flatMap(m=>m.tiles))
    if (p !== e.target) ts.push(winning)
    const count = ds => ds.reduce((n,d) => n + ts.filter(t => base(t)===doraOf(d)).length,0)
    const ura = e.ura_markers ?? []
    const counts = {31:count(dora),32:ts.filter(t => t.endsWith('r')).length,33:count(ura)}
    const yaku = result.yaku.map(i => YAKU[i] + (counts[i]>1 ? ' ×'+counts[i] : ''))
    wins.push({winner:p, target:e.target, tile:winning, han:result.han, fu:result.fu,
      yakuman:result.yakuman, yaku, ura, deltas:e.deltas, points:e.deltas[p], pao:result.pao})
  }
  return {
    type:wins.length ? 'win' : 'draw', wins, reason, before, scores,
    deltas:scores.map((v,i)=>v-before[i]), done:data.done,
    ranks:scores.map((_,i)=>order.indexOf(i)+1), hands, rivers, melds, dora,
    tenpai:hands.map(h=>shanten(h)<=0), waits:hands.map((h,p)=>waits(h,melds[p]))
  }
}

class Table {
  constructor(wasm,mode,seed) {
    this.mode = mode
    this.seed = seed
    this.wasm = wasm
    this._read(wasm.begin(MODES.indexOf(mode),seed),true)
  }

  _read(length, fresh=false) {
    const {memory,output} = this.wasm
    const data = JSON.parse(decoder.decode(new Uint8Array(memory.buffer,output(),length)))
    if (data.error) throw Error(data.error)
    if (fresh) {
      this._before = data.scores
      this.events = []
    }
    const events = data.events.map(JSON.parse)
    if (data.ended) this.events = events
    else this.events.push(...events)
    this.observations = {}
    for (const [p,obs] of Object.entries(data.observations))
      this.observations[p] = observation(Number(p),obs)
    const {rivers,melds,visible} = exposed(data.seats,data.dora)
    this._visible = visible
    const hero = this.observations[0]
    const hand = data.seats[0].hand.map(tile), drawn = hero?.drawn ?? null
    const riichi = data.seats.map(s=>s.riichi)
    const shapes = waits(drawn && riichi[0] ? hand.slice(0,-1) : hand, melds[0])
    this._view = {
      mode:this.mode, round:'ESWN'[data.wind], dealer:data.dealer, kyoku:data.dealer+1,
      honba:data.honba, sticks:data.sticks, remaining:data.remaining, dora:data.dora.map(tile),
      scores:data.scores, riichi, hand, drawn, turn:rivers[0].length+1, current:data.current,
      counts:data.seats.map(s=>s.count), rivers, melds, actions:hero?.actions ?? [],
      declaring:data.declaring, shanten:shanten(hand), missed:data.missed, waits:shapes,
      furiten:shapes.length>0 && (data.missed || rivers[0].some(d=>shapes.includes(base(d.tile))))
    }
    this.result = data.ended ? summary(data,this._view,this.events,this._before) : null
    return this.observations
  }

  view() { return {...this._view} }
  visible() { return this._visible.slice() }
  step(moves) {
    if (this.result || Object.keys(moves).length!==Object.keys(this.observations).length)
      throw Error('Expected one decision from each active seat')
    const ids = [-1,-1,-1,-1]
    for (const [p,obs] of Object.entries(this.observations)) {
      const id = moves[p]
      if (!Number.isInteger(id) || !obs.actions[id]) throw Error('Illegal action index')
      ids[p] = id
    }
    return this._read(this.wasm.step(...ids))
  }
  nextHand() { return this._read(this.wasm.next_hand(),true) }
  free() { this.wasm = null }
}

export async function newTable(mode='east',seed=crypto.getRandomValues(new Uint32Array(1))[0]) {
  if (!MODES.includes(mode) || !Number.isSafeInteger(seed) || seed<0) throw Error('Invalid deal')
  if (!compiled) compiled = load().catch(e=>{compiled=null;throw e})
  const wasm = (await WebAssembly.instantiate(await compiled)).exports
  evaluator = wasm.shanten
  return new Table(wasm,mode,seed)
}
