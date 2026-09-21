import React, { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";
import ProductCard from "../../../components/ProductCard";
import ProductSkeleton from "../../../components/ProductSkeleton";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

const Krishmayiproduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const sliderRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    const fetchKrishnamayi = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        const data = await response.json();
        const rawList = Array.isArray(data) ? data : data.products || [];

        // Filter only "कृष्णमयी" category products from API
        const filtered = rawList.filter((p) => p.category && p.category.name === "कृष्णमयी");
        if (isMounted) {
          setProducts(filtered);
        }
      } catch (err) {
        console.error("Error fetching Krishnmayi products:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchKrishnamayi();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleScroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = direction === "next" ? 300 : -300;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  if (!loading && products.length === 0) return null;

  return (
    <section id="featured-collection" style={{ padding: "50px 0 60px", backgroundColor: "#FAF7F2", borderBottom: "1px solid #E8E0D5" }}>
      <div className="heritage-container">
        {/* Section Header */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "28px", gap: "20px", flexWrap: "wrap" }}>
          <div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#14241B", marginBottom: "6px" }}>
              <HiSparkles size={13} style={{ color: "#C5A059" }} /> SACRED WEAR & HAND-PAINTED APPAREL
            </span>
            <h2 style={{ fontFamily: "var(--font-serif, 'Cormorant Garamond', serif)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 700, color: "#14241B", margin: "0 0 6px 0" }}>
              कृष्मयी Featured Collection
            </h2>
            <p style={{ fontSize: "0.9rem", color: "#57534E", margin: 0 }}>
              Organic fabrics infused with hand-painted devotional & folklore motifs from Mithila.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              type="button"
              onClick={() => handleScroll("prev")}
              aria-label="Previous"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "1px solid #D5C8B8",
                backgroundColor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "#14241B",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#14241B";
                e.currentTarget.style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#FFFFFF";
                e.currentTarget.style.color = "#14241B";
              }}
            >
              <FiChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => handleScroll("next")}
              aria-label="Next"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "1px solid #D5C8B8",
                backgroundColor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "#14241B",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#14241B";
                e.currentTarget.style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#FFFFFF";
                e.currentTarget.style.color = "#14241B";
              }}
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Product Carousel Track */}
        {loading ? (
          <ProductSkeleton count={4} />
        ) : (
          <div
            ref={sliderRef}
            style={{
              display: "flex",
              gap: "20px",
              overflowX: "auto",
              scrollSnapType: "x mandatory",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              paddingBottom: "10px"
            }}
          >
            {products.map((item) => (
              <div
                key={item.id}
                style={{
                  minWidth: "260px",
                  maxWidth: "280px",
                  flex: "0 0 auto",
                  scrollSnapAlign: "start"
                }}
              >
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Krishmayiproduct;