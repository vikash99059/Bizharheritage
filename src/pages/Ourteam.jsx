import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import artworkImg from "./Teamimage/trible.webp";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

const FeaturedArtwork = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMasterpiece = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          const highestProduct = data.reduce((prev, current) =>
            Number(current.sell_price || current.price || 0) > Number(prev.sell_price || prev.price || 0)
              ? current
              : prev
          );
          setProduct(highestProduct);
        }
      } catch (error) {
        console.warn("Featured masterpiece fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMasterpiece();
  }, []);

  if (loading || !product) return null;

  const imageSrc =
    product.images?.[0]?.url ||
    product.images?.[0] ||
    product.image ||
    artworkImg;

  return (
    <section
      style={{
        width: "100%",
        backgroundColor: "#1F1915",
        padding: "80px 20px",
        color: "#EDE6DC",
        borderTop: "1px solid rgba(197, 160, 89, 0.2)",
        borderBottom: "1px solid rgba(197, 160, 89, 0.2)",
      }}
    >
      <div
        className="heritage-container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "50px",
          alignItems: "center",
        }}
      >
        {/* Left: Editorial Story & Spotlight */}
        <div>
          <span
            className="heritage-eyebrow"
            style={{ color: "var(--color-gold)", marginBottom: "14px" }}
          >
            MASTERPIECE SPOTLIGHT
          </span>

          <h2
            className="serif-heading"
            style={{
              fontSize: "clamp(2rem, 3.8vw, 3rem)",
              color: "#FAF7F2",
              lineHeight: 1.15,
              marginBottom: "18px",
            }}
          >
            {product.name}
          </h2>

          <p
            style={{
              color: "#C5B8A8",
              fontSize: "1.05rem",
              lineHeight: 1.75,
              marginBottom: "24px",
              maxWidth: "520px",
            }}
          >
            {product.description?.slice(0, 220) ||
              "An extraordinary collector's piece embodying generations of traditional artisan wisdom and Indian folk craft."}
            ...
          </p>

          <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginBottom: "32px" }}>
            <span style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--color-gold)" }}>
              ₹{Number(product.sell_price || product.price || 0).toLocaleString("en-IN")}
            </span>
            {product.original_price && (
              <span style={{ fontSize: "1.05rem", color: "#8A7D70", textDecoration: "line-through" }}>
                ₹{Number(product.original_price).toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <button
            type="button"
            className="btn-heritage-primary"
            onClick={() => navigate(`/product/${product.id}`)}
            style={{
              padding: "14px 32px",
              fontSize: "0.92rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            Explore Masterpiece <FiArrowRight size={16} />
          </button>
        </div>

        {/* Right: Framed Image */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div
            style={{
              position: "relative",
              maxWidth: "480px",
              width: "100%",
              borderRadius: "var(--radius-md)",
              padding: "10px",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(197, 160, 89, 0.3)",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5)",
            }}
          >
            <img
              src={imageSrc}
              alt={product.name}
              style={{
                width: "100%",
                height: "auto",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "var(--radius-sm)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArtwork;