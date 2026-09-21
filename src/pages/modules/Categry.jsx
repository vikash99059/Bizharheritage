import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiFolder } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";
import "./Categry.css";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

const CategorySection = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const products = await response.json();
        const rawList = Array.isArray(products) ? products : (products.products || []);

        const categoryMap = new Map();
        rawList.forEach((product) => {
          if (product.category && product.category.name && product.category.name !== "कृष्णमयी") {
            const catId = product.category.id || product.category.name;
            const catName = product.category.name;
            const catSlug = product.category.slug || catName;

            let img = "";
            if (product.images && product.images.length > 0) {
              img = typeof product.images[0] === "string" ? product.images[0] : (product.images[0].url || "");
            }

            const subName = typeof product.sub_category === "string" 
              ? product.sub_category 
              : (product.sub_category?.name || (typeof product.subcategory === "string" ? product.subcategory : product.subcategory?.name));

            if (!categoryMap.has(catName)) {
              categoryMap.set(catName, {
                id: catId,
                name: catName,
                slug: catSlug,
                image: img,
                count: 1,
                subcategories: subName && typeof subName === "string" ? [subName] : []
              });
            } else {
              const existing = categoryMap.get(catName);
              existing.count += 1;
              if (!existing.image && img) {
                existing.image = img;
              }
              if (subName && typeof subName === "string" && !existing.subcategories.includes(subName)) {
                existing.subcategories.push(subName);
              }
            }
          }
        });

        // Strict API data only — no dummy fallbacks
        const dynamicCategories = Array.from(categoryMap.values());
        if (isMounted) {
          setCategories(dynamicCategories);
        }
      } catch (err) {
        console.error("Failed to load categories:", err);
        if (isMounted) setError("Unable to load categories at this time.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchCategories();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleCategoryClick = (catName, subName = null) => {
    if (subName) {
      navigate(`/all-products?category=${encodeURIComponent(catName)}&subcategory=${encodeURIComponent(subName)}`);
    } else {
      navigate(`/all-products?category=${encodeURIComponent(catName)}`);
    }
  };

  return (
    <section className="heritage-category-section">
      <div className="heritage-container">
        {/* Section Header */}
        <div className="heritage-section-header">
          <div className="heritage-section-header-content">
            <span className="heritage-eyebrow">
              <HiSparkles size={13} style={{ color: "var(--color-gold)", marginRight: "4px" }} />
              AUTHENTIC ARTISAN CLUSTERS
            </span>
            <h2 className="heritage-section-title">Shop by Category</h2>
            <p className="heritage-section-subtitle">
              Browse genuine living traditions, crafted by master artisans across Bihar & Jharkhand.
            </p>
          </div>
          <Link to="/all-products" className="heritage-view-all-link">
            Explore All Handcrafted <FiArrowRight size={14} />
          </Link>
        </div>

        {/* Dynamic Category State Handling */}
        {loading ? (
          <div className="heritage-cat-skeleton-grid">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="heritage-cat-skeleton-card" />
            ))}
          </div>
        ) : error ? (
          <div className="heritage-cat-empty-state">
            <p>{error}</p>
          </div>
        ) : categories.length === 0 ? (
          <div className="heritage-cat-empty-state">
            <FiFolder size={32} style={{ color: "var(--color-text-subtle)", marginBottom: "8px" }} />
            <p>No categories currently available.</p>
          </div>
        ) : (
          <div className="heritage-dynamic-cat-grid">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="heritage-dynamic-cat-card"
                onClick={() => handleCategoryClick(cat.name)}
              >
                <div className="heritage-dynamic-cat-img-wrap">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="heritage-dynamic-cat-img"
                      loading="lazy"
                    />
                  ) : (
                    <div className="heritage-dynamic-cat-placeholder">
                      <FiFolder size={32} />
                    </div>
                  )}
                  <div className="heritage-dynamic-cat-overlay" />
                  <span className="heritage-dynamic-cat-badge">
                    {cat.count} {cat.count === 1 ? "Item" : "Items"}
                  </span>
                </div>

                <div className="heritage-dynamic-cat-info">
                  <h3 className="heritage-dynamic-cat-name">{cat.name}</h3>

                  {/* Subcategories preview pills if available */}
                  {cat.subcategories && cat.subcategories.length > 0 && (
                    <div className="heritage-dynamic-sub-pills">
                      {cat.subcategories.slice(0, 3).map((sub, sIdx) => {
                        const subLabel = typeof sub === "string" ? sub : sub?.name || "Craft";
                        return (
                          <span
                            key={sIdx}
                            className="heritage-dynamic-sub-pill"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCategoryClick(cat.name, subLabel);
                            }}
                          >
                            {subLabel}
                          </span>
                        );
                      })}
                      {cat.subcategories.length > 3 && (
                        <span className="heritage-dynamic-sub-more">
                          +{cat.subcategories.length - 3} more
                        </span>
                      )}
                    </div>
                  )}

                  <div className="heritage-dynamic-cat-action">
                    <span>Explore Collection</span>
                    <FiArrowRight size={13} className="heritage-dynamic-cat-arrow" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CategorySection;