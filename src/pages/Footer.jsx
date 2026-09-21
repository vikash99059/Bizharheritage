import React from "react";
import { Link } from "react-router-dom";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import logoImage from "./jharkhandimage/BiZhar Heritage logo .png";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="heritage-footer">
      <div className="heritage-container">
        {/* Top Grid */}
        <div className="heritage-footer-top">
          {/* Col 1: Brand & Craft Mission */}
          <div className="heritage-footer-brand">
            <Link to="/" style={{ display: "inline-block" }}>
              <img
                src={logoImage}
                alt="BiZhar Heritage"
                className="heritage-footer-logo"
              />
            </Link>
            <div className="heritage-footer-tagline">
              Connecting Handicraft Artists Across India
            </div>
            <p className="heritage-footer-desc">
              BiZhar Heritage is dedicated to the revival, celebration, and preservation
              of authentic handcrafted traditions from Bihar, Jharkhand, and artisan
              communities across the Indian subcontinent.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "6px" }}>
              <div className="heritage-footer-contact-item">
                <FiPhone className="heritage-footer-contact-icon" size={15} />
                <span>+91 92884 04060</span>
              </div>
              <div className="heritage-footer-contact-item">
                <FiMail className="heritage-footer-contact-icon" size={15} />
                <span>info@bizharheritage.com</span>
              </div>
              <div className="heritage-footer-contact-item">
                <FiMapPin className="heritage-footer-contact-icon" size={15} />
                <span>Ranchi, Jharkhand 835222, India</span>
              </div>
            </div>
          </div>

          {/* Col 2: Shop & Categories */}
          <div className="heritage-footer-col">
            <h4 className="heritage-footer-heading">Collections</h4>
            <ul className="heritage-footer-links">
              <li>
                <Link to="/all-products" className="heritage-footer-link">
                  All Handcrafted Products
                </Link>
              </li>
              {/* <li>
                <Link to="/biharmarket" className="heritage-footer-link">
                  Curated Categories
                </Link>
              </li> */}
              <li>
                <Link to="/what-we-offer-bihar" className="heritage-footer-link">
                  Bihar Heritage Crafts
                </Link>
              </li>
              {/* <li>
                <Link to="/what-we-offer-jharkhand" className="heritage-footer-link">
                  Jharkhand Tribal Crafts
                </Link>
              </li> */}
              <li>
                <Link to="/Krishmayihomepage" className="heritage-footer-link" target="_blank" rel="noopener noreferrer">
                  Krishnmayi Organic
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Discover & Heritage */}
          <div className="heritage-footer-col">
            <h4 className="heritage-footer-heading">Living Heritage</h4>
            <ul className="heritage-footer-links">
              <li>
                <Link to="/NewAbout" className="heritage-footer-link">
                  Our Story & Roots
                </Link>
              </li>
              {/* <li>
                <Link to="/Art" className="heritage-footer-link">
                  Artisan Stories & Voices
                </Link>
              </li> */}
              {/* <li>
                <Link to="/about-bihar" className="heritage-footer-link">
                  Soul of Bihar
                </Link>
              </li> */}
              {/* <li>
                <Link to="/about-jharkhand" className="heritage-footer-link">
                  Forests of Jharkhand
                </Link>
              </li> */}
              {/* <li>
                <Link to="/blog" className="heritage-footer-link">
                  Heritage Chronicles & Blog
                </Link>
              </li> */}
            </ul>
          </div>

          {/* Col 4: Support & Connect */}
          <div className="heritage-footer-col">
            <h4 className="heritage-footer-heading">Customer Care</h4>
            <ul className="heritage-footer-links">
              <li>
                <Link to="/contact" className="heritage-footer-link">
                  Contact & Inquiries
                </Link>
              </li>
              {/* <li>
                <Link to="/profile" className="heritage-footer-link">
                  My Account & Orders
                </Link>
              </li> */}
              <li>
                <Link to="/cart?tab=wishlist" className="heritage-footer-link">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="heritage-footer-link">
                  Shopping Bag & Checkout
                </Link>
              </li>
              {/* <li>
                <Link to="/vendor-bihar" className="heritage-footer-link">
                  Artisan Directory
                </Link>
              </li> */}
            </ul>

            <div style={{ marginTop: "18px" }}>
              <div style={{ fontSize: "0.82rem", color: "#B5A898", marginBottom: "8px" }}>
                Follow Our Cultural Journey:
              </div>
              <div className="heritage-footer-socials">
                <a
                  href="https://www.facebook.com/people/Bizhar-Heritag-E/61586597638647/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="heritage-footer-social-btn"
                  aria-label="Facebook"
                >
                  <FaFacebookF size={14} />
                </a>
                <a
                  href="https://www.instagram.com/bizharheritage/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="heritage-footer-social-btn"
                  aria-label="Instagram"
                >
                  <FaInstagram size={14} />
                </a>
                <a
                  href="https://x.com/BiZharheritage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="heritage-footer-social-btn"
                  aria-label="Twitter"
                >
                  <FaXTwitter size={14} />
                </a>
                <a
                  href="https://www.linkedin.com/company/bizhar-heritage/posts/?feedView=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="heritage-footer-social-btn"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn size={14} />
                </a>
                <a
                  href="https://youtube.com/@bizharheritage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="heritage-footer-social-btn"
                  aria-label="YouTube"
                >
                  <FaYoutube size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="heritage-footer-bottom">
          <div className="heritage-footer-bottom-statement">
            "Celebrating India's living heritage through authentic craft."
          </div>
          <div>
            © {currentYear} BiZhar Heritage. All Rights Reserved. Connecting Handicraft Artists Across India.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
