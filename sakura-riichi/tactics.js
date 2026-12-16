// SPDX-License-Identifier: AGPL-3.0-or-later
'use strict'
// These functions see the acting player's view only. No review or wall is passed to the strategy.
const positions=['自己','下家','对家','上家']
const plans=new WeakMap()
function planFor(v) {
 if(!plans.has(v))plans.set(v,riichiStrategy(v))
 return plans.get(v)
}
const stance=s=>`<span class="stance ${s.mode}">${s.label}</span>`
const signal=(label,prefix='')=>`<b class="signal" data-risk="${label}">${prefix}${label}</b>`
const seatTag=p=>`<span class="seatTag">${avatar(p)}${positions[p]}</span>`
function focusIndex(v,index=selected) {
 const i=index===null?-1:v.choices.findIndex(x=>x.type==='discard'&&x.tile===v.hand[index])
 return i<0?planFor(v).pick:i
}
function dangerStrip(v,i) {
 const s=planFor(v),row=s.rows[i],a=v.choices[i]
 return btn('analysis',`<span class="riskTitle">${row?'打'+tileName(a.tile)+' · 放铳风险':'三家进攻压力'}${ico('next')}</span>
 <span class="riskLine">${(row?.details||s.opponents).map(({p,label})=>`<span>${positions[p]} ${signal(label)}</span>`).join('')}</span>`,'riskStrip',`data-index="${i}"`)
}
// Hover or focus on a discard previews the risk to each seat. A touch selection persists via render().
function previewRisk(e){
 if(!e.target.closest('.card')||!$('danger')||busy||!showHints()||!state||state.review||e.pointerType==='touch')return
 const v=state.view,leaving=e.type==='pointerout'||e.type==='focusout'
 const index=focusIndex(v,leaving?selected:Number(e.target.closest('.card').dataset.index))
 $('danger').innerHTML=dangerStrip(v,index)
 const more=$('advice').querySelector('.detail')
 if(more)more.dataset.index=index
}
for(const type of ['focusin','focusout','pointerover','pointerout'])$('board').addEventListener(type,previewRisk)

