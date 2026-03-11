/* ============================================================
   JOYCE GATIMU — PORTFOLIO SCRIPTS
   script.js
   ============================================================ */


/* ── SCROLL REVEAL ──────────────────────────────────────────
   Watches for elements with the class "reveal".
   When they enter the viewport, adds the "visible" class,
   which triggers the fade-up CSS transition in style.css.
   ──────────────────────────────────────────────────────────── */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.07 }
);

document.querySelectorAll('.reveal').forEach((el) => {
  revealObserver.observe(el);
});


/* ── ACTIVE NAV HIGHLIGHT ───────────────────────────────────
   Tracks which section is currently in view as the user
   scrolls, and applies the "active" colour to the matching
   nav link.
   ──────────────────────────────────────────────────────────── */

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul a');

function updateActiveNav() {
  let currentSection = '';

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${currentSection}`;
    link.classList.toggle('active', isActive);
  });
}

window.addEventListener('scroll', updateActiveNav);

// Run once on page load so the first section is already highlighted
updateActiveNav();