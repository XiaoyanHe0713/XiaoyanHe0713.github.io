'use strict';
(()=>{
 const board=$('.contour .plot svg'),rate=$('#rate'),play=$('#play');
 const start=[-.727,-.62],steps=21;
 let [u,q]=start,k=steps,timer=null,dragging=false,surface=true;
 const N='http://www.w3.org/2000/svg';
 const add=(parent,tag,attrs,text)=>{
  const el=document.createElementNS(N,tag);
  for(const [key,v] of Object.entries(attrs))el.setAttribute(key,v);
  if(text)el.textContent=text;
  parent.append(el);return el
 };
 // q = sqrt(10) v, so the height is proportional to u² + q².
 // The second projection gives u and v the same physical scale.
 const angle=-.445,co=Math.cos(angle),si=Math.sin(angle);
 const flat=[351*co,-351*si/Math.sqrt(10),351*si,351*co/Math.sqrt(10),0,201];
 const raised=[316,103,-99,125,90,272];
 const project=(a,b,base=false)=>{
  const [A,B,C,D,H,Y]=surface?raised:flat;
  return [365+A*a+B*b,Y+C*a+D*b-(base?0:H)*(a*a+b*b)]
 };
 const defs=add(board,'defs',{});
 const landscape=add(board,'g',{'aria-hidden':true}),trail=add(board,'g',{});
 const dot=add(board,'g',{class:'handle',role:'button',tabindex:0,'aria-label':'Starting point. Drag or use arrow keys to move. Press Enter to replay.'});
 const fmt=p=>p.map(x=>x.toFixed(2)).join(',');
 function sequence(fn,a,b,n){
  return Array.from({length:n+1},(_,j)=>fmt(fn(a+(b-a)*j/n))).join(' ')
 }
 function line(group,points,props){
  return add(group,'polyline',{points,fill:'none','stroke-linejoin':'round','stroke-linecap':'round',...props})
 }
 function ring(r,base=false){
  return sequence(t=>project(r*Math.cos(t),r*Math.sin(t),base),0,2*Math.PI,180)
 }
 function grid(){
  landscape.replaceChildren();defs.replaceChildren();
  const grad=add(defs,'linearGradient',{id:'slope',x1:'0%',y1:'0%',x2:'24%',y2:'100%'});
  for(const [offset,color] of [[0,'--mist'],[.5,'--water'],[1,'--sea']])add(grad,'stop',{offset,'stop-color':'var('+color+')'});
  const plane=add(landscape,'g',{stroke:'var(--coordinate)','stroke-width':1,opacity:.45});
  if(surface){
   for(let i=0;i<4;i++){
    const r=.89-.12*i;
    line(plane,ring(r,true),{opacity:.8-i*.14,'stroke-dasharray':'4 4'});
   }
   for(const sign of [-1,1]){
    const a=project(sign,0),b=project(sign,0,true);
    line(plane,[fmt(a),fmt(b)].join(' '),{'stroke-dasharray':'3.5 5'});
   }
  }
  const geometry=add(landscape,'g',{});
  if(surface){
   // Project successive strips of the bowl in depth order.
   const a=raised[0],b=raised[1],r=Math.hypot(a,b),c=a/r,s=b/r;
   const strip=z=>{
    const t=Math.sqrt(Math.max(0,1-z*z));
    return sequence(x=>project(c*x-s*z,s*x+c*z),-t,t,80)
   };
   const width=150;
   let prev=strip(-1);
   function rgbMix(l,r,t){return 'color-mix(in srgb, var(--'+l+') '+(100-100*t).toFixed(2)+'%, var(--'+r+'))'}
   for(let j=1;j<=width;j++){
    const z=j*2/width-1,next=strip(z);
    const fill=z<0?rgbMix('mist','water',1+z):rgbMix('water','sea',Math.min(1,z*1.18));
    add(geometry,'polygon',{points:prev+' '+next.split(' ').reverse().join(' '),fill,stroke:fill,'stroke-width':1.5,opacity:1});
    prev=next
   }
   // Each wire lies on the objective, with the outer rim marking f = 1/2.
   for(let d=0;d<2;d++){
    for(let j=-22;j<=22;j++){
     const z=j/23,t=Math.sqrt(1-z*z);
     const pts=sequence(v=>project(d?v:z,d?z:v),-t,t,64);
     line(geometry,pts,{stroke:'var(--wire)','stroke-width':j%5===0?1.14:.85,opacity:j%5===0?.8:.58})
    }
   }
   line(geometry,ring(1),{stroke:'var(--wire)','stroke-width':1.7,opacity:.95});
  }else{
   line(geometry,ring(1),{fill:'url(#slope)',opacity:.58});
   for(let i=22;i>=1;i--){
    line(geometry,ring(i/22),{stroke:'var(--wire)','stroke-width':i%3?1.05:1.5,fill:'var(--water)','fill-opacity':.055,opacity:.38+.52*(1-i/22)})
   }
  }
 }
 function draw(n){
  k=n;trail.replaceChildren();
  const h=Number(rate.value);$('#descent output').value=h.toFixed(2);
  const pts=Array.from({length:n+1},(_,j)=>project(u*(1-h)**j,q*(1-10*h)**j));
  for(const [stroke,width] of [['var(--rim)',6.2],['var(--hot)',3.6]])
    line(trail,pts.map(fmt).join(' '),{stroke,'stroke-width':width});
  const [x,y]=project(0,0),[sx,sy]=pts[0];
  for(let j=1;j<pts.length;j++){
    const [a,b]=pts[j];
    if(Math.hypot(a-x,b-y)>11 || (j===k&&k<steps)){
      add(trail,'circle',{cx:a,cy:b,r:j<8?5.8:4.3,fill:'var(--hot)',stroke:'var(--rim)','stroke-width':1.9});
    }
  }
  dot.setAttribute('transform','translate('+sx+','+sy+')');
  add(trail,'circle',{cx:x,cy:y,r:7.6,fill:'var(--point)',stroke:'var(--rim)','stroke-width':2.7});
  const startLeft=sx<x;
  const dx=startLeft?-13:13;
  for(const [cx,cy,label,align] of [[x+13,y-13,'x∗','start'],[Math.min(696,Math.max(39,sx+dx)),sy<47?sy+32:sy-15,'x₀',startLeft?'end':'start']]){
    if(label==='x₀'&&Math.hypot(sx-x,sy-y)<35)continue;
    add(trail,'text',{x:cx,y:cy,fill:'var(--point)',stroke:'var(--rim)','stroke-width':4,'paint-order':'stroke','text-anchor':align},label)
  }
 }
 add(dot,'circle',{r:23,fill:'transparent'});
 add(dot,'circle',{r:15.5,fill:'var(--hot)',opacity:.2});
 add(dot,'circle',{r:9.3,stroke:'var(--rim)','stroke-width':2.9,fill:'var(--hot)'});
 function stop(){
  clearInterval(timer);timer=null;play.classList.remove('playing');play.setAttribute('aria-label','Replay gradient descent')
 }
 play.onclick=()=>{
  if(timer){stop();play.setAttribute('aria-label','Continue gradient descent');return}
  if(k>=steps)draw(0);
  play.classList.add('playing');play.setAttribute('aria-label','Pause gradient descent');
  timer=setInterval(()=>{draw(k+1);if(k>=steps)stop()},175)
 };
 $('#restore').onclick=()=>{stop();[u,q]=start;rate.value='0.18';draw(steps)};
 rate.oninput=()=>{stop();draw(steps)};
 for(const btn of [$('#bowl'),$('#map')])btn.onclick=()=>{
  surface=btn.id==='bowl';$('#bowl').setAttribute('aria-pressed',String(surface));$('#map').setAttribute('aria-pressed',String(!surface));grid();draw(k)
 };
 function set(X,Y){
  stop();
  const [A,B,C,D,H,y0]=surface?raised:flat;
  const r=Math.hypot(A,B),c=A/r,s=B/r;
  const m=Math.min(1,Math.max(-1,(X-365)/r));
  const slope=D*c-C*s,delta=Y-y0-(C*c+D*s)*m+H*m*m;
  const z=H?2*delta/(slope+Math.sqrt(Math.max(0,slope*slope-4*H*delta))):delta/slope;
  const bound=Math.sqrt(1-m*m),p=Math.max(-bound,Math.min(bound,z,H?slope/(2*H):Infinity));
  u=c*m-s*p;q=s*m+c*p;
  draw(steps)
 }
 dot.onkeydown=e=>{
  const dirs={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]};
  if(e.key==='Enter'||e.key===' '){e.preventDefault();play.click();return}
  if(!dirs[e.key])return;
  e.preventDefault();const [dx,dy]=dirs[e.key],[sx,sy]=project(u,q);set(sx+dx,sy+dy)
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
 grid();draw(k)
})();
