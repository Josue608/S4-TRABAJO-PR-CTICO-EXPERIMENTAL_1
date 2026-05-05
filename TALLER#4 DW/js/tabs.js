/* ═══════════════════════════════════════════
   tabs.js — Tabs del line-up (Día 1 / Día 2)
═══════════════════════════════════════════ */

(function () {
  const tabList  = document.querySelector('[role="tablist"]');
  if (!tabList) return;

  const tabs     = Array.from(tabList.querySelectorAll('[role="tab"]'));
  const panels   = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));

  function activate(tab) {
    tabs.forEach((t, i) => {
      const isSelected = t === tab;
      t.setAttribute('aria-selected', isSelected);
      t.classList.toggle('tab--active', isSelected);
      if (panels[i]) panels[i].hidden = !isSelected;
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => activate(tab));

    // Keyboard navigation (arrow keys)
    tab.addEventListener('keydown', e => {
      const idx = tabs.indexOf(e.currentTarget);
      if (e.key === 'ArrowRight') {
        const next = tabs[(idx + 1) % tabs.length];
        next.focus();
        activate(next);
      } else if (e.key === 'ArrowLeft') {
        const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
        prev.focus();
        activate(prev);
      }
    });
  });
})();