function routes(v,i,act) {
 const s=planFor(v)
 const groups=new Map()
 for(const [k,title] of [[s.pick,'建议'],[s.speed,'最快'],[s.defense,'避险'],[0,'模型']]){
  if(k<0||!v.choices[k])continue
  groups.set(k,[...(groups.get(k)||[]),title])
 }
 return `<div class="routes">${Array.from(groups,([k,terms])=>{
   const a=v.choices[k]
   return btn(act,`<span>${terms.join(' · ')}</span><b>${actionText(a)}</b>`,'route'+(i===k?' on':''),`data-index="${k}" aria-pressed="${i===k}"`)
 }).join('')}</div>`
}
function situation(v,i,act) {
 const s=planFor(v)
 return `<div class="playPlan"><div>${stance(s)}<b>${actionText(v.choices[s.pick])}</b>${s.pick?`<small>模型首选　${actionText(v.choices[0])}</small>`:''}</div>
 <p>${s.reason}</p>${s.scoreNote?`<p class="sub">${s.scoreNote}</p>`:''}</div>${routes(v,i,act)}`
}
function riskBreakdown(v,i) {
 const s=planFor(v),row=s.rows[i]
 return `<div class="riskGrid">${s.opponents.map(({p,label,read,reason},k)=>{
   const detail=row?.details[k]
   return `<div class="opponent">
    <div>${seatTag(p)}<span>${names[p]} · ${wind(v,p)}</span>${signal(label,'压力')}</div>
    <p>${read}</p>${reason&&read!==reason?`<p class="sub">${reason}</p>`:''}
    ${detail?`<div class="versus"><span>打${tileName(v.choices[i].tile)}</span>${signal(detail.label,detail.label==='现物'?'':'风险')}</div><p>${detail.reason}</p>`:''}
   </div>`
 }).join('')}</div>`
}
function analysisBody(v,i){
 const s=planFor(v),a=v.choices[i],multiple=s.rows.some(Boolean)
 return `<div class="metaRound">${titleRound(v)}　 第 ${v.turn} 巡 · 余 ${v.remaining} 枚</div>
 ${situation(v,i,'selectAnalysis')}
 ${multiple?`<div class="pickRow">${tileChoices(v,i,'selectAnalysis')}</div>`:''}
 <div id="metrics">${metrics(v,a)}</div>
 ${riskBreakdown(v,i)}
 <p class="sub">压力反映对手的进攻迹象。放铳风险还取决于你打出的牌。两者都只用可见信息估计，低风险仍有可能放铳。有效牌枚数包含其他人手中及王牌里的未见张。</p>
 <h3>全部选择</h3>
 <div class="matrix tacticsMatrix">
 <div class="th"><span>选择</span><span>切后</span><span>有效牌</span><span>下家</span><span>对家</span><span>上家</span><span>偏好 / Q</span></div>
 ${v.choices.map((x,k)=>btn('selectAnalysis',`<span>${x.type==='discard'?tile(x.tile):actionText(x)}</span><span>${x.useful?stText(x.shanten):'—'}</span><span>${x.useful?Object.keys(x.useful).length+'种'+x.count+'枚':'—'}</span>${s.rows[k]?.details.map(t=>signal(t.label)).join('')||'<span>—</span>'.repeat(3)}<b>${percent(x)}<small>${x.q.toFixed(3)}</small></b>`,'tr '+(k===i?'on':''),`data-index="${k}" aria-label="${actionText(x)}"`)).join('')}</div>
 <p class="sub">${actionText(a)} 的 Q 值为 ${a.q.toFixed(3)}。${scoreNote} 教练会结合三家的放铳风险调整切牌建议，原始模型排序保持不变。</p>`
}
function tileChoices(v,i,act,showAll=false){
 return v.choices.map((a,k)=>({a,k})).filter(({a})=>showAll||a.type==='discard')
  .sort((x,y)=>(x.a.index??100)-(y.a.index??100))
  .map(({a,k})=>btn(act,a.type==='discard'?tile(a.tile):actionText(a),'tileChoice'+(k===i?' on':''),`data-index="${k}" aria-label="${actionText(a)}" aria-pressed="${k===i}"`)).join('')
}

