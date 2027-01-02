import { cloths, hides, pool, total } from '../data/site';
import { $, $$, calm } from '../lib/dom';

const fixed = new Set<string>();
let bugs = pool;
const clothOf = (id: string) => id.split('-')[0];
const openIn = (cloth: string) =>
  bugs.filter((b) => b.cloth === cloth && !fixed.has(b.id)).length;
const count = (n: number) => `${n} ${n === 1 ? 'bug' : 'bugs'}`;

/* Pick random bugs */
function deal() {
  bugs = cloths.flatMap((c) => {
    const mine = pool.filter((b) => b.cloth === c.id);
    while (mine.length > hides(c.id))
      mine.splice(Math.floor(Math.random() * mine.length), 1);
    return mine;
  });
  $$('[data-bug]').forEach((e) => {
    e.hidden = !bugs.some((b) => b.id === e.dataset.bug);
    delete e.dataset.c;
    delete e.dataset.r;
  });
  $$('[data-ticket]').forEach((e) => {
    const n = bugs.findIndex((b) => b.id === e.dataset.ticket);
    e.hidden = n < 0;
    $('[data-no]', e).textContent = `BUG-${n + 1}`;
    $('[data-go]', e).setAttribute('aria-label', `Take me to bug ${n + 1}`);
  });
}

/* Toast */
const toast = $('#toast');
let timer = 0;
function say(text: string, ms = 3600) {
  toast.textContent = text;
  toast.classList.remove('near');
  toast.style.left = toast.style.top = '';
  toast.classList.add('on');
  clearTimeout(timer);
  timer = window.setTimeout(() => toast.classList.remove('on'), ms);
}

function paint() {
  $$('[data-count]').forEach((e) => (e.textContent = String(fixed.size)));
  $$('[data-in]').forEach(
    (e) =>
      (e.textContent = String(
        bugs.filter((b) => b.cloth === e.dataset.in && fixed.has(b.id)).length,
      )),
  );
  $$('[data-ticket]').forEach(
    (e) => (e.dataset.state = fixed.has(e.dataset.ticket!) ? 'fixed' : 'open'),
  );
  $$<HTMLButtonElement>('[data-bug]').forEach((e) => {
    const done = fixed.has(e.dataset.bug!);
    e.classList.toggle('fixed', done);
    e.disabled = done;
  });
  document.body.classList.toggle('all-fixed', fixed.size === total);
  $('#reopen').hidden = !fixed.size;
  const here = openIn('kawung'),
    left = total - fixed.size;
  $('#start-line').textContent =
    here === 5
      ? 'Something is wrong in this batik, in five places. Click the odd ones.'
      : here
        ? `${count(here)} left in this batik.`
        : left
          ? `This batik is clean. ${count(left)} left in the cloths below.`
          : `All ${total} bugs found.`;
  $('#show-me').textContent = here ? 'Show me' : 'Open bug log';
  if (fixed.size === total)
    $('#verdict').textContent =
      `All ${total} bugs found. This page is cleared for release.`;
}

/* Place bugs */
function place(bug: HTMLElement, shuffle: boolean) {
  const cloth = bug.parentElement!,
    s = bug.offsetWidth;
  if (!s) return;
  const spots: [number, number][] = [];
  const deep = bugs.findIndex((b) => b.id === bug.dataset.bug) < 3 ? 3 : 99;
  const taken = $$('[data-bug]', cloth)
    .filter((b) => b !== bug)
    .map((b) => `${b.dataset.c},${b.dataset.r}`);
  for (let r = 0; r < deep && (r + 1) * s <= cloth.clientHeight + 1; r++)
    for (let c = 0; (c + 1) * s <= cloth.clientWidth + 1; c++) {
      if (!taken.includes(`${c},${r}`)) spots.push([c, r]);
    }
  if (!spots.length) return;
  const now = [bug.dataset.c, bug.dataset.r].map(Number);
  if (!shuffle && spots.some(([c, r]) => c === now[0] && r === now[1])) return;
  const [c, r] = spots[Math.floor(Math.random() * spots.length)];
  bug.dataset.c = String(c);
  bug.dataset.r = String(r);
  bug.style.setProperty('--c', String(c));
  bug.style.setProperty('--r', String(r));
}
const all = $$('[data-bug]');
deal();
document.fonts.ready.then(() => {
  all.forEach((b) => place(b, true));
  const watch = new ResizeObserver(() => all.forEach((b) => place(b, false)));
  $$('[data-cloth]').forEach((c) => watch.observe(c));
});

/* Clicks */
const passes = [
  'Not a bug. This one is correct.',
  'Not a bug either. Compare it with its neighbours.',
  'Still not a bug. The bug log can show you one.',
];
let miss = 0;
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement,
    bug = t.closest<HTMLElement>('[data-bug]'),
    cloth = t.closest<HTMLElement>('[data-cloth]');
  if (bug && !fixed.has(bug.dataset.bug!)) {
    fixed.add(bug.dataset.bug!);
    miss = 0;
    ripple(cloth!, bug);
    paint();
    file(bug.dataset.bug!);
    if (fixed.size === total) rain();
  } else if (cloth) wrong(cloth, e);
});

