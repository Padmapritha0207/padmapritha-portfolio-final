import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Code2, BookOpen, Sparkles } from 'lucide-react';
import { EASE_PREMIUM } from '../lib/motion';

const LENSES = [
  {
    id: 'ai',
    label: 'AI Systems',
    Icon: Cpu,
    accent: '#22D3EE',
    headline: 'Applied Machine Learning & Multi-Model AI',
    detail: 'Anomaly detection (XGBoost), Gemini & Claude workflows, multilingual NLP.',
    nodes: [
      { id: 'n1', label: 'XGBoost', x: 74, y: 58 },
      { id: 'n2', label: 'Gemini AI', x: 266, y: 58 },
      { id: 'n3', label: 'NLP', x: 282, y: 174 },
      { id: 'n4', label: 'Claude API', x: 60, y: 174 },
    ],
  },
  {
    id: 'software',
    label: 'Software',
    Icon: Code2,
    accent: '#6366F1',
    headline: 'Full-Stack Engineering & DSA Foundations',
    detail: 'Python, Java, JavaScript, Flask, Streamlit, and 60+ DSA problems solved.',
    nodes: [
      { id: 'n1', label: 'Python', x: 74, y: 58 },
      { id: 'n2', label: 'Java / DSA', x: 266, y: 58 },
      { id: 'n3', label: 'Flask', x: 282, y: 174 },
      { id: 'n4', label: 'Streamlit', x: 60, y: 174 },
    ],
  },
  {
    id: 'research',
    label: 'Innovation',
    Icon: BookOpen,
    accent: '#8B5CF6',
    headline: 'Hackathons, IoT & IEEE Research',
    detail: 'SIH & L&T Techgium shortlisted, IEEE energy optimization manuscript, Arduino IoT.',
    nodes: [
      { id: 'n1', label: 'SIH', x: 74, y: 58 },
      { id: 'n2', label: 'IEEE Paper', x: 266, y: 58 },
      { id: 'n3', label: 'IoT NPK', x: 282, y: 174 },
      { id: 'n4', label: 'Techgium', x: 60, y: 174 },
    ],
  },
];

