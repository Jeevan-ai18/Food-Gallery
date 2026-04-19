# 🔥 Food Gallery — Restaurant Website

**Taste the Fire. Experience the Biryani.**

A premium, animated restaurant website for Food Gallery — a modern Indian restaurant specialising in Biryani, Tandoori, Shawarma, Rolls, and Chicken Specials.

---

## 📁 Project Structure

```
food-gallery/
│
├── index.html              ← Main HTML (structure & markup)
│
├── css/
│   ├── base.css            ← CSS variables, reset, typography, scroll-reveal utility
│   ├── layout.css          ← Nav, hero, sections, grids, cart drawer, footer
│   ├── components.css      ← Buttons, cards, badges, filter bar, spice meter, etc.
│   ├── animations.css      ← All @keyframes + animation classes
│   └── responsive.css      ← Breakpoints (mobile / tablet / desktop / large)
│
└── js/
    ├── data.js             ← All static data (menu, deals, reviews, leaderboard)
    ├── render.js           ← DOM rendering functions (menu cards, specials, etc.)
    ├── cart.js             ← Cart state & UI (add/remove, drawer, WhatsApp order)
    ├── filters.js          ← Search & tag filtering for menu sections
    ├── animations.js       ← Particles, scroll reveal, parallax, scroll spy
    └── main.js             ← App entry point — initialises everything on load
```

---

## 🚀 How to Run

**Zero dependencies. No build step required.**

1. Open `index.html` in any modern browser — that's it!
2. For best results, serve via a local server to avoid CORS issues with Google Fonts:

```bash
# Python (built-in)
python -m http.server 8000

# Node.js (npx)
npx serve .

# VS Code
# Install "Live Server" extension → right-click index.html → "Open with Live Server"
```

Then visit `http://localhost:8000`

---

## 🍛 Menu Sections

| Section | Items | Features |
|---------|-------|----------|
| Biryani | 9 items | Search, Veg/Non-Veg/Spicy/Popular filter, spice meter |
| Tandoori | 6 items | Flame-background, chef badges |
| Shawarma | 6 items | Animated spinning shawarma visual |
| Rolls | 5 items | Sliding card animations |
| Chicken Specials | 6 items | Spotlight radial-glow cards |

---

## ✨ Features

- **Dark luxury theme** — charcoal black + gold/fire orange
- **Animated hero** — floating particles, glow rings, parallax background
- **Live cart** — add/remove items, quantity controls, running total
- **WhatsApp order** — pre-filled message with cart items
- **Sticky category nav** — scroll-spy highlights active section
- **Search + filter** — real-time search and tag filtering on Biryani section
- **Scroll-reveal** — every card and section animates in on scroll
- **Auto-scrolling deals ticker** — seamless infinite loop
- **Popular leaderboard** — most ordered dishes ranked
- **Customer reviews grid**
- **Instagram gallery** — emoji food placeholders (swap for real images)
- **Fully responsive** — mobile (360px) → large desktop (1440px+)

---

## 🎨 Customisation

### Change Colours
Edit `css/base.css` → `:root` block:
```css
:root {
  --gold:  #D4A017;   /* Accent gold */
  --fire:  #FF6B2B;   /* Primary fire orange */
  --ember: #FF4500;   /* Deep ember */
  --dark:  #0A0A0A;   /* Page background */
}
```

### Update Menu Items
Edit `js/data.js` → `MENU` object. Each item accepts:
```js
{
  name:  'Item Name',
  price: 120,
  emoji: '🍛',
  spice: 3,          // 1–5 dots
  tags:  ['nonveg', 'popular'],  // veg | nonveg | popular | spicy
  badge: 'chef',     // 'chef' | 'popular' | 'new' | undefined
  desc:  'Short description'
}
```

### Update WhatsApp Number
Edit `js/cart.js` → `whatsappOrder()`:
```js
const phone = '919876543210'; // Replace with your number (no + or spaces)
```

### Replace Emoji Images
Replace emoji characters in `data.js` with `<img>` tags inside `render.js → renderCard()`.

---

## 📱 Browser Support

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Mobile Chrome/Safari | ✅ Full |

---

## 🛠️ Tech Stack

| Tech | Usage |
|------|-------|
| **HTML5** | Semantic structure, accessibility |
| **CSS3** | Custom properties, Grid, Flexbox, @keyframes |
| **Vanilla JS (ES6+)** | All interactivity — no frameworks |
| **Google Fonts** | Playfair Display + Inter |
| **IntersectionObserver API** | Scroll-triggered reveal |
| **CSS backdrop-filter** | Glassmorphism nav |

> No npm, no webpack, no React — just clean, fast, framework-free code.

---

© 2025 Food Gallery. Crafted with 🔥 and ❤️
