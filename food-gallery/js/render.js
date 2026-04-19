/* ============================================================
   render.js — DOM Rendering for All Menu Sections
   Food Gallery Restaurant Website
   ============================================================ */

/**
 * Build badge HTML for a menu card
 * @param {string|undefined} badge - 'chef' | 'popular' | 'new' | undefined
 * @returns {string} HTML string
 */
function renderBadge(badge) {
  if (!badge) return '';
  const BADGE_MAP = {
    chef:    '<div class="badge badge-chef">Chef\'s Pick</div>',
    popular: '<div class="badge badge-popular">🔥 Popular</div>',
    new:     '<div class="badge badge-new">New!</div>'
  };
  return BADGE_MAP[badge] || '';
}

/**
 * Build spice level indicator dots
 * @param {number} level - 1 to 5
 * @returns {string} HTML string
 */
function renderSpice(level) {
  if (!level) return '';
  let dots = '';
  for (let i = 1; i <= 5; i++) {
    dots += `<div class="spice-dot ${i <= level ? 'hot' : ''}"></div>`;
  }
  return `
    <div class="spice-row">
      <span class="spice-label">Spice</span>
      <div class="spice-dots">${dots}</div>
    </div>`;
}

/**
 * Build a single menu card
 * @param {Object} item - Menu item data from data.js
 * @param {string} section - Section key (biryani, tandoori, etc.)
 * @returns {string} HTML string
 */
function renderCard(item, section) {
  const escapedEmoji = item.emoji;
  const escapedName  = item.name.replace(/'/g, "\\'");

  return `
    <div class="menu-card reveal"
         data-tags="${item.tags.join(',')}"
         data-name="${item.name.toLowerCase()}">

      <div class="card-img-wrap">
        ${renderBadge(item.badge)}
        <div class="card-steam">
          <div class="steam-wisp"></div>
          <div class="steam-wisp"></div>
          <div class="steam-wisp"></div>
        </div>
        ${escapedEmoji}
      </div>

      <div class="card-body">
        <div class="card-name">${item.name}</div>
        <div class="card-desc">${item.desc}</div>
        ${renderSpice(item.spice)}
        <div class="card-footer">
          <div class="card-price">₹${item.price}</div>
          <button class="add-btn"
                  onclick="addToCart('${escapedName}', ${item.price}, '${escapedEmoji}')">
            +
          </button>
        </div>
      </div>
    </div>`;
}

/**
 * Render a full menu section grid
 * @param {string} sectionId - e.g. 'biryani' → renders into #biryaniGrid
 * @param {Array}  items     - Array of menu item objects
 */
function renderSection(sectionId, items) {
  const grid = document.getElementById(sectionId + 'Grid');
  if (!grid) return;
  grid.innerHTML = items.map(item => renderCard(item, sectionId)).join('');
  observeReveal();
}

/**
 * Render Chicken Masala Specials spotlight cards
 */
function renderSpecials() {
  const grid = document.getElementById('specialsGrid');
  if (!grid) return;

  grid.innerHTML = SPECIALS.map(s => `
    <div class="spotlight-card reveal"
         onclick="addToCart('${s.name.replace(/'/g, "\\'")}', ${s.price}, '${s.emoji}')">
      <span class="spotlight-icon">${s.emoji}</span>
      <div class="spotlight-name">${s.name}</div>
      <div class="spotlight-sub">${s.sub}</div>
      <div class="spotlight-price">₹${s.price}</div>
      <button class="add-btn" style="margin: 12px auto 0; display: flex;">+</button>
    </div>`
  ).join('');

  observeReveal();
}

/**
 * Render auto-scrolling deals ticker
 * Duplicates content for seamless infinite scroll
 */
function renderDeals() {
  const track = document.getElementById('dealsTrack');
  if (!track) return;

  const inner = DEALS.map(d => `
    <div class="deal-card">
      <div class="deal-badge">${d.badge}</div>
      <div class="deal-name">${d.name}</div>
      <div>
        <span class="deal-price">${d.price}</span>
        <span class="deal-old">${d.old}</span>
      </div>
    </div>`
  ).join('');

  // Duplicate for seamless CSS animation loop
  track.innerHTML = inner + inner;
}

/**
 * Render Most Loved Dishes leaderboard
 */
function renderLeaderboard() {
  const container = document.getElementById('leaderboard');
  if (!container) return;

  container.innerHTML = LEADERBOARD.map(item => `
    <div class="leader-item reveal">
      <div class="leader-rank ${item.rank === 1 ? 'gold-rank' : ''}">#${item.rank}</div>
      <div class="leader-icon">${item.emoji}</div>
      <div>
        <div class="leader-name">${item.name}</div>
        <div class="leader-orders">${item.orders}</div>
      </div>
      <div class="leader-price">${item.price}</div>
    </div>`
  ).join('');
}

/**
 * Render customer reviews grid
 */
function renderReviews() {
  const grid = document.getElementById('reviewsGrid');
  if (!grid) return;

  grid.innerHTML = REVIEWS.map(r => {
    const stars    = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
    const initials = r.name[0];
    return `
      <div class="review-card reveal">
        <div class="stars">${stars}</div>
        <p class="review-text">"${r.text}"</p>
        <div class="reviewer">
          <div class="reviewer-avatar">${initials}</div>
          <div>
            <div class="reviewer-name">${r.name}</div>
            <div class="reviewer-loc">📍 ${r.loc}</div>
          </div>
        </div>
      </div>`;
  }).join('');
}

/**
 * Render Instagram food photo gallery (emoji placeholders)
 */
function renderInsta() {
  const grid = document.getElementById('instaGrid');
  if (!grid) return;

  grid.innerHTML = INSTA_EMOJIS.map(e =>
    `<div class="insta-cell">${e}</div>`
  ).join('');
}
