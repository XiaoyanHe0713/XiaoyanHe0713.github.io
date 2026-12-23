'use strict';
const $=id=>document.getElementById(id), element=id=>$(id).value;
const cases={
 wave:['Sinusoidal front','The liquid starts on the left. Drag the time control, then move the dashed cut to compare the temperatures across the three fronts.','The graph and level set use a sharp front. For enthalpy the line marks the liquid area in each row. The energy defect is stored energy change minus net heat input.'],
 planar:['Planar benchmark','The exact front is flat. Its dashed vertical reference lies almost on top of the computed fronts. Use the numbers to resolve the difference.','All three runs start from the similarity benchmark at t = 0.04. Enthalpy initialization redistributes heat in cut cells. A shared gradient formula makes the two sharp schemes coincide for a flat front. The enthalpy front uses the integrated liquid fraction.'],
 disk:['Melting disk','The solid is the cold disk inside the white curve. The square walls stay hot. Compare the radii inferred from the unmelted areas.','The polar tracker moves a star-shaped curve. The enthalpy line marks a liquid fraction of 0.5. The table reports the equivalent radius from total solid area.'],
 similarity:['Fitted grid in 1D','The moving mesh has 128 intervals. Switch to the live solution to vary the material properties.','All computed and reference values use the same physical time. The level field uses the same heat solve as the fitted front.'],
 live:['Live similarity solution','Change the Stefan number to see how much faster the ice melts when sensible heat increases relative to latent heat.','The live calculation solves the scalar similarity equation by bisection. The profile is extended by zero beyond the moving front.']
};
const kinds={track:'Tracking',level:'Level set',enthalpy:'Enthalpy',exact:'Exact',fit:'Fitted',live:'Similarity'};
const palette={track:'#005b74',level:'#ce5625',enthalpy:'#8252a1',fit:'#00776d',exact:'#c44d20',live:'#00776d'};
const controls=$('case');
const heatmap=[[18,47,74],[0,125,147],[98,196,175],[245,217,145],[222,100,44]];
let ticker=null, mode=null, keys=[], N=64;
const decimals=(v,k=5)=>v.toFixed(k), exp=v=>v.toExponential(2).replace('e-','e−');
function erf(x){
 let term=x, sum=x;
 for(let i=1;i<=35;i++){term*=-x*x/i;sum+=term/(2*i+1)}
 return 2*sum/Math.sqrt(Math.PI);
}
function live(t,ste){
 let a=0,b=2;
 const residual=l=>Math.sqrt(Math.PI)*l*Math.exp(l*l)*erf(l)-ste;
 for(let k=0;k<56;k++){
  const l=(a+b)/2;
  if(residual(l)>0)b=l;else a=l;
 }
 const lam=(a+b)/2, s=2*lam*Math.sqrt(t);
 const curve=Array.from({length:301},(_,i)=> i/100<s ? 1-erf((i/100)/(2*Math.sqrt(t)))/erf(lam) : 0);
 return {t,s,lam,residual:residual(lam),curve};
}
function stop(){
 if(ticker!==null)clearInterval(ticker);
 ticker=null;
 $('play').textContent='Play';
}
function adapt(){
 stop();
 mode=element('case');
 const d2=mode!=='similarity'&&mode!=='live';
 $('heat').hidden=!d2;
 $('ste').hidden=mode!=='live';
 $('state').textContent=mode==='live'?'Live calculation':d2?'Computed frames · N = 64':'Computed frames · N = 128';
 $('heading').textContent=d2?'Temperature along the cut':'Temperature profile';
 $('guide').textContent=cases[mode][1];
 $('caption').textContent=cases[mode][2];
 keys=d2?Object.keys(window.stefanData[mode]):mode==='similarity'?['fit','exact']:['live'];
 $('key').innerHTML=keys.map(k=>'<span style="--color:'+palette[k]+'">'+kinds[k]+'</span>').join('');
 $('fields').innerHTML=d2?keys.map(k=>'<figure><figcaption>'+kinds[k]+'</figcaption><canvas role="img" width="520" height="520" id="field-'+k+'" aria-label="'+kinds[k]+' temperature on the unit square"></canvas></figure>').join(''):'';
 $('cross').max=mode==='disk'?64:63;
 $('cross').value=32;
 paint();
}
function drawField(key,frame,y,j){
 const node=$('field-'+key),cx=node.getContext('2d');
 const disk=mode==='disk',W=N+1,H=disk?N+1:N;
 const heat=atob(frame.heat),grid=document.createElement('canvas');
 grid.width=W;grid.height=H;
 const gx=grid.getContext('2d'),image=gx.createImageData(W,H);
 for(let r=0;r<H;r++){
  for(let i=0;i<W;i++){
   const value=heat.charCodeAt((H-r-1)*W+i)/255*4;
   const start=Math.min(3,Math.floor(value)),alpha=value-start;
   for(let c=0;c<3;c++)image.data[4*(r*W+i)+c]=(1-alpha)*heatmap[start][c]+alpha*heatmap[start+1][c];
   image.data[4*(r*W+i)+3]=255;
  }
 }
 gx.putImageData(image,0,0);
 const U=node.width;
 cx.imageSmoothingEnabled=true;
 cx.drawImage(grid,0.5,disk ? .5 : 0,N,N,0,0,U,U);
 const point=(x,y)=>cx.lineTo(U*x,U*(1-y));
 cx.beginPath();
 let R=frame.curve;
 if(disk){
  for(let i=0;i<=R.length;i++){
   const a=2*Math.PI*i/R.length;
   point(.5+R[i%R.length]*Math.cos(a),.5+R[i%R.length]*Math.sin(a));
  }
 }else{
  point(R[0],0); R.forEach((x,i)=>point(x,(i+.5)/N));point(R[N-1],1);
 }
 cx.lineWidth=8;cx.strokeStyle='#102e45';cx.stroke();cx.lineWidth=4.5;cx.strokeStyle='#fff';cx.stroke();
 cx.save();
 cx.setLineDash([12,9]);
 cx.lineWidth=3;
 cx.beginPath(); point(0,y);point(1,y);cx.stroke();
 if(mode==='planar'){
  cx.beginPath();cx.strokeStyle='#ffe386';point(frame.exact,0);point(frame.exact,1);cx.stroke();
 }
 cx.restore();
 node.setAttribute('aria-label',kinds[key]+', '+cases[mode][0]+', liquid area '+decimals(frame.melt)+'. Time '+decimals(frame.t));
 return Array.from({length:W},(_,i)=>heat.charCodeAt(j*W+i)/255);
}
function linePlot(series,xmax){
 const node=$('graph'),C=node.getContext('2d');
 const dpr=Math.max(1,devicePixelRatio),width=node.clientWidth,height=node.clientHeight;
 node.width=Math.round(width*dpr);node.height=Math.round(height*dpr);
 C.scale(dpr,dpr);
 const x=v=>34+v*(width-51), y=v=>height-26-v*(height-36);
 C.lineCap='round';C.font='11px system-ui';C.fillStyle='#455e67';
 C.textAlign='right';
 for(let i=0;i<=4;i++){
  const v=i/4;
  C.fillText(decimals(v,2).replace(/0$/,''),27,y(v)+4);
  C.strokeStyle='#d6e0df';C.lineWidth=1;C.beginPath();C.moveTo(x(0),y(v));C.lineTo(x(1),y(v));C.stroke();
 }
 C.textAlign='center';
 for(let i=0;i<=4;i++){
  const v=i/4;
  C.fillText(String(v*xmax),x(v),height-9);
 }
 C.fillText('x',width-5,height-9);
 keys.forEach((key,i)=>{
  C.beginPath();C.strokeStyle=palette[key];C.lineWidth=!i?3:2;
  C.setLineDash(i===0?[]:i===1?[9,4]:[1,5]);
  series[i].forEach((a,j)=>C.lineTo(x(j/(series[i].length-1)),y(a)));
  C.stroke();
 });
 node.setAttribute('aria-label','Temperature profile for '+cases[mode][0]+'. Horizontal axis 0 to '+xmax+'. Vertical scale 0 to 1.');
}
function table(labels,rows){
 $('columns').innerHTML='<tr>'+labels.map(l=>'<th scope="col">'+l+'</th>').join('')+'</tr>';
 $('diagnostics').innerHTML=rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('');
}
function paint(){
 const i=Number(element('step')),D=window.stefanData;
 let t;
 if(mode==='similarity'){
  const f=D.similarity[i];
  t=f.t;linePlot([f.signal,f.reference],1.5);
  table(['Method','Front','Error'],[
   ['Fitted',decimals(f.s,7),exp(Math.abs(f.s-f.exact))],
   ['Level field',decimals(f.level,7),exp(Math.abs(f.level-f.exact))],
   ['Exact',decimals(f.exact,7),'—']
  ]);
 }else if(mode==='live'){
  t=.04+.96*i/40;
  const ste=Number(element('number')),r=live(t,ste);$('value').textContent=decimals(ste,2);
  linePlot([r.curve],3);
  table(['Ste','λ','Front','|Residual|'],[[decimals(ste,2),decimals(r.lam,7),decimals(r.s,6),exp(Math.abs(r.residual))]]);
 }else{
  const j=Number(element('cross')),y=(j+(mode==='disk'?0:.5))/N;
  $('ys').textContent=decimals(y,3);
  const lines=[], rows=[];
  for(const key of keys){
   const f=D[mode][key][i];
   t=f.t;
   lines.push(drawField(key,f,y,j));
   const measure=mode==='wave'?decimals(f.curve[j]):mode==='disk'?decimals(f.radius):exp(f.front_err);
   rows.push([kinds[key],decimals(f.melt),measure,exp(f.defect)]);
  }
  linePlot(lines,1);
  table(['Method','Liquid area',mode==='wave'?'Front x':mode==='disk'?'Equiv. radius':'Front error','Energy defect'],rows);
 }
 $('time').textContent='t = '+decimals(t,4);
}
$('play').onclick=()=>{
 if(ticker!==null){stop();return;}
 if(+element('step')===40)$('step').value=0;
 paint();$('play').textContent='Pause';
 ticker=setInterval(()=>{
  $('step').value=+element('step')+1;
  paint();if(+element('step')>=40)stop();
 },175);
};
$('reset').onclick=()=>{stop();$('step').value=0;$('number').value=1;$('cross').value=32;paint()};
$('step').oninput=()=>{stop();paint()};
$('cross').oninput=paint;
$('number').oninput=paint;
controls.onchange=adapt;
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
if(window.self!==window.top){document.body.classList.add('embedded');$('name').hidden=true;$('resources').hidden=true;}
if(window.stefanData){
 adapt();window.addEventListener('resize',paint);
}else{
 $('guide').textContent='Keep results/frames.js alongside this viewer to load the simulation data.';
}
