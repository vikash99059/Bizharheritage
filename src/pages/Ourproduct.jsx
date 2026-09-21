import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

const Ourproduct = () => {
  const [productsByCategory, setProductsByCategory] = useState({});
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const rawList = Array.isArray(data) ? data : (data.products || []);
        
        // Group by category
        const grouped = {};
        rawList.forEach((p) => {
          const catName = p.category?.name || "Handcrafted Heritage";
          if (catName !== "कृष्णमयी") {
            if (!grouped[catName]) grouped[catName] = [];
            grouped[catName].push(p);
          }
        });

        setProductsByCategory(grouped);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching categorized products:", error);
        setLoading(false);
      });
  }, []);

  const categories = Object.keys(productsByCategory);

  if (loading || categories.length === 0) return null;

  return (
    <section style={{ padding: "40px 0 50px", backgroundColor: "var(--color-bg)" }}>
      <div className="heritage-container">
        {/* Section Header */}
        <div className="heritage-section-header">
          <div className="heritage-section-header-content">
            <span className="heritage-eyebrow">TRENDING COLLECTIONS</span>
            <h2 className="heritage-section-title">Regional Mastercrafts</h2>
            <p className="heritage-section-subtitle">
              Authentic living arts sourced straight from master artisan clusters across Bihar & Jharkhand.
            </p>
          </div>
          <Link to="/all-products" className="heritage-view-all-link">
            Explore All Collections <FiArrowRight size={14} />
          </Link>
        </div>

        {/* Render Prominent Category Shelves */}
        {categories.slice(0, 2).map((categoryName) => {
          const catProducts = productsByCategory[categoryName] || [];
          if (catProducts.length === 0) return null;

          return (
            <div key={categoryName} style={{ marginBottom: "36px" }}>
              {/* Category Subhead */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "16px",
                  paddingBottom: "8px",
                  borderBottom: "1px dashed var(--color-border)",
                }}
              >
                <div>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", color: "var(--color-text)", fontWeight: "600" }}>
                    {categoryName}
                  </h3>
                </div>

                <Link
                  to={`/all-products?category=${encodeURIComponent(categoryName)}`}
                  className="heritage-view-all-link"
                  style={{ fontSize: "0.8rem" }}
                >
                  View {catProducts.length} Pieces <FiArrowRight size={12} />
                </Link>
              </div>

              {/* Compact 5-column Grid */}
              <div className="heritage-compact-grid">
                {catProducts.slice(0, 5).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            </div>
          );
        })}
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

export default Ourproduct;