import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, calm } from '../lib/dom';

gsap.registerPlugin(ScrollTrigger);

/* Work timeline */
if (!calm) {
  gsap.from('.years span', {
    yPercent: 120,
    opacity: 0,
    stagger: 0.08,
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.years', start: 'top 85%' },
  });
  $$('.exp li').forEach((li) => {
    const bar = $('.bar', li),
      label = $('span', bar),
      months = Number(label.dataset.months);
    const at = { p: 0 };
    const draw = () => {
      bar.style.setProperty('--p', at.p.toFixed(4));
      const n = Math.round(at.p * months);
      label.textContent = `${n} ${n === 1 ? 'month' : 'months'}`;
    };
    gsap
      .timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: li, start: 'top 88%', end: 'top 48%', scrub: 0.6 },
      })
      .fromTo(li.querySelector('.track'), { '--line': 0 }, { '--line': 1, duration: 0.5 })
      .to(at, { p: 1, duration: 0.8, ease: 'power1.inOut', onUpdate: draw }, 0.2);
    draw();
    gsap.from(li.querySelectorAll('h3, p'), {
      y: 34,
      opacity: 0,
      stagger: 0.09,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: li, start: 'top 72%' },
    });
  });
}
