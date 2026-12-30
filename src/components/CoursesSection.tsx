import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  MessageCircle,
  Puzzle,
  Calculator,
  ArrowRight,
  CheckCircle2,
  Clock,
  Users,
} from 'lucide-react';
import { COURSES, type CourseItem } from '../data/academyData';

const iconMap: Record<CourseItem['icon'], React.ElementType> = {
  'book-open': BookOpen,
  message: MessageCircle,
  puzzle: Puzzle,
  calculator: Calculator,
};

interface CoursesSectionProps {
  onSelectCourse: (courseTitle: string) => void;
}

export function CoursesSection({ onSelectCourse }: CoursesSectionProps) {
  const [activeId, setActiveId] = useState<string>(COURSES[0].id);

  return (
    <section
      id="courses"
      className="relative py-16 md:py-24 px-5 sm:px-8 lg:px-14 md:pr-24 lg:pr-28 bg-storybook-dots overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              Courses & <span className="text-mint">Year</span> Availability
            </h2>
          </div>
          <p className="text-sm font-bold text-ink-soft max-w-xs">
            Hover a course symbol to see eligibility, duration, and batch status.
          </p>
        </div>

        {/* DESKTOP: Horizontal Hover-Expanding Symbol Spines (auto-height, zero clipping!) */}
        <div className="hidden lg:flex gap-3 xl:gap-4 min-h-[470px] items-stretch">
          {COURSES.map((course) => {
            const Icon = iconMap[course.icon];
            const isActive = activeId === course.id;

            return (
              <motion.div
                key={course.id}
                layout
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setActiveId(course.id);
                }}
                onClick={() => setActiveId(course.id)}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                style={{
                  flex: isActive ? 4.2 : 0.72,
                  backgroundColor: isActive ? course.bgSoft : course.color,
                }}
                className={`relative rounded-[30px] border-2 border-ink overflow-hidden cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-sunny flex flex-col min-w-0 ${
                  isActive ? 'shadow-toy-lg' : 'shadow-toy'
                }`}
              >
                {!isActive ? (
                  <div className="w-full flex-1 flex flex-col items-center justify-between py-6 px-2 text-white min-h-[470px]">
                    <div className="w-12 h-12 xl:w-14 xl:h-14 rounded-2xl bg-white/22 border-2 border-white/50 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 xl:w-7 xl:h-7" strokeWidth={2.4} />
                    </div>
                    <div className="font-display font-bold text-xl xl:text-2xl tracking-wide rotate-[-90deg] whitespace-nowrap">
                      {course.symbol}
                    </div>
                    <span className="text-[10px] xl:text-[11px] font-extrabold uppercase tracking-wider bg-black/15 px-2.5 py-1 rounded-full">
                      Open
                    </span>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="w-full flex-1 p-6 xl:p-7 flex flex-col justify-between gap-5 relative min-w-0"
                    >
                      <div className="min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div
                              style={{
                                backgroundColor: course.color,
                                boxShadow: `0 5px 0 0 ${course.darkColor}`,
                              }}
                              className="w-14 h-14 xl:w-16 xl:h-16 rounded-2xl border-2 border-ink text-white flex flex-col items-center justify-center shrink-0"
                            >
                              <Icon className="w-6 h-6" strokeWidth={2.4} />
                              <span className="font-display font-bold text-[10px] leading-none mt-0.5">
                                {course.symbol}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                {course.academicYears.map((yr) => (
                                  <span
                                    key={yr}
                                    style={{ backgroundColor: course.color }}
                                    className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-white whitespace-nowrap"
                                  >
                                    {yr}
                                  </span>
                                ))}
                              </div>
                              <h3 className="font-display font-bold text-2xl xl:text-[1.85rem] text-ink leading-tight break-words">
                                {course.title}
                              </h3>
                            </div>
                          </div>
                        </div>

                        {/* Eligibility & Duration pills */}
                        <div className="flex flex-wrap gap-2 mb-3.5">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-ink/15 text-xs font-extrabold text-ink">
                            <Users className="w-3.5 h-3.5 shrink-0" style={{ color: course.darkColor }} />
                            {course.eligibility}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-ink/15 text-xs font-extrabold text-ink">
                            <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: course.darkColor }} />
                            {course.duration}
                          </span>
                        </div>

                        <p className="text-sm font-semibold text-ink-soft leading-relaxed max-w-xl">
                          {course.description}
                        </p>

                        <div className="mt-4 grid grid-cols-1 xl:grid-cols-2 gap-2">
                          {course.highlights.map((h) => (
                            <div
                              key={h}
                              className="flex items-center gap-2 bg-white/95 border border-ink/12 rounded-xl px-3 py-2 text-xs xl:text-sm font-extrabold text-ink"
                            >
                              <CheckCircle2
                                className="w-4 h-4 shrink-0"
                                style={{ color: course.darkColor }}
                                strokeWidth={2.5}
                              />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-ink/10 mt-auto">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                          {course.modeTag} · Certificate Included
                        </span>
                        <motion.button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectCourse(course.title);
                          }}
                          whileHover={{ scale: 1.04, y: -2 }}
                          whileTap={{ scale: 0.96 }}
                          style={{ backgroundColor: course.color }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white font-display font-bold text-sm border-2 border-ink shadow-toy-ink-sm cursor-pointer shrink-0"
                        >
                          Enquire Now
                          <ArrowRight className="w-4 h-4" strokeWidth={2.6} />
                        </motion.button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* MOBILE & TABLET */}
        <div className="lg:hidden flex flex-col gap-3.5">
          {COURSES.map((course) => {
            const Icon = iconMap[course.icon];
            const isActive = activeId === course.id;
            return (
              <div
                key={course.id}
                onClick={() => setActiveId(course.id)}
                style={{ backgroundColor: isActive ? course.bgSoft : '#FFFDF7' }}
                className="rounded-[26px] border-2 border-ink shadow-toy overflow-hidden cursor-pointer"
              >
                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      style={{ backgroundColor: course.color }}
                      className="w-12 h-12 rounded-2xl border-2 border-ink text-white flex items-center justify-center shrink-0"
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-extrabold text-ink-soft uppercase">
                        {course.academicYears.join(' · ')}
                      </div>
                      <h3 className="font-display font-bold text-lg text-ink leading-tight">
                        {course.title}
                      </h3>
                    </div>
                  </div>
                  <span
                    style={{ backgroundColor: course.color }}
                    className="w-8 h-8 rounded-full text-white flex items-center justify-center font-display font-bold shrink-0"
                  >
                    {isActive ? '−' : '+'}
                  </span>
                </div>

                {isActive && (
                  <div className="px-4 pb-4 space-y-3">
                    <div className="flex flex-wrap gap-2 text-xs font-extrabold text-ink">
                      <span className="px-2.5 py-1 rounded-xl bg-white border border-ink/12">
                        {course.eligibility}
                      </span>
                      <span className="px-2.5 py-1 rounded-xl bg-white border border-ink/12">
                        {course.duration}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-ink-soft">{course.description}</p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCourse(course.title);
                      }}
                      style={{ backgroundColor: course.color }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white font-display font-bold text-sm border-2 border-ink shadow-toy-ink-sm cursor-pointer"
                    >
                      Enquire Now
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
