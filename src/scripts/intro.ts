import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, calm } from '../lib/dom';

gsap.registerPlugin(ScrollTrigger);

/* Intro text */
const p = $('.intro p');
if (!calm) {
  const text = p.textContent!.trim();
  const show = document.createElement('span'),
    read = document.createElement('span');
  show.setAttribute('aria-hidden', 'true');
  read.className = 'sr';
  read.textContent = text;
  text.split(/\s+/).forEach((w) => {
    const word = document.createElement('span');
    word.className = 'word';
    word.append(
      ...[...w].map((ch) =>
        Object.assign(document.createElement('span'), { textContent: ch }),
      ),
    );
    show.append(word, ' ');
  });
  p.replaceChildren(read, show);
  gsap.fromTo(
    show.querySelectorAll('.word > span'),
    { opacity: 0.13 },
    {
      opacity: 1,
      ease: 'none',
      duration: 8,
      stagger: 1,
      scrollTrigger: { trigger: p, start: 'top 82%', end: 'bottom 55%', scrub: 0.4 },
    },
  );
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
