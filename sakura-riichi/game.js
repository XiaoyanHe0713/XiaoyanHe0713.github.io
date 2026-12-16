'use strict'
const storeKey='sakura-v1'
let pref={sound:true,hint:true,confirm:matchMedia('(pointer:coarse)').matches,shade:false,speed:260,petals:true}
try{Object.assign(pref,JSON.parse(localStorage.getItem(storeKey)||'{}'))}catch{}
let state=null,busy=false,selected=null,seen=false,noticeTimer,audioCtx=null,latest=null
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const showHints=()=>pref.hint||seen
let exposed=false
function trackHints(){
 if(!state||state.review)return
 const key=state.token+':'+state.version
 try{
  if(showHints())localStorage.setItem('sakura-exposed',key)
  exposed=showHints()||localStorage.getItem('sakura-exposed')===key
 }catch{exposed=exposed||showHints()}
}
function toast(t){
 clearTimeout(noticeTimer);$('toast').textContent=t;$('toast').classList.add('active')
 noticeTimer=setTimeout(()=>$('toast').classList.remove('active'),2600)
}
function sound(n=1){
 if(!pref.sound||!window.AudioContext)return
 try{
  audioCtx??=new AudioContext()
  if(audioCtx.state==='suspended')audioCtx.resume()
  const c=audioCtx
  for(let i=0;i<(n===2?3:2);i++){
    const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*(n===2?.11:.013)
    o.type=n===2?'sine':'triangle'
    o.frequency.setValueAtTime(n===2?[523,659,784][i]:[1430,920][i]*n,t)
    if(n!==2)o.frequency.exponentialRampToValueAtTime(245,t+.039)
    g.gain.setValueAtTime(n===2?.065:.085,t);g.gain.exponentialRampToValueAtTime(.0001,t+(n===2?.42:.062))
    o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.5)
  }
 }catch{}
}
function applyPref(){
 document.querySelector('[data-act="sound"]').innerHTML=ico(pref.sound?'sound':'mute')
 $('petals').hidden=!pref.petals
 try{localStorage.setItem(storeKey,JSON.stringify(pref))}catch{}
}
function saveRecord(record){
 const tx=indexedDB.open('sakura-games',1)
 tx.onupgradeneeded=()=>tx.result.createObjectStore('reviews',{keyPath:'key'})
 tx.onsuccess=()=>{
  const db=tx.result
  const write=db.transaction('reviews','readwrite')
  const st=write.objectStore('reviews')
  const get=st.get(record.key)
  get.onsuccess=()=>{if(!get.result)st.add(record)}
  write.oncomplete=()=>db.close()
  write.onerror=()=>toast('浏览器未能保存复盘，请下载牌谱。')
 }
 tx.onerror=()=>toast('浏览器无法存储复盘，请下载牌谱。')
}
function readRecords(){
 return new Promise((resolve,reject)=>{
  const tx=indexedDB.open('sakura-games',1)
  tx.onupgradeneeded=()=>tx.result.createObjectStore('reviews',{keyPath:'key'})
  tx.onerror=reject
  tx.onsuccess=()=>{
    const db=tx.result
    const read=db.transaction('reviews').objectStore('reviews').getAll()
    read.onsuccess=()=>{db.close();resolve(read.result.sort((a,b)=>b.time-a.time))}
    read.onerror=reject
  }
 })
}
let worker
function loadingStatus(message){
 const status=$('progress')
 if(!status)return
 status.textContent=message
 const ratio=String(message).match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*MB/)
 const bar=$('progressFill')
 if(ratio){
  bar.style.animation='none'
  bar.style.width=Math.max(1,Math.min(100,Number(ratio[1])*100/Number(ratio[2])))+'%'
 }else{
  bar.style.removeProperty('animation')
  bar.style.removeProperty('width')
 }
}
function api(path,data){
 return new Promise((resolve,reject)=>{
  if(!worker)worker=new Worker('./duel-worker.js',{type:'module',name:'Sakura Riichi'})
  worker.onmessage=({data:msg})=>{
   if(msg.status)return loadingStatus(msg.status)
   if(msg.warning)return toast(msg.warning)
   if(msg.error)reject(Error(msg.error))
   else resolve(msg.payload)
  }
  worker.onmessageerror=()=>reject(Error('message failed'))
  worker.onerror=e=>reject(Error(e.message||'AI worker failed'))
  worker.postMessage({path,...data})
 })
}
function render(){
 if(!state)return
 const v=state.view
 trackHints()
 $('board').innerHTML=boardHTML(v, !state.review)
 $('advice').innerHTML=coachHTML(v)
 $('footer').innerHTML=`<span><i class="miniDot">◆</i> 四人${modeNames[v.mode]}</span><span class="sep"></span><span>第 ${v.turn} 巡</span>${v.lesson?`<span class="sep"></span>${btn('lesson','中盘练习 '+ico('info'),'plain')}`:''} ${state.review?btn('result','本局复盘','plain'):''}${btn('help',ico('help')+' 新手指南','plain')}`
}
async function transition(path,data={}){
 if(busy)return
 busy=true
 $('board').classList.add('busy')
 const delay=state&&setTimeout(()=>{
   const box=document.createElement('div')
   box.className='waiting'
   box.textContent=path==='move'?'AI 正在思考…':'正在准备牌局…'
   $('board').append(box)
 },550)
 let result=false
 try{
  const payload=await api(path,{token:state?.token,version:state?.version,...data})
  clearTimeout(delay)
  if(path==='move'){
   $('advice').classList.add('thinking')
   for(const f of payload.frames){
    if(!pref.speed)break
    $('board').innerHTML=boardHTML(f,false)
    if(f.event.actor!==0)sound(.86)
    await sleep(pref.speed)
   }
  }
  state=payload;selected=null;seen=false;exposed=false
  if(state.review){
    latest={key:state.token+'-'+state.version,time:Date.now(),end:state.view,...state.review}
    try{saveRecord(latest)}catch{toast('本局复盘仅在当前页面可用')}
    result=true
  }
  render()
  $('advice').scrollTop=0
 }catch(e){
   if(e.message==='stale'){
     toast('另一个页面更新了牌局，正在同步进度。')
     setTimeout(()=>transition('state'),0)
     return
   }
   console.error(e)
   worker?.terminate()
   worker=null
   const problem=e.message==='checkpoint'?'无法恢复上一次的进度。可重试，或放弃本局重新开始。':'AI 加载或计算失败。请检查网络，并用新版 Safari、Chrome 或 Edge 重试。'
   $('board').innerHTML=`<div class="loading startup"><img src="art/sakura.svg" alt=""><p>${problem}</p><div class="readyError">${btn('retry','重新加载','btn pink')}${btn('new','新对局','btn outline')}</div></div>`
 }finally{
  clearTimeout(delay)
  $('board').classList.remove('busy')
  $('advice').classList.remove('thinking');busy=false
 }
 if(result){sound(2);openReview(latest)}
}
function play(id){
 if(busy||!state||state.review)return
 sound()
 transition('move',{id,assisted:exposed})
}
function pick(i){
 const a=state.view.actions.find(x=>x.type==='discard'&&x.index===i)
 if(!a)return
 if(pref.confirm&&selected!==i){
   selected=i;sound(.75);render();return
 }
 play(a.id)
}
async function boot(){
 document.querySelectorAll('[data-i]').forEach(e=>e.outerHTML=ico(e.dataset.i))
 $('ornaments').innerHTML=`<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1 74V26H10L25 11V1H76M6 54V36L36 6H54M6 6h8v8H6zM9 9 18 18"/></svg>`.repeat(4)
 $('petals').innerHTML=Array.from({length:22},(_,i)=>`<i style="left:${(i*17)%117}%;font-size:${7+i%7}px;animation-duration:${10+i%8}s;animation-delay:-${(i*9.68)%17}s"></i>`).join('')
 applyPref()
 if('serviceWorker' in navigator){
   const registration=navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
     .then(()=>navigator.serviceWorker.ready).catch(e=>console.warn('Cache unavailable',e))
   await Promise.race([registration,sleep(900)])
 }
 await transition('state')
 if(state && 'serviceWorker' in navigator)
   navigator.serviceWorker.ready.then(r=>r.active?.postMessage('warm')).catch(()=>{})
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return
 const {act,index,id}=b.dataset
 if(act==='sound'){pref.sound=!pref.sound;applyPref();sound();toast(pref.sound?'音效已开启':'音效已关闭');return}
 if(act==='full'){
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('此浏览器不支持全屏')}
  return
 }
 if(act==='table'||act==='close'){closeDialog();return}
 if(['guide','group','help','score'].includes(act))return handlePanel(act,b)
 if(busy){if(!state||!['discard','call'].includes(act))toast('牌局准备中…');return}
 if(act==='discard')pick(+index)
 else if(act==='call')play(+id)
 else if(act==='retry')location.reload()
 else if(act==='hint'||act==='reveal'){
   if(act==='hint'){pref.hint=!pref.hint;seen=false;applyPref()}else seen=true
   render()
 }else if(act==='begin'){
   closeDialog()
   await transition('new',{mode:b.dataset.mode,lesson:b.dataset.lesson==='yes'})
 }else if(act==='continue'){
   closeDialog(); await transition('next')
 }else handlePanel(act,b)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('dialog').open&&selected!==null){selected=null;render()}
 if(e.key==='Escape'&&$('dialog').open){e.preventDefault();closeDialog()}
 if(e.key==='Enter'&&!$('dialog').open&&selected!==null&&!busy&&!e.target.closest('button')){
   e.preventDefault();pick(selected)
 }
})
$('dialog').addEventListener('click',e=>{if(e.target===$('dialog'))closeDialog()})
boot()

