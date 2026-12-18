'use strict';
(()=>{
 const board=$('.plot svg'),rate=$('#rate'),play=$('#play');
 const center=[262,137],a=-.4,c=Math.cos(a),s=Math.sin(a);
 const [x,y]=center,steps=21;
 const start=[-192,-69];
 let u=start[0],v=start[1],k=steps,timer=null,dragging=false;
 function add(parent,tag,attrs,text){
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,v] of Object.entries(attrs))el.setAttribute(key,v);
  if(text)el.textContent=text;
  parent.append(el);return el
 }
 const grid=add(board,'g',{stroke:'var(--axis)','stroke-width':.65,opacity:.34});
 for(let j=0;j<480;j+=24)add(grid,'path',{d:'M'+j+' 0v310 M0 '+j+'h480'});
 const rings=add(board,'g',{transform:'translate('+x+' '+y+') rotate('+a*180/Math.PI+')'});
 for(let i=18;i>=1;i--){
   const r=6+i*21;
   add(rings,'ellipse',{rx:r,ry:r/Math.sqrt(10),fill:'var(--wash)','fill-opacity':i>13?.015:i>8?.038:.085,stroke:'var(--teal)','stroke-opacity':Math.max(.12,1-i*.058),'stroke-width':1.3});
 }
 const path=add(board,'g',{}),dot=add(board,'g',{'class':'handle',role:'button',tabindex:0,'aria-label':'Starting point. Use arrow keys to move.'});
 add(dot,'circle',{r:18,fill:'transparent'});add(dot,'circle',{r:8,stroke:'var(--bg)','stroke-width':3,fill:'var(--orange)'});
 function draw(n){
  k=n;path.replaceChildren();
  const h=Number(rate.value);$('output').value=h.toFixed(2);
  const pts=Array.from({length:n+1},(_,j)=>{
   const U=u*(1-h)**j,V=v*(1-10*h)**j;
   return [x+c*U-s*V,y+s*U+c*V]
  });
  const d=pts.map(([x,y])=>x+','+y).join(' ');
  for(const [stroke,width] of [['var(--bg)',5],['var(--orange)',2.8]])add(path,'polyline',{points:d,fill:'none',stroke,'stroke-width':width,'stroke-linejoin':'round'});
  pts.slice(1).forEach(([cx,cy],j)=>add(path,'circle',{cx,cy,r:j<8?4.7:3.2,fill:'var(--orange)',stroke:'var(--bg)','stroke-width':1.5}));
  const [sx,sy]=pts[0];dot.setAttribute('transform','translate('+sx+','+sy+')');
  add(path,'circle',{cx:x,cy:y,r:6,fill:'var(--teal)',stroke:'var(--bg)','stroke-width':2});
  for(const [cx,cy,label] of [[x+12,y-8,'x∗'],[sx-9,sy<42?sy+30:sy-16,'x₀']])
   add(path,'text',{x:cx,y:cy,fill:'var(--ink)',stroke:'var(--bg)','stroke-width':3,'paint-order':'stroke'},label);
 }
 function stop(){
  clearInterval(timer);timer=null;play.classList.remove('playing');play.setAttribute('aria-label','Replay gradient descent')
 }
 play.onclick=()=>{
  if(timer){stop();play.setAttribute('aria-label','Continue gradient descent');return}
  if(k>=steps)draw(0);
  play.classList.add('playing');play.setAttribute('aria-label','Pause gradient descent');
  timer=setInterval(()=>{draw(k+1);if(k>=steps)stop()},175)
 };
 $('#restore').onclick=()=>{stop();[u,v]=start;rate.value='0.18';draw(steps)};
 rate.oninput=()=>{stop();draw(steps)};
 function set(X,Y){
  stop();
  const dx=Math.max(40,Math.min(440,X))-x,dy=Math.max(34,Math.min(273,Y))-y;
  const scale=Math.max(1,Math.hypot(dx/196,dy/111));
  u=(c*dx+s*dy)/scale;v=(-s*dx+c*dy)/scale;
  draw(steps)
 }
 dot.onkeydown=e=>{
  const dirs={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]};
  if(!dirs[e.key])return;
  e.preventDefault();const [dx,dy]=dirs[e.key];set(x+u*c-v*s+dx,y+u*s+v*c+dy)
 };
 function pointer(e){
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(board.getScreenCTM().inverse());set(p.x,p.y)
 }
 board.onpointerdown=e=>{
  if(e.pointerType==='touch'&&!dot.contains(e.target))return;
  dragging=true;board.setPointerCapture(e.pointerId);pointer(e)
 };
 board.onpointermove=e=>{if(dragging)pointer(e)};
 board.onlostpointercapture=()=>dragging=false;
 draw(k)
})();
