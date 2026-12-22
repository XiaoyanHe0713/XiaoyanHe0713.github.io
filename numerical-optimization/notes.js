'use strict';
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const node=(tag,text='',cl='')=>{const a=document.createElement(tag);if(cl)a.className=cl;a.textContent=text;return a};
const typeset=(el,source,displayMode=false)=>{
  if(!window.katex)return;
  katex.render(source,el,{displayMode,throwOnError:false,strict:false});
};
const theme=$('#theme'),rail=$('#rail'), menu=$('.menuBtn'), modal=$('#search'),input=$('#search input'), matches=$('#matches');
theme.onclick=()=>{
  const root=document.documentElement;
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('ma574-theme',root.dataset.theme)}catch{}
};
function toggle(open){
  document.body.classList.toggle('showNav',open);
  menu.setAttribute('aria-expanded',open);
  if(open&&current){rail.scrollTop=Math.max(0,current.offsetTop-rail.clientHeight*.33);current.focus({preventScroll:true})}
}
menu.onclick=()=>toggle(!document.body.classList.contains('showNav'));
$('#shade').onclick=()=>toggle(false);
$$('.navrow button').forEach(btn=>btn.onclick=()=>{
  const sub=document.getElementById(btn.getAttribute('aria-controls'));
  sub.hidden=!sub.hidden;
  btn.setAttribute('aria-expanded',!sub.hidden)
});
const current=rail.querySelector('[aria-current]');
if(current)rail.scrollTop=Math.max(0,current.offsetTop-rail.clientHeight*.33);
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ł/g,'l').replace(/[–—-]/g,' ').trim();
const suggest=['2.1.html','5.3.html','6.4.html','8.3.html','11.2.html','13.4.html','15.1.html'];
const searchItems=window.noteIndex.map(([label,title,url])=>({label,title,url,text:norm(label+' '+title)}));
function search(){
  const q=norm(input.value),words=q.split(/\s+/);
  const rows=q?searchItems.filter(r=>words.every(t=>r.text.includes(t))).sort((a,b)=>Number(a.url.includes('#'))-Number(b.url.includes('#'))||Number(b.text.includes(q))-Number(a.text.includes(q))):suggest.map(link=>searchItems.find(r=>r.url===link));
  matches.replaceChildren(node('p',q?rows.length===0?'No results. Try a shorter term.':rows.length>60?'First 60 of '+rows.length+' results':rows.length+' result'+(rows.length===1?'':'s'):'Suggested sections'));
  for(const r of rows.slice(0,60)){
    const a=node('a');a.href=r.url;a.append(node('span',r.label),node('strong',r.title));a.onclick=()=>modal.close();matches.append(a)
  }
  matches.scrollTop=0;
}
$('#find').onclick=()=>{toggle(false);modal.showModal();input.value='';search();input.focus()};
$('#search button').onclick=()=>modal.close();
modal.addEventListener('click',ev=>{if(ev.target===modal)modal.close()});
input.oninput=search;
document.addEventListener('keydown',e=>{
  if(modal.open){
    const results=$$('#matches a'),pos=results.indexOf(document.activeElement);
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();(e.key==='ArrowDown'?results[Math.min(pos+1,results.length-1)]:results[pos-1]||input)?.focus()
    }
    if(e.key==='Enter'&&document.activeElement===input){e.preventDefault();results[0]?.click()};
  }else if(e.key==='Escape'){toggle(false);menu.focus()}
  else if(e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){
    e.preventDefault();$('#find').click()
  }
});
const details=$$('details.proof'), expand=$('.expand');
function updateExpand(){
 if(expand)expand.textContent=details.every(x=>x.open)?'Collapse all proofs':'Expand all proofs'
}
if(expand)expand.onclick=()=>{const next=details.some(x=>!x.open);details.forEach(x=>x.open=next);updateExpand()};
details.forEach(d=>d.addEventListener('toggle',updateExpand));
let closed;
addEventListener('beforeprint',()=>{closed=details.filter(d=>!d.open);closed.forEach(x=>x.open=true)});
addEventListener('afterprint',()=>closed?.forEach(x=>x.open=false));
$$('.equation,.tex').forEach(el=>{
  const block=el.classList.contains('equation'),n=block?2:1;
  typeset(el,el.textContent.slice(n,-n),block)
});
// Show a small cue while an equation or table extends past the reading column.
const scrollCue = el=>{
  const more=el.clientWidth>0 && el.scrollWidth-el.clientWidth>3;
  el.classList.toggle('moreRight',more && el.scrollLeft<el.scrollWidth-el.clientWidth-2);
  el.classList.toggle('moreLeft',more && el.scrollLeft>2);
  if(more)el.tabIndex=0;else el.removeAttribute('tabindex')
};
if(window.ResizeObserver){
  const resize=new ResizeObserver(changes=>changes.forEach(change=>scrollCue(change.target)));
  $$('.equation,.scroll-table').forEach(el=>{
    resize.observe(el);el.addEventListener('scroll',()=>scrollCue(el),{passive:true});
  })
}
$$('.prose img').forEach(img=>{
  const a=node('a');a.href=img.getAttribute('src');a.title='View full figure';img.replaceWith(a);a.append(img);
});
function fragment(){
 const target=document.getElementById(location.hash.slice(1));
 if(target?.matches('details'))target.open=true;
 if(target&&location.hash!=='#main')target.scrollIntoView()
}
if(location.hash)addEventListener('load',()=>document.fonts.ready.then(fragment));
addEventListener('hashchange',fragment);

