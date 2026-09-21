import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHome, FiGrid, FiSearch, FiShoppingBag } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";
import SearchBar from "./SearchBar";
import "./MobileBottomNav.css";

const MobileBottomNav = ({ onOpenAI }) => {
  const location = useLocation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const updateCounts = () => {
    try {
      const savedCart = localStorage.getItem("cart");
      const savedHandicraftCart = localStorage.getItem("handicraft_cart");
      let count = 0;
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) count = parsed.reduce((sum, item) => sum + (item.quantity || 1), 0);
      } else if (savedHandicraftCart) {
        const parsed = JSON.parse(savedHandicraftCart);
        if (Array.isArray(parsed)) count = parsed.reduce((sum, item) => sum + (item.quantity || 1), 0);
      }
      setCartCount(count);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    updateCounts();
    window.addEventListener("cartUpdated", updateCounts);
    window.addEventListener("storage", updateCounts);
    return () => {
      window.removeEventListener("cartUpdated", updateCounts);
      window.removeEventListener("storage", updateCounts);
    };
  }, []);

  const handleOpenAI = (e) => {
    if (e) e.preventDefault();
    if (onOpenAI) onOpenAI();
    window.dispatchEvent(new CustomEvent("openBiZharAI"));
  };

  return (
    <>
      <nav className="heritage-mobile-bottom-nav">
        {/* 1. Home */}
        <Link
          to="/"
          className={`heritage-bottom-nav-item ${location.pathname === "/" ? "active" : ""}`}
        >
          <FiHome size={20} />
          <span>Home</span>
        </Link>

        {/* 2. Categories */}
        <Link
          to="/all-products"
          className={`heritage-bottom-nav-item ${location.pathname === "/all-products" || location.pathname.startsWith("/what-we-offer") ? "active" : ""}`}
        >
          <FiGrid size={20} />
          <span>Categories</span>
        </Link>

        {/* 3. Search */}
        <button
          type="button"
          className="heritage-bottom-nav-item"
          onClick={() => setIsSearchOpen(true)}
          aria-label="Search Catalog"
        >
          <FiSearch size={20} />
          <span>Search</span>
        </button>

        {/* 4. Bag */}
        <Link
          to="/cart"
          className={`heritage-bottom-nav-item ${location.pathname === "/cart" ? "active" : ""}`}
        >
          <div className="heritage-bottom-icon-wrap">
            <FiShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="heritage-bottom-badge">{cartCount}</span>
            )}
          </div>
          <span>Bag</span>
        </Link>

        {/* 5. AI Shopping Assistant */}
        <button
          type="button"
          className="heritage-bottom-nav-item heritage-bottom-ai-btn"
          onClick={handleOpenAI}
          aria-label="Ask BiZhar AI"
        >
          <div className="heritage-bottom-icon-wrap">
            <HiSparkles size={20} className="heritage-bottom-ai-icon" />
          </div>
          <span>AI</span>
        </button>
      </nav>

      {/* Global Search Dialog */}
      <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default MobileBottomNav;
