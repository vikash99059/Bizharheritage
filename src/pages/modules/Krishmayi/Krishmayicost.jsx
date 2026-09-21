import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiCheck, FiShoppingBag } from "react-icons/fi";
import { BsWhatsapp } from "react-icons/bs";
import { HiSparkles } from "react-icons/hi";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

const Krishmayicost = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMasterpiece = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        const products = Array.isArray(data) ? data : data.products || [];

        // Filter only "कृष्णमयी" category products
        const krishnamayiProducts = products.filter(
          (p) => p.category && p.category.name === "कृष्णमयी"
        );

        if (krishnamayiProducts.length > 0) {
          // Find the most prestigious/highest priced product
          const highestProduct = krishnamayiProducts.reduce((prev, current) =>
            Number(current.sell_price || current.price || 0) > Number(prev.sell_price || prev.price || 0)
              ? current
              : prev
          );
          setProduct(highestProduct);
        } else {
          setProduct(null);
        }
      } catch (error) {
        console.error("Error fetching masterpiece:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchMasterpiece();
  }, []);

  if (loading) {
    return (
      <section style={{ padding: "60px 20px", background: "#14241B", textAlign: "center", color: "#EDE4D4" }}>
        <p>Curating Masterpiece...</p>
      </section>
    );
  }

  if (!product) return null;

  const imageUrl =
    product.images?.[0]?.url ||
    (typeof product.images?.[0] === "string" ? product.images[0] : null) ||
    "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800";

  const price = Number(product.sell_price || product.price || 0);
  const originalPrice = Number(product.original_price || 0);

  return (
    <section id="masterpiece-spotlight" style={{ padding: "60px 0", background: "linear-gradient(135deg, #14241B 0%, #0E1A14 100%)", color: "#FAF7F2", borderTop: "1px solid rgba(197, 160, 89, 0.2)", borderBottom: "1px solid rgba(197, 160, 89, 0.2)" }}>
      <div className="heritage-container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px", alignItems: "center" }}>
          
          {/* Left: Editorial Details */}
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(197, 160, 89, 0.15)", border: "1px solid rgba(197, 160, 89, 0.35)", padding: "4px 12px", borderRadius: "9999px", color: "#C5A059", fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "16px" }}>
              <HiSparkles size={13} /> CURATOR'S SIGNATURE MASTERPIECE
            </div>

            <h2 style={{ fontFamily: "var(--font-serif, 'Cormorant Garamond', serif)", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 700, color: "#FFFFFF", lineHeight: 1.15, marginBottom: "16px" }}>
              {product.name}
            </h2>

            <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "20px" }}>
              <span style={{ fontSize: "2rem", fontWeight: 700, color: "#C5A059", fontFamily: "var(--font-sans)" }}>
                ₹{price.toLocaleString("en-IN")}
              </span>
              {originalPrice > price && (
                <span style={{ fontSize: "1.15rem", color: "#A39684", textDecoration: "line-through" }}>
                  ₹{originalPrice.toLocaleString("en-IN")}
                </span>
              )}
              <span style={{ background: "rgba(37, 211, 102, 0.15)", color: "#25D366", fontSize: "0.75rem", fontWeight: 700, padding: "2px 8px", borderRadius: "4px" }}>
                100% Handcrafted
              </span>
            </div>

            <p style={{ color: "#D6CABA", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "24px", maxWidth: "540px" }}>
              {product.description || "Every contour and folk motif is individually painted by master Mithila artisans using natural vegetable pigments and traditional twig brushes on pure organic handwoven fabrics."}
            </p>

            {/* Feature Bullets */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "32px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#EDE4D4", fontSize: "0.88rem" }}>
                <FiCheck size={16} style={{ color: "#C5A059", flexShrink: 0 }} />
                <span>100% Breathable Organic Cotton with certified natural non-toxic dyes</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#EDE4D4", fontSize: "0.88rem" }}>
                <FiCheck size={16} style={{ color: "#C5A059", flexShrink: 0 }} />
                <span>Individually signed & blessed by master artisan clusters in Bihar</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#EDE4D4", fontSize: "0.88rem" }}>
                <FiCheck size={16} style={{ color: "#C5A059", flexShrink: 0 }} />
                <span>Complimentary insured shipping & custom velvet packaging</span>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => navigate(`/product/${product.id}`)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: "#C5A059",
                  color: "#14241B",
                  padding: "12px 24px",
                  borderRadius: "6px",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#D4AF37";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#C5A059";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <FiShoppingBag size={18} /> View Product Details
              </button>

              <a
                href={`https://wa.me/919934394040?text=${encodeURIComponent(`Hello Krishnmayi Team, I want to inquire about your Masterpiece: ${product.name} (₹${price})`)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: "rgba(37, 211, 102, 0.15)",
                  color: "#25D366",
                  border: "1px solid rgba(37, 211, 102, 0.4)",
                  padding: "12px 20px",
                  borderRadius: "6px",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  textDecoration: "none",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#25D366";
                  e.currentTarget.style.color = "#FFFFFF";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(37, 211, 102, 0.15)";
                  e.currentTarget.style.color = "#25D366";
                }}
              >
                <BsWhatsapp size={17} /> Order on WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Masterpiece Image Gallery Card */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "relative", borderRadius: "14px", overflow: "hidden", border: "2px solid rgba(197, 160, 89, 0.35)", boxShadow: "0 20px 50px rgba(0,0,0,0.5)", aspectRatio: "1 / 1", backgroundColor: "#0E1A14" }}>
              <img
                src={imageUrl}
                alt={product.name}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px", background: "linear-gradient(180deg, transparent 0%, rgba(14, 26, 20, 0.95) 100%)" }}>
                <span style={{ color: "#C5A059", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  LIMITED ARTISAN RELEASE
                </span>
                <p style={{ color: "#FFFFFF", fontSize: "0.92rem", fontWeight: 600, margin: "4px 0 0 0" }}>
                  SKU: {product.sku || `KM-${product.id}`}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Krishmayicost;