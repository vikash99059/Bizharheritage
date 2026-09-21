import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import "./QuickCategoryStrip.css";

// Imports
import madhubani from "../Productimage/madhubani.jpeg";
import wall from "../Productimage/madhubaniwall.jpeg";
import kurti1 from "../Productimage/silkkurti.jpeg";
import shorai from "../Productimage/shorai.jpeg";
import gifts from "./gifts.png";
import kidscraft from "../Productimage/kidscraft.jpeg";

const categories = [
  {
    name: "Home Décor",
    img: wall,
    link: "/all-products?category=Home Décor",
    tag: "Artisan Accents"
  },
  {
    name: "Paintings & Folk Art",
    img: madhubani,
    link: "/all-products?category=Painting",
    tag: "Mithila & Sohrai"
  },
  {
    name: "Handloom & Apparel",
    img: kurti1,
    link: "/all-products?category=Textile",
    tag: "Pure Silk & Cotton"
  },
  {
    name: "Tribal Crafts",
    img: shorai,
    link: "/all-products?category=Handicrafts",
    tag: "Authentic Murals"
  },
  {
    name: "Artisan Gifting",
    img: gifts,
    link: "/all-products?category=Gifts",
    tag: "Handcrafted Sets"
  },
  {
    name: "Heritage Classics",
    img: kidscraft,
    link: "/what-we-offer-bihar",
    tag: "Living Culture"
  },
];

const QuickCategoryStrip = () => {
  return (
    <section className="heritage-quick-categories">
      <div className="heritage-container">
        <div className="heritage-quick-grid">
          {categories.map((cat, idx) => (
            <Link key={idx} to={cat.link} className="heritage-quick-tile">
              <div className="heritage-quick-thumb-wrap">
                <img src={cat.img} alt={cat.name} className="heritage-quick-thumb" />
              </div>
              <div className="heritage-quick-info">
                <span className="heritage-quick-tag">{cat.tag}</span>
                <h3 className="heritage-quick-name">{cat.name}</h3>
              </div>
              <FiArrowRight size={14} className="heritage-quick-arrow" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickCategoryStrip;
