'use strict';

// Replace the empty values with the approved store listing URLs at launch.
const storeURLs = { ios: '', android: '' };

const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const audio = one('#audio');
const modal = one('#popup');
const clock = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
const picture = track => 'assets/images/' + track.id + '.webp';
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const likes = new Set();
const tracks = one('#tracks');
const seekControls = all('[data-seek]');
let current = 0;
let order = recordings.map((_, index) => index);
let stopAtEnd = false;
let sleepAlarm, sleepUntil, noticeAlarm;
let attempt = 0;
let localAudio, download, requestedTime;

// A static host may send the full M4A for a Range request. Keep streaming
// normally, then use a seekable Blob if the listener asks for an unavailable
// position. Share one fetch across a drag and discard it on track changes.
async function seekTo(seconds) {
  if (download) {
    requestedTime = seconds;
    updateProgress();
    return;
  }
  if (localAudio || location.protocol === 'file:' ||
      (audio.seekable.length && audio.seekable.end(audio.seekable.length - 1) >= seconds)) {
    if (!audio.readyState) audio.preload = 'auto';
    audio.currentTime = seconds;
    updateProgress();
    return;
  }
  const request = new AbortController();
  download = request;
  requestedTime = seconds;
  updateProgress();
  try {
    const result = await fetch(audio.src, { signal: request.signal, cache: 'force-cache' });
    if (!result.ok) throw Error('Track unavailable');
    const blob = await result.blob();
    if (request.signal.aborted) return;
    const resume = !audio.paused;
    localAudio = URL.createObjectURL(blob);
    audio.src = localAudio;
    audio.preload = 'auto';
    audio.currentTime = requestedTime;
    if (resume) play();
  } catch (error) {
    if (!request.signal.aborted) announce('Couldn’t skip ahead. Try again when the track loads.');
  } finally {
    if (download === request) {
      download = null;
      requestedTime = null;
      updateProgress();
    }
  }
}

function announce(message) {
  clearTimeout(noticeAlarm);
  one('#notice').textContent = message;
  noticeAlarm = setTimeout(() => { one('#notice').textContent = ''; }, 4000);
}

function repaint(image, src) {
  image.src = src;
  if (!reduced.matches && image.animate) {
    image.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 370, easing: 'cubic-bezier(.19,1,.22,1)' });
  }
}

// All three players share one media element, one queue and the recording's amplitude data.
function waveform(track) {
  seekControls.forEach(container => {
    const small = container.classList.contains('small-wave');
    const bars = small ? track.waveform.filter((_, i) => i % 2 === 0) : track.waveform;
    const width = bars.length * 4;
    const segments = bars.map((amplitude, i) => {
      const size = Math.max(2, amplitude * .175);
      return 'M' + (i * 4 + 2) + ' ' + (20 - size) + 'v' + (size * 2);
    }).join('');
    const markup = '<svg viewBox="0 0 ' + width + ' 40" preserveAspectRatio="none" aria-hidden="true"><path d="' + segments + '" stroke="currentColor" fill="none" stroke-width="2.5" stroke-linecap="round"/></svg>';
    container.innerHTML = markup + markup;
    const slider = document.createElement('input');
    slider.type = 'range';
    slider.setAttribute('aria-label', 'Seek through ' + track.title);
    slider.min = 0;
    slider.max = track.duration;
    slider.step = .1;
    slider.value = 0;
    slider.addEventListener('input', () => {
      seekTo(Number(slider.value));
    });
    slider.addEventListener('keydown', event => {
      if (['ArrowRight','ArrowLeft'].includes(event.key)) {
        event.preventDefault();
        const target = (requestedTime ?? audio.currentTime) + (event.key === 'ArrowRight' ? 5 : -5);
        seekTo(Math.max(0, Math.min(track.duration, target)));
      }
    });
    container.append(slider);
  });
}

function updateProgress() {
  const time = requestedTime ?? audio.currentTime;
  const duration = recordings[current].duration;
  for (const container of seekControls) {
    container.style.setProperty('--position', Math.min(time / duration * 100,100) + '%');
    const slider = container.querySelector('input');
    slider.value = time;
    slider.setAttribute('aria-valuetext', clock(time) + ' of ' + clock(duration));
  }
  all('[data-position]').forEach(el => el.textContent = clock(time));
}

