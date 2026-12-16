// SPDX-License-Identifier: AGPL-3.0-or-later
// Four independent first-person Mortal states. Only the ONNX session is shared.
import * as ort from './ort.wasm.bundle.min.mjs'

const asset = file => new URL(file, import.meta.url).href
const weightsURL = asset('model.onnx')
const weightBytes = 43673425
const checksum = '30381bf21389e2d25d3edf48fed11bf772336ef3daeee67d1bdae7fb9dd30cb4'
const cacheName = 'sakura-mortal-s42-' + checksum.slice(0, 8)
const encoder = new TextEncoder(), decoder = new TextDecoder()

async function verified(bytes) {
  if (bytes.byteLength !== weightBytes) return false
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
  return Array.from(hash, b => b.toString(16).padStart(2, '0')).join('') === checksum
}

async function getWeights(progress) {
  let cache
  if (!globalThis.crypto?.subtle) throw Error('模型校验需要 HTTPS 或 localhost。')
  try {
    cache = await caches.open(cacheName)
    const previous = await cache.match(weightsURL)
    if (previous) {
      progress('正在校验本地 Mortal-S42…')
      const bytes = new Uint8Array(await previous.arrayBuffer())
      if (await verified(bytes)) return bytes
      await cache.delete(weightsURL)
    }
  } catch { /* Storage may be disabled. The network path remains available. */ }

  progress('下载 Mortal-S42 · 0 / 43.7 MB')
  // Persist completed byte ranges across interrupted downloads. The complete
  // graph must still match the upstream SHA-256 before the first inference.
  const bytes = new Uint8Array(weightBytes)
  const block = 2 * 1024 * 1024
  const parts = Array.from({length:Math.ceil(weightBytes / block)},(_,i)=>{
    const begin = i * block, end = Math.min(begin+block, weightBytes)
    return {begin, end, key:weightsURL+'?block='+begin+'-'+end}
  })
  const discardParts = () => Promise.all(parts.map(p=>cache?.delete(p.key).catch(()=>{})))
  let used = 0
  function add(n) {
    used += n
    progress('下载 Mortal-S42 · '+(used / 1e6).toFixed(1)+' / 43.7 MB')
  }
  const pending = []
  for (const part of parts) {
    const res = await cache?.match(part.key).catch(()=>null)
    const value = res ? new Uint8Array(await res.arrayBuffer()) : null
    if (value && value.length === part.end-part.begin) {
      bytes.set(value,part.begin)
      add(value.length)
    } else pending.push(part)
  }
  const request = p => fetch(weightsURL,{cache:'no-store',
    signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(75000):undefined,
    headers:{Range:'bytes='+p.begin+'-'+(p.end-1)}})
  async function consume(p,r) {
    const range = 'bytes '+p.begin+'-'+(p.end-1)+'/'+weightBytes
    if (r.status!==206 || r.headers.get('Content-Range')!==range)
      throw Error('模型分段下载失败，HTTP '+r.status)
    const value = new Uint8Array(await r.arrayBuffer())
    if (value.length!==p.end-p.begin) throw Error('模型分段不完整。')
    bytes.set(value,p.begin)
    add(value.length)
    if (cache) await cache.put(p.key,new Response(value)).catch(()=>{})
  }
  if (pending.length) {
    const first = pending.shift()
    const initial = await request(first).catch(()=>request(first))
    if (initial.status===200) {
      // Static servers without HTTP Range support return the entire file.
      const full = new Uint8Array(await initial.arrayBuffer())
      if (full.length!==weightBytes) throw Error('模型文件不完整。')
      bytes.set(full)
    } else {
      async function loadPart(p,response) {
        for (let attempt=0; ; attempt++) {
          try {
            await consume(p, response || await request(p))
            return
          } catch (err) {
            if (attempt===2) throw err
            response=null
            await new Promise(ok=>setTimeout(ok, 600*(attempt+1)))
          }
        }
      }
      await Promise.all(Array.from({length:4},async(_,i)=>{
        if (!i) await loadPart(first,initial)
        while (pending.length) await loadPart(pending.shift())
      }))
    }
  }
  progress('正在校验 Mortal-S42…')
  if (!await verified(bytes)) {
    await discardParts()
    throw Error('Mortal-S42 校验失败，请重新加载。')
  }
  try {
    if (cache) await cache.put(weightsURL, new Response(bytes, {
      headers:{'Content-Type':'application/octet-stream', 'Content-Length':String(bytes.length)}
    }))
    await discardParts()
  } catch { /* This session still works when the browser quota is full. */ }
  return bytes
}

async function loadRuntime(runtime) {
  if (typeof DecompressionStream==='function') {
    try {
      const packed = await fetch(asset('ort-packed.bin'))
      if (packed.ok && packed.body) {
        const decoded = new Response(packed.body.pipeThrough(new DecompressionStream('gzip')))
        const raw = await decoded.arrayBuffer()
        if (raw.byteLength===14848852) return raw
      }
    } catch { /* Use the identical original library below. */ }
  }
  const r = await fetch(runtime)
  if (!r.ok) throw Error('推理运行库加载失败，HTTP ' + r.status)
  return r.arrayBuffer()
}

