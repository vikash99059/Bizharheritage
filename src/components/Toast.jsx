import React, { useState, useEffect } from "react";
import { FiCheckCircle, FiInfo } from "react-icons/fi";
import "./Toast.css";

// Helper function that can be imported and called anywhere
export const showToast = (message, type = "success") => {
  window.dispatchEvent(
    new CustomEvent("showHeritageToast", {
      detail: { message, type }
    })
  );
};

const Toast = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleShowToast = (e) => {
      const { message, type } = e.detail;
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3500);
    };

    window.addEventListener("showHeritageToast", handleShowToast);
    return () => window.removeEventListener("showHeritageToast", handleShowToast);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="heritage-toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className="heritage-toast">
          <FiCheckCircle className="heritage-toast-icon" size={18} />
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
};

export default Toast;
