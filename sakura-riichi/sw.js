// SPDX-License-Identifier: AGPL-3.0-or-later
// This cache owns only the game directory. coach.js verifies and caches the
// ONNX graph separately. All administrative and unrelated site requests pass through.
const scope = self.registration.scope
const prefix = 'sakura-riichi-shell-'
const key = prefix + '20261215.3'
const versioned = ['panels.js', 'ui.js', 'tactics.js', 'strategy.js', 'tactics.css', 'perspective.css'].map(f=>f+'?v=3')
const assets = [
  ...versioned, './?v=3', 'review-hands.js', 'engine/review.wasm',
  './', 'index.html', 'manifest.webmanifest', 'main.css', 'panels.css', 'dialogs.css',
  'mobile.css', 'browser.css', 'game.js', 'yaku.js',
  'duel-worker.js', 'session.js', 'engine/index.js', 'engine/riichi.wasm',
  'model/coach.js', 'model/mortal.wasm', 'model/ort.wasm.bundle.min.mjs',
  'model/ort-wasm-simd-threaded.wasm', 'model/ort-packed.bin',
  ...['sakura.svg','avatars.webp','scenery.webp','coach.webp','brush.ttf','grain.svg','motif.svg',
      'icon180.png','icon192.png','icon512.png'].map(f=>'art/'+f),
  ...['E','S','W','N','P','F','C','5mr','5sr','5pr',
     ...['m','p','s'].flatMap(s=>Array.from({length:9},(_,i)=>(i+1)+s))].map(f=>'tiles/'+f+'.svg')
]
const allow = new Set(assets.map(f=>new URL(f,scope).href))
self.addEventListener('install',e=>e.waitUntil((async()=>{
  // Keep the previous offline shell intact if an update is interrupted.
  if(self.registration.active){
    const c=await caches.open(key)
    await c.addAll(['./','index.html',...versioned,'review-hands.js','engine/review.wasm'].map(f=>new Request(new URL(f,scope),{cache:'reload'})))
  }
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(k.startsWith(prefix)&&k!==key) await caches.delete(k)
  await self.clients.claim()
})()))
async function cached(url, warming = false) {
  let cache
  try {
    cache = await caches.open(key)
    const hit = await cache.match(url)
    if(hit)return hit
  } catch {}
  const response = await fetch(url,{cache:warming && !url.endsWith('/') && !url.endsWith('.html')?'force-cache':'no-cache'})
  if(cache && response.ok && !response.redirected) {
    try{ await cache.put(url,response.clone()) }catch{}
  }
  return response
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET' || !allow.has(e.request.url) || e.request.headers.has('range'))return
  e.respondWith(cached(e.request.url))
})
self.addEventListener('message',e=>{
  if(e.data!=='warm')return
  e.waitUntil((async()=>{
    const queue = [...allow].filter(url=>!url.endsWith(
      typeof DecompressionStream==='function'?'ort-wasm-simd-threaded.wasm':'ort-packed.bin'))
    await Promise.all(Array.from({length:4},async()=>{
      while(queue.length) {
        const url=queue.shift()
        try { await cached(url,true) } catch {}
      }
    }))
  })())
})

