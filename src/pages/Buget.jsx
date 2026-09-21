import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight, FiArrowRight } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

const Buget = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const sliderRef = useRef(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const rawList = Array.isArray(data) ? data : (data.products || []);
        const filtered = rawList.filter((p) => {
          const price = p.sell_price || p.price || 0;
          return price > 0 && price <= 1000 && p.category?.name !== "कृष्णमयी";
        });
        setProducts(filtered);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching budget products:", error);
        setLoading(false);
      });
  }, []);

  const handleScroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = direction === "next" ? 280 : -280;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  if (loading || products.length === 0) return null;

  return (
    <section style={{ padding: "36px 0 44px", backgroundColor: "var(--color-surface, #FFFFFF)", borderBottom: "1px solid var(--color-border-subtle)" }}>
      <div className="heritage-container">
        {/* Section Header */}
        <div className="heritage-section-header">
          <div className="heritage-section-header-content">
            <span className="heritage-eyebrow">ACCESSIBLE TREASURES</span>
            <h2 className="heritage-section-title">Handcrafted Under ₹999</h2>
            <p className="heritage-section-subtitle">
              Authentic folk keepsakes, daily heritage gifts, and miniature artwork for every home.
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              type="button"
              onClick={() => handleScroll("prev")}
              aria-label="Previous items"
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
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("next")}
              aria-label="Next items"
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

        {/* Compact Carousel */}
        <div
          ref={sliderRef}
          style={{
            display: "grid",
            gridAutoFlow: "column",
            gridAutoColumns: "clamp(180px, 20vw, 245px)",
            gap: "14px",
            overflowX: "auto",
            paddingBottom: "10px",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {products.map((product) => (
            <div key={product.id} style={{ width: "100%", height: "100%" }}>
              <ProductCard
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            </div>
          ))}
        </div>
      </div>

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </section>
  );
};

export default Buget;