/* Wrong click */
let shaking: HTMLElement | null = null;
function wrong(cloth: HTMLElement, e: MouseEvent) {
  const spots = $$('[data-bug]:not([hidden])', cloth),
    size = spots[0].offsetWidth,
    left = openIn(cloth.dataset.cloth!);
  const c = Math.floor(e.offsetX / size),
    r = Math.floor(e.offsetY / size);
  const mended = spots.some(
    (b) =>
      fixed.has(b.dataset.bug!) && b.dataset.c === String(c) && b.dataset.r === String(r),
  );
  shaking?.remove();
  if (left && !mended) {
    const tile = (shaking = document.createElement('i'));
    tile.className = 'wrong';
    tile.style.left = c * size + 'px';
    tile.style.top = r * size + 'px';
    tile.append($<HTMLTemplateElement>('template', cloth).content.cloneNode(true));
    cloth.prepend(tile);
    wobble($('.core', tile), cloth.dataset.cloth === 'iccn' ? '50px 100px' : '50px 50px');
    setTimeout(() => tile.remove(), 900);
    navigator.vibrate?.([40, 30, 40]);
  }

  say(
    !left
      ? `This cloth is done. You found all ${spots.length} bugs in it.`
      : `${mended ? 'You already found this one.' : passes[Math.min(miss++, 2)]} ${count(left)} left in this cloth.`,
    3200,
  );
  toast.classList.add('near');
  const half = toast.offsetWidth / 2 + 12,
    x = e.clientX - e.offsetX + (c + 0.5) * size,
    y = e.clientY - e.offsetY + r * size;
  const above = y - toast.offsetHeight - 10;
  toast.style.left =
    Math.max(half, Math.min(document.documentElement.clientWidth - half, x)) + 'px';
  toast.style.top = (above > 64 ? above : y + size + 10) + 'px';
}
addEventListener(
  'scroll',
  () => {
    if (toast.classList.contains('near')) toast.classList.remove('on');
  },
  { passive: true },
);

/* Shake */
function wobble(part: HTMLElement, origin: string) {
  if (calm) return;
  part.style.transformOrigin = origin;
  const frames = Array.from({ length: 49 }, (_, i) => {
    const t = i / 48,
      swing = Math.exp(-4.2 * t) * Math.sin(t * Math.PI * 2 * 4) * (1 - t);
    return {
      transform: `translateX(${(swing * 5).toFixed(2)}px) rotate(${(swing * 13).toFixed(2)}deg)`,
    };
  });
  part.animate(frames, { duration: 850 });
}

function ripple(cloth: HTMLElement, bug: HTMLElement) {
  if (calm) return;
  const ring = document.createElement('i');
  ring.className = 'ring';
  ring.style.left = bug.offsetLeft + bug.offsetWidth / 2 + 'px';
  ring.style.top = bug.offsetTop + bug.offsetHeight / 2 + 'px';
  ring.addEventListener('animationend', () => ring.remove());
  cloth.append(ring);
}

/* Confetti */
function rain() {
  if (calm) return;
  const colours = ['#fff', '#22308f', '#c9d1f2', '#22308f', '#8794d8'];
  const box = document.createElement('div');
  box.className = 'rain';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = Array.from(
    { length: 44 },
    (_, i) =>
      `<svg viewBox="-18 -66 36 62" style="left:${Math.random() * 100}%;--w:${18 + Math.random() * 26}px;--t:${2.6 + Math.random() * 2.6}s;--d:${Math.random() * 1.2}s;--a:${Math.random() * 720 - 360}deg"><path fill="${colours[i % 5]}" stroke="#141b4d" d="M0-5C15-19 17-43 0-65C-17-43-15-19 0-5Z"/></svg>`,
  ).join('');
  document.body.append(box);
  setTimeout(() => box.remove(), 6800);
}

/* Bug log */
const log = $<HTMLDialogElement>('#log');
$('#log-open').addEventListener('click', () => log.showModal());
$('#log-close').addEventListener('click', () => log.close());
log.addEventListener('click', (e) => {
  if (e.target === log) return log.close();
  const id = (e.target as HTMLElement).dataset.go;
  if (id) {
    log.close();
    go(id);
  }
});
function go(id: string) {
  report.hidden = true;
  const bug = $(`[data-bug="${id}"]`);
  bug.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
  bug.focus({ preventScroll: true });
  bug.classList.add('hint');
  setTimeout(() => bug.classList.remove('hint'), 4000);
}

/* Bug report */
const report = $('#report');
let current = '';
function file(id: string) {
  const n = bugs.findIndex((b) => b.id === id),
    left = total - fixed.size,
    here = openIn(clothOf(id));
  toast.classList.remove('on');
  current = clothOf(id);
  $('#rep-id').textContent = `You found a bug: BUG-${n + 1}`;
  $('#rep-title').textContent = bugs[n].title;
  $('#rep-exp').textContent = bugs[n].expected;
  $('#rep-act').textContent = bugs[n].actual;
  $('#rep-res').textContent = left
    ? `${here ? `${count(here)} in this cloth` : 'None in this cloth'}, ${left} on the page.`
    : 'None. All clear for release.';
  $('#rep-next').textContent = left ? 'Show me the next one' : 'See all reports';
  report.hidden = false;
}
$('#show-me').addEventListener('click', () => {
  const next = bugs.find((b) => b.cloth === 'kawung' && !fixed.has(b.id));
  if (next) go(next.id);
  else log.showModal();
});
$('#rep-close').addEventListener('click', () => (report.hidden = true));
$('#rep-next').addEventListener('click', () => {
  const next =
    bugs.find((b) => b.cloth === current && !fixed.has(b.id)) ??
    bugs.find((b) => !fixed.has(b.id));
  if (next) go(next.id);
  else {
    report.hidden = true;
    log.showModal();
  }
});
$('#reopen').addEventListener('click', () => {
  fixed.clear();
  report.hidden = true;
  $('#verdict').innerHTML =
    'You’ve found <b data-count>0</b> of the ' + total + ' bugs on this page.';
  deal();
  all.forEach((b) => place(b, true));
  paint();
  log.close();
  say(`${total} new bugs are hiding.`);
});
paint();
