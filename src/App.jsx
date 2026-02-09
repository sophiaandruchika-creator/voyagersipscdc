import React, { useState, useEffect } from 'react';

// ==========================================
// 1. ICONS
// ==========================================
const IconWrapper = ({
  children,
  size = 24,
  className = '',
  strokeWidth = 2,
  onClick,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    onClick={onClick}
  >
    {children}
  </svg>
);

const Home = (props) => (
  <IconWrapper {...props}>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </IconWrapper>
);
const Coffee = (props) => (
  <IconWrapper {...props}>
    <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
    <line x1="6" x2="6" y1="2" y2="4" />
    <line x1="10" x2="10" y1="2" y2="4" />
    <line x1="14" x2="14" y1="2" y2="4" />
  </IconWrapper>
);
const Wallet = (props) => (
  <IconWrapper {...props}>
    <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4" />
    <path d="M4 6v12c0 1.1.9 2 2 2h14v-4" />
    <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z" />
  </IconWrapper>
);
const Users = (props) => (
  <IconWrapper {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </IconWrapper>
);
const MapPin = (props) => (
  <IconWrapper {...props}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </IconWrapper>
);
const Bell = (props) => (
  <IconWrapper {...props}>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </IconWrapper>
);
const Star = (props) => (
  <IconWrapper {...props}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </IconWrapper>
);
const Calendar = (props) => (
  <IconWrapper {...props}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </IconWrapper>
);
const ScrollText = (props) => (
  <IconWrapper {...props}>
    <path d="M8 21h12a2 2 0 0 0 2-2v-2a10 10 0 0 0-10-10 10 10 0 0 0-10 10v2a2 2 0 0 0 2 2h2" />
    <path d="M8 21a5 5 0 0 0 5-5V2a2 2 0 0 0-4 0v14a1 1 0 0 1-1 1" />
  </IconWrapper>
);
const ChevronDown = (props) => (
  <IconWrapper {...props}>
    <path d="m6 9 6 6 6-6" />
  </IconWrapper>
);
const Leaf = (props) => (
  <IconWrapper {...props}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </IconWrapper>
);
const CheckCircle = (props) => (
  <IconWrapper {...props}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </IconWrapper>
);
const Heart = (props) => (
  <IconWrapper {...props}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </IconWrapper>
);
const X = (props) => (
  <IconWrapper {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </IconWrapper>
);
const Clock = (props) => (
  <IconWrapper {...props}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </IconWrapper>
);
const ArrowLeft = (props) => (
  <IconWrapper {...props}>
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </IconWrapper>
);
const ShoppingBag = (props) => (
  <IconWrapper {...props}>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </IconWrapper>
);
const Gift = (props) => (
  <IconWrapper {...props}>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M12 8v13" />
    <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
    <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.9 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
  </IconWrapper>
);
const Palette = (props) => (
  <IconWrapper {...props}>
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
  </IconWrapper>
);
const ArrowRight = (props) => (
  <IconWrapper {...props}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </IconWrapper>
);
const ThumbsUp = (props) => (
  <IconWrapper {...props}>
    <path d="M7 10v12" />
    <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z" />
  </IconWrapper>
);
const Trophy = (props) => (
  <IconWrapper {...props}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </IconWrapper>
);

// ==========================================
// 2. DATA
// ==========================================

const ART_PIECES = [
  {
    id: 1,
    title: 'The Winds of Change',
    artist: 'Annie C. (Homestead High)',
    material:
      'Pulped egg cartons and reclaimed wood shavings',
    cause:
      "Inspiration for the 'Wildberry Bloom Matcha Latte'. Proceeds support The Nature Conservancy.",
    image:
      'https://images.stockcake.com/public/8/2/b/82ba77f8-8311-4297-b07c-aba9d74eae96_large/eco-friendly-art-collage-stockcake.jpg',
    color: 'bg-amber-50',
  },
  {
    id: 2,
    title: 'The Uncaged Bloom',
    artist: 'Uqba K. (De Anza College)',
    material: 'Dried leaves, eco-friendly paints, and dehydrated flowers',
    cause: 'Proceeds support World Wildlife Fund.',
    image:
      'https://cdn.shopify.com/s/files/1/0066/2601/7316/files/Sustainable-Art-Examples_b251e61f-96f3-48cf-9893-25d8659e072b_480x480.jpg?v=1693124531',
    color: 'bg-amber-100',
  },
  {
    id: 3,
    title: 'Blooms of Resilience',
    artist: 'Adhya T. (De Anza College)',
    material: 'Scraps of fabric and upcycled plastic',
    cause: 'Proceeds support Planet Aid.',
    image:
      'https://cdn.shopify.com/s/files/1/0066/2601/7316/files/Sustainable-Artwork-Dubai_480x480.jpg?v=1720089956',
    color: 'bg-blue-50',
  },
  {
    id: 4,
    title: 'Frida Kahlo of the Anthropocene',
    artist: 'Sichiel M. (Local Artist)',
    material: 'Upcycled broken plastic buttons and discarded costume jewelry',
    cause: 'Proceeds support Billy DeFrank LGBTQ+ Center.',
    image:
      'https://i.pinimg.com/originals/5b/ce/0a/5bce0a4c6ebbfc22cbc50877c710d01f.jpg',
    color: 'bg-orange-50',
  },
];

const MENU_ITEMS = [
  {
    category: 'Bright Sourcing: Local Legend',
    isSpotlight: true,
    items: [
      {
        id: 99,
        name: 'The Mushroom Melt',
        price: 12.0,
        desc: 'Feb Spotlight: Sourced from The Midwife and The Baker. Tap for sourcing info.',
        type: 'pantry',
        tag: '+5 Points',
        img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnQFbhsvYcwVy5eyPpspuPiZcNuJ6PQ244ZA&s',
        details:
          'Melted Havarti, locally-sourced roasted mushrooms from Global Mushrooms LLC, caramelized onions, and thyme on fresh sourdough from The Midwife and The Baker. Served with side salad.',
      },
    ],
  },
  {
    category: 'Seasonal Specials',
    items: [
      {
        id: 98,
        name: 'Wildberry Bloom Matcha Latte',
        price: 6.5,
        desc: 'Art Winner LTO! Matcha, hibiscus-rose, blackberry, oat milk.',
        tag: 'Art Inspired',
        img: 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?auto=format&fit=crop&w=800&q=80',
        details:
          "Inspired by the 'Flowers in the Wind' piece. A layered masterpiece featuring a tart blackberry base, creamy oat milk, and a rose-infused matcha latte.",
      },
      {
        id: 1,
        name: 'The Americola',
        price: 6.8,
        desc: 'Espresso, cola, vanilla, cherry. 15% goes to Special Olympics NorCal!',
        tag: 'Best Seller',
        details:
          'A fizzy, refreshing espresso soda. Double shot of espresso over ice, craft cola, vanilla bean, and a hint of cherry.',
      },
      {
        id: 101,
        name: 'Canuck-Cola',
        price: 7.25,
        desc: 'Cold brew concentrate, mulling spices, maple syrup, sparkling water.',
        details:
          'Canada shines! Fizzy cold brew with warming mulling spices and real Canadian Maple syrup.',
      },
    ],
  },
  {
    category: 'Destination Drinks',
    items: [
      {
        id: 102,
        name: 'The Tokyo',
        price: 6.5,
        desc: 'Creamy matcha, cherry blossom syrup, oat milk.',
        details:
          'Inspired by Hanami season. High grade matcha whisked with house-made sakura syrup.',
      },
      {
        id: 103,
        name: 'The Manila',
        price: 6.5,
        desc: 'Ube (purple yam), coconut milk, espresso.',
        details:
          'A vibrant purple drink! Sweet, earthy ube paired with creamy coconut and a kick of espresso.',
      },
    ],
  },
  {
    category: 'Pastries & Toast',
    items: [
      {
        id: 201,
        name: 'Pistachio Rose Cake',
        price: 6.0,
        desc: 'Gluten-free almond cake with rose water glaze.',
        details:
          'Moist, nutty, and floral. Made with real pistachio meal and a delicate rose glaze. (GF)',
      },
      {
        id: 202,
        name: 'Blueberry Scone',
        price: 5.0,
        desc: 'Classic buttery scone bursting with fresh berries.',
        details:
          'Baked fresh daily. Crisp edges, soft center, loaded with organic blueberries.',
      },
      {
        id: 203,
        name: 'Avocado Toast',
        price: 10.0,
        desc: 'Sourdough, smashed avo, chili flakes, radish.',
        details:
          'The California classic. Thick slice of toasted sourdough, generous avocado mash, watermelon radish, and microgreens.',
      },
    ],
  },
];

// REWARDS TIERS
const TIER_BENEFITS = [
  {
    threshold: 20,
    name: 'Bronze: Free Drink Credit ($6)',
    Icon: Coffee,
    tier: 'bronze',
  },
  {
    threshold: 40,
    name: 'Silver: Free Pastry + 2x Pts',
    Icon: Gift,
    tier: 'silver',
  },
  {
    threshold: 60,
    name: 'Gold: 10% Off & Zero Waste Hero',
    Icon: Star,
    tier: 'gold',
  },
];

const EVENTS = [
  {
    id: 3,
    title: 'Art of Impact Gallery',
    date: 'April 2026 - Rotating',
    loc: 'Voyager Wall',
    desc: 'Featuring local art from De Anza College & High School students. Vote for your favorite!',
    tag: 'Coming Soon',
    type: 'art',
  },
  {
    id: 1,
    title: 'Coffee & Karaoke Night',
    date: 'Starts Mar 2026 - Monthly Sat',
    loc: 'Voyager Cupertino',
    desc: 'Sing your heart out and voyage away! Community karaoke with CSR talks. Raffles & donations for nonprofit Black Vision Collective, supporting marginalized communities!',
    tag: 'New Initiative',
  },
  {
    id: 2,
    title: 'Special Olympics Norcal x Voyager',
    date: 'March 21st 8:00AM',
    loc: 'Santa Clara University',
    desc: 'Fundraiser run and coffee tasting.',
  },
];

const PAST_NOTIFICATIONS = [
  {
    id: 1,
    title: 'Local Legend Bonus',
    msg: 'You earned 5pts buying the Honey Lavender Latte!',
    time: '2 days ago',
    type: 'points',
  },
  {
    id: 2,
    title: 'Zero Waste Hero',
    msg: 'You saved 1 cup this week.',
    time: 'Last Week',
    type: 'eco',
  },
  {
    id: 3,
    title: 'Welcome to SIP',
    msg: 'Start earning 1 pt per cup!',
    time: 'Dec 1',
    type: 'tier',
  },
];

// --- SUB-COMPONENTS ---

const NotificationToast = ({ activeToast, setActiveToast }) =>
  activeToast && (
    <div className="absolute top-0 left-0 w-full z-50 px-4 pt-4">
      <div className="bg-white/95 backdrop-blur-sm border-l-4 border-teal-400 rounded-lg shadow-xl p-4 flex items-start animate-in slide-in-from-top-2 duration-500">
        <div
          className={`p-2 rounded-full mr-3 shrink-0 ${
            activeToast.type === 'eco'
              ? 'bg-green-100 text-green-600'
              : activeToast.type === 'reward'
              ? 'bg-purple-100 text-purple-600'
              : activeToast.type === 'tier'
              ? 'bg-yellow-100 text-yellow-600'
              : 'bg-teal-100 text-teal-600'
          }`}
        >
          {activeToast.type === 'eco' ? (
            <Leaf size={20} />
          ) : activeToast.type === 'reward' ? (
            <Gift size={20} />
          ) : activeToast.type === 'tier' ? (
            <Star size={20} />
          ) : (
            <CheckCircle size={20} />
          )}
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-gray-800 text-sm">
            {activeToast.title}
          </h4>
          <p className="text-xs text-gray-600 mt-1">{activeToast.msg}</p>
        </div>
        <button
          onClick={() => setActiveToast(null)}
          className="text-gray-400 hover:text-gray-600 ml-2"
        >
          ×
        </button>
      </div>
    </div>
  );

const NotificationOverlay = ({
  notificationOpen,
  setNotificationOpen,
  notifications,
}) => (
  <div
    className={`absolute inset-0 z-[70] transition-transform duration-300 flex justify-end ${
      notificationOpen ? 'translate-x-0' : 'translate-x-full'
    }`}
  >
    <div
      className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-[2.5rem]"
      onClick={() => setNotificationOpen(false)}
    ></div>
    <div className="relative h-full w-3/4 bg-white shadow-2xl p-6 overflow-y-auto rounded-r-[2.5rem]">
      <div className="flex justify-between items-center mb-6 pt-8">
        <h2 className="text-xl font-black text-gray-800 uppercase tracking-wide">
          Activity Log
        </h2>
        <button
          onClick={() => setNotificationOpen(false)}
          className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"
        >
          <X size={20} className="text-gray-600" />
        </button>
      </div>
      <div className="space-y-4 pb-20">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            className="p-4 bg-gray-50 rounded-2xl border border-gray-100 relative"
          >
            <div className="absolute top-4 right-4 text-[10px] font-bold text-gray-400 flex items-center gap-1">
              <Clock size={10} /> {notif.time}
            </div>
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                notif.type === 'eco'
                  ? 'bg-green-100 text-green-600'
                  : notif.type === 'points'
                  ? 'bg-yellow-100 text-yellow-600'
                  : notif.type === 'reward'
                  ? 'bg-purple-100 text-purple-600'
                  : notif.type === 'tier'
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {notif.type === 'eco' ? (
                <Leaf size={16} />
              ) : notif.type === 'points' ? (
                <Star size={16} />
              ) : notif.type === 'reward' ? (
                <Gift size={16} />
              ) : notif.type === 'tier' ? (
                <Star size={16} />
              ) : (
                <Bell size={16} />
              )}
            </div>
            <h3 className="font-bold text-gray-800 text-sm">{notif.title}</h3>
            <p className="text-xs text-gray-600 mt-1 leading-relaxed">
              {notif.msg}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const LevelUpModal = ({ showLevelUpModal, setShowLevelUpModal }) =>
  showLevelUpModal && (
    <div className="absolute inset-0 z-[90] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-md rounded-[2.5rem]"
        onClick={() => setShowLevelUpModal(null)}
      ></div>
      <div className="bg-white w-full max-w-sm rounded-3xl p-8 relative shadow-2xl animate-in zoom-in-95 duration-500 text-center border-4 border-yellow-400">
        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-yellow-400 p-4 rounded-full border-4 border-white shadow-lg text-white">
          <Trophy size={48} />
        </div>
        <h2 className="text-2xl font-black text-gray-900 mt-8 mb-2 uppercase tracking-wide">
          Congratulations!
        </h2>
        <p className="text-sm text-gray-500 font-bold mb-4">
          You've reached {showLevelUpModal.toUpperCase()} Status
        </p>

        <button
          onClick={() => setShowLevelUpModal(null)}
          className="w-full bg-black text-white py-3 rounded-xl font-bold shadow-lg active:scale-95 transition-transform"
        >
          Awesome!
        </button>
      </div>
    </div>
  );

const SubmissionModal = ({ submissionOpen, setSubmissionOpen }) =>
  submissionOpen && (
    <div className="absolute inset-0 z-[90] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-md rounded-[2.5rem]"
        onClick={() => setSubmissionOpen(false)}
      ></div>
      <div className="bg-white w-full max-w-sm rounded-3xl p-6 relative shadow-2xl animate-in zoom-in-95 duration-300 max-h-[85%] overflow-y-auto no-scrollbar">
        <button
          onClick={() => setSubmissionOpen(false)}
          className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 z-10"
        >
          <X size={20} className="text-gray-600" />
        </button>

        <div className="text-center mb-6">
          <span className="text-[10px] font-black uppercase tracking-widest text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
            Call for Artists
          </span>
          <h2 className="text-2xl font-black text-gray-900 mt-2">
            Art of Impact
          </h2>
          <p className="text-xs text-gray-500 font-bold mt-1">
            Submission Guidelines
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <h4 className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Users size={16} className="text-teal-500" /> Who Can Enter?
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Open to all <b>De Anza College</b> and <b>local High School</b>{' '}
              students.
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <h4 className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Leaf size={16} className="text-green-500" /> Requirements
            </h4>
            <ul className="text-xs text-gray-600 space-y-2 list-disc pl-4">
              <li>
                Must incorporate <b>sustainable/recycled materials</b> (e.g.,
                spent coffee grounds, reclaimed plastic, cardboard).
              </li>
              <li>
                Theme must address environmental sustainability or social
                impact.
              </li>
              <li>Piece must be wall-mountable (max 24x36").</li>
            </ul>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <h4 className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Trophy size={16} className="text-yellow-500" /> Recognition
            </h4>
            <ul className="text-xs text-gray-600 space-y-2 list-disc pl-4">
              <li>Featured in Voyager's rotating gallery for 6 months.</li>
              <li>
                Winning artist inspires a seasonal limited-time offer (LTO)
                drink (like the <i>Golden Hour Latte</i>).
              </li>
              <li>
                100% of donations via QR code go to your chosen nonprofit.
              </li>
            </ul>
          </div>
        </div>

        <button className="w-full bg-teal-600 text-white py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-transform mt-6 flex items-center justify-center gap-2">
          <ScrollText size={18} /> Download Packet (PDF)
        </button>
      </div>
    </div>
  );

const ItemDetailModal = ({
  selectedItem,
  setSelectedItem,
  handleAddToOrder,
}) => {
  if (!selectedItem) return null;

  // Determine points: 5 for Legend (ID 99), 1 for others
  const pointsValue = selectedItem.id === 99 ? 5 : 1;

  return (
    <div className="absolute inset-0 z-[60] bg-white flex flex-col animate-in slide-in-from-bottom-10 duration-300 rounded-[2.5rem] overflow-hidden">
      <div
        className={`h-72 w-full relative ${
          selectedItem.id === 99 ? 'bg-yellow-100' : 'bg-gray-100'
        }`}
      >
        <button
          onClick={() => setSelectedItem(null)}
          className="absolute top-14 left-6 p-3 bg-white/80 backdrop-blur-md rounded-full shadow-md hover:bg-white transition-colors z-20"
        >
          <ArrowLeft size={24} className="text-gray-900" />
        </button>
        <div className="w-full h-full flex items-center justify-center">
          {selectedItem.id === 99 ? (
            <ScrollText size={100} className="text-yellow-600 opacity-50" />
          ) : (
            <Coffee size={100} className="text-gray-400 opacity-50" />
          )}
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto pb-32 no-scrollbar">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-3xl font-black text-gray-900 leading-tight w-3/4">
            {selectedItem.name}
          </h2>
          <span className="text-2xl font-bold text-teal-600">
            ${selectedItem.price.toFixed(2)}
          </span>
        </div>

        {selectedItem.tag && (
          <span
            className={`inline-block mb-6 text-xs font-bold px-3 py-1 rounded-full ${
              selectedItem.id === 99
                ? 'bg-yellow-200 text-yellow-800'
                : 'bg-pink-100 text-pink-600'
            }`}
          >
            {selectedItem.tag}
          </span>
        )}

        <p className="text-gray-600 leading-relaxed mb-8 text-sm font-medium">
          {selectedItem.details || selectedItem.desc}
        </p>

        {selectedItem.id === 99 && (
          <div className="bg-yellow-50 border border-yellow-200 p-5 rounded-2xl mb-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <ScrollText size={18} className="text-yellow-700" />
              <h4 className="text-sm font-black text-gray-800 uppercase tracking-wide">
                Digital Pantry: Sourcing
              </h4>
            </div>
            <div className="space-y-4 pl-3 border-l-2 border-yellow-300 ml-1">
              <div>
                <p className="text-sm font-bold text-gray-800">🍄 Mushrooms</p>
                <p className="text-xs text-gray-600 font-medium">
                  Global Mushrooms LLC, Gilroy, CA.
                </p>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">🍞 Bread</p>
                <p className="text-xs text-gray-600 font-medium">
                  The Midwife and The Baker, Mountain View, CA.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 w-full p-6 border-t border-gray-100 bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <button
          onClick={() => handleAddToOrder(selectedItem)}
          className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <ShoppingBag size={20} />
          Add to Order • +{pointsValue} pts
        </button>
      </div>
    </div>
  );
};

const GalleryModal = ({
  galleryOpen,
  setGalleryOpen,
  currentArtIndex,
  nextArt,
  handleVote,
  handleDonate,
  handlePurchaseArt,
}) => {
  const art = ART_PIECES[currentArtIndex];
  return (
    galleryOpen && (
      <div className="absolute inset-0 z-[80] flex items-center justify-center p-4">
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-[2.5rem]"
          onClick={() => setGalleryOpen(false)}
        ></div>
        <div className="bg-white w-full max-w-sm rounded-3xl p-6 relative shadow-2xl animate-in zoom-in-95 duration-300 max-h-[90%] overflow-y-auto no-scrollbar">
          <button
            onClick={() => setGalleryOpen(false)}
            className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 z-10"
          >
            <X size={20} className="text-gray-600" />
          </button>

          <div className="text-center mb-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-teal-600 bg-teal-50 px-3 py-1 rounded-full">
              Art of Impact
            </span>
          </div>

          <div className="relative h-64 rounded-xl mb-6 overflow-hidden shadow-md group">
            <img
              src={art.image}
              alt={art.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
              <h2 className="text-xl font-black text-white">{art.title}</h2>
              <p className="text-xs text-gray-200 font-bold">{art.artist}</p>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex gap-3 items-start">
              <div className={`p-2 rounded-full ${art.color}`}>
                <Coffee size={16} className="text-gray-700" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-800 uppercase">
                  Material
                </h4>
                <p className="text-xs text-gray-600">{art.material}</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="bg-green-100 p-2 rounded-full">
                <Heart size={16} className="text-green-700" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-800 uppercase">
                  Cause
                </h4>
                <p className="text-xs text-gray-600">{art.cause}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={handleVote}
              className="w-full bg-teal-100 text-teal-700 py-2 rounded-xl font-bold text-xs hover:bg-teal-200 transition-colors flex items-center justify-center gap-1"
            >
              <Star size={14} /> Vote for this Piece (+2 pts)
            </button>
            <div className="flex gap-2">
              <button
                onClick={nextArt}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold text-xs hover:bg-gray-200 transition-colors flex items-center justify-center gap-1"
              >
                Next Piece <ArrowRight size={14} />
              </button>
              <button
                onClick={handleDonate}
                className="flex-1 bg-black text-white py-3 rounded-xl font-bold text-xs shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
              >
                <Gift size={14} /> Donate $5
              </button>
            </div>
            <button
              onClick={handlePurchaseArt}
              className="w-full bg-teal-600 text-white py-3 rounded-xl font-bold text-xs shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <ShoppingBag size={14} /> Purchase Print ($25)
            </button>
            <p className="text-[11px] text-gray-400 text-center mt-2">
              Winning artist inspires the next Seasonal Drink!
            </p>
          </div>
        </div>
      </div>
    )
  );
};

// --- SCREEN COMPONENTS ---

const SipHomeScreen = ({
  points,
  sipCups,
  handleCupClick,
  currentTier,
  nextTierDetails,
  getLeaderboard,
  setSelectedItem,
}) => {
  // Calculate dashboard state
  const isGold = points >= 60;
  const progressPercent = isGold
    ? 100
    : ((points - nextTierDetails.currentStart) /
        (nextTierDetails.next - nextTierDetails.currentStart)) *
      100;

  return (
    <div className="pb-24 px-6 pt-4 relative">
      {/* HEADER CARD */}
      <div className="w-full mb-6">
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl p-5 border border-yellow-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 p-3 opacity-10">
            <Star size={80} className="text-yellow-500" />
          </div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-yellow-700 bg-yellow-200/50 px-2 py-1 rounded-full">
                February Legend
              </span>
              <span className="text-[10px] font-bold text-white bg-teal-500 px-2 py-1 rounded-full">
                +5 POINTS
              </span>
            </div>
            <h2 className="text-2xl font-black text-gray-800 mb-1">
              The Mushroom Melt
            </h2>
            <p className="text-sm text-gray-600 font-medium mb-3">
              Sourced from{' '}
              <span className="text-teal-600 font-bold underline">
                The Midwife and The Baker
              </span>
              .
            </p>
            <button
              onClick={() => setSelectedItem(MENU_ITEMS[0].items[0])}
              className="bg-teal-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm"
            >
              View Story
            </button>
          </div>
        </div>
      </div>

      {/* SIP MEMBERSHIP CARD */}
      <div className="w-full mb-6">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden relative">
          {/* Card Header - UPDATED TO DEEP BLUE/BLACK */}
          <div className="p-6 bg-gradient-to-r from-teal-500 to-blue-500 text-white flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold tracking-wide">VOYAGER SIP</h2>
              <p className="text-[10px] text-blue-200 uppercase tracking-widest">
                Sustainability Incentivization Participation
              </p>
            </div>
            <div className="text-right">
              <span className="block text-2xl font-black leading-none">
                {points}
              </span>
              <span className="text-[10px] text-blue-200 uppercase">
                Lifetime Pts
              </span>
            </div>
          </div>

          <div className="p-6 flex flex-col items-center relative">
            {/* PROGRESS RING */}
            <button
              onClick={handleCupClick}
              className="relative w-48 h-48 flex items-center justify-center mb-6 active:scale-95 transition-transform cursor-pointer group"
            >
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-full border-[12px] border-gray-100"></div>

              {/* SVG Progress - Dynamic based on tier progress */}
              <svg className="w-full h-full transform -rotate-90 absolute top-0 left-0 pointer-events-none">
                <circle
                  cx="96"
                  cy="96"
                  r="84"
                  stroke={isGold ? '#facc15' : '#14b8a6'}
                  strokeWidth="12"
                  fill="transparent"
                  strokeDasharray={527}
                  strokeDashoffset={527 - 527 * (progressPercent / 100)}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>

              {/* Center Content */}
              <div className="absolute flex flex-col items-center pointer-events-none text-center px-4">
                {isGold ? (
                  <>
                    <Trophy
                      size={32}
                      className="text-yellow-500 mb-1 animate-bounce"
                    />
                    <span className="text-sm font-black text-gray-800 uppercase leading-tight">
                      GOLD
                      <br />
                      STATUS
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 mt-1">
                      Tap to add pts
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-3xl font-black text-gray-800 tracking-tight">
                      {points}
                      <span className="text-lg text-gray-300">
                        /{nextTierDetails.next}
                      </span>
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                      to {nextTierDetails.name}
                    </span>
                    <span className="text-[9px] font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded-full mt-2">
                      Tap Cup (+2)
                    </span>
                  </>
                )}
              </div>
            </button>

            {/* LEADERBOARD PREVIEW */}
            <div className="w-full bg-gray-50 rounded-xl p-4 border border-gray-200">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-black text-gray-800 uppercase flex items-center gap-1">
                  <Users size={12} /> Live Rankings
                </span>
                <span className="text-[10px] font-bold text-teal-600">
                  You are #{getLeaderboard().find((u) => u.isUser)?.rank}
                </span>
              </div>
              <div className="space-y-2">
                {getLeaderboard()
                  .slice(0, 3)
                  .map((u, i) => (
                    <div key={i} className="flex justify-between text-xs">
                      <span className="text-gray-500">
                        {i + 1}. {u.name}
                      </span>
                      <span className="font-bold text-gray-800">
                        {u.points} pts
                      </span>
                    </div>
                  ))}
                <div className="border-t border-gray-200 pt-2 flex justify-between text-xs font-bold text-teal-700">
                  <span>
                    {getLeaderboard().find((u) => u.isUser)?.rank}. You
                  </span>
                  <span>{points} pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MenuScreen = ({ setSelectedItem, favorites, toggleFavorite }) => (
  <div className="pb-24 px-6 pt-4">
    <h2 className="text-2xl font-black text-gray-800 mb-6 uppercase tracking-wide">
      Menu
    </h2>

    {MENU_ITEMS.map((section, idx) => (
      <div key={idx} className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          {section.isSpotlight && (
            <Star size={18} className="text-yellow-500" />
          )}
          <h3
            className={`text-xs font-black uppercase tracking-widest ${
              section.isSpotlight ? 'text-yellow-600' : 'text-gray-400'
            }`}
          >
            {section.category}
          </h3>
        </div>

        <div className="space-y-4">
          {section.items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group relative"
            >
              <div
                className={`p-4 flex gap-4 cursor-pointer transition-colors ${
                  item.id === 99
                    ? 'bg-yellow-50/30 hover:bg-yellow-50'
                    : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedItem(item)}
              >
                <div
                  className={`w-16 h-16 rounded-xl flex items-center justify-center shrink-0 overflow-hidden ${
                    item.id === 99 ? 'bg-yellow-100' : 'bg-pink-100'
                  }`}
                >
                  {item.id === 99 ? (
                    <ScrollText
                      size={24}
                      className="text-yellow-600 opacity-80"
                    />
                  ) : (
                    <Coffee size={24} className="text-pink-500 opacity-80" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-gray-800">{item.name}</h4>
                    <span className="font-bold text-teal-600">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">
                    {item.desc}
                  </p>
                  {item.tag && (
                    <span
                      className={`inline-block mt-2 text-[10px] font-bold px-2 py-1 rounded-full ${
                        item.id === 99
                          ? 'bg-yellow-200 text-yellow-800'
                          : 'bg-pink-100 text-pink-600'
                      }`}
                    >
                      {item.tag}
                    </span>
                  )}
                </div>

                <button
                  onClick={(e) => toggleFavorite(e, item.id)}
                  className={`absolute top-2 right-2 p-2 rounded-full z-10 ${
                    favorites[item.id]
                      ? 'text-red-500 bg-red-50'
                      : 'text-gray-300 hover:text-red-300'
                  }`}
                >
                  <Heart
                    size={16}
                    fill={favorites[item.id] ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

const RewardsScreen = ({ points, handleRedeem, getLeaderboard }) => (
  <div className="pb-24 px-6 pt-4">
    <div className="bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 p-8 rounded-3xl shadow-xl mb-8 text-center relative overflow-hidden transition-all duration-300">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
      <div className="relative z-10">
        <span className="text-xs font-bold text-gray-700 uppercase tracking-widest">
          Lifetime SIP Points
        </span>
        <h1 className="text-6xl font-black mt-2 mb-1 text-gray-900 tracking-tighter transition-all duration-300">
          {points}
        </h1>
        <p className="text-xs text-gray-600 font-medium">
          Keep drinking to unlock tiers!
        </p>
      </div>
    </div>

    <h3 className="font-black text-gray-800 mb-4 text-sm uppercase tracking-wider">
      Your Tier Milestones
    </h3>
    <div className="space-y-4">
      {TIER_BENEFITS.map((tier, i) => {
        const isUnlocked = points >= tier.threshold;
        return (
          <div
            key={i}
            className={`w-full bg-white p-4 rounded-xl shadow-sm border flex items-center justify-between group transition-all ${
              isUnlocked
                ? 'border-teal-500 bg-teal-50/50'
                : 'border-gray-100 opacity-60'
            }`}
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isUnlocked
                    ? 'bg-teal-100 text-teal-600'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                <tier.Icon size={18} />
              </div>
              <div className="text-left">
                <p
                  className={`font-bold ${
                    isUnlocked ? 'text-gray-900' : 'text-gray-500'
                  }`}
                >
                  {tier.name}
                </p>
                <p className="text-xs font-bold text-gray-400">
                  {tier.threshold} pts required
                </p>
              </div>
            </div>
            <div>
              {isUnlocked ? (
                <div className="bg-teal-500 text-white px-3 py-1 rounded-full text-[10px] font-bold shadow-sm">
                  UNLOCKED
                </div>
              ) : (
                <div className="bg-gray-100 text-gray-400 px-3 py-1 rounded-full text-[10px] font-bold">
                  LOCKED
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>

    {/* RECOGNITION LEADERBOARD */}
    <h3 className="font-black text-gray-800 mt-8 mb-4 text-sm uppercase tracking-wider">
      Zero Waste Leaderboard
    </h3>
    <div className="space-y-3 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
      {getLeaderboard().map((user, i) => (
        <div
          key={i}
          className={`flex items-center justify-between p-2 rounded-lg ${
            user.isUser ? 'bg-pink-50 border border-pink-100' : ''
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`text-sm font-black w-6 text-center ${
                user.rank <= 3 ? 'text-yellow-500' : 'text-gray-400'
              }`}
            >
              #{user.rank}
            </span>
            <div>
              <p className="text-sm font-bold text-gray-800">
                {user.name} {user.isUser && '(You)'}
              </p>
              <p className="text-[10px] text-gray-500 font-bold">{user.tag}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm font-bold text-teal-600">
              {user.points}
            </span>
            <Leaf size={12} className="text-teal-500" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CommunityScreen = ({
  setWaitlistJoined,
  waitlistJoined,
  setGalleryOpen,
  setSubmissionOpen,
}) => (
  <div className="pb-24 px-6 pt-4">
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-black text-gray-800 uppercase tracking-wide">
        Events
      </h2>
      <span className="text-[10px] font-bold bg-pink-100 text-pink-600 px-3 py-1 rounded-full uppercase tracking-wider">
        Cupertino
      </span>
    </div>

    {/* ARTIST CALL TO ACTION */}
    <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 mb-6 flex justify-between items-center shadow-sm">
      <div>
        <h4 className="text-sm font-black text-teal-800 uppercase">
          Calling All Artists!
        </h4>
        <p className="text-[10px] text-teal-600 font-medium">
          Student or local artist? Submit your work for the gallery.
        </p>
      </div>
      <button
        onClick={() => setSubmissionOpen(true)}
        className="bg-teal-600 text-white text-[10px] font-bold px-3 py-2 rounded-lg shadow-sm active:scale-95 transition-transform"
      >
        Apply Here
      </button>
    </div>

    <div className="space-y-6">
      {EVENTS.map((evt) => (
        <div
          key={evt.id}
          className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden group"
        >
          <div
            className={`h-32 relative ${
              evt.type === 'art'
                ? 'bg-orange-100'
                : evt.id === 1
                ? 'bg-purple-100'
                : 'bg-blue-100'
            }`}
          >
            <div
              className={`absolute inset-0 flex items-end p-4 ${
                evt.type === 'art'
                  ? 'bg-gradient-to-t from-orange-500/50 to-transparent'
                  : evt.id === 1
                  ? 'bg-gradient-to-t from-purple-500/50 to-transparent'
                  : 'bg-gradient-to-t from-blue-500/50 to-transparent'
              }`}
            >
              <span className="text-white font-black text-xl uppercase italic tracking-wider shadow-sm">
                {evt.title}
              </span>
              {evt.tag && (
                <span className="ml-2 bg-yellow-400 text-yellow-900 text-[10px] font-bold px-2 py-0.5 rounded-full mb-1">
                  {evt.tag}
                </span>
              )}
            </div>
          </div>
          <div className="p-5">
            <div className="flex items-start gap-3 mb-3">
              {evt.type === 'art' ? (
                <Palette size={16} className="text-orange-500 mt-1 shrink-0" />
              ) : (
                <Calendar size={16} className="text-teal-500 mt-1 shrink-0" />
              )}
              <div>
                <p className="text-sm font-bold text-gray-800">{evt.date}</p>
                <p className="text-xs text-gray-500">{evt.loc}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">{evt.desc}</p>

            {evt.type === 'art' ? (
              <button
                onClick={() => setGalleryOpen(true)}
                className="w-full py-2 rounded-xl bg-orange-50 text-orange-700 text-sm font-bold hover:bg-orange-100 transition-colors flex items-center justify-center gap-2"
              >
                <Palette size={16} /> View Virtual Gallery
              </button>
            ) : evt.id === 1 ? (
              <button
                onClick={() => setWaitlistJoined(true)}
                disabled={waitlistJoined}
                className={`w-full py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                  waitlistJoined
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-900 text-white shadow-lg shadow-gray-200 hover:bg-gray-800'
                }`}
              >
                {waitlistJoined ? (
                  <>
                    <CheckCircle size={16} />
                    You're on the list! (Position #4)
                  </>
                ) : (
                  'Join Waitlist'
                )}
              </button>
            ) : (
              <button className="w-full py-2 rounded-xl bg-gray-50 text-gray-700 text-sm font-bold hover:bg-gray-100 transition-colors">
                RSVP Now
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- MAIN APP COMPONENT ---
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [waitlistJoined, setWaitlistJoined] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [submissionOpen, setSubmissionOpen] = useState(false);

  // Modal State
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentArtIndex, setCurrentArtIndex] = useState(0);
  const [showLevelUpModal, setShowLevelUpModal] = useState(null);

  // Interactive State
  const [sipCups, setSipCups] = useState(8);
  const [points, setPoints] = useState(36);
  const [cupsSaved, setCupsSaved] = useState(12);
  const [favorites, setFavorites] = useState({});
  const [notifications, setNotifications] = useState(PAST_NOTIFICATIONS);
  const [activeToast, setActiveToast] = useState(null);

  // AUTO-LOAD TAILWIND CSS
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.tailwindcss.com';
    script.async = true;
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const addNotification = (title, msg, type = 'info') => {
    const newNotif = { id: Date.now(), title, msg, time: 'Just now', type };
    setNotifications([newNotif, ...notifications]);
    setActiveToast(newNotif);
    setTimeout(() => setActiveToast(null), 3500);
  };

  const getTier = (pts) => {
    if (pts >= 60) return 'gold';
    if (pts >= 40) return 'silver';
    if (pts >= 20) return 'bronze';
    return 'member';
  };

  const currentTier = getTier(points);

  const getNextTierDetails = (pts) => {
    if (pts >= 60)
      return {
        name: 'Leaderboard Elite',
        needed: 0,
        next: 100,
        currentStart: 60,
      };
    if (pts >= 40)
      return {
        name: 'Gold Status',
        needed: 60 - pts,
        next: 60,
        currentStart: 40,
      };
    if (pts >= 20)
      return {
        name: 'Silver Status',
        needed: 40 - pts,
        next: 40,
        currentStart: 20,
      };
    return {
      name: 'Bronze Status',
      needed: 20 - pts,
      next: 20,
      currentStart: 0,
    };
  };

  const nextTierDetails = getNextTierDetails(points);

  const getLeaderboard = () => {
    const users = [
      { rank: 1, name: 'Sarah L.', points: 342, tag: 'Gold' },
      { rank: 2, name: 'Mike T.', points: 285, tag: 'Gold' },
      { rank: 3, name: 'Alex C.', points: 156, tag: 'Gold' },
      {
        rank: 0,
        name: 'You',
        points: points,
        tag: currentTier.charAt(0).toUpperCase() + currentTier.slice(1),
        isUser: true,
      },
    ];
    return users
      .sort((a, b) => b.points - a.points)
      .map((item, index) => ({ ...item, rank: index + 1 }));
  };

  const handleCupClick = () => {
    const pointsToAdd = 2;
    const nextPoints = points + pointsToAdd;

    setPoints(nextPoints);
    setCupsSaved((prev) => prev + 1);

    if (getTier(points) !== getTier(nextPoints)) {
      const newTier = getTier(nextPoints);
      if (newTier !== 'member') {
        setShowLevelUpModal(newTier);
        addNotification(
          'Level Up!',
          `You reached ${newTier.toUpperCase()} Tier!`,
          'tier'
        );
      }
    } else {
      addNotification(
        'Cup Logged',
        `+${pointsToAdd} Points! Total: ${nextPoints}`,
        'eco'
      );
    }
  };

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleRedeem = (cost, name) => {
    addNotification('Reward Accessed', `You viewed: ${name}.`, 'reward');
  };

  const handleAddToOrder = (item) => {
    let pointsEarned = item.id === 99 ? 5 : 1;
    const nextPoints = points + pointsEarned;

    setPoints(nextPoints);
    addNotification(
      'Order Placed',
      `You bought ${item.name}. +${pointsEarned} Points!`,
      'points'
    );

    if (getTier(points) !== getTier(nextPoints)) {
      const newTier = getTier(nextPoints);
      setShowLevelUpModal(newTier);
      addNotification(
        'Level Up!',
        `Welcome to ${newTier.toUpperCase()} Tier!`,
        'tier'
      );
    }
    setSelectedItem(null);
  };

  const handleDonate = () => {
    setPoints((prev) => prev + 2);
    addNotification(
      'Donation Sent',
      'Thank you for supporting local artists! +2 Points',
      'reward'
    );
    setGalleryOpen(false);
  };

  const handlePurchaseArt = () => {
    setPoints((prev) => prev + 10);
    addNotification(
      'Art Purchased',
      'You bought a limited edition print! +10 Points',
      'points'
    );
    setGalleryOpen(false);
  };

  const handleVote = () => {
    setPoints((prev) => prev + 2);
    addNotification(
      'Vote Cast',
      'You voted for your favorite piece! +2 Points',
      'points'
    );
    setGalleryOpen(false);
  };

  const nextArt = () => {
    setCurrentArtIndex((prev) => (prev + 1) % ART_PIECES.length);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900 flex justify-center items-center py-8">
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Mobile Frame Container */}
      <div className="w-full max-w-md h-[850px] max-h-[100dvh] bg-white relative shadow-2xl overflow-hidden flex flex-col md:rounded-[3rem] md:border-8 md:border-gray-900 ring-4 ring-gray-900/10">
        {/* Dynamic Notification Toast */}
        <NotificationToast
          activeToast={activeToast}
          setActiveToast={setActiveToast}
        />

        {/* Level Up Modal */}
        <LevelUpModal
          showLevelUpModal={showLevelUpModal}
          setShowLevelUpModal={setShowLevelUpModal}
        />

        {/* Item Detail Modal */}
        {selectedItem && (
          <ItemDetailModal
            selectedItem={selectedItem}
            setSelectedItem={setSelectedItem}
            handleAddToOrder={handleAddToOrder}
          />
        )}

        {/* Notification Overlay */}
        <NotificationOverlay
          notificationOpen={notificationOpen}
          setNotificationOpen={setNotificationOpen}
          notifications={notifications}
        />

        {/* Gallery Modal */}
        <GalleryModal
          galleryOpen={galleryOpen}
          setGalleryOpen={setGalleryOpen}
          currentArtIndex={currentArtIndex}
          nextArt={nextArt}
          handleVote={handleVote}
          handleDonate={handleDonate}
          handlePurchaseArt={handlePurchaseArt}
        />

        {/* Submission Modal */}
        <SubmissionModal
          submissionOpen={submissionOpen}
          setSubmissionOpen={setSubmissionOpen}
        />

        {/* WAVE HEADER BACKGROUND */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-50 to-white -z-10 rounded-b-[40px]"></div>

        {/* Status Bar Mockup */}
        <div className="h-12 w-full bg-transparent flex items-end justify-between px-6 pb-2 shrink-0 z-50">
          <span className="text-xs font-bold text-gray-900">9:41</span>
          <div className="flex gap-1.5">
            <div className="w-4 h-2.5 bg-gray-900 rounded-[1px]"></div>
            <div className="w-0.5 h-1.5 bg-gray-900 rounded-[1px]"></div>
          </div>
        </div>

        {/* Top Header (App Bar) */}
        <div className="bg-transparent px-6 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center shadow-md">
              <div className="text-[8px] font-black text-white leading-none text-center tracking-tighter">
                VOY
                <br />
                AGER
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                Current Location
              </span>
              <div className="flex items-center gap-1 text-gray-900 font-black text-sm uppercase tracking-wide">
                <MapPin size={12} className="text-teal-500" />
                Cupertino, CA
              </div>
            </div>
          </div>
          <div
            className="relative cursor-pointer"
            onClick={() => setNotificationOpen(true)}
          >
            <Bell size={24} className="text-gray-900" />
            {notifications.length > 0 && (
              <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border border-white"></div>
            )}
          </div>
        </div>

        {/* Scrollable Main Content */}
        <div className="flex-1 overflow-y-scroll overflow-x-hidden no-scrollbar relative">
          {activeTab === 'home' && (
            <SipHomeScreen
              points={points}
              sipCups={sipCups}
              handleCupClick={handleCupClick}
              currentTier={currentTier}
              nextTierDetails={nextTierDetails}
              getLeaderboard={getLeaderboard}
              setSelectedItem={setSelectedItem}
            />
          )}
          {activeTab === 'menu' && (
            <MenuScreen
              setSelectedItem={setSelectedItem}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          )}
          {activeTab === 'rewards' && (
            <RewardsScreen
              points={points}
              handleRedeem={handleRedeem}
              getLeaderboard={getLeaderboard}
            />
          )}
          {activeTab === 'community' && (
            <CommunityScreen
              setWaitlistJoined={setWaitlistJoined}
              waitlistJoined={waitlistJoined}
              setGalleryOpen={setGalleryOpen}
              setSubmissionOpen={setSubmissionOpen}
            />
          )}
        </div>

        {/* Bottom Navigation */}
        <div className="bg-white border-t border-gray-100 px-6 py-4 flex justify-between items-center shrink-0 safe-area-bottom">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'home' ? 'text-teal-500' : 'text-gray-300'
            }`}
          >
            {activeTab === 'home' ? (
              <Leaf size={24} strokeWidth={2.5} />
            ) : (
              <Leaf size={24} strokeWidth={2} />
            )}
            <span className="text-[10px] font-bold uppercase tracking-wide">
              SIP
            </span>
          </button>
          <button
            onClick={() => setActiveTab('menu')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'menu' ? 'text-teal-500' : 'text-gray-300'
            }`}
          >
            <Coffee size={24} strokeWidth={activeTab === 'menu' ? 2.5 : 2} />
            <span className="text-[10px] font-bold uppercase tracking-wide">
              Menu
            </span>
          </button>
          <button
            onClick={() => setActiveTab('rewards')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'rewards' ? 'text-teal-500' : 'text-gray-300'
            }`}
          >
            <Wallet size={24} strokeWidth={activeTab === 'rewards' ? 2.5 : 2} />
            <span className="text-[10px] font-bold uppercase tracking-wide">
              Rewards
            </span>
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'community' ? 'text-teal-500' : 'text-gray-300'
            }`}
          >
            <Users
              size={24}
              strokeWidth={activeTab === 'community' ? 2.5 : 2}
            />
            <span className="text-[10px] font-bold uppercase tracking-wide">
              Events
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