async function loadEncoder() {
  const res = await fetch(asset('mortal.wasm'))
  if (!res.ok) throw Error('Mortal 编码器加载失败，HTTP ' + res.status)
  return WebAssembly.compile(await res.arrayBuffer())
}

let loading
async function load(progress) {
  // Pages does not provide cross-origin isolation. Never launch nested workers.
  ort.env.wasm.numThreads = 1
  ort.env.wasm.proxy = false
  const runtime = asset('ort-wasm-simd-threaded.wasm')
  ort.env.wasm.wasmPaths = {wasm:runtime}
  const [module, bytes, wasm] = await Promise.all([
    loadEncoder(), getWeights(progress), loadRuntime(runtime)
  ])
  progress('初始化本地推理引擎…')
  ort.env.wasm.wasmBinary = wasm
  const session = await ort.InferenceSession.create(bytes, {
    executionProviders:['wasm'], graphOptimizationLevel:'all'
  })
  delete ort.env.wasm.wasmBinary
  return {module, session}
}

const tiles = [...Array.from('mps', suit => Array.from('123456789', n => n+suit)).flat(),
  ...'ESWNPFC', '5mr','5pr','5sr']
const id = t => tiles.indexOf(t)
const base = t => id(t.replace('r',''))
const heads = {riichi:37, pon:41, daiminkan:42, ankan:42, kakan:42, ron:43, tsumo:43,
  kyushu:44, pass:45}
function actionHead(a) {
  if (a.type === 'discard') return id(a.tile)
  if (a.type === 'chi') return 38 + a.consumed.filter(t => base(t) < base(a.tile)).length
  return heads[a.type]
}
const kanHead = a => base(a.tile || a.consumed[0])

export async function createCoach(progress = () => {}) {
  if (!loading) loading = load(progress).catch(e => {loading = null; throw e})
  const {module, session} = await loading
  const wasm = (await WebAssembly.instantiate(module)).exports
  let inferences = 0, maskDifferences = 0

  function reset() {
    wasm.reset()
    inferences = maskDifferences = 0
  }
  function update(player, events) {
    const pid = Number(player)
    if (!Number.isInteger(pid) || pid < 0 || pid > 3) throw Error('无效座位。')
    if (!events.length) return
    for (const e of events) {
      if (e.type === 'start_kyoku' && e.tehais.some((hand,p) =>
        pid !== p && hand.some(t => t !== '?'))) throw Error('对手的手牌必须隐藏。')
      if (e.type === 'tsumo' && e.actor !== pid && e.pai !== '?')
        throw Error('对手的摸牌必须隐藏。')
    }
    const data = encoder.encode(JSON.stringify(events))
    const ptr = wasm.input(data.length)
    new Uint8Array(wasm.memory.buffer, ptr, data.length).set(data)
    const len = wasm.update(pid)
    if (len) throw Error(decoder.decode(new Uint8Array(wasm.memory.buffer, wasm.error(), len)))
  }
  async function evaluate(pid, valid, kan = false) {
    const mask = new Uint8Array(46)
    for (const head of valid) {
      if (!Number.isInteger(head) || head < 0 || head >= mask.length)
        throw Error('模型收到无效动作。')
      mask[head] = 1
    }
    const ptr = wasm.encode(pid, kan)
    // Keep input values alive across session.run even if another seat is encoded.
    const obs = new Float32Array(wasm.memory.buffer, ptr, 1012*34).slice()
    const native = new Uint8Array(wasm.memory.buffer, wasm.mask(), 46)
    if (mask.some((v,i) => native[i] !== v)) ++maskDifferences
    const {q} = await session.run({
      obs:new ort.Tensor('float32', obs, [1,1012,34]),
      mask:new ort.Tensor('bool', mask, [1,46])
    })
    ++inferences
    if (valid.some(h => !Number.isFinite(q.data[h]))) throw Error('模型评分无效。')
    return q.data
  }
  async function rank(pid, events, actions) {
    if (!actions.length) throw Error('当前没有合法动作。')
    update(pid, events)
    const labels = actions.map(actionHead)
    const q = await evaluate(pid, labels)
    const kan = actions.filter((_,i) => labels[i] === 42).map(kanHead)
    const kanQ = new Set(kan).size > 1 ? await evaluate(pid, kan, true) : null
    function tie(i) {
      const a = actions[i], h = labels[i]
      if (h === 42 && kanQ) return kanQ[kanHead(a)]
      if (h <= 36) return Number(!!a.tsumogiri)
      return Number(!!a.consumed?.some(t => t.endsWith('r')))
    }
    return labels.map((head,index) => ({index,q:q[head]}))
      .sort((a,b) => b.q - a.q || tie(b.index) - tie(a.index) || a.index - b.index)
  }
  return {reset, update, rank, get inferences(){return inferences},
    get maskDifferences(){return maskDifferences}}
}