export function HeroVisual() {
  const [activeId, setActiveId] = useState('ai');
  const active = LENSES.find((l) => l.id === activeId) || LENSES[0];

  return (
    <div className="relative w-full max-w-[430px]">
      {/* Pre-softened ambient glow behind console (zero GPU blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-14 rounded-[40px]"
        style={{
          background:
            'radial-gradient(closest-side at 40% 35%, rgba(99,102,241,0.22), transparent 85%), radial-gradient(closest-side at 70% 75%, rgba(34,211,238,0.16), transparent 85%)',
        }}
      />

      {/* Offset architectural frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-[24px]"
        style={{ border: '1px solid rgba(99, 102, 241, 0.25)' }}
      />

      {/* Subtle floating micro-labels */}
      <span
        className="float-label pointer-events-none absolute -left-4 top-14 z-20 hidden rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] sm:inline-flex"
        style={{
          backgroundColor: 'rgba(12, 16, 32, 0.94)',
          border: '1px solid var(--accent-border)',
          color: '#F8FAFC',
        }}
      >
        AI
      </span>

      <span
        className="float-label pointer-events-none absolute -right-4 bottom-24 z-20 hidden rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] sm:inline-flex"
        style={{
          backgroundColor: 'rgba(12, 16, 32, 0.94)',
          border: '1px solid var(--accent-cyan-border)',
          color: 'var(--accent-cyan)',
          animationDelay: '1.8s',
        }}
      >
        Software
      </span>

      {/* Outer gradient rim */}
      <div className="portrait-animated-frame relative rounded-[24px] p-[1.5px] shadow-[0_24px_70px_-24px_rgba(2,6,23,0.88)]">
        <div
          className="relative overflow-hidden rounded-[22.5px] p-5 sm:p-6"
          style={{
            background:
              'radial-gradient(circle at 50% 38%, rgba(99,102,241,0.12), transparent 65%), var(--bg-secondary)',
          }}
        >
          <div className="tech-grid pointer-events-none absolute inset-0 opacity-60" />

          {/* Console Header */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: active.accent }}
              />
              <span
                className="font-mono text-[10.5px] uppercase tracking-[0.14em]"
                style={{ color: 'var(--text-secondary)' }}
              >
                PR // Architecture
              </span>
            </div>

            <span
              className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em]"
              style={{ color: 'var(--text-muted)' }}
            >
              <Sparkles className="h-3 w-3" style={{ color: active.accent }} />
              Interactive
            </span>
          </div>

          {/* Lens Switcher Tabs */}
          <div
            className="relative z-10 mt-4 grid grid-cols-3 gap-1.5 rounded-xl p-1"
            style={{
              backgroundColor: 'rgba(7, 10, 19, 0.55)',
              border: '1px solid var(--border)',
            }}
            role="tablist"
            aria-label="Engineering focus areas"
          >
            {LENSES.map((lens) => {
              const Icon = lens.Icon;
              const isSelected = lens.id === activeId;
              return (
                <button
                  key={lens.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(lens.id)}
                  className="relative flex items-center justify-center gap-1.5 rounded-lg py-2 font-mono text-[10.5px] font-medium transition-colors cursor-pointer"
                  style={{ color: isSelected ? '#FFFFFF' : 'var(--text-muted)' }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hero-lens-pill"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: 'var(--grad-brand)' }}
                      transition={{ duration: 0.24, ease: EASE_PREMIUM }}
                    />
                  )}
                  <Icon className="relative z-10 h-3 w-3" />
                  <span className="relative z-10">{lens.label}</span>
                </button>
              );
            })}
          </div>

          {/* Orbital Neural SVG Diagram */}
          <div className="relative z-10 my-5">
            <svg viewBox="0 0 340 228" className="h-auto w-full" fill="none" aria-hidden="true">
              {/* Outer concentric rings */}
              <circle
                cx="170"
                cy="114"
                r="88"
                stroke="rgba(148,163,184,0.14)"
                strokeDasharray="4 6"
              />
              <circle
                cx="170"
                cy="114"
                r="58"
                stroke="rgba(99,102,241,0.28)"
              />

              {/* Signal lines from center to 4 nodes */}
              {active.nodes.map((node) => (
                <line
                  key={`line-${node.id}`}
                  x1="170"
                  y1="114"
                  x2={node.x}
                  y2={node.y}
                  stroke={active.accent}
                  strokeOpacity="0.45"
                  strokeWidth="1.25"
                  strokeDasharray="3 4"
                />
              ))}

              {/* Center PR Core */}
              <circle
                cx="170"
                cy="114"
                r="30"
                stroke={active.accent}
                strokeOpacity="0.5"
                strokeWidth="1.2"
                className="pulse-ring"
              />
              <circle
                cx="170"
                cy="114"
                r="26"
                fill="#070A13"
                stroke={active.accent}
                strokeWidth="1.5"
              />
              <text
                x="170"
                y="119"
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize="14"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="-0.04em"
              >
                PR
              </text>

              {/* Satellite Nodes */}
              {active.nodes.map((node, idx) => (
                <motion.g
                  key={`${active.id}-${node.id}`}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.28, delay: idx * 0.05, ease: EASE_PREMIUM }}
                >
                  <rect
                    x={node.x - 44}
                    y={node.y - 15}
                    width="88"
                    height="30"
                    rx="8"
                    fill="#11172A"
                    stroke={active.accent}
                    strokeOpacity="0.5"
                    strokeWidth="1"
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="10"
                    fontWeight="500"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.label}
                  </text>
                </motion.g>
              ))}
            </svg>
          </div>

          {/* Active Lens Readout */}
          <div
            className="relative z-10 rounded-xl p-4"
            style={{
              backgroundColor: 'rgba(17, 23, 42, 0.78)',
              border: '1px solid var(--border)',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_PREMIUM }}
              >
                <div
                  className="font-mono text-[10px] uppercase tracking-[0.14em]"
                  style={{ color: active.accent }}
                >
                  {active.label} Focus
                </div>
                <div
                  className="mt-1 font-display text-[14.5px] font-semibold"
                  style={{ color: '#F8FAFC' }}
                >
                  {active.headline}
                </div>
                <p
                  className="mt-1 text-[12.5px] leading-[1.55]"
                  style={{ color: '#94A3B8' }}
                >
                  {active.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
