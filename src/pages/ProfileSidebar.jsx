import React, { useState } from "react";
import { FiUser, FiPackage, FiHeart, FiCreditCard, FiMapPin, FiSettings, FiMenu } from "react-icons/fi";

const Sidebar = ({ active, setActive }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const menu = [
    { id: "profile", label: "My Profile", icon: <FiUser size={18} /> },
    { id: "orders", label: "My Orders", icon: <FiPackage size={18} /> },
    { id: "favourites", label: "Saved Wishlist", icon: <FiHeart size={18} /> },
    { id: "addresses", label: "Saved Addresses", icon: <FiMapPin size={18} /> },
    { id: "payments", label: "Payment History", icon: <FiCreditCard size={18} /> },
    { id: "settings", label: "Account Settings", icon: <FiSettings size={18} /> },
  ];

  const handleSelect = (id) => {
    setActive(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile toggle button */}
      <button
        type="button"
        className="profile-mobile-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <FiMenu size={18} />
        <span>Menu</span>
      </button>

      {mobileOpen && (
        <div className="profile-overlay" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar Panel */}
      <aside className={`profile-sidebar ${mobileOpen ? "open" : ""}`}>
        {/* User Badge */}
        <div className="profile-user-greeting">
          <div className="profile-user-avatar">
            <FiUser size={24} />
          </div>
          <div>
            <h4 className="profile-user-name">Artisan Patron</h4>
            <span className="profile-user-sub">BiZhar Heritage Member</span>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="profile-nav-list">
          {menu.map((item) => {
            const isActive = active?.toLowerCase() === item.id.toLowerCase();
            return (
              <button
                key={item.id}
                type="button"
                className={`profile-nav-item ${isActive ? "active" : ""}`}
                onClick={() => handleSelect(item.id)}
              >
                <span className="profile-nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
