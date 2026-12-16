'use strict'
const guideTerms = ['全部','一番','二番','三番','六番','役满','满贯','宝牌']
const dialog=$('dialog')
let historyRows=[],record=null,stepNo=0,guess=false,guideGroup='全部'
const actionsFooter=(...items)=>`<div class="modalFooter">${items.join('')}</div>`
const headText=(s)=>`<h3>${s}</h3>`
const line=(a,b)=>`<div class="line"><span>${a}</span>${b}</div>`
const hint=(s)=>`<div class="tip">${ico('bulb')}<p>${s}</p></div>`
const titleRound=v=>roundName(v)+' · '+v.honba+' 本场'
const scoreNote='AI 偏好将当前各个可选动作的 Q 值做 Softmax 归一化，温度为 1。数值反映模型在本巡的相对倾向，不能当作胜率或和牌概率。'
function modal(title,html,size='',actions=''){
 dialog.className=size
 dialog.innerHTML=`<article><div class="modalTitle"><h2 id="dialogTitle">${title}</h2>${btn('close',ico('x'),'iconbtn','aria-label="关闭" autofocus')}</div><div class="content">${html}</div>${actions}</article>`
 if(!dialog.open)dialog.showModal()
 dialog.querySelector('.content').scrollTop=0
}
function closeDialog(){dialog.close();dialog.innerHTML=''}
function newGame(){
 modal('新对局',`<p class="sub">与三位 Mortal-S42 对手练习立直麻将。选择赛制后，从东一局起手开始。</p>
 <div class="selections">${[['single','单局练习','打一局即结算，适合练习牌效和鸣牌。','一'],['east','四人东风战','从东一局开始，练习连庄与点数管理。','东'],['half','四人半庄战','东场与南场，适合练习整场攻守和顺位。','南']].map(([key,note,s,t])=>btn('begin',`<em>${t}</em><div><b>${note}</b><p>${s}</p></div>${ico('next')}`,'selectGame',`data-mode="${key}"`)).join('')}</div>
 ${line('自动显示教练提示',toggle('setupHint',pref.hint,'自动显示教练提示'))}
 <p class="sub">${state&&!state.review?'开启新对局会替换当前未完成的对局。':''}已完成的复盘会保留在当前浏览器。</p>`,'',actionsFooter(btn('begin','重练中盘例题','btn outline','data-mode="east" data-lesson="yes"')))
}
function settings(){
 modal('对局设置',`${[['auto','自动显示教练提示',pref.hint],['confirm','点击两次确认打牌',pref.confirm],['shade','调暗摸切的舍牌',pref.shade],['petals','背景落樱',pref.petals]].map(([k,t,a])=>line(t,toggle(k,a,t))).join('')}
 ${line('对手出牌速度',`<div class="filters">${[[500,'慢速'],[260,'正常'],[90,'快速'],[0,'瞬间']].map(([x,s])=>btn('speed',s,'chip '+(pref.speed===x?'on':''),`data-speed="${x}"`)).join('')}</div>`)}
 <p class="sub">规则采用 RiichiEnv 的天凤四人赤牌预设，含三张赤五。AI 对手和教练使用 Mortal-S42，各自只使用自己能看到的信息。</p>
 <p class="sub">模型在这台设备上运行。进度和牌谱保存在当前浏览器，清理网站数据会移除存档。</p>
 <a class="sourceLink" href="https://github.com/XiaoyanHe0713/XiaoyanHe0713.github.io/tree/main/sakura-riichi" target="_blank" rel="noopener">下载源码与查看许可 ↗</a>`,'',actionsFooter(btn('score','关于模型','btn ghost'),btn('close','完成','btn pink')))
}
function guide(){
 modal('役种图鉴',`<div class="filters">${guideTerms.map(g=>btn('group',g,'chip '+(guideGroup===g?'on':''),`data-g="${g}"`)).join('')}</div><div class="searchline"><input id="search" placeholder="搜索役种、牌形或条件" aria-label="搜索役种"><span class="sub" id="total"></span></div><div id="yaku"></div>`,'large')
 $('search').oninput=filterGuide;filterGuide()
}
function filterGuide(){
 const s=$('search').value.trim()
 const rows=window.YAKU.filter(y=>(guideGroup==='全部'||guideGroup===y.category)&&[y.name,y.han,y.open,y.desc,y.tip].join('').includes(s))
 $('total').textContent=rows.length+' 项'
 $('yaku').innerHTML=rows.map((y,i)=>`<details ${!i?'open':''}><summary><b>${y.name}</b><span class="badge">${y.han}</span><span class="sub">${y.open}</span>${ico('next')}</summary>
 <p>${y.desc}</p>${y.example.length?`<div class="example">${tiles(y.example.slice(0,-1))}${tile(y.example.at(-1),'winTile')}</div>`:''}<p class="sub">${y.tip}</p></details>`).join('')||'<p>没有匹配的役种，请更换关键词。</p>'
}
function learn(){
 modal('新手指南',`<div class="textbook"><h3>先学会和牌</h3><p>每巡摸一张，打掉一张。通常要凑齐四组面子和一对雀头。顺子是同花色的三个连续数字，刻子是三张相同的牌。字牌不能拼顺子。</p>
 <div class="example">${tiles(['2m','3m','4m','4p','5p','6p','3s','4s','5s','7p','7p','7p','8s','8s'])}</div>
 <p class="sub">例子里有三组顺子、一个刻子和一对八索。全手只有二至八的数牌，满足「断幺九」。</p>
 <h3>和牌至少要有一个役</h3><p>第一步可以先不吃、不碰，保持门前清。还差一张就能完成牌形时叫听牌，满足条件可以按「立直」，再选宣言牌。自己摸到和牌张叫自摸，别人打给你叫荣和。</p>
 <h3>怎样选择舍牌</h3><p>向听数越小，距离听牌通常越近。能使向听数下降的牌叫有效牌。先试着保留四五这样的两面搭子，三、六都能补成顺子。一二这样的边张只能等三。</p>
 <p>教学局从第七巡接手。摸到的新牌放在最右侧。触屏默认点一次选牌，再点一次打出。可以在设置中调整二次确认。白板是没有图案的白色牌。</p>
 <h3>吃碰、杠和宝牌</h3><p>只能吃上家的牌，可以碰任意其他家的牌。副露前先确定自己的役，例如役牌或断幺九。宝牌能加番，但单靠宝牌不能和牌。指示牌的下一张才是宝牌。</p>
 <h3>立直后观察现物</h3><p>如果自己打过的牌在当前听牌中，就会振听，所有听牌都无法荣和。因而某家曾打过的牌对该家安全，叫现物，但仍可能给别人放铳。放过可荣和的牌也可能造成振听。</p>
 <h3>怎样决定进攻还是防守</h3><p>鼠标停在某张牌上，或在二次确认时点选手牌，教练会分别显示对下家、对家和上家的风险。点击风险栏可以比较攻守建议、最快上听和避险三种选择。领先且离听牌还远时，遇到立直可以拆搭子打现物。需要追分、听牌好又有宝牌时，可以考虑进攻。</p>
 <p>「压力」看每家的立直、副露和舍牌。「风险」还要结合这张牌是否是该家的现物、是否有筋和壁等线索。筋利用两面听的规律，壁利用某种牌已见四张的限制。它们都不能保证安全。</p>
 <h3>用复盘练习独立决策</h3><p>入门时对照教练的进张表。熟悉后关闭实时提示，先自己选牌。每局回看与教练分歧最大的几步，遮住答案再选一次，练习区分牌效、役种和防守。</p></div>`,'large',actionsFooter(btn('guide','查看役种图鉴','btn outline'),btn('close','回到牌桌','btn pink')))
}
function modelInfo(){
 modal('关于 AI 偏好',`<div class="textbook"><p>${scoreNote}</p><p>Q 值越高，代表模型对该动作后续价值的估计越高。不同局面之间不宜直接比较。赤牌组合等部分操作共享模型输出，分数可能相同。</p><p>模型偏好由本地 Mortal-S42 计算。它采用 Mortal v4 架构，主要针对四人半庄训练，短场末局的取舍可能不适用。</p><p>教练用三家的可见信息、点差和进张评估攻守，在部分局面会调整推荐切牌。风险等级是经验估计，不能当作确切的放铳概率。模型排序和一致率仍按原始 Q 值计算。结算后才能用牌谱核对三家实牌。</p><a target="_blank" rel="noopener" href="https://huggingface.co/haor/Mortal-S42">查看权重来源和基准评测 ↗</a></div>`)
}
function doraPanel(v){
 modal('宝牌指示牌',`<div class="textbook"><p>按指示牌找下一张，每张宝牌可增加一番。宝牌本身不构成役。</p>
 ${v.dora.map((t,i)=>`<div class="doraline">${tile(t)}<b>${tileName(t)}</b>${ico('next')}${tile(v.bonus[i])}<b>${tileName(v.bonus[i])} · 宝牌</b></div>`).join('')}
 <p>数牌按一至九循环，九的下一张是一。风牌按东、南、西、北循环。三元牌按白、发、中循环。</p>
 <p class="sub">赤五自身加一番，也可以和普通宝牌叠加。立直和牌还可查看里宝牌。</p></div>`)
}
function metrics(v,a){
 if(!a)return ''
 if(a.type!=='discard')return `<div class="metric">${a.consumed.length?`<div class="example">${tiles(a.consumed)}${a.tile&&a.consumed.length<4?tile(a.tile,'winTile'):''}</div>`:''}${describe(v,a)}</div>`
 const waiting=a.shanten===0
 return `<div class="metric"><div class="metricHead"><strong>${tile(a.tile)} 打${tileName(a.tile)}</strong><b>${stText(a.shanten)}</b><span>${waiting?'听牌':'进张'} ${usefulText(a)}</span></div>
 <div class="outs">${Object.entries(a.useful).map(([t,n])=>`<span>${tile(t)}×${n}</span>`).join('')||'可见范围内已无有效牌'}</div>
 <p>${describe(v,a)}</p>
 <p class="sub">${a.dora?'这张是宝牌。':''}${a.safe.length?`对${a.safe.map(i=>names[i]).join('、')}是现物。`:'这张牌不是其他三家的现物。'}${a.furiten?'切后振听。':''}</p></div>`
}
function analysis(index=0){
 if(!showHints()||!state?.view.choices.length)return
 modal('本巡分析',analysisBody(state.view,index),'large analysis',actionsFooter(btn('close','返回牌桌','btn pink')))
}
function summary(r){
 return r.result.wins.map(w=>names[w.winner]+(w.winner===w.target?'自摸':'荣和')).join('、')||r.result.reason
}
const gapOf=d=>d.view.choices[0].q-d.view.choices[d.rank].q
function compareText(d){
 const mine=d.view.choices[d.rank],best=d.view.choices[0]
 if(!d.rank)return '你的选择与模型首选一致。'
 if(gapOf(d)<.0001)return '两种操作的模型评分相同。'
 if(mine.useful&&best.useful){
  if(mine.shanten!==best.shanten)return `你的切法是${stText(mine.shanten)}，模型的切法是${stText(best.shanten)}。${mine.shanten>best.shanten?'这一步增加了到听牌的距离。':'模型愿意牺牲速度，可再比较安全度与牌值。'}`
  const diff=best.count-mine.count
  if(diff>0)return `同样是${stText(mine.shanten)}，你的切法少了 ${diff} 枚有效牌。`
  if(diff<0)return `你的切法多出 ${-diff} 枚有效牌。模型仍偏向另一张，请对比两种切法的安全度与后续牌形。`
  return '两种切法的向听数、进张枚数都一样。进一步比较好形和现物。'
 }
 return `实际选择「${actionText(mine)}」，模型更偏向「${actionText(best)}」。`
}
const grade=(ds)=>ds.length?Math.round(ds.filter(x=>!x.rank||gapOf(x)<.0001).length*100/ds.length)+'%':'—'
const choicesOf=r=>r.decisions.filter(d=>d.view.choices.length>1)
function openReview(r){
 record=r;guess=false
 const z=r.result, ds=choicesOf(r)
 const hardest=ds.slice().sort((a,b)=>gapOf(b)-gapOf(a))[0]
 const points=names.map((_,i)=>i).sort((a,b)=>z.scores[b]-z.scores[a]||a-b)
 const ranked=ds.filter(d=>gapOf(d)>.0001).sort((a,b)=>gapOf(b)-gapOf(a))
 const winBlocks=z.wins.map(w=>{
  const hand=[...z.hands[w.winner]]
  if(w.winner===w.target)hand.splice(hand.lastIndexOf(w.tile),1)
  return `<div class="outcome"><h3>${names[w.winner]}${w.winner===w.target?'自摸':'荣和 · '+names[w.target]+'放铳'}　${w.yakuman?w.yakuman+' 倍役满':w.han+' 番 '+w.fu+' 符'}　<b>收取 ${fmt(w.points)} 点</b></h3><div class="example">${tiles(hand)}${tile(w.tile,'winTile')}${z.melds[w.winner].map(m=>`<span class="extraMeld">${tiles(m.tiles)}</span>`).join('')}</div>
  <p>${w.yaku.join(' · ')}</p>${w.ura.length?`<p class="sub">里宝牌指示牌　${w.ura.map(tileName).join('、')}</p>`:''}</div>`
 }).join('')
 const change=z.deltas[0]
 const personal=ds.filter(x=>!x.assisted)
 const decisionRows=ranked.slice(0,3).map(d=>btn('step',`<b>第 ${d.view.turn} 巡</b><span>${actionText(d.view.choices[d.rank])} → ${actionText(d.view.choices[0])}</span><small>ΔQ ${gapOf(d).toFixed(2)}</small>${ico('next')}`,'reviewRow',`data-index="${r.decisions.indexOf(d)}"`)).join('')
 modal('本局复盘',`<div class="resultHeading"><span>${titleRound(r.end)}　${modeNames[r.end.mode]}${z.done?' · 已结束':''}</span><b class="${change>=0?'good':'loss'}">${signed(change)} 点</b></div>${winBlocks||headText(z.reason)}
 <div class="scores">${points.map((p,i)=>`<div>${avatar(p)}<span>${i+1}. ${names[p]}</span><strong>${fmt(z.scores[p])}</strong><small class="${z.deltas[p]>=0?'good':'loss'}">${signed(z.deltas[p])}${!z.wins.length?' · '+(z.tenpai[p]?'听牌':'未听'):''}</small></div>`).join('')}</div>
 <div class="summaryStats">${[['主动决策',ds.length+' 次'],['模型一致率',grade(ds)],['独立决策一致率',grade(personal)]].map(([k,c])=>`<span>${k}<b>${c}</b></span>`).join('')}</div>
 <div id="matchLink"></div><div id="recapHere">${r.decisions.length?pendingHands:''}</div>
 ${r.decisions.length?`<h3>${ranked.length?'优先回看的选择':'本局回顾'}</h3>${ranked.length?hint(compareText(hardest))+decisionRows:'<p>本局没有需要优先回看的分歧。可以关闭提示再练一局。</p>'}`:'<p>在轮到你作出选择前，本局已经结束。</p>'}
 <p class="sub">点数变化计入立直押棒。一致率按模型原始首选统计，只计有多个选项的决策。独立决策指没有查看提示的选择。ΔQ 是模型评分差，分歧较大时值得复查。</p>
 <details><summary><b>终局手牌与宝牌</b>${ico('next')}</summary>${names.map((n,p)=>`<p>${n}</p><div class="example">${tiles(z.hands[p])}${z.melds[p].map(m=>`<span class="extraMeld">${tiles(m.tiles)}</span>`).join('')}</div>`).join('')}<p>宝牌指示牌　${z.dora.map(tileName).join('、')}</p></details>
 <details><summary><b>完整行牌记录</b>${ico('next')}</summary>${eventsHTML(r)}</details>`,'large review',actionsFooter(btn('download','导出牌谱','btn ghost'),r.decisions.length?btn('step','逐巡复盘','btn outline','data-index="0"'):'',r.key===latest?.key&&state.review?(z.done?btn('new','新对局','btn pink'):btn('continue','下一局','btn pink')):btn('records','全部牌谱','btn pink')))
 renderRecap(r)
}
function eventsHTML(r){
 return r.events.map((e,i)=>{
   const label=({tsumo:'摸',hora:'和牌',dora:'翻宝牌指示牌',reach_accepted:'立直成立',ryukyoku:'流局'})[e.type]||labels[e.type]
   if(!label)return ''
   const t=e.pai||e.dora_marker
   const mark=r.decisions.findIndex(d=>d.offset===i)
   return `<div class="event"><small>${i}</small><b>${names[e.actor]||'牌桌'}</b><span>${label} ${t?tileName(t):''}${e.tsumogiri?'（摸切）':''}</span>${e.consumed?tiles(e.consumed):''}${typeof e.target==='number'&&e.target!==e.actor?' ← '+names[e.target]:''}${mark>=0?btn('step','回看','plain',`data-index="${mark}"`):''}</div>`
 }).join('')
}
function reviewStep(i,blind=false){
 stepNo=i;guess=blind
 const ds=record.decisions,d=ds[i],v=d.view,top=v.choices[0],chosen=v.choices[d.rank]
 const table=boardHTML(v,false).replace('data-act="dora"','data-act="pastDora"')
 const controls=`<div class="steps">${btn('openReview',ico('prev')+' 总览','plain')}<span>第 ${v.turn} 巡 · ${d.assisted?'已看提示':'独立判断'}</span>${btn('blind',blind?'查看答案':'遮住答案重练','chip on')}</div>`
 const report=`<div class="choiceCompare">${[['你的选择',chosen],['模型首选',top]].map(([k,c])=>`<div><p class="sub">${k}</p><b>${actionText(c)}</b><p>${c.useful?stText(c.shanten)+' · '+usefulText(c):''}</p><small>Q ${c.q.toFixed(3)}</small></div>`).join('')}</div>${replayPlan(d)}${hint(compareText(d))}<details><summary>模型首选${ico('next')}</summary>${metrics(v,top)}</details>${d.rank?`<details><summary>你的选择${ico('next')}</summary>${metrics(v,chosen)}</details>`:''}`
 const quiz=`<h3>如果再选一次，你会怎么打？</h3><p class="sub">只使用这一巡的可见信息。</p><div class="quiz">${v.choices.map((a,k)=>[a,k]).sort(([a],[b])=>a.id-b.id).map(([a,k])=>btn('guess',a.type==='discard'?tile(a.tile):actionText(a),'btn ghost',`data-index="${k}"`)).join('')}</div>`
 modal('逐巡复盘　'+titleRound(v),`${controls}<div class="replayBody"><div class="felt replay">${table}</div><div id="judge">${blind?quiz:report}</div></div>`,'wide',actionsFooter(btn('prev','上一步','btn ghost',i===0?'disabled':''),`<select id="seek" aria-label="选择复盘步骤">${ds.map((x,j)=>`<option value="${j}" ${j===i?'selected':''}>${j+1} / ${ds.length}　 第 ${x.view.turn} 巡${!blind&&gapOf(x)>.0001?' · 分歧':''}</option>`).join('')}</select>`,btn('next',i===ds.length-1?'返回总览':'下一步','btn pink')))
 if(!blind)fillHands(record,i,d.rank)
 $('seek').onchange=e=>reviewStep(+e.target.value,guess)
}
async function records(){
 let rows
 try{rows=await readRecords()}catch{rows=[]}
 if(latest&&!rows.some(x=>x.key===latest.key))rows.unshift(latest)
 historyRows=rows
 const ds=rows.flatMap(choicesOf),unassisted=ds.filter(d=>!d.assisted)
 modal('牌谱复盘',rows.length?`<div class="summaryStats"><span>已完成<b>${rows.length} 局</b></span><span>独立决策<b>${unassisted.length} 次</b></span><span>独立首选一致率<b>${grade(unassisted)}</b></span></div>
 <p class="sub">每局结束自动保存在当前浏览器。可以逐巡回看，或遮住答案重新选择。</p>
 ${trainingPanel(rows)}<div class="historyList">${rows.map((r,i)=>btn('record',`<div><b>${titleRound(r.end)}　${summary(r)}</b><p class="sub">${new Date(r.time).toLocaleString('zh-CN',{hour12:false})} · ${r.decisions.length} 次选择</p></div><strong class="${r.result.deltas[0]>=0?'good':'loss'}">${signed(r.result.deltas[0])}</strong>${ico('next')}`,'reviewRow',`data-index="${i}"`)).join('')}</div>`:`<div class="empty">${ico('history')}<h3>还没有已完成的牌局</h3><p class="sub">每局结束后，来这里查看和牌结果与点数变化。你可以逐巡回看选择，并遮住答案重练有分歧的牌。</p>${btn('close','继续对局','btn pink')}</div>`,'large')
}
function download(){
 const a=document.createElement('a'),blob=new Blob([JSON.stringify({format:'sakura-1',model:'Mortal-S42',...record,key:undefined},null,2)],{type:'application/json'})
 a.href=URL.createObjectURL(blob);a.download='sakura-'+record.time+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function handlePanel(act,b){
 const i=Number(b.dataset.index||0)
 if(['auto','setupHint','shade','petals','confirm','speed'].includes(act)){
   const k=['auto','setupHint'].includes(act)?'hint':act
   pref[k]=k==='speed'?Number(b.dataset.speed):!pref[k]
   selected=null;seen=false;applyPref();render()
   if(act==='setupHint')newGame();else settings()
   return
 }
 switch(act){
 case 'new':newGame();break
 case 'settings':settings();break
 case 'dora':doraPanel(state.view);break
 case 'pastDora':doraPanel(record.decisions[stepNo].view);break
 case 'score':modelInfo();break
 case 'analysis':analysis(i);break
 case 'selectAnalysis':
   if(showHints()&&dialog.classList.contains('analysis')){
     const content=dialog.querySelector('.content')
     content.innerHTML=analysisBody(state.view,i)
     content.scrollTop=0
   }
   break
 case 'inspectChoice':inspectChoice(i);break
 case 'match':matchReview();break
 case 'matchHand':openReview(matchRows[i]);break
 case 'matchStep':record=matchRows[i];reviewStep(+b.dataset.step);break
 case 'guide':guideGroup='全部';guide();break
 case 'group':guideGroup=b.dataset.g;guide();break
 case 'help':learn();break
 case 'lesson':modal('中盘练习',`<div class="textbook"><p>这是可重复的东风战练习。前六巡由 Mortal-S42 代打四个座位，你从第七巡起接手东家，亲自完成本局。</p><p>这局的复盘只评价接手后的决策。下一局将从发牌开始。想练习起手取舍，可以随时开启新对局。</p></div>`,'',actionsFooter(btn('new','新对局','btn outline'),btn('close','继续练习','btn pink')));break
 case 'records':records();break
 case 'result':openReview(latest);break
 case 'record':openReview(historyRows[i]);break
 case 'openReview':openReview(record);break
 case 'step':reviewStep(i);break
 case 'prev':reviewStep(stepNo-1,guess);break
 case 'next':stepNo===record.decisions.length-1?openReview(record):reviewStep(stepNo+1,guess);break
 case 'blind':reviewStep(stepNo,!guess);break
 case 'guess':{
   const d=record.decisions[stepNo],a=d.view.choices[i],best=d.view.choices[0]
   reviewStep(stepNo,false)
   inspectChoice(i)
   $('judge').insertAdjacentHTML('afterbegin',hint(`这次选择了${actionText(a)}。${best.q-a.q<.0001?'与模型首选一致。':describe(d.view,a)}`))
   break
 }
 case 'download':download();break
 case 'practice':startPractice();break
 case 'practiceChoice':{
  const v=questions[practiceIndex].d.view
  $('practiceRisk').innerHTML=riskBreakdown(v,i)+metrics(v,v.choices[i])
  dialog.querySelectorAll('.route').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b))})
  break
 }
 case 'submitPractice':practiceStep(i);break
 case 'nextPractice':advancePractice();break
 }
}

