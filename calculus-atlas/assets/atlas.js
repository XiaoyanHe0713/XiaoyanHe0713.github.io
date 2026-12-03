(function atlas(){
"use strict";
const root = document.getElementById("root");
const catalog=globalThis.atlasCatalog, units=globalThis.atlasUnits, exam=globalThis.atlasExam;
const lessonUrl=id=>`lesson-${String(id).padStart(2,"0")}.html`;
const pad=id=>String(id).padStart(2,"0");
const escape=value=>String(value).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function math(value){
 return String(value).split(/(\$[^$]+\$)/g).map(part=>part.startsWith("$")&&part.endsWith("$")&&part.length>1 ? katex.renderToString(part.slice(1,-1),{throwOnError:false,strict:"ignore",trust:false}):escape(part)).join("");
}
const bookName="<i>Calculus: Early Transcendentals</i>, 3rd edition, by William Briggs, Lyle Cochran, Bernard Gillett, and Eric Schulz.";
const page=document.body.dataset.page;
const nav=(href,text,current)=>`<a href="${href}"${current?' aria-current="page"':""}>${text}</a>`;
function shell(main){
 root.innerHTML=`<header class="site-header"><div class="wrap header-inner"><a class="brand" href="index.html"><img width="34" height="34" alt="" src="assets/atlas-mark.svg"><span>Calculus Atlas</span></a><nav aria-label="Primary">${nav("index.html","Course atlas",page==="index")}${nav("exam.html","Exam guide",page==="exam")}</nav></div></header>${main}<footer><div class="wrap foot-inner"><a class="brand" href="index.html"><img width="26" height="26" alt="" src="assets/atlas-mark.svg">Calculus Atlas</a><span>MA 16200 <b>·</b> Calculus II study companion</span></div></footer>`;
}
const $=s=>document.querySelector(s);
function adjustCanvas(canvas, fn) {
 const redraw=()=>{
  const r=canvas.getBoundingClientRect();
  if(!r.width||!r.height)return;
  const dpr=Math.min(3,window.devicePixelRatio||1);
  canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);
  const ctx=canvas.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);fn(ctx,r.width,r.height);
 };
 if("ResizeObserver" in window)new ResizeObserver(redraw).observe(canvas);
 else window.addEventListener("resize",redraw);
 redraw();return redraw;
}
function line(ctx,points,color,width=1,close=false,fill=""){
 if(!points.length)return;
 ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
 if(close)ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}ctx.lineWidth=width;ctx.strokeStyle=color;ctx.lineJoin="round";ctx.lineCap="round";ctx.stroke();
}
function sample(n, f) {return Array.from({length:n+1},(_,i)=>f(i/n));}
function rose(ctx,w,h,k){
 const x0=w*.50,y0=h*.5,r=Math.min(w*.30,h*.42);
 for(let x=x0%23;x<w;x+=23)line(ctx,[[x,0],[x,h]],"rgba(215,232,254,.06)");
 for(let y=y0%23;y<h;y+=23)line(ctx,[[0,y],[w,y]],"rgba(215,232,254,.06)");
 for(let n=1;n<=4;n++){
  ctx.setLineDash(n===4?[3,5]:[]);line(ctx,sample(220,t=>[x0+r*n/4*Math.cos(2*Math.PI*t),y0+r*n/4*Math.sin(2*Math.PI*t)]),"rgba(224,234,255,.21)");ctx.setLineDash([]);
 }
 for(let i=0;i<8;i++){let a=Math.PI*i/4;line(ctx,[[x0,y0],[x0+r*Math.cos(a),y0+r*Math.sin(a)]],"rgba(225,235,255,.17)");}
 line(ctx,[[w*.07,y0],[w*.93,y0]],"rgba(224,234,255,.32)");line(ctx,[[x0,h*.015],[x0,h*.985]],"rgba(224,234,255,.32)");
 const xy=a=>[x0+r*Math.cos(k*a)*Math.cos(a),y0-r*Math.cos(k*a)*Math.sin(a)];
 const period=k%2?Math.PI:2*Math.PI;
 line(ctx,sample(720,t=>xy(period*t)),"#f1f0d8",2.3,true,"rgba(225,230,220,.065)");
 const petal=sample(120,t=>xy((t-.5)*Math.PI/k));
 line(ctx,petal,"#ffc178",2.75,true,"rgba(246,165,82,.22)");
 const tip=xy(0);ctx.fillStyle="#ffc178";ctx.beginPath();ctx.arc(...tip,4,0,Math.PI*2);ctx.fill();
 ctx.fillStyle="#d0d9e5";ctx.font="italic 14px Georgia";ctx.fillText("x",w*.94,y0-6);ctx.fillText("y",x0+7,15);
 ctx.font="12px Consolas, monospace";ctx.fillText("1",x0+r+6,y0+18);ctx.fillText("0",x0-13,y0+16);
}
function unitDrawing(canvas,i){
 const colors=["#335bb0","#33745e","#a6532e","#455dac","#865383","#2c716e"];
 adjustCanvas(canvas,(ctx,w,h)=>{
  const sx=w/140,sy=h/65;ctx.scale(sx,sy);
  const c=colors[i],grid="#cdd1c7";
  const ln=(p,width=1.8,clr=c)=>line(ctx,p,clr,width);
  const dx=(a,b,y)=>ln([[a,y],[b,y]],1,grid),dy=(x,a,b)=>ln([[x,a],[x,b]],1,grid);
  const arrow=(a,b)=>{ln([a,b],2.2);const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);ln([[b[0]-7*Math.cos(ang-.42),b[1]-7*Math.sin(ang-.42)],b,[b[0]-7*Math.cos(ang+.42),b[1]-7*Math.sin(ang+.42)]],2.2);};
  if(i===0){dx(13,128,49);dy(38,6,60);ctx.setLineDash([3,4]);ln([[66,20],[100,31],[71,59]],1,c);ctx.setLineDash([]);arrow([38,49],[66,20]);arrow([38,49],[71,59]);arrow([38,49],[100,31]);}
  if(i===1){dx(8,134,53);const pts=sample(65,t=>[16+105*t,53-40*4*t*(1-t)]);line(ctx,[...pts,[16,53]],c,1.8,true,"rgba(61,135,102,.12)");for(let j=1;j<12;j++){const t=j/12;ln([[16+105*t,53],[16+105*t,53-160*t*(1-t)]],1,c);}}
  if(i===2){dx(9,130,50);dy(22,7,61);ln(sample(110,t=>[16+t*111,35-18*Math.sin(t*2*Math.PI-.6)-12*t]));ctx.setLineDash([3,4]);ln([[39,47],[91,7]],1.4);ctx.setLineDash([]);}
  if(i===3){dx(9,130,54);ctx.setLineDash([3,4]);ln([[12,23],[130,23]],1.1);ctx.setLineDash([]);for(let j=0;j<10;j++){const x=16+j*12,y=23+29*Math.cos(j*Math.PI)*Math.exp(-j*.29);ctx.beginPath();ctx.arc(x,y,2.7,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();}}
  if(i===4){dx(6,135,40);dy(63,4,63);ctx.setLineDash([3,4]);ln(sample(80,t=>[10+t*119,38-20*Math.sin((t-.45)*5)]),1);ctx.setLineDash([]);ln(sample(80,t=>{const x=(t-.45)*4;return[10+t*119,38-24*(x-x*x*x/6)];}));}
  if(i===5){dx(16,124,32);dy(70,3,62);ln(sample(280,t=>{const a=Math.PI*t,r=29*Math.cos(5*a);return[70+r*Math.cos(a),32-r*Math.sin(a)];}));}
 });
}
const matchSections=l=>l.sections.map(s=>s.number).join(", ");
function searchText(text){
 return text.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[-–—]/g," ").toLowerCase().trim();
}
function conceptAnchor(title){
 return "concept-"+searchText(title).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}
