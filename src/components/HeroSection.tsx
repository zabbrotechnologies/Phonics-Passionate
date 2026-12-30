import { useState } from 'react';
import { motion } from 'framer-motion';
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
      className="relative min-h-[86vh] bg-storybook-dots pt-8 pb-16 md:pt-12 md:pb-20 px-5 sm:px-8 lg:px-14 md:pr-24 lg:pr-28 flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Clean brand header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-12">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-coral border-2 border-ink shadow-toy-ink-sm flex items-center justify-center text-white font-display font-bold text-lg -rotate-3">
              PP
            </div>
            <div>
              <div className="font-display font-bold text-xl sm:text-2xl leading-none text-ink">
                {ACADEMY.name}
              </div>
              <div className="flex items-center gap-1 text-xs sm:text-sm font-bold text-ink-soft mt-1">
                <MapPin className="w-3.5 h-3.5 text-coral" />
                Rajakilpakkam, Chennai · Online & Offline
              </div>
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

          {/* Right: Storybook Card + 3 Hover-Expanding Symbol Chips */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-md rounded-[34px] bg-card border-2 border-ink shadow-toy-lg p-6 sm:p-7 overflow-hidden">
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
                <div className="relative w-full max-w-[330px] aspect-square mx-auto mb-2 overflow-hidden rounded-[26px]">
                  <img
                    src="/images/founder-hero.png"
                    alt="Ms. N. Sangeetha with Phonics Passionate logo"
                    className="w-full h-full object-cover object-top"
                    style={{
                      WebkitMaskImage:
                        'radial-gradient(ellipse 88% 88% at 50% 50%, #000 66%, transparent 100%)',
                      maskImage:
                        'radial-gradient(ellipse 88% 88% at 50% 50%, #000 66%, transparent 100%)',
                    }}
                  />
                  {/* Soft cream edge merge overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to bottom, #fffdf7 0%, transparent 14%, transparent 78%, #fffdf7 100%), linear-gradient(to right, #fffdf7 0%, transparent 12%, transparent 88%, #fffdf7 100%)',
                    }}
                  />
                </div>

                <div className="mt-1 font-display font-bold text-xl text-ink">
                  Guided by {ACADEMY.founder}
                </div>
                <p className="text-sm font-bold text-ink-soft">{ACADEMY.qualification}</p>

                {/* 3 Hover-Expanding Mini Symbol Chips */}
                <div className="mt-5 w-full flex flex-wrap items-center justify-center gap-2.5">
                  {HERO_SYMBOLS.map((chip) => {
                    const isOpen = hoveredChip === chip.id;
                    return (
                      <motion.button
                        key={chip.id}
                        type="button"
                        layout
                        onMouseEnter={() => setHoveredChip(chip.id)}
                        onMouseLeave={() => setHoveredChip(null)}
                        onClick={() =>
                          setHoveredChip((prev) => (prev === chip.id ? null : chip.id))
                        }
                        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                        style={{
                          backgroundColor: isOpen ? chip.color : chip.bg,
                          color: isOpen ? '#FFFFFF' : '#231F3A',
                        }}
                        className="flex items-center gap-2 rounded-2xl border-2 border-ink shadow-toy-ink-sm px-3.5 py-2 cursor-pointer text-left"
                      >
                        <span className="font-display font-bold text-base leading-none whitespace-nowrap">
                          {chip.glyph}
                        </span>
                        {isOpen && (
                          <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            className="text-xs font-extrabold leading-tight max-w-[140px]"
                          >
                            <span className="block">{chip.label}</span>
                            <span className="font-semibold opacity-95">{chip.detail}</span>
                          </motion.span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
