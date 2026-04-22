// ================================================
// PORSCHE 911 — GENERATION DETAIL PAGE SCRIPT
// ================================================
document.addEventListener('DOMContentLoaded', () => {
  // Topbar scroll
  const topbar = document.querySelector('.gen-topbar');
  window.addEventListener('scroll', () => {
    topbar?.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Hero Ken Burns
  const hero = document.querySelector('.gen-hero');
  if (hero) setTimeout(() => hero.classList.add('loaded'), 100);

  // Reveal observer
  const revealEls = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => obs.observe(el));
});
