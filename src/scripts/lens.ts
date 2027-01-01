import { $ } from '../lib/dom';

/* Lens */
const hero = $('.pane'),
  lens = $('.lens');
if (matchMedia('(hover: hover) and (pointer: fine)').matches)
  hero.addEventListener('pointermove', (e) => {
    const b = hero.getBoundingClientRect();
    lens.style.translate = `${e.clientX - b.left}px ${e.clientY - b.top}px`;
    lens.classList.add('on');
  });
hero.addEventListener('pointerleave', () => lens.classList.remove('on'));
