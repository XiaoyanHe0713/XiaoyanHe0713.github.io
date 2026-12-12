'use strict';

const get = id => document.getElementById(id);
const header = get('masthead');
const menu = get('menu');
const links = [...get('links').querySelectorAll('a')];
const sections = links.map(link => get(link.hash.slice(1)));
const widget = document.querySelector('.music-widget');
const musicSwitch = get('music-toggle');
const musicButton = get('music-show');
const player = get('player');
const spotify = get('spotify');
const albums = [...player.querySelectorAll('[data-album]')];
const theater = get('theater');
const watch = get('watch');

function updateNavigation() {
  header.classList.toggle('raised', window.scrollY > 28);
  const lastPage = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  // On a tall screen, both Notes and About can land at the same scroll position.
  const notesAtEnd = location.hash === '#notes' && get('notes').getBoundingClientRect().top >= 48;
  const active = lastPage ? (notesAtEnd ? get('notes') : sections.at(-1)) :
    sections.filter(section => section.getBoundingClientRect().top <= 105).at(-1);
  links.forEach((link, i) => {
    if (sections[i] === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function expandMenu(open) {
  header.classList.toggle('expanded', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
updateNavigation();
window.addEventListener('scroll', updateNavigation, {passive:true});
window.addEventListener('resize', updateNavigation);
window.addEventListener('pageshow', updateNavigation);
window.addEventListener('hashchange', updateNavigation);
menu.addEventListener('click', () => {
  showPlayer(false);
  expandMenu(menu.getAttribute('aria-expanded') !== 'true');
  if (header.classList.contains('expanded')) links[0].focus({preventScroll:true});
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) expandMenu(false);
  if (!widget.contains(event.target) && !player.contains(event.target)) showPlayer(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || theater.open) return;
  if (!player.hidden) {
    showPlayer(false);
    musicButton.focus();
  } else if (header.classList.contains('expanded')) {
    expandMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) {
    showPlayer(false);
    expandMenu(false);
  }
});

// Hiding the panel keeps playback alive. Switching off removes the entire player.
function showPlayer(show) {
  player.hidden = !show;
  musicButton.setAttribute('aria-expanded', String(show));
}
function mediaFrame(url, title) {
  const frame = document.createElement('iframe');
  frame.title = title;
  frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = url;
  return frame;
}
function selectAlbum(button) {
  const id = button.dataset.album;
  albums.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  get('spotify-link').href = 'https://open.spotify.com/album/' + id;
  const album = mediaFrame('https://open.spotify.com/embed/album/' + id,
    'Trails in the Sky · ' + button.textContent + ' soundtrack on Spotify');
  spotify.replaceChildren(album);
}
function setMusic(on) {
  musicSwitch.setAttribute('aria-checked', String(on));
  showPlayer(on);
  if (on) selectAlbum(albums.find(el => el.getAttribute('aria-pressed') === 'true'));
  else spotify.replaceChildren();
}
musicButton.addEventListener('click', () => {
  if (!spotify.firstChild) setMusic(true);
  else showPlayer(player.hidden);
});
musicSwitch.addEventListener('click', () => setMusic(!spotify.firstChild));
get('music-stop').addEventListener('click', () => {
  setMusic(false);
  musicSwitch.focus();
});
get('minimize').addEventListener('click', () => {
  showPlayer(false);
  musicButton.focus();
});
albums.forEach(button => button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') !== 'true') selectAlbum(button);
}));

// Each conversation topic leads back to one part of the academic site.
const conversation = get('conversation');
const line = get('line');
const greeting = line.textContent;
const replies = {
  research: 'The orbment rounded every leg of the route a little too far east. By lunch, the error had carried us halfway across the lake. Now I check which calculations need a few extra digits.',
  notes: 'Flight paths go in the front. Proofs start at the back. The pages in the middle are for questions I couldn’t answer in class. Those are usually the best ones.',
  about: 'I brought the Zeiss branch a table of likely arrival times. The receptionist handed me a ticket and said, “Good. Now fly the route and see how close you get.” I’ve been doing both ever since.'
};
let lastQuestion;
function greet() {
  line.textContent = greeting;
  get('questions').hidden = false;
  get('answers').hidden = true;
}
document.querySelectorAll('[data-talk]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    if (!conversation.showModal) {
      location.hash = 'about';
      return;
    }
    greet();
    conversation.showModal();
  });
});
get('questions').addEventListener('click', event => {
  const question = event.target.closest('[data-answer]');
  if (!question) return;
  lastQuestion = question;
  const key = question.dataset.answer;
  line.textContent = replies[key];
  get('questions').hidden = true;
  get('answers').hidden = false;
  get('follow').href = '#' + key;
  get('follow').textContent = 'Open ' + get(key).querySelector('h2').textContent;
  line.focus({preventScroll:true});
});
get('ask-again').addEventListener('click', () => {
  greet();
  lastQuestion.focus({preventScroll:true});
});
get('follow').addEventListener('click', () => conversation.close());
get('end-talk').addEventListener('click', () => conversation.close());
conversation.addEventListener('click', event => {
  if (event.target === conversation) conversation.close();
});

