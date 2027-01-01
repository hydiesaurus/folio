import { $ } from '../lib/dom';

/* Clock */
const clock = $('#clock');
const hour = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Jakarta',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});
const tick = () => {
  clock.textContent = hour.format();
  setTimeout(tick, 1000 - (Date.now() % 1000));
};
tick();

/* Copy email */
$('#copy').addEventListener('click', async (e) => {
  const b = e.currentTarget as HTMLButtonElement;
  try {
    await navigator.clipboard.writeText('hydie.code@gmail.com');
    b.textContent = 'Copied';
  } catch {
    b.textContent = 'Select the address above to copy';
  }
  setTimeout(() => (b.textContent = 'Copy email'), 2500);
});
