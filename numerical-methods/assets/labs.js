/* Local, deterministic numerical experiments. No page needs a network call. */
(()=>{
"use strict";
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const line=(a,b,n,f)=>seq(n+1,j=>{let x=a+(b-a)*j/n;return [x,f(x)]});
const fmt=x=>!Number.isFinite(x)?String(x):x===0?'0':Math.abs(x)>=1e4||Math.abs(x)<.001?x.toExponential(3):String(Number(x.toPrecision(4)));
function panel(el,id){
const ctrl=el.querySelector('.labtools'),wrap=el.querySelector('.chart'),status=el.querySelector('.report');
const inputs=[],canvas=document.createElement('canvas'),legend=document.createElement('div');
legend.className='legend';canvas.setAttribute('role','img');wrap.append(canvas,legend);
let model,computed,renderframe=0;
function bind(labelText,field,initial,isSelect){
 let label=document.createElement('label');label.textContent=labelText;
 let out=document.createElement('output');
 if(!isSelect)label.append(out);
 field.setAttribute('aria-label',labelText);label.append(field);ctrl.append(label);field.value=initial;
 const read=()=>Number(field.value);
 function update(){out.value=fmt(read());if(model)request()}
 inputs.push({labelText,field,initial,update});field.addEventListener('input',update);field.addEventListener('change',update);update();return read
}
function range(name,min,max,step,init){let el=document.createElement('input');Object.assign(el,{type:'range',min,max,step});return bind(name,el,init,false)}
function select(name,arr,idx=0){let el=document.createElement('select');arr.forEach((s,i)=>el.add(new Option(s,i)));return bind(name,el,idx,true)}
function request(){cancelAnimationFrame(renderframe);renderframe=requestAnimationFrame(render)}
function render(){
 const {series,x,y,note,log}=computed=model();
 if(!series.length)throw Error('No data '+id);
 const color=getComputedStyle(document.documentElement),dark=document.documentElement.dataset.theme==='dark';
 const colors=dark?['#5bd2b4','#ffa26a','#a5baff','#ec94cd','#ffda65']:['#00796d','#cc5e2a','#4567af','#a14483','#936b00'];
 const pairs=series.map(([name,data])=>[name,data.filter(([a,b])=>isFinite(a)&&isFinite(b)&&(!log||b>0)).map(([a,b])=>[a,log?Math.log10(b):b])]);
 let xlo=Infinity,xhi=-Infinity,ylo=Infinity,yhi=-Infinity;
 pairs.forEach(([name,data])=>data.forEach(([a,b])=>{xlo=Math.min(xlo,a);xhi=Math.max(xhi,a);ylo=Math.min(ylo,b);yhi=Math.max(yhi,b)}));
 if(!Number.isFinite(xlo)){xlo=ylo=0;xhi=yhi=1}if(xlo===xhi){xlo-=1;xhi+=1}
 if(yhi-ylo<1e-14*Math.max(1,Math.abs(yhi))){ylo-=1;yhi+=1}
 let space=.07*(yhi-ylo);ylo-=space;yhi+=space;
 const W=canvas.clientWidth,H=canvas.clientHeight,ratio=Math.min(devicePixelRatio||1,2.5);
 canvas.width=W*ratio;canvas.height=H*ratio;
 const p=canvas.getContext('2d');p.scale(ratio,ratio);
 let L=W>450?70:56,R=W-24,B=H-58,T=42;
 const tx=u=>L+(R-L)*(u-xlo)/(xhi-xlo),ty=v=>B-(B-T)*(v-ylo)/(yhi-ylo);
 p.font='12px DM, sans-serif';p.fillStyle=color.getPropertyValue('--muted');
 function label(a){if(a===0||(!log&&Math.abs(a)<1e-13))return'0';if(Math.abs(a)>=10000||Math.abs(a)<.001)return a.toExponential(1);return String(+a.toPrecision(3))}
 function tick(x1,y1,x2,y2){p.beginPath();p.moveTo(x1,y1);p.lineTo(x2,y2);p.stroke()}
 p.strokeStyle=color.getPropertyValue('--line');
 for(let i=0;i<=4;i++){
 let v=ylo+(yhi-ylo)*(i+.27)/4.54;
 tick(L,ty(v),R,ty(v));p.textAlign='right';p.fillText(log?label(10**v):label(v),L-8,ty(v)+4,L-12);
 }
 let n=W>410?6:3;
 for(let i=0;i<=n;i++){let a=xlo+(xhi-xlo)*i/n;tick(tx(a),T,tx(a),B);p.textAlign='center';p.fillText(label(a),tx(a),B+19,Math.min((R-L)/n-3,51))}
 if(ylo<0&&yhi>0&&!log){p.strokeStyle=color.getPropertyValue('--dim');tick(L,ty(0),R,ty(0))}
 p.font='550 13px DM, sans-serif';p.textAlign='center';p.fillText(x,(R+L)/2,H-10,W-36);p.textAlign='left';p.fillText(y+(log?' · log scale':''),13,23,W-26);
 legend.replaceChildren();
 pairs.forEach(([name,data],j)=>{
 let col=colors[j%5],st=document.createElement('span');st.textContent=name;st.style.setProperty('--lc',col);legend.append(st);
 p.beginPath();p.lineWidth=j===0?2.3:1.9;p.lineCap='round';p.lineJoin='round';p.strokeStyle=p.fillStyle=col;
 if(j>0)p.setLineDash(j%2?[7,4]:[3,4]);
 data.forEach(([a,b])=>p.lineTo(tx(a),ty(b)));if(!computed.points)p.stroke();p.setLineDash([]);
 if(data.length<=50||computed.points)for(let [a,b] of data){p.beginPath();p.arc(tx(a),ty(b),2.6,0,Math.PI*2);p.fill()}
 });
 status.textContent=note;canvas.setAttribute('aria-label',x+' versus '+y+'. '+note);el.dataset.ready='yes'
}
el.querySelector('[data-reset]').onclick=()=>inputs.forEach(t=>{t.field.value=t.initial;t.update()});
el.querySelector('[data-export]').onclick=()=>{
 render();
 const q=x=>'"'+String(x).replaceAll('"','""')+'"',params=inputs.map(o=>o.field.tagName==='SELECT'?o.field.selectedOptions[0].text:o.field.value);
 let rows=[['series',computed.x,computed.y,...inputs.map(i=>i.labelText)]];
 for(let [name,values] of computed.series)for(let pair of values)rows.push([name,...pair,...params]);
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.map(t=>t.map(q).join(',')).join('\r\n')],{type:'text/csv'}));a.download=id+'-experiment.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500)
};
function plot(fn){model=fn;render();new ResizeObserver(request).observe(canvas);new MutationObserver(request).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});document.fonts.ready.then(request)}
return {range,select,plot,seq,line,fmt}
}

