import React, { useEffect, useState } from "react";
import ProductCard from "../../../components/ProductCard";
import ProductSkeleton from "../../../components/ProductSkeleton";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

const Highrangekrishnamyi = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchHighRange = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        const data = await response.json();
        const rawList = Array.isArray(data) ? data : data.products || [];

        // Filter products: category "कृष्णमयी" and price > 1500
        const filtered = rawList.filter((p) => {
          const price = Number(p.sell_price || p.price || 0);
          const isKrishnamayi = p.category?.name === "कृष्णमयी";
          return isKrishnamayi && price > 1500;
        });

        if (isMounted) {
          setProducts(filtered);
        }
      } catch (err) {
        console.error("Error fetching high range Krishnmayi:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchHighRange();
    return () => {
      isMounted = false;
    };
  }, []);

  if (!loading && products.length === 0) return null;

  return (
    <section id="signature-collection" style={{ padding: "50px 0 70px", backgroundColor: "#FAF7F2", borderBottom: "1px solid #E8E0D5" }}>
      <div className="heritage-container">
        <div style={{ marginBottom: "28px" }}>
          <span style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C5A059", display: "block", marginBottom: "6px" }}>
            PREMIUM SILK & COUTURE
          </span>
          <h2 style={{ fontFamily: "var(--font-serif, 'Cormorant Garamond', serif)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 700, color: "#14241B", margin: "0 0 6px 0" }}>
            Signature Festive & Ceremonial Wear
          </h2>
          <p style={{ fontSize: "0.9rem", color: "#57534E", margin: 0 }}>
            Intricately hand-painted silk and ceremonial attire reserved for auspicious celebrations and weddings.
          </p>
        </div>

        {loading ? (
          <ProductSkeleton count={4} />
        ) : (
          <div className="heritage-marketplace-product-grid">
            {products.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Highrangekrishnamyi;