import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiCompass,
  FiShoppingBag,
  FiMessageCircle,
  FiPackage,
  FiArrowRight,
  FiCheck,
} from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";
import { BsWhatsapp } from "react-icons/bs";
import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Explore Our Wide Product Range",
    description:
      "Discover handcrafted products made with tradition, creativity, and attention to detail.",
    badge: "Curated Catalog",
    icon: <FiCompass size={28} />,
    color: "#B8550E",
    actionLink: "/all-products",
    actionText: "Browse Collection",
  },
  {
    number: "02",
    title: "Select Your Product",
    description:
      "Choose the perfect product that matches your style, space, and requirements.",
    badge: "Custom Match",
    icon: <FiShoppingBag size={28} />,
    color: "#D97706",
    actionLink: "/what-we-offer-bihar",
    actionText: "View Categories",
  },
  {
    number: "03",
    title: "Talk to Our Experts",
    description:
      "Need help choosing? Connect with our experts for personalized guidance and recommendations.",
    badge: "Artisan Advisory",
    icon: <FiMessageCircle size={28} />,
    color: "#8B2500",
    actionExternal: "https://wa.me/919288404060?text=Hello%20BiZhar%20Heritage,%20I%20would%20like%20expert%20guidance%20on%20choosing%20handicrafts.",
    actionText: "Chat with Curator",
    isWhatsApp: true,
  },
  {
    number: "04",
    title: "Place Your Order",
    description:
      "Finalize your selection and place your order with a smooth and hassle-free experience.",
    badge: "Insured Delivery",
    icon: <FiPackage size={28} />,
    color: "#059669",
    actionLink: "/cart",
    actionText: "Easy Checkout",
  },
];

// Framer Motion animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.22,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const HowItWorks = () => {
  return (
    <section className="heritage-how-section" id="how-it-works">
      {/* Decorative ambient background glows */}
      <div className="heritage-how-glow heritage-how-glow-1" aria-hidden="true" />
      <div className="heritage-how-glow heritage-how-glow-2" aria-hidden="true" />

      <div className="heritage-how-container">
        {/* Section Header */}
        <motion.div
          className="heritage-how-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="heritage-how-eyebrow-pill">
            <HiSparkles className="heritage-how-sparkle-icon" />
            <span>SIMPLE 4-STEP EXPERIENCE</span>
          </div>

          <h2 className="heritage-how-title">How It Works</h2>

          <p className="heritage-how-subtitle">
            Discover, choose, connect, and order — a simple journey to bring
            authentic craftsmanship into your space.
          </p>
        </motion.div>

        {/* Timeline & Steps Container */}
        <div className="heritage-how-timeline-wrapper">
          {/* Desktop Connecting Illuminated Line */}
          <div className="heritage-how-desktop-line" aria-hidden="true">
            <motion.div
              className="heritage-how-desktop-line-progress"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, ease: "easeInOut", delay: 0.3 }}
            />
            {/* Glowing Traveling Spark Particle */}
            <motion.div
              className="heritage-how-line-traveler"
              initial={{ left: "0%", opacity: 0 }}
              whileInView={{ left: "100%", opacity: [0, 1, 1, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: "easeInOut", delay: 0.4 }}
            />
          </div>

          {/* Mobile Vertical Connecting Line */}
          <div className="heritage-how-mobile-line" aria-hidden="true">
            <motion.div
              className="heritage-how-mobile-line-progress"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
            />
          </div>

          {/* 4-Step Cards Grid */}
          <motion.div
            className="heritage-how-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                className="heritage-how-card-col"
                variants={cardVariants}
              >
                <div className="heritage-how-card">
                  {/* Step Number Badge & Indicator */}
                  <div className="heritage-how-node-wrapper">
                    <div className="heritage-how-node">
                      <span className="heritage-how-node-number">
                        {step.number}
                      </span>
                      <div className="heritage-how-node-pulse" />
                    </div>
                  </div>

                  {/* Card Main Body */}
                  <div className="heritage-how-card-inner">
                    {/* Icon & Category Tag Header */}
                    <div className="heritage-how-card-top">
                      <div
                        className="heritage-how-icon-box"
                        style={{
                          color: step.color,
                          backgroundColor: `${step.color}12`,
                          borderColor: `${step.color}2A`,
                        }}
                      >
                        {step.icon}
                      </div>
                      <span className="heritage-how-badge">{step.badge}</span>
                    </div>

                    {/* Step Title & Description */}
                    <div className="heritage-how-card-content">
                      <span className="heritage-how-step-indicator">
                        STEP {step.number}
                      </span>
                      <h3 className="heritage-how-step-title">{step.title}</h3>
                      <p className="heritage-how-step-desc">
                        {step.description}
                      </p>
                    </div>

                    {/* Subtle Interactive Link Action */}
                    <div className="heritage-how-card-footer">
                      {step.actionExternal ? (
                        <a
                          href={step.actionExternal}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="heritage-how-action-btn"
                          style={{
                            borderColor: `${step.color}35`,
                            color: step.color,
                          }}
                        >
                          {step.isWhatsApp && <BsWhatsapp size={14} />}
                          <span>{step.actionText}</span>
                          <FiArrowRight size={14} className="heritage-how-btn-arrow" />
                        </a>
                      ) : (
                        <Link
                          to={step.actionLink}
                          className="heritage-how-action-btn"
                          style={{
                            borderColor: `${step.color}35`,
                            color: step.color,
                          }}
                        >
                          <span>{step.actionText}</span>
                          <FiArrowRight size={14} className="heritage-how-btn-arrow" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Trust & Assurance Footer Strip */}
        <motion.div
          className="heritage-how-trust-banner"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="heritage-how-trust-item">
            <FiCheck className="heritage-how-trust-icon" />
            <span>100% Genuine Artisan Origin</span>
          </div>
          <div className="heritage-how-trust-divider" />
          <div className="heritage-how-trust-item">
            <FiCheck className="heritage-how-trust-icon" />
            <span>Personal Curator Consultation</span>
          </div>
          <div className="heritage-how-trust-divider" />
          <div className="heritage-how-trust-item">
            <FiCheck className="heritage-how-trust-icon" />
            <span>Multi-Layer Safe Delivery Pan-India</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
