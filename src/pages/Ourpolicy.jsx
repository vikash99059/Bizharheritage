import React from "react";
import { FiShield, FiHeart, FiTruck, FiAward } from "react-icons/fi";

const commitments = [
  {
    icon: <FiHeart size={26} />,
    title: "Direct From Artisans",
    desc: "Every artifact is sourced directly from indigenous creators, ensuring authentic origins and ethical compensation.",
  },
  {
    icon: <FiAward size={26} />,
    title: "100% Genuine Heritage",
    desc: "Masterfully hand-painted and hand-woven using natural dyes, organic silks, and century-old techniques.",
  },
  {
    icon: <FiTruck size={26} />,
    title: "Safe & Insured Shipping",
    desc: "Secure multi-layer protective packaging with complimentary delivery on orders across India.",
  },
  {
    icon: <FiShield size={26} />,
    title: "Preserving Cultural Roots",
    desc: "A portion of every purchase directly supports artisan workshops and women folk painting cooperatives in Bihar & Jharkhand.",
  },
];

const Ourpolicy = () => {
  return (
    <section style={{ padding: "70px 0", backgroundColor: "#FFFFFF", borderTop: "1px solid var(--color-border)" }}>
      <div className="heritage-container">
        <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 40px" }}>
          <span className="heritage-eyebrow">OUR HERITAGE PROMISE</span>
          <h2 className="serif-heading" style={{ fontSize: "clamp(1.8rem, 3vw, 2.3rem)" }}>
            Rooted in Authenticity & Respect
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "28px",
          }}
        >
          {commitments.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: "28px 24px",
                borderRadius: "var(--radius-md)",
                backgroundColor: "var(--color-bg)",
                border: "1px solid var(--color-border)",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                transition: "all var(--transition-normal)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "var(--shadow-md)";
                e.currentTarget.style.borderColor = "var(--color-gold)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "var(--color-border)";
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  backgroundColor: "var(--color-primary-light)",
                  color: "var(--color-primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "18px",
                }}
              >
                {item.icon}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "1.05rem",
                  fontWeight: 600,
                  color: "var(--color-text)",
                  marginBottom: "8px",
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: "0.88rem",
                  color: "var(--color-text-muted)",
                  lineHeight: 1.6,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ourpolicy;