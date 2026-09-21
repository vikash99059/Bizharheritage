import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FiFilter,
  FiSearch,
  FiShoppingBag,
  FiArrowRight,
  FiInfo,
  FiCheck,
  FiX,
} from "react-icons/fi";
import Breadcrumbs from "../components/Breadcrumbs";
import { showToast } from "../components/Toast";
import "./Whatweofferbihar.css";

// Image Imports
import sohraiCanvas from "./jharkhandimage/shorahihandpainting.jpeg";
import kohbarFrame from "./jharkhandimage/kohabrframe.jpeg";
import tribalMotif from "./jharkhandimage/tribalmofti.jpeg";
import tribalShawl from "./jharkhandimage/triblasall.jpg";
import tussarSaree from "./jharkhandimage/tusarsharee.jpeg";
import handloomDupatta from "./jharkhandimage/handloomduppata.jpeg";
import salLeafPlate from "./jharkhandimage/sellleafproduct.jpeg";
import mahuaFlower from "./jharkhandimage/mahua.jpeg";
import wallhanging from "./jharkhandimage/wallhangining.jpeg";
import bambooBasket from "./jharkhandimage/bambbobasket.webp";
import forestHoney from "./jharkhandimage/foresthonney.jpg";
import karmaPoojaThali from "./jharkhandimage/karmapujjathali.jpeg";
import naturalOil from "./jharkhandimage/hurbaloiljharkhand.jpeg";
import tribalTshirt from "./jharkhandimage/jaijohar.jpeg";
import tribalTshirt1 from "./jharkhandimage/tshirtjh.jpeg";

const categories = [
  { id: "all", name: "All Jharkhand Crafts", icon: "✨" },
  { id: "art", name: "Sohrai & Tribal Paintings", icon: "🎨" },
  { id: "handloom", name: "Tribal Shawls & Tussar Silk", icon: "🧵" },
  { id: "bamboo", name: "Bamboo & Natural Fiber Crafts", icon: "🎋" },
  { id: "forest", name: "Forest Naturals & Organic Honey", icon: "🍯" },
  { id: "lifestyle", name: "Tribal Lifestyle & Apparel", icon: "👕" },
];

