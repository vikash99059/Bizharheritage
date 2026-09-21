import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import ProfileSidebar from "./ProfileSidebar";
import ProfileOrders from "./ProfileOrders";
import Favourites from "./Favourites";
import Payments from "./Payments";
import Addresses from "./Addresses";
import Settings from "./Settings";
import EditProfile from "./EditProfile";
import Breadcrumbs from "../components/Breadcrumbs";
import "./Profile.css";

const Profile = () => {
  const [active, setActive] = useState("profile");

  const renderComponent = () => {
    switch (active?.toLowerCase()) {
      case "profile":
        return <EditProfile />;
      case "orders":
        return <ProfileOrders />;
      case "favourites":
        return <Favourites />;
      case "payments":
        return <Payments />;
      case "addresses":
        return <Addresses />;
      case "settings":
        return <Settings />;
      default:
        return <EditProfile />;
    }
  };

  return (
    <>
      <Helmet>
        <title>My Account & Heritage Orders | BiZhar Heritage</title>
        <meta name="description" content="View your order history, manage addresses, and view saved handicrafts." />
      </Helmet>

      <div className="profile-page">
        <div className="profile-container">
          <Breadcrumbs items={[{ label: "My Account" }]} />

          <div style={{ marginBottom: "28px" }}>
            <h1 className="serif-heading" style={{ fontSize: "2.4rem", marginBottom: "4px" }}>
              My Account
            </h1>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
              Manage your profile, active orders, saved shipping destinations, and personal wishlist.
            </p>
          </div>

          <div className="profile-body">
            <ProfileSidebar active={active} setActive={setActive} />
            <main className="profile-content">{renderComponent()}</main>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