// Only completed hands have the unmasked event stream needed below.
const replays=new WeakMap()
function fullHand(r) {
 if(!replays.has(r)){
   const result=import('./review-hands.js').then(m=>m.analyzeReview(r)).catch(err=>{
    console.warn('Review unavailable',err)
    replays.delete(r)
    return null
   })
   replays.set(r,result)
 }
 return replays.get(r)
}
const pendingHands='<p class="sub">正在按牌谱还原三家手牌…</p>'
const unavailableHands='<p class="sub">暂时无法还原完整手牌。这里仅展示当时的公开信息。</p>'
const who=ps=>ps.map(p=>positions[p]).join('、')
function handEvidence(v,info,k) {
 const a=v.choices[k],s=planFor(v)
 if(!info)return unavailableHands
 const hits=a.type==='discard'?info.hits?.[a.tile]:null
 let verdict=''
 if(info.exact&&hits)verdict=`<p class="verdict ${hits.length?'exposed':''}">当时打${tileName(a.tile)}，${hits.length===3?'三家都能荣和，若同时和牌则流局':hits.length?who(hits)+'可荣和':'三家均不能荣和'}。</p>`
 return `<div class="evidence">
 <div class="evidenceHead"><strong>三家实牌</strong><span>第 ${v.turn} 巡 · 决策前</span></div>
 ${verdict}
 ${[1,2,3].map(p=>{
   const seat=info.seats[p],row=s.rows[k],risk=row?.details[p-1]
   if(!seat)return ''
   const waits=seat.waits||[],ron=seat.ronWaits||[],can=info.exact&&hits?.includes(p)
   const read=s.opponents[p-1]
   return `<div class="revealed ${can?'couldRon':''}"><div class="opHead">${seatTag(p)}　${names[p]}<small>${seat.riichi?'立直 · ':''}${stText(seat.shanten)}</small></div>
    <div class="actualHand">${tiles(seat.hand)}${v.melds[p].map(m=>`<span>${tiles(m.tiles)}</span>`).join('')}</div>
    ${waits.length?`<div class="waitBlock"><span>牌形听</span>${waits.map(t=>tile(t,can&&variant(t)===variant(a.tile)?'winTile':'')).join('')}</div>
     ${info.exact?`<p>${seat.furiten?(seat.furitenReason||'振听')+'，不能荣和':(ron.length?'可荣和　'+ron.map(tileName).join('、'):'当前不能荣和')+(seat.noYaku?.length?'　无役　'+seat.noYaku.map(tileName).join('、'):'')}</p>`:''}`:''}
    <p class="sub">${risk?signal(risk.label,risk.label==='现物'?'':'风险')+'　':signal(read.label,'压力')+'　'}${risk?.reason||read.read}</p>
   </div>`
 }).join('')}
 <p class="sub">${info.exact?'牌形听牌还要检查役和振听。能荣和也可以选择跳过。':'仅显示牌形听牌，能否荣和还取决于役和振听。'}上方的攻守建议只依据当时能看到的牌。</p></div>`
}
function replayPlan(d,k=d.rank){
 const v=d.view,a=v.choices[k],s=planFor(v),row=s.rows[k]
 return `<section id="reviewPlan">
 ${situation(v,k,'inspectChoice')}
 <p class="sub">${s.rows.some(Boolean)?'点选手牌，对照三家的实牌和当时的放铳风险。':'对照三家的实牌，回看这次选择。'}</p>
 <div class="pickRow">${tileChoices(v,k,'inspectChoice',true)}</div>
 <div class="inspectTitle"><strong>${actionText(a)}</strong>${row?`<span>${stText(a.shanten)} · ${usefulText(a)}</span>${signal(row.label,row.label==='现物'?'':'风险')}`:''}</div>
 <div id="handEvidence">${pendingHands}</div>
 <details><summary>当时的判断依据${ico('next')}</summary>${riskBreakdown(v,k)}${metrics(v,a)}</details></section>`
}
function fillHands(r,i,k) {
 const target=$('handEvidence')
 if(!target)return
 fullHand(r).then(rows=>{
  if(!target.isConnected||guess)return
  const info=rows?.[i],v=r.decisions[i].view,a=v.choices[k]
  target.innerHTML=handEvidence(v,info,k)
  if(!info)return
  for(const p of [1,2,3]){
    const rack=dialog.querySelector('.replay .h'+p)
    if(!rack)continue
    rack.classList.add('faceUp')
    rack.innerHTML=tiles(info.seats[p].hand)
    rack.removeAttribute('aria-hidden')
    rack.setAttribute('aria-label',positions[p]+'手牌')
    dialog.querySelector('.seat'+p)?.classList.toggle('canRon',Boolean(info.exact&&a.type==='discard'&&info.hits[a.tile]?.includes(p)))
  }
  dialog.querySelectorAll('.replay .card').forEach(card=>card.classList.toggle('inspectCard',a.type==='discard'&&Number(card.dataset.index)===a.index))
 })
}
function inspectChoice(k){
 const d=record.decisions[stepNo]
 if(guess||!$('reviewPlan'))return
 $('reviewPlan').outerHTML=replayPlan(d,k)
 fillHands(record,stepNo,k)
}

