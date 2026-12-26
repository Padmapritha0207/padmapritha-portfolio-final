import { motion } from 'framer-motion';
import {
  ShieldAlert,
  MapPin,
  Sparkles,
  Languages,
  Sprout,
  Activity,
  GitBranch,
} from 'lucide-react';

/**
 * Abstract technical visualizations for projects.
 * Clearly conceptual / decorative — never pretending to be live app screenshots.
 * If a real screenshot is configured in `image`, it renders that instead.
 */
export function ProjectSchematic({ type, image, title, compact = false }) {
  if (image) {
    return (
      <img
        src={image}
        alt={`${title} interface preview`}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
    );
  }

  /* 01 — AI-ESS GUARDIAN: Animated Anomaly Detection + Forecast Curve + Decision Nodes */
  if (type === 'guardian') {
    const nodes = [
      { cx: 38, cy: 118, delay: 0 },
      { cx: 88, cy: 112, delay: 0.25 },
      { cx: 138, cy: 109, delay: 0.5 },
      { cx: 188, cy: 96, delay: 0.75 },
      { cx: 238, cy: 76, delay: 1.0 },
      { cx: 288, cy: 48, anomaly: true, delay: 1.25 },
      { cx: 338, cy: 31, forecast: true, delay: 1.5 },
    ];

    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${
          compact ? 'min-h-[240px] p-5' : 'min-h-[340px] p-6 sm:p-8'
        }`}
        style={{
          background:
            'radial-gradient(circle at 82% 24%, rgba(34,211,238,0.14), transparent 46%), radial-gradient(circle at 18% 82%, rgba(99,102,241,0.18), transparent 52%), var(--bg-secondary)',
        }}
      >
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-60" />

        {/* Top Meta Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <ShieldAlert className="h-3.5 w-3.5" style={{ color: 'var(--accent-cyan)' }} />
            Abstract Telemetry Concept
          </span>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium"
            style={{
              backgroundColor: 'var(--accent-cyan-soft)',
              border: '1px solid var(--accent-cyan-border)',
              color: 'var(--accent-cyan)',
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--accent-cyan)' }} />
            0% Defect Escape
          </span>
        </div>

        {/* Animated Degradation Curve SVG */}
        <div className="relative z-10 my-6">
          <svg
            viewBox="0 0 380 156"
            className="h-auto w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="guardianLineGrad" x1="0" y1="0" x2="380" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="55%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
              <linearGradient id="guardianAreaGrad" x1="0" y1="20" x2="0" y2="145" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.22" />
                <stop offset="60%" stopColor="#6366F1" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Horizontal baseline & threshold */}
            <line x1="12" y1="136" x2="368" y2="136" stroke="rgba(148,163,184,0.18)" />
            <line x1="12" y1="92" x2="368" y2="92" stroke="rgba(148,163,184,0.08)" strokeDasharray="3 5" />
            <line x1="12" y1="54" x2="368" y2="54" stroke="rgba(34,211,238,0.4)" strokeDasharray="5 5" />
            <text
              x="16"
              y="47"
              fill="rgba(34,211,238,0.85)"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.08em"
            >
              ANOMALY THRESHOLD
            </text>

            {/* Area fill under curve */}
            <path
              d="M16 122 C60 116, 110 114, 152 106 C198 98, 240 78, 288 48 C316 32, 342 29, 364 26 L364 136 L16 136 Z"
              fill="url(#guardianAreaGrad)"
            />

            {/* Main Signal Curve */}
            <motion.path
              d="M16 122 C60 116, 110 114, 152 106 C198 98, 240 78, 288 48"
              stroke="url(#guardianLineGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: 0.2, opacity: 0.5 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Forecast Dashed Projection */}
            <motion.path
              d="M288 48 C316 32, 342 29, 364 26"
              stroke="#22D3EE"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.9 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Detection Nodes */}
            {nodes.map((n, i) => (
              <g key={i}>
                {n.anomaly && (
                  <circle
                    cx={n.cx}
                    cy={n.cy}
                    r="11"
                    stroke="#22D3EE"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                    className="pulse-ring"
                  />
                )}
                <motion.circle
                  cx={n.cx}
                  cy={n.cy}
                  r={n.anomaly ? 5 : 3.2}
                  fill={n.anomaly ? '#22D3EE' : n.forecast ? '#8B5CF6' : '#6366F1'}
                  stroke="#070A13"
                  strokeWidth="1.5"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.25 + n.delay * 0.4 }}
                />
              </g>
            ))}

            {/* Forecast Label */}
            <text
              x="294"
              y="18"
              fill="#F8FAFC"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.06em"
            >
              FORECAST
            </text>
          </svg>
        </div>

        {/* 3-Stage Architecture Pills */}
        <div className="relative z-10 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            { label: 'Anomaly Detection', meta: 'XGBoost' },
            { label: 'Degradation Forecast', meta: 'ESS Cycles' },
            { label: 'Decision System', meta: 'Alert Logic' },
          ].map((stage, idx) => (
            <div
              key={stage.label}
              className="rounded-lg px-3 py-2.5"
              style={{
                backgroundColor: 'rgba(17, 23, 42, 0.72)',
                border: idx === 2 ? '1px solid var(--accent-cyan-border)' : '1px solid var(--border)',
              }}
            >
              <div className="text-[11px] font-medium" style={{ color: '#F8FAFC' }}>
                {stage.label}
              </div>
              <div className="mt-0.5 font-mono text-[9.5px]" style={{ color: 'var(--text-muted)' }}>
                {stage.meta}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* 02 — SAMADHAN: Abstract Civic-Tech Map & Issue Node Network */
  if (type === 'samadhan') {
    const markers = [
      { id: 'm1', x: 76, y: 66, status: 'Reported', color: '#6366F1' },
      { id: 'm2', x: 168, y: 108, status: 'Classified', color: '#8B5CF6' },
      { id: 'm3', x: 248, y: 64, status: 'Deduped', color: '#22D3EE', pulse: true },
      { id: 'm4', x: 312, y: 122, status: 'Resolved', color: '#22D3EE' },
      { id: 'm5', x: 128, y: 146, status: 'Cluster', color: '#6366F1' },
    ];

    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${
          compact ? 'min-h-[240px] p-5' : 'min-h-[340px] p-6 sm:p-8'
        }`}
        style={{
          background:
            'radial-gradient(circle at 22% 24%, rgba(99,102,241,0.18), transparent 46%), radial-gradient(circle at 80% 76%, rgba(34,211,238,0.12), transparent 48%), var(--bg-secondary)',
        }}
      >
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-75" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            Abstract Civic Map Concept
          </span>
          <span
            className="font-mono text-[10px]"
            style={{ color: 'var(--text-muted)' }}
          >
            PYTHON · FLASK · AI
          </span>
        </div>

        {/* Civic Node Network SVG */}
        <div className="relative z-10 my-5">
          <svg viewBox="0 0 380 180" className="h-auto w-full" fill="none" aria-hidden="true">
            {/* Abstract road / sector contours */}
            <path d="M0 130 Q95 100, 180 124 T380 88" stroke="rgba(148,163,184,0.14)" strokeWidth="1" />
            <path d="M0 64 Q120 84, 210 52 T380 44" stroke="rgba(148,163,184,0.11)" strokeWidth="1" />
            <path d="M108 0 L132 180" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
            <path d="M262 0 L240 180" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />

            {/* Connection links between issue nodes */}
            <motion.path
              d="M76 66 L168 108 L248 64 L312 122 M128 146 L168 108"
              stroke="rgba(99,102,241,0.55)"
              strokeWidth="1.4"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0.3 }}
              whileInView={{ pathLength: 1, opacity: 0.9 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Duplicate cluster zone */}
            <circle
              cx="248"
              cy="64"
              r="30"
              fill="rgba(34,211,238,0.06)"
              stroke="rgba(34,211,238,0.28)"
              strokeDasharray="3 4"
            />

            {/* Markers */}
            {markers.map((m, idx) => (
              <g key={m.id}>
                {m.pulse && (
                  <circle
                    cx={m.x}
                    cy={m.y}
                    r="11"
                    stroke={m.color}
                    strokeWidth="1.2"
                    className="pulse-ring"
                  />
                )}
                <motion.circle
                  cx={m.x}
                  cy={m.y}
                  r="5.5"
                  fill={m.color}
                  stroke="#070A13"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.2 + idx * 0.12 }}
                />
                <text
                  x={m.x}
                  y={m.y + 18}
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {m.status}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5" style={{ borderColor: 'var(--border)' }}>
          <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
            GEO-PIN → AI CLASSIFY → DEDUPLICATE
          </span>
          <span className="font-mono text-[10px]" style={{ color: 'var(--accent-cyan)' }}>
            CIVIC TRIAGE FLOW
          </span>
        </div>
      </div>
    );
  }

  /* 03 — AILearn: Adaptive Multi-Model Visual Engine */
  if (type === 'ailearn') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${
          compact ? 'min-h-[220px] p-5' : 'min-h-[300px] p-6 sm:p-8'
        }`}
        style={{
          background:
            'radial-gradient(circle at 75% 25%, rgba(139,92,246,0.16), transparent 48%), radial-gradient(circle at 20% 80%, rgba(99,102,241,0.14), transparent 48%), var(--bg-secondary)',
        }}
      >
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-50" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--text-secondary)' }}>
            <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent-violet)' }} />
            Learning Pipeline Concept
          </span>
          <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
            GEMINI · CLAUDE
          </span>
        </div>

        <div className="relative z-10 my-6 grid gap-3">
          {[
            { tag: '01 · PROMPT', label: 'AI Tool Topic & Skill Goal', accent: '#6366F1', w: '100%' },
            { tag: '02 · SYNTHESIS', label: 'Visual Explanations & Walkthroughs', accent: '#8B5CF6', w: '88%' },
            { tag: '03 · PRACTICE', label: 'Interactive Hands-On Exercises', accent: '#22D3EE', w: '76%' },
          ].map((row, idx) => (
            <motion.div
              key={row.tag}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.12 * idx }}
              className="rounded-xl p-3.5"
              style={{
                backgroundColor: 'rgba(17, 23, 42, 0.78)',
                border: '1px solid var(--border)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9.5px] tracking-[0.12em]" style={{ color: row.accent }}>
                  {row.tag}
                </span>
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: row.accent }} />
              </div>
              <div className="mt-1.5 text-[13px] font-medium" style={{ color: '#F8FAFC' }}>
                {row.label}
              </div>
              <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/5">
                <div className="h-full rounded-full" style={{ width: row.w, backgroundColor: row.accent, opacity: 0.65 }} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
          ABSTRACT VISUALIZATION · NOT A LIVE SCREENSHOT
        </div>
      </div>
    );
  }

  /* 04 — SalesGenieAI: Multilingual Conversational Routing */
  if (type === 'salesgenie') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${
          compact ? 'min-h-[220px] p-5' : 'min-h-[290px] p-6 sm:p-8'
        }`}
        style={{
          background:
            'radial-gradient(circle at 26% 30%, rgba(34,211,238,0.14), transparent 46%), radial-gradient(circle at 78% 74%, rgba(99,102,241,0.16), transparent 50%), var(--bg-secondary)',
        }}
      >
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-50" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--text-secondary)' }}>
            <Languages className="h-3.5 w-3.5" style={{ color: 'var(--accent-cyan)' }} />
            Multilingual NLP Concept
          </span>
          <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
            GEMINI AI
          </span>
        </div>

        <div className="relative z-10 my-6 flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-2.5">
            {['English', 'हिन्दी (Hindi)', 'Hinglish'].map((lang, idx) => (
              <span
                key={lang}
                className="rounded-lg px-3.5 py-2 font-mono text-[11.5px]"
                style={{
                  backgroundColor: 'rgba(17, 23, 42, 0.85)',
                  border: idx === 2 ? '1px solid var(--accent-cyan-border)' : '1px solid var(--border-strong)',
                  color: '#F8FAFC',
                }}
              >
                {lang}
              </span>
            ))}
          </div>

          <GitBranch className="h-5 w-5 rotate-180 opacity-60" style={{ color: 'var(--accent)' }} />

          <div
            className="w-full max-w-xs rounded-xl px-4 py-3 text-center"
            style={{
              background: 'var(--grad-subtle)',
              border: '1px solid var(--accent-border)',
            }}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent-cyan)' }}>
              Prompt-Engineered Engine
            </div>
            <div className="mt-1 text-[13px] font-medium" style={{ color: '#F8FAFC' }}>
              Intent → Qualification → Lead Handoff
            </div>
          </div>
        </div>

        <div className="relative z-10 font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
          ABSTRACT VISUALIZATION · PARTNER LEAD CONVERSION
        </div>
      </div>
    );
  }

  /* 05 — IoT Smart Soil Analysis */
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${
        compact ? 'min-h-[220px] p-5' : 'min-h-[290px] p-6 sm:p-8'
      }`}
      style={{
        background:
          'radial-gradient(circle at 75% 78%, rgba(34,211,238,0.12), transparent 46%), radial-gradient(circle at 20% 25%, rgba(99,102,241,0.14), transparent 50%), var(--bg-secondary)',
      }}
    >
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--text-secondary)' }}>
          <Sprout className="h-3.5 w-3.5" style={{ color: 'var(--accent-cyan)' }} />
          Sensor Telemetry Concept
        </span>
        <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
          ARDUINO · NPK
        </span>
      </div>

      <div className="relative z-10 my-6 grid grid-cols-3 gap-3">
        {[
          { el: 'N', name: 'Nitrogen', stroke: '#6366F1', d: 'M0 24 Q14 10, 28 20 T56 14 T84 18' },
          { el: 'P', name: 'Phosphorus', stroke: '#8B5CF6', d: 'M0 20 Q16 28, 30 14 T60 22 T84 12' },
          { el: 'K', name: 'Potassium', stroke: '#22D3EE', d: 'M0 16 Q16 8, 32 24 T60 12 T84 16' },
        ].map((item) => (
          <div
            key={item.el}
            className="rounded-xl p-3.5"
            style={{
              backgroundColor: 'rgba(17, 23, 42, 0.78)',
              border: '1px solid var(--border)',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold" style={{ color: '#F8FAFC' }}>
                {item.el}
              </span>
              <Activity className="h-3.5 w-3.5" style={{ color: item.stroke }} />
            </div>
            <svg viewBox="0 0 84 34" className="my-2 h-8 w-full" fill="none" aria-hidden="true">
              <path d={item.d} stroke={item.stroke} strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div className="font-mono text-[9.5px]" style={{ color: 'var(--text-muted)' }}>
              {item.name}
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between border-t pt-3 font-mono text-[10px]" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
        <span>LIVE NPK READINGS</span>
        <span style={{ color: 'var(--accent-cyan)' }}>CROP GUIDANCE</span>
      </div>
    </div>
  );
}
