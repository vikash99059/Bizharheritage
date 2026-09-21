import React from "react";
import "./ProductSkeleton.css";

const ProductSkeleton = ({ count = 8 }) => {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="skeleton-card">
          <div className="skeleton-image shimmer-element" />
          <div className="skeleton-body">
            <div className="skeleton-line-sm shimmer-element" />
            <div className="skeleton-line-title shimmer-element" />
            <div className="skeleton-line-price shimmer-element" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductSkeleton;
