'use strict';
const ns='http://www.w3.org/2000/svg';
function svg(parent,name,props={},text=''){
 const e=document.createElementNS(ns,name);
 for(const [k,v] of Object.entries(props))e.setAttribute(k,v);
 if(text)e.textContent=text;
 parent.append(e);return e;
}
const color=t=>t.startsWith('var(')?t:'var(--'+t+')';
function axesBoard(board){
 board.replaceChildren();
 const group=svg(board,'g'), clip=svg(board,'clipPath',{id:'bounds'});
 svg(clip,'rect',{x:36,y:36,width:488,height:220});
 const plot=svg(board,'g',{'clip-path':'url(#bounds)','stroke-linejoin':'round','stroke-linecap':'round'});
 let x0,x1,y0,y1;
 const X=v=>36+488*(v-x0)/(x1-x0),Y=v=>256-220*(v-y0)/(y1-y0);
 function ticks(a,b,n,fn){
   const base=Math.pow(10,Math.floor(Math.log10((b-a)/n)));
   const step=[1,2,2.5,5,10].find(v=>v*base>=(b-a)/n)*base;
   for(let j=Math.ceil(a/step);j<=Math.floor(b/step);j++)fn(+(j*step).toPrecision(8))
 }
 return {
   axes(a,b,c,d){
     [x0,x1,y0,y1]=[a,b,c,d];
     const rule=(val,props)=>svg(group,'line',{...props,stroke:color(val===0?'axis':'grid'),'stroke-width':val===0?1.3:1});
     ticks(a,b,8,v=>{rule(v,{x1:X(v),x2:X(v),y1:36,y2:256});svg(group,'text',{x:X(v),y:276,'text-anchor':'middle'},String(v))});
     ticks(c,d,5,v=>{rule(v,{x1:36,x2:524,y1:Y(v),y2:Y(v)});svg(group,'text',{x:30,y:Y(v)+4,'text-anchor':'end'},String(v))});
   },
   path(points,t='teal',width=2.5,dash=''){
     svg(plot,'polyline',{points:points.map(([x,y])=>X(x).toFixed(2)+','+Y(y).toFixed(2)).join(' '),fill:'none',stroke:color(t),'stroke-width':width,'stroke-dasharray':dash||'none'})
   },
   line(x,y,u,v,t='ink',w=1.5,dash=''){this.path([[x,y],[u,v]],t,w,dash)},
   dot(x,y,t='orange',r=4){svg(plot,'circle',{cx:X(x),cy:Y(y),r,fill:color(t),stroke:color('bg'),'stroke-width':r>=4?1.2:0})},
   text(x,y,text,t='ink',anchor='middle'){svg(board,'text',{x:X(x),y:Y(y),'text-anchor':anchor,style:'fill:'+color(t)},text)},
   fn(f,t='teal',w=2.5,dash=''){this.path(Array.from({length:401},(_,i)=>{const x=x0+(x1-x0)*i/400;return [x,f(x)]}),t,w,dash)}
 }
}
function rich(el,copy){
 copy.split('$').forEach((s,i)=>{
  if(i%2===0){el.append(s);return}
  const item=node('span','$'+s+'$','tex');el.append(item);typeset(item,s)
 })
}
function lab(i,def){
 const host=$('.lab');
 if(!host||Number(host.dataset.lab)!==i)return;
 $('.lab h2').textContent=def.title;
 rich($('.intro'),def.intro);rich($('.take'),def.note);
 const board=$('.board svg'), group=$('.knobs'), stats=$('.stats');
 board.setAttribute('aria-label',def.title);
 const fields=def.controls.map(([id,name,min,max,step,initial])=>{
  const label=node('label'),slider=node('input'),output=node('output');
  slider.type='range';Object.assign(slider,{min,max,step,value:initial,id});slider.setAttribute('aria-label',name);output.htmlFor=id;
  label.htmlFor=id;label.append(node('span',name),output,slider);group.append(label);
  return {id,slider,output,initial}
 });
 function draw(){
  const state={};
  for(const {id,slider,output} of fields){output.value=slider.value;state[id]=Number(slider.value)}
  const values=def.draw(state,axesBoard(board));
  stats.replaceChildren(...values.map(([label,v])=>{const d=node('div');d.append(node('span',label),node('strong',String(v)));return d}))
 }
 group.oninput=draw;
 $('.reset').onclick=()=>{fields.forEach(f=>f.slider.value=f.initial);draw()};
 draw()
}
