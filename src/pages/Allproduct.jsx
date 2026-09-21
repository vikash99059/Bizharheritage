import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiSliders, FiSearch, FiX, FiCheck, FiStar, FiFilter } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";
import ProductSkeleton from "../components/ProductSkeleton";
import Breadcrumbs from "../components/Breadcrumbs";
import { generateCategoryMeta, getProductPath } from "../utils/productSeo";
import "./Allproduct.css";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

function Allproduct() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Filters & Sorting state
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All");
  const [selectedSubCategory, setSelectedSubCategory] = useState("All");
  const [selectedRating, setSelectedRating] = useState(0);
  const [selectedDiscount, setSelectedDiscount] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [maxPriceFilter, setMaxPriceFilter] = useState(15000);
  const [priceBounds, setPriceBounds] = useState({ min: 0, max: 15000 });
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const observerRef = useRef();

  // 1. Fetch all products from existing API
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Failed to load products");
        const data = await response.json();
        const rawList = Array.isArray(data) ? data : (data.products || []);
        
        // Exclude internal category if applicable
        const filtered = rawList.filter((p) => p.category?.name !== "कृष्णमयी");
        setAllProducts(filtered);

        // Compute price bounds
        if (filtered.length > 0) {
          const prices = filtered.map((p) => p.sell_price || p.price || 0).filter((p) => p > 0);
          const maxP = Math.max(...prices, 5000);
          setPriceBounds({ min: 0, max: maxP });
          setMaxPriceFilter(maxP);
        }
      } catch (err) {
        console.error("Error loading products:", err);
        setError("Unable to load handcrafted products at this moment.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Helper functions for safe extraction and comparison
  const getCategoryName = (p) => {
    if (!p) return "";
    if (typeof p.category === "string") return p.category;
    return p.category?.name || p.category?.title || p.category_name || "";
  };

  const getSubCategoryName = (p) => {
    if (!p) return "";
    if (typeof p.sub_category === "string") return p.sub_category;
    if (typeof p.subcategory === "string") return p.subcategory;
    return p.sub_category?.name || p.subcategory?.name || p.subcategory_name || "";
  };

  const normalizeStr = (str) => {
    if (!str) return "";
    try {
      str = decodeURIComponent(str);
    } catch (e) {}
    return String(str)
      .replace(/\+/g, " ")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  };

  // Sync category, subcategory, and search term state with URL parameters
  useEffect(() => {
    const catFromUrl = searchParams.get("category");
    const subFromUrl = searchParams.get("subcategory") || searchParams.get("sub_category");
    const searchFromUrl = searchParams.get("search") || searchParams.get("q");

    if (catFromUrl) {
      setSelectedCategory(catFromUrl.replace(/\+/g, " "));
    } else {
      setSelectedCategory("All");
    }
    if (subFromUrl) {
      setSelectedSubCategory(subFromUrl.replace(/\+/g, " "));
    } else {
      setSelectedSubCategory("All");
    }
    if (searchFromUrl) {
      setSearchTerm(searchFromUrl.replace(/\+/g, " "));
    }
  }, [searchParams]);

  // Extract unique categories with product counts strictly from API data
  const categoriesList = useMemo(() => {
    const counts = {};
    allProducts.forEach((p) => {
      const cat = getCategoryName(p);
      if (cat) {
        counts[cat] = (counts[cat] || 0) + 1;
      }
    });

    return Object.keys(counts).map((cat) => ({
      name: cat,
      count: counts[cat],
    }));
  }, [allProducts]);

  // Resolved active category from API list if matched
  const activeCategoryObj = useMemo(() => {
    if (!selectedCategory || selectedCategory === "All") return null;
    const norm = normalizeStr(selectedCategory);
    return categoriesList.find((c) => normalizeStr(c.name) === norm) || null;
  }, [categoriesList, selectedCategory]);

  const displayCategoryTitle = activeCategoryObj 
    ? activeCategoryObj.name 
    : (selectedCategory !== "All" ? selectedCategory.replace(/\+/g, " ") : "Indian Handicrafts & Living Heritage");

  // Extract subcategories strictly for selected category from API data
  const subCategoriesList = useMemo(() => {
    if (selectedCategory === "All") return [];
    const normSelected = normalizeStr(selectedCategory);
    const subs = new Set();
    allProducts.forEach((p) => {
      const cat = getCategoryName(p);
      const sub = getSubCategoryName(p);
      if (normalizeStr(cat) === normSelected && sub) {
        subs.add(sub);
      }
    });
    return Array.from(subs);
  }, [allProducts, selectedCategory]);

  const getSubCategoryCount = useCallback((subName) => {
    const normSelected = normalizeStr(selectedCategory);
    const normSub = normalizeStr(subName);
    return allProducts.filter((p) => {
      const cat = getCategoryName(p);
      const sub = getSubCategoryName(p);
      const catMatch = !selectedCategory || selectedCategory === "All" || normalizeStr(cat) === normSelected;
      return catMatch && normalizeStr(sub) === normSub;
    }).length;
  }, [allProducts, selectedCategory]);

  // 2. Filter and Sort products
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...allProducts];

    // Filter by Category (normalized with smart fallback matching)
    if (selectedCategory && selectedCategory !== "All") {
      const normSelected = normalizeStr(selectedCategory);
      const categoryExists = categoriesList.some(
        (c) => normalizeStr(c.name) === normSelected
      );

      result = result.filter((p) => {
        const catName = getCategoryName(p);
        const catSlug = p.category?.slug || "";
        const subName = getSubCategoryName(p);
        const prodName = p.name || "";

        if (categoryExists) {
          return (
            normalizeStr(catName) === normSelected ||
            normalizeStr(catSlug) === normSelected
          );
        }

        // If not a direct category match, search across category, subcategory & product name
        return (
          normalizeStr(catName).includes(normSelected) ||
          normalizeStr(subName).includes(normSelected) ||
          normalizeStr(prodName).includes(normSelected)
        );
      });
    }

    // Filter by Subcategory (normalized)
    if (selectedSubCategory && selectedSubCategory !== "All") {
      const normSub = normalizeStr(selectedSubCategory);
      result = result.filter((p) => {
        const subName = getSubCategoryName(p);
        return normalizeStr(subName) === normSub;
      });
    }

    // Filter by Rating
    if (selectedRating > 0) {
      result = result.filter((p) => (p.rating || 4.8) >= selectedRating);
    }

    // Filter by Discount
    if (selectedDiscount > 0) {
      result = result.filter((p) => {
        const disc = p.original_price && p.sell_price 
          ? Math.round(((p.original_price - p.sell_price) / p.original_price) * 100) 
          : 0;
        return disc >= selectedDiscount;
      });
    }

    // Filter by In Stock
    if (inStockOnly) {
      result = result.filter((p) => p.in_stock !== false && (p.stock === undefined || p.stock > 0));
    }

    // Filter by Search Query
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      result = result.filter((p) => {
        const catName = getCategoryName(p);
        const subName = getSubCategoryName(p);
        return (
          p.name?.toLowerCase().includes(q) ||
          catName.toLowerCase().includes(q) ||
          subName.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q)
        );
      });
    }

    // Filter by Price
    result = result.filter((p) => {
      const price = p.sell_price || p.price || 0;
      return price <= maxPriceFilter;
    });

    // Sort
    if (sortBy === "price-low") {
      result.sort((a, b) => (a.sell_price || a.price || 0) - (b.sell_price || b.price || 0));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => (b.sell_price || b.price || 0) - (a.sell_price || a.price || 0));
    } else if (sortBy === "discount") {
      result.sort((a, b) => {
        const discA = a.original_price ? (a.original_price - a.sell_price) / a.original_price : 0;
        const discB = b.original_price ? (b.original_price - b.sell_price) / b.original_price : 0;
        return discB - discA;
      });
    } else if (sortBy === "rating") {
      result.sort((a, b) => (b.rating || 4.8) - (a.rating || 4.8));
    }

    return result;
  }, [
    allProducts,
    selectedCategory,
    selectedSubCategory,
    selectedRating,
    selectedDiscount,
    inStockOnly,
    searchTerm,
    maxPriceFilter,
    sortBy
  ]);

  // Paginated slice
  const itemsPerPage = 16;
  const paginatedProducts = useMemo(() => {
    const end = page * itemsPerPage;
    return filteredAndSortedProducts.slice(0, end);
  }, [filteredAndSortedProducts, page]);

  useEffect(() => {
    setHasMore(paginatedProducts.length < filteredAndSortedProducts.length);
  }, [paginatedProducts.length, filteredAndSortedProducts.length]);

  // Infinite scroll observer callback
  const lastProductRef = useCallback(
    (node) => {
      if (loading) return;
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prev) => prev + 1);
        }
      });
      if (node) observerRef.current.observe(node);
    },
    [loading, hasMore]
  );

  const handleCategorySelect = (categoryName) => {
    setSelectedCategory(categoryName);
    setSelectedSubCategory("All");
    setPage(1);
    const params = new URLSearchParams(searchParams);
    if (categoryName === "All") {
      params.delete("category");
      params.delete("subcategory");
      params.delete("sub_category");
    } else {
      params.set("category", categoryName);
      params.delete("subcategory");
      params.delete("sub_category");
    }
    setSearchParams(params);
  };

  const handleSubCategorySelect = (subName) => {
    setSelectedSubCategory(subName);
    setPage(1);
    const params = new URLSearchParams(searchParams);
    if (subName === "All") {
      params.delete("subcategory");
      params.delete("sub_category");
    } else {
      params.set("subcategory", subName);
    }
    setSearchParams(params);
  };

  const handleClearFilters = () => {
    setSelectedCategory("All");
    setSelectedSubCategory("All");
    setSelectedRating(0);
    setSelectedDiscount(0);
    setInStockOnly(false);
    setSearchTerm("");
    setSortBy("featured");
    setMaxPriceFilter(priceBounds.max);
    setSearchParams({});
    setPage(1);
    setIsMobileFilterOpen(false);
  };

  const catMeta = generateCategoryMeta(selectedCategory, selectedSubCategory, allProducts.length);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": catMeta.title,
    "description": catMeta.description,
    "url": catMeta.canonicalUrl,
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": allProducts.slice(0, 16).map((p, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "url": `https://www.bizharheritage.com${getProductPath(p)}`,
        "name": p.brand || p.name
      }))
    }
  };

  return (
    <>
      <Helmet>
        <title>{catMeta.title}</title>
        <meta name="description" content={catMeta.description} />
        <meta name="keywords" content={catMeta.keywords} />
        <link rel="canonical" href={catMeta.canonicalUrl} />

        {/* OpenGraph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BiZhar Heritage" />
        <meta property="og:title" content={catMeta.title} />
        <meta property="og:description" content={catMeta.description} />
        <meta property="og:url" content={catMeta.canonicalUrl} />
        <meta property="og:image" content="https://www.bizharheritage.com/og-image.jpg" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={catMeta.title} />
        <meta name="twitter:description" content={catMeta.description} />
        <meta name="twitter:image" content="https://www.bizharheritage.com/og-image.jpg" />

        {/* Collection Schema */}
        <script type="application/ld+json">{JSON.stringify(collectionSchema)}</script>
      </Helmet>

      <div className="heritage-shop-page">
        {/* Top Shop Banner / Header */}
        <div className="heritage-shop-banner">
          <div className="heritage-container">
            <Breadcrumbs items={[{ label: "Shop", link: "/all-products" }, { label: selectedCategory !== "All" ? displayCategoryTitle : "All Handcrafted Collections" }]} />
            <div className="heritage-shop-banner-text">
              <h1 className="heritage-shop-title">
                {displayCategoryTitle}
              </h1>
              <p className="heritage-shop-desc">
                Ethically sourced directly from certified artisan clusters across Bihar and Jharkhand. Every piece is authentic and rich in cultural memory.
              </p>
            </div>
          </div>
        </div>

        {/* Main Body */}
        <div className="heritage-container">
          <div className="heritage-shop-body-layout">
            {/* 1. LEFT FILTER SIDEBAR (Desktop) */}
            <aside className="heritage-shop-filter-sidebar">
              <div className="heritage-filter-header-bar">
                <span className="heritage-filter-heading">
                  <FiFilter size={15} /> Filters
                </span>
                {(selectedCategory !== "All" || selectedSubCategory !== "All" || selectedRating > 0 || selectedDiscount > 0 || inStockOnly || searchTerm || maxPriceFilter < priceBounds.max) && (
                  <button
                    type="button"
                    className="heritage-filter-clear-link"
                    onClick={handleClearFilters}
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div className="heritage-filter-group">
                <span className="heritage-filter-group-title">Categories</span>
                <ul className="heritage-filter-option-list">
                  <li
                    className={`heritage-filter-option ${selectedCategory === "All" ? "active" : ""}`}
                    onClick={() => handleCategorySelect("All")}
                  >
                    <span>All Collections</span>
                    <span className="heritage-filter-badge">{allProducts.length}</span>
                  </li>
                  {categoriesList.map((cat) => {
                    const isCatActive = selectedCategory !== "All" && normalizeStr(selectedCategory) === normalizeStr(cat.name);
                    return (
                      <li
                        key={cat.name}
                        className={`heritage-filter-option ${isCatActive ? "active" : ""}`}
                        onClick={() => handleCategorySelect(cat.name)}
                      >
                        <span>{cat.name}</span>
                        <span className="heritage-filter-badge">{cat.count}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Subcategory Filter (when category is selected) */}
              {subCategoriesList.length > 0 && (
                <div className="heritage-filter-group">
                  <span className="heritage-filter-group-title">Subcategories</span>
                  <ul className="heritage-filter-option-list">
                    <li
                      className={`heritage-filter-option ${selectedSubCategory === "All" ? "active" : ""}`}
                      onClick={() => handleSubCategorySelect("All")}
                    >
                      <span>All Subcategories</span>
                    </li>
                    {subCategoriesList.map((sub) => {
                      const isSubActive = selectedSubCategory !== "All" && normalizeStr(selectedSubCategory) === normalizeStr(sub);
                      return (
                        <li
                          key={sub}
                          className={`heritage-filter-option ${isSubActive ? "active" : ""}`}
                          onClick={() => handleSubCategorySelect(sub)}
                        >
                          <span>{sub}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Price Filter */}
              <div className="heritage-filter-group">
                <span className="heritage-filter-group-title">Price Range</span>
                <div className="heritage-price-labels">
                  <span>₹0</span>
                  <span className="heritage-price-active-val">₹{maxPriceFilter.toLocaleString("en-IN")}</span>
                </div>
                <input
                  type="range"
                  className="heritage-price-slider"
                  min="0"
                  max={priceBounds.max}
                  step="200"
                  value={maxPriceFilter}
                  onChange={(e) => {
                    setMaxPriceFilter(Number(e.target.value));
                    setPage(1);
                  }}
                />
              </div>

              {/* Rating Filter */}
              <div className="heritage-filter-group">
                <span className="heritage-filter-group-title">Customer Rating</span>
                <div className="heritage-radio-stack">
                  {[4, 3].map((star) => (
                    <label key={star} className="heritage-filter-radio-row">
                      <input
                        type="radio"
                        name="rating"
                        checked={selectedRating === star}
                        onChange={() => setSelectedRating(selectedRating === star ? 0 : star)}
                      />
                      <span className="heritage-rating-stars-label">
                        <FiStar size={13} className="heritage-star-fill" /> {star}★ & above
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Discount Filter */}
              <div className="heritage-filter-group">
                <span className="heritage-filter-group-title">Discounts & Offers</span>
                <div className="heritage-radio-stack">
                  {[20, 10].map((disc) => (
                    <label key={disc} className="heritage-filter-radio-row">
                      <input
                        type="radio"
                        name="discount"
                        checked={selectedDiscount === disc}
                        onChange={() => setSelectedDiscount(selectedDiscount === disc ? 0 : disc)}
                      />
                      <span>{disc}% and above</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Availability Filter */}
              <div className="heritage-filter-group">
                <label className="heritage-filter-checkbox-row">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                  />
                  <span>In Stock Only</span>
                </label>
              </div>
            </aside>

            {/* 2. RIGHT PRODUCTS MAIN AREA */}
            <main className="heritage-shop-main-content">
              {/* Toolbar */}
              <div className="heritage-shop-toolbar">
                <div className="heritage-shop-count">
                  Showing <strong>{filteredAndSortedProducts.length}</strong> handcrafted pieces
                </div>

                <div className="heritage-shop-toolbar-actions">
                  {/* Inline Search */}
                  <div className="heritage-shop-inline-search">
                    <FiSearch size={14} className="heritage-search-icon-sm" />
                    <input
                      type="text"
                      placeholder="Search in collection..."
                      value={searchTerm}
                      onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setPage(1);
                      }}
                    />
                    {searchTerm && (
                      <FiX
                        size={14}
                        className="heritage-search-clear-icon"
                        onClick={() => setSearchTerm("")}
                      />
                    )}
                  </div>

                  {/* Sort Select */}
                  <select
                    className="heritage-shop-sort-dropdown"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="featured">Sort by: Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="discount">Highest Discount</option>
                    <option value="rating">Top Rated</option>
                  </select>

                  {/* Mobile Filter Button */}
                  <button
                    type="button"
                    className="heritage-mobile-filter-trigger"
                    onClick={() => setIsMobileFilterOpen(true)}
                  >
                    <FiSliders size={14} /> Filters
                  </button>
                </div>
              </div>

              {/* Active Filter Chips */}
              {(selectedCategory !== "All" || selectedSubCategory !== "All" || selectedRating > 0 || selectedDiscount > 0 || inStockOnly || searchTerm || maxPriceFilter < priceBounds.max) && (
                <div className="heritage-active-filter-chips">
                  {selectedCategory !== "All" && (
                    <span className="heritage-active-chip">
                      Category: {typeof selectedCategory === "string" ? selectedCategory : selectedCategory?.name || "All"}
                      <FiX onClick={() => handleCategorySelect("All")} />
                    </span>
                  )}
                  {selectedSubCategory !== "All" && (
                    <span className="heritage-active-chip">
                      Subcategory: {typeof selectedSubCategory === "string" ? selectedSubCategory : selectedSubCategory?.name || "All"}
                      <FiX onClick={() => handleSubCategorySelect("All")} />
                    </span>
                  )}
                  {selectedRating > 0 && (
                    <span className="heritage-active-chip">
                      Rating: {selectedRating}★+
                      <FiX onClick={() => setSelectedRating(0)} />
                    </span>
                  )}
                  {selectedDiscount > 0 && (
                    <span className="heritage-active-chip">
                      Discount: {selectedDiscount}%+
                      <FiX onClick={() => setSelectedDiscount(0)} />
                    </span>
                  )}
                  {searchTerm && (
                    <span className="heritage-active-chip">
                      Query: "{searchTerm}"
                      <FiX onClick={() => setSearchTerm("")} />
                    </span>
                  )}
                  {maxPriceFilter < priceBounds.max && (
                    <span className="heritage-active-chip">
                      Max Price: ₹{maxPriceFilter.toLocaleString("en-IN")}
                      <FiX onClick={() => setMaxPriceFilter(priceBounds.max)} />
                    </span>
                  )}
                </div>
              )}

              {/* Dynamic Horizontal Subcategory Strip (when a category is active) */}
              {selectedCategory !== "All" && subCategoriesList.length > 0 && (
                <div className="heritage-subcat-filter-strip">
                  <div className="heritage-subcat-pills-scroll">
                    <button
                      type="button"
                      className={`heritage-subcat-pill-btn ${selectedSubCategory === "All" ? "active" : ""}`}
                      onClick={() => handleSubCategorySelect("All")}
                    >
                      All in {displayCategoryTitle}
                    </button>
                    {subCategoriesList.map((sub) => {
                      const isSubActive = selectedSubCategory !== "All" && normalizeStr(selectedSubCategory) === normalizeStr(sub);
                      return (
                        <button
                          key={sub}
                          type="button"
                          className={`heritage-subcat-pill-btn ${isSubActive ? "active" : ""}`}
                          onClick={() => handleSubCategorySelect(sub)}
                        >
                          {sub} <span className="heritage-subcat-count-pill">{getSubCategoryCount(sub)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Product Grid (Strict 4-column Desktop, 2-column Mobile) */}
              {loading ? (
                <ProductSkeleton count={8} />
              ) : paginatedProducts.length > 0 ? (
                <div className="heritage-marketplace-product-grid">
                  {paginatedProducts.map((product, index) => {
                    const isLast = index === paginatedProducts.length - 1;
                    return (
                      <div 
                        key={product.id} 
                        ref={isLast ? lastProductRef : null}
                        className="heritage-grid-item-wrapper"
                      >
                        <ProductCard
                          product={product}
                          onQuickView={(p) => setQuickViewProduct(p)}
                        />
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="heritage-shop-empty-state">
                  <div className="heritage-empty-icon-circle">
                    <FiSearch size={28} />
                  </div>
                  <h3>
                    {selectedSubCategory !== "All"
                      ? `No products found in "${selectedSubCategory}"`
                      : selectedCategory !== "All"
                      ? `No products found in "${displayCategoryTitle}"`
                      : "No handcrafted pieces found"}
                  </h3>
                  <p>
                    {selectedSubCategory !== "All"
                      ? `There are currently no items in the ${selectedSubCategory} subcategory. Try viewing all items in ${displayCategoryTitle} or clear filters.`
                      : "We couldn't find any artisan pieces matching your current filters. Try resetting your filters."}
                  </p>
                  <button
                    type="button"
                    className="btn-heritage-primary"
                    onClick={handleClearFilters}
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </main>
          </div>
        </div>

        {/* 3. MOBILE FILTER DRAWER BOTTOM SHEET */}
        {isMobileFilterOpen && (
          <div
            className="heritage-mobile-filter-backdrop"
            onClick={() => setIsMobileFilterOpen(false)}
          >
            <div
              className="heritage-mobile-filter-sheet"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="heritage-mobile-filter-sheet-header">
                <span className="heritage-filter-heading">Filters</span>
                <button
                  type="button"
                  className="heritage-sheet-close-btn"
                  onClick={() => setIsMobileFilterOpen(false)}
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="heritage-mobile-sheet-content">
                {/* Categories */}
                <div className="heritage-filter-group">
                  <span className="heritage-filter-group-title">Collections</span>
                  <div className="heritage-mobile-cat-chips">
                    <button
                      type="button"
                      className={`heritage-chip-btn ${selectedCategory === "All" ? "active" : ""}`}
                      onClick={() => handleCategorySelect("All")}
                    >
                      All ({allProducts.length})
                    </button>
                    {categoriesList.map((cat) => {
                      const isCatActive = selectedCategory !== "All" && normalizeStr(selectedCategory) === normalizeStr(cat.name);
                      return (
                        <button
                          key={cat.name}
                          type="button"
                          className={`heritage-chip-btn ${isCatActive ? "active" : ""}`}
                          onClick={() => handleCategorySelect(cat.name)}
                        >
                          {cat.name} ({cat.count})
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price Slider */}
                <div className="heritage-filter-group">
                  <span className="heritage-filter-group-title">Max Price: ₹{maxPriceFilter.toLocaleString("en-IN")}</span>
                  <input
                    type="range"
                    className="heritage-price-slider"
                    min="0"
                    max={priceBounds.max}
                    step="200"
                    value={maxPriceFilter}
                    onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="heritage-mobile-sheet-footer">
                <button
                  type="button"
                  className="btn-heritage-secondary"
                  style={{ flex: 1 }}
                  onClick={handleClearFilters}
                >
                  Reset
                </button>
                <button
                  type="button"
                  className="btn-heritage-primary"
                  style={{ flex: 1 }}
                  onClick={() => setIsMobileFilterOpen(false)}
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}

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

export default Allproduct;
