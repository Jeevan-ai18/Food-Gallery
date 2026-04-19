/* ============================================================
   filters.js — Search & Tag Filtering for Menu Sections
   Food Gallery Restaurant Website
   ============================================================ */

/** Tracks active filter tag per section */
const activeFilters = {
  biryani:  'all',
  tandoori: 'all',
  shawarma: 'all',
  rolls:    'all'
};

/**
 * Called when a filter button is clicked
 * @param {HTMLElement} btn     - The clicked button element
 * @param {string}      section - Section key (e.g. 'biryani')
 * @param {string}      tag     - Tag to filter by ('all' | 'veg' | 'nonveg' | 'popular' | 'spicy')
 */
function filterTag(btn, section, tag) {
  // Update active state
  activeFilters[section] = tag;

  const filterBar = btn.closest('.filter-bar');
  if (filterBar) {
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  }
  btn.classList.add('active');

  // Get current search query for this section
  const searchInput = document.getElementById(section + 'Search');
  const query = searchInput ? searchInput.value.trim() : '';

  applyFilter(section, tag, query);
}

/**
 * Called on search input event
 * @param {string} section - Section key
 * @param {string} query   - Search string from input
 */
function filterCards(section, query) {
  applyFilter(section, activeFilters[section] || 'all', query.trim());
}

/**
 * Apply combined tag + search filter to a section's cards
 * @param {string} section - Section key
 * @param {string} tag     - Active tag filter
 * @param {string} query   - Search query (already trimmed)
 */
function applyFilter(section, tag, query) {
  const cards = document.querySelectorAll('#' + section + 'Grid .menu-card');
  const lowerQuery = query.toLowerCase();

  let visibleCount = 0;

  cards.forEach(card => {
    const tags       = card.dataset.tags  || '';
    const name       = card.dataset.name  || '';
    const tagMatch   = (tag === 'all') || tags.split(',').includes(tag);
    const nameMatch  = !lowerQuery || name.includes(lowerQuery);
    const isVisible  = tagMatch && nameMatch;

    card.style.display = isVisible ? '' : 'none';
    if (isVisible) visibleCount++;
  });

  // Show/hide empty state
  showEmptyState(section, visibleCount === 0);
}

/**
 * Display a "no results" message when filter returns nothing
 * @param {string}  section   - Section key
 * @param {boolean} isEmpty   - Whether to show the message
 */
function showEmptyState(section, isEmpty) {
  const grid = document.getElementById(section + 'Grid');
  if (!grid) return;

  let emptyEl = grid.parentElement.querySelector('.no-results');

  if (isEmpty) {
    if (!emptyEl) {
      emptyEl = document.createElement('div');
      emptyEl.className = 'no-results';
      emptyEl.style.cssText = `
        text-align: center;
        padding: 40px;
        color: var(--muted);
        font-size: 15px;
        grid-column: 1 / -1;
      `;
      emptyEl.innerHTML = '<span style="font-size:40px;display:block;margin-bottom:12px">🔍</span>No dishes found. Try a different search!';
      grid.after(emptyEl);
    }
    emptyEl.style.display = 'block';
  } else {
    if (emptyEl) emptyEl.style.display = 'none';
  }
}
