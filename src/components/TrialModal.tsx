import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, MessageCircle } from 'lucide-react';
import { ACADEMY, COURSES } from '../data/academyData';

interface TrialModalProps {
  open: boolean;
  defaultProgram?: string;
  onClose: () => void;
}

export function TrialModal({ open, defaultProgram, onClose }: TrialModalProps) {
  const [childName, setChildName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [program, setProgram] = useState(defaultProgram || COURSES[0].title);
  const [mode, setMode] = useState<'Offline (Rajakilpakkam)' | 'Live Online'>(
    'Offline (Rajakilpakkam)'
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultProgram) setProgram(defaultProgram);
  }, [defaultProgram]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const whatsappUrl = `https://wa.me/${ACADEMY.phoneDigits}?text=${encodeURIComponent(
    [
      `*Free Trial Request — Phonics Passionate*`,
      ``,
      `*Student Name:* ${childName}`,
      `*Parent Phone:* ${parentPhone}`,
      `*Course:* ${program}`,
      `*Mode:* ${mode}`,
    ].join('\n')
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!childName.trim() || !parentPhone.trim()) return;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setChildName('');
    setParentPhone('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-[100] bg-ink/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[32px] bg-card border-2 border-ink shadow-toy-lg p-6 sm:p-8 relative"
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close trial booking dialog"
              className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-cream border-2 border-ink/20 hover:border-ink flex items-center justify-center text-ink cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={2.5} />
            </button>

            {!submitted ? (
              <>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink leading-tight">
                  Book a Free Trial
                </h3>
                <p className="text-sm font-semibold text-ink-soft mt-1">
                  Send your child’s details straight to {ACADEMY.founder} on WhatsApp.
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wide text-ink mb-1">
                      Child’s Name
                    </label>
                    <input
                      type="text"
                      required
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      placeholder="e.g., Aarav"
                      className="w-full px-4 py-2.5 rounded-2xl bg-cream border-2 border-ink/18 focus:border-ink focus:outline-none font-bold text-ink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wide text-ink mb-1">
                      Parent Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={parentPhone}
                      onChange={(e) => setParentPhone(e.target.value)}
                      placeholder="e.g., +91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-2xl bg-cream border-2 border-ink/18 focus:border-ink focus:outline-none font-bold text-ink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wide text-ink mb-1">
                      Course
                    </label>
                    <select
                      value={program}
                      onChange={(e) => setProgram(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-cream border-2 border-ink/18 focus:border-ink focus:outline-none font-bold text-ink"
                    >
                      {COURSES.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {(['Offline (Rajakilpakkam)', 'Live Online'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setMode(opt)}
                        className={`px-3 py-2.5 rounded-2xl border-2 text-xs font-extrabold cursor-pointer transition-colors ${
                          mode === opt
                            ? 'bg-mint text-white border-ink shadow-toy-ink-sm'
                            : 'bg-cream text-ink border-ink/15 hover:border-ink/40'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-[#25D366] text-white font-display font-bold text-base border-2 border-ink shadow-toy-ink cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
                    Send Trial via WhatsApp
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="w-14 h-14 rounded-2xl bg-mint text-white border-2 border-ink flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-2xl text-ink">
                  Request Ready, {childName}!
                </h3>
                <p className="text-sm font-semibold text-ink-soft mt-2">
                  Your WhatsApp chat is pre-filled with {childName}’s trial details. Tap
                  below if it didn’t open automatically.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#25D366] text-white font-display font-bold text-sm border-2 border-ink shadow-toy-ink-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Confirm on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="py-2 text-sm font-extrabold text-ink-soft hover:text-ink cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
