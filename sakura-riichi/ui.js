'use strict'
const $ = id=>document.getElementById(id)
const svgPaths={
  game:'M7 4h10a4 4 0 0 1 4 3.45l1.2 9a2.75 2.75 0 0 1-4.62 2.39L14.5 16h-5l-3.09 2.84a2.75 2.75 0 0 1-4.61-2.39l1.2-9A4 4 0 0 1 7 4ZM6 10h5M8.5 7.5v5M15 11h.1M18 8h.1',
  history:'M3.3 10a9 9 0 1 1 1.4 7.1M3 4v6h6M12 7v5l3.5 2',
  sound:'M11 4 5.8 8H2v8h3.8l5.2 4zM15 8q4 4 0 8M18 5q7 7 0 14',
  mute:'M11 4 5.8 8H2v8h3.8l5.2 4zM16 9l6 6m0-6-6 6',
  settings:'M9.5 3.5 10 2h4l.5 1.5 2.3 1.4 2-.3 2 3.5-1.2 1.6v4.5l1.2 1.6-2 3.5-2-.3-2.3 1.4L14 22h-4l-.5-1.6L7.2 19l-2 .3-2-3.5 1.2-1.6V9.7L3.2 8.1l2-3.5 2 .3zM15.7 12a3.7 3.7 0 1 1-7.4 0 3.7 3.7 0 0 1 7.4 0Z',
  full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  book:'M12 6C9.5 4 5 4 2 5v14c3-1.2 7-1 10 1 3-2 7-2.2 10-1V5c-3-1-7.5-1-10 1v14',
  add:'M12 4v16M4 12h16', x:'M5 5l14 14M19 5 5 19', next:'m9 5 7 7-7 7', prev:'m15 5-7 7 7 7',
  stars:'M10 3c1.3 6.7 2.3 7.7 9 9-6.7 1.3-7.7 2.3-9 9-1.3-6.7-2.3-7.7-9-9 6.7-1.3 7.7-2.3 9-9ZM19 1v6m-3-3h6M19 16v5m-2.5-2.5h5',
  chart:'M4 20h17M4 20V4M9 16v-5m5 5V6m5 10V9', eye:'M2 12q10-15 20 0-10 15-20 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5M12 7.5v.2',
  bulb:'M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8ZM10 21h4M12 17v-6',
  check:'m4 12 5 5L20 6', play:'M6 3 20 12 6 21Z', list:'M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .5-1 1.9M12 17v.2',
  hand:'M7.5 13V5.5a1.5 1.5 0 0 1 3 0V11 3.5a1.5 1.5 0 0 1 3 0V11 5a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7.5a6.5 6.5 0 0 1-6.5 6.4h-1Q8 22 6 19l-4-6q0-3 3-1l2.5 2.5Z'
}
const ico=(key)=>`<svg viewBox="0 0 24 24" class="icon" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${svgPaths[key]}"/></svg>`
const names=['你','小春','夜凛','枫铃'], winds='东南西北', numberCN='零一二三四五六七八九'
const modeNames={single:'单局',east:'东风战',half:'半庄战'}
const labels={chi:'吃',pon:'碰',daiminkan:'明杠',ankan:'暗杠',kakan:'加杠',ron:'荣和',tsumo:'自摸',riichi:'立直',pass:'跳过',kyushu:'九种九牌',discard:'切',dahai:'切',reach:'立直'}
const wind=(v,p)=>winds[(p-v.dealer+4)%4]
const roundName=v=>winds['ESWN'.indexOf(v.round)]+numberCN[v.kyoku]+'局'
const tileName=t=>!t?'':({E:'东风',S:'南风',W:'西风',N:'北风',P:'白板',F:'发财',C:'红中'})[t]||((t.endsWith('r')?'赤':'')+numberCN[t[0]]+({m:'万',p:'筒',s:'索'})[t[1]])
const tile=(t,extra='')=>`<span class="tile ${extra}" title="${tileName(t)}"><img src="tiles/${t}.svg" draggable="false" alt="${tileName(t)}"></span>`
const tiles=hand=>hand.map(t=>tile(t)).join('')
const backs=n=>`<span class="back"></span>`.repeat(n)
const fmt=n=>n.toLocaleString('en-US')
const signed=n=>(n>0?'+':'')+fmt(n)
const variant=t=>t?.replace('r','')
const stText=n=>n<0?'和牌形':n===0?'听牌':n+' 向听'
const usefulText=a=>Object.keys(a.useful).length+' 种 '+a.count+' 枚'
const actionText=a=>labels[a.type]+(a.type==='discard'?' '+tileName(a.tile):a.type==='chi'?' '+a.consumed.map(tileName).join('、'):['pon','daiminkan','ankan','kakan'].includes(a.type)?' '+tileName(a.tile||a.consumed[0]):'')
const btn=(act,label,cls='btn',attrs='')=>`<button class="${cls}" data-act="${act}" ${attrs}>${label}</button>`
const toggle=(key,on,label)=>btn(key,`<span></span>`,'toggle '+(on?'on':''),`role="switch" aria-label="${label}" aria-checked="${on}"`)
const dora=v=>`<button data-act="dora" class="dora" title="查看宝牌"><span>宝牌指示牌 ${ico('info')}</span><div class="row">${tiles(v.dora)}${backs(5-v.dora.length)}</div></button>`
const avatar=i=>`<span class="avatar a${i}"></span>`
function player(v,i){
 const active=v.current===i||(!i&&v.actions.length)
 return `<div class="player seat${i} ${active?'turn':''}"><div class="portrait">${avatar(i)}<em>${wind(v,i)}</em></div><div class="tag"><strong>${names[i]}${i?'<small>AI</small>':''}</strong><b>${fmt(v.scores[i])}</b></div>${v.riichi[i]?'<span class="reach">立直</span>':''}</div>`
}
function compass(v){
 return `<div class="dial"><div class="bezel"></div>${[0,1,2,3].map(p=>`<span class="comp${p} ${(v.actions.length?0:v.current)===p?'lit':''}">${wind(v,p)}</span>`).join('')}<div class="dialFace"><strong>${roundName(v)}</strong><span>余 <b>${v.remaining}</b> 枚</span><div class="counters"><i title="本场棒"></i>${v.honba}<i title="立直棒"></i>${v.sticks}</div></div></div>`
}
function otherHand(v,p){
 const standing='<span class="back"><i></i></span>'.repeat(v.counts[p])
 return `<div class="rack rack${p}"><div class="hiddenHand h${p}" aria-hidden="true">${standing}</div>${openGroup(v,p)}</div>`
}
function openGroup(v,p){
 return `<div class="meld m${p}">${v.melds[p].map(m=>{
   let tt=[...m.tiles]
   if(m.type==='ankan'){
     const mid=tt.sort((a,b)=>b.length-a.length).slice(0,2)
     return `<div class="group" title="暗杠">${backs(1)}${tiles(mid)}${backs(1)}</div>`
   }
   const r=(p-m.from+4)%4,j=r===1?0:r===2?1:tt.length-1
   tt.splice(tt.indexOf(m.tile),1);tt.splice(j,0,m.tile)
   return `<div class="group" title="${labels[m.type]} · ${names[m.from]}">${tt.map((t,k)=>tile(t,k===j?'side':'')).join('')}</div>`
 }).join('')}</div>`
}
function river(v,p){
 const river=v.rivers[p].filter(d=>!d.called)
 const rowCount=Math.min(3,Math.ceil(river.length/6))
 const items=Array.from({length:rowCount},(_,i)=>`<div class="pile">${river.slice(i*6,i===2?undefined:i*6+6).map((d,k)=>{
   const flash=v.event?.type==='dahai'&&v.event.actor===p&&i*6+k===river.length-1
   const focus=v.source?.type==='dahai'&&v.source.actor===p&&i*6+k===river.length-1
   return `<span class="drop ${flash?'flash':''} ${focus?'focusDrop':''}" title="${d.tsumogiri?'摸切':'手切'}">${tile(d.tile,(d.riichi?'side ':'')+(pref.shade&&d.tsumogiri?'shade':''))}</span>`
 }).join('')}</div>`)
 return `<div class="river r${p} ${river.length>18?'long':''}">${items.join('')}</div>`
}
function myHand(v,interactive){
 const pick=interactive&&showHints()?v.choices[planFor(v).pick]:null
 const cards=v.hand.map((t,i)=>{
   const a=v.actions.find(x=>x.index===i&&x.type==='discard')
   const drawn=!!v.drawn&&i===v.hand.length-1
   const hint=pick?.type==='discard'&&pick.index===i
   const chosen=interactive&&selected===i
   return `<button aria-label="${a?'打出':''}${tileName(t)}${drawn?'，摸牌':''}${hint?'，教练推荐':''}" data-act="discard" data-index="${i}" class="card ${hint?'suggested':''} ${drawn?'drawn':''} ${chosen?'selected':''} ${!a&&v.declaring?'forbidden':''}" ${!interactive||!a?'disabled':''}>${hint?'<span class="arrow"></span>':''}${tile(t)}</button>`
 }).join('')
 return `<div class="yourHand">${cards}${openGroup(v,0)}</div>`
}
function actionButtons(v){
 const opts=v.choices.filter(a=>a.type!=='discard').sort((a,b)=>a.id-b.id)
 if(!opts.length)return ''
 return `<div class="calls">${opts.sort((a,b)=>(b.type==='pass')-(a.type==='pass')).map(a=>btn('call',(a.type==='chi'||a.type.includes('kan')||a.type==='pon'?`<span class="tiny">${tiles(a.consumed)}</span>`:'')+labels[a.type],`btn ${a.type==='pass'?'ghost':'pink'} ${showHints()&&a.id===v.choices[planFor(v).pick].id?'topChoice':''}`,`data-id="${a.id}"`)).join('')}</div>`
}
function boardHTML(v,interact=true){
 // Some software renderers accept perspective() but paint an affine skew.
 // Measure convergence once and use a symmetric oblique projection there.
 if(boardHTML.affine===undefined){
   const probe=document.createElement('div')
   probe.style.cssText='position:fixed;left:0;top:0;width:100px;height:100px;visibility:hidden;transform:perspective(125px) rotateX(35deg);transform-style:preserve-3d'
   probe.innerHTML='<i style="display:block;height:1px"></i><i style="display:block;margin-top:98px;height:1px"></i>'
   document.body.append(probe)
   boardHTML.affine=probe.lastChild.getBoundingClientRect().width < probe.firstChild.getBoundingClientRect().width*1.25
   probe.remove()
 }
 const message=v.event?names[v.event.actor]+' · '+labels[v.event.type]+(v.event.type==='dahai'?' '+tileName(v.event.pai):''):!interact?'':v.declaring?'请选择立直宣言牌':v.actions.some(a=>a.type==='discard')?(pref.confirm&&selected!==null?'再次点击确认出牌':'轮到你出牌'):'请选择操作'
 const big=Math.max(...v.rivers.map(r=>r.length))>12
 const last=v.source?names[v.source.actor]+labels[v.source.type]+tileName(v.source.tile):''
 return `<div class="layout ${big?'late':''} ${boardHTML.affine?'affine':''}">
 <div class="playPlane"><div class="mat" aria-hidden="true"></div>${[1,2,3].map(p=>otherHand(v,p)).join('')}${[0,1,2,3].map(p=>river(v,p)).join('')}${compass(v)}</div>
 ${dora(v)}${[0,1,2,3].map(p=>player(v,p)).join('')}
 <div class="prompt">${v.furiten?'<span class="warning">振听</span>':''}${message||last?`<span>${last||message}</span>`:''}</div>
 ${interact?actionButtons(v):''}${myHand(v,interact)}</div>`
}
function describe(v,a){
 if(!a)return ''
 const options=v.choices
 if(a.type!=='discard'){
   const rec={pass:v.actions.some(x=>x.type==='ron')?'放弃荣和会进入振听。立直后放过和牌，本局将只能自摸。':v.melds[0].every(m=>m.type==='ankan')?'这次先不鸣牌，保留门前清，之后听牌还有机会立直。':'先不鸣牌。保留现有搭子，等下次摸牌再选择进攻方向。',chi:'用手里的两张牌和上家的舍牌组成顺子。吃牌后无法立直，要确认还有其他役。',pon:'碰出刻子加快成牌。碰牌后无法立直，先检查役牌、断幺九等和牌条件。',riichi:'门清听牌，可以押 1,000 点立直。下一步只会亮出能保持听牌的舍牌。',tsumo:'你摸到了和牌张。选择自摸，由另外三家分别支付点数。',ron:'对手打出了你的和牌张。选择荣和，由放铳者支付点数。',kyushu:'起手至少有九种幺九牌，且符合中途流局条件。可选择结束本局。',ankan:'暗杠本身不破坏门清，会增加宝牌指示牌，并从岭上补摸一张。',kakan:'把明刻补成杠，留意其他人有机会抢杠。',daiminkan:'明杠后从岭上补摸，同时也会让全桌多一张宝牌指示牌。'}
   return rec[a.type]
 }
 const tileId=variant(a.tile), hand=v.hand.map(variant), t=tileName(a.tile)
 const rest=hand.slice();rest.splice(a.index,1)
 const reach=[1,2,3].filter(p=>v.riichi[p]),safe=a.safe.filter(p=>v.riichi[p])
 const single=!rest.includes(tileId)
 const loose=single&&!rest.some(k=>k[1]&&k[1]===tileId[1]&&Math.abs(+k[0]-Number(tileId[0]))<=2)
 const bestSpeed=Math.min(...options.filter(c=>c.type==='discard').map(c=>c.shanten))
 const back=a.shanten>bestSpeed
 const compare=options.find(c=>c.type==='discard'&&c.shanten===a.shanten&&c.count<a.count)
 if(a.furiten)return '切后会振听，整组听牌都无法荣和。可以自摸，或在未立直时调整听牌。'
 if(safe.length)return `${t}是${safe.map(i=>names[i]).join('、')}的现物，对其不会放铳。${back?'牺牲一点牌效，换取防守。':'还要留意其他家的进攻。'}`
 if(reach.length&&!safe.length)return `${reach.map(i=>names[i]).join('、')}已立直，${t}没出现在其牌河里。${a.shanten===0?'切后可以听牌，但有放铳风险。':'比较手中的现物，再决定是否继续进攻。'}`
 if(back)return `这手会退到${a.shanten}向听。也可对比不退向听的切法，权衡牌值和防守。`
 if(a.shanten===0)return `切后听${a.waits.map(tileName).slice(0,4).join('、')}${a.waits.length>4?'等':''}。${v.declaring?'这张将成为立直宣言牌。':'若不立直，记得确认有役才能荣和。'}`
 const honors=['P','F','C',v.round,'ESWN'[(4-v.dealer)%4]]
 if(loose&&tileId.length===1){
  if(a.dora)return `${t}既是孤张也是宝牌。切掉它能腾出位置，但也放弃了加番机会。`
  if(honors.includes(tileId))return `${t}是单张役牌。留到成刻可以加番，切掉则能腾出位置发展数牌。`
  return `${t}是孤张字牌，不能组成顺子。切掉它可以留下更容易成组的数牌。`
 }
 if(loose)return `${t}是孤张，附近没有能搭配的数牌。切掉它能保留已有的搭子。${a.dora?'但它也是宝牌。':''}`
 if(compare)return `与打${tileName(compare.tile)}相比，向听数相同，但多保留了 ${a.count-compare.count} 枚可进张的牌。`
 if(a.dora)return '这张是宝牌。先比较保留它的进张，再决定是否用牌值换取速度。'
 const s=options.filter(x=>x.type==='discard'&&x.shanten===a.shanten)
 if(a.count===Math.max(...s.map(x=>x.count)))return `同为${stText(a.shanten)}的切法里，这手进张最多。接下来可以留意${Object.keys(a.useful).slice(0,3).map(tileName).join('、')||'改良牌'}。`
 return '同向听下，进张多往往更快。也要比较好形、宝牌和打点，再决定保留哪些搭子。'
}
function optionRows(v){
 return v.choices.slice(0,3).map((a,i)=>btn('analysis',`${a.tile?tile(a.tile):'<span class="blank">'+labels[a.type][0]+'</span>'}<span>${a.type==='discard'?tileName(a.tile):a.type==='chi'?('吃 '+a.consumed.map(t=>t[0]).join('')):labels[a.type]}</span><div class="meter"><i style="width:${a.pref}%"></i></div><b>${percent(a)}</b>`,'option',`data-index="${i}"`)).join('')
}
function percent(a){return a.pref<.05?'<0.1%':a.pref.toFixed(1)+'%'}

