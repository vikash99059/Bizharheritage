import React, { useState, useEffect, useRef } from "react";
import { FiSend, FiX, FiRefreshCw, FiGift, FiTag, FiShoppingBag, FiCompass } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";
import { BsWhatsapp } from "react-icons/bs";
import BiZharAIMessage from "./BiZharAIMessage";
import BiZharAISuggestions from "./BiZharAISuggestions";
import { sendAIChatMessage } from "../../services/aiChatService";
import "./BiZharAIWidget.css";

const INITIAL_SUGGESTIONS = [
  "🎁 Find a Gift",
  "💰 Under ₹2,000",
  "🎨 Madhubani Art",
  "🏡 Home Décor",
  "🥻 Hand-Painted Sarees",
  "✨ Bihar Heritage"
];

const QUICK_STARTERS = [
  { icon: FiGift, label: "Find a Gift", query: "I need a thoughtful gift for family under ₹2,000" },
  { icon: FiTag, label: "Shop by Budget", query: "Show me authentic Bihar handicrafts under ₹1,000" },
  { icon: FiShoppingBag, label: "Madhubani Folk Art", query: "Show me genuine Madhubani paintings and home decor" },
  { icon: FiCompass, label: "Bihar Heritage", query: "Tell me about Bihar craft traditions and show products" },
];

const BiZharAIChat = ({ onClose, pageContext = {} }) => {
  const [messages, setMessages] = useState([
    {
      id: "welcome-1",
      role: "assistant",
      content: "Namaste! 🙏 Welcome to BiZhar Heritage. I am BiZhar AI — your personal shopping & cultural assistant.\n\nI can help you discover genuine GI-tagged Madhubani paintings, hand-painted sarees, traditional home décor, and thoughtful handcrafted gifts. What are you looking for today?",
      products: [],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState(INITIAL_SUGGESTIONS);
  const [conversationId] = useState(() => "bizhar-" + Math.random().toString(36).substring(2, 9));

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = async (customQuery = null) => {
    const text = (customQuery || input).trim();
    if (!text || isLoading) return;

    const userMessage = {
      id: "user-" + Date.now(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!customQuery) setInput("");
    setIsLoading(true);

    try {
      // Build lightweight conversation history
      const history = messages.slice(-4).map((m) => ({
        role: m.role,
        content: m.content
      }));

      const response = await sendAIChatMessage({
        message: text,
        conversationId,
        context: pageContext,
        history
      });

      const aiMessage = {
        id: "ai-" + Date.now(),
        role: "assistant",
        content: response.message || "Here are handcrafted recommendations matching your request:",
        products: response.products || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMessage]);

      if (Array.isArray(response.suggestedActions) && response.suggestedActions.length > 0) {
        setSuggestions(response.suggestedActions);
      } else {
        setSuggestions(INITIAL_SUGGESTIONS);
      }

    } catch (err) {
      console.error("BiZhar AI error:", err);
      const errorMessage = {
        id: "ai-err-" + Date.now(),
        role: "assistant",
        content: "I'm having a brief connection issue. Please feel free to ask again or browse our curated collections directly.",
        products: [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: "welcome-reset-" + Date.now(),
        role: "assistant",
        content: "Namaste! 🙏 Chat refreshed. How may I assist your handcrafted shopping journey today?",
        products: [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setSuggestions(INITIAL_SUGGESTIONS);
  };

  return (
    <div className="bizhar-ai-chat-panel">
      {/* Header */}
      <div className="bizhar-ai-chat-header">
        <div className="bizhar-ai-header-brand">
          <div className="bizhar-ai-header-icon">
            <HiSparkles size={16} />
          </div>
          <div>
            <div className="bizhar-ai-header-title-row">
              <h3 className="bizhar-ai-header-title">BiZhar AI</h3>
              <span className="bizhar-ai-status-badge">
                <span className="bizhar-ai-status-dot" /> Online
              </span>
            </div>
            <p className="bizhar-ai-header-subtitle">Heritage Shopping & Craft Assistant</p>
          </div>
        </div>

        <div className="bizhar-ai-header-actions">
          <button
            type="button"
            className="bizhar-ai-header-btn"
            onClick={handleResetChat}
            title="Restart Conversation"
          >
            <FiRefreshCw size={14} />
          </button>
          <button
            type="button"
            className="bizhar-ai-header-btn"
            onClick={onClose}
            title="Close BiZhar AI"
          >
            <FiX size={18} />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="bizhar-ai-messages-body">
        {messages.map((msg) => (
          <BiZharAIMessage key={msg.id} message={msg} />
        ))}

        {/* Quick Starters on Fresh Chat */}
        {messages.length === 1 && (
          <div className="bizhar-ai-quick-starters-grid">
            {QUICK_STARTERS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  type="button"
                  className="bizhar-ai-starter-card"
                  onClick={() => handleSend(item.query)}
                >
                  <Icon className="bizhar-ai-starter-icon" size={16} />
                  <span className="bizhar-ai-starter-label">{item.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="bizhar-ai-message-row assistant">
            <div className="bizhar-ai-avatar">
              <HiSparkles size={14} />
            </div>
            <div className="bizhar-ai-bubble assistant bizhar-ai-typing-bubble">
              <span className="bizhar-ai-typing-text">BiZhar AI is curating recommendations</span>
              <span className="bizhar-ai-dot-flashing" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Dynamic Suggestions Carousel */}
      <BiZharAISuggestions
        suggestions={suggestions}
        onSelectSuggestion={(s) => handleSend(s)}
      />

      {/* Sticky Input Footer */}
      <div className="bizhar-ai-input-footer">
        <div className="bizhar-ai-input-wrap">
          <input
            ref={inputRef}
            type="text"
            className="bizhar-ai-input-field"
            placeholder="Ask anything... (e.g. Madhubani art under ₹1500)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            aria-label="Ask BiZhar AI"
          />
          <button
            type="button"
            className="bizhar-ai-send-btn"
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
          >
            <FiSend size={15} />
          </button>
        </div>

        <div className="bizhar-ai-footer-note">
          <span>Official AI Assistant of BiZhar Heritage • 100% Authentic Crafts</span>
        </div>
      </div>
    </div>
  );
};

export default BiZharAIChat;
