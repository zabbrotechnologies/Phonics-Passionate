import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { ACADEMY, COURSES } from '../data/academyData';

export function ContactSection() {
  const [studentName, setStudentName] = useState('');
  const [studentAge, setStudentAge] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [course, setCourse] = useState(COURSES[0].title);
  const [academicYear, setAcademicYear] = useState('2026–27');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const buildWhatsAppUrl = () => {
    const lines = [
      `*New Student Enquiry — Phonics Passionate*`,
      ``,
      `*Student Name:* ${studentName}`,
      `*Age / Grade:* ${studentAge}`,
      `*Parent Phone:* ${parentPhone}`,
      `*Course:* ${course}`,
      `*Academic Year:* ${academicYear}`,
      `*Message:* ${message || 'Please share batch timings and fee details.'}`,
    ];
    return `https://wa.me/${ACADEMY.phoneDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const whatsappUrl = buildWhatsAppUrl();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <footer
      id="contact"
      className="relative py-16 md:py-24 px-5 sm:px-8 lg:px-14 md:pr-24 lg:pr-28 bg-storybook-dots overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              Contact & <span className="text-coral">Enquiry</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base font-semibold text-ink-soft">
              Visit us in Rajakilpakkam, message directly on WhatsApp, or email an enquiry.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#25D366] text-white font-display font-bold text-base border-2 border-ink shadow-toy-ink-sm hover:-translate-y-0.5 transition-transform self-start md:self-auto"
          >
            <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
            Chat on WhatsApp
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Contact Info + Embedded Google Map */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-[30px] bg-card border-2 border-ink shadow-toy p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-coral text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-ink">
                  <div className="font-display text-base">Academy Address</div>
                  <p className="text-ink-soft mt-0.5 leading-relaxed">
                    {ACADEMY.addressLine1}, {ACADEMY.addressLine2}, {ACADEMY.cityLine}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t-2 border-ink/10">
                <div className="flex items-center gap-3 text-sm font-bold text-ink">
                  <Phone className="w-4 h-4 text-mint-dark shrink-0" />
                  <span>{ACADEMY.phoneDisplay}</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-ink">
                  <Mail className="w-4 h-4 text-berry shrink-0" />
                  <span className="truncate">{ACADEMY.email}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-ink/10 text-xs font-extrabold text-ink-soft">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-sunny-dark" />
                  {ACADEMY.hours}
                </span>
                <a
                  href={ACADEMY.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-coral hover:underline"
                >
                  Google Profile
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-[30px] border-2 border-ink shadow-toy overflow-hidden bg-card h-[250px]">
              <iframe
                title="Phonics Passionate Location — Sivasakthi Nagar, Rajakilpakkam, Chennai"
                src={ACADEMY.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: WhatsApp Enquiry Form */}
          <div className="lg:col-span-6 rounded-[30px] bg-card border-2 border-ink shadow-toy-lg p-6 sm:p-8">
            <h3 className="font-display font-bold text-2xl text-ink mb-1">
              Student Enquiry Form
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-ink-soft mb-5">
              Forwards all student details straight to our WhatsApp ({ACADEMY.phoneDisplay}).
            </p>

            {sent ? (
              <div className="rounded-2xl bg-[#25D366]/12 border-2 border-[#25D366] p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#1da851] mx-auto" />
                <div className="font-display font-bold text-xl text-ink">
                  WhatsApp Chat Opened
                </div>
                <p className="text-sm font-semibold text-ink-soft">
                  {studentName}’s enquiry is pre-filled and ready to send on WhatsApp. Tap
                  the button below if it didn’t open automatically.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white font-display font-bold text-sm border-2 border-ink"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Open WhatsApp Again
                  </a>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="text-sm font-extrabold text-ink-soft hover:text-ink cursor-pointer"
                  >
                    New enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wide text-ink mb-1">
                      Student Name
                    </label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="e.g., Aarav"
                      className="w-full px-4 py-2.5 rounded-2xl bg-cream border-2 border-ink/18 focus:border-ink focus:outline-none text-sm font-bold text-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wide text-ink mb-1">
                      Age / Grade
                    </label>
                    <input
                      type="text"
                      required
                      value={studentAge}
                      onChange={(e) => setStudentAge(e.target.value)}
                      placeholder="e.g., 5 yrs / UKG"
                      className="w-full px-4 py-2.5 rounded-2xl bg-cream border-2 border-ink/18 focus:border-ink focus:outline-none text-sm font-bold text-ink"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wide text-ink mb-1">
                      Parent Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={parentPhone}
                      onChange={(e) => setParentPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-2xl bg-cream border-2 border-ink/18 focus:border-ink focus:outline-none text-sm font-bold text-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wide text-ink mb-1">
                      Academic Year
                    </label>
                    <select
                      value={academicYear}
                      onChange={(e) => setAcademicYear(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-cream border-2 border-ink/18 focus:border-ink focus:outline-none text-sm font-bold text-ink"
                    >
                      <option value="2026–27">2026–27</option>
                      <option value="2027–28">2027–28</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wide text-ink mb-1">
                    Course Interested In
                  </label>
                  <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream border-2 border-ink/18 focus:border-ink focus:outline-none text-sm font-bold text-ink"
                  >
                    {COURSES.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wide text-ink mb-1">
                    Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Preferred batch timing (offline or online)..."
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream border-2 border-ink/18 focus:border-ink focus:outline-none text-sm font-bold text-ink resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#25D366] text-white font-display font-bold text-base border-2 border-ink shadow-toy-ink cursor-pointer inline-flex items-center justify-center gap-2 hover:-translate-y-0.5 transition-transform"
                >
                  <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
                  Send Enquiry via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer bar (extra bottom padding on mobile so floating buttons never overlap) */}
        <div className="mt-12 pt-6 pb-20 md:pb-0 border-t-2 border-ink/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-bold text-ink-soft text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-coral text-white font-display font-bold text-xs border-2 border-ink flex items-center justify-center">
              PP
            </span>
            <span className="font-display font-bold text-ink">{ACADEMY.name}</span>
            <span>· Rajakilpakkam, Chennai</span>
          </div>
          <div>© {new Date().getFullYear()} {ACADEMY.name}. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
