(()=>{
const $=(q,d=document)=>d.querySelector(q),all=(q,d=document)=>Array.from(d.querySelectorAll(q));
const theme=$('[data-theme-toggle]');
function showTheme(){theme.innerHTML=document.documentElement.dataset.theme==='dark'?'<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.65"><circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></svg>':moon}
const moon=theme.innerHTML;
theme.onclick=()=>{let x=document.documentElement;x.dataset.theme=x.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('fsc-theme',x.dataset.theme)}catch(e){}showTheme()};showTheme();
const menu=$('#menu'),toggle=$('[data-menu]');
toggle.onclick=()=>toggle.setAttribute('aria-expanded',menu.classList.toggle('visible'));
document.addEventListener('click',e=>{if(!e.target.closest('.bar')){menu.classList.remove('visible');toggle.setAttribute('aria-expanded','false')}});
const box=$('#searchBox'),input=$('input',box),results=$('#results');
let active=0;
function select(i){if(!results.children.length)return;active=Math.max(0,Math.min(i,results.children.length-1));all('a',results).forEach((a,k)=>{a.classList.toggle('match',k===active);if(k===active)a.scrollIntoView({block:'nearest'})})}
function search(){
 let q=input.value.trim().toLowerCase(),parts=q.split(/\s+/);
 const found=window.FSC_INDEX.map(([name,file,meta,keywords])=>{
 let hay=(name+' '+file.split('.')[0]+' '+meta+' '+keywords).toLowerCase();
 return [name,file,meta,parts.every(k=>hay.includes(k))?((name.toLowerCase().includes(q)?9:0)+(/^(P|II?|S)\d+\.html$/.test(file)?5:0)+(!file.includes('#')?1:0)+(q===file.split('.')[0].toLowerCase()?15:0)): -1]
 }).filter(r=>r[3]>=0).sort((a,b)=>b[3]-a[3]).slice(0,35);
 results.replaceChildren();
 for(let [name,file,meta] of found){let a=document.createElement('a'),b=document.createElement('strong'),m=document.createElement('small');a.href=file;b.textContent=name;m.textContent=meta;a.append(b,m);a.onclick=()=>box.close();results.append(a)}
 if(!found.length)results.innerHTML='<p>No results. Try a shorter phrase.</p>';
 results.scrollTop=0;select(0)
}
function open(){box.showModal();input.value='';input.focus();search()}
$('[data-find]').onclick=open;input.oninput=search;box.onclick=e=>{if(e.target===box)box.close()};
document.addEventListener('keydown',e=>{
 if(box.open){
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();select(active+(e.key==='ArrowDown'?1:-1))}
 if(e.key==='Enter'&&e.target===input){e.preventDefault();$('a.match',results)?.click()}return}
 if((e.key==='/'&&!e.target.matches('input,textarea'))||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){e.preventDefault();open()}
 if(e.key==='Escape'&&menu.classList.contains('visible'))toggle.click()
});
const filter=$('.filters input');if(filter)filter.oninput=()=>{
 let words=filter.value.toLowerCase().trim().split(/\s+/);
 for(let e of all('.entry'))e.hidden=!words.every(k=>e.textContent.toLowerCase().includes(k));
 for(let g of all('.cluster,.collection'))g.hidden=!$('.entry:not([hidden])',g);
 $('.empty').hidden=!!$('.entry:not([hidden])')
}
for(let snippet of all('.snippet')){
 function set(lang){all('[data-code]',snippet).forEach(b=>b.setAttribute('aria-pressed',b.dataset.code===lang));all('.codebox',snippet).forEach(b=>b.hidden=!b.classList.contains(lang))}
 all('[data-code]',snippet).forEach(b=>b.onclick=()=>{set(b.dataset.code);try{localStorage.setItem('fsc-lang',b.dataset.code)}catch(e){}});
 try{if(localStorage.getItem('fsc-lang')==='matlab')set('matlab')}catch(e){}
 const copy=$('.clip',snippet);
 copy.onclick=async()=>{const code=$('.codebox:not([hidden]) code',snippet);let msg='Copied';
 try{await navigator.clipboard.writeText(code.textContent)}
 catch(e){let r=document.createRange();r.selectNodeContents(code);let s=getSelection();s.removeAllRanges();s.addRange(r);if(!document.execCommand('copy'))msg='Selected'}
 $('span',copy).textContent=msg;setTimeout(()=>$('span',copy).textContent='Copy',1600)}
}
let links=all('.onpage a');if(links.length){let list=links.map(a=>$(a.hash));
 const update=()=>{let i=0;list.forEach((el,k)=>{if(el&&el.getBoundingClientRect().top<138)i=k});links.forEach((a,k)=>a.classList.toggle('here',k===i))};
 window.addEventListener('scroll',update,{passive:true});update();
 const cur=$('.topics [aria-current]');if(cur)cur.closest('.sticky').scrollTop=cur.offsetTop>window.innerHeight-160?Math.max(0,cur.offsetTop-250):0
}
function anchor(){if(!location.hash)return;let el=document.getElementById(location.hash.slice(1));if(el){for(let a=el;a;a=a.parentElement)if(a.tagName==='DETAILS')a.open=true;el.scrollIntoView({block:'start'})}}
window.addEventListener('hashchange',anchor);anchor();
let unfolded=[];window.addEventListener('beforeprint',()=>{unfolded=all('article details:not([open])');for(let e of unfolded)e.open=true;for(const k of all('.katex-display>.katex')){const w=all('.katex-html>.base',k).reduce((sum,b)=>sum+b.getBoundingClientRect().width,0);if(w>605)k.style.zoom=String(605/w)}});window.addEventListener('afterprint',()=>{for(let e of unfolded)e.open=false;for(const k of all('.katex-display>.katex'))k.style.zoom=''})
})();
