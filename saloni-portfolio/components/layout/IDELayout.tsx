"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GitBranch, Wifi, ChevronDown, ChevronRight } from "lucide-react";

/* ── Data ──────────────────────────────────────────── */

type FileExt = "tsx" | "ts" | "folder";

interface FileNode {
  id: string;
  name: string;
  ext: FileExt;
  section: string;
  children?: FileNode[];
}

const FILE_TREE: FileNode[] = [
  { id: "about",      name: "about.tsx",       ext: "tsx",    section: "about" },
  { id: "experience", name: "experience.ts",    ext: "ts",     section: "experience" },
  {
    id: "projects", name: "projects", ext: "folder", section: "projects",
    children: [
      { id: "competitorpulse", name: "competitorpulse.ts", ext: "ts", section: "projects" },
      { id: "nmt-research",    name: "nmt-research.ts",    ext: "ts", section: "projects" },
      { id: "kanban",          name: "kanban.ts",           ext: "ts", section: "projects" },
      { id: "arrhythmia",      name: "arrhythmia.ts",       ext: "ts", section: "projects" },
    ],
  },
  {
    id: "demos", name: "demos", ext: "folder", section: "demos",
    children: [
      { id: "agent-viz",   name: "agent-visualizer.tsx", ext: "tsx", section: "demos" },
      { id: "nmt-demo",    name: "nmt-demo.tsx",          ext: "tsx", section: "demos" },
      { id: "github-dash", name: "github-activity.ts",   ext: "ts",  section: "demos" },
    ],
  },
  { id: "skills",  name: "skills.ts",  ext: "ts", section: "skills" },
  { id: "contact", name: "contact.ts", ext: "ts", section: "contact" },
];

const TABS: FileNode[] = FILE_TREE.map(f => ({
  id: f.id, name: f.name, ext: f.ext, section: f.section,
}));

const SECTIONS = ["about", "experience", "projects", "demos", "skills", "contact"];

