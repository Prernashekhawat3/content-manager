"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Modal from "../components/Modal";
import { FilterProvider, useFilter } from "../context/FilterContext";
import "./globals.css";

function Header() {
  const { platformFilter, setPlatformFilter } = useFilter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState(1);
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [multiPlatforms, setMultiPlatforms] = useState([]);

  const platforms = [
    { name: "Instagram", icon: "📸", color: "#E1306C", formats: ["Reels", "Static Post", "Story", "Carousel"] },
    { name: "LinkedIn", icon: "💼", color: "#0077B5", formats: ["Static Post", "Video Post", "Carousel (PDF)", "Article"] },
    { name: "YouTube", icon: "🎥", color: "#FF0000", formats: ["Video", "Shorts", "Community Post"] },
    { name: "Medium", icon: "✍️", color: "#000000", formats: ["Article", "Newsletter"] },
  ];

  const handlePlatformSelect = (p) => {
    if (p === 'Omnichannel') {
      setSelectedPlatform({ name: 'Omnichannel', color: 'var(--primary)', formats: ["Cross-Platform Post", "Unified Video/Shorts"] });
      setModalStep(2);
    } else {
      setSelectedPlatform(p);
      setModalStep(3);
    }
  };

  const toggleMultiPlatform = (name) => {
    setMultiPlatforms(prev => prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]);
  };

  const handleFormatSelect = (f) => {
    window.location.href=`/content/new?platform=${selectedPlatform.name}&format=${f}&targets=${multiPlatforms.join(',')}`;
    setIsModalOpen(false);
    setModalStep(1);
  };

  return (
    <header style={{ marginBottom: "2.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 100 }}>
      <div>
        <h1 style={{ fontSize: "1.75rem", fontWeight: "700" }}>Workspace</h1>
        <p style={{ color: "var(--on-surface-variant)", fontSize: "0.875rem" }}>Curating your professional narrative.</p>
      </div>
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        {/* GLOBAL PLATFORM FILTER */}
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "0.75rem",
          backgroundColor: "var(--surface-container-low)",
          padding: "0.5rem 1.25rem",
          borderRadius: "2rem",
          border: "1px solid var(--surface-container-high)"
        }}>
          <span style={{ fontSize: "0.7rem", fontWeight: "800", color: "var(--on-surface-variant)", textTransform: "uppercase" }}>View</span>
          <select 
            value={platformFilter} 
            onChange={(e) => setPlatformFilter(e.target.value)}
            style={{ 
              background: "none", 
              border: "none", 
              fontWeight: "700", 
              color: "var(--primary)", 
              cursor: "pointer", 
              outline: "none",
              fontSize: "0.875rem"
            }}
          >
            <option>All Platforms</option>
            <option>Instagram</option>
            <option>LinkedIn</option>
            <option>YouTube</option>
            <option>Medium</option>
          </select>
        </div>

        <button className="atelier-btn-primary" onClick={() => { setIsModalOpen(true); setModalStep(1); }}>+ New Entry</button>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={modalStep === 1 ? "Step 1: Choose Platform" : modalStep === 2 ? "Multi-Platform Select" : `Step 2: Choose Format`}
      >
        <div style={{ marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
            {[1, 2, 3].map(s => (
              <div key={s} style={{ flex: 1, height: "4px", backgroundColor: s <= (modalStep === 3 ? 2 : modalStep) ? "var(--primary)" : "var(--surface-container-high)", borderRadius: "2px" }}></div>
            ))}
          </div>
        </div>

        {modalStep === 1 ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
            {platforms.map(p => (
              <button key={p.name} onClick={() => handlePlatformSelect(p)} className="selection-btn">
                <span style={{ fontSize: "2rem" }}>{p.icon}</span>
                <span style={{ fontWeight: "800", fontSize: "0.9375rem" }}>{p.name}</span>
              </button>
            ))}
            <button onClick={() => handlePlatformSelect('Omnichannel')} className="selection-btn" style={{ gridColumn: "span 2", background: "var(--tertiary)", borderColor: "var(--primary)" }}>
              <span style={{ fontSize: "2.25rem" }}>🚀</span>
              <div style={{ textAlign: "center" }}>
                <span style={{ fontWeight: "900", color: "var(--primary)", display: "block" }}>OMNICHANNEL</span>
                <span style={{ fontSize: "0.7rem", color: "var(--primary)", fontWeight: "600" }}>Post to multiple platforms at once</span>
              </div>
            </button>
          </div>
        ) : modalStep === 2 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {platforms.map(p => (
              <div key={p.name} onClick={() => toggleMultiPlatform(p.name)} style={{ padding: "1.25rem", borderRadius: "1.25rem", border: `2.5px solid ${multiPlatforms.includes(p.name) ? 'var(--primary)' : 'var(--surface-container-high)'}`, background: multiPlatforms.includes(p.name) ? 'var(--tertiary)' : 'white', display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}><span>{p.icon}</span><span style={{ fontWeight: "800" }}>{p.name}</span></div>
                <div style={{ width: "24px", height: "24px", borderRadius: "50%", border: "2px solid var(--primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>{multiPlatforms.includes(p.name) && <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "var(--primary)" }}></div>}</div>
              </div>
            ))}
            <button disabled={multiPlatforms.length === 0} onClick={() => setModalStep(3)} className="atelier-btn-primary" style={{ marginTop: "1.5rem", width: "100%", padding: "1.25rem" }}>Continue to Formats →</button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ padding: "1rem", backgroundColor: "var(--surface-container-low)", borderRadius: "1rem", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
               <span style={{ fontSize: "1.25rem" }}>{selectedPlatform?.icon}</span>
               <span style={{ fontWeight: "800", color: "var(--primary)", fontSize: "0.875rem" }}>{selectedPlatform?.name.toUpperCase()} PRESETS</span>
            </div>
            {selectedPlatform?.formats.map(f => (
              <button key={f} onClick={() => handleFormatSelect(f)} style={{ padding: "1.5rem", borderRadius: "1.25rem", border: "1.5px solid var(--surface-container-high)", background: "white", cursor: "pointer", textAlign: "left", fontWeight: "800", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.2s" }}>
                <span>{f}</span>
                <span style={{ color: "var(--primary)" }}>Create →</span>
              </button>
            ))}
            <button onClick={() => setModalStep(1)} style={{ background: "none", border: "none", color: "var(--on-surface-variant)", fontWeight: "700", fontSize: "0.8125rem", cursor: "pointer", marginTop: "1rem" }}>← Back to Platforms</button>
          </div>
        )}
      </Modal>

      <style jsx global>{`
        .selection-btn { padding: 1.5rem; border-radius: 1.25rem; border: 2.5px solid var(--surface-container-high); background: white; cursor: pointer; display: flex; flex-direction: column; alignItems: center; gap: 0.75rem; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
        .selection-btn:hover { border-color: var(--primary); transform: translateY(-4px); box-shadow: 0 10px 20px rgba(132, 28, 67, 0.08); }
      `}</style>
    </header>
  );
}

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const navLinks = [
    { name: "Dashboard", href: "/" },
    { name: "Kanban", href: "/kanban" },
    { name: "Calendar", href: "/calendar" },
    { name: "Settings", href: "/settings" },
  ];

  return (
    <html lang="en">
      <body>
        <FilterProvider>
          <div style={{ display: "flex", minHeight: "100vh" }}>
            {/* Sidebar */}
            <aside className="atelier-sidebar" style={{ width: "280px", position: "fixed" }}>
              <div style={{ marginBottom: "3rem" }}>
                <h2 style={{ fontSize: "1.25rem", color: "var(--primary)", fontWeight: "800" }}>BruSocial</h2>
              </div>
              <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {navLinks.map((link) => (
                  <Link key={link.name} href={link.href} className={`nav-link ${pathname === link.href ? "active" : ""}`}>
                    {link.name}
                  </Link>
                ))}
              </nav>
            </aside>

            {/* Main Content */}
            <main className="atelier-main" style={{ marginLeft: "280px" }}>
              <Header />
              {children}
            </main>
          </div>
        </FilterProvider>
      </body>
    </html>
  );
}
