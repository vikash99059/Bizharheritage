import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiHeart, FiPlay, FiX, FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";
import Breadcrumbs from "../components/Breadcrumbs";
import "./Biharmarketpage.css";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

// const biharCraftStories = [
//   {
//     id: "madhubani",
//     title: "Madhubani (Mithila) Painting",
//     region: "Mithila / Madhubani, Bihar",
//     medium: "Neem twig, bamboo brush, natural dyes",
//     desc: "Originating when King Janaka commissioned artists for Sita's wedding, Madhubani art celebrates nature, deities, and cosmic harmony with intricate dual-line geometry.",
//     image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&auto=format&fit=crop&q=80",
//     tags: ["Mithila Heritage", "Women Cooperative", "GI Tagged"]
//   },
//   {
//     id: "tikuli",
//     title: "Tikuli Glass Craft",
//     region: "Patna, Bihar",
//     medium: "Enamel paint on wood & glass sheets",
//     desc: "An 800-year-old craft traditionally made as royal bindi adornments, now reimagined on coasters, jewellery cases, and decorative trays featuring exquisite Mughal and Maithili motifs.",
//     image: "https://images.unsplash.com/photo-1616628182501-87c21e5c8d3b?w=600&auto=format&fit=crop&q=80",
//     tags: ["Patna Craft", "Gold Foil Inlay", "Living Heritage"]
//   },
//   {
//     id: "manjusha",
//     title: "Manjusha Temple Art",
//     region: "Bhagalpur, Bihar",
//     medium: "Jute paper & natural pigment trio (Pink, Green, Yellow)",
//     desc: "Angika folk art recounting the legendary tale of Bihula-Bishahari with rhythmic line work, border patterns, and symbolic serpent motifs.",
//     image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?w=600&auto=format&fit=crop&q=80",
//     tags: ["Anga Region", "Storytelling Scroll", "Sacred Art"]
//   },
//   {
//     id: "sikki",
//     title: "Sikki Golden Grass Craft",
//     region: "Madhubani & Sitamarhi, Bihar",
//     medium: "Indigenous golden sikki grass (Zizanioides)",
//     desc: "A golden wild grass harvested post-monsoon and coiled into decorative vessels, idols, and bridal baskets embodying auspicious blessings.",
//     image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&auto=format&fit=crop&q=80",
//     tags: ["Golden Fiber", "Eco-Friendly", "Folk Tradition"]
//   }
// ];

const BiharMarketPage = () => {
  const [selectedSection, setSelectedSection] = useState("all");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const rawList = Array.isArray(data) ? data : (data.products || []);
        const filtered = rawList.filter((p) => p.category?.name !== "कृष्णमयी");
        setProducts(filtered);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load Bihar market products:", err);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Helmet>
        <title>Discover Bihar | Living Cultural Heritage & Artisan Traditions</title>
        <meta
          name="description"
          content="Explore the authentic living heritage of Bihar: Madhubani art, Tikuli craft, Manjusha paintings, and Sikki golden grass creations."
        />
      </Helmet>

      <div className="bihar-heritage-page">
        {/* 1. CULTURAL EDITORIAL HERO */}
        <div className="bihar-editorial-hero">
          <div className="heritage-container">
            <Breadcrumbs items={[{ label: "Discover Bihar", link: "/biharmarket" }]} />
            <div className="bihar-hero-content">
              <span className="heritage-eyebrow">LIVING CRADLE OF CIVILIZATION</span>
              <h1 className="bihar-hero-title">
                The Living Craft Heritage of Bihar
              </h1>
              <p className="bihar-hero-subtitle">
                From the sacred strokes of Mithila to the golden reeds of Sikki and the royal enamels of Patna, discover authentic pieces imbued with thousands of years of devotion.
              </p>
            </div>
          </div>
        </div>

        {/* 2. BODY LAYOUT: SIDEBAR + CONTENT */}
        <div className="heritage-container">
          <div className="bihar-layout-grid">
            {/* Sidebar Navigation */}
            <aside className="bihar-nav-sidebar">
              <div className="bihar-sidebar-card">
                <span className="bihar-sidebar-heading">EXPLORE BIHAR</span>
                <ul className="bihar-sidebar-menu">
                  <li
                    className={`bihar-sidebar-item ${selectedSection === "all" ? "active" : ""}`}
                    onClick={() => setSelectedSection("all")}
                  >
                    <span>Overview & All Crafts</span>
                    <FiArrowRight size={13} />
                  </li>
                  {/* {biharCraftStories.map((craft) => (
                    <li
                      key={craft.id}
                      className={`bihar-sidebar-item ${selectedSection === craft.id ? "active" : ""}`}
                      onClick={() => setSelectedSection(craft.id)}
                    >
                      <span>{craft.title}</span>
                      <FiArrowRight size={13} />
                    </li>
                  ))} */}
                  <li
                    className="bihar-sidebar-item"
                    onClick={() => setSelectedSection("all")}
                  >
                    <Link to="/about-bihar" style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span>History & Monuments</span>
                      <FiArrowRight size={13} />
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Artisan Impact Box */}
              <div className="bihar-impact-box">
                <span className="bihar-impact-tag">Ethical Sourcing</span>
                <h4>Empowering Rural Women</h4>
                <p>Over 80% of our Bihar collections are created by rural women artisans, ensuring direct financial independence.</p>
                <Link to="/Art" className="bihar-impact-link">
                  Meet the Artisans &rarr;
                </Link>
              </div>
            </aside>

            {/* Right Content Area */}
            <main className="bihar-main-content">
              {/* Craft Heritage Stories Showcase */}
              <div className="bihar-stories-section">
                <h3 className="bihar-section-heading">Renowned Craft Traditions</h3>
                <div className="bihar-craft-story-grid">
                  {/* {biharCraftStories
                    .filter((c) => selectedSection === "all" || selectedSection === c.id)
                    .map((craft) => (
                      <div key={craft.id} className="bihar-craft-card">
                        <div className="bihar-craft-img-wrap">
                          <img src={craft.image} alt={craft.title} className="bihar-craft-img" />
                          <div className="bihar-craft-pill">{craft.region}</div>
                        </div>
                        <div className="bihar-craft-body">
                          <h4 className="bihar-craft-title">{craft.title}</h4>
                          <span className="bihar-craft-medium">Medium: {craft.medium}</span>
                          <p className="bihar-craft-desc">{craft.desc}</p>
                          <div className="bihar-craft-tags">
                            {craft.tags.map((t, idx) => (
                              <span key={idx} className="bihar-craft-badge">
                                <FiCheckCircle size={10} /> {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))} */}
                </div>
              </div>

              {/* Handcrafted Products Grid */}
              <div className="bihar-products-section">
                <div className="heritage-section-header" style={{ marginTop: "36px" }}>
                  <div className="heritage-section-header-content">
                    <span className="heritage-eyebrow">SHOP BIHAR CREATIONS</span>
                    <h2 className="heritage-section-title">Available Handcrafted Artifacts</h2>
                  </div>
                  <Link to="/all-products" className="heritage-view-all-link">
                    View All {products.length} Pieces <FiArrowRight size={14} />
                  </Link>
                </div>

                <div className="heritage-compact-grid">
                  {products.slice(0, 8).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickView={(p) => setQuickViewProduct(p)}
                    />
                  ))}
                </div>
              </div>
            </main>
          </div>
        </div>

        {/* Quick View Modal */}
        {quickViewProduct && (
          <QuickViewModal
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
          />
        )}
      </div>
    </>
  );
};

export default BiharMarketPage;