function basic(id,api){
const {range,select,plot,seq,line,fmt}=api,{PI:pi,cos,sin,sqrt,abs,exp}=Math;
const sum=a=>a.reduce((s,x)=>s+x,0),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),mag=x=>Math.sqrt(dot(x,x));
const zip=(a,b,c=1)=>a.map((x,i)=>x+c*b[i]),scale=(x,c)=>x.map(v=>v*c);
const idx=(a)=>a.map((y,x)=>[x,y]);
switch(id){
case 'P1':{
 const angle=range('Rotation (°)',-90,90,1,24),vx=range('First coordinate',-2,2,.05,1.5),vy=range('Second coordinate',-2,2,.05,1.2);
 plot(()=>{let t=angle()*pi/180,q=[cos(t),sin(t)],p=[-q[1],q[0]],v=[vx(),vy()],w=scale(q,dot(q,v)),e=zip(v,w,-1);
 return {x:'First coordinate',y:'Second coordinate',series:[['Energy contour',line(0,2*pi,150,x=>x).map(([a])=>zip(scale(q,2*cos(a)),p,sin(a)))],['Subspace',[scale(q,-2.3),scale(q,2.3)]],['Residual',[v,w]],['Trial vector',[[0,0],v]]],note:'The projection is ('+w.map(fmt).join(', ')+'). Its residual has length '+fmt(mag(e))+' and inner product '+fmt(dot(q,e))+' with the subspace direction. The ellipse uses eigenvalues 1 and 4.'}})
 break}
case 'P2':{
 let q=range('Slope',-.95,.95,.05,-.75),x0=range('Start',-2,2,.1,-.6);
 plot(()=>{let val=x0(),err=[],bound=[],b=abs((q()-1)*(val-1))/(1-abs(q()));
 for(let k=0;k<=15;k++){err.push(abs(val-1));bound.push(b*abs(q())**k);val=1+q()*(val-1)}
 return {x:'Iteration k',y:'Absolute error',series:[['Measured',idx(err)],['A priori bound',idx(bound)]],note:'The map x ↦ 1 + q(x − 1) has fixed point 1. At step 5 the error is '+fmt(err[5])+' and the geometric bound is '+fmt(bound[5])+'. Negative slopes alternate around 1.'}})
 break}
case 'P3':{
 let n=range('Residual degree',2,10,1,5);
 plot(()=>{let k=n(),a=1;
 for(let i=2;i<=k;i++)a*=(2*i-1)/i;
 let err=line(-1,1,480,x=>{let u=1,v=x;for(let i=2;i<=k;i++)[u,v]=[v,((2*i-1)*x*v-(i-1)*u)/i];return v/a});
 return {x:'x',y:'Monic residual for xⁿ',series:[['Least squares',err],['Minimax',line(-1,1,480,x=>cos(k*Math.acos(x))/2**(k-1))]],note:'Approximation of xⁿ by degree n − 1. The uniform error of the monic Legendre residual is '+fmt(1/a)+'. The monic Chebyshev residual achieves '+fmt(2**(1-k))+' with alternating extrema.'}})
 break}
case 'P4':{
 let n=range('Odd modes',1,80,1,15),shift=range('Jump position',-2,2,.1,0);
 plot(()=>{let f=x=>{let z=0;for(let k=1;k<2*n();k+=2)z+=sin(k*(x-shift()))/k;return 4*z/pi},curve=line(-pi,pi,1200,f);
 return {x:'x',y:'Periodic square wave',series:[['Partial sum',curve],['Target',line(-pi,pi,1200,x=>{let y=sin(x-shift());return abs(y)<=8*Number.EPSILON?0:Math.sign(y)})]],note:'The first peak exceeds the plateau by '+fmt(f(shift()+pi/(2*n()))-1)+'. Its distance from the jump is '+fmt(pi/(2*n()))+'. The peak tends to a nonzero overshoot as the ripple narrows. The target is zero at a jump.'}})
 break}
case 'P5':{
 let fast=range('Fast decay',2,40,1,12),amp=range('Fast amplitude',.1,2,.1,1);
 plot(()=>({x:'Time',y:'Squared norm',series:[['Exact energy',line(0,2,200,t=>exp(-2*t)+amp()**2*exp(-2*fast()*t))],['Energy bound',line(0,2,200,t=>(1+amp()**2)*exp(-2*t))]],note:'Both components decay at least as fast as exp(−t). At t = 1 the fast component contributes '+fmt(amp()**2*exp(-2*fast()))+' to the squared norm.'}));break}
case 'I01':{
 let n=range('Multiplicity',2,8,1,3),e=range('log₁₀ perturbation',-14,-1,1,-9);
 plot(()=>({x:'log₁₀ ε',y:'Absolute root displacement',log:true,series:[['Simple',line(-14,0,70,t=>10**t)],['Multiple',line(-14,0,70,t=>10**(t/n()))],['Selected',[[e(),10**(e()/n())]]]],note:'Perturb xᵐ = 0 to xᵐ = ε. The positive root moves '+fmt(10**(e()/n()))+' for m = '+n()+', an amplification of '+fmt(10**(e()/n()-e()))+' over the simple-root case.'}));break}
case 'I02':{
 const fp=select('Arithmetic',['Binary64','Binary32']),func=select('Function',['Exponential','Absolute value']),loc=range('Evaluation point',.25,3,.05,1);
 plot(()=>{const r=fp()?Math.fround:Number,x=r(loc()),f=y=>r(func()?abs(y):exp(y)),exact=func()?1:exp(x);
 const curves=['Forward','Centered','Complex step'].map((label,k)=>[label,line(-16,-.1,120,t=>{
 let h=r(10**t),y=k===0?r(r(f(r(x+h))-f(x))/h):k===1?r(r(f(r(x+h))-f(r(x-h)))/r(2*h)):func()?0:r(r(f(x)*r(sin(h)))/h);
 return Math.max(1e-18,abs(y-exact))})]);
 return {x:'log₁₀ h',y:'Absolute derivative error',log:true,series:curves,note:(func()?'A complex magnitude has zero imaginary part. The complex-step estimate fails even at a positive real input.':'Centered differences balance cancellation and truncation. The complex step avoids subtraction.')+' Errors below 10⁻¹⁸ display at that floor.'}})
 break}
case 'I03':{
 let n=range('Grid side',3,9,1,6);
 plot(()=>{
 function trial(order){let m=n()**2,A=seq(m,i=>seq(m,j=>i===j?4:abs(i-j)===n()||abs(i-j)===1&&Math.floor(i/n())===Math.floor(j/n())?-1:0));
 let active=seq(m,i=>i),b=seq(m,()=>1),t=b.slice(),cost=0,nnz=0,steps=[],history=[];
 while(active.length){let i=active[0];if(order){let min=m;for(let j of active){let count=active.filter(k=>A[j][k]!==0).length;if(count<min){min=count;i=j}}}
 active.splice(active.indexOf(i),1);let adjacent=active.filter(j=>A[j][i]!==0);nnz+=1+adjacent.length;cost+=adjacent.length**2;
 let row=A[i].slice();history.push([i,row,t[i],adjacent]);
 for(let j of adjacent){let m=A[j][i]/row[i];t[j]-=m*t[i];for(let k of adjacent)A[j][k]-=m*row[k]}
 steps.push(nnz)}
 let v=b.map(()=>0);for(let [i,row,y,adjacent] of history.reverse())v[i]=(y-sum(adjacent.map(j=>row[j]*v[j])))/row[i];
 let res=mag(v.map((z,i)=>4*z-1-(v[i-n()]||0)-(v[i+n()]||0)-(i%n()?v[i-1]:0)-(i%n()!==n()-1?v[i+1]:0)));
 return {steps,cost,res,back:res/mag(b)}}
 let a=trial(false),b=trial(true);
 return{x:'Pivots completed',y:'Cumulative factor entries',series:[['Natural',a.steps.map((v,i)=>[i+1,v])],['Minimum degree',b.steps.map((v,i)=>[i+1,v])]],note:'Eliminating a five-point grid with unit load takes '+a.cost+' versus '+b.cost+' scalar trailing updates. Recomputed residual norms are '+fmt(a.res)+' and '+fmt(b.res)+'. Relative backward errors for the load are '+fmt(a.back)+' and '+fmt(b.back)+'.'}});break}
case 'I04':{
 let q=range('log₁₀ column gap',-12,-1,1,-6);
 plot(()=>{function solve(t){let u=[1,1,1,1],v=[1,1,1,1+10**t],b=zip(u,v,2),r=zip(v,u,-dot(u,v)/4),qr=dot(zip(b,u,-dot(b,u)/4),r)/dot(r,r),den=4*dot(v,v)-dot(u,v)**2,normal=den?(4*dot(v,b)-dot(u,v)*dot(u,b))/den:NaN;
 function residual(y){let x=dot(u,b)/4-y*dot(u,v)/4;return mag(b.map((z,j)=>z-(x*u[j]+y*v[j])))}
 return [abs(qr-2),abs(normal-2),residual(qr),den?residual(normal):null]}
 let a=solve(q());return{x:'log₁₀ column gap',y:'Second coefficient error',log:true,points:true,series:['Orthogonal projection','Normal equations'].map((name,k)=>[name,line(-12,-1,99,x=>Math.max(solve(x)[k],1e-16)).filter(p=>isFinite(p[1]))]),note:'Selected gap. Orthogonal solve error '+fmt(a[0])+', residual '+fmt(a[2])+'. Normal-equation error '+(isFinite(a[1])?fmt(a[1])+', residual '+fmt(a[3]):'cannot be evaluated because the computed determinant vanished')+'. Points with zero computed determinant are omitted from the normal-equation series. Floor 10⁻¹⁶.'}})
 break}
case 'I05':{
 let gap=range('Spectral gap',.01,.95,.01,.25),pert=range('log₁₀ perturbation',-12,-1,1,-6);
 plot(()=>({x:'Power iteration',y:'Tangent of angle to leading eigenvector',log:true,series:[['Diagonal',line(0,20,20,i=>(1-gap())**i)],['Perturbed Jordan',line(0,20,20,i=>{let d=10**pert(),r=1;for(let j=0;j<i;j++)r=(d+r)/(1+r);return abs((r-sqrt(d))/(1+r*sqrt(d)))})]],note:'Starting vector (1,1). A lower-left perturbation of '+fmt(10**pert())+' to a size-two Jordan block at 1 splits the eigenvalues by '+fmt(2*10**(pert()/2))+'.'}));break}
case 'I06':{
 let noise=range('log₁₀ noise',-10,-1,1,-5),k=range('Retained rank',1,24,1,12);
 plot(()=>{let sig=seq(24,i=>10**(-i/3)),v=seq(24,i=>1/(i+1)),b=sig.map((s,i)=>v[i]*s+10**noise()*cos(i*3)),points=seq(24,i=>{let x=b.map((q,j)=>j<=i?q/sig[j]:0);return [mag(zip(x,v,-1)),mag(zip(x.map((t,j)=>t*sig[j]),b,-1)),mag(x)]});
 return{x:'Retained rank',y:'Euclidean norm',log:true,series:['Solution error','Residual','Solution norm'].map((name,i)=>[name,points.map((a,j)=>[j+1,Math.max(a[i],1e-17)])]),note:'At rank '+k()+', the error is '+fmt(points[k()-1][0])+' and the residual is '+fmt(points[k()-1][1])+'. At full rank the residual approaches roundoff even when noise has corrupted the reconstruction. Plot floor 10⁻¹⁷.'}});break}
case 'I07':{
 const N=range('Polynomial degree',3,26,1,10),s=range('Node blend',0,1,.05,.6);
 plot(()=>{let n=N(),f=x=>1/(1+25*x*x),nodes=seq(n+1,i=>(1-s())*(2*i/n-1)-s()*cos(pi*i/n)),w=nodes.map((x,i)=>1/nodes.reduce((p,y,j)=>j===i?p:p*(x-y),1));
 function interp(x){let num=0,den=0;for(let j=0;j<=n;j++){let z=x-nodes[j];if(z===0)return f(nodes[j]);let r=w[j]/z;num+=f(nodes[j])*r;den+=r}return num/den}
 let values=line(-1,1,600,interp);return{x:'x',y:'Interpolant',series:[['Runge function',line(-1,1,600,f)],['Barycentric polynomial',values]],note:'Blend 0 uses uniform nodes and 1 uses Chebyshev extrema. Maximum sampled error '+fmt(Math.max(...values.map(([x,y])=>abs(y-f(x)))))+'. The nodes themselves have zero interpolation error.'}});break}
case 'I08':{
 let n=range('Intervals',3,14,1,5),d=select('Show',['Value','Slope','Curvature']);
 plot(()=>{let h=1/n(),x=seq(n()+1,j=>j*h),y=x.map(exp);
 function spline(clamp){
 let a=x.map(()=>1),b=x.map(()=>4),c=x.map(()=>1),z=x.map((v,j)=>6*(y[j-1]-2*y[j]+y[j+1])/(h*h));
 let m=n();b[0]=b[m]=clamp?2:1;c[0]=a[m]=clamp?1:0;z[0]=clamp?6*((y[1]-1)/h-1)/h:0;z[m]=clamp?6*(Math.E-(Math.E-y[m-1])/h)/h:0;
 for(let i=1;i<=m;i++){let t=a[i]/b[i-1];b[i]-=t*c[i-1];z[i]-=t*z[i-1]}
 z[m]/=b[m];for(let i=m-1;i>=0;i--)z[i]=(z[i]-c[i]*z[i+1])/b[i];
 return t=>{let j=Math.min(m-1,Math.floor(t/h)),u=(t-x[j])/h,v=1-u;
 return d()===2?v*z[j]+u*z[j+1]:d()===1?(y[j+1]-y[j])/h+h*((1-3*v*v)*z[j]+(3*u*u-1)*z[j+1])/6:v*y[j]+u*y[j+1]+h*h*((v**3-v)*z[j]+(u**3-u)*z[j+1])/6}}
 let g=spline(0),f=spline(1);return{x:'Position',y:'Interpolated '+['value','slope','curvature'][d()],series:[['Natural',line(0,1,200,g)],['Clamped',line(0,1,200,f)],['exp(x)',line(0,1,200,exp)]],note:'At x = 1 the natural result is '+fmt(g(1))+' and the clamped result is '+fmt(f(1))+'. The exact value and both derivatives equal e there.'}});break}
case 'I09':{
 let mode=select('Integrand',['exp(x)','√x','x⁵']),count=range('Panels',1,40,1,4);
 plot(()=>{const f=[exp,Math.sqrt,x=>x**5][mode()],exact=[Math.E-1,2/3,1/6][mode()];
 function err(n,k){let h=1/n,z=0;for(let j=0;j<n;j++){let x=h*(j+.5),a=h/(2*sqrt(3));z+=k===0?(f(j*h)+f((j+1)*h))*h/2:k===1?(f(j*h)+4*f(x)+f((j+1)*h))*h/6:(f(x-a)+f(x+a))*h/2}return abs(z-exact)}
 return {x:'Panels',y:'Absolute integration error',log:true,series:['Trapezoid','Simpson','Gauss (2 points)'].map((s,k)=>[s,seq(40,i=>[i+1,Math.max(err(i+1,k),1e-16)])]),note:'For '+count()+' panels the errors are '+[0,1,2].map(i=>fmt(err(count(),i))).join(', ')+', respectively. The smoothness at x = 0 changes the rate. The two fourth-order formulas integrate cubics exactly.'}});break}
case 'I10':{
 let lev=range('Sparse level',1,6,1,4),fn=select('Surface',['Smooth product','Crease on diagonal']);
 plot(()=>{let f=fn()?(x,y)=>abs(x-y):(x,y)=>exp(x+y),exact=fn()?1/3:(Math.E-1)**2;
 function rule(m){let n=2**m;return seq(n+1,j=>[j/n,(j===0||j===n ? .5 : 1)/n])}
 let Q=new Map();for(let i=0;i<=lev();i++)for(let j=0;i+j<=lev();j++){let d=lev()-i-j;if(d>1)continue;
 for(let [x,w] of rule(i))for(let [y,v] of rule(j)){let k=x+','+y;Q.set(k,(Q.get(k)||0)+(d?-1:1)*w*v)}}
 let all=[...Q].map(([k,v])=>[...k.split(',').map(Number),v]),a=sum(all.map(([x,y,v])=>v*f(x,y)));
 let m=Math.floor(sqrt(all.length)),grid=seq(m*m,i=>[(i%m+.5)/m,(Math.floor(i/m)+.5)/m]),b=sum(grid.map(([x,y])=>f(x,y)))/grid.length;
 return {x:'x coordinate',y:'y coordinate',series:[['Sparse nodes',all.map(([x,y])=>[x,y])],['Midpoint tensor nodes',grid]],points:true,note:'Under a budget of '+all.length+' samples, the nested sparse trapezoidal combination has error '+fmt(abs(a-exact))+'. A '+m+' × '+m+' midpoint grid uses '+grid.length+' samples with error '+fmt(abs(b-exact))+'.'}});break}
case 'I11':{
 const k=range('Sine mode',1,31,1,22),w=range('Weight',0,1,.05,.65),j=range('Sweeps',0,15,1,3);
 plot(()=>{let amp=1-w()*(1-cos(k()*pi/32)),s=x=>sin(k()*pi*x);return{x:'Grid position',y:'Error amplitude',series:[['Before',line(0,1,32,s)],['After',line(0,1,32,x=>amp**j()*s(x))]],note:'Weighted Jacobi multiplies this mode by '+fmt(amp)+' per sweep. After '+j()+' sweeps its norm is '+fmt(abs(amp)**j())+' times the initial norm.'}});break}
case 'I12':{
 let cond=range('log₁₀ condition',1,7,.5,3),kind=select('Eigenvalues',['Geometric','Two clusters','Only two values']),method=select('Method',['CG','Steepest descent']);
 plot(()=>{let n=30,M=10**cond(),u=seq(n,i=>.4+sin(3*i+.3)),D=seq(n,i=>kind()===0?M**(i/(n-1)):kind()===1?i<n/2?1+.01*i:M-.01*(n-1-i):i<n/2?1:M),A=x=>x.map((v,i)=>D[i]*v);
 let b=A(u),x=seq(n,()=>0),r=b.slice(),p=r.slice(),vals=[];
 for(let i=0;i<=55;i++){
 let error=zip(x,u,-1),rr=dot(r,r),trueR=zip(b,A(x),-1);
 vals.push([mag(trueR),sqrt(dot(error,A(error))),sqrt(rr)]);
 if(rr===0||!isFinite(rr))break;
 let ap=A(p),alpha=rr/dot(p,ap);x=zip(x,p,alpha);r=zip(r,ap,-alpha);p=zip(r,p,method()?0:dot(r,r)/rr);
 if(mag(r)<1e-17*mag(b)) {let e=zip(x,u,-1);vals.push([mag(zip(b,A(x),-1)),sqrt(dot(e,A(e))),mag(r)]);break}
 }
 return{x:'Iteration',y:'Relative norm',log:true,series:['True residual','Energy error','Recursive residual'].map((name,k)=>[name,idx(vals.map(v=>Math.max(v[k]/vals[0][k],1e-19)))]),note:'After '+(vals.length-1)+' steps, the relative true residual is '+fmt(vals.at(-1)[0]/vals[0][0])+' and the relative energy error is '+fmt(vals.at(-1)[1]/vals[0][1])+'. All curves start at one. Values below 10⁻¹⁹ are clipped.'}})
 break}
}}

