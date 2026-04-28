"use client";

export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div style={{ 
      position: "fixed", 
      top: 0, 
      left: 0, 
      width: "100%", 
      height: "100%", 
      backgroundColor: "rgba(35, 35, 35, 0.4)", 
      backdropFilter: "blur(8px)",
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      zIndex: 1000,
      animation: "fadeIn 0.3s ease"
    }}>
      <div 
        className="atelier-card" 
        style={{ 
          width: "480px", 
          padding: "2.5rem", 
          backgroundColor: "white",
          boxShadow: "0 24px 48px rgba(132, 28, 67, 0.15)",
          animation: "fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.5rem" }}>{title}</h2>
          <button 
            onClick={onClose} 
            style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "var(--on-surface-variant)" }}
          >
            ×
          </button>
        </div>
        {children}
      </div>
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
