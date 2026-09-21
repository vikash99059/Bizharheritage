import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiShoppingCart, FiEye, FiCheck, FiTag } from "react-icons/fi";
import { showToast } from "../Toast";
import "./BiZharAIProductCard.css";

const BiZharAIProductCard = ({ product, onSelect }) => {
  const navigate = useNavigate();
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return null;

  const id = product.id;
  const name = product.name || "Handcrafted Artifact";
  const sellPrice = product.sell_price || product.price || 0;
  const originalPrice = product.original_price || null;
  const discount = originalPrice && originalPrice > sellPrice
    ? Math.round(((originalPrice - sellPrice) / originalPrice) * 100)
    : 0;

  // Extract primary image for cart data persistence (not displayed in UI)
  let image = "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&auto=format&fit=crop&q=80";
  if (Array.isArray(product.images) && product.images.length > 0) {
    image = product.images[0]?.url || product.images[0] || image;
  } else if (typeof product.image === "string" && product.image) {
    image = product.image;
  }

  const categoryName = product.sub_category?.name || product.category?.name || "Authentic Craft";

  const handleCardClick = () => {
    if (onSelect) onSelect(product);
    navigate(`/product/${id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    setIsAdded(true);

    try {
      // 1. Sync standard 'cart' format (Cartpage.jsx)
      const savedCart = localStorage.getItem("cart");
      let cart = savedCart ? JSON.parse(savedCart) : [];
      if (!Array.isArray(cart)) cart = [];

      const existingItemIndex = cart.findIndex((item) => item.id === id);
      if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity = (cart[existingItemIndex].quantity || 1) + 1;
      } else {
        cart.push({
          id,
          name,
          price: sellPrice,
          quantity: 1,
          size: "Standard",
          image: image,
          images: [image]
        });
      }
      localStorage.setItem("cart", JSON.stringify(cart));

      // 2. Sync 'handicraft_cart' format (ProductDetailPage.jsx)
      const savedHCart = localStorage.getItem("handicraft_cart");
      let hCart = savedHCart ? JSON.parse(savedHCart) : [];
      if (!Array.isArray(hCart)) hCart = [];

      const hIndex = hCart.findIndex((item) => item.id === id);
      if (hIndex > -1) {
        hCart[hIndex].quantity = (hCart[hIndex].quantity || 1) + 1;
      } else {
        hCart.push({
          id,
          name,
          currentPrice: sellPrice,
          originalPrice: originalPrice || sellPrice,
          quantity: 1,
          selectedSize: "Standard",
          images: [image]
        });
      }
      localStorage.setItem("handicraft_cart", JSON.stringify(hCart));

      // 3. Dispatch live event & Toast notification
      window.dispatchEvent(new Event("cartUpdated"));
      showToast(`Added "${name.slice(0, 24)}..." to your bag!`);

      setTimeout(() => {
        setIsAdded(false);
      }, 1500);

    } catch (err) {
      console.error("BiZhar AI Add to Cart error:", err);
      setIsAdded(false);
    }
  };

  return (
    <div className="bizhar-ai-product-compact-card" onClick={handleCardClick}>
      <div className="bizhar-ai-card-top-meta">
        <span className="bizhar-ai-badge-category">
          <FiTag size={10} style={{ marginRight: 3 }} />
          {categoryName}
        </span>
        {discount > 0 && (
          <span className="bizhar-ai-badge-discount">-{discount}% OFF</span>
        )}
      </div>

      <h4 className="bizhar-ai-compact-title" title={name}>
        {name}
      </h4>

      <div className="bizhar-ai-compact-footer">
        <div className="bizhar-ai-compact-price">
          <span className="bizhar-ai-compact-sell">₹{sellPrice.toLocaleString("en-IN")}</span>
          {originalPrice && originalPrice > sellPrice && (
            <span className="bizhar-ai-compact-orig">₹{originalPrice.toLocaleString("en-IN")}</span>
          )}
        </div>

        <div className="bizhar-ai-compact-actions">
          <button
            type="button"
            className="bizhar-ai-compact-btn-view"
            onClick={handleCardClick}
            title="View Product"
          >
            <FiEye size={12} />
            <span>View</span>
          </button>

          <button
            type="button"
            className={`bizhar-ai-compact-btn-add ${isAdded ? "added" : ""}`}
            onClick={handleAddToCart}
            disabled={isAdded}
            title="Add to Cart"
          >
            {isAdded ? (
              <>
                <FiCheck size={12} />
                <span>Added</span>
              </>
            ) : (
              <>
                <FiShoppingCart size={12} />
                <span>Add Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BiZharAIProductCard;
