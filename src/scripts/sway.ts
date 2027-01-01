import { $, calm } from '../lib/dom';

/* Sway on scroll */
if (!calm) {
  const rack = $('.rack');
  let last = scrollY,
    v = 0,
    running = false;
  const step = () => {
    v += ((scrollY - last) * 0.09 - v) * 0.12;
    last = scrollY;
    const skew = Math.max(-5, Math.min(5, v));
    rack.style.setProperty('--sway', skew.toFixed(3) + 'deg');
    if (Math.abs(v) > 0.01) requestAnimationFrame(step);
    else {
      running = false;
      rack.style.setProperty('--sway', '0deg');
    }
  };
  addEventListener(
    'scroll',
    () => {
      if (!running) {
        running = true;
        requestAnimationFrame(step);
      }
    },
    { passive: true },
  );
}
