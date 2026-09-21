import React, { useState } from "react";
import {
  Flower2,
  CakeSlice,
  UserRound,
  Sprout,
  Gift,
  PackageOpen,
  PartyPopper,
  Star,
  ArrowRight,
  ArrowLeft,
  ShoppingBag,
  Palette,
  Candy,
  TeddyBear,
  Home,
  Sparkles,
} from "lucide-react";
import './Giftmade.css'


const TOKENS = {
  cream: "#FFF8EC",
  card: "white",
  coral: "white",
  coralDark: "white",
  ink: "#2B2119",
  sub: "#6B5C4C",
  ring: "#F3D9A4",
};

const FLOWER_TABS = [
  "Roses",
  "Carnations",
  "Orchids",
  "Sunflowers",
  "Gerberas",
  "Luxe",
];

const CATEGORIES = [
  {
    id: "flowers",
    label: "Flowers",
    icon: Flower2,
    accent: "#F0827A",
    tagline: "Freshly hand-tied bouquets for every occasion.",
    items: [
      "Red Rose Bouquet",
      "Mixed Gerbera Bunch",
      "Orchid Basket",
      "Sunflower Bouquet",
    ],
  },
  
  
  {
    id: "handcrafted",
    label: "Handcrafted Gifts",
    icon: Palette,
    accent: "#C46A3A",
    tagline: "Beautiful handmade gifts crafted with love.",
    items: [
      "Handmade Greeting Card",
      "Resin Art Gift",
      "Crochet Teddy",
      "Wooden Name Plate",
    ],
  },
  {
    id: "plants",
    label: "Plants",
    icon: Sprout,
    accent: "#5C9E5A",
    tagline: "Green gifts that last forever.",
    items: [
      "Lucky Bamboo",
      "Money Plant",
      "Jade Plant",
      "Areca Palm",
    ],
  },
  {
    id: "giftsets",
    label: "Gift Sets",
    icon: Gift,
    accent: "#D98BC0",
    tagline: "Perfect gift combos for your loved ones.",
    items: [
      "Cake + Flowers",
      "Chocolate + Roses",
      "Spa Gift Set",
      "Perfume Gift Box",
    ],
  },
  {
    id: "hampers",
    label: "Hampers",
    icon: PackageOpen,
    accent: "#C97A3B",
    tagline: "Luxury hampers for every celebration.",
    items: [
      "Chocolate Hamper",
      "Dry Fruit Hamper",
      "Snack Hamper",
      "Premium Celebration Hamper",
    ],
  },
  {
    id: "balloondecor",
    label: "Balloon Decor",
    icon: PartyPopper,
    accent: "#4A4A4A",
    tagline: "Party decoration with balloons and themes.",
    items: [
      "Birthday Balloon Arch",
      "Number Balloons",
      "Room Decoration",
      "Anniversary Decor",
    ],
  },
  
  
  {
    id: "homeDecor",
    label: "Home Decor",
    icon: Home,
    accent: "#6A8CAF",
    tagline: "Elegant décor gifts for every home.",
    items: [
      "LED Lamp",
      "Wall Clock",
      "Photo Frame",
      "Decorative Vase",
    ],
  },
  {
    id: "festive",
    label: "Festive Gifts",
    icon: Sparkles,
    accent: "#FF9800",
    tagline: "Special gifts for festivals and celebrations.",
    items: [
      "Diwali Gift Box",
      "Rakhi Combo",
      "Christmas Gift Set",
      "New Year Hamper",
    ],
  },
  
];

function CategoryCard({ category, onOpen }) {
  const Icon = category.icon;
  return (
    <button
      onClick={() => onOpen(category)}
      className="group relative flex flex-col items-center justify-end rounded-2xl p-4 sm:p-5 text-left
                 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transition-transform
                 hover:-translate-y-1 active:translate-y-0"
      style={{
  backgroundColor: TOKENS.card,
  boxShadow:
    "0px 2px 4px rgba(0,0,0,0.08), 0px 8px 16px rgba(0,0,0,0.08)",
  borderRadius: "12px",
  outlineColor: TOKENS.coral,
}}
      aria-label={`Open ${category.label} category`}
    >
      {/* bunting */}
      <svg
        className="absolute -top-2 left-1/2 -translate-x-1/2 w-24 sm:w-28 opacity-90"
        viewBox="0 0 120 20"
        fill="none"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <polygon
            key={i}
            points={`${i * 24 + 4},2 ${i * 24 + 14},2 ${i * 24 + 9},16`}
            fill={["#F5A3B0", "#A8D8EA", "#FBE29B", "#B7E4C7", "#F5A3B0"][i % 5]}
          />
        ))}
        <line x1="0" y1="2" x2="120" y2="2" stroke="#E7C98B" strokeWidth="1" />
      </svg>

      <div
        className="mt-6 mb-3 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full shrink-0 transition-transform group-hover:scale-105"
        style={{ backgroundColor: category.accent + "22" }}
      >
        <Icon size={32} strokeWidth={1.75} color={category.accent} />
      </div>

      <span
        className="text-sm sm:text-base font-semibold text-center"
        style={{ color: TOKENS.ink }}
      >
        {category.label}
      </span>
    </button>
  );
}