function neighbor(offset) {
  return order[(order.indexOf(current) + offset + order.length) % order.length];
}
function updateNext() {
  const next = recordings[neighbor(1)];
  one('#next-cover').src = picture(next);
  one('#next-name').textContent = next.title + ' · Stillwave';
}
function reflectPlayback() {
  const active = !audio.paused;
  document.body.classList.toggle('playing', active);
  const track = recordings[current];
  all('[data-toggle]').forEach(el => {
    el.setAttribute('aria-label', (active ? 'Pause ' : 'Play ') + track.title);
    el.querySelector('use').setAttribute('href', active ? '#pause' : '#play');
  });
  one('#sample-label').textContent = active ? 'Pause preview' : audio.currentTime > 0 && !audio.ended ? 'Resume preview' : 'Play a preview';
  all('.song').forEach((button,index) => {
    const selected = index === current;
    const playing = selected && active;
    button.parentElement.classList.toggle('selected', selected);
    button.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + recordings[index].title);
    button.querySelector('use').setAttribute('href', playing ? '#pause' : '#play');
  });
}
function reflectHearts() {
  all('[data-like]').forEach(button => {
    const index = Number(button.dataset.like || String(current));
    button.setAttribute('aria-pressed', String(likes.has(index)));
    button.setAttribute('aria-label', 'Favorite ' + recordings[index].title);
  });
}
function play() {
  const id = ++attempt;
  if (audio.error) audio.load();
  audio.play().catch(error => {
    if (id === attempt && error.name !== 'AbortError') {
      announce('Couldn’t load this track. Check your connection and press play again.');
      reflectPlayback();
    }
  });
}
function toggle() {
  if (audio.paused) play();
  else audio.pause();
}
function select(index, start = true) {
  download?.abort();
  download = null;
  requestedTime = null;
  if (localAudio) URL.revokeObjectURL(localAudio);
  localAudio = null;
  current = index;
  const track = recordings[index];
  if (audio.getAttribute('src') !== 'assets/audio/' + track.id + '.m4a') {
    audio.src = 'assets/audio/' + track.id + '.m4a';
    repaint(one('#cover'), picture(track));
    repaint(one('#sleeve'), picture(track));
  }
  all('[data-title]').forEach(el => el.textContent = track.title);
  all('[data-duration]').forEach(el => el.textContent = clock(track.duration));
  waveform(track);
  updateProgress();
  updateNext();
  reflectHearts();
  reflectPlayback();
  if (start) play();
}

recordings.forEach((track, index) => {
  const item = document.createElement('li');
  item.innerHTML = '<button class="song"><svg><use href="#play"/></svg><img alt="" src="' + picture(track) + '">' + track.title + '<time datetime="PT' + track.duration + 'S">' + clock(track.duration) + '</time></button><button class="like" data-like="' + index + '"><svg class="line"><use href="#heart"/></svg></button>';
  item.querySelector('.song').onclick = () => index === current ? toggle() : select(index);
  tracks.append(item);
});
all('[data-like]').forEach(button => button.onclick = () => {
  const index = Number(button.dataset.like || String(current));
  if (!likes.delete(index)) likes.add(index);
  reflectHearts();
});
all('[data-toggle]').forEach(button => button.onclick = toggle);
all('[data-prev]').forEach(button => button.onclick = () => select(neighbor(-1)));
all('[data-next]').forEach(button => button.onclick = () => select(neighbor(1)));
one('#shuffle-control').onclick = function() {
  const shuffle = this.getAttribute('aria-pressed') !== 'true';
  this.setAttribute('aria-pressed', String(shuffle));
  order = recordings.map((_, index) => index);
  if (shuffle) {
    order.splice(current, 1);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i],order[j]] = [order[j],order[i]];
    }
    order.unshift(current);
  }
  updateNext();
  announce(shuffle ? 'Shuffle on' : 'Shuffle off');
};
one('#repeat-control').onclick = function() {
  const on = this.getAttribute('aria-pressed') !== 'true';
  this.setAttribute('aria-pressed', String(on));
  announce(on ? 'Repeating ' + recordings[current].title : 'Repeat off');
};

