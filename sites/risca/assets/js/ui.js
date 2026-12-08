// Interface: status ao vivo, menu mobile e revelação ao rolar.

import { openStatus } from './hours.js';

export function initStatus(config) {
  const els = document.querySelectorAll('[data-status]');
  const render = () => {
    const s = openStatus(config);
    els.forEach((el) => { el.textContent = s.text; el.closest('.status')?.classList.toggle('is-open', s.open); });
  };
  render();
  setInterval(render, 60_000);
}

export function initMenu() {
  const btn = document.getElementById('menu-btn');
  const panel = document.getElementById('menu');
  if (!btn || !panel) return;
  const set = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Fechar' : 'Menu';
    panel.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  panel.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
  });
  matchMedia('(min-width: 900px)').addEventListener('change', (m) => m.matches && set(false));
}

export function initReveal() {
  const items = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  const revealer = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
  items.forEach((el) => revealer.observe(el));
}

export function initYear() {
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
}

export function initActionBar() {
  const bar = document.getElementById('mbar');
  const targets = [document.querySelector('.hero__cta'), document.getElementById('agendar')].filter(Boolean);
  if (!bar || !targets.length || !('IntersectionObserver' in window)) return;
  const visible = new Set();
  const barWatcher = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
    bar.classList.toggle('is-hidden', visible.size > 0);
  });
  targets.forEach((t) => barWatcher.observe(t));
}