// Reader preferences apply to every chapter, section and lab.
const railSwitch=$('#railSwitch');
if(railSwitch){
 function focusView(on){
   const name=on?'Show contents':'Hide contents';
   document.documentElement.dataset.focus=on?'yes':'no';
   railSwitch.setAttribute('aria-expanded',String(!on));
   railSwitch.setAttribute('aria-label',name);railSwitch.title=name;
 }
 focusView(document.documentElement.dataset.focus==='yes');
 railSwitch.onclick=()=>{
   const on=railSwitch.getAttribute('aria-expanded')==='true';
   focusView(on);
   try{localStorage.setItem('ma574-focus',on?'yes':'no')}catch{}
   if(!on&&current)rail.scrollTop=Math.max(0,current.offsetTop-rail.clientHeight*.33);
 };
}
const progress=$('.reading-progress');
if(progress&&railSwitch){
 function updateRead(){
   const span=document.documentElement.scrollHeight-innerHeight;
   progress.style.setProperty('--read',span>0?Math.max(0,Math.min(1,scrollY/span)):0);
 }
 addEventListener('scroll',updateRead,{passive:true});
 new ResizeObserver(updateRead).observe($('main'));
 updateRead();
}
if($('.landing .mastlinks')){
 const navLinks=$$('.mastlinks a');
 function updateNav(){
   const here=id=>$(id).getBoundingClientRect().top<innerHeight*.43;
   const dest=here('#final-project')||scrollY+innerHeight>=document.documentElement.scrollHeight-8?'final-project.html':here('#appendices')?'#appendices':here('#contents')?'#contents':'#main';
   for(const a of navLinks)a.classList.toggle('active',a.getAttribute('href')===dest);
 }
 addEventListener('scroll',updateNav,{passive:true});updateNav();
}

// Repaint after a drag, a keyboard change, a reset or a replay.
function tintTrack(control){
  const lo=Number(control.min||0),hi=Number(control.max||100);
  control.style.setProperty('--amount',((control.valueAsNumber-lo)*100/(hi-lo||1))+'%');
}
document.addEventListener('input',e=>{if(e.target.type==='range')tintTrack(e.target)});
document.addEventListener('click',()=>$$('input[type=range]').forEach(tintTrack));
document.addEventListener('DOMContentLoaded',()=>$$('input[type=range]').forEach(tintTrack));