let questions=[],practiceIndex=0,matched=0
function classify(d){
 const a=d.view.choices[d.rank],b=d.view.choices[0]
 if(['riichi','ron','tsumo'].some(t=>a.type===t||b.type===t))return '立直与和牌'
 if([a,b].some(x=>x.type!=='discard'))return '鸣牌判断'
 if(d.view.riichi.slice(1).some(Boolean)||planFor(d.view).mode==='fold')return '攻守选择'
 if(a.shanten!==b.shanten)return '向听数'
 return '牌效取舍'
}
function trainingPanel(rows){
 questions=[]
 const counts={},unique=new Set()
 for(const r of rows){
  for(const d of choicesOf(r)){
   if(gapOf(d)<.0001)continue
   const k=JSON.stringify([d.view.hand,d.view.rivers,d.view.actions])
   if(unique.has(k))continue
   const topic=classify(d)
   unique.add(k);counts[topic]=(counts[topic]||0)+1
   questions.push({d,topic})
  }
 }
 if(!questions.length)return ''
 return `<div id="reviewTraining"><div class="line"><h3>分歧重练</h3>${btn('practice','开始练习 '+ico('next'),'btn pink')}</div><p class="sub">从你的实战里选出最多五个分歧较大的局面。先独立判断，再看推荐和进张。与 AI 选择不同也可能有道理。</p>
 <div class="topics">${Object.entries(counts).map(([t,c])=>`<span>${t} · ${c}</span>`).join('')}</div></div>`
}
function startPractice(){
 questions.sort((a,b)=>gapOf(b.d)-gapOf(a.d))
 questions=questions.slice(0,5)
 practiceIndex=0;matched=0;practiceStep()
}
function practiceStep(answer=-1){
 const {d,topic}=questions[practiceIndex],v=d.view,opts=v.choices,best=opts[0]
 const chose=answer>=0
 const view=boardHTML(v,false).replace('data-act="dora"','disabled')
 let side=`<h3>这一步，你怎么选？</h3><div class="quiz">${opts.map((a,j)=>[a,j]).sort(([a],[b])=>a.id-b.id).map(([a,j])=>btn('submitPractice',a.type==='discard'?tile(a.tile):actionText(a),'btn ghost',`data-index="${j}" aria-label="${actionText(a)}"`)).join('')}</div>`
 if(chose){
  const same=gapOf({view:v,rank:answer})<.0001
  if(same)matched++
  side=`<h3>${same?'和模型首选一致':'再比较一下两种选择'}</h3><p>本次${actionText(opts[answer])}　上次${actionText(opts[d.rank])}</p><p class="sub">模型首选　${actionText(best)}</p>${hint(compareText({view:v,rank:answer}))}${situation(v,answer,'practiceChoice')}<div id="practiceRisk">${riskBreakdown(v,answer)}${metrics(v,opts[answer])}</div>`
 }
 modal('分歧重练',`<div class="steps"><span>${practiceIndex+1} / ${questions.length}</span><span>${titleRound(v)} · 第 ${v.turn} 巡</span><b>${topic}</b></div><div class="replayBody"><div class="felt replay">${view}</div><div id="judge">${side}</div></div>`,'wide',actionsFooter(btn('records','返回牌谱','btn ghost'),chose?btn('nextPractice',practiceIndex+1===questions.length?'查看结果':'下一题','btn pink'):''))
}
function advancePractice(){
 practiceIndex++
 if(practiceIndex<questions.length)return practiceStep()
 modal('练习完成',`<div class="empty"><h3>${matched} / ${questions.length} 次与模型首选一致</h3><p>${matched===questions.length?'下一局试着关闭实时提示，检验在新局面里的独立判断。':'下局出牌前先比较向听和有效牌。有对手立直时，再找出对那一家的现物。'}</p><p class="sub">练习结果不会改变原始牌谱或实战统计。</p></div>`,'',actionsFooter(btn('records','返回牌谱','btn outline'),btn('close','回到牌桌','btn pink')))
}


