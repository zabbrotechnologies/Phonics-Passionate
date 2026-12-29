import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, GraduationCap, ClipboardCheck, Building2 } from 'lucide-react';
import {
  DEPARTMENTS,
  FACULTY,
  ADMISSION_STEPS,
  FACILITIES,
} from '../data/academyData';

type TabKey = 'departments' | 'faculty' | 'admissions' | 'facilities';

const TABS: { key: TabKey; label: string; icon: React.ElementType; color: string }[] = [
  { key: 'departments', label: 'Departments', icon: Layers, color: '#7C5CFF' },
  { key: 'faculty', label: 'Faculty', icon: GraduationCap, color: '#FF5D5D' },
  { key: 'admissions', label: 'Admissions', icon: ClipboardCheck, color: '#18B8A4' },
  { key: 'facilities', label: 'Facilities', icon: Building2, color: '#FFB020' },
];

export function AcademyHubSection() {
  const [tab, setTab] = useState<TabKey>('departments');

  return (
    <section
      id="campus"
      className="relative py-16 md:py-24 px-5 sm:px-8 lg:px-14 md:pr-24 lg:pr-28 bg-storybook-dots overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              Inside Our <span className="text-berry">Academy</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base font-semibold text-ink-soft">
              Clean quick view of departments, faculty, admissions, and facilities.
            </p>
          </div>

          {/* Minimal Tab Switcher */}
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  style={{
                    backgroundColor: active ? t.color : '#FFFDF7',
                    color: active ? '#FFFFFF' : '#231F3A',
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 font-display font-bold text-sm cursor-pointer transition-all ${
                    active ? 'border-ink shadow-toy-ink-sm' : 'border-ink/15 hover:border-ink/50'
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={2.5} />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {tab === 'departments' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {DEPARTMENTS.map((dept) => (
                  <div
                    key={dept.id}
                    className="rounded-[28px] bg-card border-2 border-ink/15 hover:border-ink shadow-toy p-6 transition-all hover:-translate-y-1"
                  >
                    <div
                      style={{ backgroundColor: dept.color }}
                      className="w-13 h-13 rounded-2xl border-2 border-ink text-white font-display font-bold text-lg flex items-center justify-center mb-4"
                    >
                      {dept.symbol}
                    </div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-ink-soft">
                      {dept.lead}
                    </div>
                    <h3 className="font-display font-bold text-xl text-ink mt-1 leading-tight">
                      {dept.name}
                    </h3>
                    <p className="text-sm font-semibold text-ink-soft mt-2 leading-relaxed">
                      {dept.focus}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {tab === 'faculty' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {FACULTY.map((person) => (
                  <div
                    key={person.id}
                    className="rounded-[28px] bg-card border-2 border-ink/15 hover:border-ink shadow-toy p-6 transition-all hover:-translate-y-1"
                  >
                    <div
                      style={{ backgroundColor: person.color }}
                      className="w-14 h-14 rounded-2xl border-2 border-ink text-white font-display font-bold text-xl flex items-center justify-center mb-4"
                    >
                      {person.initials}
                    </div>
                    <h3 className="font-display font-bold text-xl text-ink leading-tight">
                      {person.name}
                    </h3>
                    <div className="text-xs font-extrabold uppercase tracking-wide text-ink-soft mt-1">
                      {person.role}
                    </div>
                    <p className="text-sm font-semibold text-ink mt-3 leading-snug">
                      {person.qualification}
                    </p>
                    <p className="text-xs font-bold text-ink-soft mt-2">{person.experience}</p>
                  </div>
                ))}
              </div>
            )}

            {tab === 'admissions' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {ADMISSION_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-[28px] bg-card border-2 border-ink/15 hover:border-ink shadow-toy p-6 transition-all hover:-translate-y-1"
                  >
                    <div
                      style={{ backgroundColor: s.color }}
                      className="w-12 h-12 rounded-2xl border-2 border-ink text-white font-display font-bold text-lg flex items-center justify-center mb-4"
                    >
                      {s.step}
                    </div>
                    <h3 className="font-display font-bold text-xl text-ink">{s.title}</h3>
                    <p className="text-sm font-semibold text-ink-soft mt-2 leading-relaxed">
                      {s.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {tab === 'facilities' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {FACILITIES.map((f) => (
                  <div
                    key={f.id}
                    className="rounded-[28px] bg-card border-2 border-ink/15 hover:border-ink shadow-toy p-6 transition-all hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        style={{ backgroundColor: f.color }}
                        className="w-12 h-12 rounded-2xl border-2 border-ink text-white font-display font-bold text-base flex items-center justify-center"
                      >
                        {f.symbol}
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-cream border border-ink/12 text-[11px] font-extrabold text-ink">
                        {f.status}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-ink">{f.title}</h3>
                    <p className="text-sm font-semibold text-ink-soft mt-2 leading-relaxed">
                      {f.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