/* Numerical Methods I, advanced experiments. Each callback recomputes from the
   selected input, including direct residual checks in the original system. */
function advanced(id,lab) {
  'use strict';
  const {range,select,plot,seq,line,fmt}=lab;
  const zeros=n=>seq(n,()=>0);
  const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
  const norm=a=>Math.hypot(...a);
  const add=(a,b,t=1)=>a.map((x,i)=>x+t*b[i]);
  const scale=(a,t)=>a.map(x=>t*x);
  const floor=x=>Math.max(1e-15,x);
  const last=d=>d[d.length-1];
  const sum=a=>a.reduce((s,x)=>s+x,0);
  const poisson=x=>x.map((v,i)=>2*v-(x[i-1]??0)-(x[i+1]??0));
  // Solve a tridiagonal system with off-diagonal entries -1.
  function sweep(d,r){
    const m=d.slice(), v=r.slice();
    for(let i=1;i<m.length;i++){
      m[i]-=1/m[i-1];
      v[i]+=v[i-1]/m[i-1];
    }
    for(let i=m.length-1;i>=0;i--)v[i]=(v[i]+(v[i+1]??0))/m[i];
    return v;
  }
  function pcg(A,b,M,cap,tol=1e-10){
    let x=zeros(b.length), r=b.slice(), p=M(r), rho=dot(p,r);
    const history=[[0,1]],base=norm(b);
    for(let k=1;k<=cap;k++){
      const ap=A(p), den=dot(p,ap);
      if(!(den>0 && rho>0)) break;
      x=add(x,p,rho/den); r=add(r,ap,-rho/den);
      const err=norm(add(b,A(x),-1))/base;
      history.push([k,floor(err)]);
      if(err<=tol) break;
      const z=M(r), rhoNew=dot(r,z);
      p=add(z,p,rhoNew/rho); rho=rhoNew;
    }
    return history;
  }
  // Explicit, twice-orthogonalized Arnoldi with a growing QR for the
  // projected problem. For symmetric matrices the minimum residual equals
  // that of Lanczos MINRES in exact arithmetic. Full storage is used here.
  function flexible(A,b,m,cap,M=v=>v){
    let x=zeros(b.length), cost=0;
    const history=[[0,1]], base=norm(b);
    history.flag='budget reached';
    history.peak=0;
    while(cost<cap) {
      const r=add(b,A(x),-1), beta=norm(r), initial=x;
      if(beta<=1e-12*base){history.flag='converged';break}
      const V=[scale(r,1/beta)], Z=[], H=[], C=[], S=[], g=zeros(m+1);
      g[0]=beta;
      for(let j=0;j<m && cost<cap;j++){
        history.peak=Math.max(history.peak,V.length);
        const z=M(V[j],cost); Z.push(z);
        let w=A(z); cost++;
        let h=zeros(j+2);
        for(let pass=0;pass<2;pass++)for(let i=0;i<=j;i++){
          const q=dot(w,V[i]);
          h[i]+=q; w=add(w,V[i],-q);
        }
        const sub=norm(w); h[j+1]=sub;
        for(let i=0;i<j;i++){
          const a=h[i], d=h[i+1];
          h[i]=C[i]*a+S[i]*d;
          h[i+1]=-S[i]*a+C[i]*d;
        }
        const hyp=Math.hypot(h[j],sub);
        if(hyp<1e-15){
          history.push([cost,last(history)[1]]);
          history.flag='projected pivot too small';
          return history;
        }
        C.push(h[j]/hyp); S.push(sub/hyp);
        g[j+1]=-S[j]*g[j]; g[j]*=C[j];
        h[j]=hyp; h[j+1]=0; H.push(h);
        const y=g.slice(0,j+1);
        x=initial.slice();
        for(let k=j;k>=0;k--){
          y[k]/=H[k][k];
          for(let i=0;i<k;i++)y[i]-=H[k][i]*y[k];
          x=add(x,Z[k],y[k]);
        }
        const err=norm(add(b,A(x),-1))/base;
        history.push([cost,floor(err)]);
        if(err<=1e-12 || sub<1e-14) {
          history.flag=err<=1e-12?'converged':'Arnoldi breakdown';
          return history;
        }
        if(j+1<m && cost<cap)V.push(scale(w,1/sub));
      }
    }
    return history;
  }
  function bicgstab(A,b,cap){
    let x=zeros(b.length), r=b.slice(), p=b.slice(), rho=dot(r,r);
    const history=[[0,1]], base=norm(b);
    let flag='budget reached';
    for(let i=0;i+1<cap;i+=2){
      const v=A(p), den=dot(b,v);
      if(Math.abs(den)<1e-14*base*norm(v)||!den){
        history.push([i+1,last(history)[1]]);flag='shadow breakdown';break
      }
      const alpha=rho/den, s=add(r,v,-alpha);
      x=add(x,p,alpha);
      if(norm(s)<=1e-12*base){
        const half=norm(add(b,A(x),-1))/base;
        history.push([i+1,floor(half)]);
        flag=half<=1e-12?'converged at half step':'recursive residual drift';break
      }
      const t=A(s), tt=dot(t,t);
      if(!tt || Math.abs(dot(t,s))<1e-14*norm(t)*norm(s)){
        history.push([i+2,floor(norm(add(b,A(x),-1))/base)]);
        flag='stabilization breakdown';break
      }
      const omega=dot(t,s)/tt;
      x=add(x,s,omega); r=add(s,t,-omega);
      const err=norm(add(b,A(x),-1))/base;
      history.push([i+2,floor(err)]);
      if(err<1e-12){flag='converged';break}
      const next=dot(b,r);
      if(Math.abs(next)<1e-14*base*norm(r)||!next){flag='biorthogonality lost';break}
      p=add(r,add(p,v,-omega),(next/rho)*(alpha/omega));rho=next;
    }
    return {history,flag};
  }
  switch(id){
    case 'I13':{
      const side=range('Grid side',4,18,2,10), contrast=range('Scale ratio',1,30,1,8);
      plot(()=>{
        const m=side(), n=m*m, d=seq(n,i=>1+(contrast()-1)*i/(n-1));
        const A=x=>{
          const y=x.map((v,i)=>d[i]*v);
          return y.map((v,i)=>d[i]*(4*v-(i%m?y[i-1]:0)-(i%m<m-1?y[i+1]:0)
            -(y[i-m]??0)-(y[i+m]??0)));
        };
        const D=zeros(n);
        for(let i=0;i<n;i++)D[i]=Math.sqrt(4-(i%m?1/D[i-1]**2:0)-(i>=m?1/D[i-m]**2:0));
        const IC=r=>{
          const y=zeros(n);
          for(let i=0;i<n;i++)y[i]=(r[i]/d[i]+(i%m?y[i-1]/D[i-1]:0)+(i>=m?y[i-m]/D[i-m]:0))/D[i];
          for(let i=n-1;i>=0;i--)y[i]=(y[i]+((i%m<m-1?y[i+1]:0)+(y[i+m]??0))/D[i])/D[i];
          return y.map((v,i)=>v/d[i]);
        };
        const b=seq(n,i=>1+0.15*Math.cos(i));
        const results=[['CG',r=>r],['Diagonal',r=>r.map((v,i)=>v/(4*d[i]**2))],['IC(0)',IC]]
          .map(([name,M])=>[name,pcg(A,b,M,140)]);
        return {x:'Iteration',y:'Relative true residual',log:true,series:results,
          note:n+' unknowns · '+results.map(([label,d])=>label+' '+last(d)[0]+' steps, residual '+fmt(last(d)[1])+(last(d)[1]>1e-10?' (limit)':'')).join(' · ')+
            '. Diagonal scaling stores '+n+' entries. IC(0) stores '+(3*n-2*m)+' factor entries and uses two triangular solves per step. Target 10⁻¹⁰. Plot floor 10⁻¹⁵.'};
      });
      break;
    }
    case 'I14':{
      const size=range('Path nodes',6,38,2,18), gamma=range('Constraint scale',0.1,5,0.1,1);
      plot(()=>{
        const n=size(), gain=gamma(), c=seq(n,()=>1/Math.sqrt(n));
        const f=seq(n,i=>1+Math.sin(0.61*i)), avg=sum(f)/n;
        const L=x=>x.map((v,i)=>2*v-(x[i-1]??v)-(x[i+1]??v));
        const K=x=>{const v=x.slice(0,n);return [...add(L(v),c,gain*x[n]),gain*dot(c,v)]};
        const aug=flexible(K,[...f,0],n+1,n+1);
        const projected=pcg(L,f.map(v=>v-avg),x=>x,n-1,1e-11);
        return {x:'Krylov dimension',y:'Relative residual',log:true,
          series:[['MINRES · augmented',aug],['CG · mean zero',projected]],
          note:'Constraint multiplier '+fmt(dot(f,c)/gain)+'. Full Arnoldi with reorthogonalization computes the MINRES projection here. CG solves with the mean '+fmt(avg)+' removed. Each norm uses its own right-hand side. Plot floor 10⁻¹⁵.'};
      });
      break;
    }
    case 'I15':{
      const restart=range('Restart length',1,23,1,5), adv=range('Shift strength',0.6,1.2,0.05,1);
      plot(()=>{
        const n=24,q=adv(), A=x=>x.map((v,i)=>v-q*(x[i-1]??0)),b=seq(n,i=>i===0?1:0);
        const a=flexible(A,b,restart(),n),f=flexible(A,b,n,n);
        return {x:'Arnoldi products',y:'Relative residual',log:true,series:[['Restarted',a],['Full GMRES',f]],
          note:'All eigenvalues equal 1. After '+last(a)[0]+' products the restarted residual is '+fmt(last(a)[1])+'. Peak saved basis sizes are '+a.peak+' and '+f.peak+' vectors, excluding the working column. Diagnostic products excluded. Plot floor 10⁻¹⁵.'};
      });
      break;
    }
    case 'I16':{
      const k=range('Maximum inner sweeps',1,6,1,3), speed=range('Drift',0,0.9,0.05,0.55);
      plot(()=>{
        const n=36,s=speed(), A=x=>x.map((v,i)=>2.1*v-(1+s)*(x[i-1]??0)-(1-s)*(x[i+1]??0));
        const b=seq(n,i=>1+Math.sin(0.81*i));let inner=0;
        const M=(v,j)=>{
          let z=scale(v,1/2.1);
          for(let i=0;i<j%k();i++){z=add(z,add(v,A(z),-1),1/2.1);inner++}
          return z;
        };
        const flex=flexible(A,b,12,60,M), bi=bicgstab(A,b,60);
        return {x:'Outer matrix products',y:'Relative true residual',log:true,series:[['FGMRES(12)',flex],['BiCGSTAB',bi.history]],
          note:'FGMRES cycles through 1 to '+k()+' Jacobi sweeps, using '+inner+' extra products and retaining up to '+flex.peak+' correction vectors · '+flex.flag+'. BiCGSTAB uses fixed storage · '+bi.flag+'. Diagnostic products excluded. Plot floor 10⁻¹⁵.'};
      });
      break;
    }
    case 'I17':{
      const dim=select('Path size',['32','64','128'],1),overlap=range('Halo nodes',0,5,1,2),width=select('Aggregates',['2','4','8','16'],2);
      plot(()=>{
        const n=[32,64,128][dim()],groups=2**(width()+1),size=n/groups;
        const x=seq(n,i=>Math.sin(Math.PI*(i+1)/(n+1)));
        const energy=v=>Math.sqrt(dot(v,poisson(v)));
        // Exact subdomain solves for a unit path Laplacian. Piecewise
        // constant aggregates have a coarse Laplacian with the same stencil.
        const run=withCoarse=>{
          let e=x.slice();const base=energy(x),h=[[0,1]];
          for(let step=1;step<=60;step++){
            const r=poisson(e),corr=zeros(n);
            for(let start=0;start<n;start+=n/4){
              const a=Math.max(start-overlap(),0),b=Math.min(n,start+n/4+overlap());
              const local=sweep(seq(b-a,()=>2),r.slice(a,b));
              local.forEach((v,i)=>corr[i+a]+=v);
            }
            if(withCoarse){
              const restricted=seq(groups,i=>sum(r.slice(i*size,(i+1)*size)));
              const z=sweep(seq(groups,()=>2),restricted);
              for(let i=0;i<n;i++)corr[i]+=z[Math.floor(i/size)];
            }
            // Spectral upper bound by the sum of five projections.
            e=add(e,corr,-0.35);h.push([step,floor(energy(e)/base)]);
          }
          return h;
        };
        const local=run(false),coarse=run(true);
        return {x:'Damped Schwarz sweeps',y:'Relative energy error',log:true,series:[['Local only',local],['With coarse solve',coarse]],
          note:'Four subdomains, '+groups+' piecewise-constant aggregates, damping 0.35. Relative energy errors after 60 sweeps are '+fmt(last(local)[1])+' and '+fmt(last(coarse)[1])+'. Compare the cost of each extra solve.'};
      });
      break;
    }
    case 'I18':{
      const start=range('Starting value',-1.5,1.5,0.05,-0.15),root=select('Positive root',['0.5','0.05','0.005','0.0005'],2);
      plot(()=>{
        const target=0.5*10**(-root());
        let count=0;
        const solve=guard=>{
          let x=start(), lo=0, hi=2, out=[[0,floor(Math.abs(x-target))]];
          for(let j=1;j<=160;j++){
            if((!guard || x>=lo && x<=hi) && Math.abs(x*x-target*target)<=1e-14*target*target) break;
            let y=x!==0?(x+target*target/x)/2:Infinity;
            const margin=(hi-lo)/4;
            if(guard && !(lo+margin<=y && y<=hi-margin)){y=(lo+hi)/2;count++}
            if(!Number.isFinite(y))break;
            x=y;
            if(guard){if(x*x<target*target)lo=x;else hi=x}
            out.push([j,floor(Math.abs(x-target))]);
          }
          return out;
        };
        const plain=solve(false),safe=solve(true);
        return {x:'Step',y:'Error to positive root',log:true,series:[['Newton',plain],['Bracketed Newton',safe]],
          note:'Solve x² = '+fmt(target*target)+'. The bracket [0, 2] selects the positive branch and tests the middle half. '+count+' midpoint substitutions.'+
            (start()===0?' Bare Newton stops at a zero derivative.':start()<0?' Bare Newton selects the negative branch.':' Bare Newton selects the positive branch.')+' Plot floor 10⁻¹⁵.'};
      });
      break;
    }
    case 'I19':{
      const gap=range('Half separation',0,1,0.025,0.2),noise=range('Noise amplitude',0,0.01,0.0005,0.002);
      plot(()=>{
        const d=gap(), t=seq(81,i=>-3+6*i/80), G=t.map(x=>Math.exp(-((x+d)**2))), H=t.map(x=>Math.exp(-((x-d)**2)));
        const model=add(scale(G,1.2),H,0.8), data=model.map((v,i)=>v+noise()*Math.sin(2*t[i]));
        // The two columns are symmetric on this grid. Sum and difference
        // coordinates form an orthogonal basis; discard a zero singular value.
        const u=add(G,H),v=add(G,H,-1),a=dot(u,data)/dot(u,u),b=d?dot(v,data)/dot(v,v):0;
        const fit=add(scale(G,a+b),H,a-b),r=add(fit,data,-1);
        const pts=y=>t.map((x,i)=>[x,y[i]]);
        return {x:'Position',y:'Response',series:[['Data',pts(data)],['Fit',pts(fit)],['First peak',pts(scale(G,a+b))],['Second peak',pts(scale(H,a-b))]],
          note:'One Gauss–Newton amplitude step from zero, centers fixed. Step norm '+fmt(Math.hypot(a+b,a-b))+', gradient '+fmt(Math.hypot(dot(G,r),dot(H,r)))+', residual '+fmt(norm(r))+'. '+(d?'Condition number '+fmt(norm(u)/norm(v))+'.':'Rank one. Equal amplitudes give the minimum-norm fit.')};
      });
      break;
    }
    case 'I20':{
      const lam=range('Damping',0,5,0.1,0.1),history=range('Anderson memory',0,5,1,2),start=range('Initial x',0.1,5,0.1,2);
      plot(()=>{
        const f=x=>Math.hypot(x,1+x*x),grad=x=>3*x+2*x*x*x;
        const step=x=>-grad(x)/(1+4*x*x+lam());
        let x=start(),rejected=0,fallback=0;const X=[],F=[],errors=[],values=[];
        for(let j=0;j<=30;j++){
          errors.push([j,floor(Math.abs(x))]);values.push([j,f(x)]);
          if(Math.abs(x)<1e-12 || j===30)break;
          const s=step(x);X.push(x);F.push(s);
          let dotFF=0,dotGF=0;
          for(let i=Math.max(1,X.length-history());i<X.length;i++){
            const df=F[i]-F[i-1];dotFF+=df*df;dotGF+=(X[i]-X[i-1]+df)*df;
          }
          let y=x+s;
          if(dotFF>1e-25){
            const trial=y-dotGF*s/dotFF;
            if(Math.abs(trial)<Math.abs(x))y=trial;else fallback++;
          }
          // Phi is strictly increasing in |x| for this example.
          for(let i=0;i<30 && Math.abs(y)>=Math.abs(x);i++){y=(x+y)/2;rejected++}
          x=y;
        }
        return {x:'Iteration',y:'Magnitude',log:true,series:[['Distance to minimum',errors],['Residual norm',values]],
          note:'Fit r(x) = (x, 1+x²). Rejected extrapolations '+fallback+', step halvings '+rejected+'. Final gradient magnitude '+fmt(Math.abs(grad(x)))+'. The minimum residual norm is 1. Plot floor 10⁻¹⁵.'};
      });
      break;
    }
    case 'I21':{
      const eta=range('Fixed forcing',0.01,0.8,0.01,0.25),cond=range('Largest diagonal',5,40,1,12);
      plot(()=>{
        const n=30,d=seq(n,i=>1+(cond()-1)*i/(n-1));
        const F=x=>x.map((v,i)=>d[i]*v+v*v*v-d[i]-1);
        function run(dynamic){
          let x=zeros(n),work=0,series=[[0,norm(F(x))]];
          const J=p=>p.map((v,i)=>v*(d[i]+3*x[i]**2));
          let flag='outer limit';
          for(let j=0;j<80;j++){
            const f=F(x),nf=norm(f);
            if(nf<1e-10){flag='converged';break}
            const target=dynamic?Math.min(0.35,nf/20):eta();
            let step=zeros(n),r=scale(f,-1),p=r.slice();
            for(let k=0;k<60;k++){
              const w=J(p);work++;
              const rr=dot(r,r),a=rr/dot(p,w);
              step=add(step,p,a);r=add(r,w,-a);
              if(norm(r)<=target*nf)break;
              p=add(r,p,dot(r,r)/rr);
            }
            // Include the direct defect check in the product budget.
            const defect=norm(add(f,J(step)));work++;
            if(!(defect<=(target+1e-13)*nf)){flag='inner check failed';break}
            x=add(x,step);series.push([work,floor(norm(F(x)))]);
          }
          return {series,work,error:norm(x.map(v=>v-1)),flag};
        }
        const fixed=run(false),adapt=run(true);
        const msg=s=>(s.series.length-1)+' steps, '+s.work+' products, solution error '+fmt(s.error)+' ('+s.flag+')';
        return {x:'Jacobian-vector products',y:'Nonlinear residual norm',log:true,series:[['Fixed forcing',fixed.series],['Adaptive forcing',adapt.series]],
          note:'Fixed · '+msg(fixed)+'. Adaptive · '+msg(adapt)+'. Counts include one linear defect check per step. Adaptive forcing is min(0.35, ‖F‖/20). Plot floor 10⁻¹⁵.'};
      });
      break;
    }
    case 'I22':{
      const nodes=select('Interior nodes',['15','31','63'],1),sweeps=range('Smoothing sweeps',1,4,1,2),init=select('Starting state',['Zero','Exact fine solution'],1);
      plot(()=>{
        const n=[15,31,63][nodes()],m=(n-1)/2;
        const fine=seq(n,i=>Math.sin(Math.PI*(i+1)/(n+1)));
        const F=x=>poisson(x).map((v,i)=>v*(x.length+1)**2+x[i]**3);
        const f=F(fine),norm0=norm(fine);
        const R=x=>seq(m,i=>(x[2*i]+2*x[2*i+1]+x[2*i+2])/4);
        const P=x=>seq(n,i=>(i%2?x[(i-1)/2]:((x[i/2-1]??0)+(x[i/2]??0))/2));
        function smooth(v){
          for(let j=0;j<sweeps();j++){
            const r=add(f,F(v),-1);
            v=v.map((u,i)=>u+(2/3)*r[i]/(2*(n+1)**2+3*u*u));
          }
          return v;
        }
        function newton(v,b){
          const h2=1/(v.length+1)**2;
          return add(v,sweep(v.map(u=>2+3*u*u*h2),scale(add(b,F(v),-1),h2)));
        }
        const solve=mode=>{
          let v=init()?fine.slice():zeros(n),hist=[],first;
          for(let k=0;k<=10;k++){
            const error=norm(add(v,fine,-1))/norm0;
            hist.push([k,floor(error)]);
            if(k===1) first=error;
            if(k===10)break;
            if(mode===2){v=newton(v,f);continue}
            v=smooth(v);
            const u=seq(m,i=>v[2*i+1]);
            const b=mode===0?add(F(u),R(add(f,F(v),-1))):R(f);
            let w=u.slice();
            for(let i=0;i<12;i++){
              if(norm(add(b,F(w),-1))<1e-10)break;
              w=newton(w,b);
            }
            v=smooth(add(v,P(add(w,u,-1))));
          }
          return {hist,first};
        };
        const corr=solve(0),uncorr=solve(1),full=solve(2);
        return {x:'Cycle or Newton step',y:'Relative solution error',log:true,
          series:[['FAS with τ',corr.hist],['Omit τ',uncorr.hist],['Fine Newton',full.hist]],
          note:'For −u″ + u³ the first-step errors are '+fmt(corr.first)+' with τ and '+fmt(uncorr.first)+' without it. A two-grid cycle and a fine Newton step have different costs. Plot floor 10⁻¹⁵.'};
      });
      break;
    }
    default:throw Error('Unknown advanced experiment '+id);
  }
}

