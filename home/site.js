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
const languages = get('languages');
const languageLinks = [...languages.querySelectorAll('a')];
const localeIds = ['en', 'zh-Hans', 'ja'];
const localePaths = ['/', '/zh/', '/ja/'];
const preferenceKey = 'xiaoyan.home.language';
let locale = localeIds.indexOf(document.documentElement.lang);
const t = key => homeCopy[key][locale];

// Each address also works as a standalone HTML document. For in-page switches
// translate in place, keeping the active Spotify frame and all navigation targets.
function translatePage(index) {
  locale = index;
  document.documentElement.lang = localeIds[index];
  document.querySelectorAll('[data-t]').forEach(node => {
    node.textContent = t(node.dataset.t);
  });
  for (const attr of ['aria-label', 'title', 'alt', 'content']) {
    document.querySelectorAll('[data-' + attr + ']').forEach(node => {
      node.setAttribute(attr,t(node.getAttribute('data-' + attr)));
    });
  }
  languageLinks.forEach(a => {
    if (a.lang === localeIds[index]) a.setAttribute('aria-current','true');
    else a.removeAttribute('aria-current');
  });
  const canonical = document.querySelector('link[rel=canonical]');
  if (!get('art-controls').hidden) labelArtwork();
  canonical.href = new URL(localePaths[index],canonical.href).href;
  document.querySelector('meta[property="og:url"]').content = canonical.href;
  document.querySelector('meta[property="og:locale"]').content = ['en_US','zh_CN','ja_JP'][index];
  watch.href = document.querySelector('.credits a').href = 'https://www.youtube.com/watch?v=' + t('movieId');
  if (spotify.firstChild) spotify.firstChild.title = albumTitle(albums.find(item => item.getAttribute('aria-pressed') === 'true'));
  expandMenu(false);
}
function changeLanguage(index,remember) {
  const current = sections.find((s,i) => links[i].hasAttribute('aria-current')) || sections[0];
  const before = current.getBoundingClientRect().top;
  const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  const url = new URL(location.href);
  url.pathname = localePaths[index];
  url.searchParams.delete('lang');
  if (remember && current.id !== 'home') url.hash = current.id;
  if (remember && current.id === 'home' && before >= -30) url.hash = '';
  history.replaceState(history.state,'',url);
  if (remember) {
    try { localStorage.setItem(preferenceKey,localeIds[index]); } catch { /* Storage is optional. */ }
  }
  if (locale === index) return;
  translatePage(index);
  if (!remember) return;
  const restore = () => {
    if (locale !== index) return;
    if (atBottom && current === sections.at(-1)) {
      window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});
    } else {
      window.scrollBy({top:current.getBoundingClientRect().top-before,behavior:'instant'});
    }
    updateNavigation();
  };
  restore();
  const y = scrollY;
  document.fonts.ready.then(() => { if (Math.abs(scrollY-y)<5) restore(); });
}
languageLinks.forEach(a => a.addEventListener('click', event => {
  if (event.altKey || event.shiftKey || event.ctrlKey || event.metaKey || event.button !== 0) return;
  event.preventDefault();
  languages.open = false;
  languages.querySelector('summary').focus({preventScroll:true});
  changeLanguage(localeIds.indexOf(a.lang),true);
}));
languages.addEventListener('focusout', event => {
  if (event.relatedTarget && !languages.contains(event.relatedTarget)) languages.open = false;
});
window.addEventListener('popstate', () => {
  const index = localePaths.indexOf(location.pathname);
  if (index !== -1 && index !== locale) translatePage(index);
});
if (location.pathname === '/' && !new URLSearchParams(location.search).has('lang')) {
  let preferred;
  try { preferred = localeIds.indexOf(localStorage.getItem(preferenceKey)); } catch { /* Private browsing */ }
  if (preferred > 0) changeLanguage(preferred,false);
}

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
  menu.setAttribute('aria-label', t(open ? 'navClose' : 'navOpen'));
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
  if (!languages.contains(event.target)) languages.open = false;
  if (!menu.contains(event.target)) expandMenu(false);
  if (!widget.contains(event.target) && !player.contains(event.target)) showPlayer(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || theater.open) return;
  if (languages.open) {
    languages.open = false;
    languages.querySelector('summary').focus();
  } else if (!player.hidden) {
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
function albumTitle(button) {
  return t('frameAlbum').replace('{album}',button.textContent);
}
function selectAlbum(button) {
  const id = button.dataset.album;
  albums.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  get('spotify-link').href = 'https://open.spotify.com/album/' + id;
  const album = mediaFrame('https://open.spotify.com/embed/album/' + id, albumTitle(button));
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
const topics = {research:'Research', notes:'Notes', about:'About'};
let lastQuestion;
function greet() {
  line.textContent = t('greeting');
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
  line.textContent = t('reply' + topics[key]);
  get('questions').hidden = true;
  get('answers').hidden = false;
  get('follow').href = '#' + key;
  get('follow').textContent = t('to' + topics[key]);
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
  const movie = mediaFrame('https://www.youtube-nocookie.com/embed/' + t('movieId') +
    '?autoplay=1&playsinline=1&rel=0&hl=' + ['en','zh-CN','ja'][locale], t('frameMovie'));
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

// The first frame is also in the static HTML. Fetch the others only on demand.
const wallpaper = get('wallpaper');
const artView = get('art-view');
const artList = [
  ['sunset', wallpaper.firstElementChild.src],
  ['blueSky', '/home/wallpapers/sora1st-scaled.webp'],
  ['maple', '/home/wallpapers/cal-w2211-m.webp'],
  ['clock', '/home/wallpapers/cal-w2207-m.webp'],
  ['garage', '/home/wallpapers/dl_cal-w2203-m.webp'],
  ['panels', '/home/wallpapers/IMG_0167.webp'],
  ['anniversary', '/home/wallpapers/cal-h2603-m.webp'],
  ['ensemble', '/home/wallpapers/cal-h2606-m.webp']
];
let displayedArt = 0;
let requestedArt = 0;
let artRequest = 0;
const twoDigits = n => String(n).padStart(2,'0');
function labelArtwork() {
  const number = twoDigits(displayedArt + 1);
  const total = twoDigits(artList.length);
  const label = number + ' / ' + total + ' · ' + t(artList[displayedArt][0]);
  get('art-number').textContent = number;
  get('art-total').textContent = total;
  get('art-controls').style.setProperty('--progress', (displayedArt + 1) * 100 / artList.length + '%');
  get('art-status').textContent = get('art-name').textContent = label;
}
async function stepArtwork(direction) {
  requestedArt = (requestedArt + direction + artList.length) % artList.length;
  const ticket = ++artRequest;
  const [key,url] = artList[requestedArt];
  const next = new Image();
  next.alt = '';
  next.draggable = false;
  next.dataset.art = key;
  next.src = url;
  try {
    await next.decode();
  } catch {
    if (ticket === artRequest) {
      get('art-status').textContent = get('art-name').textContent = t('artError');
    }
    return;
  }
  // Fast clicks can finish downloading in the opposite order.
  if (ticket !== artRequest) return;
  displayedArt = requestedArt;
  const old = wallpaper.lastElementChild;
  old.getAnimations?.().forEach(animation => animation.finish());
  wallpaper.append(next);
  if (!artView.open && next.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const fade = next.animate([{opacity:0},{opacity:1}], {duration:380,easing:'ease-out'});
    fade.onfinish = () => old.remove();
  } else {
    old.remove();
  }
  if (artView.open) get('art-image').src = next.src;
  labelArtwork();
}
wallpaper.disabled = false;
get('art-controls').hidden = false;
labelArtwork();
wallpaper.addEventListener('click', () => stepArtwork(1));
document.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => stepArtwork(Number(button.dataset.step)));
});
function artKeys(event) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    stepArtwork(event.key === 'ArrowLeft' ? -1 : 1);
  }
}
[wallpaper,get('art-controls'),artView].forEach(el => el.addEventListener('keydown',artKeys));
get('art-expand').hidden = !artView.showModal;
get('art-expand').addEventListener('click', () => {
  get('art-image').src = wallpaper.lastElementChild.src;
  artView.showModal();
});
get('art-close').addEventListener('click', () => artView.close());
artView.addEventListener('close', () => get('art-image').removeAttribute('src'));
