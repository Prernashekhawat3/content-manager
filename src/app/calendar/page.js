"use client";

import { useState } from "react";
import Link from "next/link";
import Modal from "../../components/Modal";

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(3); // 0-indexed, 3 = April
  const [currentYear] = useState(2026);
  const [hoveredDay, setHoveredDay] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [modalStep, setModalStep] = useState(1);
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Real 2026 Global Events & Festivals
  const globalEvents2026 = {
    0: { 1: "New Year's Day" },
    1: { 14: "Valentine's Day", 16: "Presidents' Day" },
    2: { 3: "Holi Festival 🌈", 17: "St. Patrick's Day", 20: "Eid al-Fitr 🌙" },
    3: { 5: "Easter Sunday 🥚", 7: "World Health Day 🩺", 22: "Earth Day 🌍" },
    4: { 1: "Labor Day", 10: "Mother's Day", 25: "Memorial Day" },
    5: { 5: "World Environment Day", 21: "Father's Day", 21: "Yoga Day 🧘" },
    6: { 4: "Independence Day (US)", 17: "World Emoji Day 😀" },
    7: { 12: "International Youth Day", 19: "World Humanitarian Day" },
    8: { 7: "Labor Day (US)", 21: "World Peace Day 🕊️", 27: "World Tourism Day" },
    9: { 24: "United Nations Day", 31: "Halloween 🎃" },
    10: { 8: "Diwali 🪔", 11: "Veterans Day", 26: "Thanksgiving 🦃" },
    11: { 24: "Christmas Eve", 25: "Christmas Day 🎄", 31: "New Year's Eve" }
  };

  const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month, year) => new Date(year, month, 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);

  const handlePrevMonth = () => setCurrentMonth(prev => (prev === 0 ? 11 : prev - 1));
  const handleNextMonth = () => setCurrentMonth(prev => (prev === 11 ? 0 : prev + 1));

  const handleOpenModal = (day) => {
    setSelectedDay(day);
    setIsModalOpen(true);
    setModalStep(1);
  };

  return (
    <div style={{ animation: "fadeInUp 0.6s ease-out" }}>
      <div className="atelier-card" style={{ padding: "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <div>
            <h2 style={{ fontSize: "1.75rem", marginBottom: "0.25rem" }}>{monthNames[currentMonth]} {currentYear}</h2>
            <p style={{ color: "var(--on-surface-variant)", fontSize: "0.9375rem" }}>Global Festivals & Events are synced.</p>
          </div>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button className="atelier-btn-secondary" onClick={handlePrevMonth} style={{ padding: "0.6rem 1.25rem" }}>← Prev</button>
            <button className="atelier-btn-secondary" onClick={handleNextMonth} style={{ padding: "0.6rem 1.25rem" }}>Next →</button>
            <button className="atelier-btn-primary" onClick={() => handleOpenModal(new Date().getDate())}>+ New Post</button>
          </div>
        </div>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "1px", background: "var(--surface-container-high)", borderRadius: "1.5rem", overflow: "hidden", border: "1px solid var(--surface-container-high)" }}>
          {weekDays.map((day) => (
            <div key={day} style={{ background: "var(--surface-container-low)", padding: "1.25rem", textAlign: "center", fontSize: "0.8125rem", fontWeight: "800", color: "var(--on-surface-variant)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              {day}
            </div>
          ))}
          
          {blanks.map((_, i) => (
            <div key={`blank-${i}`} style={{ background: "rgba(255,255,255,0.4)", minHeight: "140px" }} />
          ))}

          {days.map((day) => {
            const event = globalEvents2026[currentMonth]?.[day];
            const isHovered = hoveredDay === day;
            
            return (
              <div 
                key={day} 
                onMouseEnter={() => setHoveredDay(day)}
                onMouseLeave={() => setHoveredDay(null)}
                onClick={() => handleOpenModal(day)}
                style={{ 
                  background: isHovered ? "var(--tertiary)" : "white", 
                  minHeight: "140px", 
                  padding: "1rem", 
                  position: "relative", 
                  transition: "all 0.2s ease",
                  cursor: "pointer"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "0.875rem", fontWeight: "700", color: event ? "var(--primary)" : "inherit" }}>
                    {day}
                  </span>
                </div>
                
                <div style={{ marginTop: "0.5rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  {event && (
                    <div style={{ 
                      padding: "0.35rem 0.5rem", 
                      backgroundColor: "rgba(132, 28, 67, 0.08)", 
                      color: "var(--primary)",
                      borderRadius: "0.5rem",
                      fontSize: "0.65rem",
                      fontWeight: "800",
                      lineHeight: "1.3"
                    }}>
                      🌟 {event}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Select Platform">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {['Instagram', 'LinkedIn', 'YouTube', 'Medium'].map(p => (
            <button key={p} onClick={() => window.location.href=`/content/new?platform=${p}&date=${currentYear}-${currentMonth+1}-${selectedDay}`} style={{ padding: "1.5rem", borderRadius: "1rem", border: "2px solid var(--surface-container-high)", background: "none", cursor: "pointer" }}>
              <span style={{ fontWeight: "700" }}>{p}</span>
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
}
