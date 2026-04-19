/* ============================================================
   cart.js — Shopping Cart Logic
   Food Gallery Restaurant Website
   ============================================================ */

/** @type {Object.<string, {price: number, emoji: string, qty: number}>} */
const cart = {};

/**
 * Add one unit of an item to the cart
 * @param {string} name  - Item name (used as key)
 * @param {number} price - Item price in ₹
 * @param {string} emoji - Display emoji
 */
function addToCart(name, price, emoji) {
  if (!cart[name]) {
    cart[name] = { price, emoji, qty: 0 };
  }
  cart[name].qty++;
  updateCartUI();
  animateCartFAB();
}

/**
 * Remove one unit of an item from the cart
 * @param {string} name - Item name
 */
function removeFromCart(name) {
  if (!cart[name]) return;
  cart[name].qty--;
  if (cart[name].qty <= 0) delete cart[name];
  updateCartUI();
}

/**
 * Re-render cart drawer contents and update FAB badge
 */
function updateCartUI() {
  const entries = Object.entries(cart);
  const totalCount = entries.reduce((acc, [, v]) => acc + v.qty, 0);
  const totalPrice = entries.reduce((acc, [, v]) => acc + v.qty * v.price, 0);

  // Update badge
  const countEl = document.getElementById('cart-count');
  if (countEl) {
    countEl.textContent = totalCount;
    countEl.style.display = totalCount > 0 ? 'flex' : 'none';
  }

  // Update total
  const totalEl = document.getElementById('cartTotal');
  if (totalEl) totalEl.textContent = '₹' + totalPrice;

  // Update items list
  const cartItemsEl = document.getElementById('cartItems');
  if (!cartItemsEl) return;

  if (entries.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="empty-cart">
        <span class="empty-cart-icon">🍽️</span>
        <p class="empty-cart-text">Your cart is empty.<br>Add something delicious!</p>
      </div>`;
    return;
  }

  cartItemsEl.innerHTML = entries.map(([name, v]) => `
    <div class="cart-item">
      <div class="cart-item-icon">${v.emoji}</div>
      <div class="cart-item-name">${name}</div>
      <div class="qty-ctrl">
        <button class="qty-btn"
                onclick="removeFromCart('${name.replace(/'/g, "\\'")}')">−</button>
        <span class="qty-num">${v.qty}</span>
        <button class="qty-btn"
                onclick="addToCart('${name.replace(/'/g, "\\'")}', ${v.price}, '${v.emoji}')">+</button>
      </div>
      <div class="cart-item-price">₹${v.qty * v.price}</div>
    </div>`
  ).join('');
}

/**
 * Open the cart drawer
 */
function openCart() {
  const drawer  = document.getElementById('cart-drawer');
  const overlay = document.getElementById('overlay');
  if (drawer)  drawer.classList.add('open');
  if (overlay) overlay.classList.add('show');
}

/**
 * Close the cart drawer
 */
function closeCart() {
  const drawer  = document.getElementById('cart-drawer');
  const overlay = document.getElementById('overlay');
  if (drawer)  drawer.classList.remove('open');
  if (overlay) overlay.classList.remove('show');
}

/**
 * Animate the floating cart button on item add
 */
function animateCartFAB() {
  const fab = document.getElementById('cart-fab');
  if (!fab) return;
  fab.classList.remove('fab-bounce');
  // Force reflow so the animation re-triggers
  void fab.offsetWidth;
  fab.classList.add('fab-bounce');
}

/**
 * Place order confirmation
 */
function checkout() {
  const entries = Object.entries(cart);
  if (entries.length === 0) {
    alert('🛒 Your cart is empty. Add some dishes first!');
    return;
  }
  alert('🎉 Order placed! We\'ll prepare your feast right away.\nEstimated time: 30 minutes!');
}

/**
 * Build WhatsApp order message and open link
 */
function whatsappOrder() {
  const entries = Object.entries(cart);
  if (entries.length === 0) {
    alert('🛒 Your cart is empty. Add some dishes first!');
    return;
  }

  const items    = entries.map(([n, v]) => `${n} x${v.qty}`).join(', ');
  const total    = document.getElementById('cartTotal')?.textContent || '₹0';
  const message  = encodeURIComponent(`Hi Food Gallery! 🔥\n\nI'd like to order:\n${items}\n\nTotal: ${total}\n\nPlease confirm my order.`);
  const phone    = '919876543210'; // Replace with actual WhatsApp number

  window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}
