// SPDX-License-Identifier: AGPL-3.0-or-later
import { Session } from './session.js'
import { createCoach } from './model/coach.js'

let session, coach, db, disabled = false
const status = text => postMessage({status:text})

async function database() {
  if (db) return db
  if (disabled) return null
  return new Promise((resolve,reject) => {
    const req = indexedDB.open('sakura-riichi-active', 1)
    req.onupgradeneeded = () => req.result.createObjectStore('tables')
    req.onerror = () => reject(req.error)
    req.onsuccess = () => {
      db = req.result
      db.onversionchange = () => { db.close(); db = null }
      resolve(db)
    }
  })
}

async function checkpoint(data, prior) {
  try {
    const store = await database()
    if (!store) return null
    return await new Promise((resolve,reject)=>{
      const tx = store.transaction('tables',data?'readwrite':'readonly')
      const tables = tx.objectStore('tables')
      const get = tables.get('active')
      let stale = false
      get.onsuccess = () => {
        if (!data) return
        const saved = get.result
        if (prior && saved && (prior.token !== saved.token || prior.version !== saved.version)) {
          stale = true
          return
        }
        tables.put(data,'active')
      }
      tx.oncomplete = () => stale ? reject(Error('stale')) : resolve(get.result)
      tx.onabort = () => reject(tx.error || Error('storage'))
    })
  } catch(e) {
    if (e.message === 'stale') throw e
    disabled = true
    postMessage({warning:'此浏览器无法保存对局进度，刷新前请完成本局。'})
    return null
  }
}

async function boot(data) {
  const saved = data.path === 'new' ? null : await checkpoint()
  if (!coach) coach = await createCoach(status)
  session?.dispose()
  session = new Session(coach, status)
  if (saved) {
    status('正在恢复上次的牌局…')
    try {
      await session.restore(saved)
    } catch (error) {
      console.warn('Replaying saved actions failed',error)
      throw Error('checkpoint')
    }
  } else {
    const {mode = 'east', lesson = true} = data
    status('正在准备牌局…')
    await session.start(mode, lesson)
    await checkpoint(session.data)
  }
  return session.payload()
}

async function run(data) {
  if (data.path === 'new' || data.path === 'state') return boot(data)
  if (!session || data.token !== session.data.token || data.version !== session.data.version)
    throw Error('stale')
  let frames
  if (data.path === 'move') frames = await session.play(data.id, data.assisted)
  else if (data.path === 'next') await session.next()
  else throw Error('invalid request')
  await checkpoint(session.data, data)
  return session.payload(frames)
}

let queue = Promise.resolve()
onmessage = ({data}) => {
  queue = queue.then(async () => {
    try { postMessage({payload:await run(data)}) }
    catch(e) {
      console.error(e)
      session?.dispose()
      session = null
      postMessage({error:e.message || 'failed'})
    }
  })
}

