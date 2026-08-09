const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });
  navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }));
}

// Highlight the active sub-nav link as the user scrolls a subsectioned page
const subnavLinks = document.querySelectorAll('.subnav-list a');
if (subnavLinks.length) {
  const targets = Array.from(subnavLinks)
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    const subIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          subnavLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });
    targets.forEach(t => subIo.observe(t));
  }
}

// Scroll reveal: only takes effect once JS confirms it can manage it,
// so content is never hidden if JS is blocked, slow, or unsupported.
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js-reveal-ready');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  // Safety net: reveal anything that never crosses the threshold
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => el.classList.add('is-visible'));
  }, 1200);
}
