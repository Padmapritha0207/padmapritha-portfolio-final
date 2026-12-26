import { useEffect, useState } from 'react';
import { Menu, X, Sun, Moon, FileText } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { useActiveSection } from '../hooks/useActiveSection';
import { EASE_PREMIUM } from '../lib/motion';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'research', label: 'Research' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar({ theme, onToggleTheme, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15, ease: EASE_PREMIUM }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
        style={{
          backgroundColor: scrolled ? 'var(--bg-nav-scrolled)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border-strong)' : '1px solid transparent',
          boxShadow: scrolled ? '0 10px 30px -22px rgba(2, 6, 23, 0.85)' : 'none',
        }}
      >
        {/* Ultra-thin scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: smoothProgress,
            transformOrigin: '0% 50%',
            background: 'var(--grad-brand)',
            opacity: scrolled ? 0.9 : 0,
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] transition-opacity duration-300"
        />

        <div className="editorial-container flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-2.5 text-[14px] font-semibold tracking-[-0.02em]"
            style={{ color: 'var(--text)' }}
          >
            <span
              className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg p-[1px]"
              style={{ background: 'var(--grad-brand)' }}
            >
              <span
                className="flex h-full w-full items-center justify-center rounded-[7px] font-mono text-[11.5px] font-semibold transition-colors"
                style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
              >
                PR
              </span>
            </span>
            <span className="hidden sm:inline lg:hidden xl:inline font-display">
              Padmapritha Rajkumar
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-3.5 xl:gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className="relative py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors duration-200 hover:text-[var(--text)]"
                  style={{
                    color: isActive ? 'var(--text)' : 'var(--text-muted)',
                  }}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full"
                      style={{ background: 'var(--grad-brand)' }}
                      transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200 hover:border-[var(--accent-border)] cursor-pointer"
              style={{
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--text-secondary)',
              }}
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-lg px-3.5 text-[12.5px] font-medium transition-all duration-200 hover:shadow-[0_0_24px_-6px_rgba(99,102,241,0.55)] cursor-pointer"
              style={{
                background: 'var(--grad-brand)',
                color: '#FFFFFF',
              }}
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 items-center justify-center rounded-lg lg:hidden cursor-pointer"
              style={{
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--text)',
              }}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden"
            style={{ backgroundColor: 'rgba(2, 6, 23, 0.72)', backdropFilter: 'blur(6px)' }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-xs flex-col p-6"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderLeft: '1px solid var(--border-strong)',
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display text-[15px] font-semibold" style={{ color: 'var(--text)' }}>
                  Padmapritha Rajkumar
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="flex flex-col gap-1" aria-label="Mobile primary">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition-colors"
                      style={{
                        color: isActive ? 'var(--text)' : 'var(--text-secondary)',
                        backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                        border: isActive ? '1px solid var(--accent-border)' : '1px solid transparent',
                      }}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: 'var(--accent-cyan)' }}
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-auto border-t pt-5" style={{ borderColor: 'var(--border)' }}>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-[14px] font-medium text-white"
                  style={{ background: 'var(--grad-brand)' }}
                >
                  <FileText className="h-4 w-4" />
                  View Resume
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
