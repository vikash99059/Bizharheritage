import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { FiSliders, FiX, FiChevronRight, FiChevronDown } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";
import ProductSkeleton from "../components/ProductSkeleton";
import Breadcrumbs from "../components/Breadcrumbs";
import "./Allproduct.css";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

export default function Whatweofferbihar() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openCategories, setOpenCategories] = useState({});
  const [priceRange, setPriceRange] = useState({ min: 0, max: 15000 });
  const [maxFilter, setMaxFilter] = useState(15000);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const rawList = Array.isArray(data) ? data : (data.products || []);
        const filtered = rawList.filter((p) => p.category?.name !== "कृष्णमयी");
        
        const formatted = filtered.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.sell_price || item.price,
          sell_price: item.sell_price || item.price,
          originalPrice: item.original_price,
          original_price: item.original_price,
          discount: item.original_price
            ? Math.round(((item.original_price - (item.sell_price || item.price)) / item.original_price) * 100)
            : 0,
          image: item.images?.[0]?.url || item.images?.[0],
          images: item.images?.map((img) => (typeof img === "string" ? img : img.url)) || [],
          category: item.category?.name || "Handicrafts",
          subcategory: item.sub_category?.name || null,
          rating: 4.8,
          description: item.description,
        }));

        setProducts(formatted);

        if (formatted.length > 0) {
          const prices = formatted.map((p) => p.price || 0).filter((p) => p > 0);
          const maxP = Math.max(...prices, 5000);
          setPriceRange({ min: 0, max: maxP });
          setMaxFilter(maxP);
        }

        // Build dynamic hierarchical categories map
        const catMap = {};
        formatted.forEach((p) => {
          if (!catMap[p.category]) {
            catMap[p.category] = new Set();
          }
          if (p.subcategory) {
            catMap[p.category].add(p.subcategory);
          }
        });

        const categoriesWithSub = {};
        Object.keys(catMap).forEach((cat) => {
          categoriesWithSub[cat] = Array.from(catMap[cat]);
        });
        setCategories(categoriesWithSub);

        const initialOpenState = {};
        Object.keys(categoriesWithSub).forEach((cat) => {
          initialOpenState[cat] = true;
        });
        setOpenCategories(initialOpenState);

        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading products:", error);
        setLoading(false);
      });
  }, []);

  const toggleCategory = (cat) => {
    setOpenCategories((prev) => ({
      ...prev,
      [cat]: !prev[cat],
    }));
  };

  const handleCategorySelect = (category, subcategory = null) => {
    setSelectedCategory(category);
    setSelectedSubcategory(subcategory);
    setIsMobileFilterOpen(false);
  };

  const filteredProducts = products.filter((item) => {
    if (selectedCategory !== "All" && item.category !== selectedCategory) {
      return false;
    }
    if (selectedSubcategory && item.subcategory !== selectedSubcategory) {
      return false;
    }
    if (item.price > maxFilter) {
      return false;
    }
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Bihar Heritage Crafts & Masterpieces | Madhubani, Sikki & Tikuli Art | BiZhar Heritage</title>
        <meta
          name="description"
          content="Explore handcrafted Bihar artisan treasures — certified Madhubani paintings, Tikuli craft, Sikki golden grass decor, Manjusha folk art, and Tussar silk."
        />
        <meta
          name="keywords"
          content="Bihar handicrafts, Madhubani paintings, Sikki grass art, Tikuli craft, Manjusha art, Bihar artisan decor"
        />
        <link rel="canonical" href="https://www.bizharheritage.com/what-we-offer-bihar" />

        {/* OpenGraph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BiZhar Heritage" />
        <meta property="og:title" content="Bihar Heritage Crafts & Masterpieces | BiZhar Heritage" />
        <meta property="og:description" content="Explore handcrafted Bihar artisan treasures — certified Madhubani paintings, Tikuli craft, Sikki grass decor, and Manjusha folk art." />
        <meta property="og:url" content="https://www.bizharheritage.com/what-we-offer-bihar" />
        <meta property="og:image" content="https://www.bizharheritage.com/og-image.jpg" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bihar Heritage Crafts & Masterpieces | BiZhar Heritage" />
        <meta name="twitter:description" content="Explore handcrafted Bihar artisan treasures — certified Madhubani paintings, Tikuli craft, and Sikki grass decor." />
        <meta name="twitter:image" content="https://www.bizharheritage.com/og-image.jpg" />
      </Helmet>

      <div className="heritage-shop-page">
        {/* Banner */}
        <div className="heritage-shop-banner">
          <div className="heritage-container">
            <Breadcrumbs items={[{ label: "What We Offer" }, { label: selectedCategory !== "All" ? selectedCategory : "Complete Offerings" }]} />
            <div className="heritage-shop-banner-text">
              <h1 className="heritage-shop-title">What We Offer</h1>
              <p className="heritage-shop-desc">
                Explore handcrafted products, heritage collections and artisan creations created with centuries of living Indian tradition.
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="heritage-container">
          <div className="heritage-shop-body-layout">
            {/* Mobile Filter Backdrop */}
            {isMobileFilterOpen && (
              <div
                style={{
                  position: "fixed",
                  inset: 0,
                  backgroundColor: "rgba(0,0,0,0.5)",
                  zIndex: 998,
                }}
                onClick={() => setIsMobileFilterOpen(false)}
              />
            )}

            {/* Sidebar */}
            <aside className={`heritage-shop-filter-sidebar ${isMobileFilterOpen ? "open" : ""}`}>
              <div className="heritage-filter-header-bar">
                <span className="heritage-filter-heading">WHAT WE OFFER</span>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  style={{
                    display: "none",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                  className="heritage-mobile-filter-close"
                  aria-label="Close filters"
                >
                  <FiX size={18} />
                </button>
                {(selectedCategory !== "All" || selectedSubcategory || maxFilter < priceRange.max) && (
                  <button
                    type="button"
                    className="heritage-filter-clear-link"
                    onClick={() => {
                      setSelectedCategory("All");
                      setSelectedSubcategory(null);
                      setMaxFilter(priceRange.max);
                    }}
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Navigation Categories Tree */}
              <div className="heritage-filter-group">
                <span className="heritage-filter-group-title">Main Craft Categories</span>
                <ul className="heritage-filter-option-list">
                  <li
                    className={`heritage-filter-option ${selectedCategory === "All" ? "active" : ""}`}
                    onClick={() => handleCategorySelect("All")}
                  >
                    <span>All Offerings</span>
                    <span className="heritage-filter-badge">{products.length}</span>
                  </li>

                  {Object.keys(categories).map((cat) => {
                    const hasSub = categories[cat].length > 0;
                    const isOpen = openCategories[cat];
                    const isSelected = selectedCategory === cat;

                    return (
                      <div key={cat} style={{ display: "flex", flexDirection: "column" }}>
                        <div
                          className={`heritage-filter-option ${isSelected && !selectedSubcategory ? "active" : ""}`}
                          onClick={() => handleCategorySelect(cat)}
                        >
                          <span>{cat}</span>
                          {hasSub && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleCategory(cat);
                              }}
                              style={{ background: "none", border: "none", cursor: "pointer", padding: "2px" }}
                            >
                              {isOpen ? <FiChevronDown size={14} /> : <FiChevronRight size={14} />}
                            </button>
                          )}
                        </div>

                        {hasSub && isOpen && (
                          <div style={{ paddingLeft: "14px", display: "flex", flexDirection: "column", gap: "2px" }}>
                            {categories[cat].map((sub) => (
                              <div
                                key={sub}
                                className={`heritage-filter-option ${
                                  selectedSubcategory === sub ? "active" : ""
                                }`}
                                style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}
                                onClick={() => handleCategorySelect(cat, sub)}
                              >
                                <span>• {sub}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </ul>
              </div>

              {/* Price Filter */}
              <div className="heritage-filter-group">
                <span className="heritage-filter-group-title">Price Filter</span>
                <div className="heritage-price-labels">
                  <span>₹0</span>
                  <span className="heritage-price-active-val">₹{maxFilter.toLocaleString("en-IN")}</span>
                </div>
                <input
                  type="range"
                  className="heritage-price-slider"
                  min="0"
                  max={priceRange.max}
                  step="200"
                  value={maxFilter}
                  onChange={(e) => setMaxFilter(Number(e.target.value))}
                />
              </div>
            </aside>

            {/* Main Products Area */}
            <main className="heritage-shop-main-content">
              <div className="heritage-shop-toolbar">
                <div className="heritage-shop-count">
                  Showing <strong>{filteredProducts.length}</strong> handcrafted pieces
                </div>

                <button
                  type="button"
                  className="heritage-mobile-filter-trigger"
                  onClick={() => setIsMobileFilterOpen(true)}
                >
                  <FiSliders size={14} /> Categories
                </button>
              </div>

              {/* Active Filter Chips */}
              {(selectedCategory !== "All" || selectedSubcategory) && (
                <div className="heritage-active-filter-chips">
                  <span className="heritage-active-chip">
                    {typeof selectedCategory === "string" ? selectedCategory : selectedCategory?.name || "All"} {selectedSubcategory ? `• ${typeof selectedSubcategory === "string" ? selectedSubcategory : selectedSubcategory?.name}` : ""}
                    <FiX
                      onClick={() => {
                        setSelectedCategory("All");
                        setSelectedSubcategory(null);
                      }}
                    />
                  </span>
                </div>
              )}

              {/* Product Grid */}
              {loading ? (
                <ProductSkeleton count={8} />
              ) : filteredProducts.length > 0 ? (
                <div className="heritage-marketplace-product-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickView={(p) => setQuickViewProduct(p)}
                    />
                  ))}
                </div>
              ) : (
                <div className="heritage-shop-empty-state">
                  <h3>No creations found in this selection</h3>
                  <p>Try resetting the category filter or adjusting your price limits.</p>
                  <button
                    type="button"
                    className="btn-heritage-primary"
                    onClick={() => {
                      setSelectedCategory("All");
                      setSelectedSubcategory(null);
                      setMaxFilter(priceRange.max);
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              )}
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
}