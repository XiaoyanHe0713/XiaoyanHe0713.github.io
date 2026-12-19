'use strict';
(()=>{
const $=(s,node=document)=>node.querySelector(s);
const all=(s,node=document)=>Array.from(node.querySelectorAll(s));
if(window.katex){
  for(const node of all('.tex')){
    const displayMode=node.classList.contains('blockmath');
    try{
      katex.render(node.textContent,node,{displayMode,throwOnError:true,strict:'error',trust:false});
    }catch(e){node.classList.add('error');console.error(e)}
  }
}
const dialog=$('#search'),box=$('#query'),results=$('#results');
const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[–—-]/g,' ');
function search(){
  const words=normal(box.value.trim()).split(/\s+/).filter(Boolean);
  const list=[];
  for (const [no,title,h,url,s] of window.dgIndex){
    const name=normal(title+' '+h),txt=normal(s);
    if(!words.every(w=>name.includes(w)||txt.includes(w)))continue;
    let pos=words.length?Math.max(0,txt.indexOf(words[0])-55):0;
    if(pos>0)pos=s.indexOf(' ',pos)+1;
    list.push({no,title,h,url,text:(pos?'…':'')+s.slice(pos,pos+140)+'…',weight:words.filter(w=>name.includes(w)).length});
  }
  results.replaceChildren();
  if(!words.length || !list.length){
    const p=document.createElement('p');
    p.textContent=words.length?'No matches. Try a shorter term.':'Search all chapters or choose a topic';
    results.append(p);
    if(!words.length) for(const word of ['pressure','quadrature','scaling','Davis–Yin','Anderson','entropy','conservation','metric','experiments']){
      const b=document.createElement('button');b.textContent=word;b.onclick=()=>{box.value=word;search();box.focus()};results.append(b);
    }
  }else{
    for (const r of list.sort((a,b)=>b.weight-a.weight)){
      const a=document.createElement('a');a.href=r.url;
      for(const [tag,s] of [['small',r.no+' · '+r.title],['strong',r.h],['span',r.text]]){
        const el=document.createElement(tag);el.textContent=s;a.append(el)
      }
      a.onclick=()=>dialog.close();results.append(a);
    }
  }
  results.scrollTop=0;
}
function openSearch(){dialog.showModal();search();box.select();box.focus()}
$('#find').onclick=openSearch;
$('#close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
  if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
});
box.addEventListener('input',search);
box.addEventListener('keydown',e=>{if(e.key==='Enter')$('#results a')?.click()});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}});
if($('article')){
  const headings=all('article h2'),links=all('.rail a');
  const btn=$('.fold'),folds=all('article details:not(.outline)');
  function update(){
    let n=0;
    headings.forEach((h,i)=>{if(h.getBoundingClientRect().top<=135)n=i});
    links.forEach((e,i)=>e.classList.toggle('here',i===n));
    $('#progress').style.transform='scaleX('+(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';
  }
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  btn.onclick=()=>{const expand=folds.some(f=>!f.open);folds.forEach(f=>f.open=expand);update()};
  folds.forEach(d=>d.addEventListener('toggle',()=>{btn.textContent=folds.every(f=>f.open)?'Collapse all solutions':'Expand all solutions';update()}));
  window.addEventListener('beforeprint',()=>folds.forEach(d=>{d.dataset.prior=d.open;d.open=true}));
  window.addEventListener('afterprint',()=>folds.forEach(d=>d.open=d.dataset.prior==='true'));
  update();
}
const ink='#243e59',teal='#00796c',dark='#034f49',orange='#b75128',blue='#5264a3',gray='#627381',linegray='#c3d1ce';
const fmt=(v,n=2)=> (Math.abs(v)<.5*10**(-n)?0:v).toFixed(n).replace('-','−');
function graph(node,xrange,yrange,xticks,yticks,legend,alt){
  const [x0,x1]=xrange,[y0,y1]=yrange;
  const X=x=>55+394*(x-x0)/(x1-x0),Y=y=>210-188*(y-y0)/(y1-y0);
  let svg='<svg role="img" viewBox="0 0 488 267" aria-label="'+alt+'">';
  function line(x,y,u,v,color=ink,dash='',w=1.5){
    svg+='<line x1="'+X(x)+'" y1="'+Y(y)+'" x2="'+X(u)+'" y2="'+Y(v)+'" stroke="'+color+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>'
  }
  function label(x,y,s,anchor='middle',color=gray){
    svg+='<text font-size="15" text-anchor="'+anchor+'" x="'+x+'" y="'+y+'" fill="'+color+'">'+s+'</text>'
  }
  function curve(f,clr,dash='',lo=x0,hi=x1,thick=3){
    let a=[];
    for(let i=0;i<=120;i++){
      let x=lo+(hi-lo)*i/120,y=f(x);
      a.push([x,y])
    }path(a,clr,dash,thick);
  }
  function path(a,clr,dash='',w=3){
    svg+='<polyline fill="none" stroke-linejoin="round" points="'+a.map(([x,y])=>X(x)+','+Y(y)).join(' ')+'" stroke="'+clr+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>'
  }
  function circle(x,y,c,r=5,open=false){
    svg+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="'+r+'" fill="'+(open?'#fff':c)+'" stroke="'+(open?c:'#fff')+'" stroke-width="2"/>'
  }
  function rect(x,y,u,v,color){
    svg+='<rect x="'+X(x)+'" y="'+Y(v)+'" width="'+(X(u)-X(x))+'" height="'+(Y(y)-Y(v))+'" fill="'+color+'" fill-opacity=".09"/>'
  }
  for(let t of xticks){let [x,s]=Array.isArray(t)?t:[t,t];line(x,y0,x,y1,linegray,'3 5',1);label(X(x),231,s)}
  for(let t of yticks){let [y,s]=Array.isArray(t)?t:[t,t];line(x0,y,x1,y,linegray,y===0?'':'3 5',y===0?1.8:1);label(43,Y(y)+5,s,'end')}
  function done(){
    let adv=0,total=legend.reduce((a,[s])=>a+8*s.length+49,0)-15;
    for (const [s,c,dash=''] of legend){
      let x=(488-total)/2+adv;
      svg+='<path d="M'+x+' 256h24" stroke="'+c+'" stroke-width="3" stroke-dasharray="'+dash+'"/>';
      label(x+30,261,s,'start',c);adv+=8*s.length+49
    }
    node.innerHTML=svg+'</svg>'
  }
  return {line,circle,curve,path,label,rect,done,X,Y};
}
function draw(fig){
  const node=$('.plot',fig),inputs=all('input',fig),key=fig.dataset.plot;
  const [a,b]=inputs.map(el=>+el.value);
  inputs.forEach((el,i)=>all('output',fig)[i].textContent=fmt(+el.value,(el.step.split('.')[1]||'').length));
  let message='';
  if(key==='samples'){
    const u=[a,.4,1],m=(a+1.4)/3,t=a<0?m/(m-a):1;
    const v=u.map(x=>m+t*(x-m)),w=a<0?[0,.4+a/2,1+a/2]:u;
    const g=graph(node,[-1.04,1.04],[-.65,1.15],[[-1,'Left'],[0,'Middle'],[1,'Right']],[-.5,0,.5,1],[['Input',orange,'7 5'],['Scale',blue],['Closest',teal]],'Density over the span of the three sample locations');
    g.rect(-1.04,-.65,1.04,0,orange);
    [[u,orange,'7 5'],[v,blue,''],[w,teal,'']].forEach(([[l,m,r],c,d],i)=>{
      g.curve(x=>m+.5*(r-l)*x+.5*(l-2*m+r)*x*x,c,d,-1,1,i===2?3.6:2.6);
      [l,m,r].forEach((p,j)=>g.circle(j-1,p,c,7-i*1.4,i<2))
    });
    g.done();
    message=a<0?'Mean '+fmt(m,3)+' · Closest samples ('+w.map(q=>fmt(q,3)).join(', ')+'). Both repairs keep the mean.':'All samples satisfy the bound. Both repairs leave the input unchanged.';
  }else if(key==='dg'){
    const A=1+b*(a-1.2),B=.2+3*b*(.8-a),L=A-B,R=A+B;
    const g=graph(node,[0,1],[-2,7.2],[[0,'Left'],[.5,'Center'],[1,'Right']],[-2,0,2,4,6],[['Before',ink,'6 4'],['After',teal],['Mean',blue,'3 3']],'Density before and after one forward Euler update');
    g.rect(0,-2,1,0,orange);
    g.line(0,.8,1,1.2,ink,'6 4',2.7);g.line(0,A,1,A,blue,'3 3',2.5);g.line(0,L,1,R,teal,'',3.4);
    g.circle(0,L,teal);g.circle(1,R,R<0?orange:teal);g.done();
    message='Mean '+fmt(A,3)+' · Left '+fmt(L,3)+' · Right '+fmt(R,3)+'. '+(R<=1e-10?'The right face fails strict positivity.':'Both faces have positive density.');
  }else if(key==='energy'){
    const t=Math.sqrt(.45/(1+a)),x=Math.sqrt(.45);
    const lo=-1.1,hi=1.15;
    const g=graph(node,[0,1],[lo,hi],[0,.25,.5,.75,1],[-1,-.5,0,.5,1],[['Available I',ink],['Required I',orange],['Allowed θ',teal]],'Internal energy versus the scaling factor, with the feasible interval highlighted');
    g.rect(0,lo,t,hi,teal);g.curve(v=>1-2*v*v,ink);g.curve(v=>.1+2*a*v*v,orange,'',0,a>0?Math.min(1,Math.sqrt((hi-.1)/(2*a))):1);
    g.line(t,lo,t,1-2*t*t,teal,'4 3',2);g.circle(t,1-2*t*t,teal,6);g.done();
    message='Maximum θ ≈ '+fmt(t,4)+' · Momentum magnitude ≈ '+fmt(2*t,4)+'. The original bound alone allows θ ≈ '+fmt(x,4)+'.';
  }else if(key==='dys'){
    const e=2**(-a),A=[-e,2+e],B=[0,2+e],Y=[1-2*e,3];
    const g=graph(node,[-1.3,1.45],[.5,3.4],[-1,-.5,0,.5,1],[1,1.5,2,2.5,3],[['Auxiliary Y',ink],['Fit A',orange],['Bound B',teal]],'First versus second sample. The line has sum two. The shaded region satisfies both lower bounds.');
    g.rect(0,.5,1.45,3.4,teal);g.line(-1.3,3.3,1.45,.55,blue,'6 4',2);g.line(0,.5,0,3.4,teal,'',1.4);
    g.line(...A,...B,orange,'4 2',2);g.circle(...Y,ink,7);g.circle(...A,orange,6,true);g.circle(...B,teal,4);g.done();
    message='Y = ('+fmt(Y[0],3)+', 3) · A = ('+fmt(A[0],3)+', '+fmt(A[1],3)+') · B = (0, '+fmt(B[1],3)+'). Residual norm '+fmt(e,5)+'.';
  }else if(key==='aa'){
    const x=.145+(20-.145)*a,d=1-1.4*x,ok=Math.abs(d)<=1.045+1e-10;
    const g=graph(node,[-2.5,20.5],[-28,4],[0,5,10,15,20],[-25,-20,-15,-10,-5,0],[['True residual',ink],['Prediction',blue,'5 3'],['Trial',ok?teal:orange]],'The predicted residual goes to zero at 20 while the true value is negative 27');
    g.rect(-2.5,-1.045,20.5,1.045,teal);g.path([[-2,1.1],[0,1],[20,-27]],ink);g.line(-2,1.1,20,0,blue,'5 3',2.6);g.circle(x,d,ok?teal:orange,6);g.done();
    message='Trial x = '+fmt(x,3)+' · Residual '+fmt(d,3)+' · '+(ok?'Accept at this tolerance.':'Reject and take the plain step.');
  }else if(key==='metric'){
    const g=graph(node,[.55,1.45],[-.4,.4],[.6,.8,1,1.2,1.4],[-.4,-.2,0,.2,.4],[['Cost ellipse',blue],['Energy floor',teal],['Input',orange]],'Energy versus left density with the admissible strip above the floor and the tangent cost ellipse');
    g.rect(.55,.1,1.45,.4,teal);g.line(.55,.1,1.45,.1,teal,'',2);
    const path=Array.from({length:201},(_,i)=>{const t=2*Math.PI*i/200,s=.2*Math.sin(t);return [1-a*s+.2*Math.sqrt(1-a*a)*Math.cos(t),s-.1]});
    g.path(path,blue);g.circle(1,-.1,orange);g.circle(1-.2*a,.1,teal,6);g.label(g.X(1-.2*a),g.Y(.1)-15,'Optimum','middle',dark);g.done();
    message='Left density '+fmt(1-.2*a,3)+' · Right density '+fmt(1+.2*a,3)+' · Minimum cost '+fmt(.04*(1-a*a),5)+'. The mean stays at 1.';
  }
  $('.readout',fig).textContent=message;
}
for(const fig of all('.lab')){
  const inputs=all('input',fig);
  inputs.forEach(el=>el.oninput=()=>draw(fig));
  $('.reset',fig).onclick=()=>{inputs.forEach(el=>el.value=el.defaultValue);draw(fig)};
  draw(fig);
}
if(location.hash) requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
})();
