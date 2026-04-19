/* ============================================================
   animations.js — Particles, Scroll Reveal, Parallax, Loader
   Food Gallery Restaurant Website
   ============================================================ */

/* ── Scroll Reveal ──────────────────────────────────────────── */

/**
 * Set up IntersectionObserver to reveal .reveal elements on scroll.
 * Safe to call multiple times — only observes elements not yet visible.
 */
function observeReveal() {
  const elements = document.querySelectorAll('.reveal:not(.visible)');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elements.forEach(el => observer.observe(el));
}

/* ── Floating Particles ─────────────────────────────────────── */

const PARTICLE_EMOJIS = ['🌶️', '✨', '⭐', '🍃', '🔥', '💫'];

/**
 * Generate floating background particles in the hero section
 */
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const emoji    = PARTICLE_EMOJIS[Math.floor(Math.random() * PARTICLE_EMOJIS.length)];
    const duration = 5 + Math.random() * 10;
    const delay    = Math.random() * 5;
    const left     = Math.random() * 100;
    const bottom   = Math.random() * 30;
    const size     = 10 + Math.random() * 14;

    p.style.cssText = `
      left: ${left}%;
      bottom: ${bottom}%;
      font-size: ${size}px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      width: auto;
      height: auto;
      background: none;
      border-radius: 0;
    `;
    p.textContent = emoji;
    container.appendChild(p);
  }
}

/* ── Loader ─────────────────────────────────────────────────── */

/**
 * Fade out and remove the loading screen
 */
function dismissLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  setTimeout(() => {
    loader.classList.add('fade');
    setTimeout(() => loader.remove(), 800);
  }, 1800);
}

/* ── Parallax ───────────────────────────────────────────────── */

/**
 * Subtle parallax on the hero section background on scroll
 */
function initParallax() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    // Gentle parallax — moves background at 40% of scroll speed
    hero.style.backgroundPositionY = (scrollY * 0.4) + 'px';
  }, { passive: true });
}

/* ── Active Category Tab on Scroll ──────────────────────────── */

const SECTION_TAB_MAP = [
  { sectionId: 'biryani',  tabIndex: 0 },
  { sectionId: 'tandoori', tabIndex: 1 },
  { sectionId: 'shawarma', tabIndex: 2 },
  { sectionId: 'rolls',    tabIndex: 3 },
  { sectionId: 'specials', tabIndex: 4 },
  { sectionId: 'deals',    tabIndex: 5 }
];

/**
 * Highlight the category nav tab matching the current visible section
 */
function initScrollSpy() {
  const tabs = document.querySelectorAll('.cat-tab');

  window.addEventListener('scroll', () => {
    for (const { sectionId, tabIndex } of SECTION_TAB_MAP) {
      const el = document.getElementById(sectionId);
      if (!el) continue;

      const rect = el.getBoundingClientRect();
      if (rect.top < 150 && rect.bottom > 100) {
        tabs.forEach((t, i) => t.classList.toggle('active', i === tabIndex));
        break;
      }
    }
  }, { passive: true });
}

/* ── Dish Pill Auto-Rotate ───────────────────────────────────── */

/**
 * Cycle the "active" highlight through the hero dish pills
 */
function initPillRotation() {
  const pills = document.querySelectorAll('.dish-pill');
  if (pills.length === 0) return;

  let current = 0;

  setInterval(() => {
    pills[current].classList.remove('active');
    current = (current + 1) % pills.length;
    pills[current].classList.add('active');
  }, 2000);
}
