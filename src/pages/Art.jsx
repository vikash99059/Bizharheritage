import { Helmet } from "react-helmet-async";
import React from "react";
import ArtBanner from "./ArtBanner";
import Topartists from "./Topartists";
import Gellery from "./Gellery";
import ImageTrainSlider from "./ImageTrainSlider";
import SupportivePillars from "./SupportivePillars.jsx";
import Footer from "./Footer.jsx";

const ArtisansPage = () => {
  return (
    <>
      <Helmet>
        <title>Master Artisans & Living Craft Legacies | BiZhar Heritage</title>
        <meta
          name="description"
          content="Meet the indigenous master artisans of Bihar and Jharkhand. Discover the creators behind Madhubani paintings, Tikuli craft, Manjusha art, and tribal metalworks."
        />
        <meta
          name="keywords"
          content="Indian master artisans, Madhubani artists, Bihar folk artists, indigenous Indian craftsmen, tribal creators Jharkhand"
        />
        <link rel="canonical" href="https://www.bizharheritage.com/Art" />

        {/* OpenGraph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BiZhar Heritage" />
        <meta property="og:title" content="Master Artisans & Living Craft Legacies | BiZhar Heritage" />
        <meta property="og:description" content="Meet the master artisans of Bihar & Jharkhand preserving centuries of indigenous Indian folk arts." />
        <meta property="og:url" content="https://www.bizharheritage.com/Art" />
        <meta property="og:image" content="https://www.bizharheritage.com/og-image.jpg" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Master Artisans & Living Craft Legacies" />
        <meta name="twitter:description" content="Meet the master artisans of Bihar & Jharkhand preserving centuries of indigenous Indian folk arts." />
        <meta name="twitter:image" content="https://www.bizharheritage.com/og-image.jpg" />
      </Helmet>
      <ArtBanner />
      <Topartists />
      <SupportivePillars />
      {/* <ImageTrainSlider /> */}
        {/* <Gellery /> */}
        <Footer />

    </>
  );
};

export default ArtisansPage;

