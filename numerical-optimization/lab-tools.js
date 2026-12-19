// Saved measurements come from the same Python text that the reader can export.
(()=>{
'use strict';
const id=v=>document.getElementById(v);
const filters=[...document.querySelectorAll('[data-part]')];
for(const button of filters) button.onclick=()=>{
  for(const other of filters)other.setAttribute('aria-pressed',String(button===other));
  for(const part of document.querySelectorAll('[data-group]'))part.hidden=button.dataset.part!=='all'&&part.dataset.group!==button.dataset.part;
};
const spec=window.comparison;
if(!spec)return;
const options=[id('setting0'),id('setting1')];
const input=id('probe'),plot=id('trace'),player=id('playLab'),secondary=id('profile');
const {methods,controls,target}=spec, colors=['var(--c0)','var(--c1)','var(--c2)'];
const log=spec.scale==='log',wideX=spec.chapter===3;
let timer,row,positions,selection,traceScale,coordinate,lower,upper,table;
const fmt=n=>{
  if(n===0)return '0';
  if(Math.abs(n)>=10000||Math.abs(n)<.001)return n.toExponential(2).replace(/\.?0+e/,'e').replace('e+','e');
  return String(Number(n.toPrecision(4)));
};
const label=n=>n===0?'0':Math.abs(n)<0.01||Math.abs(n)>9999?n.toExponential(1).replace('.0e','e').replace('e+','e'):String(Number(n.toPrecision(3)));
const fix=v=>Number(v.toFixed(3));
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const text=(x,y,str,align='middle',style='')=>'<text class="'+style+'" x="'+fix(x)+'" y="'+fix(y)+'" text-anchor="'+align+'">'+escape(str)+'</text>';
const line=(x1,y1,x2,y2,stroke,extra='')=>'<path d="M'+fix(x1)+' '+fix(y1)+'L'+fix(x2)+' '+fix(y2)+'" stroke="'+stroke+'" '+extra+'/>';
const point=(x,y,i,s=4.2)=>'<g fill="'+colors[i]+'" stroke="var(--curve-bg)" stroke-width="1.2" transform="translate('+fix(x)+','+fix(y)+')">'+(i===0?'<circle r="'+s+'"/>':'<rect width="'+2*s+'" height="'+2*s+'" x="-'+s+'" y="-'+s+'" transform="rotate('+(i===2?45:0)+')"/>')+'</g>';
function legend(name,i){
  return '<span class="swatch" data-m="'+i+'" style="--color:'+(colors[i]||'var(--cr)')+'">'+escape(name)+'</span>';
}
function ticks(lo,hi,intervals){
  let raw=(hi-lo)/intervals;
  if(!raw)return [lo];
  const magnitude=10**Math.floor(Math.log10(raw)),step=magnitude*([1,2,2.5,5,10].find(n=>n>=raw/magnitude)||10);
  const values=[];
  for(let i=Math.ceil(lo/step-1e-10);i<=Math.floor(hi/step+1e-10);i++)values.push(i*step);
  return values;
}
function draw(el,series,xtitle,ytitle,main){
  const W=el.clientWidth,H=el.clientHeight;
  if(W<140||H<100)return;
  const left=W<400?53:67,right=W-22,top=37,bottom=H-46;
  const all=series.flat(),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);
  if(main&&target!==null)ys.push(target);
  const isLog=log&&main,stretch=main&&wideX;
  let loX=Math.min(...xs),hiX=Math.max(...xs),lo=Math.min(...ys),hi=Math.max(...ys);
  if(loX===hiX){loX--;hiX++}
  if(!main){
    const d=.035*(hiX-loX);loX-=d;hiX+=d;
  }
  if(isLog){
    hi=Math.ceil(Math.log10(Math.max(hi,1e-12)));
    lo=Math.min(hi-1,Math.floor(Math.log10(Math.max(lo,1e-14))));
  }else{
    if(main)lo=0;
    const margin=(hi-lo||1)*.065;
    if(!main)lo-=margin;
    hi+=margin;
  }
  if(!main&&[6,7].includes(spec.chapter)){
    const units=Math.max((hiX-loX)/(right-left),(hi-lo)/(bottom-top));
    const cx=(loX+hiX)/2,cy=(lo+hi)/2;
    loX=cx-units*(right-left)/2;hiX=2*cx-loX;
    lo=cy-units*(bottom-top)/2;hi=2*cy-lo;
  }
  const px=x=>stretch?Math.log1p(x):x;
  const X=x=>left+(right-left)*(px(x)-px(loX))/(px(hiX)-px(loX));
  const Y=y=>bottom-(bottom-top)*((isLog?Math.log10(Math.max(10**lo,y)):y)-lo)/(hi-lo);
  let html=text(12,19,ytitle,'start','plotlabel')+text(W/2,H-7,xtitle,'middle','plotlabel');
  let vTicks;
  if(isLog){
    vTicks=[lo];const step=Math.ceil((hi-lo)/(H<260?4:5));
    for(let v=hi;v>lo;v-=step)if(v-lo>=0.5*step)vTicks.push(v);
    vTicks=vTicks.map(v=>10**v);
  }else vTicks=ticks(lo,hi,5);
  for(const y of vTicks){
    html+=line(left,Y(y),right,Y(y),y===0?'var(--axis)':'var(--line)');
    html+=text(left-8,Y(y)+4,isLog&&Math.abs(Math.log10(y))>=2?'1e'+Math.round(Math.log10(y)):label(y),'end');
  }
  const hTicks=stretch?[0,1,3,10,30,100,300,1000,3000].filter(v=>v<=hiX):ticks(loX,hiX,Math.max(3,Math.min(10,Math.floor((right-left)/47))));
  let prev=-100;
  for(const x of hTicks){
    if(X(x)-prev<32)continue;
    prev=X(x);
    html+=line(X(x),top,X(x),bottom,'var(--line)','stroke-dasharray="2 4"');
    html+=text(X(x),bottom+18,label(x));
  }
  if(main&&target!==null)html+=line(left,Y(target),right,Y(target),'var(--muted)','stroke-width="1.4" stroke-dasharray="6 5"');
  for(const [i,curve] of series.entries()){
    const ref=i===methods.length;
    const path=curve.map(([x,y],k)=>(k?'L':'M')+fix(X(x))+' '+fix(Y(y))).join(' ');
    html+='<path d="'+path+'" stroke="'+(ref?'var(--cr)':colors[i])+'" fill="none" stroke-width="'+(ref?1.65:2.25)+'" stroke-linecap="round" stroke-linejoin="round" '+(ref?'stroke-dasharray="6 5"':'')+'/>';
    if(!main&&!ref){
      const stride=Math.max(1,Math.ceil(curve.length/14));
      for(let j=0;j<curve.length;j+=stride)html+=point(X(curve[j][0]),Y(curve[j][1]),i,2.75);
      html+=point(X(curve.at(-1)[0]),Y(curve.at(-1)[1]),i,4.4);
    }
  }
  if(main){
    html+='<g id="indicator"></g>';traceScale={X,Y,top,bottom};lower=lo;upper=hi;
  }
  el.innerHTML=html;
}
function mark(){
  if(!traceScale)return;
  const {X,Y,top,bottom}=traceScale;
  coordinate=positions[Number(input.value)];tintTrack(input);
  id('read').textContent=spec.chapter===1?'j = '+coordinate+' · h = 1e−'+coordinate:fmt(coordinate);
  input.setAttribute('aria-valuetext',fmt(coordinate)+' · '+spec.xaxis);
  let html=line(X(coordinate),top,X(coordinate),bottom,'var(--axis)','stroke-width="1.5"');
  row.traces.forEach((curve,i)=>{
    const [x,y]=curve.findLast(pair=>pair[0]<=coordinate);
    html+=point(X(x),Y(y),i);
    const cell=table.rows[i].cells[1];
    cell.textContent=fmt(y);cell.title='Recorded at '+x+' · '+y;
  });
  id('indicator').innerHTML=html;
}
function refresh(){
  draw(plot,row.traces,spec.xaxis,spec.yaxis,true);
  if(secondary)draw(secondary,row.view.traces,row.view.x,row.view.y,false);
  mark();
  const clipped=log&&row.traces.some(t=>t.some(v=>v[1]<10**lower));
  id('legendNote').textContent=(target===null?'The final column uses the last recorded point.':'First hit gives the first horizontal coordinate at or below '+fmt(target)+' (dashed line). A dash means it was never reached.')+
    (log?' The vertical scale is logarithmic.':'')+(clipped?' Values below '+fmt(10**lower)+' appear at the lower edge.':'')+
    (wideX?' Horizontal spacing uses log(1 + calls).':'')+
    ([3,7,11].includes(spec.chapter)?' Each marker uses the latest recorded point up to the cursor.':'');
}
function stop(){
  clearInterval(timer);timer=null;player.classList.remove('playing');player.setAttribute('aria-label','Play history');
}
function save(idName,ext,src){
  const a=id(idName);
  if(a.href.startsWith('blob:'))URL.revokeObjectURL(a.href);
  a.href=URL.createObjectURL(new Blob([src],{type:ext==='csv'?'text/csv;charset=utf-8':'text/plain;charset=utf-8'}));
  a.download='ma574-lab-'+spec.chapter+'-'+selection.map(x=>x+1).join('-')+(idName==='viewLink'?'-detail':'')+'.'+ext;
}
function render(){
  stop();
  selection=options.map(s=>s.selectedIndex);
  row=spec.rows[selection[0]*controls[1][1].length+selection[1]];
  positions=[...new Set(row.traces.flat().map(pair=>pair[0]))].sort((a,b)=>a-b);
  input.max=positions.length-1;input.value=input.max;
  table=document.querySelector('.results tbody');
  table.innerHTML='';
  const rows=[['method',...controls.map(c=>c[0]),spec.xaxis,spec.yaxis]];
  const choices=selection.map((v,j)=>controls[j][1][v]);
  for(const [i,curve] of row.traces.entries()){
    const hit=curve.find(([x,y])=>y<=target);
    const best=Math.min(...curve.map(p=>p[1]));
    const tr=table.insertRow();
    const th=document.createElement('th');th.scope='row';th.innerHTML=legend(methods[i],i);
    tr.append(th);tr.insertCell();
    const bestCell=tr.insertCell();
    bestCell.textContent=fmt(best);
    const at=document.createElement('small');at.textContent='at '+curve.find(([x,y])=>y===best)[0];
    bestCell.append(at);
    tr.insertCell().textContent=target===null?fmt(curve.at(-1)[1]):hit?fmt(hit[0]):'—';
    for(const [x,y] of curve)rows.push([methods[i],...choices,x,y]);
  }
  if(secondary){
    id('secondTitle').textContent=row.view.title;
    secondary.setAttribute('aria-label',row.view.title+' · '+row.view.y+' by '+row.view.x);
    id('secondLegend').innerHTML=methods.map(legend).join('')+(row.view.reference?legend(row.view.reference,'r'):'');
  }
  const source=spec.source.replace(/^([AB])\s*=.*$/gm,(_,v)=>v+' = '+JSON.stringify(choices[v==='A'?0:1]));
  id('source').textContent=source;
  id('copySource').textContent='Copy code';
  save('pyLink','py',source);
  const field=v=>/[",\n]/.test(v)?'"'+String(v).replaceAll('"','""')+'"':String(v);
  if(secondary){
    const v=row.view;
    const pane=[['series',...controls.map(c=>c[0]),v.x,v.y]];
    v.traces.forEach((curve,i)=>curve.forEach(pair=>pane.push([methods[i]||v.reference,...choices,...pair])));
    save('viewLink','csv',pane.map(r=>r.map(field).join(',')).join('\n')+'\n');
  }
  save('csvLink','csv',rows.map(r=>r.map(field).join(',')).join('\n')+'\n');
  refresh();
}
function reset(){
  options.forEach((o,j)=>o.selectedIndex=controls[j][1].indexOf(spec.initial[j]));
  render();
}
id('openPy').onclick=()=>{document.querySelector('#implementation details').open=true};
id('copySource').onclick=async function(){
  try{await navigator.clipboard.writeText(id('source').textContent);this.textContent='Copied'}
  catch{
    const range=document.createRange();range.selectNodeContents(id('source'));
    const selected=window.getSelection();selected.removeAllRanges();selected.addRange(range);this.textContent='Selected';
  }
};
id('legend').innerHTML=methods.map(legend).join('');
id('hit').textContent=target===null?'Final':'First hit';
id('restoreLab').onclick=reset;
options.forEach(s=>s.onchange=render);
input.oninput=()=>{stop();mark()};
player.onclick=()=>{
  if(timer)return stop();
  if(input.value===input.max)input.value=0;
  mark();player.classList.add('playing');player.setAttribute('aria-label','Pause history');
  timer=setInterval(()=>{
    input.value=Number(input.value)+1;mark();if(input.value===input.max)stop();
  },Math.max(28,Math.min(300,4500/positions.length)));
};
function pick(e){
  stop();
  const x=e.clientX-plot.getBoundingClientRect().left;
  const dist=v=>Math.abs(traceScale.X(v)-x);
  input.value=positions.reduce((best,p,j)=>dist(p)<dist(positions[best])?j:best,0);
  mark();
}
plot.onpointerdown=e=>{plot.setPointerCapture(e.pointerId);pick(e)};
plot.onpointermove=e=>{if(plot.hasPointerCapture(e.pointerId))pick(e)};
reset();
new ResizeObserver(refresh).observe(plot);
})();
