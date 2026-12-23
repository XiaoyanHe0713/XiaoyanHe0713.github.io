/* A Dirichlet heat solution on the unit square, sampled in orthographic projection. */
(()=>{
const el=document.getElementById('surface'),ctx=el.getContext('2d'),slider=document.querySelector('.feature input'),stamp=document.querySelector('.feature output'),play=document.getElementById('animate');
const pi=Math.PI,s=Math.sin;
let time=Number(slider.value),playing=false,last=0;
function draw(){
const dark=document.documentElement.dataset.theme==='dark', ink=dark?'#9fcac5':'#6d8d8b',green=dark?'#5dc5b6':'#08766c', base=dark?'#112933':'#f7f9f6';
const c=ctx;c.setTransform(el.width/650,0,0,el.height/420,0,0);c.clearRect(0,0,650,420);
const t=time*.00036; stamp.textContent='t = '+t.toFixed(4);
const d=[0,0,...Array.from({length:12},(_,i)=>Math.exp(-(i+2)*pi*pi*t))];
function heat(x,y){return .43*s(x*pi)*s(y*pi)*d[2]+.73*s(2*x*pi)*s(2*y*pi)*d[8]+.59*s(x*pi)*s(2*y*pi)*d[5]+.26*s(3*x*pi)*s(y*pi)*d[10]}
const proj=(x,y,z=0)=>[321+300*x-278*y,96+115*x+147*y-100*z];
function line(pts,col,width=1,dash=[],fill=null){c.beginPath();c.setLineDash(dash);for(let p of pts)c.lineTo(...p);c.strokeStyle=col;c.lineWidth=width;if(fill){c.closePath();c.fillStyle=fill;c.fill()}c.stroke()}
function label(x,y,v){c.fillStyle=ink;c.font='italic 20px Georgia';c.fillText(v,x,y)}
for(let i=0;i<=10;i++){
let a=i*.1;line([proj(a,0,-.19),proj(a,1,-.19)],ink+'4d',.8);line([proj(0,a,-.19),proj(1,a,-.19)],ink+'4d',.8)}
for(let [x,y] of [[1,0],[0,1],[0,0],[1,1]])line([proj(x,y,-.19),proj(x,y,.07)],ink+'8a',1,[3,4])
line([proj(0,0,-.19),proj(1.055,0,-.19)],ink+'bb');line([proj(0,0,-.19),proj(0,1.055,-.19)],ink+'bb');
label(631,256,'x');label(14,293,'y');
let n=48,prev;
for(let j=0;j<=n;j++){
 let row=Array.from({length:n+1},(_,i)=>proj(i/n,j/n,heat(i/n,j/n)));
 if(prev){
 for(let i=0;i<n;i++){
 let z=heat((i+.5)/n,(j-.5)/n),tint=dark?19+12*z:96-13*z;
 let color='hsl(170, '+(dark?34:45)+'%, '+tint+'%)';
 line([prev[i],prev[i+1],row[i+1],row[i]],green,.74,[],color)
 }
 }
 prev=row;
}
for(let edge of [[[1,0],[1,1]],[[0,1],[1,1]]])line(edge.map(([x,y])=>proj(x,y,0)),green,1.5)
let slice=Array.from({length:131},(_,i)=>proj(i/130,.25,heat(i/130,.25)));
line(slice,dark?'#ffc29b':'#d56734',2.8);
let pt=slice[34];
c.fillStyle=dark?'#ffc29b':'#d56734';c.beginPath();c.arc(...pt,4.5,0,2*pi);c.fill();
}
function update(now){
 if(!playing)return;
 if(now-last>44){time+=.32;last=now;if(time>100){time=100;set(false)}slider.value=time;draw()}requestAnimationFrame(update)
}
function set(flag){playing=flag;play.classList.toggle('running',flag);play.setAttribute('aria-label',flag?'Pause heat flow':'Play heat flow');if(flag){if(time>=100)time=0;requestAnimationFrame(update)}}
play.onclick=()=>set(!playing);slider.oninput=()=>{set(false);time=Number(slider.value);draw()};
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});draw()
})();
