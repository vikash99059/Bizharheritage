import React, { useState } from "react";
import "./Newsletter.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="heritage-newsletter-section">
      <div className="heritage-newsletter-inner">
        <span className="heritage-eyebrow">JOIN OUR HERITAGE CIRCLE</span>
        <h2 className="heritage-newsletter-heading">Bring Heritage Home.</h2>
        <p className="heritage-newsletter-text">
          Be the first to discover new handcrafted collections, exclusive artisan
          stories, and limited-edition folk treasures.
        </p>

        {subscribed ? (
          <div className="heritage-newsletter-feedback">
            ✨ Thank you for joining our community! We look forward to sharing our cultural journeys with you.
          </div>
        ) : (
          <form className="heritage-newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              className="heritage-newsletter-input"
              placeholder="Enter your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="heritage-newsletter-btn">
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Newsletter;