audio.onplay = audio.onpause = reflectPlayback;
audio.ontimeupdate = updateProgress;
audio.onended = () => {
  if (stopAtEnd) return clearTimer();
  if (one('#repeat-control').getAttribute('aria-pressed') === 'true') return play();
  if (current !== order[order.length - 1]) select(neighbor(1));
  else reflectPlayback();
};
select(0, false);
let origin;
one('.stage .screen').addEventListener('touchstart', e => {
  origin = e.target.closest('a, button, input') ? null : e.touches[0];
}, {passive:true});
one('.stage .screen').addEventListener('touchend', e => {
  if (!origin) return;
  const dx = e.changedTouches[0].clientX - origin.clientX;
  const dy = e.changedTouches[0].clientY - origin.clientY;
  if (Math.abs(dx) > Math.max(45, Math.abs(dy)*1.5)) select(neighbor(dx < 0 ? 1 : -1));
  origin = null;
}, {passive:true});

// The preview can be explored without sending anyone to a nonexistent store URL.
all('[data-badges]').forEach(el => el.innerHTML = one('.copy .badges').innerHTML);
function present(view, title) {
  one('#dialog-heading').textContent = title;
  ['choose','availability','timer'].forEach(id => one('#' + id).hidden = id !== view);
  one('#popup img').hidden = view === 'timer';
  if (!modal.open) modal.showModal();
  else modal.querySelector('.close').focus();
}
all('[data-get]').forEach(button => button.onclick = () => {
  const target = button.dataset.get;
  if (target === 'choose') return present('choose', 'Get Stillwave');
  if (storeURLs[target]) return window.location.assign(storeURLs[target]);
  const ios = target === 'ios';
  one('#store-note').textContent = (ios ? 'The App Store' : 'The Google Play') + ' listing isn’t live yet. You can listen to all four tracks here in the meantime.';
  present('availability', 'Stillwave for ' + (ios ? 'iOS' : 'Android'));
});
one('.close').onclick = one('#try').onclick = () => modal.close();
modal.onclick = e => {
  if (e.target !== modal) return;
  const rect = modal.getBoundingClientRect();
  if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) modal.close();
};
function clearTimer() {
  stopAtEnd = false;
  sleepUntil = null;
  clearTimeout(sleepAlarm);
  one('#sleep').setAttribute('aria-pressed', 'false');
}
function expire() {
  audio.pause();
  clearTimer();
  if (modal.open && !one('#timer').hidden) modal.close();
  announce('The sleep timer paused the music.');
}
document.addEventListener('visibilitychange', () => {
  if (sleepUntil && Date.now() >= sleepUntil) expire();
});
one('#sleep').onclick = () => {
  const active = stopAtEnd || sleepUntil;
  one('#timer-note').textContent = stopAtEnd ? 'Playback stops after this track.' : sleepUntil ? 'Playback stops in ' + Math.ceil((sleepUntil - Date.now()) / 60000) + ' min.' : 'Choose when playback stops.';
  const presets = one('#presets');
  presets.replaceChildren();
  [10,15,30,45,60,'End of track',...(active ? ['Cancel timer'] : [])].forEach(value => {
    const button = document.createElement('button');
    button.textContent = typeof value === 'number' ? value + ' minutes' : value;
    if (value === 'Cancel timer') button.className = 'cancel';
    button.onclick = () => {
      clearTimer();
      modal.close();
      if (value === 'Cancel timer') return announce('Sleep timer canceled');
      if (value === 'End of track') stopAtEnd = true;
      else {
        sleepUntil = Date.now() + value * 60000;
        sleepAlarm = setTimeout(expire, value * 60000);
      }
      one('#sleep').setAttribute('aria-pressed', 'true');
      announce(stopAtEnd ? 'Playback stops after this track.' : 'Playback stops in ' + value + ' minutes.');
    };
    presets.append(button);
  });
  present('timer', 'Sleep timer');
};

const chapters = all('[data-shot]');
chapters.forEach(button => button.onclick = () => {
  const closing = button.getAttribute('aria-expanded') === 'true';
  chapters.forEach(other => {
    const expanded = !closing && other === button;
    one('#' + other.getAttribute('aria-controls')).hidden = !expanded;
    other.setAttribute('aria-expanded', String(expanded));
  });
  const shot = one('#shot');
  if (shot.alt !== button.dataset.alt) {
    repaint(shot, 'assets/images/' + button.dataset.shot + '.webp');
    shot.alt = button.dataset.alt;
  }
});
const menu = one('.menu');
function openMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  one('.mast').classList.toggle('open', open);
  menu.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
}
menu.onclick = () => openMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => { if (!menu.contains(e.target)) openMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    openMenu(false);
    menu.focus();
  }
});
