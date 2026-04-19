/* ============================================================
   data.js — All Static Data for Food Gallery
   Menu items, deals, specials, reviews, leaderboard, instagram
   ============================================================ */

const MENU = {
  biryani: [
    {
      name: 'Veg Biryani',
      price: 90,
      emoji: '🥦',
      spice: 1,
      tags: ['veg'],
      desc: 'Fragrant basmati with seasonal veggies & whole spices'
    },
    {
      name: 'Paneer Biryani',
      price: 140,
      emoji: '🧀',
      spice: 2,
      tags: ['veg', 'popular'],
      badge: 'popular',
      desc: 'Creamy paneer cubes layered in saffron rice'
    },
    {
      name: 'Mushroom Biryani',
      price: 130,
      emoji: '🍄',
      spice: 2,
      tags: ['veg'],
      desc: 'Earthy mushrooms slow-cooked in dum style'
    },
    {
      name: 'Hyderabadi Biryani',
      price: 120,
      emoji: '🍛',
      spice: 3,
      tags: ['nonveg', 'popular'],
      badge: 'chef',
      desc: 'The original dum biryani. A culinary icon'
    },
    {
      name: 'Chicken Tikka Special',
      price: 150,
      emoji: '🍗',
      spice: 3,
      tags: ['nonveg', 'popular', 'spicy'],
      badge: 'chef',
      desc: 'Grilled tikka pieces layered in aromatic rice'
    },
    {
      name: 'Naughty Biryani',
      price: 110,
      emoji: '🌶️',
      spice: 4,
      tags: ['nonveg', 'spicy'],
      desc: 'Extra fiery. Not for the faint-hearted'
    },
    {
      name: 'Guntur Biryani',
      price: 120,
      emoji: '🔥',
      spice: 5,
      tags: ['nonveg', 'spicy'],
      badge: 'popular',
      desc: 'Guntur chilli heat meets aromatic basmati'
    },
    {
      name: 'Lalli Pop Biryani',
      price: 160,
      emoji: '🍢',
      spice: 3,
      tags: ['nonveg'],
      badge: 'new',
      desc: 'Tender lollipop chicken on a bed of fragrant rice'
    },
    {
      name: 'Leg Piece Biryani',
      price: 170,
      emoji: '🍖',
      spice: 3,
      tags: ['nonveg', 'popular'],
      badge: 'chef',
      desc: 'Juicy full leg piece slow-cooked to perfection'
    }
  ],

  tandoori: [
    {
      name: 'Tandoori Chicken Half',
      price: 200,
      emoji: '🍗',
      spice: 3,
      tags: ['nonveg'],
      desc: 'Classic clay oven chicken, half portion'
    },
    {
      name: 'Tandoori Chicken Full',
      price: 400,
      emoji: '🍗',
      spice: 3,
      tags: ['nonveg', 'popular'],
      badge: 'popular',
      desc: 'Full bird, charred beautifully in the tandoor'
    },
    {
      name: 'Tandoori Kabab',
      price: 170,
      emoji: '🍢',
      spice: 4,
      tags: ['nonveg', 'spicy'],
      badge: 'chef',
      desc: 'Minced chicken kababs with fresh herbs'
    },
    {
      name: 'Alpha Chicken 30g',
      price: 120,
      emoji: '🍖',
      spice: 2,
      tags: ['nonveg'],
      desc: '30g portion of our signature alpha chicken'
    },
    {
      name: 'Alpha Chicken 60g',
      price: 200,
      emoji: '🍖',
      spice: 2,
      tags: ['nonveg', 'popular'],
      desc: '60g hearty serving of alpha chicken'
    },
    {
      name: 'Alpha Chicken 120g',
      price: 400,
      emoji: '🍖',
      spice: 2,
      tags: ['nonveg'],
      badge: 'chef',
      desc: 'Full 120g feast — our largest serving'
    }
  ],

  shawarma: [
    {
      name: 'Regular Shawarma',
      price: 70,
      emoji: '🥙',
      spice: 2,
      tags: ['nonveg'],
      desc: 'Classic wrap with garlic sauce & veggies'
    },
    {
      name: 'Jambo Shawarma',
      price: 100,
      emoji: '🥙',
      spice: 3,
      tags: ['nonveg', 'popular'],
      badge: 'popular',
      desc: 'Bigger wrap, more meat, more love'
    },
    {
      name: 'Special Shawarma',
      price: 150,
      emoji: '🥙',
      spice: 4,
      tags: ['nonveg', 'spicy'],
      badge: 'chef',
      desc: 'Extra filling with special house sauce'
    },
    {
      name: 'Plate Shawarma Regular',
      price: 120,
      emoji: '🍽️',
      spice: 2,
      tags: ['nonveg'],
      desc: 'Shawarma platter with rice & sides'
    },
    {
      name: 'Jambo Plate',
      price: 150,
      emoji: '🍽️',
      spice: 3,
      tags: ['nonveg'],
      badge: 'popular',
      desc: 'Jumbo platter — a full meal'
    },
    {
      name: 'Special Plate',
      price: 180,
      emoji: '🍽️',
      spice: 4,
      tags: ['nonveg', 'popular'],
      badge: 'chef',
      desc: 'Premium platter with everything'
    }
  ],

  rolls: [
    {
      name: 'Egg Roll',
      price: 60,
      emoji: '🥚',
      spice: 2,
      tags: ['nonveg'],
      desc: 'Classic egg roll with mint chutney'
    },
    {
      name: 'Double Egg Roll',
      price: 90,
      emoji: '🍳',
      spice: 2,
      tags: ['nonveg'],
      desc: 'Double the eggs, double the joy'
    },
    {
      name: 'Chicken Spicy Roll',
      price: 110,
      emoji: '🌶️',
      spice: 4,
      tags: ['nonveg', 'spicy'],
      badge: 'popular',
      desc: 'Fiery chicken strips in a crispy roll'
    },
    {
      name: 'Chicken Tikka Roll',
      price: 120,
      emoji: '🍗',
      spice: 3,
      tags: ['nonveg', 'popular'],
      badge: 'chef',
      desc: 'Grilled tikka wrapped in soft paratha'
    },
    {
      name: 'Chicken Kati Roll',
      price: 130,
      emoji: '🌯',
      spice: 3,
      tags: ['nonveg'],
      badge: 'popular',
      desc: 'Street-style kati roll with onions & sauce'
    }
  ]
};

