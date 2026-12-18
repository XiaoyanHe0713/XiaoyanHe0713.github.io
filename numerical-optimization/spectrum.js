(()=>{
// Products count applications of A inside the solver.
// The exact solution below is used only for the diagnostic.
function solve(lambda, method, target, fixed) {
  const L=lambda.at(-1), mu=lambda[0], root=Math.sqrt(L/mu);
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
  const Ax=x=>x.map((xi,i)=>lambda[i]*xi);
  const optimum=lambda.map(v=>1/v);
  const initial=optimum.reduce((a,b)=>a+b,0);
  const gap=x=>x.reduce((s,v,i)=>s+lambda[i]*((v-optimum[i])**2),0)/initial;
  let x=lambda.map(()=>0), y=x, t=1;
  let r=lambda.map(()=>1), p=r;
  const history=[1];
  for(let k=1;k<=20000;k++){
    if(method==='GD'){
      const g=Ax(x), step=2/(L+mu);
      x=x.map((v,i)=>v+step*(1-g[i]));
    } else if(method==='NAG'){
      const g=Ax(y), old=x;
      x=y.map((v,i)=>v+(1-g[i])/L);
      const next=(1+Math.sqrt(1+4*t*t))/2;
      const beta=fixed?(root-1)/(root+1):(t-1)/next;
      y=x.map((v,i)=>v+beta*(v-old[i]));
      t=next;
    } else {
      const Ap=Ax(p), rr=dot(r,r), alpha=rr/dot(p,Ap);
      x=x.map((v,i)=>v+alpha*p[i]);
      r=r.map((v,i)=>v-alpha*Ap[i]);
      const beta=dot(r,r)/rr;
      p=r.map((v,i)=>v+beta*p[i]);
    }
    const value=gap(x);
    if(!Number.isFinite(value)) throw Error('Numerical breakdown');
    history.push(value);
    if(value<=target) return history;
  }
  throw Error('Target was not reached within 20,000 products');
}

function run(kappa, target, fixed) {
  return [3,60].map(count=>{
    const lambda=Array.from({length:60},(_,i)=>
      kappa**((i%count)/(count-1)));
    const traces=['GD','NAG','CG'].map(m=>solve(lambda,m,target,fixed));
    return {lambda,traces};
  });
}


const pySource="\"\"\"MA 574, Chapter 2 extension. Run with Python 3. No packages required.\nRelative objective gaps are recorded after each matrix-vector product.\nThe reference solution is used only by the diagnostic.\n\"\"\"\nfrom math import sqrt, isfinite\n\nKAPPA = 100\nTARGET = 1e-8\nFIXED_MOMENTUM = True\n\n\n# Use the same left-to-right reductions as the browser.\ndef total(values):\n    result = 0.0\n    for value in values:\n        result += value\n    return result\n\n\ndef solve(lam, method, target, fixed):\n    L, mu = lam[-1], lam[0]\n    root = sqrt(L / mu)\n    optimum = [1 / v for v in lam]\n    initial = total(optimum)\n\n    def matvec(z):\n        return [v * u for v, u in zip(lam, z)]\n\n    def dot(a, b):\n        return total(u * v for u, v in zip(a, b))\n\n    def gap(z):\n        return total(v * ((u - w) * (u - w)) for v, u, w in zip(lam, z, optimum)) / initial\n\n    x = y = [0.0] * len(lam)\n    r = p = [1.0] * len(lam)\n    t = 1.0\n    history = [1.0]\n    for k in range(1, 20001):\n        if method == \"GD\":\n            step = 2 / (L + mu)\n            x = [u + step * (1 - v) for u, v in zip(x, matvec(x))]\n        elif method == \"NAG\":\n            old = x\n            x = [u + (1 - v) / L for u, v in zip(y, matvec(y))]\n            next_t = (1 + sqrt(1 + 4*t*t)) / 2\n            beta = (root - 1) / (root + 1) if fixed else (t - 1) / next_t\n            y = [u + beta * (u - v) for u, v in zip(x, old)]\n            t = next_t\n        elif method == \"CG\":\n            Ap = matvec(p)\n            rr = dot(r, r)\n            alpha = rr / dot(p, Ap)\n            x = [u + alpha * v for u, v in zip(x, p)]\n            r = [u - alpha * v for u, v in zip(r, Ap)]\n            beta = dot(r, r) / rr\n            p = [u + beta * v for u, v in zip(r, p)]\n        else:\n            raise ValueError(method)\n        value = gap(x)\n        if not isfinite(value):\n            raise ArithmeticError(\"Numerical breakdown\")\n        history.append(value)\n        if value \u003c= target:\n            return history\n    raise RuntimeError(\"Target was not reached within 20,000 products\")\n\n\ndef run(kappa, target, fixed):\n    for count in (3, 60):\n        lam = [kappa ** ((i % count) / (count - 1)) for i in range(60)]\n        yield [solve(lam, m, target, fixed) for m in (\"GD\", \"NAG\", \"CG\")]\n\n\nif __name__ == \"__main__\":\n    print(\"Distinct eigenvalues       GD      NAG       CG\")\n    for count, histories in zip((3, 60), run(KAPPA, TARGET, FIXED_MOMENTUM)):\n        print(f\"{count:20}\", *(f\"{len(h)-1:8}\" for h in histories))\n\n";
const $=id=>document.getElementById(id);
const methods=['Gradient descent','Nesterov','Conjugate gradient'],tags=['gd','nag','cg'];
let selected=0,language='py',data,results,cap,degree,kappa,fixed,target,python,js;
function choice(a,b,index){
  [a,b].forEach((v,i)=>$(v).setAttribute('aria-pressed',String(i===index)));
}
function download(id,type,contents){
  const a=$(id);
  if(a.href.startsWith('blob:')) URL.revokeObjectURL(a.href);
  a.href=URL.createObjectURL(new Blob([contents],{type:type}));
}
function svgText(x,y,text,align='middle'){
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+align+'">'+text+'</text>';
}
function plot(){
  const svg=$('chart'), w=svg.clientWidth,h=svg.clientHeight;
  if (w<150) return;
  const A=40, B=w-12, T=30, D=h-43;
  const X=i=>A+(B-A)*Math.log1p(i)/Math.log1p(cap);
  const Y=v=>Math.max(T,T+(D-T)*Math.min(1,-Math.log10(Math.max(target,v))/degree));
  const power=e=>'10'+(e?'⁻':'')+String(e).split('').map(i=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(i)]).join('');
  let layer=svgText(0,14,'Relative objective gap','start');
  let last=-100;
  for(const v of [0,1,3,10,30,100,300,1000,3000,10000]){
    if(v>cap || X(v)-last<(w<360?35:40)) continue;
    last=X(v);
    layer+='<path d="M'+X(v)+' '+T+'V'+D+'" stroke="var(--line)" stroke-dasharray="2 4"/>';
    layer+=svgText(X(v),D+18,v);
  }
  layer+=svgText((A+B)/2,h-2,'Matrix–vector products');
  for(let e=0;e<=degree;e+=2){
    const y=T+(D-T)*e/degree;
    layer+='<path d="M'+A+' '+y+'H'+B+'" stroke="'+(e===degree?'var(--muted)':'var(--line)')+'" '+(e===degree?'stroke-dasharray="4 4"':'')+'/>';
    layer+=svgText(A-8,y+4,power(e),'end');
  }
  let marks='';
  data[selected].traces.forEach((values,m)=>{
    const color=['var(--orange)','var(--blue)','var(--teal)'][m];
    const path=values.map((v,i)=>(i?'L':'M')+X(i).toFixed(2)+' '+Y(v).toFixed(2)).join(' ');
    layer+='<path fill="none" stroke="'+color+'" d="'+path+'" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/>';
    const x=X(values.length-1);
    const shape=m===0?'<circle r="4.4"/>':'<rect x="-4" y="-4" width="8" height="8" transform="rotate('+(m===1?0:45)+')"/>';
    marks+='<g transform="translate('+x+','+D+')" fill="'+color+'" stroke="var(--surface)" stroke-width="1"><title>'+methods[m]+' · '+(values.length-1)+' products</title>'+shape+'</g>';
  });
  svg.innerHTML=layer+marks;
  svg.setAttribute('aria-label',methods.map((v,i)=>v+', '+results[selected][i]+' products').join('. '));
  const s=$('spectrum'), a=13,b=w-18;
  let band='<path d="M'+a+' 15 H'+b+'" stroke="var(--line)" stroke-width="2"/>';
  const points=Array.from(new Set(data[selected].lambda));
  for(const v of points){
    const x=a+(b-a)*Math.log(v)/Math.log(kappa);
    band+='<path d="M'+x+' 9v12" stroke="var(--teal)" stroke-width="'+(selected?1.55:3)+'"><title>λ = '+Number(v.toPrecision(5))+' × '+(selected?1:20)+'</title></path>';
  }
  s.innerHTML=band+svgText(a,38,'1')+svgText((a+b)/2,38,selected?'Log-spaced':Number(Math.sqrt(kappa).toPrecision(4))+'  ·  20 copies each')+svgText(b,38,kappa);
  s.setAttribute('aria-label',points.length+' distinct eigenvalues from 1 to '+kappa+(selected?', equally spaced on the logarithmic scale':', repeated 20 times each'));
}
function selectSpectrum(v){
  selected=v;
  choice('few','many',v);
  $('score').dataset.selected=v;
  plot();
}
function showCode(l){
  language=l;choice('py','js',l==='py'?0:1);
  $('code').textContent=l==='py'?python:js;
  $('copy').textContent='Copy code';
}
function update(){
  kappa=Number($('kappa').value);degree=Number($('target').value);target=Number('1e-'+degree);
  fixed=$('momentum').value==='fixed';
  data=run(kappa,target,fixed);
  results=data.map(t=>t.traces.map(c=>c.length-1));
  cap=Math.ceil(Math.max(...results.flat())*1.13);
  $('score').querySelector('tbody').innerHTML=['GD','Nesterov','CG'].map((m,i)=>'<tr><th scope="row"><span class="key '+tags[i]+'">'+m+'</span></th><td>'+results[0][i]+'</td><td>'+results[1][i]+'</td></tr>').join('');
  const [a,b]=results;
  const second=b[1]>b[0]?'On the 60-value spectrum, Nesterov takes <strong>'+(b[1]-b[0])+' more</strong> products than GD.':b[1]===b[0]?'GD and Nesterov tie on the 60-value spectrum.':'On the 60-value spectrum, Nesterov takes <strong>'+(b[0]-b[1])+' fewer</strong> products than GD.';
  $('insight').innerHTML='With the same κ, conjugate gradient (CG) goes from <strong>'+b[2]+' to '+a[2]+'</strong> products when the spectrum shrinks to three values. '+second;
  const csv=['kappa,relative_target,momentum,distinct_eigenvalues,method,products,relative_objective_gap'];
  data.forEach((d,s)=>d.traces.forEach((c,m)=>c.forEach((v,i)=>csv.push([kappa,target,fixed?'fixed':'section_2.8',s?60:3,['GD','NAG','CG'][m],i,v].join(',')))));
  download('download','text/csv',csv.join('\n')+'\n');
  python=pySource.replace('KAPPA = 100','KAPPA = '+kappa).replace('TARGET = 1e-8','TARGET = 1e-'+degree).replace('MOMENTUM = True','MOMENTUM = '+(fixed?'True':'False'));
  download('python','text/plain',python);
  js=solve.toString()+'\n\n'+run.toString()+'\n\nconst data = run('+kappa+', 1e-'+degree+', '+fixed+');\nconsole.table(data.map(d => d.traces.map(h => h.length-1)));';
  showCode(language);
  selectSpectrum(selected);
}
for(const key of ['kappa','target','momentum']) $(key).onchange=update;
$('few').onclick=()=>selectSpectrum(0);
$('many').onclick=()=>selectSpectrum(1);
$('py').onclick=()=>showCode('py');
$('js').onclick=()=>showCode('js');
$('reset').onclick=()=>{
  selected=0;
  $('kappa').value=100;$('target').value=8;$('momentum').value='course';
  update();
};
$('copy').onclick=async()=>{
  const text=$('code').textContent;
  try{await navigator.clipboard.writeText(text);$('copy').textContent='Copied';}
  catch{
    const r=document.createRange();r.selectNodeContents($('code'));const s=window.getSelection();
    s.removeAllRanges();s.addRange(r);$('copy').textContent='Selected';
  }
};
update();
new ResizeObserver(plot).observe($('chart'));

})();