/* ── File icon ──────────────────────────────────────── */
function FileIcon({ ext, size = 12 }: { ext: FileExt; size?: number }) {
  const color = ext === "tsx" ? "#61DAFB" : ext === "ts" ? "#3178C6" : "#E3B341";
  if (ext === "folder") {
    return (
      <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
        <path d="M1 3a1 1 0 011-1h2.586a1 1 0 01.707.293L6 3h4a1 1 0 011 1v5a1 1 0 01-1 1H2a1 1 0 01-1-1V3z" fill={color} fillOpacity={0.9}/>
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
      <rect x="1" y="1" width="7" height="10" rx="1" fill={color} fillOpacity={0.15} stroke={color} strokeWidth="0.8"/>
      <rect x="3" y="3.5" width="5" height="0.8" rx="0.4" fill={color}/>
      <rect x="3" y="5.5" width="3.5" height="0.8" rx="0.4" fill={color} fillOpacity={0.6}/>
    </svg>
  );
}

/* ── Sidebar tree item ───────────────────────────────── */
function TreeItem({
  node,
  depth = 0,
  activeSection,
  expandedFolders,
  onToggleFolder,
  onNavigate,
}: {
  node: FileNode;
  depth?: number;
  activeSection: string;
  expandedFolders: Set<string>;
  onToggleFolder: (id: string) => void;
  onNavigate: (section: string) => void;
}) {
  const isFolder = node.ext === "folder";
  const isExpanded = expandedFolders.has(node.id);
  const isActive = node.section === activeSection && !isFolder;
  const isActiveFolder = node.section === activeSection && isFolder;

  return (
    <div>
      <button
        onClick={() => {
          if (isFolder) onToggleFolder(node.id);
          else onNavigate(node.section);
        }}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 5,
          padding: `3px 8px 3px ${12 + depth * 14}px`,
          background: isActive
            ? "rgba(212,80,122,0.12)"
            : isActiveFolder
            ? "rgba(212,80,122,0.06)"
            : "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          borderLeft: isActive ? "2px solid var(--accent)" : "2px solid transparent",
          position: "relative",
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = isActive ? "rgba(212,80,122,0.12)" : "var(--ide-hover-bg)"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = isActive ? "rgba(212,80,122,0.12)" : "none"; }}
      >
        {isFolder ? (
          isExpanded
            ? <ChevronDown size={10} color="var(--ide-text-muted)" style={{ flexShrink: 0 }} />
            : <ChevronRight size={10} color="var(--ide-text-muted)" style={{ flexShrink: 0 }} />
        ) : (
          <span style={{ width: 10, flexShrink: 0 }} />
        )}
        <FileIcon ext={node.ext} />
        <span style={{
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          color: isActive ? "var(--ide-text)" : isActiveFolder ? "var(--ide-text-soft)" : "var(--ide-text-soft)",
          fontWeight: isActive ? 500 : 400,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          flex: 1,
        }}>
          {node.name}
        </span>
      </button>

      {isFolder && isExpanded && node.children && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.15, ease: [0.33, 1, 0.68, 1] }}
        >
          {node.children.map(child => (
            <TreeItem
              key={child.id}
              node={child}
              depth={depth + 1}
              activeSection={activeSection}
              expandedFolders={expandedFolders}
              onToggleFolder={onToggleFolder}
              onNavigate={onNavigate}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}

/* ── Main Layout ─────────────────────────────────────── */
export default function IDELayout({ children }: { children: React.ReactNode }) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState("about");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(["projects", "demos"])
  );

  /* Scroll detection */
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (SECTIONS.includes(id)) setActiveSection(id);
        }
      },
      {
        root: editor,
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0.1, 0.3, 0.5],
      }
    );

    SECTIONS.forEach(id => {
      const el = editor.querySelector(`#${id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navigateTo = useCallback((sectionId: string) => {
    const editor = editorRef.current;
    if (!editor) return;
    const el = editor.querySelector(`#${sectionId}`);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActiveSection(sectionId);
    setDrawerOpen(false);
  }, []);

  const toggleFolder = useCallback((id: string) => {
    setExpandedFolders(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  /* Get active tab label */
  const activeTab = TABS.find(t => t.section === activeSection) || TABS[0];

  return (
    <div className="ide-shell">

      {/* ── Sidebar header (logo area) ── */}
      <div className="ide-sidebar-header" style={{ position: "relative", zIndex: 51 }}>
        <button
          className="hamburger"
          onClick={() => setDrawerOpen(o => !o)}
          aria-label="Toggle sidebar"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--ide-text-muted)",
            display: "flex",
            alignItems: "center",
            padding: 2,
          }}
        >
          {drawerOpen ? <X size={14} /> : <Menu size={14} />}
        </button>
        <span style={{
          fontFamily: "var(--font-mono)",
          fontSize: 13,
          fontWeight: 700,
          color: "var(--accent)",
          letterSpacing: "-0.03em",
          flex: 1,
        }}>
          {"<S.S />"}
        </span>
      </div>

      {/* ── Tab bar ── */}
      <div className="ide-tab-bar">
        {TABS.map(tab => {
          const isActive = tab.section === activeSection;
          return (
            <button
              key={tab.id}
              onClick={() => navigateTo(tab.section)}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "0 14px",
                background: isActive ? "var(--ide-editor-bg)" : "transparent",
                border: "none",
                borderRight: "1px solid var(--ide-border)",
                cursor: "pointer",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              <FileIcon ext={tab.ext} size={11} />
              <span style={{
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                color: isActive ? "var(--ide-text)" : "var(--ide-text-muted)",
                fontWeight: isActive ? 500 : 400,
              }}>
                {tab.name}
              </span>
              {isActive && (
                <motion.div
                  layoutId="tab-active-bar"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 1,
                    background: "var(--accent)",
                  }}
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ── Sidebar file tree ── */}
      <motion.div
        className={`ide-sidebar${drawerOpen ? " drawer-open" : ""}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <div style={{ padding: "10px 0 6px" }}>
          <p style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--ide-text-muted)",
            padding: "0 12px",
            marginBottom: 4,
          }}>
            Explorer
          </p>
          {FILE_TREE.map((node, i) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: 0.05 + i * 0.04, ease: [0.33, 1, 0.68, 1] }}
            >
              <TreeItem
                node={node}
                activeSection={activeSection}
                expandedFolders={expandedFolders}
                onToggleFolder={toggleFolder}
                onNavigate={navigateTo}
              />
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid var(--ide-border)", margin: "8px 0" }} />

        {/* Quick skills list */}
        <div style={{ padding: "4px 0 8px" }}>
          <p style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--ide-text-muted)",
            padding: "0 12px",
            marginBottom: 6,
          }}>
            Stack
          </p>
          {["Python", "TypeScript", "React / Next.js", "Claude API", "LangChain", "TensorFlow", "PyTorch", "HuggingFace", "RAG / Vector DBs", "Django", "Supabase", "Prompt Engineering"].map(skill => (
            <div key={skill} style={{
              padding: "2px 12px 2px 22px",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "var(--ide-text-muted)",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}>
              <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--syn-green)", flexShrink: 0, display: "inline-block" }} />
              {skill}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Drawer backdrop (mobile) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setDrawerOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.5)",
              zIndex: 49,
              display: "none",
            }}
            className="drawer-backdrop"
          />
        )}
      </AnimatePresence>

      {/* ── Editor area ── */}
      <div className="ide-editor" ref={editorRef}>
        {/* Breadcrumb bar */}
        <div style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: "var(--ide-editor-bg)",
          borderBottom: "1px solid var(--ide-border-sub)",
          padding: "4px 20px",
          display: "flex",
          alignItems: "center",
          gap: 4,
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: "var(--ide-text-muted)",
        }}>
          <span>saloni.dev</span>
          <ChevronRight size={10} />
          <FileIcon ext={activeTab.ext} size={10} />
          <span style={{ color: "var(--ide-text-soft)" }}>{activeTab.name}</span>
        </div>

        {children}
      </div>

      {/* ── Status bar ── */}
      <div className="ide-status-bar">
        {/* Left */}
        <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
          <StatusItem icon={<GitBranch size={10} />} label="main" padRight />
          <StatusItem label="✓ Open to Work" padRight accent />
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
          <StatusItem label="Jersey City, NJ" padLeft />
          <StatusDivider />
          <StatusItem label="MS CS (AI) · Stevens" padLeft />
          <StatusDivider />
          <StatusItem label="TypeScript" padLeft />
          <StatusDivider />
          <StatusItem label="UTF-8" padLeft />
        </div>
      </div>
    </div>
  );
}

function StatusItem({
  icon,
  label,
  padRight,
  padLeft,
  accent,
}: {
  icon?: React.ReactNode;
  label: string;
  padRight?: boolean;
  padLeft?: boolean;
  accent?: boolean;
}) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 4,
      padding: `0 ${padRight ? 10 : 6}px 0 ${padLeft ? 10 : 6}px`,
      opacity: accent ? 1 : 0.85,
      fontWeight: accent ? 600 : 400,
      whiteSpace: "nowrap",
    }}>
      {icon}
      <span>{label}</span>
    </div>
  );
}

function StatusDivider() {
  return (
    <div style={{
      width: 1,
      height: 12,
      background: "rgba(255,255,255,0.2)",
      flexShrink: 0,
    }} />
  );
}
