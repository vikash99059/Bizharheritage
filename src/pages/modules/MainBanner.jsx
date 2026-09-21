import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiShield, FiFeather } from "react-icons/fi";
import "./MainBanner.css";

// Fallback high-resolution heritage lifestyle visuals
import Banner1 from "../modules/image/bannernew2.avif";
import Banner2 from "../modules/image/bannernew3.avif";
import Banner13 from "../modules/image/banner1new.avif";
import banner from "../modules/bannernew5.avif";

const MainBanner = () => {
  const [dynamicSlides, setDynamicSlides] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef(null);

  const fallbackSlides = [
    {
      src: Banner1,
      title: "India's Heritage, Crafted for Modern Living.",
      subtitle: "Discover handcrafted pieces, timeless traditions and stories created by skilled artisans across Bihar & Jharkhand.",
      ctaText: "Explore Collection",
      ctaLink: "/all-products",
      tag: "Certified Authentic Mithila Art"
    },
    {
      src: Banner2,
      title: "Living Folk Traditions for Mindful Spaces.",
      subtitle: "From ancient Madhubani strokes to sacred tribal Sohrai murals, invite genuine culture into your everyday home.",
      ctaText: "Shop Handcrafted",
      ctaLink: "/all-products?category=Painting",
      tag: "Natural Pigments & Handlooms"
    },
    {
      src: Banner13,
      title: "Empowering Rural Master Artisans.",
      subtitle: "Every creation directly supports indigenous crafts families, preserving heritage techniques for generations to come.",
      ctaText: "Discover Collections",
      ctaLink: "/all-products",
      tag: "Direct Fair Trade Sourcing"
    },
    {
      src: banner,
      title: "Handcrafted Luxury with a Soul.",
      subtitle: "Slowly made, richly detailed, and crafted to last through generations of appreciative collectors.",
      ctaText: "Shop New Arrivals",
      ctaLink: "/all-products",
      tag: "Museum-Quality Curations"
    },
  ];

  const slides = dynamicSlides.length > 0 ? dynamicSlides : fallbackSlides;

  // Preserves existing Supabase Edge Function endpoint
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await fetch(
          "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/get-banner-images"
        );
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            const formatted = data
              .sort((a, b) => (a.index || 0) - (b.index || 0))
              .map((item) => ({
                src: item.image_url,
                title: item.title || "India's Heritage, Crafted for Modern Living.",
                subtitle: item.description || "Discover handcrafted pieces, timeless traditions and stories created by skilled artisans.",
                ctaText: "Explore Collection",
                ctaLink: "/all-products",
                tag: "Artisan Handcrafted",
                id: item.id,
              }));
            setDynamicSlides(formatted);
          }
        }
      } catch (err) {
        console.warn("Banner API fallback in use:", err);
      }
    };

    fetchBanners();
  }, []);

  // Slide rotation
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [slides.length]);

  const activeSlide = slides[currentIndex] || fallbackSlides[0];

  return (
    <section className="heritage-cinematic-hero">
      <div className="heritage-container">
        <div className="heritage-hero-grid">
          {/* LEFT: Editorial Text Stack */}
          <div className="heritage-hero-left">
            <div className="heritage-hero-badge">
              <FiFeather size={13} />
              <span>CRAFTED IN INDIA</span>
            </div>

            <h1 className="heritage-hero-headline">
              India's Heritage, <br />
              <span className="heritage-headline-accent">Crafted for Modern Living.</span>
            </h1>

            <p className="heritage-hero-description">
              {activeSlide.subtitle ||
                "Discover handcrafted pieces, timeless traditions and stories created by skilled artisans across Bihar & Jharkhand."}
            </p>

            <div className="heritage-hero-actions">
              <Link to="/all-products" className="btn-heritage-primary heritage-hero-main-cta">
                Explore Collection <FiArrowRight size={16} />
              </Link>
              <Link to="/NewAbout" className="btn-heritage-secondary heritage-hero-sub-cta">
                Discover Our Story
              </Link>
            </div>

            {/* Micro Trust Points */}
            <div className="heritage-hero-trust-row">
              <div className="heritage-trust-point">
                <FiShield size={14} className="heritage-trust-icon" />
                <span>100% Verified Authentic</span>
              </div>
              <div className="heritage-trust-point">
                <span className="heritage-trust-dot">•</span>
                <span>200+ Master Artisans</span>
              </div>
              <div className="heritage-trust-point">
                <span className="heritage-trust-dot">•</span>
                <span>Direct Artisan Sourcing</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Large Cinematic Image with Floating Card */}
          <div className="heritage-hero-right">
            <div className="heritage-hero-image-frame">
              {slides.map((slide, idx) => (
                <img
                  key={idx}
                  src={slide.src}
                  alt={slide.title || "BiZhar Heritage Craftsmanship"}
                  className={`heritage-hero-visual-slide ${idx === currentIndex ? "active" : ""}`}
                  loading={idx === 0 ? "eager" : "lazy"}
                />
              ))}

              {/* Gradient Scrim */}
              <div className="heritage-hero-visual-scrim" />

              {/* Floating Craft Pill */}
              <div className="heritage-hero-floating-pill">
                <span className="heritage-floating-pill-dot" />
                <span className="heritage-floating-pill-text">
                  {activeSlide.tag || "Handcrafted with Living Tradition"}
                </span>
              </div>

              {/* Slide Dots Controls */}
              {slides.length > 1 && (
                <div className="heritage-hero-dots-wrap">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`heritage-hero-dot-btn ${idx === currentIndex ? "active" : ""}`}
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainBanner;
