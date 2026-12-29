import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Music, Users, Globe, Trophy, Heart, BadgeCheck } from 'lucide-react';
import {
  ABOUT_SYMBOLS,
  FEATURE_SYMBOLS,
  type FeatureSymbol,
} from '../data/academyData';

const iconMap: Record<FeatureSymbol['icon'], React.ElementType> = {
  music: Music,
  users: Users,
  globe: Globe,
  trophy: Trophy,
  heart: Heart,
  badge: BadgeCheck,
};

export function AboutSection() {
  const [aboutActive, setAboutActive] = useState<'history' | 'vision' | 'mission'>('history');
  const [featureActive, setFeatureActive] = useState<string | null>('multisensory');

  return (
    <section
      id="about"
      className="relative py-16 md:py-24 px-5 sm:px-8 lg:px-14 md:pr-24 lg:pr-28 bg-card border-y-2 border-ink/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
            History, <span className="text-mint">Vision</span> & Mission
          </h2>
          <p className="mt-2.5 text-sm sm:text-base font-semibold text-ink-soft">
            Hover or tap any symbol to expand our story and teaching highlights.
          </p>
        </div>

        {/* 3 Hover-Expanding About Symbols: History / Vision / Mission */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {ABOUT_SYMBOLS.map((item) => {
            const isOpen = aboutActive === item.id;
            return (
              <motion.div
                key={item.id}
                layout
                onMouseEnter={() => setAboutActive(item.id)}
                onClick={() => setAboutActive(item.id)}
                tabIndex={0}
                role="button"
                aria-expanded={isOpen}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                style={{
                  backgroundColor: isOpen ? item.bgSoft : '#FFF8EC',
                  borderColor: isOpen ? '#231F3A' : 'rgba(35,31,58,0.14)',
                }}
                className={`rounded-[28px] border-2 p-5 sm:p-6 cursor-pointer transition-colors min-w-0 ${
                  isOpen
                    ? 'md:col-span-2 shadow-toy-lg'
                    : 'md:col-span-1 shadow-toy flex flex-col items-center justify-center text-center'
                }`}
              >
                <div className={isOpen ? 'flex flex-col sm:flex-row items-start gap-4' : 'flex flex-col items-center gap-2.5'}>
                  <div
                    style={{
                      backgroundColor: item.color,
                      boxShadow: `0 5px 0 0 ${item.darkColor}`,
                    }}
                    className="w-16 h-16 rounded-2xl border-2 border-ink text-white font-display font-bold text-2xl flex items-center justify-center shrink-0"
                  >
                    {item.symbol}
                  </div>

                  {!isOpen ? (
                    <div>
                      <div className="font-display font-bold text-xl text-ink">{item.label}</div>
                      <div
                        style={{ color: item.darkColor }}
                        className="text-xs font-extrabold uppercase tracking-wider mt-1"
                      >
                        Hover +
                      </div>
                    </div>
                  ) : (
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex-1 min-w-0 text-left"
                      >
                        <div className="font-display font-bold text-2xl text-ink leading-tight">
                          {item.title}
                        </div>
                        <p className="mt-2 text-sm font-semibold text-ink-soft leading-relaxed">
                          {item.summary}
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {item.points.map((pt) => (
                            <li
                              key={pt}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white border border-ink/12 text-xs font-extrabold text-ink"
                            >
                              <Check className="w-3.5 h-3.5" style={{ color: item.darkColor }} strokeWidth={3} />
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </AnimatePresence>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Minimalistic Hover-Expanding Feature Symbols Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 items-stretch">
          {FEATURE_SYMBOLS.map((feat) => {
            const Icon = iconMap[feat.icon];
            const isExpanded = featureActive === feat.id;

            return (
              <motion.div
                key={feat.id}
                layout
                onMouseEnter={() => setFeatureActive(feat.id)}
                onFocus={() => setFeatureActive(feat.id)}
                onClick={() =>
                  setFeatureActive((prev) => (prev === feat.id ? null : feat.id))
                }
                tabIndex={0}
                role="button"
                aria-expanded={isExpanded}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                style={{
                  backgroundColor: isExpanded ? feat.bgSoft : '#FFF8EC',
                  borderColor: isExpanded ? '#231F3A' : 'rgba(35,31,58,0.14)',
                }}
                className={`rounded-[26px] border-2 cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-sunny/70 transition-colors flex flex-col ${
                  isExpanded
                    ? 'col-span-2 sm:col-span-3 lg:col-span-3 p-5 sm:p-6 shadow-toy-lg'
                    : 'col-span-1 p-4 shadow-toy items-center justify-center text-center min-h-[140px]'
                }`}
              >
                <div
                  className={`flex ${
                    isExpanded ? 'items-start gap-4 text-left' : 'flex-col items-center gap-2'
                  }`}
                >
                  <div
                    style={{
                      backgroundColor: feat.color,
                      boxShadow: `0 4px 0 0 ${feat.darkColor}`,
                    }}
                    className={`shrink-0 rounded-2xl border-2 border-ink flex flex-col items-center justify-center text-white ${
                      isExpanded ? 'w-16 h-16' : 'w-14 h-14'
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={2.4} />
                    <span className="font-display font-bold text-[11px] leading-none mt-0.5">
                      {feat.symbolText}
                    </span>
                  </div>

                  {!isExpanded ? (
                    <span className="font-display font-bold text-sm text-ink leading-tight">
                      {feat.shortLabel}
                    </span>
                  ) : (
                    <div className="flex-1 min-w-0">
                      <span
                        style={{ backgroundColor: feat.color }}
                        className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-white uppercase tracking-wide mb-1.5"
                      >
                        {feat.highlight}
                      </span>
                      <h3 className="font-display font-bold text-xl text-ink leading-tight">
                        {feat.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-semibold text-ink-soft leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
