const header = document.querySelector('#header');
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const setMenu = open => {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  navigation.classList.toggle('open', open);
  header.classList.remove('hidden');
};
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
let lastY = window.scrollY;
window.addEventListener('scroll', () => {
  const currentY = window.scrollY;
  if (Math.abs(currentY - lastY) < 7) return;
  const protectedHeader = header.contains(document.activeElement) || toggle.getAttribute('aria-expanded') === 'true';
  header.classList.toggle('hidden', currentY > lastY && currentY > 150 && !protectedHeader);
  lastY = currentY;
}, { passive: true });
header.addEventListener('focusin', () => header.classList.remove('hidden'));
window.matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) setMenu(false); });
let dialogTrigger;
function openDialog(dialog, trigger) {
  dialogTrigger = trigger;
  dialog.showModal();
  document.body.classList.add('locked');
}
document.querySelector('[data-open-privacy]').addEventListener('click', event => openDialog(document.querySelector('#privacy'), event.currentTarget));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.body.classList.remove('locked');
    dialogTrigger?.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
});
document.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => {
  const dialog = document.querySelector('#lightbox');
  const image = dialog.querySelector('img');
  image.src = button.dataset.photo;
  image.alt = button.dataset.caption;
  dialog.querySelector('p').textContent = button.dataset.caption;
  openDialog(dialog, button);
}));
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => { element.classList.add('pending'); observer.observe(element); });
  document.documentElement.classList.add('motion-ready');
}
