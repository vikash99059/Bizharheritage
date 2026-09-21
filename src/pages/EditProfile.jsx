import React, { useState, useEffect } from "react";
import { FiUser, FiMail, FiPhone, FiCheck } from "react-icons/fi";
import profilePic from "./Biharimage/pngq.png";

const EditProfile = () => {
  const [profile, setProfile] = useState({
    name: "Artisan Patron",
    email: "patron@bizharheritage.com",
    phone: "+91 92884 04060",
    address: "Patna / Ranchi, Bihar & Jharkhand, India",
  });
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    try {
      const savedForm = localStorage.getItem("handicraft_checkout_form");
      if (savedForm) {
        const parsed = JSON.parse(savedForm);
        setProfile((prev) => ({
          ...prev,
          name: parsed.fullName || prev.name,
          phone: parsed.phoneNumber || prev.phone,
          address: parsed.addressLine1
            ? `${parsed.addressLine1}, ${parsed.city || ""}, ${parsed.state || ""}`
            : prev.address,
        }));
      }
    } catch (err) {
      console.warn("Could not parse saved checkout form:", err);
    }
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div>
      <div style={{ marginBottom: "28px", paddingBottom: "16px", borderBottom: "1px solid var(--color-border)" }}>
        <h2 className="serif-heading" style={{ fontSize: "1.8rem", marginBottom: "4px" }}>
          Profile Information
        </h2>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
          Your personal contact information and delivery preferences
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "24px", marginBottom: "32px" }}>
        <img
          src={profilePic}
          alt="Profile Avatar"
          style={{
            width: "84px",
            height: "84px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "2px solid var(--color-gold)",
            padding: "2px",
            backgroundColor: "var(--color-bg)",
          }}
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
        <div>
          <h3 style={{ fontSize: "1.2rem", fontWeight: 600, color: "var(--color-text)" }}>{profile.name}</h3>
          <span style={{ fontSize: "0.82rem", color: "var(--color-gold)", fontWeight: 600 }}>
            BiZhar Heritage Verified Member
          </span>
        </div>
      </div>

      {isSaved && (
        <div
          style={{
            padding: "12px 16px",
            backgroundColor: "rgba(46, 125, 50, 0.1)",
            color: "#2E7D32",
            borderRadius: "var(--radius-sm)",
            marginBottom: "20px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.9rem",
            fontWeight: 600,
          }}
        >
          <FiCheck size={18} /> Profile changes updated successfully.
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "600px" }}>
        <div>
          <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "6px", color: "var(--color-text)" }}>
            Full Name
          </label>
          <input
            type="text"
            className="input-heritage"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            style={{ width: "100%" }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "6px", color: "var(--color-text)" }}>
            Email Address
          </label>
          <input
            type="email"
            className="input-heritage"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            style={{ width: "100%" }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "6px", color: "var(--color-text)" }}>
            Mobile Number
          </label>
          <input
            type="tel"
            className="input-heritage"
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            style={{ width: "100%" }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "6px", color: "var(--color-text)" }}>
            Primary Delivery Destination
          </label>
          <textarea
            className="input-heritage"
            rows={3}
            value={profile.address}
            onChange={(e) => setProfile({ ...profile, address: e.target.value })}
            style={{ width: "100%" }}
          />
        </div>

        <div>
          <button type="submit" className="btn-heritage-primary" style={{ padding: "12px 28px" }}>
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;