function HomePage({ onOpenCategory }) {
  const [activeTab, setActiveTab] = useState(FLOWER_TABS[0]);

  return (
    <div  style={{  fontFamily: "'Inter', sans-serif",maxWidth: "1400px",margin: "0 auto"  }}>
     

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)] gap-4 sm:gap-6">
        {/* Hero card: "Gifts Made Special" */}
        <div
          className="relative rounded-3xl overflow-hidden flex flex-col justify-end min-h-[280px] sm:min-h-[360px] lg:min-h-full p-6 sm:p-8"
          style={{
            background: "linear-gradient(180deg, #8c0314 0%, #eda657 100%)",
          }}
        >
          {/* balloons + gift boxes illustration */}
          <svg
            className="absolute inset-x-0 top-0 w-full h-[70%]"
            viewBox="0 0 400 260"
            fill="none"
            preserveAspectRatio="xMidYMax meet"
          >
            {/* strings */}
            <line x1="80" y1="70" x2="140" y2="200" stroke="#D8B57A" strokeWidth="1.5" />
            <line x1="140" y1="60" x2="170" y2="200" stroke="#D8B57A" strokeWidth="1.5" />
            <line x1="200" y1="55" x2="200" y2="200" stroke="#D8B57A" strokeWidth="1.5" />
            <line x1="260" y1="60" x2="230" y2="200" stroke="#D8B57A" strokeWidth="1.5" />
            <line x1="320" y1="70" x2="260" y2="200" stroke="#D8B57A" strokeWidth="1.5" />

            {/* balloons */}
            <ellipse cx="80" cy="55" rx="26" ry="32" fill="#FBE29B" />
            <ellipse cx="140" cy="45" rx="24" ry="30" fill="#F7B8CE" />
            <ellipse cx="200" cy="40" rx="26" ry="32" fill="#A8D8EA" />
            <ellipse cx="260" cy="45" rx="24" ry="30" fill="#F7B8CE" />
            <ellipse cx="320" cy="55" rx="26" ry="32" fill="#FBE29B" />

            {/* bunting */}
            <polygon points="60,15 80,15 70,35" fill="#F5A3B0" />
            <polygon points="110,10 130,10 120,30" fill="#A8D8EA" />
            <polygon points="160,6 180,6 170,26" fill="#FBE29B" />
            <polygon points="210,6 230,6 220,26" fill="#B7E4C7" />
            <polygon points="260,10 280,10 270,30" fill="#A8D8EA" />
            <polygon points="310,15 330,15 320,35" fill="#F5A3B0" />
            <path d="M60 15 Q195 -8 330 15" stroke="#E7C98B" strokeWidth="1.5" fill="none" />

            {/* gift boxes */}
            <rect x="60" y="175" width="70" height="60" rx="6" fill="#FBE29B" />
            <rect x="60" y="175" width="70" height="14" fill="#F2C866" />
            <rect x="150" y="150" width="80" height="85" rx="6" fill="#F7B8CE" />
            <rect x="150" y="150" width="80" height="16" fill="#EF9BBB" />
            <rect x="250" y="180" width="70" height="55" rx="6" fill="#A8D8EA" />
            <rect x="250" y="180" width="70" height="14" fill="#7FC0DE" />
            {/* ribbons */}
            <rect x="90" y="175" width="10" height="60" fill="#E7A93A" />
            <rect x="185" y="150" width="10" height="85" fill="#D8608F" />
            <rect x="280" y="180" width="10" height="55" fill="#4FA3CC" />
          </svg>

          <div className="relative z-10">
            <h1
              className="text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight font-extrabold mb-2"
              style={{ color: TOKENS.coral, fontFamily: "'Poppins', sans-serif" }}
            >
              Gifts Made Special
            </h1>
            <p
              className="text-base sm:text-lg mb-6"
              style={{ color: TOKENS.ink }}
            >
              Joyful surprises to <span className="font-semibold">#MakeItSpecial</span>
            </p>
            <button
              onClick={() => onOpenCategory(CATEGORIES[0])}
              className="inline-flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-full text-white
                         shadow-md transition-transform hover:scale-105 active:scale-95 focus:outline-none
                         focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{ backgroundColor: TOKENS.coral, outlineColor: TOKENS.coralDark }}
              aria-label="Shop gifts now"
            >
              <ArrowRight size={22} />
            </button>
          </div>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.id} category={cat} onOpen={onOpenCategory} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GiftShopHome() {
  const [openCategory, setOpenCategory] = useState(null);

  return (
    <div
      className="min-h-screen w-full"
    //   style={{ backgroundColor: TOKENS.cream, fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

     
       <HomePage onOpenCategory={setOpenCategory} />
    </div>
  );
}