const slides = [...document.querySelectorAll('.slide')];
const thumbs = [...document.querySelectorAll('#thumbs button')];
const shotBox = document.getElementById('shot');
const status = document.getElementById('site-status');
const isPreview = new URLSearchParams(location.search).has('preview');
const channel = isPreview ? null : new BroadcastChannel('nyayasetu-slides');

let current = 0; // slide shown, counted from 0
let shot = null; // enlarged screenshot on the demo slide, or null
let overview = false;

slides.forEach((slide, i) => {
  const number = document.createElement('p');
  number.className = 'num';
  number.textContent = `${i + 1} / ${slides.length}`;
  slide.firstElementChild.append(number);
});

const readUrl = () => {
  const n = Number.parseInt(location.hash.slice(1), 10);
  return Number.isInteger(n) ? Math.min(Math.max(n, 1), slides.length) - 1 : 0;
};

function fit() {
  const fullScale = Math.min(innerWidth / 1920, innerHeight / 1080);
  // Four columns and three rows must fit, with gaps of 2.4% of the window width.
  const gap = innerWidth * 0.024;
  const smallScale = Math.min((innerWidth - gap * 5.5) / 4 / 1920, (innerHeight - gap * 4) / 3 / 1080);
  document.documentElement.style.setProperty('--scale', overview ? smallScale : fullScale);
}

function render() {
  slides.forEach((slide, i) => slide.classList.toggle('on', i === current));
  document.body.classList.toggle('overview', overview);
  document.querySelector('#progress span').style.transform = `scaleX(${(current + 1) / slides.length})`;
  document.title = `${current + 1}. ${slides[current].getAttribute('aria-label')} | NyayaSetu`;
  shotBox.hidden = shot === null;
  if (shot !== null) {
    const { caption } = thumbs[shot].dataset;
    const image = shotBox.querySelector('img');
    image.src = thumbs[shot].querySelector('img').src;
    image.alt = caption;
    shotBox.querySelector('p').textContent = `${caption} (${shot + 1} of ${thumbs.length}). Arrow keys to change, Esc to close.`;
  }
  fit();
  if (overview) slides[current].scrollIntoView({ block: 'nearest' });
}

const announce = () => channel?.postMessage({ type: 'state', current, shot, total: slides.length });

function show(index, nextShot = null) {
  const changed = index !== current;
  current = Math.min(Math.max(index, 0), slides.length - 1);
  shot = nextShot;
  history.replaceState(null, '', `${location.search}#${current + 1}`);
  render();
  announce();
  if (changed && slides[current].contains(status)) checkSite();
}

/** Forward and back move through screenshots first, if one is open. */
function move(step) {
  if (shot !== null) {
    const next = shot + step;
    show(current, next >= 0 && next < thumbs.length ? next : null);
  } else {
    show(current + step);
  }
}

function toggleOverview(on = !overview) {
  overview = on;
  shot = null;
  render();
  announce();
}

async function loadInfo() {
  try {
    return await (await fetch('deck-info')).json();
  } catch {
    return { logos: [], siteRunning: false };
  }
}
async function checkSite() {
  const { siteRunning } = await loadInfo();
  status.textContent = siteRunning ? 'The live website is running.' : 'The live website is not running. Use the screenshots.';
}

const openPresenter = () => window.open('presenter.html', 'nyayasetu-presenter', 'width=1200,height=760');
const toggleFullScreen = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});

function act(name) {
  if (name === 'next') move(1);
  else if (name === 'back') move(-1);
  else if (name === 'first') show(0);
  else if (name === 'last') show(slides.length - 1);
  else if (name === 'close') {
    if (overview) toggleOverview(false);
    else if (shot !== null) show(current);
  } else if (name === 'overview') toggleOverview();
  else if (name === 'fullscreen') toggleFullScreen();
  else if (name === 'presenter') openPresenter();
}

const KEYS = {
  ArrowRight: 'next', ' ': 'next', PageDown: 'next', ArrowLeft: 'back', PageUp: 'back', Home: 'first', End: 'last',
  Escape: 'close', o: 'overview', f: 'fullscreen', p: 'presenter',
};

if (!isPreview) {
  addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    // A button or link reached with Tab keeps its normal keys.
    if ((event.key === ' ' || event.key === 'Enter') && document.activeElement?.matches('a, button')) return;
    if (overview && event.key === 'Enter') return toggleOverview(false);
    const action = KEYS[event.key.length === 1 ? event.key.toLowerCase() : event.key];
    if (!action || (event.repeat && !['next', 'back'].includes(action))) return;
    event.preventDefault();
    act(action);
  });

  addEventListener('click', (event) => {
    const control = event.target.closest('a, button');
    if (overview) {
      event.preventDefault();
      const picked = slides.indexOf(event.target.closest('.slide'));
      if (picked >= 0) {
        overview = false;
        show(picked);
      }
      return;
    }
    if (control) {
      if (event.detail > 0) control.blur(); // After a mouse click, Space should go to the next slide again.
      if (thumbs.includes(control)) show(current, thumbs.indexOf(control));
      return;
    }
    if (String(getSelection())) return;
    move(1);
  });

  // The presenter window asks for the current state and can send the same actions.
  channel.onmessage = ({ data }) => {
    if (data.type === 'hello') announce();
    else if (data.type === 'action' && ['next', 'back', 'first', 'last', 'close'].includes(data.name)) {
      if (overview) overview = false;
      act(data.name);
    }
  };
}

addEventListener('resize', fit);
addEventListener('hashchange', () => {
  current = readUrl();
  shot = null;
  render();
  announce();
});

current = readUrl();
render();
announce();
loadInfo().then(({ logos, siteRunning }) => {
  const box = document.getElementById('logos');
  for (const { src, alt } of logos) {
    const image = new Image();
    image.src = src;
    image.alt = alt;
    box.append(image);
  }
  box.hidden = logos.length === 0;
  status.textContent = siteRunning ? 'The live website is running.' : 'The live website is not running. Use the screenshots.';
});
