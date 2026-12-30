import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Info,
  BookOpen,
  Layers,
  Volume2,
  Image as ImageIcon,
  Megaphone,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import { NAV_ITEMS, type NavItem } from '../data/academyData';

const iconMap: Record<NavItem['icon'], React.ElementType> = {
  home: Home,
  info: Info,
  book: BookOpen,
  layers: Layers,
  volume: Volume2,
  image: ImageIcon,
  megaphone: Megaphone,
  mail: Mail,
};

interface RightNavbarProps {
  onOpenTrial: () => void;
}

export function RightNavbar({ onOpenTrial }: RightNavbarProps) {
  const [activeId, setActiveId] = useState<string>('hero');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* DESKTOP: Slim Right-Side Vertical Rail — ONLY the hovered symbol's pill floats out */}
      <nav
        aria-label="Primary right-side navigation"
        className="fixed right-4 lg:right-5 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center select-none"
      >
        <div className="flex flex-col items-center gap-2 rounded-[28px] bg-card/95 backdrop-blur-md border-2 border-ink/12 p-2 shadow-toy-lg w-[60px]">
          {/* Brand mark */}
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            aria-label="Phonics Passionate Home"
            className="w-11 h-11 rounded-2xl bg-white p-1 flex items-center justify-center border-2 border-ink shadow-toy-ink-sm pressable hover:scale-105 transition-transform cursor-pointer mb-0.5 overflow-hidden"
            title="Phonics Passionate"
          >
            <img
              src="/images/logo.jpg"
              alt="Phonics Passionate"
              className="w-full h-full object-contain"
            />
          </button>

          {NAV_ITEMS.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = activeId === item.id;
            const isHovered = hoveredId === item.id;

            return (
              <div
                key={item.id}
                className="relative flex items-center justify-center"
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setHoveredId(item.id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') setHoveredId(null);
                }}
              >
                {/* ABSOLUTE floating pill so the dock white background NEVER widens */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.button
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      initial={{ opacity: 0, x: 12, scale: 0.92 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 8, scale: 0.94 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                      style={{ backgroundColor: item.color }}
                      className="absolute right-[calc(100%+14px)] top-1/2 -translate-y-1/2 px-4 py-2 rounded-2xl text-white border-2 border-ink shadow-toy-ink-sm flex flex-col items-end whitespace-nowrap cursor-pointer pointer-events-auto"
                    >
                      <span className="font-display font-semibold text-sm leading-tight">
                        {item.label}
                      </span>
                      <span className="text-[11px] font-bold text-white/90 leading-tight">
                        {item.shortHint}
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>

                {/* Symbol button */}
                <motion.button
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.94 }}
                  style={{
                    backgroundColor: isActive || isHovered ? item.color : item.bgSoft,
                    color: isActive || isHovered ? '#FFFFFF' : '#231F3A',
                  }}
                  className={`relative w-11 h-11 rounded-2xl flex items-center justify-center border-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-ink shadow-toy-ink-sm'
                      : 'border-ink/12 hover:border-ink'
                  }`}
                >
                  <Icon className="w-[19px] h-[19px]" strokeWidth={2.4} />
                </motion.button>
              </div>
            );
          })}

          <div className="w-8 h-[2px] bg-ink/10 my-0.5 rounded-full" />

          {/* Quick Enquiry trigger */}
          <div
            className="relative flex items-center justify-center"
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setHoveredId('trial-cta');
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setHoveredId(null);
            }}
          >
            <AnimatePresence>
              {hoveredId === 'trial-cta' && (
                <motion.button
                  type="button"
                  onClick={onOpenTrial}
                  initial={{ opacity: 0, x: 12, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 8, scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                  className="absolute right-[calc(100%+14px)] top-1/2 -translate-y-1/2 px-4 py-2 rounded-2xl bg-sunny text-ink border-2 border-ink shadow-toy-ink-sm whitespace-nowrap cursor-pointer font-display font-bold text-sm"
                >
                  Book Free Trial
                </motion.button>
              )}
            </AnimatePresence>
            <motion.button
              type="button"
              onClick={onOpenTrial}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Book a free trial"
              className="w-11 h-11 rounded-2xl bg-sunny text-ink border-2 border-ink shadow-toy-ink-sm font-display font-bold text-lg flex items-center justify-center cursor-pointer"
            >
              +
            </motion.button>
          </div>
        </div>
      </nav>

      {/* MOBILE: Right-Side Floating Drawer Trigger */}
      <div className="fixed right-4 bottom-5 z-50 md:hidden flex flex-col items-end gap-2.5">
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className="flex flex-col items-end gap-2 p-2.5 rounded-3xl bg-card/98 backdrop-blur-md border-2 border-ink shadow-toy-lg"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = iconMap[item.icon];
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    style={{
                      backgroundColor: isActive ? item.color : item.bgSoft,
                      color: isActive ? '#FFFFFF' : '#231F3A',
                    }}
                    className="flex items-center gap-2.5 pl-4 pr-2.5 py-2 rounded-2xl border-2 border-ink/15 font-display font-semibold text-sm cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <span
                      style={{ backgroundColor: item.color }}
                      className="w-8 h-8 rounded-xl text-white flex items-center justify-center border border-ink/20"
                    >
                      <Icon className="w-4 h-4" strokeWidth={2.4} />
                    </span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTrial();
                }}
                className="w-full mt-1 px-4 py-2.5 rounded-2xl bg-sunny text-ink font-display font-bold text-sm border-2 border-ink shadow-toy-ink-sm cursor-pointer"
              >
                Book Free Trial
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          whileTap={{ scale: 0.92 }}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="w-14 h-14 rounded-2xl bg-coral text-white border-2 border-ink shadow-toy-ink flex items-center justify-center cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" strokeWidth={2.8} />
          ) : (
            <Menu className="w-6 h-6" strokeWidth={2.8} />
          )}
        </motion.button>
      </div>
    </>
  );
}
