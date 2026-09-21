import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiHeart, FiEye, FiShoppingBag, FiStar, FiCheck } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { getProductPath } from "../utils/productSeo";
import "./ProductCard.css";

const ProductCard = ({ product, onQuickView }) => {
  const navigate = useNavigate();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  // Standardize item properties safely across all API schemas
  const id = product?.id;
  const name = product.name || product.title || "Handcrafted Piece";
  
  const category = 
    typeof product?.category === "string" 
      ? product.category 
      : product?.category?.name || 
        (typeof product?.subcategory === "string" ? product.subcategory : product?.subcategory?.name) ||
        (typeof product?.sub_category === "string" ? product.sub_category : product?.sub_category?.name) ||
        "Traditional Craft";
  
  const currentPrice = 
    product.sell_price !== undefined 
      ? Number(product.sell_price) 
      : (product.price !== undefined 
          ? Number(String(product.price).replace(/[^0-9.]/g, "")) 
          : (product.currentPrice 
              ? Number(String(product.currentPrice).replace(/[^0-9.]/g, "")) 
              : 0));

  const originalPrice = 
    product.original_price !== undefined 
      ? Number(product.original_price) 
      : (product.originalPrice 
          ? Number(String(product.originalPrice).replace(/[^0-9.]/g, "")) 
          : null);

  const discount = product.discount 
    ? (typeof product.discount === "string" ? parseInt(product.discount) : product.discount)
    : (originalPrice && currentPrice && originalPrice > currentPrice
        ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
        : 0);

  // Images
  const primaryImg = 
    product.images?.[0]?.url || 
    product.images?.[0] || 
    product.image || 
    product.image1 || 
    "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=500&auto=format&fit=crop&q=80";

  const secondaryImg = 
    product.images?.[1]?.url || 
    product.images?.[1] || 
    product.image2 || 
    null;

  const rating = product.rating || 4.8;

  // Check wishlist state on mount and sync with global storage events
  useEffect(() => {
    const checkWishlist = () => {
      try {
        const saved = localStorage.getItem("handicraft_wishlist");
        if (saved) {
          const list = JSON.parse(saved);
          if (Array.isArray(list)) {
            const exists = list.some(item => (typeof item === 'object' ? item.id === id : item === id));
            setIsWishlisted(exists);
          }
        }
      } catch (e) {
        console.error("Wishlist check error:", e);
      }
    };

    checkWishlist();
    window.addEventListener("wishlistUpdated", checkWishlist);
    return () => window.removeEventListener("wishlistUpdated", checkWishlist);
  }, [id]);

  // Wishlist toggle handler
  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    try {
      const saved = localStorage.getItem("handicraft_wishlist");
      let list = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(list)) list = [];

      const exists = list.some(item => (typeof item === 'object' ? item.id === id : item === id));
      if (exists) {
        list = list.filter(item => (typeof item === 'object' ? item.id !== id : item !== id));
        setIsWishlisted(false);
      } else {
        list.push({
          id,
          name,
          currentPrice,
          originalPrice,
          category,
          images: [primaryImg]
        });
        setIsWishlisted(true);
      }
      localStorage.setItem("handicraft_wishlist", JSON.stringify(list));
      window.dispatchEvent(new Event("wishlistUpdated"));
    } catch (err) {
      console.error("Failed to update wishlist:", err);
    }
  };

  // Add to Cart handler (syncs with both cart storage keys)
  const handleAddToCart = (e) => {
    e.stopPropagation();
    setIsAdded(true);

    try {
      // 1. Sync 'cart' (Cartpage.jsx format)
      const savedCart = localStorage.getItem("cart");
      let cart = savedCart ? JSON.parse(savedCart) : [];
      if (!Array.isArray(cart)) cart = [];

      const existingItemIndex = cart.findIndex(item => item.id === id);
      if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity = (cart[existingItemIndex].quantity || 1) + 1;
      } else {
        cart.push({
          id,
          name,
          price: currentPrice,
          quantity: 1,
          size: "Standard",
          image: primaryImg,
          images: [primaryImg]
        });
      }
      localStorage.setItem("cart", JSON.stringify(cart));

      // 2. Sync 'handicraft_cart' (ProductDetailPage format)
      const savedHandicraftCart = localStorage.getItem("handicraft_cart");
      let handicraftCart = savedHandicraftCart ? JSON.parse(savedHandicraftCart) : [];
      if (!Array.isArray(handicraftCart)) handicraftCart = [];

      const hIndex = handicraftCart.findIndex(item => item.id === id);
      if (hIndex > -1) {
        handicraftCart[hIndex].quantity = (handicraftCart[hIndex].quantity || 1) + 1;
      } else {
        handicraftCart.push({
          id,
          name,
          currentPrice,
          originalPrice,
          quantity: 1,
          selectedSize: "Standard",
          images: [primaryImg]
        });
      }
      localStorage.setItem("handicraft_cart", JSON.stringify(handicraftCart));

      // 3. Dispatch event for live badges
      window.dispatchEvent(new Event("cartUpdated"));

      setTimeout(() => {
        setIsAdded(false);
      }, 1200);

    } catch (err) {
      console.error("Failed to add to cart:", err);
      setIsAdded(false);
    }
  };

  const productUrl = getProductPath(product);
  const imageAlt = product.image_alt || `Handcrafted ${name} - Authentic ${category} | BiZhar Heritage`;

  const handleCardClick = () => {
    navigate(productUrl);
  };

  const handleQuickViewClick = (e) => {
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    } else {
      navigate(productUrl);
    }
  };

  if (!product) return null;

  return (
    <div className="heritage-compact-card" onClick={handleCardClick}>
      {/* 1. MEDIA BOX */}
      <div className="heritage-compact-media">
        <img
          src={primaryImg}
          alt={imageAlt}
          title={`${name} | BiZhar Heritage`}
          className="heritage-compact-img primary"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=500&auto=format&fit=crop&q=80";
          }}
        />
        {secondaryImg && (
          <img
            src={secondaryImg}
            alt={`${name} alternate view`}
            title={`${name} handcrafted preview`}
            className="heritage-compact-img secondary"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}

        {/* Small Top Badges */}
        <div className="heritage-compact-badge-stack">
          {discount > 0 ? (
            <span className="heritage-compact-badge discount">{discount}% OFF</span>
          ) : (
            <span className="heritage-compact-badge artisan">Handmade</span>
          )}
        </div>

        {/* Small Top-Right Wishlist Heart */}
        <button
          type="button"
          className={`heritage-compact-wishlist-btn ${isWishlisted ? "active" : ""}`}
          onClick={handleToggleWishlist}
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-label="Wishlist"
        >
          {isWishlisted ? <FaHeart size={14} /> : <FiHeart size={14} />}
        </button>

        {/* Desktop Hover Action Shelf */}
        <div className="heritage-compact-hover-bar">
          <button
            type="button"
            className="heritage-compact-action-btn"
            onClick={handleQuickViewClick}
            title="Quick preview"
          >
            <FiEye size={13} /> Quick View
          </button>
          <button
            type="button"
            className={`heritage-compact-action-btn primary ${isAdded ? "added" : ""}`}
            onClick={handleAddToCart}
            title="Add to shopping bag"
          >
            {isAdded ? (
              <>
                <FiCheck size={13} /> Added
              </>
            ) : (
              <>
                <FiShoppingBag size={13} /> Add
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2. CARD CONTENT STACK */}
      <div className="heritage-compact-body">
        {/* Category & Rating Row */}
        <div className="heritage-compact-meta-row">
          <span className="heritage-compact-category">{category}</span>
          <div className="heritage-compact-rating">
            <FiStar size={11} className="heritage-star-fill" />
            <span>{typeof rating === "number" ? rating.toFixed(1) : rating}</span>
          </div>
        </div>

        {/* Product Title (2-line clamp) */}
        <h4 className="heritage-compact-title" title={name}>
          {name}
        </h4>

        {/* Price Row */}
        <div className="heritage-compact-price-row">
          <span className="heritage-compact-price-current">
            ₹{currentPrice.toLocaleString("en-IN")}
          </span>
          {originalPrice && originalPrice > currentPrice && (
            <span className="heritage-compact-price-original">
              ₹{originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* Mobile Direct Add to Cart Button */}
        <button
          type="button"
          className={`heritage-compact-mobile-add-btn ${isAdded ? "added" : ""}`}
          onClick={handleAddToCart}
        >
          {isAdded ? (
            <>
              <FiCheck size={13} /> Added to Bag
            </>
          ) : (
            <>
              + Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
