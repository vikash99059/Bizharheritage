import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight, FiArrowRight } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";
import ProductSkeleton from "../components/ProductSkeleton";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

const HandicraftGallery = () => {
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("bestsellers");
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const sliderRef = useRef(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const rawList = Array.isArray(data) ? data : (data.products || []);
        const filtered = rawList.filter((p) => p.category?.name !== "कृष्णमयी");
        setProducts(filtered);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  const handleScroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = direction === "next" ? 280 : -280;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const displayedProducts = activeTab === "bestsellers" 
    ? products.slice(0, 10) 
    : products.slice().reverse().slice(0, 10);

  return (
    <section style={{ padding: "40px 0 48px", backgroundColor: "var(--color-surface, #FFFFFF)", borderBottom: "1px solid var(--color-border-subtle)" }}>
      <div className="heritage-container">
        {/* Section Header with Tabs */}
        <div className="heritage-section-header">
          <div className="heritage-section-header-content">
            <span className="heritage-eyebrow">ARTISANAL EXCELLENCE</span>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap", marginTop: "2px" }}>
              <button
                type="button"
                onClick={() => setActiveTab("bestsellers")}
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(1.5rem, 2.8vw, 2.1rem)",
                  fontWeight: activeTab === "bestsellers" ? "700" : "500",
                  color: activeTab === "bestsellers" ? "var(--color-text)" : "var(--color-text-light)",
                  borderBottom: activeTab === "bestsellers" ? "2px solid var(--color-primary)" : "none",
                  paddingBottom: "4px",
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
              >
                Best Sellers
              </button>
              <span style={{ color: "var(--color-border)", fontSize: "1.4rem" }}>/</span>
              <button
                type="button"
                onClick={() => setActiveTab("newarrivals")}
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(1.5rem, 2.8vw, 2.1rem)",
                  fontWeight: activeTab === "newarrivals" ? "700" : "500",
                  color: activeTab === "newarrivals" ? "var(--color-text)" : "var(--color-text-light)",
                  borderBottom: activeTab === "newarrivals" ? "2px solid var(--color-primary)" : "none",
                  paddingBottom: "4px",
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
              >
                New Arrivals
              </button>
            </div>
            <p className="heritage-section-subtitle">
              {activeTab === "bestsellers"
                ? "Timeless handicrafts most loved by connoisseurs of traditional Indian arts."
                : "Fresh masterstrokes directly from the workshops of our regional artisans."}
            </p>
          </div>

          {/* Controls & View All */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              type="button"
              onClick={() => handleScroll("prev")}
              aria-label="Previous products"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "1px solid var(--color-border)",
                backgroundColor: "var(--color-bg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-text)",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--color-primary)";
                e.currentTarget.style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--color-bg)";
                e.currentTarget.style.color = "var(--color-text)";
              }}
            >
              <FiChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={() => handleScroll("next")}
              aria-label="Next products"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "1px solid var(--color-border)",
                backgroundColor: "var(--color-bg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-text)",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--color-primary)";
                e.currentTarget.style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--color-bg)";
                e.currentTarget.style.color = "var(--color-text)";
              }}
            >
              <FiChevronRight size={18} />
            </button>

            <Link
              to="/all-products"
              className="heritage-view-all-link"
              style={{ marginLeft: "8px" }}
            >
              View All <FiArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Compact Product Carousel Strip */}
        {loading ? (
          <ProductSkeleton count={5} />
        ) : (
          <div
            ref={sliderRef}
            style={{
              display: "grid",
              gridAutoFlow: "column",
              gridAutoColumns: "clamp(180px, 20vw, 245px)",
              gap: "14px",
              overflowX: "auto",
              paddingBottom: "12px",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {displayedProducts.map((product) => (
              <div key={product.id} style={{ width: "100%", height: "100%" }}>
                <ProductCard
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </section>
  );
};

export default HandicraftGallery;