// Use the publisher's video. Leave the ordinary link intact for file URLs and
// older browsers, where YouTube may not receive a usable referrer.
watch.addEventListener('click', event => {
  if (!theater.showModal || location.protocol === 'file:' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  setMusic(false);
  expandMenu(false);
  const movie = mediaFrame('https://www.youtube-nocookie.com/embed/PrIMKm-7ink?autoplay=1&playsinline=1&rel=0',
    'Trails in the Sky 2nd Chapter — official opening movie by GungHo');
  movie.allowFullscreen = true;
  theater.showModal();
  get('movie').replaceChildren(movie);
});
get('movie-close').addEventListener('click', () => theater.close());
theater.addEventListener('click', event => {
  if (event.target === theater) theater.close();
});
theater.addEventListener('close', () => {
  get('movie').replaceChildren();
  watch.focus({preventScroll:true});
});
window.addEventListener('pagehide', () => {
  setMusic(false);
  if (theater.open) theater.close();
});

// Refracted light on the lake and a brief scattering of windblown petals.
// No animation loop once the scene settles or when reduced motion is requested.
function animateArrival() {
  const canvas = get('glints');
  const ctx = canvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!ctx || motion.matches || location.hash && location.hash !== '#home') return;
  const box = canvas.getBoundingClientRect();
  const dpr = Math.min(devicePixelRatio, 2);
  const w = box.width, h = box.height;
  canvas.width = w*dpr;
  canvas.height = h*dpr;
  ctx.scale(dpr,dpr);
  const start = performance.now();
  const glints = Array.from({length:46}, () => ({
    x:w*(.26+.47*Math.random()),y:h*(.862+.068*Math.random()),
    size:2+Math.random()*5,delay:Math.random()*3.6
  }));
  const petals = Array.from({length:27}, () => ({
    x:w*(.22+Math.random()*.86), y:h*(.02+.73*Math.random()),
    v: .014 + Math.random()*.034, size:1.3+Math.random()*3.4, angle:Math.random()*6
  }));
  function render(now) {
    ctx.clearRect(0,0,w,h);
    const t = (now-start)/1000;
    if (t>4.8 || motion.matches || document.hidden || scrollY>h) return;
    ctx.fillStyle='#fff';
    for (const p of glints) {
      const u=t-p.delay;
      if(u<0 || u>1.15) continue;
      const r=p.size*Math.sin(Math.PI*u/1.15);
      ctx.save();
      ctx.translate(p.x+u*2,p.y);
      ctx.beginPath();
      ctx.moveTo(0,-r*1.4);
      ctx.quadraticCurveTo(.12*r,-.12*r,r*1.5,0);
      ctx.quadraticCurveTo(.12*r,.12*r,0,r*1.4);
      ctx.quadraticCurveTo(-.12*r,.12*r,-r*1.5,0);
      ctx.quadraticCurveTo(-.12*r,-.12*r,0,-r*1.4);
      ctx.fill();
      ctx.restore();
    }
    for(const p of petals){
      ctx.save();
      const a=p.angle+t*2;
      ctx.globalAlpha=.88*Math.min(t*2,1,4.8-t);
      ctx.translate(p.x-w*p.v*t,p.y+h*.037*t+9*Math.sin(a));
      ctx.rotate(p.angle+1.25*t);
      ctx.beginPath();
      ctx.ellipse(0,0,p.size*1.75,p.size*(.17+.36*Math.abs(Math.cos(a))),0,0,Math.PI*2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}
animateArrival();
