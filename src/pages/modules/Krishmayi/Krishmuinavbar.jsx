import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FiArrowLeft,
  FiShoppingBag,
  FiHeart,
  FiMenu,
  FiX
} from "react-icons/fi";
import { BsWhatsapp } from "react-icons/bs";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import logoImage from "../../jharkhandimage/krish.png";
import "./Krishmuinavbar.css";

const Krishmuinavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateCounts = () => {
      try {
        const savedCart = localStorage.getItem("handicraft_cart") || localStorage.getItem("cart");
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          setCartCount(Array.isArray(parsed) ? parsed.reduce((sum, i) => sum + (i.quantity || 1), 0) : 0);
        } else {
          setCartCount(0);
        }

        const savedWishlist = localStorage.getItem("handicraft_wishlist");
        if (savedWishlist) {
          const parsed = JSON.parse(savedWishlist);
          setWishlistCount(Array.isArray(parsed) ? parsed.length : 0);
        } else {
          setWishlistCount(0);
        }
      } catch (e) {
        console.error("Count sync error:", e);
      }
    };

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

  return (
    <>
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Noto+Serif+Devanagari:wght@500;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Helmet>

      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="krish-topbar">
        <div className="krish-topbar-container">
          <div className="krish-topbar-left">
            <span className="krish-topbar-pill">NEW ORGANIC LAUNCH</span>
            <span className="krish-topbar-text">
              100% Pure Handcrafted & Hand-Painted Apparel by Master Artisans
            </span>
          </div>
          <div className="krish-topbar-right">
            <Link to="/" className="krish-topbar-back-link">
              <FiArrowLeft size={13} /> Return to BiZhar Heritage Marketplace
            </Link>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <header className={`krish-navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="krish-navbar-container">
          {/* LEFT: Logo & Brand Identity */}
          <div className="krish-nav-left">
            <button
              type="button"
              className="krish-mobile-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu size={22} />
            </button>

            <Link to="/Krishmayihomepage" className="krish-brand-link">
              <img src={logoImage} alt="Krishnmayi Logo" className="krish-brand-logo" />
              <div className="krish-brand-info">
                <span className="krish-brand-hindi">कृष्मयी</span>
                <span className="krish-brand-tagline">Living Organic Indian Heritage</span>
              </div>
            </Link>
          </div>

          {/* CENTER: Navigation Links */}
          <nav className="krish-nav-center">
            <ul className="krish-nav-links">
              <li>
                <Link to="/Krishmayihomepage" className="krish-nav-item active">
                  Home
                </Link>
              </li>
              <li>
                <a href="#featured-collection" className="krish-nav-item">
                  Sacred Wear
                </a>
              </li>
              <li>
                <a href="#masterpiece-spotlight" className="krish-nav-item">
                  Masterpiece
                </a>
              </li>
              <li>
                <a href="#signature-collection" className="krish-nav-item">
                  Signature Gallery
                </a>
              </li>
              <li>
                <Link to="/all-products" className="krish-nav-item krish-all-link">
                  All Products
                </Link>
              </li>
            </ul>
          </nav>

          {/* RIGHT: User Actions */}
          <div className="krish-nav-right">
            {/* Direct WhatsApp Concierge */}
            <a
              href="https://wa.me/919934394040?text=Hello%20Krishnmayi%20Team%2C%20I%20am%20interested%20in%20your%20organic%20handcrafted%20collection."
              target="_blank"
              rel="noopener noreferrer"
              className="krish-whatsapp-btn"
              title="Chat with Curator"
            >
              <BsWhatsapp size={15} />
              <span className="krish-whatsapp-text">Artisan Support</span>
            </a>

            {/* Wishlist */}
            <Link to="/cart?tab=wishlist" className="krish-action-icon-btn" title="My Wishlist">
              <FiHeart size={18} />
              {wishlistCount > 0 && <span className="krish-badge-count">{wishlistCount}</span>}
            </Link>

            {/* Cart Bag */}
            <Link to="/cart" className="krish-action-icon-btn krish-cart-btn" title="Shopping Bag">
              <FiShoppingBag size={18} />
              {cartCount > 0 && <span className="krish-badge-count">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </header>

      {/* 3. MOBILE MENU DRAWER */}
      <div className={`krish-drawer-overlay ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)}>
        <div className="krish-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="krish-drawer-header">
            <div className="krish-drawer-brand">
              <img src={logoImage} alt="Krishnmayi" className="krish-drawer-logo" />
              <div>
                <span className="krish-drawer-name">कृष्मयी Organic</span>
                <span className="krish-drawer-sub">Handcrafted by Indian Artisans</span>
              </div>
            </div>
            <button
              type="button"
              className="krish-drawer-close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close"
            >
              <FiX size={20} />
            </button>
          </div>

          <div className="krish-drawer-nav">
            <Link to="/" className="krish-drawer-link" onClick={() => setMenuOpen(false)}>
              ← Back to BiZhar Heritage Main
            </Link>
            <Link to="/Krishmayihomepage" className="krish-drawer-link active" onClick={() => setMenuOpen(false)}>
              Krishnmayi Home
            </Link>
            <a href="#featured-collection" className="krish-drawer-link" onClick={() => setMenuOpen(false)}>
              Sacred Wear Collection
            </a>
            <a href="#masterpiece-spotlight" className="krish-drawer-link" onClick={() => setMenuOpen(false)}>
              Curator's Masterpiece
            </a>
            <a href="#signature-collection" className="krish-drawer-link" onClick={() => setMenuOpen(false)}>
              Signature Collection
            </a>
            <Link to="/all-products" className="krish-drawer-link" onClick={() => setMenuOpen(false)}>
              Shop All Handcrafted (Marketplace)
            </Link>
            <Link to="/cart" className="krish-drawer-link" onClick={() => setMenuOpen(false)}>
              Shopping Bag {cartCount > 0 ? `(${cartCount})` : ""}
            </Link>
          </div>

          <div className="krish-drawer-footer">
            <p className="krish-drawer-motto">"Authentic sacred Indian craft for modern mindful living."</p>
            <div className="krish-drawer-socials">
              <a href="https://www.instagram.com/bizharheritage/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram size={14} />
              </a>
              <a href="https://www.facebook.com/people/Bizhar-Heritag-E/61586597638647/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebookF size={14} />
              </a>
              <a href="https://youtube.com/@bizharheritage" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <FaYoutube size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Krishmuinavbar;