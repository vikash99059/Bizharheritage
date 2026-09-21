import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Telecast from "./pages/Telecast";
import Donations from "./pages/Donations";
import News from "./pages/News";
import Login from "./pages/modules/Login.jsx";
import Events from "./pages/Events";
import Navbar from "./layouts/Navbar";
import "./App.css";
import About from "./pages/About";
import Footer from "./pages/Footer.jsx";
import Aboutjharkhand from "./pages/Aboutjharkhand.jsx";
import ScrollToTop from "./pages/ScrollToTop.jsx";
import Vendorpage from "./pages/Vendorpage.jsx";
import Jharkhandvendor from "./pages/modules/Jharkhandvendor.jsx";
import Profile from "./pages/Profile.jsx";
import Biharmarketpage from "./pages/Biharmarketpage.jsx";
import Whatweofferbihar from "./pages/Whatweofferbihar.jsx";
import Whatweofferjharkhand from "./pages/Whatweofferjharkhand.jsx";
import Blogpage from "./pages/Blogpage.jsx";
import NewAbout from "./pages/NewAbout";
import Art from "./pages/Art.jsx";
import GA4Tracker from "./pages/GA4Tracker.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import CartPage from "./pages/Cartpage.jsx";
import Allproduct from "./pages/Allproduct.jsx";
import Krishmayihomepage from "./pages/modules/Krishmayi/Krishmayihomepage.jsx";
import Krishmuinavbar from "./pages/modules/Krishmayi/Krishmuinavbar.jsx";
import Toast from "./components/Toast";
import MobileBottomNav from "./layouts/MobileBottomNav";
import BiZharAIWidget from "./components/BiZharAI/BiZharAIWidget";

function Layout() {
  const location = useLocation();
  const [isAIOpen, setIsAIOpen] = useState(false);

  const krishmyiRoutes = ["/Krishmayihomepage"];
  const isKrishmayi = krishmyiRoutes.includes(location.pathname);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "var(--color-bg, #FAF7F2)" }}>
      {/* Dynamic Global Navbar */}
      {isKrishmayi ? <Krishmuinavbar /> : <Navbar />}

      {/* Global Scroll Handler & Analytics */}
      <ScrollToTop />
      <GA4Tracker />

      {/* Page Routes */}
      <main style={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/telecast" element={<Telecast />} />
          <Route path="/donations" element={<Donations />} />
          <Route path="/news" element={<News />} />
          <Route path="/events" element={<Events />} />
          <Route path="/contact" element={<Login />} />
          <Route path="/about-bihar" element={<About />} />
          <Route path="/about-jharkhand" element={<Aboutjharkhand />} />
          <Route path="/vendor-bihar" element={<Vendorpage />} />
          <Route path="/vendor-jharkhand" element={<Jharkhandvendor />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/biharmarket" element={<Biharmarketpage />} />
          <Route path="/what-we-offer-bihar" element={<Whatweofferbihar />} />
          <Route path="/what-we-offer-bihar/:productId" element={<Whatweofferbihar />} />
          <Route path="/product" element={<Allproduct />} />
          <Route path="/products" element={<Allproduct />} />
          <Route path="/product/:productId" element={<ProductDetailPage />} />
          <Route path="/what-we-offer-jharkhand" element={<Whatweofferjharkhand />} />
          <Route path="/blog" element={<Blogpage />} />
          <Route path="/NewAbout" element={<NewAbout />} />
          <Route path="/Art" element={<Art />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/all-products" element={<Allproduct />} />
          <Route path="/Krishmayihomepage" element={<Krishmayihomepage />} />
        </Routes>
      </main>

      {/* BiZhar AI Shopping & Heritage Assistant */}
      <BiZharAIWidget isOpen={isAIOpen} setIsOpen={setIsAIOpen} />

      {/* Global Toast Notification System */}
      <Toast />

      {/* Mobile Sticky Bottom Navigation */}
      {!isKrishmayi && <MobileBottomNav onOpenAI={() => setIsAIOpen(true)} />}

      {/* Global Footer */}
      {!isKrishmayi && <Footer />}
    </div>
  );
}

function App() {
  return <Layout />;
}

export default App;