const SPECIALS = [
  { name: 'Chicken Masala',     emoji: '🍛', sub: "Chef's Signature",  price: 180 },
  { name: 'Chicken Hyderabadi', emoji: '🥘', sub: 'Old City Recipe',   price: 200 },
  { name: 'Chicken Kolhapuri',  emoji: '🔥', sub: 'Fiery & Bold',      price: 190 },
  { name: 'Chicken Punjabi',    emoji: '🍲', sub: 'Rich & Creamy',     price: 185 },
  { name: 'Chicken Afghani',    emoji: '✨', sub: 'Mild & Aromatic',   price: 195 },
  { name: 'Chicken Mughlai',    emoji: '👑', sub: 'Royal Favourite',   price: 210 }
];

const DEALS = [
  { name: 'Biryani Combo',    badge: '20% OFF',       price: '₹120', old: '₹150' },
  { name: 'Tandoori Feast',   badge: 'FREE RAITA',    price: '₹200', old: '₹230' },
  { name: 'Shawarma + Drink', badge: 'COMBO',         price: '₹130', old: '₹160' },
  { name: 'Family Biryani',   badge: '25% OFF',       price: '₹450', old: '₹600' },
  { name: 'Rolls Duo Pack',   badge: 'BUY 2 GET 1',   price: '₹200', old: '₹260' }
];

const LEADERBOARD = [
  { rank: 1, name: 'Hyderabadi Biryani',    emoji: '🍛', orders: '2.4k orders this month', price: '₹120' },
  { rank: 2, name: 'Special Shawarma',      emoji: '🥙', orders: '1.8k orders this month', price: '₹150' },
  { rank: 3, name: 'Tandoori Chicken Full', emoji: '🍗', orders: '1.2k orders this month', price: '₹400' },
  { rank: 4, name: 'Leg Piece Biryani',     emoji: '🍖', orders: '980 orders this month',  price: '₹170' },
  { rank: 5, name: 'Chicken Tikka Roll',    emoji: '🌯', orders: '850 orders this month',  price: '₹120' }
];

const REVIEWS = [
  {
    text: "The Hyderabadi Biryani is absolutely divine. I've tried biryani across India, but this one hits different — layers of flavour in every bite.",
    rating: 5,
    name: 'Priya K.',
    loc: 'Mumbai'
  },
  {
    text: 'Tandoori chicken was perfectly charred on the outside and incredibly juicy inside. The family platter was gone in minutes!',
    rating: 5,
    name: 'Rahul M.',
    loc: 'Pune'
  },
  {
    text: "Best shawarma I've had outside of the Middle East. The special plate is unbeatable value. Will be back every week!",
    rating: 5,
    name: 'Aisha S.',
    loc: 'Hyderabad'
  },
  {
    text: "Guntur Biryani is real deal spice lovers' heaven. The rice was perfectly cooked, each grain separate. 10/10!",
    rating: 4,
    name: 'Kiran R.',
    loc: 'Bangalore'
  },
  {
    text: 'Ordered the Chicken Tikka Roll and Kati Roll — both were excellent. Fast delivery, hot food, great packaging.',
    rating: 5,
    name: 'Sneha P.',
    loc: 'Chennai'
  },
  {
    text: 'Lalli Pop Biryani is a revelation. Never seen this combination done so well. Must-try!',
    rating: 5,
    name: 'Ahmed K.',
    loc: 'Hyderabad'
  }
];

const INSTA_EMOJIS = ['🍛', '🍗', '🥙', '🔥', '🍖', '🌯', '🍢', '🧀', '🌶️', '🍽️', '🥘', '🍲'];
