import React, { useState, useRef, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FiChevronLeft,
  FiChevronRight,
  FiArrowRight,
  FiFeather,
  FiTruck,
  FiHeart
} from "react-icons/fi";
import { BsWhatsapp } from "react-icons/bs";
import { HiSparkles } from "react-icons/hi";

import Krishmayiproduct from "./Krishmayiproduct";
import Krishmayicost from "./Krishmayicost";
import Highrangekrishnamyi from "./Highrangekrishnamyi";
import Lowbuget from "./Lowbuget";
import "./Krishmayihomepage.css";

// Local high-res fallback banners
import Banner1 from "../image/bannernew2.avif";
import Banner2 from "../image/bannernew3.avif";
import Banner13 from "../image/banner1new.avif";
import banner from "../bannernew5.avif";

const BANNER_API = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/get-banner-images";

const Krishmayihomepage = () => {
  const [dynamicSlides, setDynamicSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoPlayRef = useRef(null);

  const fallbackSlides = [
    {
      src: Banner1,
      tag: "SACRED LIVING • HAND-PAINTED",
      title: "कृष्मयी Organic Living",
      description: "100% Pure Organic cottons and silks individually painted by master Mithila folk artisans.",
      ctaText: "Explore Sacred Wear",
      ctaLink: "#featured-collection",
    },
    {
      src: Banner2,
      tag: "TRADITIONAL FOLK ARTISTRY",
      title: "Mithila Devotional Apparel",
      description: "Intricate neem twig strokes and natural vegetable colors celebrating living Indian heritage.",
      ctaText: "View Masterpieces",
      ctaLink: "#masterpiece-spotlight",
    },
    {
      src: Banner13,
      tag: "FESTIVE & CEREMONIAL SILK",
      title: "Handcrafted Luxury Couture",
      description: "Pure Bhagalpuri silk drapes and designer kurtas adorned with sacred cultural symbolism.",
      ctaText: "Discover Signature Line",
      ctaLink: "#signature-collection",
    },
    {
      src: banner,
      tag: "DIRECT FROM RURAL ARTISANS",
      title: "Empowering Indian Makers",
      description: "Every purchase directly supports over 200 women artisans in rural Bihar & Jharkhand.",
      ctaText: "Shop Handcrafted",
      ctaLink: "/all-products",
    },
  ];

  const slides = dynamicSlides.length > 0 ? dynamicSlides : fallbackSlides;

  // Fetch dynamic banners from Supabase Edge Function
  useEffect(() => {
    let isMounted = true;
    const fetchBanners = async () => {
      try {
        setLoading(true);
        const response = await fetch(BANNER_API);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            const formatted = data
              .sort((a, b) => (a.index || 0) - (b.index || 0))
              .map((item) => ({
                src: item.image_url,
                tag: "KRISHNMAYI • SACRED CRAFT",
                title: item.title || "कृष्मयी Organic Collection",
                description: item.description || "Authentic handcrafted Indian heritage pieces crafted with care.",
                ctaText: "Explore Collection",
                ctaLink: "#featured-collection",
                id: item.id,
              }));
            if (isMounted) setDynamicSlides(formatted);
          }
        }
      } catch (err) {
        console.warn("Using curated fallback slides for Krishnmayi:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchBanners();
    return () => {
      isMounted = false;
    };
  }, []);

  // Slide navigation
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Auto-play timer (5.5s per slide)
  useEffect(() => {
    if (slides.length <= 1) return;
    autoPlayRef.current = setInterval(() => {
      nextSlide();
    }, 5500);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [currentIndex, slides.length]);

  const handleMouseEnter = () => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
  };

  const handleMouseLeave = () => {
    autoPlayRef.current = setInterval(() => {
      nextSlide();
    }, 5500);
  };

  const activeSlide = slides[currentIndex] || slides[0];

  return (
    <>
      <Helmet>
        <title>कृष्मयी (Krishnmayi) Organic | Sacred Handcrafted Indian Apparel | BiZhar Heritage</title>
        <meta
          name="description"
          content="Experience pure organic living with Krishnmayi — hand-painted Mithila kurtis, Ahimsa silk sarees, sacred cotton apparel, and artisanal organic textiles."
        />
        <meta
          name="keywords"
          content="Krishnmayi organic, handmade kurtis India, Ahimsa silk apparel, hand-painted traditional clothing, organic Indian textiles"
        />
        <link rel="canonical" href="https://www.bizharheritage.com/Krishmayihomepage" />

        {/* OpenGraph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BiZhar Heritage" />
        <meta property="og:title" content="कृष्मयी (Krishnmayi) Organic | Sacred Handcrafted Apparel" />
        <meta property="og:description" content="Experience pure organic living with Krishnmayi — hand-painted Mithila kurtas and artisanal organic textiles." />
        <meta property="og:url" content="https://www.bizharheritage.com/Krishmayihomepage" />
        <meta property="og:image" content="https://www.bizharheritage.com/og-image.jpg" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="कृष्मयी (Krishnmayi) Organic | Sacred Handcrafted Apparel" />
        <meta name="twitter:description" content="Pure organic living with hand-painted Mithila kurtas and artisanal textiles." />
        <meta name="twitter:image" content="https://www.bizharheritage.com/og-image.jpg" />
      </Helmet>

      <div className="krish-homepage-root">
        {/* ================= 1. LUXURY HERO CAROUSEL ================= */}
        <section
          className="krish-hero-section"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="krish-hero-viewport">
            {slides.map((slide, idx) => (
              <div
                key={slide.id || idx}
                className={`krish-hero-slide ${idx === currentIndex ? "active" : ""}`}
                style={{
                  backgroundImage: `url(${slide.src})`,
                }}
              >
                <div className="krish-hero-scrim" />

                <div className="heritage-container krish-hero-container">
                  <div className="krish-hero-content">
                    {/* Eyebrow Badge */}
                    <div className="krish-hero-badge">
                      <HiSparkles size={14} className="krish-gold-icon" />
                      <span>{slide.tag || "KRISHNMAYI • SACRED LIVING"}</span>
                    </div>

                    {/* Main Title */}
                    <h1 className="krish-hero-title">
                      {slide.title}
                    </h1>

                    {/* Description */}
                    <p className="krish-hero-desc">
                      {slide.description}
                    </p>

                    {/* Dual Action CTAs */}
                    <div className="krish-hero-actions">
                      <a href={slide.ctaLink || "#featured-collection"} className="krish-btn-hero-primary">
                        {slide.ctaText || "Explore Collection"} <FiArrowRight size={16} />
                      </a>

                      <a
                        href="https://wa.me/919934394040?text=Hello%20Krishnmayi%20Team%2C%20I%20would%20like%20to%20inquire%20about%20your%20organic%20hand-painted%20collection."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="krish-btn-hero-whatsapp"
                      >
                        <BsWhatsapp size={16} /> WhatsApp Order
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Controls */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                className="krish-hero-arrow krish-arrow-prev"
                onClick={prevSlide}
                aria-label="Previous slide"
              >
                <FiChevronLeft size={24} />
              </button>
              <button
                type="button"
                className="krish-hero-arrow krish-arrow-next"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <FiChevronRight size={24} />
              </button>

              {/* Progress Dots */}
              <div className="krish-hero-dots">
                {slides.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    className={`krish-hero-dot ${dotIdx === currentIndex ? "active" : ""}`}
                    onClick={() => setCurrentIndex(dotIdx)}
                    aria-label={`Go to slide ${dotIdx + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </section>

        {/* ================= 2. BRAND VALUES & TRUST PILLARS ================= */}
        <section className="krish-trust-section">
          <div className="heritage-container">
            <div className="krish-trust-grid">
              <div className="krish-trust-card">
                <div className="krish-trust-icon-box">
                  <FiFeather size={22} />
                </div>
                <div className="krish-trust-info">
                  <h4>100% Pure Organic Cotton</h4>
                  <p>Handwoven, chemical-free natural fibers that breathe gracefully in any weather.</p>
                </div>
              </div>

              <div className="krish-trust-card">
                <div className="krish-trust-icon-box">
                  <HiSparkles size={22} />
                </div>
                <div className="krish-trust-info">
                  <h4>Hand-Painted Mithila Folklore</h4>
                  <p>Every piece individually brushed by certified women master artists.</p>
                </div>
              </div>

              <div className="krish-trust-card">
                <div className="krish-trust-icon-box">
                  <FiHeart size={22} />
                </div>
                <div className="krish-trust-info">
                  <h4>Direct Artisan Empowerment</h4>
                  <p>100% fair trade supporting rural craft families across Bihar & Jharkhand.</p>
                </div>
              </div>

              <div className="krish-trust-card">
                <div className="krish-trust-icon-box">
                  <FiTruck size={22} />
                </div>
                <div className="krish-trust-info">
                  <h4>Pan-India Insured Express</h4>
                  <p>Safe transit guarantee with doorstep delivery and 7-day care promise.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 3. FEATURED KRISHNMAYI SACRED WEAR ================= */}
        <Krishmayiproduct />

        {/* ================= 4. CURATOR'S SIGNATURE MASTERPIECE ================= */}
        <Krishmayicost />

        {/* ================= 5. EVERYDAY SACRED WEAR ================= */}
        <Lowbuget />

        {/* ================= 6. SIGNATURE COUTURE & FESTIVE SILK ================= */}
        <Highrangekrishnamyi />

        {/* ================= 7. ARTISAN PHILOSOPHY BANNER ================= */}
        <section className="krish-story-section">
          <div className="heritage-container">
            <div className="krish-story-box">
              <span className="krish-story-badge">LIVING INDIAN TRADITION</span>
              <h2 className="krish-story-title">
                "Where Sacred Devotion Meets Pure Organic Living."
              </h2>
              <p className="krish-story-text">
                Krishnmayi was born out of a reverence for India's ancient folk traditions. Every garment is not just fabric, but a canvas carrying the blessings, folklore, and meticulous strokes of master women artisans who have preserved Mithila painting for generations.
              </p>
              <div className="krish-story-stats">
                <div className="krish-stat-item">
                  <strong>200+</strong>
                  <span>Women Artisans</span>
                </div>
                <div className="krish-stat-divider" />
                <div className="krish-stat-item">
                  <strong>100%</strong>
                  <span>Handcrafted</span>
                </div>
                <div className="krish-stat-divider" />
                <div className="krish-stat-item">
                  <strong>0%</strong>
                  <span>Synthetic Dyes</span>
                </div>
              </div>
              <Link to="/all-products" className="krish-story-btn">
                Browse Full BiZhar Heritage Collection &rarr;
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Krishmayihomepage;
