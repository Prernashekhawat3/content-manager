"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Modal from "../../components/Modal";
import { useFilter } from "../../context/FilterContext";
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  useDroppable,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// --- Components ---

function KanbanColumn({ id, title, children, count }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div style={{ width: "280px", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.5rem" }}>
        <h3 style={{ fontSize: "0.9rem", fontWeight: "800", color: "var(--on-surface-variant)", textTransform: "uppercase" }}>{title}</h3>
        <span style={{ fontSize: "0.75rem", fontWeight: "800", color: "var(--primary)", backgroundColor: "var(--tertiary)", padding: "0.2rem 0.6rem", borderRadius: "1rem" }}>{count}</span>
      </div>
      <div 
        ref={setNodeRef} 
        style={{ 
          flex: 1, 
          backgroundColor: isOver ? "var(--tertiary)" : "var(--surface-container-low)", 
          borderRadius: "1.5rem", 
          padding: "1rem",
          transition: "background-color 0.2s ease",
          minHeight: "400px"
        }}
      >
        {children}
      </div>
    </div>
  );
}

function SortableTaskCard({ id, task, info, onClick, onDelete }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    cursor: "grab",
    borderTop: `4px solid ${info.color}`,
    marginBottom: "1rem",
    padding: "1.25rem",
    backgroundColor: "white",
    borderRadius: "1rem",
    boxShadow: isDragging ? "0 10px 20px rgba(0,0,0,0.1)" : "0 4px 12px rgba(0,0,0,0.05)",
    zIndex: isDragging ? 100 : 1,
    position: "relative"
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
      onClick={(e) => {
        if (!isDragging) onClick();
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem", pointerEvents: "none" }}>
        <span style={{ 
          fontSize: "0.6rem", 
          fontWeight: "800", 
          color: info.color, 
          backgroundColor: `${info.color}10`,
          padding: "0.15rem 0.4rem",
          borderRadius: "0.4rem",
          textTransform: "uppercase"
        }}>
          {task.platform}
        </span>
        <span>{info.icon}</span>
      </div>
      <p style={{ fontWeight: "700", fontSize: "0.9375rem", lineHeight: "1.4", pointerEvents: "none" }}>{task.title}</p>
      
      {!isDragging && (
        <button 
          onClick={(e) => { e.stopPropagation(); onDelete(id); }}
          style={{ position: "absolute", bottom: "0.5rem", right: "0.5rem", background: "none", border: "none", color: "#ff4444", fontSize: "0.75rem", fontWeight: "700", cursor: "pointer", opacity: 0.6 }}
        >
          Delete
        </button>
      )}
    </div>
  );
}

export default function KanbanPage() {
  const [isClient, setIsClient] = useState(false);
  const { platformFilter, setPlatformFilter } = useFilter(); 
  
  const [columns, setColumns] = useState([
    { id: "Idea", tasks: [{ id: "10", title: "Web3 Documentary", platform: "YouTube" }] },
    { id: "Scripting", tasks: [{ id: "4", title: "Brand Refresh", platform: "Instagram" }] },
    { id: "In Review", tasks: [{ id: "2", title: "Product Demo", platform: "LinkedIn" }] },
    { id: "Approved", tasks: [{ id: "6", title: "Growth Strategy", platform: "LinkedIn" }] },
    { id: "Scheduled", tasks: [{ id: "7", title: "Newsletter", platform: "Medium" }] },
    { id: "Posted", tasks: [{ id: "8", title: "Launch Reel", platform: "Instagram" }] },
  ]);

  const [activeId, setActiveId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const platforms = ["All Platforms", "Instagram", "LinkedIn", "YouTube", "Medium"];

  const getPlatformInfo = (platform) => {
    switch (platform) {
      case 'Instagram': return { color: '#E1306C', icon: '📸' };
      case 'LinkedIn': return { color: '#0077B5', icon: '💼' };
      case 'YouTube': return { color: '#FF0000', icon: '🎥' };
      default: return { color: 'var(--primary)', icon: '📝' };
    }
  };

  const findContainer = (id) => {
    if (columns.some(col => col.id === id)) return id;
    return columns.find(col => col.tasks.some(task => task.id === id))?.id;
  };

  const handleDragStart = (event) => setActiveId(event.active.id);

  const handleDragOver = (event) => {
    const { active, over } = event;
    if (!over) return;
    const activeContainer = findContainer(active.id);
    const overContainer = findContainer(over.id);
    if (!activeContainer || !overContainer || activeContainer === overContainer) return;
    setColumns(prev => {
      const activeItems = prev.find(c => c.id === activeContainer).tasks;
      const overItems = prev.find(c => c.id === overContainer).tasks;
      const activeIndex = activeItems.findIndex(t => t.id === active.id);
      const task = activeItems[activeIndex];
      return prev.map(col => {
        if (col.id === activeContainer) return { ...col, tasks: col.tasks.filter(t => t.id !== active.id) };
        if (col.id === overContainer) return { ...col, tasks: [...col.tasks, task] };
        return col;
      });
    });
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) { setActiveId(null); return; }
    const activeContainer = findContainer(active.id);
    const overContainer = findContainer(over.id);
    if (activeContainer && overContainer && activeContainer === overContainer) {
      const activeItems = columns.find(c => c.id === activeContainer).tasks;
      const activeIndex = activeItems.findIndex(t => t.id === active.id);
      const overIndex = activeItems.findIndex(t => t.id === over.id);
      if (activeIndex !== overIndex) {
        setColumns(prev => prev.map(col => {
          if (col.id === activeContainer) return { ...col, tasks: arrayMove(col.tasks, activeIndex, overIndex) };
          return col;
        }));
      }
    }
    setActiveId(null);
  };

  const handleDelete = (id) => {
    if (confirm("Delete this card?")) {
      setColumns(prev => prev.map(col => ({ ...col, tasks: col.tasks.filter(t => t.id !== id) })));
    }
  };

  if (!isClient) return null;

  const activeTask = activeId ? columns.flatMap(c => c.tasks).find(t => t.id === activeId) : null;

  return (
    <div style={{ animation: "fadeInUp 0.6s ease-out", marginTop: "-1rem" }}>
      {/* LOCAL HIGH-VISIBILITY FILTER BAR */}
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        gap: "1.5rem", 
        marginBottom: "2.5rem",
        backgroundColor: "white",
        padding: "1rem 2rem",
        borderRadius: "1.5rem",
        boxShadow: "0 4px 20px rgba(132, 28, 67, 0.06)",
        border: "1px solid var(--surface-container-high)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "var(--primary)" }}></div>
          <span style={{ fontSize: "0.8125rem", fontWeight: "800", color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Filter Board</span>
        </div>
        
        <div style={{ width: "1px", height: "24px", backgroundColor: "var(--surface-container-high)" }}></div>

        <div style={{ display: "flex", gap: "0.5rem" }}>
          {platforms.map(p => {
            const isActive = platformFilter === p;
            return (
              <button 
                key={p} 
                onClick={() => setPlatformFilter(p)}
                style={{
                  padding: "0.5rem 1.25rem",
                  borderRadius: "2rem",
                  border: "none",
                  backgroundColor: isActive ? "var(--primary)" : "transparent",
                  color: isActive ? "white" : "var(--on-surface-variant)",
                  fontSize: "0.875rem",
                  fontWeight: isActive ? "800" : "600",
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
              >
                {p}
              </button>
            );
          })}
        </div>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragOver={handleDragOver} onDragEnd={handleDragEnd}>
        <div style={{ display: "flex", gap: "1.5rem", overflowX: "auto", paddingBottom: "2rem", minWidth: "1400px" }}>
          {columns.map((column) => {
            const filteredTasks = platformFilter === "All Platforms" ? column.tasks : column.tasks.filter(t => t.platform === platformFilter);
            return (
              <KanbanColumn key={column.id} id={column.id} title={column.id} count={filteredTasks.length}>
                <SortableContext items={filteredTasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                  {filteredTasks.map((task) => (
                    <SortableTaskCard 
                      key={task.id} id={task.id} task={task} info={getPlatformInfo(task.platform)} 
                      onClick={() => window.location.href=`/content/${task.id}`}
                      onDelete={handleDelete}
                    />
                  ))}
                </SortableContext>
                <button onClick={() => setIsModalOpen(true)} style={{ width: "100%", border: "2px dashed var(--surface-container-high)", background: "none", padding: "1rem", borderRadius: "1rem", color: "var(--on-surface-variant)", cursor: "pointer", fontWeight: "700", fontSize: "0.8125rem" }}>
                  + Add Content
                </button>
              </KanbanColumn>
            );
          })}
        </div>
        <DragOverlay>
          {activeId && activeTask ? (
            <div style={{ borderTop: `4px solid ${getPlatformInfo(activeTask.platform).color}`, padding: "1.25rem", backgroundColor: "white", borderRadius: "1rem", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", width: "250px" }}>
               <p style={{ fontWeight: "700", fontSize: "0.9375rem" }}>{activeTask.title}</p>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Select Platform">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {platforms.filter(p => p !== "All Platforms").map(p => (
            <button key={p} onClick={() => window.location.href=`/content/new?platform=${p}`} className="selection-btn">
              <span style={{ fontWeight: "700" }}>{p}</span>
            </button>
          ))}
        </div>
      </Modal>

      <style jsx global>{`
        .selection-btn { padding: 1.5rem; border-radius: 1rem; border: 2px solid var(--surface-container-high); background: none; cursor: pointer; transition: all 0.3s ease; }
        .selection-btn:hover { border-color: var(--primary); background-color: var(--tertiary); }
      `}</style>
    </div>
  );
}
