import React, { useState, useEffect } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FiTrash2,
  FiPlus,
  FiMinus,
  FiShoppingBag,
  FiShield,
  FiTruck,
  FiArrowRight,
  FiHeart,
  FiArrowUpRight
} from "react-icons/fi";
import { BsWhatsapp } from "react-icons/bs";
import Breadcrumbs from "../components/Breadcrumbs";
import { showToast } from "../components/Toast";
import { getProductPath } from "../utils/productSeo";
import "./Cartpage.css";

const API_PRODUCTS_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

const ALL_INDIAN_STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka",
  "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim",
  "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

export default function CartPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab");

  const [activeTab, setActiveTab] = useState(tabParam === "wishlist" ? "wishlist" : "bag");
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loadingWishlist, setLoadingWishlist] = useState(false);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "Bihar",
    pincode: "",
  });

  // Sync tab state when URL changes
  useEffect(() => {
    if (tabParam === "wishlist") {
      setActiveTab("wishlist");
    } else if (tabParam === "bag") {
      setActiveTab("bag");
    }
  }, [tabParam]);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  // Load cart from localStorage (support both 'cart' and 'handicraft_cart')
  const loadCart = () => {
    try {
      const savedCart = localStorage.getItem("cart");
      const savedHandicraft = localStorage.getItem("handicraft_cart");
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      } else if (savedHandicraft) {
        const parsed = JSON.parse(savedHandicraft);
        const standardized = parsed.map((item) => ({
          id: item.id,
          name: item.brand || item.name,
          price: item.currentPrice || item.price,
          quantity: item.quantity || 1,
          size: item.selectedSize || "Standard",
          image: item.images?.[0] || "",
          images: item.images || [],
        }));
        setCartItems(standardized);
      } else {
        setCartItems([]);
      }
    } catch (err) {
      console.error("Failed loading cart items:", err);
    }
  };

  // Load wishlist from localStorage & API
  const loadWishlist = async () => {
    try {
      setLoadingWishlist(true);
      const saved = localStorage.getItem("handicraft_wishlist");
      const rawList = saved ? JSON.parse(saved) : [];

      if (!rawList || rawList.length === 0) {
        setWishlistItems([]);
        setLoadingWishlist(false);
        return;
      }

      // Extract ids
      const ids = rawList.map((item) => (typeof item === "object" && item !== null ? item.id : item));

      // Fetch from API to enrich product metadata
      const res = await fetch(API_PRODUCTS_URL);
      const data = await res.json();
      const allProducts = Array.isArray(data) ? data : data.products || [];

      const matched = allProducts.filter((p) => ids.includes(p.id));

      const finalItems = ids.map((id) => {
        const fromApi = matched.find((p) => p.id === id);
        if (fromApi) {
          const catName = typeof fromApi.category === "string" 
            ? fromApi.category 
            : fromApi.category?.name || "Handicrafts";
          const subName = typeof fromApi.sub_category === "string" 
            ? fromApi.sub_category 
            : fromApi.sub_category?.name || "";

          return {
            id: fromApi.id,
            name: typeof fromApi.name === "string" ? fromApi.name : fromApi.name?.name || "Handcrafted Piece",
            brand: typeof fromApi.name === "string" ? fromApi.name : "Handcrafted Masterpiece",
            category: catName,
            subcategory: subName,
            currentPrice: fromApi.sell_price || fromApi.price || 499,
            price: fromApi.sell_price || fromApi.price || 499,
            originalPrice: fromApi.original_price || null,
            images: Array.isArray(fromApi.images) 
              ? fromApi.images.map(img => typeof img === "string" ? img : img?.url).filter(Boolean) 
              : [],
            image: typeof fromApi.images?.[0] === "string" ? fromApi.images[0] : (fromApi.images?.[0]?.url || fromApi.image || "")
          };
        }

        const fromLocal = rawList.find((item) => typeof item === "object" && item?.id === id);
        if (fromLocal) {
          return {
            ...fromLocal,
            name: typeof (fromLocal.name || fromLocal.brand) === "string" ? (fromLocal.name || fromLocal.brand) : (fromLocal.name?.name || fromLocal.brand?.name || "Handcrafted Piece"),
            category: typeof fromLocal.category === "string" ? fromLocal.category : fromLocal.category?.name || "Handicrafts",
            currentPrice: fromLocal.currentPrice || fromLocal.price || 499,
          };
        }

        return { id, name: "Handcrafted Heritage Artifact", category: "Handicrafts", currentPrice: 499, images: [] };
      });

      setWishlistItems(finalItems);
    } catch (err) {
      console.error("Failed loading wishlist items:", err);
      const saved = localStorage.getItem("handicraft_wishlist");
      try {
        const raw = saved ? JSON.parse(saved) : [];
        setWishlistItems(Array.isArray(raw) ? raw : []);
      } catch (e) {}
    } finally {
      setLoadingWishlist(false);
    }
  };

  useEffect(() => {
    loadCart();
    loadWishlist();

    const handleCartUpdate = () => loadCart();
    const handleWishlistUpdate = () => loadWishlist();

    window.addEventListener("cartUpdated", handleCartUpdate);
    window.addEventListener("wishlistUpdated", handleWishlistUpdate);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);
      window.removeEventListener("wishlistUpdated", handleWishlistUpdate);
    };
  }, []);

  // Sync cart to both localStorage keys
  const updateCart = (newCart) => {
    setCartItems(newCart);
    if (newCart.length > 0) {
      localStorage.setItem("cart", JSON.stringify(newCart));
      const handicraftFormat = newCart.map((item) => ({
        id: item.id,
        brand: item.name,
        name: item.name,
        currentPrice: item.price,
        quantity: item.quantity,
        selectedSize: item.size,
        images: item.images || [item.image],
      }));
      localStorage.setItem("handicraft_cart", JSON.stringify(handicraftFormat));
    } else {
      localStorage.removeItem("cart");
      localStorage.removeItem("handicraft_cart");
    }
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const updateQuantity = (id, size, change) => {
    const newCart = cartItems.map((item) => {
      if (item.id === id && item.size === size) {
        const newQty = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    updateCart(newCart);
  };

  const removeItem = (id, size) => {
    const newCart = cartItems.filter((item) => !(item.id === id && item.size === size));
    updateCart(newCart);
    showToast("Item removed from your bag", "info");
  };

  // Move product from Wishlist to Cart
  const moveToBag = (product) => {
    try {
      const pId = product.id;
      const pName = typeof (product.name || product.brand) === "string" 
        ? (product.name || product.brand) 
        : (product.name?.name || product.brand?.name || "Handcrafted Heritage Treasure");
      const pPrice = Number(product.currentPrice || product.price || 499);
      const pImg =
        (typeof product.images?.[0] === "string" ? product.images[0] : product.images?.[0]?.url) ||
        (typeof product.image === "string" ? product.image : product.image?.url) ||
        "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=300";

      // 1. Update Cart
      const savedCart = localStorage.getItem("cart");
      let cart = savedCart ? JSON.parse(savedCart) : [];
      if (!Array.isArray(cart)) cart = [];

      const existingIndex = cart.findIndex((item) => item.id === pId);
      if (existingIndex > -1) {
        cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + 1;
      } else {
        cart.push({
          id: pId,
          name: pName,
          price: pPrice,
          quantity: 1,
          size: "Standard",
          image: pImg,
          images: product.images || [pImg],
        });
      }
      updateCart(cart);

      // 2. Remove from Wishlist
      removeFromWishlist(pId, false);

      showToast(`"${pName}" moved to your Shopping Bag!`, "success");
    } catch (err) {
      console.error("Failed to move item to bag:", err);
    }
  };

  // Remove from Wishlist
  const removeFromWishlist = (productId, showToastMsg = true) => {
    try {
      const saved = localStorage.getItem("handicraft_wishlist");
      let list = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(list)) list = [];

      list = list.filter((item) => (typeof item === "object" ? item.id !== productId : item !== productId));
      localStorage.setItem("handicraft_wishlist", JSON.stringify(list));
      setWishlistItems((prev) => prev.filter((item) => item.id !== productId));

      window.dispatchEvent(new Event("wishlistUpdated"));
      if (showToastMsg) {
        showToast("Item removed from your Wishlist", "info");
      }
    } catch (err) {
      console.error("Failed to remove item from wishlist:", err);
    }
  };

  // Load and save checkout customer details in localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("handicraft_checkout_form");
      if (saved) {
        const parsed = JSON.parse(saved);
        setCustomer((prev) => ({
          ...prev,
          name: parsed.fullName || parsed.name || prev.name,
          phone: parsed.phoneNumber || parsed.phone || prev.phone,
          address: parsed.addressLine1 || parsed.address || prev.address,
          city: parsed.city || prev.city,
          state: parsed.state || prev.state,
          pincode: parsed.pincode || prev.pincode,
        }));
      }
    } catch (e) {
      console.warn("Could not load checkout form:", e);
    }
  }, []);

  useEffect(() => {
    if (customer.name || customer.phone || customer.address) {
      localStorage.setItem(
        "handicraft_checkout_form",
        JSON.stringify({
          fullName: customer.name,
          phoneNumber: customer.phone,
          addressLine1: customer.address,
          city: customer.city,
          state: customer.state,
          pincode: customer.pincode,
        })
      );
    }
  }, [customer]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCharge = subtotal > 999 ? 0 : 40;
  const total = subtotal + deliveryCharge;

  const formatPrice = (price) => `₹${Number(price || 0).toLocaleString("en-IN")}`;
  const generateOrderId = () => Date.now().toString().slice(-5);

  const sendToWhatsApp = (e) => {
    if (e && e.preventDefault) e.preventDefault();

    if (!customer.name.trim()) {
      alert("Please enter your full name");
      return;
    }
    const cleanPhone = customer.phone.replace(/\D/g, "");
    if (cleanPhone.length !== 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }
    if (!customer.address.trim()) {
      alert("Please enter your delivery street address / house details");
      return;
    }
    if (!customer.city.trim()) {
      alert("Please enter your city");
      return;
    }
    const cleanPin = customer.pincode.replace(/\D/g, "");
    if (cleanPin.length !== 6) {
      alert("Please enter a valid 6-digit PIN code");
      return;
    }

    const orderId = generateOrderId();
    const fullAddress = `${customer.address.trim()}, ${customer.city.trim()}, ${customer.state} - ${cleanPin}`;

    let message = `*New Order Request*\n\n`;
    message += `Order ID: #${orderId}\n\n`;
    message += `Customer: ${customer.name.trim()}\n`;
    message += `Mobile: +91 ${cleanPhone}\n\n`;
    message += `Delivery Address:\n${fullAddress}\n\n`;
    message += `Products:\n`;
    cartItems.forEach((item) => {
      const itemTotal = item.price * item.quantity;
      message += `* ${item.name} × ${item.quantity} — ${formatPrice(itemTotal)}\n`;
    });
    message += `\n`;
    message += `Subtotal: ${formatPrice(subtotal)}\n`;
    message += `Shipping: ${deliveryCharge === 0 ? "Free" : formatPrice(deliveryCharge)}\n`;
    message += `Total: ${formatPrice(total)}\n\n`;
    message += `*Order placed via WhatsApp*`;

    window.open(`https://wa.me/919288404060?text=${encodeURIComponent(message)}`, "_blank");

    // Clear cart after order
    updateCart([]);
    showToast("Order request opened in WhatsApp!", "success");
  };

  return (
    <>
      <Helmet>
        <title>
          {activeTab === "wishlist"
            ? "Your Saved Wishlist | BiZhar Heritage"
            : "Your Shopping Bag | BiZhar Heritage"}
        </title>
        <meta
          name="description"
          content="Review your selected Indian handcrafted items and saved wishlist pieces at BiZhar Heritage."
        />
      </Helmet>

      <div className="heritage-cart-page">
        <div className="heritage-container">
          <Breadcrumbs
            items={[
              {
                label: activeTab === "wishlist" ? "Saved Wishlist" : "Shopping Bag",
              },
            ]}
          />

          {/* PAGE HEADER & DUAL TABS */}
          <div className="heritage-cart-header-row">
            <div>
              <h1 className="heritage-cart-header-title">
                {activeTab === "wishlist" ? "Your Saved Wishlist" : "Your Heritage Bag"}
              </h1>
              <p className="heritage-cart-header-subtitle">
                {activeTab === "wishlist"
                  ? `${wishlistItems.length} ${wishlistItems.length === 1 ? "artisan piece" : "artisan pieces"} saved for later`
                  : `${cartItems.length} ${cartItems.length === 1 ? "artisan piece" : "artisan pieces"} selected for your sanctuary`}
              </p>
            </div>

            {/* TAB SELECTOR */}
            <div className="heritage-cart-tabs">
              <button
                type="button"
                className={`heritage-cart-tab-btn ${activeTab === "bag" ? "active" : ""}`}
                onClick={() => switchTab("bag")}
              >
                <FiShoppingBag size={18} />
                <span>Shopping Bag</span>
                <span className="heritage-cart-tab-badge">{cartItems.length}</span>
              </button>

              <button
                type="button"
                className={`heritage-cart-tab-btn ${activeTab === "wishlist" ? "active" : ""}`}
                onClick={() => switchTab("wishlist")}
              >
                <FiHeart size={18} />
                <span>Wishlist</span>
                <span className="heritage-cart-tab-badge">{wishlistItems.length}</span>
              </button>
            </div>
          </div>

          {/* ================= TAB 1: SHOPPING BAG ================= */}
          {activeTab === "bag" && (
            <>
              {cartItems.length === 0 ? (
                <div className="heritage-cart-empty">
                  <div className="heritage-cart-empty-icon">
                    <FiShoppingBag size={38} />
                  </div>
                  <h2>Your Craft Bag is Empty</h2>
                  <p>
                    Every handmade artifact carries a living story of Indian craftsmanship.
                    Explore our catalog to find a piece that speaks to you.
                  </p>
                  <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                    <Link to="/all-products" className="btn-heritage-primary">
                      Explore All Products <FiArrowRight size={16} />
                    </Link>
                    {wishlistItems.length > 0 && (
                      <button
                        type="button"
                        className="btn-heritage-secondary"
                        onClick={() => switchTab("wishlist")}
                      >
                        <FiHeart size={16} /> View Saved Wishlist ({wishlistItems.length})
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="heritage-cart-layout">
                  {/* Left: Line Items List */}
                  <div className="heritage-cart-items-column">
                    {cartItems.map((item, index) => {
                      const img =
                        item.image ||
                        item.images?.[0] ||
                        "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=300";

                      return (
                        <div key={`${item.id}-${item.size}-${index}`} className="heritage-cart-item-card">
                          <img src={img} alt={item.name} className="heritage-cart-item-img" />

                          <div className="heritage-cart-item-body">
                            <div>
                              <h3 className="heritage-cart-item-title">{item.name}</h3>
                              <div className="heritage-cart-item-meta">
                                <span>Dimension/Size: {item.size || "Standard"}</span>
                              </div>
                            </div>

                            <div className="heritage-cart-item-bottom">
                              <span className="heritage-cart-item-price">
                                {formatPrice(item.price * item.quantity)}
                              </span>

                              <div className="heritage-cart-item-controls">
                                <div className="heritage-cart-qty">
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.id, item.size, -1)}
                                    aria-label="Decrease quantity"
                                  >
                                    <FiMinus size={14} />
                                  </button>
                                  <span>{item.quantity}</span>
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.id, item.size, 1)}
                                    aria-label="Increase quantity"
                                  >
                                    <FiPlus size={14} />
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  className="heritage-cart-remove-btn"
                                  onClick={() => removeItem(item.id, item.size)}
                                >
                                  <FiTrash2 size={14} /> Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {/* From Your Wishlist mini strip */}
                    {wishlistItems.length > 0 && (
                      <div className="heritage-cart-wishlist-strip">
                        <div className="heritage-cart-wishlist-strip-header">
                          <div>
                            <h4>From Your Saved Wishlist</h4>
                            <p>Move your favorites directly to your bag with 1-click</p>
                          </div>
                          <button
                            type="button"
                            className="heritage-text-link"
                            onClick={() => switchTab("wishlist")}
                          >
                            View All ({wishlistItems.length}) <FiArrowRight size={14} />
                          </button>
                        </div>

                        <div className="heritage-wishlist-mini-grid">
                          {wishlistItems.slice(0, 3).map((item) => {
                            const pImg =
                              item.images?.[0] ||
                              item.image ||
                              "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=300";
                            const pName = item.name || item.brand || "Handcrafted Heritage Item";
                            const pPrice = item.currentPrice || item.price || 499;

                            return (
                              <div key={item.id} className="heritage-wishlist-mini-card">
                                <img src={pImg} alt={pName} />
                                <div className="heritage-wishlist-mini-info">
                                  <span className="heritage-wishlist-mini-title">{pName}</span>
                                  <span className="heritage-wishlist-mini-price">{formatPrice(pPrice)}</span>
                                </div>
                                <button
                                  type="button"
                                  className="btn-heritage-primary heritage-wishlist-mini-btn"
                                  onClick={() => moveToBag(item)}
                                >
                                  Move to Bag
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right: Order Summary & Checkout Form */}
                  <aside className="heritage-cart-summary">
                    <h3 className="heritage-summary-title">Order Summary</h3>

                    <div className="heritage-summary-row">
                      <span>Bag Subtotal:</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>

                    <div className="heritage-summary-row">
                      <span>Insured Shipping:</span>
                      <span>
                        {deliveryCharge === 0 ? (
                          <strong style={{ color: "var(--color-primary)" }}>FREE</strong>
                        ) : (
                          formatPrice(deliveryCharge)
                        )}
                      </span>
                    </div>

                    <div className="heritage-summary-row total">
                      <span>Total Amount:</span>
                      <span>{formatPrice(total)}</span>
                    </div>

                    {/* Customer & Delivery Details Form */}
                    <form onSubmit={sendToWhatsApp} className="heritage-summary-form">
                      <div className="heritage-form-header">
                        <span className="heritage-form-section-title">
                          Customer & Delivery Details
                        </span>
                        <span className="heritage-form-section-hint">Required for WhatsApp order delivery</span>
                      </div>

                      <div className="heritage-form-group">
                        <label className="heritage-form-label">Full Name *</label>
                        <input
                          type="text"
                          className="heritage-summary-input"
                          placeholder="e.g. Vikash Kumar"
                          required
                          value={customer.name}
                          onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                        />
                      </div>

                      <div className="heritage-form-group">
                        <label className="heritage-form-label">Mobile Number *</label>
                        <input
                          type="tel"
                          className="heritage-summary-input"
                          placeholder="10-digit mobile number"
                          required
                          maxLength={10}
                          value={customer.phone}
                          onChange={(e) => setCustomer({ ...customer, phone: e.target.value.replace(/\D/g, "") })}
                        />
                      </div>

                      <div className="heritage-form-group">
                        <label className="heritage-form-label">Delivery Address *</label>
                        <textarea
                          className="heritage-summary-input"
                          placeholder="House/Flat No., Street, Colony, Landmark *"
                          required
                          rows={2}
                          value={customer.address}
                          onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                        />
                      </div>

                      <div className="heritage-form-grid-2">
                        <div className="heritage-form-group">
                          <label className="heritage-form-label">City *</label>
                          <input
                            type="text"
                            className="heritage-summary-input"
                            placeholder="e.g. Patna"
                            required
                            value={customer.city}
                            onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                          />
                        </div>

                        <div className="heritage-form-group">
                          <label className="heritage-form-label">PIN Code *</label>
                          <input
                            type="text"
                            className="heritage-summary-input"
                            placeholder="6-digit PIN"
                            required
                            maxLength={6}
                            value={customer.pincode}
                            onChange={(e) => setCustomer({ ...customer, pincode: e.target.value.replace(/\D/g, "") })}
                          />
                        </div>
                      </div>

                      <div className="heritage-form-group">
                        <label className="heritage-form-label">State *</label>
                        <select
                          className="heritage-summary-input heritage-select"
                          value={customer.state}
                          onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                        >
                          {ALL_INDIAN_STATES.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </div>

                      {/* Checkout CTA */}
                      <button
                        type="submit"
                        className="btn-heritage-primary heritage-whatsapp-order-btn"
                        style={{ width: "100%", padding: "14px", marginTop: "6px" }}
                      >
                        <BsWhatsapp size={20} /> Order on WhatsApp
                      </button>
                    </form>

                    {/* Trust mini banner */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px", paddingTop: "12px", borderTop: "1px solid var(--color-border)", fontSize: "0.82rem", color: "var(--color-text-subtle)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <FiShield style={{ color: "var(--color-gold)" }} />
                        <span>100% Genuine Handcrafted Origin Certified</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <FiTruck style={{ color: "var(--color-gold)" }} />
                        <span>Free Shipping on Orders above ₹999</span>
                      </div>
                    </div>
                  </aside>
                </div>
              )}
            </>
          )}

          {/* ================= TAB 2: SAVED WISHLIST ================= */}
          {activeTab === "wishlist" && (
            <div className="heritage-wishlist-view">
              {loadingWishlist ? (
                <div style={{ padding: "60px 20px", textAlign: "center", color: "var(--color-text-muted)" }}>
                  <div className="loading-spinner" style={{ margin: "0 auto 16px" }}></div>
                  <p>Loading your saved heritage treasures...</p>
                </div>
              ) : wishlistItems.length === 0 ? (
                <div className="heritage-cart-empty">
                  <div className="heritage-cart-empty-icon" style={{ backgroundColor: "rgba(220, 38, 38, 0.1)", color: "#DC2626" }}>
                    <FiHeart size={38} />
                  </div>
                  <h2>Your Wishlist is Empty</h2>
                  <p>
                    You haven't saved any handcrafted items to your wishlist yet.
                    Explore our traditional collections and tap the heart icon on pieces you adore!
                  </p>
                  <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                    <Link to="/all-products" className="btn-heritage-primary">
                      Explore Handcrafted Pieces <FiArrowRight size={16} />
                    </Link>
                    {cartItems.length > 0 && (
                      <button
                        type="button"
                        className="btn-heritage-secondary"
                        onClick={() => switchTab("bag")}
                      >
                        <FiShoppingBag size={16} /> View Shopping Bag ({cartItems.length})
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="heritage-wishlist-grid">
                    {wishlistItems.map((item) => {
                      const pImg =
                        (typeof item.images?.[0] === "string" ? item.images[0] : item.images?.[0]?.url) ||
                        (typeof item.image === "string" ? item.image : item.image?.url) ||
                        "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=300";
                      const pName = typeof (item.name || item.brand) === "string"
                        ? (item.name || item.brand)
                        : (item.name?.name || item.brand?.name || "Handcrafted Heritage Piece");
                      const pCategory = typeof item.category === "string" 
                        ? item.category 
                        : (item.category?.name || (typeof item.subcategory === "string" ? item.subcategory : item.subcategory?.name) || "Handicrafts");
                      const pPrice = Number(item.currentPrice || item.price || 499);
                      const pOriginalPrice = item.originalPrice ? Number(item.originalPrice) : null;
                      const pUrl = getProductPath(item);

                      return (
                        <div key={item.id} className="heritage-wishlist-card">
                          <div className="heritage-wishlist-img-wrap">
                            <img src={pImg} alt={pName} className="heritage-wishlist-img" />
                            <button
                              type="button"
                              className="heritage-wishlist-card-delete-btn"
                              title="Remove from Wishlist"
                              aria-label="Remove from Wishlist"
                              onClick={() => removeFromWishlist(item.id)}
                            >
                              <FiTrash2 size={16} />
                            </button>
                            <span className="heritage-wishlist-category-tag">{pCategory}</span>
                          </div>

                          <div className="heritage-wishlist-body">
                            <Link to={pUrl} className="heritage-wishlist-title-link">
                              <h3 className="heritage-wishlist-title">{pName}</h3>
                            </Link>

                            <div className="heritage-wishlist-pricing">
                              <span className="heritage-wishlist-price">{formatPrice(pPrice)}</span>
                              {pOriginalPrice && pOriginalPrice > pPrice && (
                                <span className="heritage-wishlist-original-price">
                                  {formatPrice(pOriginalPrice)}
                                </span>
                              )}
                            </div>

                            <div className="heritage-wishlist-actions">
                              <button
                                type="button"
                                className="btn-heritage-primary heritage-wishlist-move-btn"
                                onClick={() => moveToBag(item)}
                              >
                                <FiShoppingBag size={16} /> Move to Bag
                              </button>

                              <Link
                                to={pUrl}
                                className="btn-heritage-secondary heritage-wishlist-view-btn"
                                title="View product details"
                              >
                                <FiArrowUpRight size={18} />
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
