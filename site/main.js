document.documentElement.classList.add('js');

// Two translations: accessible tabs
(function () {
  const tabs = Array.from(document.querySelectorAll('.versions [role="tab"]'));
  if (!tabs.length) return;
  function select(tab) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      if (on) { panel.style.animation = 'none'; panel.offsetHeight; panel.style.animation = ''; }
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        select(next); next.focus();
      }
    });
  });
})();

// Gentle reveal on scroll, and the ledger stamp
(function () {
  const targets = document.querySelectorAll('.seven .wrap, .story-copy, .ledger, .opening .page, .listen-grid, .author .wrap, .news .wrap');
  targets.forEach(el => { if (!el.classList.contains('ledger')) el.classList.add('reveal'); });
  if (!('IntersectionObserver' in window)) { targets.forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const el = en.target;
        setTimeout(() => el.classList.add('in'), el.classList.contains('ledger') ? 450 : 0);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.2 });
  targets.forEach(el => io.observe(el));
})();