function home(){
 shell(`<main id="main"><section class="home-hero"><div class="wrap hero-inner"><div class="hero-copy"><p class="eyebrow"><i class="bar"></i> MA 16200 <span>/</span> COURSE COMPANION</p><h1>Calculus II<br><em>Lesson atlas.</em></h1><p class="summary">Explore the course from vectors to polar curves, one interactive lesson at a time.</p><div class="hero-actions"><a class="button primary" href="${lessonUrl(1)}">Start lesson 01</a><a class="textlink" href="#lessons">Find a lesson</a></div></div><figure class="polar-card"><div class="polar-heading"><span class="micro">POLAR EXPLORER</span><span class="equation" id="rose-equation"></span></div><canvas id="rose" role="img" aria-label="Polar rose plot"></canvas><figcaption><span id="petal-count" aria-live="polite"></span><div class="k-switch" aria-label="Choose k">${[2,3,5].map(k=>`<button type="button" data-k="${k}" aria-pressed="${k===3}"><i>k</i> = ${k}</button>`).join("")}</div></figcaption></figure></div></section><div class="wrap"><section class="unit-section" aria-labelledby="unit-heading"><div class="section-head"><h2 id="unit-heading">Browse by unit</h2><span class="section-count">6 units <b>·</b> 35 lessons</span></div><div class="unit-grid">${units.map((u,i)=>`<a class="unit-card tone-${i}" href="#lessons" data-unit="${i}"><div class="unit-art"><span class="micro">UNIT ${pad(i+1)}</span><canvas aria-hidden="true" data-art="${i}"></canvas></div><h3>${escape(u[0])}</h3><p>Lessons ${pad(u[2])}–${pad(u[3])}</p></a>`).join("")}</div></section><section id="lessons" aria-labelledby="list-heading" class="directory"><div class="section-head"><h2 id="list-heading">Lesson directory</h2><span class="section-count" id="list-count"></span></div><div class="filterbar"><label class="search"><span aria-hidden="true"></span><input id="lesson-search" type="search" aria-label="Search by lesson, concept, or textbook section" placeholder="Search lessons, concepts, or sections"></label><label class="selectbox"><span class="sr-only">Filter by unit</span><select id="unit-filter"><option value="-1">All units</option>${units.map((u,i)=>`<option value="${i}">${escape(u[0])}</option>`).join("")}</select></label></div><div id="results" aria-live="polite"></div></section></div></main>`);
 let k=3;
 const redraw=adjustCanvas($("#rose"),(ctx,w,h)=>rose(ctx,w,h,k));
 function updateRose(){const petals=k%2?k:2*k;$("#rose-equation").innerHTML=`r = cos(${k}θ)`;$("#petal-count").textContent=`${petals}-petal rose`;$("#rose").setAttribute("aria-label",`Polar graph of r = cos(${k}θ), a ${petals}-petal rose. The petal pointing right is highlighted.`);document.querySelectorAll("[data-k]").forEach(b=>b.setAttribute("aria-pressed",Number(b.dataset.k)===k));redraw();}
 document.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{k=Number(b.dataset.k);updateRose();});updateRose();
 document.querySelectorAll("[data-art]").forEach(c=>unitDrawing(c,Number(c.dataset.art)));
 const field=$("#lesson-search"),filter=$("#unit-filter");
 function show(){
  const term=searchText(field.value);
  const words=term.split(/\s+/).filter(Boolean);
  const match=text=>words.every(word=>searchText(text).includes(word));
  const chosen=Number(filter.value);
  const matches=catalog.filter(l=>(chosen<0||l.unit===chosen)&&match(`lesson ${pad(l.id)} ${l.id} ${l.title} ${units[l.unit][0]} ${l.sections.map(s=>s.number+" "+s.title).join(" ")} ${l.concepts.join(" ")}`));
  function conceptLinks(l){
   if(!term)return "";
   const hits=l.concepts.filter(match);
   if(!hits.length)return "";
   return `<div class="concept-hits">${hits.map(title=>`<a href="${lessonUrl(l.id)}#${conceptAnchor(title)}">${escape(title)}</a>`).join("")}</div>`;
  }
  $("#list-count").textContent=`${matches.length} lesson${matches.length===1?"":"s"}`;
  $("#results").innerHTML=matches.length?units.map((u,i)=>{const entries=matches.filter(l=>l.unit===i);return entries.length?`<div class="list-unit"><p class="eyebrow">UNIT ${pad(i+1)} <span>/</span> ${escape(u[0])}</p>${entries.map(l=>`<a class="lesson-row" href="${lessonUrl(l.id)}"><span class="lesson-num">${pad(l.id)}</span><strong>${escape(l.title)}</strong><span class="row-ref">§ ${escape(matchSections(l))}</span></a>${conceptLinks(l)}`).join("")}</div>`:"";}).join(""):`<div class="empty"><p>No lessons match this search.</p><button class="button" id="clear-filter">Clear filters</button></div>`;
  if($("#clear-filter"))$("#clear-filter").onclick=()=>{field.value="";filter.value="-1";show();field.focus();};
 }
 filter.onchange=show;field.oninput=show;document.querySelectorAll("[data-unit]").forEach(a=>a.onclick=()=>{filter.value=a.dataset.unit;field.value="";show();});show();
}
function examGuide(){
 shell(`<main id="main" class="wrap exam-page"><div class="crumb"><a href="index.html">Course atlas</a> <span>/</span> Exam guide</div><p class="eyebrow"><i class="bar"></i> MA 16200 <span>/</span> FALL 2025</p><h1>Final exam <em>guide.</em></h1><p class="summary">Use the question numbers in your Fall 2025 final to revisit the underlying skills. The first lesson listed is the closest match.</p><div class="exam-table"><div class="exam-row exam-head"><span>Question</span><span>Skill tested</span><span>Review lessons</span></div>${exam.map(([title,ids],i)=>`<div class="exam-row"><span class="exam-number">Q${pad(i+1)}</span><strong>${escape(title)}</strong><span class="exam-links">${ids.map(id=>`<a href="${lessonUrl(id)}">${pad(id)} · ${escape(catalog[id-1].title)}</a>`).join("")}</span></div>`).join("")}</div><p class="source-note">Source: Purdue University, MA 16200 Final Examination, Fall 2025, version 01. Question numbers refer to the supplied exam booklet.</p></main>`);
}
function plot(canvas,d){
 function paint(ctx,w,h){
  const pts=d.points.filter(p=>Array.isArray(p)&&p.every(Number.isFinite)); if(!pts.length)return;
  const x=pts.map(p=>p[0]),y=pts.map(p=>p[1]);
  const margins={l:w<420?50:62,r:17,t:18,b:36},pw=w-margins.l-margins.r,ph=h-margins.t-margins.b;
  let [xmin,xmax,ymin,ymax]=d.bounds||[Math.min(0,...x),Math.max(0,...x),Math.min(0,...y),Math.max(0,...y)];
  if(xmax===xmin){xmin-=1;xmax+=1;} if(ymax===ymin){ymin-=1;ymax+=1;}
  const xPadding=(d.bounds?.length ? .024 : .075)*(xmax-xmin),yPadding=(d.bounds?.length ? .034 : .09)*(ymax-ymin);
  xmin-=xPadding;xmax+=xPadding;ymin-=yPadding;ymax+=yPadding;
  if(d.equalScale){const s=Math.max((xmax-xmin)/pw,(ymax-ymin)/ph);const xc=(xmax+xmin)/2,yc=(ymax+ymin)/2;xmin=xc-s*pw/2;xmax=xc+s*pw/2;ymin=yc-s*ph/2;ymax=yc+s*ph/2;}
  const px=v=>margins.l+(v-xmin)/(xmax-xmin)*pw,py=v=>margins.t+(ymax-v)/(ymax-ymin)*ph;
  function ticks(a,b,target){const raw=(b-a)/target,m=10**Math.floor(Math.log10(raw)),z=raw/m,step=(z<=1?1:z<=2?2:z<=2.5?2.5:z<=5?5:10)*m;return Array.from({length:Math.max(0,Math.floor(b/step+1e-9)-Math.ceil(a/step-1e-9)+1)},(_,i)=>(i+Math.ceil(a/step-1e-9))*step);}
  const fmt=v=>Math.abs(v)>9999||(v&&Math.abs(v)<.001)?v.toExponential(1):String(Number(v.toPrecision(4)));
  ctx.font="12px Consolas, monospace";ctx.fillStyle="#505c63";ctx.textAlign="center";
  for(const v of ticks(xmin,xmax,w<400?4:7)){const xx=px(v);line(ctx,[[xx,margins.t],[xx,h-margins.b]],Math.abs(v)<1e-12?"#7b8587":"#dce3de",Math.abs(v)<1e-12?1.4:1);ctx.fillText(fmt(v),xx,h-margins.b+17);}
  ctx.textAlign="right";for(const v of ticks(ymin,ymax,5)){const yy=py(v);line(ctx,[[margins.l,yy],[w-margins.r,yy]],Math.abs(v)<1e-12?"#7b8587":"#dce3de",Math.abs(v)<1e-12?1.4:1);ctx.fillText(fmt(v),margins.l-6,yy+4);}
  ctx.save();ctx.beginPath();ctx.rect(margins.l,margins.t,pw,ph);ctx.clip();
  const p=pts.map(([a,b])=>[px(a),py(b)]);
  if(d.mode!=="dots")line(ctx,p,"#254aa1",2.5);
  const dots=d.mode==="dots"?p:(p.length<9?p:[p[p.length-1]]);
  dots.forEach(([a,b])=>{ctx.beginPath();ctx.arc(a,b,3.2,0,Math.PI*2);ctx.fillStyle=d.mode==="dots"?"#254aa1":"#bc552f";ctx.fill();});ctx.restore();
 }
 canvas.drawPlot=paint;
 if(!canvas.redrawPlot)canvas.redrawPlot=adjustCanvas(canvas,(ctx,w,h)=>canvas.drawPlot(ctx,w,h));else canvas.redrawPlot();
}
function conceptSection(concepts){
 const cards=concepts.map(c=>`<article class="concept-note" id="${escape(conceptAnchor(c.title))}">
   <h3>${math(c.title)}</h3>
   <div class="note-face"><p class="concept-cue">${math(c.body)}</p><div class="concept-rule">${math(c.rule)}</div></div>
   <div class="recall-face" hidden><p class="recall-question">${math(c.check.q)}</p>
     <details class="recall-answer"><summary><span class="when-closed">Reveal answer</span><span class="when-open">Hide answer</span></summary><p>${math(c.check.a)}</p></details>
   </div>
 </article>`).join("");
 return `<section id="ideas"><div class="concept-heading"><h2>Key concepts</h2>
   <div class="study-switch" role="group" aria-label="Concept study mode">
     <button type="button" data-study-mode="notes" aria-pressed="true">Study notes</button>
     <button type="button" data-study-mode="recall" aria-pressed="false">Test yourself</button>
   </div></div><div class="concept-list">${cards}</div></section>`;
}
function bindConcepts(){
 const concepts=$("#ideas");
 const buttons=concepts.querySelectorAll("[data-study-mode]");
 for(const button of buttons){
  button.onclick=()=>{
   const recall=button.dataset.studyMode==="recall";
   for(const b of buttons)b.setAttribute("aria-pressed",String(b===button));
   for(const card of concepts.querySelectorAll(".concept-note")){
    card.querySelector(".note-face").hidden=recall;
    card.querySelector(".recall-face").hidden=!recall;
    if(!recall)card.querySelector("details").open=false;
   }
  };
 }
 const menu=$("#lesson-menu"),toggle=$("#lesson-menu-toggle");
 const small=window.matchMedia("(max-width:700px)");
 function setMenu(expanded){menu.hidden=!expanded;toggle.setAttribute("aria-expanded",String(expanded));}
 function syncMenu(){setMenu(!small.matches);}
 syncMenu();small.addEventListener("change",syncMenu);
 toggle.onclick=()=>setMenu(menu.hidden);
 menu.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>{if(small.matches)setMenu(false);}));
}
const sections=[["ideas","Key concepts"],["examples","Worked examples"],["explore","Interactive explorer"],["practice","Practice"],["reading","Course assignments"]];
function lesson(){
 const id=Number(document.body.dataset.lesson),meta=catalog[id-1],l=courseLessons.find(o=>o.id===id);
 const previous=id>1?catalog[id-2]:null,next=id<35?catalog[id]:null;
 const related=exam.map(([title,ids],i)=>({title,ids,n:i+1})).filter(q=>q.ids.includes(id));
 const exHTML=l.examples.map((e,i)=>`<article class="example" data-example="${i}"><p class="eyebrow">EXAMPLE ${pad(i+1)}</p><h3>${math(e.title)}</h3><p class="prompt">${math(e.prompt)}</p><ol class="steps" aria-live="polite"></ol><div class="example-actions"><button class="button small next-step">Show first step</button><button class="reset-steps quiet" hidden>Start over</button></div></article>`).join("");
 const questions=l.practice.map((q,i)=>`<article class="question" data-question="${i}"><p class="eyebrow">PROBLEM ${pad(i+1)}</p><fieldset><legend>${math(q.prompt)}</legend><div class="choices">${q.options.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"><span class="letter">${"ABCD"[j]}</span><span>${math(o)}</span></label>`).join("")}</div></fieldset><div class="q-actions"><button class="button small primary check">Check answer</button><button class="quiet hint-button" aria-expanded="false">Show hint</button><button class="quiet sol-button" aria-expanded="false">Show solution</button></div><p class="feedback" aria-live="polite"></p><div class="hint note-box" hidden><b>Hint</b><p>${math(q.hint)}</p></div><div class="solution note-box" hidden><b>Worked solution</b><p>${math(q.solution)}</p></div></article>`).join("");
 shell(`<main id="main" class="wrap lesson-page"><div class="crumb"><a href="index.html#lessons">Lesson directory</a> <span>/</span> ${escape(units[meta.unit][0])}</div><div class="lesson-title"><p class="eyebrow"><i class="bar"></i> UNIT ${pad(meta.unit+1)} <span>/</span> LESSON ${pad(id)} OF 35</p><h1>${escape(meta.title)}</h1><p class="summary">${math(l.intro)}</p><a class="reading-badge" href="#reading">Textbook § ${escape(matchSections(meta))}</a></div><div class="lesson-layout"><aside class="side"><div class="side-inner"><button type="button" id="lesson-menu-toggle" aria-expanded="false" aria-controls="lesson-menu">Lesson navigation</button><div id="lesson-menu"><div class="micro">ON THIS PAGE</div><nav aria-label="On this page">${sections.map(([anchor,title])=>`<a href="#${anchor}">${title}</a>`).join("")}</nav><label for="jump">Jump to lesson</label><div class="selectbox"><select id="jump">${catalog.map(m=>`<option value="${m.id}"${m.id===id?" selected":""}>${pad(m.id)} · ${escape(m.title)}</option>`).join("")}</select></div></div></div></aside><div class="lesson-content">${conceptSection(l.concepts)}<section id="examples"><h2>Worked examples</h2>${exHTML}</section><section id="explore"><h2>Interactive explorer</h2><article class="explorer"><h3>${math(l.lab.title)}</h3><p>${math(l.lab.description)}</p><div class="range-row"><label for="parameter">${math(l.lab.label)}</label><output id="param-value" for="parameter"></output></div><input type="range" id="parameter" min="${l.lab.min}" max="${l.lab.max}" step="${l.lab.step}" value="${l.lab.start}"><div class="scale"><span>${l.lab.min}</span><span>${l.lab.max}</span></div><figure class="lab-figure"><figcaption id="plot-label"></figcaption><canvas role="img" id="lab-canvas"></canvas><div id="axis-labels"></div></figure><div class="lab-result" aria-live="polite"><strong id="lab-answer"></strong><p id="lab-detail"></p></div></article></section><section id="practice"><div class="section-head"><h2>Practice</h2><span class="section-count" id="score"></span></div>${questions}</section><section id="reading"><h2>Course assignments</h2><p class="source-note">${bookName}</p>${meta.sections.map(s=>`<div class="assignment"><h3>§ ${s.number} &nbsp; ${escape(s.title)}</h3><p>Starts on p. ${s.page}.${s.exercises?` <strong>Exercises</strong> ${escape(s.exercises)}.`:""}</p></div>`).join("")}${meta.note?`<p>${escape(meta.note)}</p>`:""}<p class="mylab"><strong>MyLab</strong> ${escape(meta.mylab)}</p>${related.length?`<div class="connections"><h3>Fall 2025 exam connections</h3>${related.map(q=>`<p><a href="exam.html">Q${pad(q.n)}</a> ${escape(q.title)}.</p>`).join("")}</div>`:""}</section><nav class="lesson-paging" aria-label="Lesson sequence">${previous?`<a href="${lessonUrl(previous.id)}"><small>PREVIOUS · ${pad(previous.id)}</small>${escape(previous.title)}</a>`:"<span></span>"}${next?`<a href="${lessonUrl(next.id)}"><small>NEXT · ${pad(next.id)}</small>${escape(next.title)}</a>`:`<a href="exam.html"><small>COURSE REVIEW</small>Final exam guide</a>`}</nav></div></div></main>`);
 bindConcepts();
 $("#jump").onchange=e=>location.href=lessonUrl(e.target.value);
 document.querySelectorAll("[data-example]").forEach(card=>{
  const ex=l.examples[Number(card.dataset.example)],list=card.querySelector(".steps"),next=card.querySelector(".next-step"),reset=card.querySelector(".reset-steps");
  let current=0;
  next.onclick=()=>{if(current>=ex.steps.length)return;const li=document.createElement("li");li.innerHTML=math(ex.steps[current++]);list.append(li);next.textContent=`Show step ${current+1} of ${ex.steps.length}`;next.hidden=current===ex.steps.length;reset.hidden=false;if(next.hidden)reset.focus({preventScroll:true});};
  reset.onclick=()=>{current=0;list.replaceChildren();next.hidden=false;reset.hidden=true;next.textContent="Show first step";next.focus({preventScroll:true});};
 });
 const range=$("#parameter");
 function display(){const v=Number(range.value),d=l.lab.evaluate(v);$("#param-value").textContent=String(v);$("#plot-label").innerHTML=math(d.plotLabel);$("#axis-labels").innerHTML=`<span>Horizontal · ${math(d.xLabel)}</span><span>Vertical · ${math(d.yLabel)}</span>`;$("#lab-canvas").setAttribute("aria-label",`${d.plotLabel}. Horizontal: ${d.xLabel}. Vertical: ${d.yLabel}.`);$("#lab-answer").innerHTML=math(d.answer);$("#lab-detail").innerHTML=math(d.detail);plot($("#lab-canvas"),d);}
 range.oninput=display;display();
 const solved=new Set();
 const updateScore=()=>{$("#score").textContent=`${solved.size} of ${l.practice.length} correct`;};updateScore();
 document.querySelectorAll("[data-question]").forEach(card=>{
  const i=Number(card.dataset.question),q=l.practice[i],feedback=card.querySelector(".feedback");
  function toggle(btn,box,shown,hidden){btn.onclick=()=>{box.hidden=!box.hidden;btn.textContent=box.hidden?hidden:shown;btn.setAttribute("aria-expanded",String(!box.hidden));};}
  toggle(card.querySelector(".hint-button"),card.querySelector(".hint"),"Hide hint","Show hint");
  toggle(card.querySelector(".sol-button"),card.querySelector(".solution"),"Hide solution","Show solution");
  card.querySelector(".check").onclick=()=>{const chosen=card.querySelector("input:checked");if(!chosen){feedback.textContent="Choose an answer first.";return;}const correct=Number(chosen.value)===q.correct;
   feedback.textContent=correct?"Correct.":"Try again. You can open the hint for a first step.";feedback.classList.toggle("good",correct);
   if(correct){solved.add(i);const box=card.querySelector(".solution"),btn=card.querySelector(".sol-button");box.hidden=false;btn.textContent="Hide solution";btn.setAttribute("aria-expanded","true");}else solved.delete(i);updateScore();};
  card.querySelectorAll("input").forEach(input=>input.onchange=()=>{feedback.textContent="";solved.delete(i);updateScore();});
 });
 if("IntersectionObserver" in window){
  const links=Array.from(document.querySelectorAll(".side nav a"));
  const ob=new IntersectionObserver(entries=>{const hit=entries.find(e=>e.isIntersecting);if(hit)links.forEach(a=>a.classList.toggle("active",a.hash==="#"+hit.target.id));},{rootMargin:"-3% 0px -65% 0px"});
  sections.forEach(([id])=>ob.observe(document.getElementById(id)));
 }
}
if(page==="index")home();else if(page==="exam")examGuide();else lesson();
if(location.hash){const anchor=document.getElementById(location.hash.slice(1));if(anchor)requestAnimationFrame(()=>anchor.scrollIntoView());}
})();
