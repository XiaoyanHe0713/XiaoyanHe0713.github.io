// SPDX-License-Identifier: AGPL-3.0-or-later
// Only the worker owns the full wall, hands, history, and four private encoders.
import { newTable, shanten, ukeire, waits, doraOf } from './engine/index.js'

const base = t => t.endsWith('r') ? t.slice(0, -1) : t
const signature = a => [a.type, a.tile, ...a.consumed.slice().sort()].join('/')
const physical = a => [signature(a), a.index, Number(Boolean(a.drawn))].join(':')
const reactions = new Set(['chi','pon','daiminkan','ron'])
const publicEvents = new Set(['dahai','pon','chi','daiminkan','ankan','kakan','reach'])
const digits = (n, places) => Number(n.toFixed(places))
const modes = new Set(['single','east','half'])
const lessonTurn = 7

export function analyze(table, view, ranking) {
  const visible = table.visible()
  const safe = [new Set(), new Set(), new Set(), new Set()]
  const locked = new Set()
  for (const e of table.events) {
    if (e.type === 'reach_accepted') locked.add(e.actor)
    if (e.type === 'dahai') {
      safe[e.actor].add(base(e.pai))
      for (const seat of locked) safe[seat].add(base(e.pai))
    }
  }

  const choices = [], used = new Set()
  for (const move of ranking) {
    const action = view.actions[move.index]
    const key = signature(action)
    if (used.has(key)) continue
    used.add(key)
    if (!Number.isFinite(move.q)) throw Error('invalid model score')
    const a = {...action, q: digits(move.q, 6)}
    if (a.type === 'discard') {
      const hand = view.hand.slice()
      if (hand.splice(a.index, 1)[0] !== a.tile) throw Error('hand index mismatch')
      a.shanten = shanten(hand)
      a.useful = ukeire(hand, visible)
      a.count = Object.values(a.useful).reduce((x,y) => x+y, 0)
      a.safe = [1,2,3].filter(p => safe[p].has(base(a.tile)))
      a.dora = a.tile.endsWith('r') || view.bonus.includes(base(a.tile))
      if (a.shanten === 0) {
        a.waits = waits(hand, view.melds[0])
        a.furiten = !!view.missed || a.waits.includes(base(a.tile)) ||
          view.rivers[0].some(d => a.waits.includes(base(d.tile)))
      }
    }
    choices.push(a)
  }
  if (!choices.length || used.size !== new Set(view.actions.map(signature)).size)
    throw Error('incomplete model ranking')
  const weights = choices.map(a => Math.exp(a.q-choices[0].q))
  const total = weights.reduce((x,y) => x+y)
  choices.forEach((a,i) => { a.pref = digits(100 * weights[i] / total, 3) })
  return choices
}

function seatView(table, lesson) {
  const v = table.view()
  v.lesson = lesson
  v.bonus = v.dora.map(t => doraOf(t))
  if (v.actions.some(a => reactions.has(a.type))) {
    const e = table.events.slice().reverse().find(e => ['dahai','kakan','ankan'].includes(e.type))
    if (e) v.source = {actor:e.actor, type:e.type, tile:e.pai || e.consumed[0]}
  }
  return v
}

// Checkpoints contain the seed and actual physical moves rather than a model
// guess. Rebuild the same board on refresh without re-evaluating past turns.
export class Session {
  constructor(coach, progress) {
    this.coach = coach
    this.progress = progress
  }