/* Calculations for the second course. Inputs are bounded by their controls. */
function pde(id,lab) {
 const {range,select,plot,seq,line,fmt}=lab;
 const {PI,exp,sin,cos,abs,sqrt,hypot,min,max,log2,log,pow}=Math;
 const sum=a=>a.reduce((s,v)=>s+v,0), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 const norm=a=>sqrt(dot(a,a)), inf=a=>max(...a.map(abs));
 const mat=(n,f)=>seq(n,i=>seq(n,j=>f(i,j)));
 const times=(A,x)=>A.map(row=>dot(row,x));
 const diff=(a,b)=>a.map((v,j)=>v-b[j]);
 const plus=(a,b,scale=1)=>a.map((v,j)=>v+scale*b[j]);
 const point=(x,y)=>x.map((v,j)=>[v,y[j]]);
 const seriesY=a=>a.map((v,i)=>[i,v]);
 const base=v=>max(1e-16,abs(v));
 const clip=(v,a,b)=>max(a,min(b,v));
 const eye=(i,j)=>+(i===j);
 // Gauss-Jordan inversion with partial pivoting, only for small dense demonstrations.
 function inverse(A){
  const n=A.length,B=A.map((r,i)=>r.concat(seq(n,j=>eye(i,j))));
  for(let k=0;k<n;k++){
   let j=k;
   for(let i=k+1;i<n;i++)if(abs(B[i][k])>abs(B[j][k]))j=i;
   [B[k],B[j]]=[B[j],B[k]];
   let t=B[k][k];
   if(abs(t)<1e-16)throw Error('Singular example at pivot '+k);
   for(let l=k;l<2*n;l++)B[k][l]/=t;
   for(let i=0;i<n;i++)if(i!==k){
    const q=B[i][k];
    for(let l=k;l<2*n;l++)B[i][l]-=q*B[k][l];
   }
  }
  return B.map(row=>row.slice(n));
 }
 function tri(sub,main,sup,rhs){
  const n=rhs.length,d=main.slice(),x=rhs.slice();
  for(let j=1;j<n;j++){let r=sub[j]/d[j-1];d[j]-=r*sup[j-1];x[j]-=r*x[j-1]}
  x[n-1]/=d[n-1];
  for(let j=n-2;j>=0;j--)x[j]=(x[j]-sup[j]*x[j+1])/d[j];
  return x;
 }
 const matrixNorm=A=>max(...A.map(r=>sum(r.map(abs))));
 function cheb(n){
  const x=seq(n+1,k=>cos(k*PI/n)),w=seq(n+1,k=>(k%2?-1:1)*(k===0||k===n ? .5 : 1));
  const d=mat(n+1,(i,j)=>i===j?0:w[j]/(w[i]*(x[i]-x[j])));
  d.forEach((r,i)=>r[i]=-sum(r));
  const dt=mat(n+1,(i,j)=>d[j][i]);
  const dd=mat(n+1,(i,j)=>dot(d[i],dt[j]));
  return {x,d,dd};
 }
 const product=([x,y],[u,v])=>[x*u-y*v,x*v+y*u];
 const twiddle=a=>[cos(a),sin(a)];
 function ft(v,sign=-1){
  const n=v.length;
  if(n===1)return v;
  if(n%2===1)return seq(n,k=>v.reduce((s,z,j)=>plus(s,product(z,twiddle(sign*2*PI*j*k/n))),[0,0]));
  const e=ft(v.filter((_,i)=>i%2===0),sign),o=ft(v.filter((_,i)=>i%2===1),sign);
  return seq(n,k=>plus(e[k%(n/2)],product(o[k%(n/2)],twiddle(sign*2*PI*k/n))));
 }
 const transform=u=>ft(u.map(v=>[v,0]));
 const back=F=>ft(F,1).map(z=>z[0]/F.length);
 const flux=(a,b)=>a<=b?(a>=0?a*a/2:b<=0?b*b/2:0):max(a*a,b*b)/2;
 switch(id){
 case 'II01':{
  const power=range('log₂ samples',3,7,1,5),phi=range('Shift (radians)',0,3,.1,.6);
  const normMode=select('Normalization',['Periodic integral','Average over period','Missing grid weight'],0);
  plot(()=>{
   const n=2**power(),period=2*PI,scale=[period,1,period][normMode()];
   const x=seq(n,j=>period*j/n);
   const f=t=>exp(5*(cos(t-phi())-1))*(1+.35*cos(5*t)),g=t=>exp(2*(cos(t)-1));
   const F=transform(x.map(f)),G=transform(x.map(g));
   const u=back(F.map((z,i)=>product(z,G[i]))).map(v=>v*(normMode()===2?1:scale/n));
   const v=x.map(t=>scale*sum(seq(512,j=>{let y=period*j/512;return f(y)*g(t-y)}))/512);
   return {x:'Angle (radians)',y:'Convolution',series:[['Circular FFT',point(x,u)],['Fine quadrature',point(x,v)]],
    note:'N = '+n+'. Maximum difference '+fmt(inf(diff(u,v)))+'. '+(normMode()===2?'Omitting 2π/N changes the scale. Refinement cannot repair the missing weight.':'Both computations use the same period and measure. Narrow peaks need more samples.')};
  });break;
 }
 case 'II02':{
  const count=range('Grid size',7,40,1,16),amp=range('Highest cosine',0,1,.1,.5),mean=range('Forcing mean',-1,1,.1,0);
  plot(()=>{
   const n=count(),x=seq(n,j=>2*PI*j/n),u=x.map(t=>sin(2*t)+amp()*cos(Math.floor(n/2)*t)+mean());
   const freq=j=>j>n/2?j-n:j;
   const first=v=>back(transform(v).map((z,j)=>product(z,[0,j===n/2?0:freq(j)])));
   const twice=first(first(u)),direct=back(transform(u).map((z,j)=>z.map(w=>-w*freq(j)**2)));
   const avg=sum(u)/n;
   let result='Incompatible. A solution gauge cannot repair this.';
   if(abs(avg)<=1e-10){
    const sol=back(transform(u).map((z,j)=>j===0?[0,0]:z.map(w=>w/freq(j)**2)));
    const load=back(transform(sol).map((z,j)=>z.map(w=>w*freq(j)**2)));
    result='Compatible up to roundoff. For −D₂v = f the mean-zero solution has maximum residual '+fmt(inf(diff(load,u)))+'.';
   }
   return {x:'Angle (radians)',y:'Second derivative',series:[['D applied twice',point(x,twice)],['Direct D₂',point(x,direct)]],
    note:'Maximum discrepancy '+fmt(inf(diff(twice,direct)))+'. '+(n%2?'An odd grid has distinct signed frequencies.':'The first derivative suppresses the unpaired Nyquist mode.')+' Using the input samples as Poisson forcing f gives mean '+fmt(avg)+'. '+result};
  });break;
 }
 case 'II03':{
  const degree=range('Maximum degree',12,60,4,36),bc=select('Endpoint data',['Both values','Left value, right slope'],1);
  plot(()=>{
   const exact=x=>exp(2*x)*cos(3*x),d1=x=>exp(2*x)*(2*cos(3*x)-3*sin(3*x));
   const rhs=x=>exp(2*x)*(-5*cos(3*x)-12*sin(3*x)),ae=[],de=[];let growth;
   for(let n=4;n<=degree();n+=2){
    const {x,d,dd}=cheb(n),u=x.map(exact),b=x.map(rhs),A=dd.map(row=>row.slice());
    growth=matrixNorm(dd);
    A[n]=seq(n+1,j=>eye(n,j));b[n]=exact(-1);
    A[0]=bc()?d[0]:seq(n+1,j=>eye(0,j));b[0]=bc()?d1(1):exact(1);
    ae.push([n,base(inf(diff(times(inverse(A),b),u)))]);
    de.push([n,base(inf(diff(times(dd,u),x.map(rhs))))]);
   }
   return {x:'Polynomial degree',y:'Maximum error',log:true,series:[['Boundary solve',ae],['Second derivative',de]],
   note:'Here u″ = f with u = exp(2x) cos(3x). At degree '+degree()+', ‖D²‖∞ = '+fmt(growth)+'. The differentiation error includes both endpoints. Values below 10⁻¹⁶ are drawn at that floor.'};
  });break;
 }
 case 'II04':{
  const degree=range('Maximum degree',12,44,4,32),mass=range('Reaction coefficient',0,20,.5,2),measure=select('Quantity',['Condition number','Solution error','Differential residual']);
  plot(()=>{
   const left=[],right=[];let result;
   for(let n=4;n<=degree();n+=4){
    const {x,dd}=cheb(n),v=x.slice(1,-1),A=mat(n-1,(i,j)=>-dd[i+1][j+1]),G=inverse(A),k=mass();
    const D=mat(n-1,(i,j)=>A[i][j]+k*eye(i,j)),B=mat(n-1,(i,j)=>eye(i,j)+k*G[i][j]);
    const Di=inverse(D),Bi=inverse(B);
    const u=v.map(t=>sin(PI*t)),b=u.map(a=>a*(PI*PI+k));
    const u1=times(Di,b),u2=times(G,times(Bi,b));
    const d=[matrixNorm(D)*matrixNorm(Di),inf(diff(u1,u)),inf(diff(times(D,u1),b))];
    const z=[matrixNorm(B)*matrixNorm(Bi),inf(diff(u2,u)),inf(diff(times(D,u2),b))];
    left.push([n,base(d[measure()])]);right.push([n,base(z[measure()])]);result=[d,z];
   }
   return {x:'Polynomial degree',y:['Condition in ∞ norm','Nodal error','‖Au − f‖∞'][measure()],log:true,series:[['Direct collocation',left],['Integral unknown',right]],
    note:'For −u″ + cu = f with u = sin(πx), use the discrete inverse G of Dirichlet −D² as the Green operator. Solve (I + cG)v = f and set u = Gv. Final condition numbers '+fmt(result[0][0])+' and '+fmt(result[1][0])+'. Values below 10⁻¹⁶ are drawn at that floor.'};
  });break;
 }
 case 'II05':{
  const rate=range('Decay rate',.5,5,.5,2),method=select('Integrator',['Forward Euler','Backward Euler','Explicit midpoint','Trapezoidal'],0);
  plot(()=>{
   let loc=[],glob=[];
   for(let j=2;j<=10;j++){
    const n=2**j,z=-rate()/n,r=[1+z,1/(1-z),1+z+z*z/2,(1+z/2)/(1-z/2)][method()];
    loc.push([j,base(r-exp(z))]);glob.push([j,base(r**n-exp(-rate()))]);
   }
   const slope=a=>fmt(log2(a[a.length-2][1]/a[a.length-1][1]));
   return {x:'log₂ step count on [0,1]',y:'Absolute error',log:true,series:[['First step',loc],['At t = 1',glob]],
    note:'Start at u(0) = 1 and solve u′ = −'+fmt(rate())+'u. Last observed orders are '+slope(loc)+' for one step and '+slope(glob)+' after accumulating steps.'};
  });break;
 }
 case 'II06':{
  const ecc=range('Eccentricity',0,.8,.05,.65),digits=range('Tolerance digits',3,9,1,5),show=select('Measure',['Accepted steps','Invariant errors','Phase error']);
  plot(()=>{
   const e=ecc(),tol=10**(-digits()),v0=sqrt((1+e)/(1-e)),L0=(1-e)*v0;
   const f=([x,y,u,v])=>{const a=-1/hypot(x,y)**3;return [u,v,a*x,a*y]};
   let t=0,h=.015,u=[1-e,0,0,v0],reject=0,steps=[],eng=[],ang=[],phase=[];
   for(let attempt=0;attempt<30000&&t<2*PI;attempt++){
    h=min(h,2*PI-t);
    const a=f(u),b=f(plus(u,a,.5*h)),c=f(plus(u,b,.75*h));
    const w=u.map((x,j)=>x+h*(2*a[j]+3*b[j]+4*c[j])/9);
    const d=f(w),q=u.map((x,j)=>x+h*(7*a[j]+6*b[j]+8*c[j]+3*d[j])/24);
    const er=inf(diff(q,w));
    if(er<=tol){
      u=w;t+=h;
      const [x,y,p,v]=u;
      steps.push([t,h]);eng.push([t,base((p*p+v*v)/2-1/hypot(x,y)+.5)]);ang.push([t,base(x*v-y*p-L0)]);
      let E=t;
      for(let a=0;a<10;a++)E-=(E-e*sin(E)-t)/(1-e*cos(E));
      const xr=cos(E)-e,yr=sqrt(1-e*e)*sin(E);
      phase.push([t,Math.atan2(y*xr-x*yr,x*xr+y*yr)]);
    }else reject++;
    h*=clip(.9*(tol/max(er,1e-20))**(1/3),.25,3);
   }
   return {x:'Time over one reference orbit',y:['Step size','Absolute drift','Angular error (radians)'][show()],
    series:[[['Step size',steps]],[['Energy',eng],['Angular momentum',ang]],[['Signed phase error',phase]]][show()],log:show()===1,
    note:'Bogacki–Shampine 3(2) with an absolute local test. '+steps.length+' accepted steps, '+reject+' rejected. '+(t<2*PI?'Attempt limit reached at t = '+fmt(t)+'. ':'')+'Last angular error modulo 2π is '+fmt(phase.at(-1)[1])+' rad. Peak energy drift '+fmt(max(...eng.map(v=>v[1])))+'.'};
  });break;
 }
 case 'II07':{
  const decay=range('Damping',.1,6,.1,1),omega=range('Frequency',0,6,.2,2),step=range('Step size',.05,1,.05,.5);
  const view=select('Display',['Amplification','Complex stability plane']);
  plot(()=>{
   const a=decay(),b=omega(),h=step();
   const R=t=>[hypot(1-t*a,t*b),1/hypot(1+t*a,t*b),hypot(1-t*a/2,t*b/2)/hypot(1+t*a/2,t*b/2),exp(-t*a)];
   const names=['Forward Euler','Backward Euler','Trapezoidal','Exact'];
   const values=R(h);
   if(view()){
    const circle=c=>seq(145,i=>[c+cos(i*PI/72),sin(i*PI/72)]),extent=max(1.25,b*h+.1);
    return {x:'Real part of z',y:'Imaginary part of z',series:[
      ['Forward Euler',circle(-1)],['Backward Euler',circle(1)],['Trapezoidal',[[0,-extent],[0,extent]]],
      ['hλ', [[-h*a,h*b]]],['Conjugate', [[-h*a,-h*b]]]],
     note:'Stable sets include the boundaries. Forward Euler uses the inside of the left disk, backward Euler the outside of the right disk, and the trapezoidal rule the left half-plane. The scaled pair has forward Euler modulus '+fmt(values[0])+'.'};
   }
   return {x:'Step size h',y:'Amplification |R(hλ)|',series:[...names.map((s,i)=>[s,line(0,h,100,t=>R(t)[i])]),['Stability limit',[[0,1],[h,1]]]],
    note:'Scaled pair hλ = −'+fmt(a*h)+' ± '+fmt(b*h)+'i. At the right edge, amplification is '+values.slice(0,3).map(fmt).join(', ')+' in legend order. Forward Euler '+(values[0]>1+1e-12?'grows even as the exact solution decays.':'is within its stability disk.')};
  });break;
 }
 case 'II08':{
  const power=range('Step count exponent',3,8,1,5),noise=range('Starting error',.001,.03,.001,.01),root=range('Other root',-.95,1.05,.05,.95);
  plot(()=>{
   const n=2**power();
   function response(z){
    const y=[0,noise()];
    for(let j=2;j<=n;j++)y.push((1+z)*y[j-1]-z*y[j-2]);
    return y.map((u,j)=>[j/n,u]);
   }
   const a=response(root()),b=response(1),c=response(-1);
   return {x:'Physical time',y:'Error on u′ = 0',series:[['Chosen root',a],['Repeated +1',b],['Alternating −1',c]],
    note:'The characteristic polynomial is (ξ − 1)(ξ − r). With '+n+' steps the repeated root amplifies the initial error by '+n+'. Chosen r gives a final error of '+fmt(a.at(-1)[1])+'. '+(root()>=1?'The root condition fails.':'The roots meet the zero-stability condition.')};
  });break;
 }
 case 'II09':{
  const m=range('Krylov dimension',1,8,1,4),count=range('Time steps',4,56,4,12),force=select('Forcing',['Constant','Linear in time'],1);
  plot(()=>{
   // Exponential Euler: approximate h phi_1(h A) g by Arnoldi and a small Taylor series.
   const a=[-.1,-.5,-1,-2,-4,-7,-11,-16],M=m(),n=count(),h=1/n;
   function action(g){
    const beta=norm(g);
    if(beta===0)return g;
    const V=[g.map(v=>v/beta)],H=mat(M,()=>0);
    for(let j=0;j<M;j++){
     let w=V[j].map((v,i)=>v*a[i]);
     for(let r=0;r<2;r++)for(let i=0;i<=j;i++){
      const p=dot(V[i],w);H[i][j]+=p;w=plus(w,V[i],-p);
     }
     const t=norm(w);
     if(j+1===M||t<1e-13)break;
     H[j+1][j]=t;V.push(w.map(v=>v/t));
    }
    let y=seq(M,j=>j===0?beta*h:0),term=y.slice();
    for(let k=1;k<42;k++){term=times(H,term).map(v=>h*v/(k+1));y=plus(y,term)}
    return seq(8,i=>sum(V.map((w,j)=>w[i]*y[j])));
   }
   let u=seq(8,()=>0),ref=u.slice(),reduced=[],time=[];
   for(let j=0;j<n;j++){
    const t=j*h,ff=1+force()*t;
    u=plus(u,action(u.map((v,i)=>a[i]*v+ff)));
    ref=ref.map((v,i)=>exp(a[i]*h)*v+Math.expm1(a[i]*h)*ff/a[i]);
    const s=t+h,exact=a.map(z=>Math.expm1(z*s)/z+force()*(Math.expm1(z*s)-z*s)/(z*z));
    reduced.push([s,base(norm(diff(u,ref)))]);time.push([s,base(norm(diff(ref,exact)))]);
   }
   return {x:'Time',y:'Error in Euclidean norm',log:true,series:[['Krylov approximation',reduced],['Time discretization',time]],
    note:'Eight diagonal rates from −0.1 to −16. The reference uses exact exponential actions at the chosen step size. Final projection error '+fmt(reduced.at(-1)[1])+', time error '+fmt(time.at(-1)[1])+'. Display floor 10⁻¹⁶.'};
  });break;
 }
 case 'II10':{
  const left=range('Left distance / h',.15,2,.05,.55),right=range('Right distance / h',.15,2,.05,1.3);
  plot(()=>{
   const a=left(),b=right(),nodes=[-a,0,b],w=[-b/(a*(a+b)),(b-a)/(a*b),a/(b*(a+b))];
   const D=h=>dot(w,nodes.map(z=>exp(z*h)))/h;
   const A=[],R=[];
   for(let k=0;k<=28;k++){
    const h=10**(-k/2);
    A.push([k/2,base(D(h)-1)]);R.push([k/2,base((4*D(h/2)-D(h))/3-1)]);
   }
   const check=seq(3,j=>dot(w,nodes.map(x=>x**j)));
   return {x:'−log₁₀ h',y:'Absolute error for exp′(0)',log:true,series:[['Three nodes',A],['Richardson',R]],
    note:'Scaled nodes −'+fmt(a)+', 0, '+fmt(b)+'. Moments through degree two are '+check.map(fmt).join(', ')+'. The leading truncation coefficient is ab/6 = '+fmt(a*b/6)+'. Refinement eventually amplifies rounding. Display floor 10⁻¹⁶.'};
  });break;
 }
 case 'II11':{
  const lambda=range('Bratu λ',.5,3.5,.1,2),guess=range('Trial slope',0,14,.25,4),branch=select('Shooting branch',['Lower','Upper'],1);
  plot(()=>{
   // Closed-form initial value solution for any initial slope.
   function curve(s,x){
    const a=sqrt(s*s+2*lambda())/2,b=Math.atanh(s/(2*a));
    return 2*log(Math.cosh(b)/Math.cosh(a*x-b));
   }
   const mismatch=s=>curve(s,1);
   let roots=[],lo=0;
   for(let k=1;k<=320;k++){
    let hi=k/16;
    if(mismatch(lo)*mismatch(hi)<0){
      let a=lo,b=hi;
      for(let i=0;i<50;i++){const c=(a+b)/2;if(mismatch(a)*mismatch(c)>0)a=c;else b=c}
      roots.push((a+b)/2);
    }
    lo=hi;
   }
   const n=40,t=seq(n-1,j=>(j+1)/n),f=z=>z.map((u,i)=>n*n*(2*u-(z[i-1]||0)-(z[i+1]||0))-lambda()*exp(u));
   let z=t.map(x=>guess()*x*(1-x)),r=f(z),k=0;
   for(;k<30&&inf(r)>1e-9;k++){
    const sub=z.map(()=>-n*n),d=tri(sub,z.map(u=>2*n*n-lambda()*exp(u)),sub,r.map(v=>-v));
    let scale=1;while(scale>1e-7&&norm(f(plus(z,d,scale)))>=norm(r))scale*=.5;
    if(scale<=1e-7)break;
    z=plus(z,d,scale);r=f(z);
   }
   const s=roots[branch()]??roots[0];
   return {x:'Position x',y:'Bratu solution',series:[['Trial IVP',line(0,1,90,x=>curve(guess(),x))],['Bracketed shot',line(0,1,90,x=>curve(s,x))],['Damped Newton',[[0,0],...point(t,z),[1,0]]]],
    note:'Trial endpoint mismatch '+fmt(mismatch(guess()))+'. Valid slopes '+roots.map(fmt).join(' and ')+'. Newton starts at s x(1−x) and '+(inf(r)<1e-9?'converged':'stopped without convergence')+' after '+k+' iterations. Residual '+fmt(inf(r))+'.'};
  });break;
 }
 case 'II12':{
  const tol=range('CG tolerance digits',1,12,1,3),p=range('Highest x mode',3,7,1,6);
  plot(()=>{
   const five=[],nine=[],fix=[],it=[];
   let iterations;
   for(const n of [8,16,32,64,128,256]){
    // Use the orthogonal eigenbasis of the two discrete Laplacians.
    const m=p(),u=seq(m,j=>1/(j+1)**3),q=seq(m,j=>j%3+1),l=u.map((v,j)=>PI**2*((j+1)**2+q[j]**2));
    const Lx=u.map((_,i)=>4*n*n*sin((i+1)*PI/(2*n))**2),Ly=q.map(v=>4*n*n*sin(v*PI/(2*n))**2);
    const A=Lx.map((v,j)=>v+Ly[j]),B=A.map((v,j)=>v-Lx[j]*Ly[j]/(6*n*n));
    // The load stencil uses the discrete five-point eigenvalues of −Δ_h.
    const f=u.map((v,j)=>l[j]*v),b=f.map((v,j)=>v*(1-A[j]/(12*n*n)));
    const D=b.map((v,j)=>v/B[j]);
    let x=u.map(()=>0),r=b.slice(),d=r.slice(),k=0;
    for(;k<30&&norm(r)>10**(-tol())*norm(b);k++){
     const Bd=d.map((v,j)=>v*B[j]),alpha=dot(r,r)/dot(d,Bd);
     x=plus(x,d,alpha);
     const rn=plus(r,Bd,-alpha);
     d=plus(rn,d,dot(rn,rn)/dot(r,r));r=rn;
    }
    iterations=k;
    const record=(table,a,b)=>table.push([log2(n),base(.5*norm(diff(a,b)))]);
    record(five,f.map((v,j)=>v/A[j]),u);record(nine,f.map((v,j)=>v/B[j]),u);
    record(fix,D,u);record(it,x,D);
   }
   return {x:'log₂ intervals per axis',y:'Discrete L² error',log:true,series:[['Five points',five],['Nine points',nine],['Corrected nine',fix],['CG error only',it]],
    note:'The manufactured solution combines '+p()+' sine products. CG solves the corrected system in modal coordinates. On the finest grid it takes '+iterations+' iterations. Solver error '+fmt(it.at(-1)[1])+', discretization error '+fmt(fix.at(-1)[1])+'. Floor 10⁻¹⁶.'};
  });break;
 }
 case 'II13':{
  const anis=range('log₁₀ y coefficient',-3,0,.25,-1),method=select('Smoother',['Weighted Jacobi','Red–black GS'],0),sweeps=range('Sweeps per side',1,4,1,2);
  plot(()=>{
   const b=10**anis(),den=2*(1+b),n=32;
   let work=0;
   function visit(N,f,u){
    const q=N+1;
    const location=(i,j)=>i+j*q;
    const local=(v,k)=>(v[k-1]+v[k+1]+b*(v[k-q]+v[k+q])+f[k]/(N*N))/den;
    if(N===2){u[4]=local(u,4);work++;return;}
    function smooth(reverse=false){
     for(let pass=0;pass<sweeps();pass++){
      const v=method()?u:u.slice();
      for(let color=0;color<2;color++)for(let j=1;j<N;j++)for(let i=1;i<N;i++){
       if((i+j)%2!==(reverse?1-color:color))continue;
       const k=location(i,j);work++;
       u[k]=method()?local(v,k):(u[k]+2*local(v,k))/3;
      }
     }
    }
    smooth();
    let r=new Float64Array(q*q);
    for(let j=1;j<N;j++)for(let i=1;i<N;i++){const k=location(i,j);r[k]=(local(u,k)-u[k])*N*N*den}
    const M=N/2,c=M+1,F=new Float64Array(c*c),e=new Float64Array(c*c);
    for(let j=1;j<M;j++)for(let i=1;i<M;i++){
     let v=0;
     for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)v+=r[location(2*i+x,2*j+y)]*(2-abs(x))*(2-abs(y));
     F[j*c+i]=v/16;
    }
    visit(M,F,e);
    for(let j=1;j<N;j++)for(let i=1;i<N;i++){
      const k=Math.floor(i/2)+c*Math.floor(j/2),x=i%2,y=(j%2)*c;
      u[location(i,j)]+=(e[k]+e[k+x]+e[k+y]+e[k+x+y])/4;
    }
    smooth(true);
   }
   const u=new Float64Array((n+1)**2),f=new Float64Array(u.length);
   for(let i=1;i<n;i++)for(let j=1;j<n;j++)u[i+j*(n+1)]=sin(PI*i/n)*(sin(PI*j/n)+.6*sin(27*PI*j/n));
   const start=norm(u),v=[[0,1]];
   for(let i=1;i<=8;i++){visit(n,f,u);v.push([i,base(norm(u)/start)])}
   return {x:'V-cycle',y:'Relative error',log:true,series:[['Multigrid',v]],
    note:'Solve −uₓₓ − b uᵧᵧ = 0 with zero boundary data, b = '+fmt(b)+'. Geometric mean factor in the Euclidean norm '+fmt(v.at(-1)[1]**(1/8))+'. '+fmt(work/8/31**2)+' point updates per fine unknown per cycle, excluding transfers and residual calculations. Each coarse level uses the five-point stencil.'};
  });break;
 }
 case 'II14':{
  const center=range('Interior x',.15,.85,.05,.45),step=range('Step size',.002,.08,.002,.02);
  plot(()=>{
   // Four linear triangles. The only unconstrained vertex is (p,1/2).
   const p=center(),pts=[[0,0],[1,0],[1,1],[0,1],[p,.5]],J=[],patch=[];
   let M=0,L=0;
   for(let j=0;j<4;j++){
    const [a,b]=pts[j],[c,d]=pts[(j+1)%4],[e,f]=pts[4];
    const det=(c-a)*(f-b)-(d-b)*(e-a),area=det/2;
    const G=[[d-f,e-c],[f-b,a-e],[b-d,c-a]].map(v=>v.map(t=>t/det));
    const K=G.map(v=>area*dot(v,G[2]));
    const val=[j,(j+1)%4,4].map(i=>1+2*pts[i][0]-pts[i][1]);
    patch.push(dot(K,val));J.push(K[2]);M+=area/6;L+=area/3;
   }
   const decay=m=>1/(1+step()*sum(J)/m);
   const trace=m=>[[0,0],[p,decay(m)],[1,0]];
   return {x:'Cut along y = 1/2',y:'Hat function amplitude',series:[['Initial',[[0,0],[p,1],[1,0]]],['Consistent mass',trace(M)],['Lumped mass',trace(L)]],
    note:'Four triangles around ('+fmt(p)+', 0.5). Interior stiffness contributions '+J.map(fmt).join(', ')+'. Assembled interior residual on 1 + 2x − y is '+fmt(sum(patch))+'. A backward Euler step with zero boundary and a unit hat gives amplitudes '+fmt(decay(M))+' and '+fmt(decay(L))+'.'};
  });break;
 }
 case 'II15':{
  const aspect=range('Minor semiaxis',.2,1,.05,.65),N=range('Boundary nodes',8,80,4,24),orient=select('Traversal',['Counterclockwise','Clockwise']),cut=range('Horizontal extent',.3,.98,.02,.8);
  plot(()=>{
   const n=N(),b=aspect(),s=orient()?-1:1;
   const boundary=seq(n,j=>{const t=s*2*PI*j/n;return [cos(t),b*sin(t)]});
   // Outward normal times speed equals (b cos t, sin t) for either traversal.
   function kernel(x,y,j){
    let [X,Y]=boundary[j],dx=x-X,dy=y-Y;
    return (dx*b*X+dy*Y/b)/(n*(dx*dx+dy*dy));
   }
   const K=mat(n,(i,j)=>{
    const [x,y]=boundary[i];
    return i===j?-.5-b/(2*n*(b*b*x*x+(y/b)**2)):kernel(x,y,j);
   });
   const g=boundary.map(([x,y])=>x*x-y*y),mu=times(inverse(K),g);
   const sol=line(-cut(),cut(),110,x=>sum(mu.map((v,j)=>kernel(x,0,j)*v)));
   return {x:'Horizontal coordinate, y = 0',y:'Harmonic potential',series:[['Nyström',sol],['Exact',sol.map(([x])=>[x,x*x])]],
    note:'Ellipse x² + (y/b)² = 1. Maximum error for x² − y² on the cut is '+fmt(inf(sol.map(([x,y])=>x*x-y)))+'. Boundary residual '+fmt(inf(diff(times(K,mu),g)))+'. The interior evaluation becomes nearly singular close to the boundary.'};
  });break;
 }
 case 'II16':{
  const p=range('Horizontal mode',1,15,1,5),q=range('Vertical mode',1,15,1,11),ratio=range('Maximum Δt / h²',.5,5,.25,2);
  plot(()=>{
   const n=16,m=n-1,x=seq(m,j=>sin((j+1)*PI*p()/n)),y=seq(m,j=>sin((j+1)*PI*q()/n));
   const applied=v=>v.map((u,j)=>(v[j-1]??0)+(v[j+1]??0)-2*u);
   function measure(v,r){
    const a=v.map(()=>-r/2),c=v.map(()=>1+r);
    const u=tri(a,c,a,plus(v,applied(v),r/2));
    return dot(v,u)/dot(v,v);
   }
   const gain=(p,r)=>{const z=2*r*sin(p*PI/(2*n))**2;return (1-z)/(1+z)};
   const measured=line(0,ratio(),20,r=>measure(x,r)*measure(y,r));
   const analytic=r=>gain(p(),r)*gain(q(),r);
   const err=inf(measured.map(([r,v])=>v-analytic(r)));
   const exact=r=>exp(-4*r*(sin(p()*PI/(2*n))**2+sin(q()*PI/(2*n))**2));
   return {x:'Diffusion number',y:'Full-step amplification',series:[['Complete ADI step',measured],['Predicted ADI',line(0,ratio(),120,analytic)],['Exact semidiscrete',line(0,ratio(),120,exact)]],
    note:'Separable Dirichlet sine data on 16 intervals. Each factor uses one tridiagonal solve and one explicit difference. Maximum measured discrepancy '+fmt(err)+'. Stability allows a negative or weakly damped multiplier.'};
  });break;
 }
 case 'II17':{
  const cfl=range('Courant number',.1,1.2,.05,.8),steps=range('Steps',3,70,1,28),method=select('Stencil',['Upwind','Centered FTCS','Lax–Wendroff'],2);
  plot(()=>{
   const n=100,c=cfl(),x=seq(n,i=>i/n),pulse=t=>exp(14*(cos(2*PI*(t-.25))-1));
   let u=x.map(pulse),exact=x.map(t=>pulse(t-c*steps()/n));
   for(let k=0;k<steps();k++)u=u.map((v,i)=>{
     const a=u[(i+n-1)%n],b=u[(i+1)%n];
     return method()===0?v-c*(v-a):v-.5*c*(b-a)+(method()===2 ? .5*c*c*(a-2*v+b):0);
   });
   function phase(v){return Math.atan2(-dot(v,x.map(t=>sin(2*PI*t))),dot(v,x.map(t=>cos(2*PI*t))))}
   const shift=phase(u)-phase(exact);
   return {x:'Periodic position',y:'Advected pulse',series:[['Numerical',point(x,u)],['Exact shift',point(x,exact)]],
    note:'Peak change '+fmt(max(...u)-max(...exact))+'. First-mode phase error '+fmt(Math.atan2(sin(shift),cos(shift)))+' rad. '+(method()===1?'At fixed nonzero Courant number, centered forward Euler amplifies a band of modes under refinement.':c>1?'The Courant number exceeds the stability limit.':'The Courant number is in the stable range for this stencil.')};
  });break;
 }
 case 'II18':{
  const C=range('Advection number',.05,.6,.05,.45),D=range('Diffusion number',0,.18,.01,.04),adv=select('Advective flux',['Upwind','Centered']),end=range('Steps',10,130,10,70);
  plot(()=>{
   const n=80,c=C(),r=D(),x=seq(n,i=>(i+.5)/n),initial=x.map(t=>exp(-160*(t-.6)**2));
   let u=initial.slice(),net=0;
   const F=(a,b)=>c*(adv()?(a+b)/2:a)-r*(b-a);
   for(let k=0;k<end();k++){
    const fluxes=seq(n+1,j=>F(u[j-1]??0,u[j]??u[n-1]));
    net+=(fluxes[0]-fluxes[n])/n;
    u=u.map((v,j)=>v+fluxes[j]-fluxes[j+1]);
   }
   const change=(sum(u)-sum(initial))/n;
   return {x:'Cell center',y:'Cell average',series:[['Final',point(x,u)],['Initial',point(x,initial)]],
    note:'Zero inflow ghost cell and zero-gradient outflow. Mass change '+fmt(change)+', boundary flux budget '+fmt(net)+', defect '+fmt(change-net)+'. Minimum '+fmt(min(...u))+'. '+(adv()&&r<c/2?'The centered update has a negative neighbor weight. Conservation still holds.':'The chosen update has nonnegative weights.')};
  });break;
 }
 case 'II19':{
  const L=range('Left state',-1,1,.1,1),R=range('Right state',-1,1,.1,-.4),count=range('Cells',40,240,20,120),tend=range('Final time',.05,.8,.05,.5);
  plot(()=>{
   const n=count(),l=L(),r=R(),t=tend(),h=2/n,steps=max(1,Math.ceil(t*max(abs(l),abs(r))/(.8*h)));
   const x=seq(n,i=>-1+(i+.5)*h),speed=(l+r)/2;
   let u=x.map(z=>z<0?l:r);
   for(let i=0;i<steps;i++){
    const f=seq(n+1,j=>flux(u[j-1]??l,u[j]??r));
    u=u.map((v,j)=>v+t*(f[j]-f[j+1])/(h*steps));
   }
   const exact=z=>l>r?(z<t*speed?l:r):clip(z/t,l,r);
   const primitive=z=>l*z+(l>r?(r-l)*max(0,z-t*speed):(max(0,z-t*l)**2-max(0,z-t*r)**2)/(2*t));
   const avg=x.map(z=>(primitive(z+h/2)-primitive(z-h/2))/h);
   const err=h*sum(diff(avg,u).map(abs));
   let note;
   if(l>r){
    const j=u.findIndex(v=>v<=speed),pos=j>0?x[j-1]+h*(u[j-1]-speed)/(u[j-1]-u[j]):0;
    note='Shock speed '+fmt(speed)+'. Numerical midpoint speed '+fmt(pos/t)+'.';
   }else if(l<r){
    const i=u.findIndex(v=>v>l+.05*(r-l)),j=u.findLastIndex(v=>v<r-.05*(r-l));
    note='Entropy fan edges '+fmt(l*t)+' and '+fmt(r*t)+'. The numerical 5–95% transition spans '+(i>=0&&j>=i?fmt(x[i])+' to '+fmt(x[j]):'less than one cell')+'.';
   }else note='Equal states give a constant solution.';
   return {x:'Position',y:'Burgers solution',series:[['Godunov',point(x,u)],['Exact cell averages',point(x,avg)],['Entropy profile',l>r?[[-1,l],[t*speed,l],[t*speed,r],[1,r]]:line(-1,1,600,exact)]],
    note:note+' Cell-average L¹ discrepancy '+fmt(err)+' at t = '+fmt(t)+'. Swap the two states to change wave type.'};
  });break;
 }
 case 'II20':{
  const initial=select('Initial data',['Box pulse','Sine wave']),limiter=select('Reconstruction',['Piecewise constant','Minmod','Monotonized central','Unlimited centered'],2);
  const output=select('Display',['Solution','Total variation','Mass defect','Overshoot','Falling width']),steps=range('Steps',5,100,5,55);
  plot(()=>{
   const n=120,x=seq(n,i=>(i+.5)/n),u0=x.map(v=>initial() ? .5+.45*sin(2*PI*v):+(v>=.25&&v<.6));
   const minmod=(a,b,c)=>a>0&&b>0&&c>0?min(a,b,c):a<0&&b<0&&c<0?max(a,b,c):0;
   function advance(v,type){
    const slope=v.map((a,i)=>{
     let left=a-v[(i+n-1)%n],right=v[(i+1)%n]-a,center=(left+right)/2;
     return [0,minmod(left,right,center),minmod(2*left,2*right,center),center][type];
    });
    const f=v.map((a,i)=>flux(a+.5*slope[i],v[(i+1)%n]-.5*slope[(i+1)%n]));
    return v.map((a,i)=>a+.25*(f[(i+n-1)%n]-f[i]));
   }
   function test(type){
    let u=u0.slice(),hist=[null,[],[],[],[]];
    for(let k=0;k<=steps();k++){
     const deltas=u.map((a,i)=>a-u[(i+n-1)%n]);
     hist[1].push([k,sum(deltas.map(abs))]);
     hist[2].push([k,(sum(u)-sum(u0))/n]);
     hist[3].push([k,max(0,max(...u)-max(...u0),min(...u0)-min(...u))]);
     hist[4].push([k,(max(...u)-min(...u))/max(1e-12,-min(...deltas))]);
     if(k<steps())u=advance(advance(u,type),type).map((a,i)=>.5*(a+u[i]));
    }
    hist[0]=point(x,u);return hist;
   }
   const v=test(limiter()),alt=limiter()===0?2:0,w=test(alt);
   const metric=['Cell average','Total variation','Signed mass defect','Excursion outside initial range','Effective width (cells)'];
   return {x:output()?'Step number':'Periodic position',y:metric[output()],series:[['Selected',v[output()]],[alt?'MC limiter':'First order',w[output()]],...(output()?[]:[['Initial',point(x,u0)]])],
   note:'Burgers flux and SSPRK2 with Δt/Δx = 0.25. Final variation '+fmt(v[1].at(-1)[1])+', mass defect '+fmt(v[2].at(-1)[1])+', overshoot '+fmt(v[3].at(-1)[1])+'. Width divides the range by the steepest one-cell decrease.'};
  });break;
 }
 case 'II21':{
  const task=select('Experiment',['Lie and Strang','IMEX stability']),s=range('Shear coupling',0,4,.25,2);
  const d=range('Diffusive decay',5,40,1,20),b=range('Explicit reaction',-15,5,1,-10);
  plot(()=>{
   if(task()){
    // Scalar Fourier mode with linear reaction: λ_D = −d, λ_R = b.
    const h=.4;
    const A=t=>abs(1+t*b())/(1+t*d()),B=t=>abs(1+t*(b()-d()));
    return {x:'Step size',y:'One-step amplification',series:[['IMEX Euler',line(0,h,120,A)],['Forward Euler',line(0,h,120,B)],['Exact decay',line(0,h,120,t=>exp((b()-d())*t))],['Neutral limit',[[0,1],[h,1]]]],
     note:'A diffusion mode decays at rate '+d()+' and reacts at rate '+b()+'. Treat only diffusion implicitly. At h = 0.4 the IMEX modulus is '+fmt(A(h))+'. An explicitly treated reaction can still limit the step size.'};
   }
   const lie=[],strang=[],a=s();
   for(let j=1;j<=9;j++){
    const n=2**j,h=1/n,ex=a*(exp(-1)-exp(-3))/2;
    let x=0,y=1,u=0;
    for(let k=0;k<n;k++){
     x=exp(-h)*x+h*a*exp(-3*h)*y;
     u=exp(-h)*u+h*a*exp(-2*h)*y;
     y*=exp(-3*h);
    }
    lie.push([j,base(x-ex)]);strang.push([j,base(u-ex)]);
   }
   const order=v=>fmt(log2(v.at(-2)[1]/v.at(-1)[1]));
   return {x:'log₂ steps to t = 1',y:'Absolute error in first component',log:true,series:[['Lie',lie],['Strang',strang]],
    note:'A = diag(−1,−3), B maps (x,y) to (cy,0), initial state (0,1). '+(a?'Measured terminal orders '+order(lie)+' and '+order(strang)+'. Set c = 0 to make the operators commute.':'The flows commute. Both errors vanish down to the 10⁻¹⁶ display floor.')};
  });break;
 }
 case 'II22':{
  const amp=range('Initial amplitude',6,28,.25,16),power=range('Grid exponent',4,6,1,5),level=range('Steps per 0.15',30,240,30,90),digits=range('Tolerance digits',3,10,1,7);
  plot(()=>{
   const N=2**power(),dt=.15/level(),tol=10**(-digits());
   const grid=n=>{
    const face=seq(n,j=>n*n*(1+(j+.5)/n));
    const lower=face.slice(0,-1).map(v=>-dt*v),upper=face.slice(1).map(v=>-dt*v);
    const main=lower.map((v,j)=>1-v-upper[j]);
    return {lower,upper,main,apply:u=>u.map((v,j)=>main[j]*v+lower[j]*(u[j-1]??0)+upper[j]*(u[j+1]??0)-dt*v*v)};
   };
   const g=grid(N),b=grid(N/2);
   let phi=seq(N-1,j=>sin(PI*(j+1)/N)),lambda;
   for(let k=0;k<70;k++){
    // Inverse iteration with the positive Dirichlet diffusion matrix.
    const t=tri(g.lower,g.main.map(v=>v-1),g.upper,phi);
    lambda=1/(dt*inf(t));phi=t.map(v=>v/inf(t));
   }
   const threshold=lambda*sum(phi)/dot(phi,phi);
   function sweep(u,v,G,count){
    for(let t=0;t<count;t++)for(let j=0;j<u.length;j++){
     const rhs=v[j]-G.lower[j]*(u[j-1]??0)-G.upper[j]*(u[j+1]??0);
     const root=G.main[j]**2-4*dt*rhs;
     if(root<0)return false;
     u[j]=2*rhs/(G.main[j]+sqrt(root));
    }
    return true;
   }
   const restrict=a=>seq(N/2-1,j=>(a[2*j]+2*a[2*j+1]+a[2*j+2])/4);
   const prolong=e=>seq(N-1,j=>j%2?e[(j-1)/2]:((e[j/2-1]??0)+(e[j/2]??0))/2);
   function solve(v,fas){
    let u=v.slice(),err=norm(diff(v,g.apply(u)));
    for(let k=0;k<(fas?24:12);k++){
      if(err<=tol*norm(v))return u;
      if(fas){
       if(!sweep(u,v,g,2))return null;
       const uc=restrict(u),w=uc.slice(),rhs=plus(b.apply(uc),restrict(diff(v,g.apply(u))));
       if(!sweep(w,rhs,b,12))return null;
       u=plus(u,prolong(diff(w,uc)));
       if(!sweep(u,v,g,2))return null;
       err=norm(diff(v,g.apply(u)));
      }else{
       const du=tri(g.lower,g.main.map((a,j)=>a-2*dt*u[j]),g.upper,diff(v,g.apply(u)));
       let a=1;
       while(a>1e-6&&norm(diff(v,g.apply(plus(u,du,a))))>=err)a/=2;
       if(a<=1e-6)return null;
       u=plus(u,du,a);err=norm(diff(v,g.apply(u)));
      }
    }
    return err<=tol*norm(v)?u:null;
   }
   const states=[];
   function run(method){
    let u=phi.map(v=>amp()*v),hist=[[0,amp()]],status='complete';
    for(let k=1;k<=level();k++){
     u=method===0?tri(g.lower,g.main,g.upper,u.map(v=>v+dt*v*v)):solve(u,method===2);
     if(!u||!Number.isFinite(norm(u))||min(...u)<0){status='solve failed at step '+k;break}
     hist.push([dt*k,max(...u)]);
     if(max(...u)>120){status='peak passed 120 at step '+k;break}
    }
    states.push(status);return hist;
   }
   const names=['IMEX Euler','Newton','Two-grid FAS'];
   const lines=names.map((name,j)=>[name,run(j)]);
   return {x:'Time',y:'Peak temperature',series:lines,note:'N = '+N+', Δt = '+fmt(dt)+', relative residual tolerance '+fmt(tol)+'. For first-mode data, the semidiscrete comparison predicts decay below '+fmt(lambda)+' and finite-time blow-up above '+fmt(threshold)+'. '+states.map((s,i)=>names[i]+' '+s).join('. ')+'. A failed implicit step alone cannot establish blow-up.'};
  });break;
 }
 default: throw Error('Missing PDE experiment '+id);
 }
}

for(let el of document.querySelectorAll('[data-lab]')){
 const id=el.dataset.lab,api=panel(el,id);
 if(id.startsWith('II'))pde(id,api);else if(id.startsWith('I')&&+id.slice(1)>=13)advanced(id,api);else basic(id,api)
}
})();
