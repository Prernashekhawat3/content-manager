"use client";

import Link from "next/link";
import { useFilter } from "../context/FilterContext";

export default function Dashboard() {
  const { platformFilter } = useFilter();

  const recentPosts = [
    { id: 1, title: "Summer Collection Reel", platform: "Instagram", status: "Designing", date: "Apr 20", icon: "📸", color: "#E1306C" },
    { id: 2, title: "Q1 Growth Strategy", platform: "LinkedIn", status: "In Review", date: "Apr 22", icon: "💼", color: "#0077B5" },
    { id: 3, title: "AI Tools Guide", platform: "YouTube", status: "Scripting", date: "Apr 25", icon: "🎥", color: "#FF0000" },
    { id: 4, title: "The Future of Web Design", platform: "Medium", status: "Idea", date: "Apr 28", icon: "✍️", color: "#000000" },
  ];

  const filteredPosts = platformFilter === "All Platforms" ? recentPosts : recentPosts.filter(p => p.platform === platformFilter);

  return (
    <div style={{ animation: "fadeInUp 0.6s ease-out" }}>
      {/* Metrics Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem", marginBottom: "4rem" }}>
        {[
          { label: "Total Reach", value: "1.2M", change: "+12%", delay: "0s" },
          { label: "Engagement", value: "48.5K", change: "+5%", delay: "0.1s" },
          { label: "Active Pipeline", value: filteredPosts.length.toString(), change: `Filtered for ${platformFilter}`, delay: "0.2s" }
        ].map((metric, i) => (
          <div key={i} className="atelier-card" style={{ animationDelay: metric.delay }}>
            <p style={{ color: "var(--on-surface-variant)", fontSize: "0.875rem", marginBottom: "0.75rem", fontWeight: "600" }}>{metric.label}</p>
            <h3 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{metric.value}</h3>
            <p style={{ color: "var(--primary)", fontSize: "0.75rem", fontWeight: "700" }}>{metric.change}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity Section */}
      <section>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem" }}>
          <div>
            <h2 style={{ fontSize: "1.75rem", marginBottom: "0.25rem" }}>Content Pipeline</h2>
            <p style={{ color: "var(--on-surface-variant)", fontSize: "0.9375rem" }}>{platformFilter === "All Platforms" ? "Global overview of your strategy." : `Showing only ${platformFilter} content.`}</p>
          </div>
        </div>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {filteredPosts.length > 0 ? filteredPosts.map((item, i) => (
            <Link 
              key={item.id} 
              href={`/content/${item.id}`} 
              className="atelier-card" 
              style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center", 
                textDecoration: "none", 
                color: "inherit",
                animationDelay: `${0.3 + (i * 0.1)}s`,
                borderLeft: `4px solid ${item.color}`
              }}
            >
              <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                <div style={{ 
                  width: "56px", 
                  height: "56px", 
                  borderRadius: "1rem", 
                  background: `${item.color}15`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                  color: item.color
                }}>
                  {item.icon}
                </div>
                <div>
                  <h4 style={{ fontWeight: "700", fontSize: "1.125rem", marginBottom: "0.25rem" }}>{item.title}</h4>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ 
                      fontSize: "0.75rem", 
                      fontWeight: "700", 
                      color: item.color, 
                      backgroundColor: `${item.color}10`,
                      padding: "0.15rem 0.5rem",
                      borderRadius: "0.5rem",
                      textTransform: "uppercase"
                    }}>
                      {item.platform}
                    </span>
                    <span style={{ color: "var(--on-surface-variant)", fontSize: "0.8125rem" }}>• {item.date}</span>
                  </div>
                </div>
              </div>
              <span className="status-chip status-in-progress">
                {item.status}
              </span>
            </Link>
          )) : (
            <div style={{ padding: "4rem", textAlign: "center", backgroundColor: "var(--surface-container-low)", borderRadius: "1.5rem" }}>
              <p style={{ fontWeight: "700", color: "var(--on-surface-variant)" }}>No content found for {platformFilter}.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
