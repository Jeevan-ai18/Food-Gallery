/* ============================================================
   main.js — App Entry Point & Navigation Utilities
   Food Gallery Restaurant Website
   ============================================================ */

/* ── Navigation Helpers ─────────────────────────────────────── */

/**
 * Smooth-scroll to a section by its ID
 * Offsets for the sticky nav (64px) + sticky category bar (49px)
 * @param {string} id - Section element ID
 */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = 64 + 49; // nav height + cat-nav height
  const top    = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

/**
 * Set a category tab as active
 * @param {HTMLElement} btn - The clicked tab button
 */
function setTab(btn) {
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}

/* ── App Init ────────────────────────────────────────────────── */

window.addEventListener('load', () => {

  /* 1. Loader */
  dismissLoader();

  /* 2. Render all menu sections */
  renderSection('biryani',  MENU.biryani);
  renderSection('tandoori', MENU.tandoori);
  renderSection('shawarma', MENU.shawarma);
  renderSection('rolls',    MENU.rolls);
  renderSpecials();

  /* 3. Render supporting sections */
  renderDeals();
  renderLeaderboard();
  renderReviews();
  renderInsta();

  /* 4. Start animations */
  initParticles();
  initParallax();
  initScrollSpy();
  initPillRotation();

  /* 5. Trigger first reveal pass (above-fold elements) */
  observeReveal();

  /* 6. Cart FAB animation cleanup */
  const fab = document.getElementById('cart-fab');
  if (fab) {
    fab.addEventListener('animationend', () => {
      fab.classList.remove('fab-bounce');
    });
  }

  /* 7. Close cart on Escape key */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCart();
  });

  console.log('🔥 Food Gallery loaded successfully!');
});