const products = [
  {
    id: "jh-1",
    name: "Sohrai Hand-Painted Tribal Canvas",
    category: "art",
    price: 1899,
    originalPrice: 2499,
    image: sohraiCanvas,
    description: "Ancient tribal Sohrai mural on premium canvas, hand-painted using natural earth pigments.",
    origin: "Hazaribagh, Jharkhand",
  },
  {
    id: "jh-2",
    name: "Kohbar Bridal Wall Art Frame",
    category: "art",
    price: 1499,
    originalPrice: 1999,
    image: kohbarFrame,
    description: "Sacred Kohbar tribal wedding painting symbolizing love, fertility and natural harmony.",
    origin: "Santhal Pargana, Jharkhand",
  },
  {
    id: "jh-3",
    name: "Jharkhand Tribal Motif Painting",
    category: "art",
    price: 999,
    originalPrice: 1399,
    image: tribalMotif,
    description: "Intricate wildlife and folk motifs hand-crafted by indigenous women artisans.",
    origin: "Ranchi, Jharkhand",
  },
  {
    id: "jh-4",
    name: "Sohrai Heritage Wall Hanging",
    category: "art",
    price: 1299,
    originalPrice: 1699,
    image: wallhanging,
    description: "Hand-painted fabric wall scroll featuring festive winter Sohrai animal motifs.",
    origin: "Hazaribagh, Jharkhand",
  },
  {
    id: "jh-5",
    name: "Handwoven Jharkhand Tribal Shawl",
    category: "handloom",
    price: 1499,
    originalPrice: 2199,
    image: tribalShawl,
    description: "Authentic pitloom handwoven shawl with traditional geometric tribal borders.",
    origin: "Khunti, Jharkhand",
  },
  {
    id: "jh-6",
    name: "Pure Jharkhand Tussar Silk Saree",
    category: "handloom",
    price: 3499,
    originalPrice: 4899,
    image: tussarSaree,
    description: "Natural organic non-violent Ahimsa wild Tussar silk saree with tribal hand prints.",
    origin: "Chaibasa, Jharkhand",
  },
  {
    id: "jh-7",
    name: "Handloom Tribal Dupatta",
    category: "handloom",
    price: 799,
    originalPrice: 1199,
    image: handloomDupatta,
    description: "Soft breathable handwoven dupatta decorated with authentic tribal temple borders.",
    origin: "Simdega, Jharkhand",
  },
  {
    id: "jh-8",
    name: "Handcrafted Wild Bamboo Storage Basket",
    category: "bamboo",
    price: 499,
    originalPrice: 699,
    image: bambooBasket,
    description: "100% natural, eco-friendly hand-braided bamboo basket made by Mahli tribal weavers.",
    origin: "Dumka, Jharkhand",
  },
  {
    id: "jh-9",
    name: "Eco-Friendly Sal Leaf Craft Set",
    category: "bamboo",
    price: 299,
    originalPrice: 399,
    image: salLeafPlate,
    description: "Biodegradable, pressed organic Sal tree leaf tableware handcrafted in forest villages.",
    origin: "Saranda Forest, Jharkhand",
  },
  {
    id: "jh-10",
    name: "Pure Wild Forest Organic Honey",
    category: "forest",
    price: 549,
    originalPrice: 699,
    image: forestHoney,
    description: "Raw, unpasteurized multi-flora honey harvested ethically from deep Saranda forest trees.",
    origin: "Saranda Forest, Jharkhand",
  },
  {
    id: "jh-11",
    name: "Natural Mahua Flower Infusion",
    category: "forest",
    price: 399,
    originalPrice: 499,
    image: mahuaFlower,
    description: "Sundried edible Mahua blossoms rich in natural vitamins, minerals and antioxidants.",
    origin: "Netarhat, Jharkhand",
  },
  {
    id: "jh-12",
    name: "Sacred Karma Festival Pooja Thali",
    category: "bamboo",
    price: 699,
    originalPrice: 899,
    image: karmaPoojaThali,
    description: "Hand-painted traditional festival pooja thali celebrating indigenous harvest blessings.",
    origin: "Gumla, Jharkhand",
  },
  {
    id: "jh-13",
    name: "Herbal Forest Hair & Body Oil",
    category: "forest",
    price: 349,
    originalPrice: 450,
    image: naturalOil,
    description: "Traditional Ayurvedic cold-pressed herbal formula enriched with forest roots.",
    origin: "Latehar, Jharkhand",
  },
  {
    id: "jh-14",
    name: "Jai Johar Tribal Graphic Tee",
    category: "lifestyle",
    price: 599,
    originalPrice: 799,
    image: tribalTshirt,
    description: "100% combed cotton modern tee celebrating indigenous pride and living heritage.",
    origin: "Ranchi, Jharkhand",
  },
  {
    id: "jh-15",
    name: "Sohrai Art Signature T-Shirt",
    category: "lifestyle",
    price: 599,
    originalPrice: 799,
    image: tribalTshirt1,
    description: "Contemporary streetwear featuring hand-drawn Sohrai wildlife silhouettes.",
    origin: "Ranchi, Jharkhand",
  },
];

