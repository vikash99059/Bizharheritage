import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiArrowRight } from "react-icons/fi";
import ProductCard from "../components/ProductCard";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

const Favourites = () => {
  const [savedProducts, setSavedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWishlist = async () => {
      try {
        const saved = localStorage.getItem("handicraft_wishlist");
        const ids = saved ? JSON.parse(saved) : [];

        if (!ids || ids.length === 0) {
          setSavedProducts([]);
          setLoading(false);
          return;
        }

        const response = await fetch(API_URL);
        const data = await response.json();
        const rawList = Array.isArray(data) ? data : (data.products || []);

        const matched = rawList.filter((p) => ids.includes(p.id));
        setSavedProducts(matched);
      } catch (err) {
        console.error("Error loading wishlist products:", err);
      } finally {
        setLoading(false);
      }
    };

    loadWishlist();
  }, []);

  if (loading) {
    return <div style={{ padding: "40px", textAlign: "center" }}>Loading your saved treasures...</div>;
  }

  if (savedProducts.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "60px 20px" }}>
        <div
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            backgroundColor: "var(--color-primary-light)",
            color: "var(--color-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 18px",
          }}
        >
          <FiHeart size={28} />
        </div>
        <h3 className="serif-heading" style={{ fontSize: "1.8rem", marginBottom: "8px" }}>
          Your Wishlist is Empty
        </h3>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "24px" }}>
          Save handcrafted items and folk paintings you love as you explore the collections.
        </p>
        <Link to="/all-products" className="btn-heritage-primary">
          Explore Handcrafted Pieces <FiArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <h2 className="serif-heading" style={{ fontSize: "1.8rem", marginBottom: "4px" }}>
          Saved Heritage Treasures
        </h2>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
          {savedProducts.length} {savedProducts.length === 1 ? "piece" : "pieces"} saved in your personal wishlist
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "20px" }}>
        {savedProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default Favourites;