function coachHTML(v){
 const s=v.choices.length?planFor(v):null,a=s&&v.choices[s.pick],d=a?.type==='discard'
 let top=`<div class="coachLine">${ico('bulb')}<strong>实时提示</strong>${toggle('hint',pref.hint,'自动显示实时提示')}</div>`
 if(!a)return top+`<div class="coachOff">本局已结束${btn('result','查看本局复盘','btn pink')}</div>`
 if(!showHints())return top+`<div class="coachOff">${ico('eye')}<h3>先试着自己判断</h3><p>${v.turn>6?'先看看对手的牌河，再想想哪张牌可以安全打出。':'看看哪些牌已经成组，再找找单独留下的字牌或数牌。'}</p>${btn('reveal','查看本巡提示','btn outline')}</div>`
 return top.replace('</strong>',`</strong>${stance(s)}`)+`<div class="recommend">
  ${d?tile(a.tile):`<span class="actionSymbol">${labels[a.type][0]}</span>`}
  <div><h2>${d?(s.pick?'攻守建议':'推荐打出'):'推荐操作'} <b>${d?tileName(a.tile):labels[a.type]}</b></h2>
  <div class="stats">${d?`<span>${stText(a.shanten)}</span><span>进张 ${usefulText(a)}</span>`:actionText(a)}</div></div>
  </div><div class="why">${d?s.summary:describe(v,a)}</div>
  <div id="danger">${dangerStrip(v,focusIndex(v))}</div>
  <div class="preferences"><div class="coachLine">${ico('chart')}<strong>模型偏好</strong>${btn('score',ico('info'),'plain','title="偏好如何计算" aria-label="偏好如何计算"')}</div>
  <div class="options">${optionRows(v)}</div></div>
  ${btn('analysis','查看攻守与进张'+ico('next'),'btn detail',`data-index="${focusIndex(v)}"`)}`
}

