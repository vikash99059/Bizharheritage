import React from "react";
import "./BiZharAISuggestions.css";

const BiZharAISuggestions = ({ suggestions = [], onSelectSuggestion }) => {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="bizhar-ai-suggestions-container">
      <div className="bizhar-ai-suggestions-scroll">
        {suggestions.map((item, idx) => (
          <button
            key={idx}
            type="button"
            className="bizhar-ai-suggestion-chip"
            onClick={() => onSelectSuggestion(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BiZharAISuggestions;
