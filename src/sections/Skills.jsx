import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Terminal,
  Cpu,
  Globe,
  Layers,
  Wrench,
  Compass,
  ArrowUpRight,
  LayoutGrid,
  Sparkles,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { EASE_PREMIUM } from '../lib/motion';

const CLUSTERS = [
  {
    id: 'ai-ml',
    index: '01',
    title: 'AI / ML',
    tagline: 'Applied intelligence, multi-model prompting & predictive pipelines.',
    Icon: Cpu,
    accent: '#22D3EE',
    items: [
      { name: 'Gemini AI', abbr: 'Gm', context: 'Used in AILearn & SalesGenieAI' },
      { name: 'Claude API', abbr: 'Cl', context: 'Used in AILearn visual lessons' },
      { name: 'Machine Learning', abbr: 'ML', context: 'Used in SAMADHAN & AI-ESS GUARDIAN' },
      { name: 'NLP', abbr: 'NL', context: 'Used in SalesGenieAI multilingual assistant' },
      { name: 'XGBoost', abbr: 'XG', context: 'Used in AI-ESS GUARDIAN anomaly detection' },
      { name: 'Prompt Engineering', abbr: 'PE', context: 'Structured conversational & learning flows' },
      { name: 'Salesforce Agentforce', abbr: 'SF', context: 'Agentblazer Champion credential path' },
    ],
  },
  {
    id: 'programming',
    index: '02',
    title: 'Programming',
    tagline: 'Core languages powering algorithms, APIs, and interactive software.',
    Icon: Terminal,
    accent: '#6366F1',
    items: [
      { name: 'Python', abbr: 'Py', context: 'Used in SAMADHAN, AI-ESS GUARDIAN & SalesGenieAI' },
      { name: 'Java', abbr: 'Jv', context: 'Primary foundation for OOP & DSA practice' },
      { name: 'JavaScript', abbr: 'JS', context: 'Used in SAMADHAN, AILearn & frontend builds' },
      { name: 'C', abbr: 'C', context: 'Core systems & programming fundamentals' },
    ],
  },
  {
    id: 'development',
    index: '03',
    title: 'Development',
    tagline: 'Lightweight full-stack interfaces and rapid ML web prototypes.',
    Icon: Globe,
    accent: '#8B5CF6',
    items: [
      { name: 'Flask', abbr: 'Fl', context: 'Backend web framework for SAMADHAN' },
      { name: 'Streamlit', abbr: 'St', context: 'Interactive ML dashboard for AI-ESS GUARDIAN' },
      { name: 'HTML', abbr: 'H5', context: 'Semantic web interfaces & IoT Smart Soil UI' },
      { name: 'CSS', abbr: 'C3', context: 'Responsive layout & editorial styling' },
      { name: 'JavaScript', abbr: 'JS', context: 'Dynamic client-side interactions & maps' },
    ],
  },
  {
    id: 'core',
    index: '04',
    title: 'Core Foundations',
    tagline: 'Engineering fundamentals that translate across stacks and problems.',
    Icon: Layers,
    accent: '#6366F1',
    items: [
      { name: 'Data Structures & Algorithms', abbr: 'DS', context: '60+ problems solved on LeetCode' },
      { name: 'Object-Oriented Programming', abbr: 'OO', context: 'Modular architecture in Java & Python' },
      { name: 'Problem Solving', abbr: 'PS', context: 'Hackathons, SIH & competitive prototyping' },
      { name: 'IoT', abbr: 'Io', context: 'Real-time sensing in Smart Soil Analysis' },
    ],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Tools',
    tagline: 'Everyday engineering workflow for clean shipping and collaboration.',
    Icon: Wrench,
    accent: '#22D3EE',
    items: [
      { name: 'Git', abbr: 'Gt', context: 'Branching & source history management' },
      { name: 'GitHub', abbr: 'GH', context: 'Open repositories & collaborative builds' },
      { name: 'VS Code', abbr: 'VS', context: 'Primary development environment' },
    ],
  },
  {
    id: 'applied',
    index: '06',
    title: 'Applied & Research',
    tagline: 'Hardware-to-web integration and IEEE-standard technical writing.',
    Icon: Compass,
    accent: '#8B5CF6',
    items: [
      { name: 'Technical Research Writing', abbr: 'IE', context: 'IEEE manuscript on energy optimization' },
      { name: 'Arduino & Soil Sensors', abbr: 'Ar', context: 'NPK data capture in Smart Soil Analysis' },
      { name: 'Database Integration', abbr: 'DB', context: 'Persistent records in SAMADHAN & Smart Soil' },
    ],
  },
];

