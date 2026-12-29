import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { RightNavbar } from './components/RightNavbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CoursesSection } from './components/CoursesSection';
import { AcademyHubSection } from './components/AcademyHubSection';
import { SoundPlaygroundSection } from './components/SoundPlaygroundSection';
import { GallerySection } from './components/GallerySection';
import { NewsSection } from './components/NewsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { TrialModal } from './components/TrialModal';
import { ACADEMY } from './data/academyData';

export function App() {
  const [trialOpen, setTrialOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string | undefined>(undefined);

  const openTrial = (course?: string) => {
    setSelectedCourse(course);
    setTrialOpen(true);
  };

  const whatsappUrl = `https://wa.me/${ACADEMY.phoneDigits}?text=${encodeURIComponent(
    'Hello Phonics Passionate! I would like to know more about your classes.'
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-cream text-ink overflow-x-clip">
        {/* Slim Right-Side Vertical Symbol Navbar (only hovered item floats out) */}
        <RightNavbar onOpenTrial={() => openTrial()} />

        {/* Direct WhatsApp floating button (bottom-left, never overlaps right navbar) */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed left-4 bottom-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#25D366] text-white font-display font-bold text-sm border-2 border-ink shadow-toy-ink-sm hover:-translate-y-0.5 transition-transform"
        >
          <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        {/* Minimalistic Single-Page Flow */}
        <main>
          <HeroSection onOpenTrial={() => openTrial()} />
          <AboutSection />
          <CoursesSection onSelectCourse={(title) => openTrial(title)} />
          <AcademyHubSection />
          <SoundPlaygroundSection />
          <GallerySection />
          <NewsSection />
          <ReviewsSection />
        </main>

        <ContactSection />

        <TrialModal
          open={trialOpen}
          defaultProgram={selectedCourse}
          onClose={() => setTrialOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
