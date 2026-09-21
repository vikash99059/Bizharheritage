import React from "react";
import { HiSparkles } from "react-icons/hi";
import BiZharAIProductCard from "./BiZharAIProductCard";
import "./BiZharAIMessage.css";

const BiZharAIMessage = ({ message, onSelectProduct }) => {
  const isUser = message.role === "user";

  const renderContent = (text) => {
    if (!text) return null;
    const lines = text.split("\n");
    return lines.map((line, i) => {
      if (line.startsWith("- ") || line.startsWith("• ")) {
        return (
          <li key={i} className="bizhar-ai-bullet">
            {line.substring(2)}
          </li>
        );
      }
      if (line.trim() === "") {
        return <div key={i} className="bizhar-ai-gap" />;
      }
      return <p key={i} className="bizhar-ai-para">{line}</p>;
    });
  };

  return (
    <div className={`bizhar-ai-message-row ${isUser ? "user" : "assistant"}`}>
      {!isUser && (
        <div className="bizhar-ai-avatar">
          <HiSparkles size={14} />
        </div>
      )}

      <div className="bizhar-ai-bubble-container">
        <div className={`bizhar-ai-bubble ${isUser ? "user" : "assistant"}`}>
          <div className="bizhar-ai-text">{renderContent(message.content)}</div>
          
          <span className="bizhar-ai-timestamp">
            {message.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        {/* Product Recommendations Carousel */}
        {!isUser && Array.isArray(message.products) && message.products.length > 0 && (
          <div className="bizhar-ai-products-carousel-wrap">
            <div className="bizhar-ai-carousel-header">
              <span>Authentic Heritage Matches ({message.products.length})</span>
            </div>
            <div className="bizhar-ai-products-carousel">
              {message.products.map((prod) => (
                <BiZharAIProductCard
                  key={prod.id}
                  product={prod}
                  onSelect={onSelectProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BiZharAIMessage;
