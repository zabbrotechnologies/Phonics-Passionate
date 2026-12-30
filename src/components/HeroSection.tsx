import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Volume2, MapPin } from 'lucide-react';
import { ACADEMY } from '../data/academyData';

interface HeroSectionProps {
  onOpenTrial: () => void;
}

const HERO_SYMBOLS = [
  {
    id: 'abc',
    glyph: 'Aa',
    label: 'Phonics',
    detail: 'Sound blending & fearless reading',
    color: '#FF5D5D',
    bg: '#FFF0F0',
  },
  {
    id: 'math',
    glyph: '123',
    label: 'Vedic Maths',
    detail: 'Mental tricks & happy numbers',
    color: '#7C5CFF',
    bg: '#F1EDFF',
  },
  {
    id: 'rating',
    glyph: '5.0',
    label: '240+ Reviews',
    detail: 'Parent-loved Chennai academy',
    color: '#FFB020',
    bg: '#FFF7E0',
  },
];

export function HeroSection({ onOpenTrial }: HeroSectionProps) {
  const [hoveredChip, setHoveredChip] = useState<string | null>(null);

  const scrollToPlayground = () => {
    document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative bg-storybook-dots pt-4 pb-12 md:pt-6 md:pb-16 px-5 sm:px-8 lg:px-14 md:pr-24 lg:pr-28 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Clean brand header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5 md:mb-7">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-transparent.png"
              alt={ACADEMY.name}
              className="h-20 sm:h-24 -my-3 w-auto object-contain shrink-0"
            />
            <div className="hidden sm:flex items-center gap-1.5 text-xs sm:text-sm font-bold text-ink-soft pl-3 border-l-2 border-ink/15">
              <MapPin className="w-3.5 h-3.5 text-coral shrink-0" />
              <span>Rajakilpakkam, Chennai · Online & Offline</span>
            </div>
          </div>
        </div>

        {/* Main split hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.7rem] leading-[1.06] tracking-tight text-ink">
              Where Little{' '}
              <span className="text-coral">Sounds</span>{' '}
              Become Big <span className="text-mint">Stories.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg font-semibold text-ink-soft max-w-xl leading-relaxed">
              A warm, minimalistic kids-first academy for Phonics, Spoken English, Skill
              Development, and Vedic Maths — designed for small-batch care and real
              confidence.
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <motion.button
                type="button"
                onClick={onOpenTrial}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ y: 2, scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-coral text-white font-display font-bold text-base sm:text-lg border-2 border-ink shadow-toy-ink cursor-pointer"
              >
                Book a Free Trial
                <ArrowRight className="w-5 h-5" strokeWidth={2.6} />
              </motion.button>

              <motion.button
                type="button"
                onClick={scrollToPlayground}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ y: 2, scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-card text-ink font-display font-bold text-base sm:text-lg border-2 border-ink shadow-toy-ink cursor-pointer"
              >
                <span className="w-7 h-7 rounded-xl bg-sky text-white flex items-center justify-center">
                  <Volume2 className="w-4 h-4" strokeWidth={2.6} />
                </span>
                Listen to Sounds
              </motion.button>
            </div>

            {/* Clean minimal achievements strip */}
            <div className="mt-8 flex flex-wrap gap-6 pt-6 border-t-2 border-ink/10">
              <div>
                <div className="font-display font-bold text-2xl text-ink">14+ yrs</div>
                <div className="text-xs font-bold text-ink-soft">Educator Experience</div>
              </div>
              <div>
                <div className="font-display font-bold text-2xl text-ink">5.0 / 5.0</div>
                <div className="text-xs font-bold text-ink-soft">Parent Rating</div>
              </div>
              <div>
                <div className="font-display font-bold text-2xl text-ink">240+</div>
                <div className="text-xs font-bold text-ink-soft">Happy Reviews</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Storybook Card + Smooth Stationary Hover Chips (shifted slightly up on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:-mt-16"
          >
            <div className="relative w-full max-w-lg rounded-[34px] bg-card border-2 border-ink shadow-toy-lg p-4 sm:p-6 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-sunny/25"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-mint/20"
              />

              <div className="relative z-10 flex flex-col items-center text-center">
                {/* Soft-edge blended founder & Phonics Passionate logo portrait */}
                <div className="relative w-full max-w-[440px] aspect-square mx-auto mb-1 overflow-hidden rounded-[26px]">
                  <img
                    src="/images/founder-hero.jpg"
                    alt="Ms. N. Sangeetha with Phonics Passionate logo"
                    className="w-full h-full object-cover object-top scale-[1.03]"
                    style={{
                      WebkitMaskImage:
                        'radial-gradient(ellipse 96% 94% at 50% 48%, #000 76%, transparent 100%)',
                      maskImage:
                        'radial-gradient(ellipse 96% 94% at 50% 48%, #000 76%, transparent 100%)',
                    }}
                  />
                  {/* Soft cream edge merge overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to bottom, #fffdf7 0%, transparent 8%, transparent 84%, #fffdf7 100%), linear-gradient(to right, #fffdf7 0%, transparent 7%, transparent 93%, #fffdf7 100%)',
                    }}
                  />
                </div>

                <div className="mt-1 font-display font-bold text-xl text-ink">
                  Guided by {ACADEMY.founder}
                </div>
                <p className="text-sm font-bold text-ink-soft">{ACADEMY.qualification}</p>

                {/* 3 Stationary Symbol Chips + Butter-Smooth Detail Strip (single-tap on touch, hover on mouse!) */}
                <div
                  className="mt-4 w-full flex flex-col items-center"
                  onPointerLeave={(e) => {
                    if (e.pointerType === 'mouse') setHoveredChip(null);
                  }}
                >
                  <div className="flex items-center justify-center gap-2.5">
                    {HERO_SYMBOLS.map((chip) => {
                      const isOpen = hoveredChip === chip.id;
                      return (
                        <button
                          key={chip.id}
                          type="button"
                          onPointerEnter={(e) => {
                            if (e.pointerType === 'mouse') setHoveredChip(chip.id);
                          }}
                          onClick={() =>
                            setHoveredChip((prev) => (prev === chip.id ? null : chip.id))
                          }
                          style={{
                            backgroundColor: isOpen ? chip.color : chip.bg,
                            color: isOpen ? '#FFFFFF' : '#231F3A',
                          }}
                          className="rounded-2xl border-2 border-ink shadow-toy-ink-sm px-4 py-2 font-display font-bold text-base leading-none whitespace-nowrap cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
                        >
                          {chip.glyph}
                        </button>
                      );
                    })}
                  </div>

                  {/* Reserved-height detail strip so the card never jumps or flickers */}
                  <div className="mt-2.5 min-h-[44px] w-full flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      {(() => {
                        const activeChip = HERO_SYMBOLS.find((c) => c.id === hoveredChip);
                        if (!activeChip) return null;
                        return (
                          <motion.div
                            key={activeChip.id}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            style={{ backgroundColor: activeChip.color }}
                            className="px-4 py-2 rounded-2xl border-2 border-ink shadow-toy-ink-sm text-white text-xs sm:text-[13px] font-extrabold leading-tight text-center max-w-[300px]"
                          >
                            <span>{activeChip.label}</span>
                            <span className="opacity-90 font-semibold"> — {activeChip.detail}</span>
                          </motion.div>
                        );
                      })()}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
