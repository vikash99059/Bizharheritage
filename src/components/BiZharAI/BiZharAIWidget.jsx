import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";
import BiZharAIChat from "./BiZharAIChat";
import "./BiZharAIWidget.css";

const BiZharAIWidget = ({ isOpen: controlledIsOpen, setIsOpen: setControlledIsOpen }) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [hasPrompted, setHasPrompted] = useState(false);
  const location = useLocation();

  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;
  const setIsOpen = isControlled ? setControlledIsOpen : setInternalIsOpen;

  // Extract page context
  const getPageContext = () => {
    const path = location.pathname;
    const context = { page: path };

    if (path.startsWith("/product/")) {
      const parts = path.split("/");
      context.productId = parts[2] || null;
    } else if (path.includes("bihar")) {
      context.category = "Bihar Heritage";
    }
    return context;
  };

  // Close on Escape key press and listen to openBiZharAI event
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    const handleOpenAI = () => {
      setIsOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("openBiZharAI", handleOpenAI);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("openBiZharAI", handleOpenAI);
    };
  }, [isOpen, setIsOpen]);

  // Gentle initial badge animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasPrompted(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bizhar-ai-widget-wrapper">
      {/* Main Chat Panel Container */}
      {isOpen && (
        <div className="bizhar-ai-overlay-backdrop" onClick={() => setIsOpen(false)}>
          <div
            className="bizhar-ai-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <BiZharAIChat
              onClose={() => setIsOpen(false)}
              pageContext={getPageContext()}
            />
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      {!isOpen && (
        <div className="bizhar-ai-fab-container">
          {hasPrompted && (
            <div className="bizhar-ai-fab-tooltip" onClick={() => setIsOpen(true)}>
              <span className="bizhar-ai-tooltip-sparkle">✨</span>
              <span>Need help choosing? <strong>Ask BiZhar AI</strong></span>
            </div>
          )}

          <button
            type="button"
            className="bizhar-ai-fab-btn"
            onClick={() => setIsOpen(true)}
            aria-label="Open BiZhar AI Shopping Assistant"
            title="BiZhar AI Shopping Assistant"
          >
            <div className="bizhar-ai-fab-glow" />
            <HiSparkles className="bizhar-ai-fab-icon" size={22} />
            <span className="bizhar-ai-fab-label">BiZhar AI</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default BiZharAIWidget;
