const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('.chip').forEach(chip => chip.addEventListener('click', () => {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  const f = chip.dataset.filter;
  document.querySelectorAll('.hero-card').forEach(card => card.classList.toggle('hide', f !== 'all' && card.dataset.cat !== f));
}));
const box = document.querySelector('.lightbox');
document.querySelectorAll('.gallery-item img').forEach(img => img.addEventListener('click', () => {
  box.querySelector('img').src = img.src; box.hidden = false;
}));
box.addEventListener('click', () => { box.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') box.hidden = true; });

const cm = document.querySelector('.call-modal');
document.querySelectorAll('[data-call]').forEach(b => b.addEventListener('click', e => {
  e.preventDefault();
  cm.querySelector('.call-hero').textContent = b.closest('.hero-card').querySelector('h3').textContent;
  cm.hidden = false;
}));
cm.addEventListener('click', e => { if (e.target === cm || e.target.classList.contains('call-close')) cm.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') cm.hidden = true; });
