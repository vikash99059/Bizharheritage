import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiChevronRight, FiGrid } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";
import { getProductPath } from "../utils/productSeo";
import "./MegaMenu.css";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

const MegaMenu = ({ isOpen, onClose, onMouseEnter, onMouseLeave }) => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dynamically fetch and build taxonomy strictly from API data
  useEffect(() => {
    let isMounted = true;
    const loadCategories = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        if (response.ok) {
          const data = await response.json();
          const rawList = Array.isArray(data) ? data : (data.products || []);
          // Exclude internal category if applicable
          const validProducts = rawList.filter((p) => p.category?.name && p.category?.name !== "कृष्णमयी");
          if (isMounted) {
            setProductsData(validProducts);
          }
        }
      } catch (err) {
        console.warn("Error fetching dynamic categories for MegaMenu:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadCategories();
    return () => {
      isMounted = false;
    };
  }, []);

  // Derive categories and their subcategories strictly from the API response
  const { categoriesMap, categoryList } = useMemo(() => {
    const map = {};
    productsData.forEach((p) => {
      const catName = typeof p.category === "string" ? p.category : p.category?.name;
      if (!catName) return;
      if (!map[catName]) {
        map[catName] = {
          id: p.category?.id || catName,
          name: catName,
          slug: p.category?.slug || catName,
          subcategories: new Set(),
          sampleProduct: p,
          count: 0
        };
      }
      map[catName].count += 1;
      const subName = typeof p.sub_category === "string" 
        ? p.sub_category 
        : (p.sub_category?.name || (typeof p.subcategory === "string" ? p.subcategory : p.subcategory?.name));
      if (subName && typeof subName === "string") {
        map[catName].subcategories.add(subName);
      }
    });

    const list = Object.keys(map).map((catName) => ({
      name: catName,
      id: map[catName].id,
      slug: map[catName].slug,
      count: map[catName].count,
      subcategories: Array.from(map[catName].subcategories),
      sampleProduct: map[catName].sampleProduct
    }));

    return { categoriesMap: map, categoryList: list };
  }, [productsData]);

  // Set default active category once data loads
  useEffect(() => {
    if (categoryList.length > 0 && (!activeCategory || !categoriesMap[activeCategory])) {
      setActiveCategory(categoryList[0].name);
    }
  }, [categoryList, activeCategory, categoriesMap]);

  if (!isOpen) return null;

  const activeCategoryData = activeCategory ? categoriesMap[activeCategory] : null;
  const currentSubCategories = activeCategoryData ? Array.from(activeCategoryData.subcategories) : [];
  const spotlightProduct = activeCategoryData?.sampleProduct || productsData[0];

  return (
    <div
      className="heritage-megamenu-wrapper"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave || onClose}
    >
      <div className="heritage-megamenu-container">
        {loading ? (
          <div className="heritage-megamenu-loading">
            <div className="heritage-megamenu-skeleton-sidebar" />
            <div className="heritage-megamenu-skeleton-grid" />
          </div>
        ) : categoryList.length === 0 ? (
          <div className="heritage-megamenu-empty">
            <p>No categories available currently.</p>
          </div>
        ) : (
          <>
            {/* 1. Left Column: Dynamic Categories from API */}
            <div className="heritage-megamenu-left">
              <span className="heritage-megamenu-section-title">
                <HiSparkles size={13} className="heritage-gold-icon" /> Categories ({categoryList.length})
              </span>
              <ul className="heritage-megamenu-cat-list">
                {categoryList.map((cat) => (
                  <li
                    key={cat.name}
                    className={`heritage-megamenu-cat-item ${activeCategory === cat.name ? "active" : ""}`}
                    onMouseEnter={() => setActiveCategory(cat.name)}
                    onClick={() => setActiveCategory(cat.name)}
                  >
                    <span className="heritage-megamenu-cat-name">{cat.name}</span>
                    <span className="heritage-megamenu-cat-count">{cat.count}</span>
                    <FiChevronRight size={14} className="heritage-megamenu-arrow" />
                  </li>
                ))}
              </ul>

              <Link
                to="/all-products"
                className="heritage-megamenu-all-link"
                onClick={onClose}
              >
                <FiGrid size={13} style={{ marginRight: "6px" }} />
                View All Handcrafted &rarr;
              </Link>
            </div>

            {/* 2. Center Column: Dynamic Subcategories belonging ONLY to selected category */}
            <div className="heritage-megamenu-center">
              <div className="heritage-megamenu-header-row">
                <div>
                  <h4 className="heritage-megamenu-subheading">{activeCategory}</h4>
                  <p className="heritage-megamenu-subtext">
                    {activeCategoryData?.count || 0} handcrafted items directly from certified artisans
                  </p>
                </div>
                <Link
                  to={`/all-products?category=${encodeURIComponent(activeCategory || "")}`}
                  className="heritage-megamenu-viewall-btn"
                  onClick={onClose}
                >
                  View All {activeCategory}
                </Link>
              </div>

              {currentSubCategories.length > 0 ? (
                <div className="heritage-megamenu-grid">
                  {currentSubCategories.map((sub, idx) => {
                    const subLabel = typeof sub === "string" ? sub : sub?.name || "Craft";
                    return (
                      <Link
                        key={idx}
                        to={`/all-products?category=${encodeURIComponent(activeCategory || "")}&subcategory=${encodeURIComponent(subLabel)}`}
                        className="heritage-megamenu-sub-link"
                        onClick={onClose}
                      >
                        <span className="heritage-sub-bullet">•</span>
                        <span className="heritage-sub-name">{subLabel}</span>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="heritage-megamenu-no-subs">
                  <p>Explore all handcrafted creations in this category.</p>
                  <Link
                    to={`/all-products?category=${encodeURIComponent(activeCategory || "")}`}
                    className="heritage-megamenu-direct-link"
                    onClick={onClose}
                  >
                    Browse {activeCategory} Collection &rarr;
                  </Link>
                </div>
              )}
            </div>

            {/* 3. Right Column: Spotlight using real API product */}
            {spotlightProduct && (
              <div className="heritage-megamenu-right">
                <div className="heritage-megamenu-spotlight">
                  {spotlightProduct.images?.[0] && (
                    <div className="heritage-spotlight-img-wrap">
                      <img
                        src={typeof spotlightProduct.images[0] === "string" ? spotlightProduct.images[0] : spotlightProduct.images[0]?.url}
                        alt={`Featured ${spotlightProduct.name} - BiZhar Heritage`}
                        title={`${spotlightProduct.name} - Curator's Pick`}
                        className="heritage-spotlight-img"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <span className="heritage-spotlight-label">Curator's Pick</span>
                  <h5 className="heritage-spotlight-title">{spotlightProduct.name}</h5>
                  <div className="heritage-spotlight-price-row">
                    <span className="heritage-spotlight-price">
                      ₹{Number(spotlightProduct.sell_price || spotlightProduct.price || 0).toLocaleString("en-IN")}
                    </span>
                    {spotlightProduct.original_price && spotlightProduct.original_price > (spotlightProduct.sell_price || spotlightProduct.price) && (
                      <span className="heritage-spotlight-mrp">
                        ₹{Number(spotlightProduct.original_price).toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                  <Link
                    to={getProductPath(spotlightProduct)}
                    className="heritage-spotlight-cta"
                    onClick={onClose}
                  >
                    View Product Details <FiArrowRight size={13} />
                  </Link>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default MegaMenu;
