import { $ } from '../lib/dom';

/* Menu on small screens */
const menu = $('#menu'),
  menuButton = $('#menu-open');
const toggle = (open: boolean) => {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close' : 'Menu';
};
menuButton.addEventListener('click', () => toggle(!menu.classList.contains('open')));
menu.addEventListener('click', () => toggle(false));
document.addEventListener('click', (e) => {
  if (!(e.target as HTMLElement).closest('header')) toggle(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    toggle(false);
    menuButton.focus();
  }
});
