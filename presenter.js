import { notes } from './notes.js';

const $ = (id) => document.getElementById(id);
const channel = new BroadcastChannel('nyayasetu-slides');
const send = (name) => channel.postMessage({ type: 'action', name });
const clock = (seconds) => [Math.floor(seconds / 60), seconds % 60].map((n) => String(n).padStart(2, '0')).join(':');

// Timer. Kept for this window only, so refreshing the notes does not lose the time.
const saved = JSON.parse(sessionStorage.getItem('timer') ?? 'null');
let elapsed = saved?.elapsed ?? 0; // milliseconds counted before the last start
let startedAt = saved?.startedAt ?? null; // null while paused
let touched = saved !== null; // once used by hand, it no longer starts by itself

const total = () => elapsed + (startedAt ? Date.now() - startedAt : 0);
function drawTimer() {
  $('time').textContent = clock(Math.floor(total() / 1000));
  $('toggle').textContent = startedAt ? 'Pause' : 'Start';
}
function setTimer(newElapsed, running) {
  elapsed = newElapsed;
  startedAt = running ? Date.now() : null;
  touched = true;
  sessionStorage.setItem('timer', JSON.stringify({ elapsed, startedAt }));
  drawTimer();
}
$('toggle').onclick = () => setTimer(total(), !startedAt);
$('reset').onclick = () => {
  setTimer(0, false);
  touched = false;
};
setInterval(drawTimer, 250);

function preview(frame, index) {
  const url = `index.html?preview#${index + 1}`;
  if (!frame.src) frame.src = url;
  else if (frame.contentWindow.location.hash !== `#${index + 1}`) frame.contentWindow.location.replace(url);
}

let shown = null;
channel.onmessage = ({ data }) => {
  if (data.type !== 'state') return;
  const { current, shot, total: count } = data;
  if (shown !== null && current > shown && !touched) setTimer(0, true);

  $('where').textContent = `Slide ${current + 1} of ${count}${shot === null ? '' : `, screenshot ${shot + 1}`}`;
  const planned = notes.slice(0, current + 1).reduce((sum, note) => sum + note.seconds, 0);
  $('target').textContent = `finish this slide by ${clock(planned)}`;

  if (current !== shown) {
    const { text, tip } = notes[current];
    $('notes').replaceChildren(
      ...[...text, ...(tip ? [tip] : [])].map((line) => {
        const paragraph = document.createElement('p');
        paragraph.textContent = line;
        if (line === tip) paragraph.className = 'tip';
        return paragraph;
      }),
    );
    $('notes').parentElement.scrollTop = 0;
    preview($('now'), current);
    const last = current === count - 1;
    $('next').parentElement.hidden = last;
    $('next-label').textContent = last ? 'This is the last slide' : 'Next';
    if (!last) preview($('next'), current + 1);
  }
  shown = current;
};
channel.postMessage({ type: 'hello' });
drawTimer();

$('back').onclick = () => send('back');
$('forward').onclick = () => send('next');
const KEYS = { ArrowRight: 'next', ' ': 'next', PageDown: 'next', ArrowLeft: 'back', PageUp: 'back', Home: 'first', End: 'last', Escape: 'close' };
addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || !KEYS[event.key]) return;
  if (event.key === ' ' && document.activeElement?.matches('button')) return;
  event.preventDefault();
  send(KEYS[event.key]);
});
