import React from "react";
import { Link } from "react-router-dom";
import { FiChevronRight, FiHome } from "react-icons/fi";
import "./Breadcrumbs.css";

const Breadcrumbs = ({ items = [] }) => {
  const getSafeLabel = (label) => {
    if (!label) return "";
    if (typeof label === "string") return label;
    if (typeof label === "object") return label.name || label.title || label.slug || "";
    return String(label);
  };

  return (
    <nav className="heritage-breadcrumbs" aria-label="Breadcrumb">
      <Link to="/" className="heritage-breadcrumb-link" title="Home">
        <FiHome size={13} style={{ verticalAlign: "-1px" }} />
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const targetLink = item.link || item.path;
        const labelText = getSafeLabel(item.label || item.name);
        if (!labelText) return null;

        return (
          <React.Fragment key={index}>
            <FiChevronRight className="heritage-breadcrumb-sep" size={11} />
            {isLast || !targetLink ? (
              <span className="heritage-breadcrumb-active">{labelText}</span>
            ) : (
              <Link to={targetLink} className="heritage-breadcrumb-link">
                {labelText}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