export default function Whatweofferjharkhand() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [storyModal, setStoryModal] = useState(null);

  const filteredProducts = products.filter((p) => {
    const matchesCat = selectedCategory === "all" || p.category === selectedCategory;
    const matchesQuery =
      searchQuery === "" ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const handleAddToCart = (product) => {
    try {
      const savedCart = localStorage.getItem("cart");
      let cart = savedCart ? JSON.parse(savedCart) : [];
      if (!Array.isArray(cart)) cart = [];

      const existingIndex = cart.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + 1;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          size: "Standard",
          image: product.image,
          images: [product.image],
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("cartUpdated"));
      showToast(`"${product.name}" added to Shopping Bag!`, "success");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <>
      <Helmet>
        <title>Jharkhand Tribal Arts, Sohrai Paintings & Forest Crafts | BiZhar Heritage</title>
        <meta
          name="description"
          content="Explore authentic Jharkhand tribal handicrafts — certified Sohrai & Kohbar paintings, Tussar silk sarees, handwoven shawls, bamboo craft & raw forest honey."
        />
        <meta
          name="keywords"
          content="Jharkhand tribal crafts, Sohrai paintings online, Kohbar art, Jharkhand Tussar silk, bamboo baskets Jharkhand, tribal shawls India, Saranda forest honey"
        />
        <link rel="canonical" href="https://www.bizharheritage.com/what-we-offer-jharkhand" />

        {/* OpenGraph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BiZhar Heritage" />
        <meta property="og:title" content="Jharkhand Tribal Arts & Forest Masterpieces | BiZhar Heritage" />
        <meta
          property="og:description"
          content="Discover authentic handmade Sohrai paintings, tribal shawls, Tussar silk, and forest treasures from Jharkhand."
        />
        <meta property="og:url" content="https://www.bizharheritage.com/what-we-offer-jharkhand" />
        <meta property="og:image" content="https://www.bizharheritage.com/og-image.jpg" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Jharkhand Tribal Arts & Forest Masterpieces | BiZhar Heritage" />
        <meta
          name="twitter:description"
          content="Discover authentic handmade Sohrai paintings, tribal shawls, Tussar silk, and forest treasures from Jharkhand."
        />
        <meta name="twitter:image" content="https://www.bizharheritage.com/og-image.jpg" />
      </Helmet>

      <div className="heritage-shop-page">
        {/* Banner */}
        <div className="heritage-shop-banner">
          <div className="heritage-container">
            <Breadcrumbs
              items={[
                { label: "Home", link: "/" },
                { label: "Jharkhand Tribal Arts" },
              ]}
            />
            <div className="heritage-shop-banner-text">
              <h1 className="heritage-shop-title">Jharkhand Tribal Craft & Forest Treasures</h1>
              <p className="heritage-shop-desc">
                Immerse yourself in thousands of years of living tribal culture. From sacred Sohrai wall murals to wild organic Tussar silk and forest handicrafts.
              </p>
            </div>
          </div>
        </div>

        <div className="heritage-container" style={{ paddingBottom: "70px" }}>
          {/* Controls Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px",
              margin: "30px 0 24px",
            }}
          >
            {/* Search */}
            <div style={{ position: "relative", minWidth: "260px" }}>
              <FiSearch
                style={{
                  position: "absolute",
                  left: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--color-text-muted)",
                }}
              />
              <input
                type="text"
                placeholder="Search Jharkhand crafts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 14px 10px 38px",
                  borderRadius: "25px",
                  border: "1px solid var(--color-border)",
                  outline: "none",
                  backgroundColor: "#FFFFFF",
                  fontSize: "0.9rem",
                }}
              />
            </div>

            {/* Count */}
            <div style={{ fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
              Showing <strong>{filteredProducts.length}</strong> authentic creations
            </div>
          </div>

          {/* Category Chips */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              overflowX: "auto",
              paddingBottom: "12px",
              marginBottom: "30px",
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "20px",
                  border:
                    selectedCategory === cat.id
                      ? "1px solid var(--color-primary)"
                      : "1px solid var(--color-border)",
                  backgroundColor:
                    selectedCategory === cat.id ? "var(--color-primary)" : "#FFFFFF",
                  color: selectedCategory === cat.id ? "#FFFFFF" : "var(--color-text)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  transition: "all 0.2s ease",
                }}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <h3>No products found</h3>
              <p style={{ color: "var(--color-text-muted)" }}>
                Try adjusting your search or category filter
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "24px",
              }}
            >
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "16px",
                    border: "1px solid var(--color-border)",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.03)",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 12px 30px rgba(184,85,14,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.03)";
                  }}
                >
                  {/* Image */}
                  <div
                    style={{
                      height: "220px",
                      position: "relative",
                      overflow: "hidden",
                      backgroundColor: "#F5F0E6",
                    }}
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        backgroundColor: "rgba(255,255,255,0.92)",
                        backdropFilter: "blur(4px)",
                        padding: "4px 10px",
                        borderRadius: "12px",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        color: "#8B2500",
                        textTransform: "uppercase",
                      }}
                    >
                      {p.origin}
                    </span>
                  </div>

                  {/* Body */}
                  <div
                    style={{
                      padding: "18px",
                      display: "flex",
                      flexDirection: "column",
                      flexGrow: 1,
                      justifyContent: "space-between",
                      gap: "12px",
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          fontFamily: "var(--font-serif, Georgia)",
                          fontSize: "1.15rem",
                          fontWeight: 600,
                          margin: "0 0 6px",
                          color: "var(--color-text)",
                          lineHeight: 1.3,
                        }}
                      >
                        {p.name}
                      </h3>
                      <p
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--color-text-muted)",
                          margin: 0,
                          lineHeight: 1.5,
                        }}
                      >
                        {p.description}
                      </p>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: "8px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "1.2rem",
                          fontWeight: 700,
                          color: "var(--color-primary)",
                        }}
                      >
                        ₹{p.price.toLocaleString("en-IN")}
                      </span>
                      {p.originalPrice && (
                        <span
                          style={{
                            fontSize: "0.85rem",
                            color: "var(--color-text-light)",
                            textDecoration: "line-through",
                          }}
                        >
                          ₹{p.originalPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        type="button"
                        className="btn-heritage-primary"
                        style={{
                          flexGrow: 1,
                          padding: "10px",
                          fontSize: "0.85rem",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                        }}
                        onClick={() => handleAddToCart(p)}
                      >
                        <FiShoppingBag size={15} /> Add to Bag
                      </button>

                      <button
                        type="button"
                        className="btn-heritage-secondary"
                        style={{
                          padding: "10px",
                          borderRadius: "var(--radius-sm)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                        title="Read Cultural Story"
                        onClick={() => setStoryModal(p)}
                      >
                        <FiInfo size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Story Modal */}
        {storyModal && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.7)",
              backdropFilter: "blur(4px)",
              zIndex: 3000,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
            }}
            onClick={() => setStoryModal(null)}
          >
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "20px",
                maxWidth: "520px",
                width: "100%",
                padding: "28px",
                position: "relative",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
                onClick={() => setStoryModal(null)}
              >
                <FiX size={20} />
              </button>

              <img
                src={storyModal.image}
                alt={storyModal.name}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "12px",
                  marginBottom: "16px",
                }}
              />

              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#B8550E",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                }}
              >
                CULTURAL ORIGIN: {storyModal.origin}
              </span>

              <h3
                style={{
                  fontFamily: "var(--font-serif, Georgia)",
                  fontSize: "1.5rem",
                  margin: "6px 0 12px",
                }}
              >
                {storyModal.name}
              </h3>

              <p
                style={{
                  fontSize: "0.92rem",
                  color: "var(--color-text)",
                  lineHeight: 1.7,
                  marginBottom: "20px",
                }}
              >
                {storyModal.description}
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#059669",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  marginBottom: "20px",
                }}
              >
                <FiCheck size={16} /> 100% Genuine Handcrafted Artisan Origin
              </div>

              <button
                type="button"
                className="btn-heritage-primary"
                style={{ width: "100%", padding: "12px" }}
                onClick={() => {
                  handleAddToCart(storyModal);
                  setStoryModal(null);
                }}
              >
                <FiShoppingBag size={16} /> Add to Shopping Bag — ₹{storyModal.price}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
