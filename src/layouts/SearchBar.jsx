import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiX, FiArrowRight } from "react-icons/fi";
import "./SearchBar.css";

const SearchBar = ({ isOpen = false, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Dynamically derive suggestion tags strictly from API categories and subcategories
  const suggestionTags = React.useMemo(() => {
    const tags = new Set();
    allProducts.forEach((p) => {
      if (p.category?.name && p.category.name !== "कृष्णमयी") tags.add(p.category.name);
      if (p.sub_category?.name) tags.add(p.sub_category.name);
    });
    return Array.from(tags).slice(0, 8);
  }, [allProducts]);

  // Fetch all products from existing API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products"
        );
        if (!response.ok) throw new Error("Failed to fetch products");
        const products = await response.json();
        setAllProducts(Array.isArray(products) ? products : []);
      } catch (error) {
        console.error("Error loading products for search:", error);
      }
    };

    fetchProducts();
  }, []);

  // Auto focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen && onClose) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Filter products based on query
  useEffect(() => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(() => {
      const q = searchTerm.toLowerCase().trim();
      const filtered = allProducts.filter((p) => {
        const nameMatch = p.name?.toLowerCase().includes(q);
        const catMatch = p.category?.name?.toLowerCase().includes(q) ||
          (typeof p.category === 'string' && p.category.toLowerCase().includes(q));
        const descMatch = p.description?.toLowerCase().includes(q);
        const skuMatch = p.sku?.toLowerCase().includes(q);
        return nameMatch || catMatch || descMatch || skuMatch;
      });

      setSearchResults(filtered.slice(0, 16));
      setIsSearching(false);
    }, 200);

    return () => clearTimeout(timer);
  }, [searchTerm, allProducts]);

  const handleProductClick = (productId) => {
    if (onClose) onClose();
    setSearchTerm("");
    navigate(`/product/${productId}`);
  };

  const handleTagClick = (tag) => {
    setSearchTerm(tag);
  };

  if (!isOpen) return null;

  return (
    <div className="heritage-search-overlay" onClick={onClose}>
      <div className="heritage-search-dialog" onClick={(e) => e.stopPropagation()}>
        {/* Search Header Input */}
        <div className="heritage-search-header">
          <FiSearch className="heritage-search-icon-main" size={24} />
          <input
            ref={inputRef}
            type="text"
            className="heritage-search-input-field"
            placeholder="Search handcrafted products, folk arts, home décor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            className="heritage-search-close-btn"
            onClick={onClose}
            aria-label="Close search"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Suggestion Chips */}
        <div className="heritage-search-tags">
          <span className="heritage-search-tags-label">Popular Searches:</span>
          {suggestionTags.map((tag, idx) => (
            <button
              key={idx}
              type="button"
              className="heritage-search-tag-chip"
              onClick={() => handleTagClick(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results Area */}
        <div className="heritage-search-results">
          {isSearching && (
            <div className="heritage-search-empty">Searching artisan creations...</div>
          )}

          {!isSearching && searchTerm.trim() && searchResults.length === 0 && (
            <div className="heritage-search-empty">
              <h4>No handcrafted pieces found for "{searchTerm}"</h4>
              <p>Try searching for "Madhubani", "Handloom", "Silk", or "Painting"</p>
            </div>
          )}

          {!isSearching && searchResults.length > 0 && (
            <div className="heritage-search-grid">
              {searchResults.map((product) => {
                const img =
                  product.images?.[0]?.url ||
                  product.images?.[0] ||
                  product.image ||
                  "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=500&auto=format&fit=crop&q=80";
                const cat =
                  typeof product.category === "string"
                    ? product.category
                    : product.category?.name || "Craft";
                const price = product.sell_price || product.price || 0;

                return (
                  <div
                    key={product.id}
                    className="heritage-search-item"
                    onClick={() => handleProductClick(product.id)}
                  >
                    <img
                      src={img}
                      alt={product.name}
                      className="heritage-search-item-thumb"
                    />
                    <div className="heritage-search-item-info">
                      <span className="heritage-search-item-cat">{cat}</span>
                      <h4 className="heritage-search-item-name">{product.name}</h4>
                      <span className="heritage-search-item-price">
                        ₹{Number(price).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
