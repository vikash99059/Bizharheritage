import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { 
  GiPalette, 
  GiKimono, 
  GiPaintedPottery, 
  GiSewingNeedle, 
  GiLotus, 
  GiSparkles, 
  GiPearlNecklace 
} from "react-icons/gi";
import { FaBaby } from "react-icons/fa6";
import "./QuickCategoryStrip.css";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

// Fallback curated categories if API is loading or offline
const DEFAULT_CATEGORIES = [
  {
    name: "Kid's Wear",
    label: "Kid's Wear",
    link: "/all-products?category=Kid's Wear",
    count: 2
  },
  {
    name: "Hand-Painted Wear",
    label: "Hand-Painted Wear",
    link: "/all-products?category=Hand-Painted Wear",
    count: 117
  },
  {
    name: "Handmade Lifestyle",
    label: "Handmade Lifestyle",
    link: "/all-products?category=Handmade Lifestyle",
    count: 78
  },
  {
    name: "Hand Embroidery",
    label: "Hand Embroidery",
    link: "/all-products?category=Hand Embroidery",
    count: 13
  },
  {
    name: "Rakhi Special",
    label: "Rakhi Special",
    link: "/all-products?category=Rakhi Special",
    count: 2
  },
  {
    name: "Painting",
    label: "Painting",
    link: "/all-products?category=Painting",
    count: 23
  }
];

// Distinctive theme palette per craft category
const CATEGORY_THEMES = {
  painting: {
    icon: <GiPalette className="heritage-cat-svg-icon" />,
    color: "#E11D48",       // Vibrant Crimson / Mithila Art
    bg: "#FFF1F2",
    border: "#FECDD3"
  },
  wear: {
    icon: <GiKimono className="heritage-cat-svg-icon" />,
    color: "#2563EB",       // Royal Indigo / Silk & Cotton
    bg: "#EFF6FF",
    border: "#BFDBFE"
  },
  lifestyle: {
    icon: <GiPaintedPottery className="heritage-cat-svg-icon" />,
    color: "#059669",       // Forest Emerald / Home Décor
    bg: "#ECFDF5",
    border: "#A7F3D0"
  },
  embroidery: {
    icon: <GiSewingNeedle className="heritage-cat-svg-icon" />,
    color: "#9333EA",       // Rich Orchid / Threadwork
    bg: "#FAF5FF",
    border: "#E9D5FF"
  },
  kids: {
    icon: <FaBaby className="heritage-cat-svg-icon" />,
    color: "#D97706",       // Warm Amber / Kid's Craft
    bg: "#FFFBEB",
    border: "#FDE68A"
  },
  rakhi: {
    icon: <GiLotus className="heritage-cat-svg-icon" />,
    color: "#DC2626",       // Sacred Red / Gifting
    bg: "#FEF2F2",
    border: "#FECACA"
  },
  jewel: {
    icon: <GiPearlNecklace className="heritage-cat-svg-icon" />,
    color: "#C026D3",       // Fuchsia / Bangles & Ornaments
    bg: "#FDF4FF",
    border: "#F5D0FE"
  },
  default: {
    icon: <GiSparkles className="heritage-cat-svg-icon" />,
    color: "#8C3B1E",       // Artisan Terracotta
    bg: "#FBF4F0",
    border: "#E8D8CC"
  }
};

const getCategoryTheme = (name) => {
  const norm = (name || "").toLowerCase();
  if (norm.includes("paint") || norm.includes("art") || norm.includes("folk") || norm.includes("mithila")) {
    return CATEGORY_THEMES.painting;
  }
  if (norm.includes("kid") || norm.includes("baby") || norm.includes("child")) {
    return CATEGORY_THEMES.kids;
  }
  if (
    norm.includes("wear") || 
    norm.includes("handloom") || 
    norm.includes("apparel") || 
    norm.includes("cloth") || 
    norm.includes("kurti") || 
    norm.includes("shirt")
  ) {
    return CATEGORY_THEMES.wear;
  }
  if (norm.includes("embroidery") || norm.includes("needle") || norm.includes("yarn") || norm.includes("stitch")) {
    return CATEGORY_THEMES.embroidery;
  }
  if (
    norm.includes("lifestyle") || 
    norm.includes("décor") || 
    norm.includes("decor") || 
    norm.includes("home") || 
    norm.includes("pottery")
  ) {
    return CATEGORY_THEMES.lifestyle;
  }
  if (norm.includes("rakhi") || norm.includes("gift") || norm.includes("festiv") || norm.includes("celebration")) {
    return CATEGORY_THEMES.rakhi;
  }
  if (norm.includes("jewel") || norm.includes("bangle") || norm.includes("necklace") || norm.includes("earring")) {
    return CATEGORY_THEMES.jewel;
  }
  return CATEGORY_THEMES.default;
};

const QuickCategoryStrip = () => {
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);

  useEffect(() => {
    let isMounted = true;
    const fetchLiveCategories = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) return;
        const data = await res.json();
        const rawList = Array.isArray(data) ? data : (data.products || []);

        const catMap = new Map();
        rawList.forEach((prod) => {
          if (prod.category && prod.category.name && prod.category.name !== "कृष्णमयी") {
            const catName = prod.category.name;
            if (!catMap.has(catName)) {
              catMap.set(catName, {
                name: catName,
                label: catName,
                link: `/all-products?category=${encodeURIComponent(catName)}`,
                count: 1
              });
            } else {
              const existing = catMap.get(catName);
              existing.count += 1;
            }
          }
        });

        if (catMap.size > 0 && isMounted) {
          setCategories(Array.from(catMap.values()));
        }
      } catch (err) {
        console.error("Failed to load quick categories:", err);
      }
    };

    fetchLiveCategories();
    return () => {
      isMounted = false;
    };
  }, []);

  // Triplicate list for 100% seamless, uninterrupted infinite marquee slide
  const marqueeList = useMemo(() => {
    return [...categories, ...categories, ...categories];
  }, [categories]);

  return (
    <section className="heritage-quick-categories">
      <div className="heritage-quick-constrained-container">
        <div className="heritage-marquee-wrapper">
          <div className="heritage-marquee-track">
            {marqueeList.map((cat, idx) => {
              const theme = getCategoryTheme(cat.name);
              return (
                <Link
                  key={`${cat.name}-${idx}`}
                  to={cat.link}
                  className="heritage-quick-circle-item"
                  title={`Shop ${cat.name}`}
                  style={{
                    "--cat-color": theme.color,
                    "--cat-bg": theme.bg,
                    "--cat-border": theme.border
                  }}
                >
                  <div className="heritage-quick-circle-wrap">
                    <div className="heritage-quick-icon-inner">
                      {theme.icon}
                    </div>
                  </div>
                  <div className="heritage-quick-circle-meta">
                    <span className="heritage-quick-circle-name">{cat.label || cat.name}</span>
                    {cat.count ? (
                      <span className="heritage-quick-circle-count">{cat.count} items</span>
                    ) : null}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickCategoryStrip;
