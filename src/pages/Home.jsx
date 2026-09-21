import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import MainBanner from "./modules/MainBanner.jsx";
import QuickCategoryStrip from "./modules/QuickCategoryStrip.jsx";
import Categry from "./modules/Categry.jsx";
import HandicraftGallery from "./HandicraftGallery.jsx";
import Ourproduct from "./Ourproduct.jsx";
import Videoalumni from "./modules/Videoalumni.jsx";
import Buget from "./Buget";
import Highbuget from "./Highbuget";
import HowItWorks from "./modules/HowItWorks.jsx";
import Ourpolicy from "./Ourpolicy";
import Newsletter from "../components/Newsletter";

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Are the handicrafts on BiZhar Heritage 100% authentic and handmade?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, every artifact and folk painting on BiZhar Heritage is 100% handmade and sourced directly from certified master artisans in rural artisan clusters across Bihar and Jharkhand."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer free shipping across India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, BiZhar Heritage offers insured pan-India delivery with free shipping on all orders above ₹999."
        }
      },
      {
        "@type": "Question",
        "name": "What traditional craft forms are available at BiZhar Heritage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We showcase authentic Madhubani (Mithila) paintings, Tikuli craft, Sikki golden grass handicrafts, Manjusha art, Bhagalpuri Tussar silk textiles, Dhokra lost-wax brass metal art, and Sohrai tribal paintings."
        }
      },
      {
        "@type": "Question",
        "name": "Can I order customized artisan gifts for weddings and corporate events?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we specialize in curated artisan gifting with custom artisan packaging for weddings, corporate celebrations, and festive return gifts."
        }
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Buy Authentic Indian Handicrafts & Home Décor Online | BiZhar Heritage</title>
        <meta
          name="description"
          content="Shop authentic handmade handicrafts, Madhubani folk paintings, Sikki grass decor & traditional artisan gifts at BiZhar Heritage. 100% genuine mastercrafts with free delivery across India."
        />
        <meta
          name="keywords"
          content="buy handmade handicrafts online India, authentic Indian handcrafted home decor, Madhubani paintings online, Sikki grass crafts, Dhokra tribal art, Bihar heritage crafts, traditional return gifts India"
        />
        <link rel="canonical" href="https://www.bizharheritage.com/" />

        {/* OpenGraph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BiZhar Heritage" />
        <meta property="og:title" content="BiZhar Heritage — Authentic Handmade Indian Handicrafts & Home Décor" />
        <meta property="og:description" content="Shop authentic handmade handicrafts, Madhubani folk paintings, Sikki grass decor & traditional artisan gifts with free delivery across India." />
        <meta property="og:url" content="https://www.bizharheritage.com/" />
        <meta property="og:image" content="https://www.bizharheritage.com/og-image.jpg" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="BiZhar Heritage — Buy Authentic Handmade Indian Handicrafts" />
        <meta name="twitter:description" content="Shop authentic handmade handicrafts, Madhubani folk paintings, Sikki grass decor & traditional artisan gifts with free delivery across India." />
        <meta name="twitter:image" content="https://www.bizharheritage.com/og-image.jpg" />

        {/* FAQ Schema */}
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div style={{ backgroundColor: "var(--color-bg, #FAF7F2)" }}>
        {/* 1. Cinematic Hero Section */}
        <MainBanner />

        {/* 2. Quick Category Shopping Shortcuts */}
        <QuickCategoryStrip />

        {/* 3. Editorial "Shop by Category" Grid */}
        <Categry />

        {/* 4. Best Sellers & New Arrivals Compact Showcase */}
        <HandicraftGallery />

        {/* 5. Regional Mastercrafts & Trending Shelves */}
        <Ourproduct />

        {/* 6. Gifting & Living Craft Stories */}
        <Videoalumni />

        {/* 7. Accessible Artisan Treasures Under ₹999 */}
        <Buget />

        {/* 8. Collector's Luxury Heritage & Masterpieces */}
        <Highbuget />

        {/* 9. Seamless Customer Journey — How It Works */}
        <HowItWorks />

        {/* 10. Heritage Commitments & Trust */}
        <Ourpolicy />

        {/* 11. Newsletter Signup */}
        <Newsletter />
      </div>
    </>
  );
};

export default Home;