/**
 * Ultra-lightweight ambient background.
 * Uses pure pre-softened radial gradients — ZERO CSS filter: blur() repaints
 * and ZERO continuous particle timers, for locked 60–120fps scrolling.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ opacity: 'var(--ambient-opacity)' }}
    >
      {/* Pre-softened Indigo + Cyan ambient washes (no GPU blur filter needed) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(620px circle at 10% 10%, rgba(99, 102, 241, 0.14), transparent 72%),
            radial-gradient(560px circle at 90% 24%, rgba(34, 211, 238, 0.085), transparent 70%),
            radial-gradient(640px circle at 30% 62%, rgba(139, 92, 246, 0.07), transparent 74%),
            radial-gradient(520px circle at 82% 88%, rgba(99, 102, 241, 0.10), transparent 70%)
          `,
        }}
      />

      {/* Crisp static architectural grid with radial fade */}
      <div
        className="tech-grid absolute inset-0"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 65% at 50% 18%, black 18%, transparent 92%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 65% at 50% 18%, black 18%, transparent 92%)',
        }}
      />
    </div>
  );
}
