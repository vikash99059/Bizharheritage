import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiX, FiShoppingBag, FiArrowRight } from "react-icons/fi";
import "./QuickViewModal.css";

const QuickViewModal = ({ product, onClose }) => {
  const navigate = useNavigate();
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return null;

  const id = product.id;
  const name = product.name || "Handcrafted Heritage Piece";
  const category = 
    typeof product.category === "string" 
      ? product.category 
      : product.category?.name || "Traditional Handicrafts";

  const currentPrice = product.sell_price !== undefined 
    ? product.sell_price 
    : (product.price !== undefined ? product.price : (product.currentPrice || 0));

  const originalPrice = product.original_price !== undefined 
    ? product.original_price 
    : (product.originalPrice || null);

  const images = [];
  if (product.images && Array.isArray(product.images) && product.images.length > 0) {
    product.images.forEach(img => {
      if (typeof img === 'string') images.push(img);
      else if (img && img.url) images.push(img.url);
    });
  }
  if (product.image && !images.includes(product.image)) images.push(product.image);
  if (images.length === 0) {
    images.push("https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=500&auto=format&fit=crop&q=80");
  }

  const description = product.description || "Authentic handcrafted heritage item made with traditional artisanal skills and cultural inspiration.";

  const handleAddToCart = () => {
    try {
      // 1. Sync 'cart'
      const savedCart = localStorage.getItem("cart");
      let cart = savedCart ? JSON.parse(savedCart) : [];
      if (!Array.isArray(cart)) cart = [];

      const existingIndex = cart.findIndex(item => item.id === id);
      if (existingIndex > -1) {
        cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + 1;
      } else {
        cart.push({
          id,
          name,
          price: currentPrice,
          quantity: 1,
          size: "Standard",
          image: images[0],
          images
        });
      }
      localStorage.setItem("cart", JSON.stringify(cart));

      // 2. Sync 'handicraft_cart'
      const savedHCart = localStorage.getItem("handicraft_cart");
      let hCart = savedHCart ? JSON.parse(savedHCart) : [];
      if (!Array.isArray(hCart)) hCart = [];

      const hIndex = hCart.findIndex(item => item.id === id);
      if (hIndex > -1) {
        hCart[hIndex].quantity = (hCart[hIndex].quantity || 1) + 1;
      } else {
        hCart.push({
          id,
          name,
          currentPrice,
          originalPrice,
          quantity: 1,
          selectedSize: "Standard",
          images
        });
      }
      localStorage.setItem("handicraft_cart", JSON.stringify(hCart));

      window.dispatchEvent(new Event("cartUpdated"));
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 1500);
    } catch (err) {
      console.error("Cart error:", err);
    }
  };

  const handleGoToDetails = () => {
    onClose();
    navigate(`/product/${id}`);
  };

  return (
    <div className="quickview-overlay" onClick={onClose}>
      <div className="quickview-dialog" onClick={(e) => e.stopPropagation()}>
        <button className="quickview-close-btn" onClick={onClose} aria-label="Close">
          <FiX size={18} />
        </button>

        {/* Gallery Side */}
        <div className="quickview-gallery">
          <img
            src={images[selectedImgIndex] || images[0]}
            alt={name}
            className="quickview-main-img"
          />
          {images.length > 1 && (
            <div className="quickview-thumbs">
              {images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${name} thumbnail ${idx + 1}`}
                  className={`quickview-thumb ${selectedImgIndex === idx ? "active" : ""}`}
                  onClick={() => setSelectedImgIndex(idx)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Details Side */}
        <div className="quickview-info">
          <div>
            <span className="quickview-cat">{category}</span>
            <h2 className="quickview-title">{name}</h2>
            <div className="quickview-prices">
              <span className="quickview-price-curr">
                ₹{Number(currentPrice).toLocaleString("en-IN")}
              </span>
              {originalPrice && originalPrice > currentPrice && (
                <span className="quickview-price-orig">
                  ₹{Number(originalPrice).toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <p className="quickview-desc">{description}</p>
          </div>

          <div className="quickview-actions">
            <button
              className="btn-heritage-primary quickview-add-btn"
              onClick={handleAddToCart}
              type="button"
            >
              <FiShoppingBag size={16} />
              {isAdded ? "Added to Cart!" : "Add to Cart"}
            </button>
            <button
              className="btn-heritage-secondary quickview-view-btn"
              onClick={handleGoToDetails}
              type="button"
            >
              Full Details <FiArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
