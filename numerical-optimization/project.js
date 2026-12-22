'use strict';
(()=>{
 const root=document.getElementById('replay');
 const slider=root.querySelector('#round'),jump=root.querySelector('#otherStop');
 const bars=Array.from(root.querySelectorAll('[data-round]'));
 function draw(){
  const k=slider.valueAsNumber;
  const current=bars[k-6];
  bars.forEach(bar=>bar.classList.toggle('selected',bar===current));
  root.querySelector('#roundNo').textContent=k;
  root.querySelector('#gap').textContent=current.dataset.residual+'%';
  root.querySelector('#gain').textContent=k===6?'<0.1%':current.dataset.gain+'%';
  jump.textContent='Go to round '+(k===20?6:20);
  let note;
  if(k===6)note='The residual test passes here. The proposed step is almost zero, so it gives almost no improvement.';
  else if(k<18)note='The outputs are getting closer, but the step still captures less than 10% of the estimated best decrease.';
  else if(k===18)note='The gain jumps, but the remaining improvement could still exceed the gain so far.';
  else if(k===19)note='The new stopping condition first holds here. The solver only checks at rounds 1, 2 and multiples of four.';
  else note='The scheduled check now passes. The gain dipped since round 19, but the step still captures at least half of the available decrease.';
  root.querySelector('#meaning').textContent=note;
  slider.setAttribute('aria-valuetext','Round '+k+' of 20. Residual '+current.dataset.residual+'%. Share of estimated best decrease '+(k===6?'under 0.1':current.dataset.gain)+'%.');
 }
 function select(k){
  slider.value=k;
  slider.dispatchEvent(new Event('input',{bubbles:true}));
 }
 slider.addEventListener('input',draw);
 jump.onclick=()=>select(slider.valueAsNumber===20?6:20);
 for(const bar of bars)bar.onclick=()=>select(bar.dataset.round);
 draw();
})();