// Aggregate from decision snapshots, never the final hands. Calls that offered no
// discard and forced turns are intentionally omitted from the push/fold totals.
function turningPoints(r,truth) {
 const turns=[]
 for(const [i,d] of r.decisions.entries()){
  const v=d.view,a=v.choices[d.rank]
  if(a.type!=='discard')continue
  const s=planFor(v),info=truth?.[i],row=s.rows[d.rank]
  const hit=info?.exact&&info.hits[a.tile]||[]
  const others=info?.exact?[1,2,3].filter(p=>info.seats[p].shanten===0):[]
  const danger=info?.exact?Object.keys(info.hits).filter(t=>info.hits[t].length):[]
  const threats=s.opponents.filter(x=>x.label==='高').map(x=>x.p)
  const prev=turns.at(-1)
  const newThreat=threats.filter(p=>!prev?.threats.includes(p))
  const switchMode=prev&&s.mode!==prev.s.mode
  const label=hit.length?who(hit)+'可荣和':danger.length?'避开'+danger.length+'种铳牌':newThreat.length?who(newThreat)+'压力高':
    switchMode?'转为'+s.label:others.length?who(others)+'已听':a.shanten===0?'进入听牌':stText(a.shanten)
  const weight=hit.length?100:danger.length?50:0
  const priority=weight+(newThreat.length?18:0)+(switchMode?12:0)+(row.label==='高'?10:0)+(a.shanten===0?6:0)+
    (s.pick!==d.rank?5:0)+Math.min(4,gapOf(d))
  turns.push({i,d,v,a,s,row,threats,others,hit,danger,label,priority})
 }
 return turns
}
function mostCritical(turns){
 return turns.slice().sort((a,b)=>b.priority-a.priority)[0]
}
function recapTimeline(r,truth) {
 const turns=turningPoints(r,truth)
 if(!turns.length)return ''
 const peak=mostCritical(turns)
 const perSeat=[1,2,3].map(p=>{
   const first=turns.find(t=>t.others.includes(p))
   const danger=turns.filter(t=>truth?.[t.i]?.seats[p].ron.length).length
   const tier=turns.map(t=>t.s.opponents[p-1]).sort((a,b)=>b.level-a.level)[0]
   return `<div>${seatTag(p)}<span>${truth?first?'第 '+first.v.turn+' 巡已听':'未见听牌':'最高压力'+tier.label}</span>${truth?`<small>${danger?'有 '+danger+' 次可打铳牌':'手中无铳牌'}</small>`:''}</div>`
 }).join('')
 const alt=peak.v.choices[peak.s.defense]
 const comment=peak.hit.length?`你打出${tileName(peak.a.tile)}时，${who(peak.hit)}可以荣和。`:
   peak.danger.length?`你打出了${tileName(peak.a.tile)}，避开了${peak.danger.map(tileName).join('、')}。`:
   `${peak.s.summary}`
 const backup=alt&&peak.s.defense!==peak.d.rank?`当时若优先避险，可比较打${tileName(alt.tile)}后的${stText(alt.shanten)}和 ${alt.count} 枚进张。`:''
 return `<section class="recap"><div class="recapTitle"><h3>攻守变化</h3>${['push','balance','fold'].map((m,i)=>`<span class="key ${m}">${['攻','衡','守'][i]} ${turns.filter(x=>x.s.mode===m).length}</span>`).join('')}</div>
 <div class="turnStrip">${turns.map(t=>btn('step',`<span>${t.v.turn}</span>${tile(t.a.tile)}<i></i>`,'turn '+t.s.mode+(t===peak?' peak':''),`data-index="${t.i}" title="第 ${t.v.turn} 巡 · ${t.s.label} · ${t.label}" aria-label="第 ${t.v.turn} 巡 ${t.s.label} ${t.label}"`)).join('')}</div>
 <div class="reading">${perSeat}</div>
 ${btn('step',`<div><b>第 ${peak.v.turn} 巡 · ${peak.label}</b><p>${comment}${backup}</p></div>${ico('next')}`,'peakNote',`data-index="${peak.i}"`)}
 <p class="sub">色条是各巡的攻守建议，点牌可回看。${truth?'仅统计你主动打牌前的时点。铳牌指当时打出可被荣和的候选牌。':'实牌核对暂不可用。'}</p></section>`
}
const sameMatch=(x,r)=>x.key.replace(/-\d+$/,'')===r.key.replace(/-\d+$/,'')
let matchRows=[]
function renderRecap(r) {
 const target=$('recapHere'),link=$('matchLink')
 if(!target)return
 fullHand(r).then(data=>{if(target.isConnected)target.innerHTML=recapTimeline(r,data)})
 matchRows=[r]
 if(!link||r.end.mode==='single')return
 readRecords().then(rows=>{
   if(!link.isConnected)return
   const group=rows.filter(x=>x.key!==r.key&&sameMatch(x,r))
   if(!group.length)return
   matchRows=group.concat(r).sort((a,b)=>Number(a.key.split('-').at(-1))-Number(b.key.split('-').at(-1)))
   link.innerHTML=btn('match',`整场复盘 · ${matchRows.length} 局 ${ico('next')}`,'chip on')
 }).catch(()=>{})
}
async function matchReview(){
 const rows=matchRows.slice(),r=rows.at(-1),z=r.result
 const totals=names.map((n,p)=>rows.reduce((sum,x)=>sum+x.result.deltas[p],0))
 modal('整场复盘',`<div class="resultHeading"><span>${modeNames[r.end.mode]} · 已完成 ${rows.length} 局</span><b class="${totals[0]>=0?'good':'loss'}">${signed(totals[0])} 点</b></div>
 <div class="scores">${names.map((n,p)=>`<div>${avatar(p)}<span>${n}</span><strong>${fmt(z.scores[p])}</strong><small class="${totals[p]>=0?'good':'loss'}">${signed(totals[p])}</small></div>`).join('')}</div>
 <div id="across">${pendingHands}</div>`,'large',actionsFooter(btn('openReview','返回本局','btn pink')))
 const target=$('across')
 const all=[]
 for(const hand of rows){
   const truth=await fullHand(hand)
   if(!target.isConnected)return
   all.push({turns:turningPoints(hand,truth),truth})
 }
 const turns=all.flatMap(x=>x.turns)
 const lines=rows.map((hand,i)=>{
   const t=mostCritical(all[i].turns),change=hand.result.deltas[0]
   return `<div class="gameRow">${btn('matchHand',`<div><b>${titleRound(hand.end)}</b>　${summary(hand)}</div><b class="${change>=0?'good':'loss'}">${signed(change)}</b>${ico('next')}`,'reviewRow',`data-index="${i}"`)}
   ${t?btn('matchStep',`${stance(t.s)} 第 ${t.v.turn} 巡 · ${t.label} ${ico('next')}`,'plain',`data-index="${i}" data-step="${t.i}"`):''}</div>`
 }).join('')
 target.innerHTML=`<div class="summaryStats">${['push','balance','fold'].map((m,i)=>`<span>建议${['进攻','兼顾','防守'][i]}<b>${turns.filter(t=>t.s.mode===m).length} 次</b></span>`).join('')}</div>
 <h3>三家威胁</h3>
 ${[1,2,3].map(p=>{
  const opp=turns.filter(t=>t.others.includes(p)).length
  const risk=all.reduce((n,x)=>n+x.turns.filter(t=>x.truth?.[t.i]?.seats[p].ron.length).length,0)
  const deal=rows.filter(x=>x.result.wins.some(w=>w.winner===p&&w.target===0)).length
  return `<div class="opponentStat">${seatTag(p)}<span>已听 ${opp} 次</span><span>手中有铳牌 ${risk} 次</span><span>放铳 ${deal} 局</span></div>`
 }).join('')}
 <p class="sub">按你每次主动出牌前的实牌统计，同一家连续听牌会计入多次。放铳按最终结算统计。${all.some(x=>!x.truth)?'部分牌谱未能还原，未计入听牌和铳牌次数。':''}</p>
 <h3>逐局回看</h3>${lines}`
}
