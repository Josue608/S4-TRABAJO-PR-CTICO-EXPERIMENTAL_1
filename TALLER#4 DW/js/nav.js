/* ═══════════════════════════════════════════
   nav.js — Header scroll effect & mobile menu
═══════════════════════════════════════════ */

(function () {
  const header     = document.querySelector('.site-header');
  const hamburger  = document.getElementById('hamburger');
  const navMenu    = document.getElementById('navMenu');
  const navLinks   = navMenu ? navMenu.querySelectorAll('.nav__link') : [];

  /* ── Scroll shrink ── */
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // Run on load
  }

  /* ── Hamburger toggle ── */
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      navMenu.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* Close on nav link click */
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    /* Close on Escape */
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && hamburger.classList.contains('open')) {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        hamburger.focus();
      }
    });
  }

  /* ── Active nav link on scroll ── */
  const sections  = document.querySelectorAll('section[id]');
  const allLinks  = document.querySelectorAll('.nav__link:not(.nav__link--cta)');

  if (sections.length && allLinks.length) {
    const linkMap = {};
    allLinks.forEach(l => { linkMap['#' + (l.getAttribute('href') || '').replace('#', '')] = l; });

    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          allLinks.forEach(l => l.classList.remove('nav__link--active'));
          const active = linkMap['#' + entry.target.id];
          if (active) active.classList.add('nav__link--active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => sectionObserver.observe(s));
  }
})();
