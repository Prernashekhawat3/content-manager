"use client";

import Link from "next/link";
import { use, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function ContentDetails({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const searchParams = useSearchParams();
  const id = params.id;
  
  const stages = ["Idea", "Scripting", "In Review", "Approved", "Scheduled", "Posted"];
  
  // States for the new structured workflow fields
  const [contentData, setContentData] = useState({
    title: "",
    referenceLink: "",
    ideaSource: "",
    masterCaption: "",
    platformNotes: "",
    requirements: ""
  });

  const queryPlatform = searchParams.get("platform") || "Instagram";
  const queryFormat = searchParams.get("format") || "Post";
  const queryDate = searchParams.get("date") || "Apr 20, 2026";

  const getPlatformInfo = (platform) => {
    switch (platform) {
      case 'Instagram': return { color: '#E1306C', icon: '📸', reqs: "Focus on visual hook. Use 3-5 high-intent hashtags." };
      case 'LinkedIn': return { color: '#0077B5', icon: '💼', reqs: "Professional tone. Break text into readable chunks. No links in first comment." };
      case 'YouTube': return { color: '#FF0000', icon: '🎥', reqs: "Thumbnail is 80% of success. Strong CTA in first 15 seconds." };
      case 'Medium': return { color: '#000000', icon: '✍️', reqs: "SEO-friendly header. High-quality cover image required." };
      default: return { color: 'var(--primary)', icon: '📝', reqs: "Standard quality check." };
    }
  };

  const info = getPlatformInfo(queryPlatform);

  const handleSave = () => {
    alert("Workflow State Saved: Your planning details are now synchronized.");
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", animation: "fadeInUp 0.8s ease-out", paddingBottom: "10rem" }}>
      {/* Top Navigation & Status */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <Link href="/" style={{ color: "var(--primary)", fontWeight: "800", textDecoration: "none", fontSize: "0.875rem" }}>← WORKSPACE</Link>
          <div style={{ height: "20px", width: "1px", backgroundColor: "var(--surface-container-high)" }}></div>
          <span style={{ fontSize: "0.875rem", fontWeight: "800", color: "var(--on-surface-variant)" }}>PLANNING FOR: <span style={{ color: "var(--primary)" }}>{queryDate}</span></span>
        </div>
        
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {stages.map((stage, i) => (
            <div key={stage} style={{ 
              padding: "0.5rem 1rem", 
              borderRadius: "2rem", 
              fontSize: "0.7rem", 
              fontWeight: "800",
              backgroundColor: i === 0 ? "var(--primary)" : "var(--surface-container-low)",
              color: i === 0 ? "white" : "var(--on-surface-variant)",
              textTransform: "uppercase"
            }}>{stage}</div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: "3rem" }}>
        {/* Step 4: Detailed Inputs */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          
          {/* Header Summary */}
          <div className="atelier-card" style={{ padding: "2.5rem", borderTop: `8px solid ${info.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <span style={{ fontSize: "0.75rem", fontWeight: "900", color: info.color, letterSpacing: "0.1em" }}>
                  {info.icon} {queryPlatform.toUpperCase()} • {queryFormat.toUpperCase()}
                </span>
                <input 
                  type="text" 
                  placeholder="Enter Content Title..." 
                  style={{ display: "block", width: "100%", border: "none", fontSize: "2.5rem", fontWeight: "700", marginTop: "1rem", outline: "none", backgroundColor: "transparent" }}
                  defaultValue={id === "new" ? "" : "Summer Trend Analysis"}
                />
              </div>
              <button onClick={handleSave} className="atelier-btn-primary">Save Workflow</button>
            </div>
          </div>

          {/* Planning Suite */}
          <section className="atelier-card" style={{ padding: "2.5rem" }}>
            <h3 style={{ fontSize: "1.25rem", marginBottom: "2rem", borderBottom: "1px solid var(--surface-container-high)", paddingBottom: "1rem" }}>1. Planning & References</h3>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "2rem" }}>
              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: "800", textTransform: "uppercase", color: "var(--on-surface-variant)", display: "block", marginBottom: "0.75rem" }}>Reference Link</label>
                <input 
                  type="url" 
                  placeholder="https://..." 
                  style={{ width: "100%", padding: "1rem", borderRadius: "0.75rem", border: "1.5px solid var(--surface-container-high)", outline: "none" }} 
                />
              </div>
              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: "800", textTransform: "uppercase", color: "var(--on-surface-variant)", display: "block", marginBottom: "0.75rem" }}>Idea Source</label>
                <input 
                  type="text" 
                  placeholder="e.g. Competitor Analysis, Customer Query" 
                  style={{ width: "100%", padding: "1rem", borderRadius: "0.75rem", border: "1.5px solid var(--surface-container-high)", outline: "none" }} 
                />
              </div>
            </div>
            
            <div>
              <label style={{ fontSize: "0.75rem", fontWeight: "800", textTransform: "uppercase", color: "var(--on-surface-variant)", display: "block", marginBottom: "0.75rem" }}>Specific Notes / Requirements</label>
              <textarea 
                placeholder="Any specific platform constraints or creative directions..."
                style={{ width: "100%", padding: "1.25rem", borderRadius: "1rem", border: "1.5px solid var(--surface-container-high)", minHeight: "100px", outline: "none" }} 
              />
            </div>
          </section>

          {/* Content Suite */}
          <section className="atelier-card" style={{ padding: "2.5rem" }}>
            <h3 style={{ fontSize: "1.25rem", marginBottom: "2rem", borderBottom: "1px solid var(--surface-container-high)", paddingBottom: "1rem" }}>2. Content Copy & Caption</h3>
            <textarea 
              placeholder="Write your professional copy here..."
              style={{ width: "100%", padding: "1.5rem", borderRadius: "1.25rem", border: "1.5px solid var(--surface-container-high)", minHeight: "300px", outline: "none", fontSize: "1.125rem", lineHeight: "1.6" }} 
            />
          </section>
        </div>

        {/* Sidebar: Requirements & Specs */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          <section className="atelier-card" style={{ padding: "2rem", backgroundColor: "var(--surface-container-low)" }}>
            <h4 style={{ fontSize: "0.8125rem", fontWeight: "900", color: info.color, textTransform: "uppercase", marginBottom: "1.5rem" }}>Platform Requirements</h4>
            <div style={{ backgroundColor: "white", padding: "1.25rem", borderRadius: "1rem", border: `1px solid ${info.color}30` }}>
              <p style={{ fontSize: "0.875rem", lineHeight: "1.6", color: "var(--on-surface-variant)" }}>
                {info.reqs}
              </p>
            </div>
            
            <div style={{ marginTop: "2rem" }}>
              <h5 style={{ fontSize: "0.75rem", fontWeight: "800", marginBottom: "1rem" }}>Recommended Assets:</h5>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {['Thumbnail Image', 'Background Audio', 'B-Roll Clip'].map(a => (
                  <div key={a} style={{ padding: "0.75rem", borderRadius: "0.75rem", border: "1px solid var(--surface-container-high)", fontSize: "0.8125rem", display: "flex", justifyContent: "space-between" }}>
                    <span>{a}</span>
                    <span style={{ color: "var(--primary)" }}>+</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="atelier-card" style={{ padding: "2rem" }}>
             <h4 style={{ fontSize: "0.8125rem", fontWeight: "900", textTransform: "uppercase", marginBottom: "1rem" }}>Workflow Integrity</h4>
             <p style={{ fontSize: "0.8125rem", color: "var(--on-surface-variant)", lineHeight: "1.5" }}>Ensure all planning fields are filled to maintain consistency in your content strategy.</p>
             <button onClick={handleSave} className="atelier-btn-secondary" style={{ width: "100%", marginTop: "1.5rem" }}>Run Compliance Check</button>
          </section>
        </div>
      </div>

      {/* Action Bar */}
      <div style={{ position: "fixed", bottom: "0", left: "280px", right: "0", padding: "2rem 4rem", backgroundColor: "rgba(255, 255, 255, 0.9)", backdropFilter: "blur(20px)", borderTop: "1px solid var(--surface-container-high)", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 100 }}>
        <div style={{ display: "flex", gap: "2rem" }}>
           <button style={{ background: "none", border: "none", color: "#ff4444", fontWeight: "800", fontSize: "0.75rem", cursor: "pointer" }}>DELETE DRAFT</button>
           <button style={{ background: "none", border: "none", color: "var(--on-surface-variant)", fontWeight: "800", fontSize: "0.75rem", cursor: "pointer" }}>ARCHIVE IDEA</button>
        </div>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <button className="atelier-btn-secondary" onClick={handleSave}>Draft Mode</button>
          <button className="atelier-btn-primary" style={{ padding: "1rem 4rem" }} onClick={handleSave}>Move to Scripting →</button>
        </div>
      </div>
    </div>
  );
}
