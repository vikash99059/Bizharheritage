import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiMenu,
  FiX,
  FiChevronDown,
  FiMapPin,
  FiTag,
  FiDownload
} from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import biharlogo from "../pages/jharkhandimage/BiZhar Heritage logo .png";
import SearchBar from "./SearchBar";
import MegaMenu from "./MegaMenu";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const megaMenuTimeoutRef = useRef(null);

  // Track scroll position for compact sticky effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update Cart & Wishlist counts live from localStorage
  const updateCounts = () => {
    try {
      // 1. Cart Count
      const savedCart = localStorage.getItem("cart");
      const savedHandicraftCart = localStorage.getItem("handicraft_cart");

      let count = 0;
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          count = parsed.reduce((sum, item) => sum + (item.quantity || 1), 0);
        }
      } else if (savedHandicraftCart) {
        const parsed = JSON.parse(savedHandicraftCart);
        if (Array.isArray(parsed)) {
          count = parsed.reduce((sum, item) => sum + (item.quantity || 1), 0);
        }
      }
      setCartCount(count);

      // 2. Wishlist Count
      const savedWishlist = localStorage.getItem("handicraft_wishlist");
      if (savedWishlist) {
        const parsed = JSON.parse(savedWishlist);
        if (Array.isArray(parsed)) {
          setWishlistCount(parsed.length);
        }
      } else {
        setWishlistCount(0);
      }
    } catch (err) {
      console.error("Failed to parse cart/wishlist counts:", err);
    }
  };

  useEffect(() => {
    updateCounts();
    window.addEventListener("cartUpdated", updateCounts);
    window.addEventListener("wishlistUpdated", updateCounts);
    window.addEventListener("storage", updateCounts);
    return () => {
      window.removeEventListener("cartUpdated", updateCounts);
      window.removeEventListener("wishlistUpdated", updateCounts);
      window.removeEventListener("storage", updateCounts);
    };
  }, []);

  // Close drawers and mega menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
  }, [location.pathname]);

  const handleMegaMenuEnter = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    setIsMegaMenuOpen(true);
  };

  const handleMegaMenuLeave = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 150);
  };

  return (
    <>
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="heritage-topbar">
        <div className="heritage-topbar-inner">
          <div className="heritage-topbar-badge">
            <span className="heritage-topbar-text">
              Authentic Handmade • Indian Heritage • Artisan Crafted
            </span>
          </div>
          <div className="heritage-topbar-right">
            <span className="heritage-topbar-item">
              <FiMapPin size={12} /> Pan-India Express Delivery
            </span>
            <span className="heritage-topbar-separator">|</span>
            <Link to="/Art" className="heritage-topbar-link">
              Meet 200+ Rural Artisans
            </Link>
            <span className="heritage-topbar-separator">|</span>
            <a
              href="https://github.com/vikash99059/Bizhar-Heritage-Mobile/releases/download/v1.0.0/BizharHeritage.apk"
              target="_blank"
              rel="noopener noreferrer"
              className="heritage-topbar-download"
              title="Download BiZhar Heritage Android App"
            >
              <FiDownload size={12} /> Download App
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER (Sticky Container) */}
      <header className={`heritage-header-main ${isScrolled ? "scrolled" : ""}`}>
        {/* TIER ONE: Main Marketplace Header */}
        <div className="heritage-header-tier-one">
          <div className="heritage-header-container">
            {/* LEFT: Mobile Menu Button + Logo & Brand Identity */}
            <div className="heritage-nav-left-group">
              <button
                className="heritage-mobile-menu-btn"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open Navigation Menu"
                type="button"
              >
                <FiMenu size={22} />
              </button>

              <div className="heritage-nav-brand">
                <Link to="/" className="heritage-brand-link">
                  <img
                    src={biharlogo}
                    alt="BiZhar Heritage Logo"
                    className="heritage-brand-logo"
                  />
                  <div className="heritage-brand-meta">
                    <span className="heritage-brand-name">BiZhar Heritage</span>
                    <span className="heritage-brand-tagline">Craft & Culture of India</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* CENTER: Large Marketplace Search Bar (Desktop) */}
            <div className="heritage-nav-search-bar heritage-desktop-search" onClick={() => setIsSearchOpen(true)}>
              <FiSearch className="heritage-search-icon" size={17} />
              <input
                type="text"
                readOnly
                placeholder="Search products, handicrafts, home décor, paintings..."
                className="heritage-search-trigger-input"
              />
              <span className="heritage-search-btn-label">Search</span>
            </div>

            {/* RIGHT: User Actions (Location, Account, Wishlist, Cart) */}
            <div className="heritage-nav-actions">
              {/* Location Pill */}
              <div className="heritage-action-pill-location" title="Delivery Location: India">
                <FiMapPin size={16} className="heritage-gold-accent" />
                <div className="heritage-location-meta">
                  <span className="heritage-location-label">Deliver to</span>
                  <span className="heritage-location-value">India (All Pincodes)</span>
                </div>
              </div>

              {/* Account / Profile */}
              <Link
                to="/profile"
                className="heritage-action-btn heritage-desktop-action"
                title="My Account"
                aria-label="Account"
              >
                {/* <div className="heritage-icon-wrapper">
                  <FiUser size={19} />
                </div> */}
                {/* <span className="heritage-action-text">Account</span> */}
              </Link>

              {/* Wishlist */}
              <Link
                to="/cart?tab=wishlist"
                className="heritage-action-btn"
                title="My Wishlist"
                aria-label="Wishlist"
              >
                <div className="heritage-icon-wrapper">
                  <FiHeart size={19} />
                  {wishlistCount > 0 && (
                    <span className="heritage-badge-bubble">{wishlistCount}</span>
                  )}
                </div>
                <span className="heritage-action-text">Wishlist</span>
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="heritage-action-btn heritage-action-cart"
                title="Shopping Bag"
                aria-label="Cart"
              >
                <div className="heritage-icon-wrapper">
                  <FiShoppingBag size={19} />
                  {cartCount > 0 && (
                    <span className="heritage-badge-bubble">{cartCount}</span>
                  )}
                </div>
                <span className="heritage-action-text">
                  Bag {cartCount > 0 && `(${cartCount})`}
                </span>
              </Link>

              {/* Download App Button */}
              <a
                href="https://github.com/vikash99059/Bizhar-Heritage-Mobile/releases/download/v1.0.0/BizharHeritage.apk"
                target="_blank"
                rel="noopener noreferrer"
                className="heritage-action-btn heritage-action-download"
                title="Download BiZhar Heritage Android App"
              >
                <div className="heritage-icon-wrapper">
                  <FiDownload size={18} />
                </div>
                <span className="heritage-action-text">App</span>
              </a>
            </div>
          </div>

          {/* MOBILE FULL-WIDTH SEARCH ROW */}
          <div className="heritage-mobile-search-row">
            <div className="heritage-nav-search-bar" onClick={() => setIsSearchOpen(true)}>
              <FiSearch className="heritage-search-icon" size={16} />
              <input
                type="text"
                readOnly
                placeholder="Search handicrafts, folk art, décor..."
                className="heritage-search-trigger-input"
              />
              <span className="heritage-search-btn-label">Search</span>
            </div>
          </div>
        </div>

        {/* 3. SECOND NAVIGATION BAR (Desktop Category & Discovery Links) */}
        <div className="heritage-header-tier-two">
          <div className="heritage-header-container">
            <nav className="heritage-subnav">
              <ul className="heritage-subnav-list">
                {/* Home */}
                <li className="heritage-subnav-item">
                  <Link
                    to="/"
                    className={`heritage-subnav-link ${location.pathname === "/" ? "active" : ""}`}
                  >
                    Home
                  </Link>
                </li>

                {/* Shop All */}
                <li className="heritage-subnav-item">
                  <Link
                    to="/all-products"
                    className={`heritage-subnav-link ${location.pathname === "/all-products" ? "active" : ""}`}
                  >
                    Shop
                  </Link>
                </li>

                {/* Categories with Mega Menu Trigger */}
                <li
                  className={`heritage-subnav-item has-megamenu ${isMegaMenuOpen ? "megamenu-open" : ""}`}
                  onMouseEnter={handleMegaMenuEnter}
                  onMouseLeave={handleMegaMenuLeave}
                >
                  <button
                    type="button"
                    className="heritage-subnav-link heritage-category-trigger"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMegaMenuOpen((prev) => !prev);
                    }}
                    aria-expanded={isMegaMenuOpen}
                    aria-haspopup="true"
                  >
                    Categories <FiChevronDown size={14} className={`heritage-chevron ${isMegaMenuOpen ? "rotated" : ""}`} />
                  </button>

                  {/* Mega Menu Dropdown */}
                  <MegaMenu
                    isOpen={isMegaMenuOpen}
                    onClose={() => setIsMegaMenuOpen(false)}
                    onMouseEnter={handleMegaMenuEnter}
                    onMouseLeave={handleMegaMenuLeave}
                  />
                </li>

                {/* What We Offer */}
                <li className="heritage-subnav-item">
                  <Link
                    to="/what-we-offer-bihar"
                    className={`heritage-subnav-link ${location.pathname.startsWith("/what-we-offer") ? "active" : ""}`}
                  >
                    What We Offer
                  </Link>
                </li>

                {/* Bihar */}
                {/* <li className="heritage-subnav-item">
                  <Link
                    to="/biharmarket"
                    className={`heritage-subnav-link ${location.pathname === "/biharmarket" || location.pathname === "/about-bihar" ? "active" : ""}`}
                  >
                    Bihar
                  </Link>
                </li> */}

                {/* Jharkhand */}
                {/* <li className="heritage-subnav-item">
                  <Link
                    to="/about-jharkhand"
                    className={`heritage-subnav-link ${location.pathname === "/about-jharkhand" ? "active" : ""}`}
                  >
                    Jharkhand
                  </Link>
                </li> */}

                {/* Heritage Chronicles */}
                {/* <li className="heritage-subnav-item">
                  <Link
                    to="/blog"
                    className={`heritage-subnav-link ${location.pathname === "/blog" ? "active" : ""}`}
                  >
                    Heritage
                  </Link>
                </li> */}

                {/* Our Story */}
                <li className="heritage-subnav-item">
                  <Link
                    to="/NewAbout"
                    className={`heritage-subnav-link ${location.pathname === "/NewAbout" ? "active" : ""}`}
                  >
                    Our Story
                  </Link>
                </li>

                {/* Artisans */}
                {/* <li className="heritage-subnav-item">
                  <Link
                    to="/Art"
                    className={`heritage-subnav-link ${location.pathname === "/Art" ? "active" : ""}`}
                  >
                    Artisans
                  </Link>
                </li> */}

                {/* Offers */}
                <li className="heritage-subnav-item">
                  <Link
                    to="/all-products?discount=true"
                    className="heritage-subnav-link heritage-offers-link"
                  >
                    <FiTag size={13} /> Offers
                  </Link>
                </li>

                {/* Krishnmayi Organic & Download App */}
                <li className="heritage-subnav-item ms-auto heritage-subnav-actions-group">
                  <Link
                    to="/Krishmayihomepage"
                    className="heritage-subnav-pill"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Krishnmayi
                  </Link>
                  <a
                    href="https://github.com/vikash99059/Bizhar-Heritage-Mobile/releases/download/v1.0.0/BizharHeritage.apk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="heritage-subnav-download-pill"
                    title="Download BiZhar Heritage Android App (APK)"
                  >
                    <FiDownload size={13} />
                    Download App
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* 4. GLOBAL SEARCH MODAL OVERLAY */}
      <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* 5. MOBILE NAVIGATION DRAWER */}
      <div
        className={`heritage-mobile-drawer-overlay ${isMobileMenuOpen ? "open" : ""}`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div className="heritage-mobile-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="heritage-drawer-header">
            <div className="heritage-drawer-brand">
              <img src={biharlogo} alt="BiZhar Heritage" className="heritage-drawer-logo" />
              <div>
                <span className="heritage-drawer-name">BiZhar Heritage</span>
                <span className="heritage-drawer-tagline">Living Indian Craft</span>
              </div>
            </div>
            <button
              className="heritage-drawer-close"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <FiX size={20} />
            </button>
          </div>

          <div className="heritage-drawer-nav">
            <Link to="/" className="heritage-drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </Link>
            <Link to="/all-products" className="heritage-drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
              Shop All Handcrafted
            </Link>
            <Link to="/what-we-offer-bihar" className="heritage-drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
              What We Offer (Categories)
            </Link>
            {/* <Link to="/biharmarket" className="heritage-drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
              Bihar Heritage & Crafts
            </Link> */}
            {/* <Link to="/what-we-offer-jharkhand" className="heritage-drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
              Jharkhand Tribal Arts
            </Link> */}
            {/* <Link to="/profile" className="heritage-drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
              My Account & Orders
            </Link> */}
            <Link to="/cart?tab=wishlist" className="heritage-drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
              Saved Wishlist {wishlistCount > 0 ? `(${wishlistCount})` : ""}
            </Link>
            <Link to="/cart" className="heritage-drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
              Shopping Bag {cartCount > 0 ? `(${cartCount})` : ""}
            </Link>
            <Link to="/NewAbout" className="heritage-drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
              Our Story & Mission
            </Link>
            {/* <Link to="/Art" className="heritage-drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
              Artisan Stories & Makers
            </Link> */}
            {/* <Link to="/blog" className="heritage-drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
              Heritage Chronicles
            </Link> */}
            <Link to="/contact" className="heritage-drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
              Contact & Inquiry
            </Link>
            <Link
              to="/Krishmayihomepage"
              className="heritage-drawer-link heritage-drawer-highlight"
              onClick={() => setIsMobileMenuOpen(false)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Krishnmayi Organic
            </Link>

            <a
              href="https://github.com/vikash99059/Bizhar-Heritage-Mobile/releases/download/v1.0.0/BizharHeritage.apk"
              target="_blank"
              rel="noopener noreferrer"
              className="heritage-drawer-link heritage-drawer-download"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FiDownload size={18} />
              <span>Download App (Android APK)</span>
            </a>
          </div>

          <div className="heritage-drawer-footer">
            <p className="heritage-drawer-motto">
              "Celebrating India's living heritage through craft."
            </p>
            <div className="heritage-drawer-socials">
              <a
                href="https://www.facebook.com/people/Bizhar-Heritag-E/61586597638647/"
                target="_blank"
                rel="noopener noreferrer"
                className="heritage-drawer-social-icon"
                aria-label="Facebook"
              >
                <FaFacebookF size={13} />
              </a>
              <a
                href="https://www.instagram.com/bizharheritage/"
                target="_blank"
                rel="noopener noreferrer"
                className="heritage-drawer-social-icon"
                aria-label="Instagram"
              >
                <FaInstagram size={13} />
              </a>
              <a
                href="https://x.com/BiZharheritage"
                target="_blank"
                rel="noopener noreferrer"
                className="heritage-drawer-social-icon"
                aria-label="Twitter X"
              >
                <FaXTwitter size={13} />
              </a>
              <a
                href="https://www.linkedin.com/company/bizhar-heritage/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="heritage-drawer-social-icon"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={13} />
              </a>
              <a
                href="https://youtube.com/@bizharheritage"
                target="_blank"
                rel="noopener noreferrer"
                className="heritage-drawer-social-icon"
                aria-label="YouTube"
              >
                <FaYoutube size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