  async start(mode, lesson = false, seed) {
    if (!modes.has(mode)) throw Error('invalid mode')
    this.coach.reset()
    this.table = await newTable(mode, seed ?? (lesson ? 26 : crypto.getRandomValues(new Uint32Array(1))[0]))
    this.data = {
      format: 1, mode, seed: String(this.table.seed), lesson, journal: [], decisions: [],
      token: Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(16).padStart(8,'0')).join(''),
      version: 0, endedAt: null
    }
    await this.run([], lesson)
  }

  async restore(data) {
    if (data.format !== 1 || !modes.has(data.mode)) throw Error('invalid checkpoint')
    this.coach.reset()
    this.data = data
    this.table = await newTable(data.mode, Number(data.seed))
    for (let i=0;i<data.journal.length;i++) {
      const step = data.journal[i]
      if (step === null) {
        this.table.nextHand()
        continue
      }
      const obs = this.table.observations, moves = {}
      for (const [p, o] of Object.entries(obs)) {
        const id = o.actions.findIndex(a => physical(a) === step[p])
        if (id < 0) throw Error('incompatible checkpoint')
        moves[p] = id
        // A seat's first observation after a hand change can still include
        // its unseen final events from the preceding hand. Keep each encoder
        // in sync over the whole match, even when skipping old inferences.
        this.coach.update(Number(p), o.events)
      }
      this.table.step(moves)
    }
    await this.run([], false)
  }

  async next() {
    if (!this.table.result || this.table.result.done) throw Error('no next hand')
    this.table.nextHand()
    this.data.journal.push(null)
    this.data.decisions = []
    this.data.endedAt = null
    this.data.lesson = false
    this.data.version++
    await this.run([], false)
  }

  async run(frames, preview) {
    const t = this.table
    let turns = 0
    while (!t.result) {
      if (++turns > 350) throw Error('hand did not terminate')
      const obs = t.observations
      if (!Object.keys(obs).length) throw Error('missing seat')
      const ranks = {}
      this.moves = {}
      for (const [seat, o] of Object.entries(obs)) {
        const p = Number(seat)
        ranks[p] = await this.coach.rank(p, o.events, o.actions)
        this.moves[p] = ranks[p][0].index
      }
      if (ranks[0]) {
        const v = seatView(t, this.data.lesson)
        const a = v.actions[0]
        const forced = v.actions.length === 1 &&
          (a.type === 'pass' || (v.riichi[0] && !v.declaring && a.type === 'discard'))
        if (!forced && (!preview || v.turn >= lessonTurn)) {
          v.choices = analyze(t, v, ranks[0])
          this.view = v
          return
        }
        if (preview && a.type === 'discard')
          this.progress(`准备中盘练习 · 第 ${v.turn} / 6 巡`)
      }
      this.advance(preview ? null : frames)
    }
    this.data.endedAt ||= Date.now()
    this.view = {...seatView(t, this.data.lesson), actions:[], choices:[]}
  }

  advance(frames) {
    const t = this.table
    const before = frames ? t.events.length : 0
    const ids = {}
    const observations = t.observations
    for (const [p, i] of Object.entries(this.moves))
      ids[p] = physical(observations[p].actions[i])
    t.step(this.moves)
    this.data.journal.push(ids)
    if (!frames) return
    const e = t.events.slice(before).find(e => publicEvents.has(e.type))
    if (e) frames.push({...seatView(t,this.data.lesson), current:e.actor, actions:[], choices:[], event:e})
  }

  async play(id, assisted) {
    const v = this.view
    const action = v.actions.find(a => a.id === id)
    if (!action || this.table.result) throw Error('illegal action')
    const rank = v.choices.findIndex(a => signature(a) === signature(action))
    if (rank < 0) throw Error('unranked move')
    this.data.decisions.push({view:v, id, rank, assisted:Boolean(assisted), offset:this.table.events.length})
    this.moves[0] = id
    const frames = []
    this.advance(frames)
    await this.run(frames, false)
    this.data.version++
    return frames
  }

  payload(frames = []) {
    const {token, version, decisions, endedAt} = this.data
    const result = this.table.result
    const response = {token, version, view:this.view, frames}
    if (result) response.review = {result, decisions, events:this.table.events, time:endedAt}
    return response
  }

  dispose() {
    this.table?.free?.()
  }
}