const RIBBON_TOP = [
  'Python',
  'Java',
  'Gemini AI',
  'XGBoost',
  'Claude API',
  'Flask',
  'Streamlit',
  'JavaScript',
  'NLP',
  'Salesforce Agentforce',
];

const RIBBON_BOTTOM = [
  'Data Structures & Algorithms',
  'Prompt Engineering',
  'Machine Learning',
  'C',
  'HTML',
  'CSS',
  'Arduino & Soil Sensors',
  'Git',
  'GitHub',
  'Technical Research Writing',
];

export function Skills() {
  const [activeId, setActiveId] = useState(CLUSTERS[0].id);
  const [focusedSkill, setFocusedSkill] = useState(null);
  const [viewMode, setViewMode] = useState('explore'); // 'explore' | 'all'

  const activeCluster = useMemo(
    () => CLUSTERS.find((c) => c.id === activeId) || CLUSTERS[0],
    [activeId]
  );

  const selectedDetail = useMemo(() => {
    if (focusedSkill && activeCluster.items.some((i) => i.name === focusedSkill)) {
      return activeCluster.items.find((i) => i.name === focusedSkill);
    }
    return activeCluster.items[0];
  }, [activeCluster, focusedSkill]);

  const handleSelectCluster = (id) => {
    setActiveId(id);
    setFocusedSkill(null);
  };

  const ActiveIcon = activeCluster.Icon;

  return (
    <section
      id="skills"
      className="section-divider relative overflow-hidden py-24 md:py-32"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      {/* Pre-softened radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(560px circle at 78% 44%, rgba(34,211,238,0.08), transparent 72%)',
        }}
      />

      <div className="editorial-container relative z-10">
        {/* Header + Mode Switch */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="left">
            <SectionHeader
              index="02"
              eyebrow="Technology Clusters"
              title="Interactive stack architecture."
              description="Explore each domain to see how the technologies connect to real projects, research, and engineering foundations."
            />
          </Reveal>

          <Reveal delay={0.05} variant="right">
            <div
              className="inline-flex rounded-xl p-1"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
              }}
              role="group"
              aria-label="Skills view mode"
            >
              {[
                { id: 'explore', label: 'Explore', Icon: Sparkles },
                { id: 'all', label: 'Index', Icon: LayoutGrid },
              ].map(({ id, label, Icon }) => {
                const active = viewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewMode(id)}
                    className="relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer"
                    style={{ color: active ? '#FFFFFF' : 'var(--text-muted)' }}
                  >
                    {active && (
                      <motion.span
                        layoutId="skills-view-pill"
                        className="absolute inset-0 rounded-lg"
                        style={{ background: 'var(--grad-brand)' }}
                        transition={{ duration: 0.24, ease: EASE_PREMIUM }}
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Main Interactive Area */}
        <AnimatePresence mode="wait">
          {viewMode === 'explore' ? (
            <motion.div
              key="explore-mode"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE_PREMIUM }}
              className="mt-12 grid gap-6 lg:grid-cols-12"
            >
              {/* LEFT: Editorial Domain Selector Rail */}
              <div
                className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0"
                role="tablist"
                aria-label="Technology clusters"
              >
                {CLUSTERS.map((cluster) => {
                  const Icon = cluster.Icon;
                  const isActive = cluster.id === activeId;
                  return (
                    <button
                      key={cluster.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectCluster(cluster.id)}
                      className="group relative flex shrink-0 items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-left transition-colors duration-200 cursor-pointer lg:w-full"
                      style={{
                        border: isActive
                          ? '1px solid var(--accent-border)'
                          : '1px solid var(--border)',
                        backgroundColor: isActive ? 'var(--surface)' : 'transparent',
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="cluster-active-bar"
                          aria-hidden="true"
                          className="absolute inset-x-3 bottom-0 h-[2px] rounded-full lg:inset-x-auto lg:inset-y-3 lg:left-0 lg:h-auto lg:w-[2.5px]"
                          style={{ background: 'var(--grad-brand)' }}
                          transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                        />
                      )}

                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors"
                          style={{
                            backgroundColor: isActive
                              ? 'var(--accent-soft)'
                              : 'rgba(255,255,255,0.03)',
                            color: isActive ? cluster.accent : 'var(--text-muted)',
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <div
                            className="font-display text-[14.5px] font-semibold tracking-[-0.015em] whitespace-nowrap"
                            style={{ color: isActive ? 'var(--text)' : 'var(--text-secondary)' }}
                          >
                            {cluster.title}
                          </div>
                          <div
                            className="hidden font-mono text-[10px] tracking-[0.1em] lg:block"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {cluster.index} · {cluster.items.length} technologies
                          </div>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={`hidden h-4 w-4 shrink-0 transition-transform duration-200 lg:block ${
                          isActive
                            ? 'translate-x-0 translate-y-0 opacity-100'
                            : '-translate-x-1 translate-y-1 opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-60'
                        }`}
                        style={{ color: cluster.accent }}
                      />
                    </button>
                  );
                })}
              </div>

              {/* RIGHT: Animated Capability Stage */}
              <div
                className="relative overflow-hidden rounded-2xl lg:col-span-8"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border-strong)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="tech-grid pointer-events-none absolute inset-0 opacity-50" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(460px circle at 85% 15%, ${
                      activeCluster.accent === '#22D3EE'
                        ? 'rgba(34,211,238,0.12)'
                        : activeCluster.accent === '#8B5CF6'
                        ? 'rgba(139,92,246,0.12)'
                        : 'rgba(99,102,241,0.13)'
                    }, transparent 70%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px]"
                  style={{ background: 'var(--grad-brand)', opacity: 0.75 }}
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCluster.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                    className="relative z-10 flex h-full min-h-[380px] flex-col justify-between p-6 sm:p-8 md:p-9"
                  >
                    {/* Stage Top Bar */}
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2.5">
                          <span
                            className="flex h-9 w-9 items-center justify-center rounded-xl"
                            style={{
                              backgroundColor: 'var(--bg-secondary)',
                              border: '1px solid var(--border-strong)',
                              color: activeCluster.accent,
                            }}
                          >
                            <ActiveIcon className="h-4.5 w-4.5" />
                          </span>
                          <div>
                            <span
                              className="block font-mono text-[10px] uppercase tracking-[0.16em]"
                              style={{ color: activeCluster.accent }}
                            >
                              Cluster {activeCluster.index}
                            </span>
                            <h3
                              className="text-xl font-bold tracking-[-0.025em] sm:text-2xl"
                              style={{ color: 'var(--text)' }}
                            >
                              {activeCluster.title}
                            </h3>
                          </div>
                        </div>

                        <span
                          className="rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em]"
                          style={{
                            backgroundColor: 'var(--bg-secondary)',
                            border: '1px solid var(--border)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {activeCluster.items.length} active nodes
                        </span>
                      </div>

                      <p
                        className="mt-4 max-w-[54ch] text-[14.5px] leading-[1.65]"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {activeCluster.tagline}
                      </p>

                      {/* Animated Kinetic Skill Node Grid */}
                      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {activeCluster.items.map((item, idx) => {
                          const isFocused = selectedDetail?.name === item.name;
                          return (
                            <motion.button
                              key={item.name}
                              type="button"
                              initial={{ opacity: 0, y: 12, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{
                                duration: 0.3,
                                delay: idx * 0.045,
                                ease: EASE_PREMIUM,
                              }}
                              whileHover={{ y: -3 }}
                              whileTap={{ scale: 0.985 }}
                              onMouseEnter={() => setFocusedSkill(item.name)}
                              onFocus={() => setFocusedSkill(item.name)}
                              onClick={() => setFocusedSkill(item.name)}
                              className="group/node relative flex items-center gap-3.5 overflow-hidden rounded-xl p-3.5 text-left transition-colors duration-200 cursor-pointer"
                              style={{
                                backgroundColor: isFocused
                                  ? 'var(--surface-hover)'
                                  : 'var(--bg-secondary)',
                                border: isFocused
                                  ? `1px solid ${activeCluster.accent}`
                                  : '1px solid var(--border)',
                              }}
                            >
                              {/* Left index monogram */}
                              <span
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-mono text-[12px] font-semibold transition-colors"
                                style={{
                                  backgroundColor: isFocused
                                    ? 'var(--bg)'
                                    : 'rgba(255,255,255,0.03)',
                                  border: isFocused
                                    ? `1px solid ${activeCluster.accent}`
                                    : '1px solid var(--border)',
                                  color: isFocused ? activeCluster.accent : 'var(--text-secondary)',
                                }}
                              >
                                {item.abbr}
                              </span>

                              <div className="min-w-0 flex-1">
                                <div
                                  className="truncate font-display text-[14.5px] font-semibold tracking-[-0.015em]"
                                  style={{ color: 'var(--text)' }}
                                >
                                  {item.name}
                                </div>
                                <div
                                  className="mt-0.5 truncate text-[12px]"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  {item.context}
                                </div>
                              </div>

                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 rounded-full transition-opacity"
                                style={{
                                  backgroundColor: activeCluster.accent,
                                  opacity: isFocused ? 1 : 0.25,
                                }}
                              />
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Stage Live Telemetry Footer */}
                    <div
                      className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: activeCluster.accent }}
                        />
                        <span
                          className="font-mono text-[11px]"
                          style={{ color: 'var(--text)' }}
                        >
                          {selectedDetail?.name}
                        </span>
                        <span style={{ color: 'var(--border-strong)' }}>—</span>
                        <span
                          className="text-[12.5px]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {selectedDetail?.context}
                        </span>
                      </div>
                      <span
                        className="font-mono text-[10px] uppercase tracking-[0.12em]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Hover nodes to inspect
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            /* Quick Recruiter Index Mode */
            <motion.div
              key="all-mode"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              className="mt-12 divide-y border-y"
              style={{ borderColor: 'var(--border)' }}
            >
              {CLUSTERS.map((cluster) => (
                <div
                  key={cluster.id}
                  className="grid gap-4 py-6 md:grid-cols-12 md:items-center"
                >
                  <div className="flex items-center gap-3 md:col-span-4">
                    <span className="font-mono text-[11px]" style={{ color: cluster.accent }}>
                      {cluster.index}
                    </span>
                    <h3
                      className="font-display text-[17px] font-semibold tracking-[-0.02em]"
                      style={{ color: 'var(--text)' }}
                    >
                      {cluster.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2 md:col-span-8">
                    {cluster.items.map((item) => (
                      <span
                        key={item.name}
                        className="rounded-lg px-3 py-1.5 text-[13px] font-medium"
                        style={{
                          backgroundColor: 'var(--surface)',
                          border: '1px solid var(--border)',
                          color: 'var(--text)',
                        }}
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ultra-Smooth GPU Dual-Track Technology Ribbon (Scannable at a glance!) */}
        <div
          className="marquee-viewport marquee-mask mt-12 space-y-2.5 overflow-hidden py-2"
          aria-hidden="true"
        >
          <div className="marquee-track marquee-left gap-2.5">
            {[...RIBBON_TOP, ...RIBBON_TOP].map((tech, idx) => (
              <span
                key={`t-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11.5px] whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: idx % 2 === 0 ? 'var(--accent)' : 'var(--accent-cyan)',
                    opacity: 0.85,
                  }}
                />
                {tech}
              </span>
            ))}
          </div>

          <div className="marquee-track marquee-right gap-2.5">
            {[...RIBBON_BOTTOM, ...RIBBON_BOTTOM].map((tech, idx) => (
              <span
                key={`b-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11.5px] whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
