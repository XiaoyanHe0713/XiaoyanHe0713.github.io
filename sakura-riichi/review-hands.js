// SPDX-License-Identifier: AGPL-3.0-or-later
// Post-hand diagnostics. This module never receives live-game observations.
const cache = new WeakMap()
const base = t => t.endsWith('r') ? t.slice(0,-1) : t
const validTile = t => typeof t === 'string' && /^(?:[1-9][mps]|5[mps]r|[ESWNPFC])$/.test(t)
const ordered = hand => [...hand].sort().join('/')
const encoder = new TextEncoder(), decoder = new TextDecoder()
let loading

async function load() {
  const response = await fetch(new URL('./engine/review.wasm', import.meta.url))
  if (!response.ok) throw Error('复盘引擎加载失败，HTTP '+response.status)
  const {instance} = await WebAssembly.instantiate(await response.arrayBuffer())
  return instance.exports
}

function checkRecord(events, decisions) {
  const invalid = () => { throw Error('这局的完整牌谱或决策位置不可用。') }
  if (!Array.isArray(events) || events.length > 512 || events[0]?.type !== 'start_kyoku' ||
      events.at(-1)?.type !== 'end_kyoku' || !['hora','ryukyoku'].includes(events.at(-2)?.type) ||
      !Array.isArray(decisions) || decisions.length > 256) invalid()
  const start = events[0]
  if (start.tehais?.length !== 4 || start.tehais.some(h => !Array.isArray(h) ||
      h.length !== 13 || !h.every(validTile)) || !validTile(start.dora_marker)) invalid()
  const consumed = {chi:2,pon:2,daiminkan:3,ankan:4}
  for (const e of events.slice(1,-1)) {
    if (e.type === 'dora') {
      if (!validTile(e.dora_marker)) invalid()
      continue
    }
    if (e.type === 'ryukyoku') continue
    if (!Number.isInteger(e.actor) || e.actor<0 || e.actor>3) invalid()
    if (['tsumo','dahai','chi','pon','daiminkan','kakan'].includes(e.type) && !validTile(e.pai)) invalid()
    if (Object.hasOwn(consumed,e.type) && (!Array.isArray(e.consumed) ||
        e.consumed.length !== consumed[e.type] || !e.consumed.every(validTile))) invalid()
  }
  return decisions.map((d,i) => {
    if (!Number.isInteger(d.offset) || d.offset<2 || d.offset>=events.length-1 ||
        (i && d.offset < decisions[i-1].offset) || !Array.isArray(d.view?.hand)) invalid()
    return d.offset
  })
}

async function replay({events, decisions}) {
  const offsets = checkRecord(events, decisions)
  if (!offsets.length) return []
  if (!loading) loading = load().catch(e => {loading = null; throw e})
  const w = await loading
  const input = encoder.encode(JSON.stringify([events,offsets]))
  const ptr = w.input(input.length)
  new Uint8Array(w.memory.buffer,ptr,input.length).set(input)
  const length = w.analyze()
  const results = JSON.parse(decoder.decode(new Uint8Array(w.memory.buffer,w.output(),length)))
  if (!Array.isArray(results) || results.length !== decisions.length)
    throw Error(results.error || '牌谱无法还原。')
  return results.map((seats, index) => {
    const v = decisions[index].view
    if (ordered(v.hand) !== ordered(seats[0].hand) ||
        (v.counts && seats.some(s => s.hand.length !== v.counts[s.p])))
      throw Error('牌谱与当时手牌不匹配，无法确认荣和。')
    // Preserve the hand's displayed order and the just-drawn tile at the end.
    seats[0].hand = v.hand.slice()
    const discards = [...new Set((v.actions || v.choices || [])
      .filter(a => a.type === 'discard' && validTile(a.tile)).map(a => a.tile))]
    const hits = Object.fromEntries(discards.map(t => [t,[]]))
    for (const s of seats) {
      s.ron = s.p ? discards.filter(t => s.ronWaits.includes(base(t))) : []
      for (const t of s.ron) hits[t].push(s.p)
    }
    return {seats, hits, exact:true}
  })
}

/** Returns one position per recorded decision, indexed in the same order. */
export function analyzeReview(record) {
  if (!cache.has(record)) {
    cache.set(record,replay(record).catch(e => {cache.delete(record); throw e}))
  }
  return cache.get(record)
}
