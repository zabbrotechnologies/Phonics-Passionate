export const ACADEMY = {
  name: 'Phonics Passionate',
  tagline: 'Where Little Sounds Become Big Stories',
  founder: 'Ms. N. Sangeetha',
  qualification: 'M.Tech (CSE) · Certified Phonics Educator',
  experienceYears: '14+',
  awardTitle: 'KG Awards Winner',
  awardDetail:
    'Outstanding Educator in Phonics, Skill Development & Vedic Maths Training',
  rating: '5.0',
  reviewCount: '240+',
  phoneDisplay: '095660 15982',
  phoneDigits: '919566015982',
  email: 'admin@phonicspassionate.com', // Update with official admin email
  hours: 'Mon – Sat · 9:30 AM – 7:00 PM',
  addressLine1: 'Elegant Apartment, Flat No. S2, Plot No. 59 & 60',
  addressLine2: 'Nearby Hansa Garden, Sivasakthi Nagar',
  cityLine: 'Rajakilpakkam, Chennai – 600073, Tamil Nadu',
  googleProfileUrl: 'https://share.google/KjsXkI7I9pqHUTvxT',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Sivasakthi+Nagar+Rajakilpakkam+Chennai+600073&output=embed',
  modes: 'Offline (Rajakilpakkam) & Live Online',
};

export interface NavItem {
  id: string;
  label: string;
  shortHint: string;
  color: string;
  bgSoft: string;
  icon:
    | 'home'
    | 'info'
    | 'book'
    | 'layers'
    | 'volume'
    | 'image'
    | 'megaphone'
    | 'mail';
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'hero',
    label: 'Home',
    shortHint: 'Overview',
    color: '#FF5D5D',
    bgSoft: '#FFE8E8',
    icon: 'home',
  },
  {
    id: 'about',
    label: 'About Us',
    shortHint: 'History · Vision',
    color: '#FFB020',
    bgSoft: '#FFF3D6',
    icon: 'info',
  },
  {
    id: 'courses',
    label: 'Courses',
    shortHint: 'Year availability',
    color: '#18B8A4',
    bgSoft: '#DDF8F4',
    icon: 'book',
  },
  {
    id: 'campus',
    label: 'Academy',
    shortHint: 'Dept · Faculty',
    color: '#7C5CFF',
    bgSoft: '#ECE7FF',
    icon: 'layers',
  },
  {
    id: 'playground',
    label: 'Sound Pop',
    shortHint: 'Listen & play',
    color: '#3B8BFF',
    bgSoft: '#E3EFFF',
    icon: 'volume',
  },
  {
    id: 'gallery',
    label: 'Gallery',
    shortHint: 'Campus photos',
    color: '#FF6FB5',
    bgSoft: '#FFE8F4',
    icon: 'image',
  },
  {
    id: 'news',
    label: 'News',
    shortHint: 'Announcements',
    color: '#FFB020',
    bgSoft: '#FFF3D6',
    icon: 'megaphone',
  },
  {
    id: 'contact',
    label: 'Contact',
    shortHint: 'Map & Enquiry',
    color: '#FF5D5D',
    bgSoft: '#FFE8E8',
    icon: 'mail',
  },
];

export interface AboutSymbol {
  id: 'history' | 'vision' | 'mission';
  symbol: string;
  label: string;
  title: string;
  summary: string;
  points: string[];
  color: string;
  darkColor: string;
  bgSoft: string;
}

export const ABOUT_SYMBOLS: AboutSymbol[] = [
  {
    id: 'history',
    symbol: '14+',
    label: 'History',
    title: 'Our Story Since 2012',
    summary:
      'Started with a small neighborhood batch in Rajakilpakkam, Phonics Passionate has grown into a trusted 5.0-rated learning hub guiding hundreds of young readers across Chennai and online.',
    points: ['Founded by Ms. N. Sangeetha', 'KG Awards recognition', '240+ happy parent reviews'],
    color: '#FF5D5D',
    darkColor: '#D63D3D',
    bgSoft: '#FFF1F1',
  },
  {
    id: 'vision',
    symbol: '01',
    label: 'Vision',
    title: 'Our Vision',
    summary:
      'To raise curious, confident, and articulate young learners who genuinely love reading, speaking, and solving problems without fear or rote pressure.',
    points: ['Joyful lifelong literacy', 'Fearless communication', 'Strong foundational math'],
    color: '#18B8A4',
    darkColor: '#0E8C7C',
    bgSoft: '#E6FAF7',
  },
  {
    id: 'mission',
    symbol: 'Go',
    label: 'Mission',
    title: 'Our Mission',
    summary:
      'To deliver structured, multi-sensory lessons in tiny caring batches — giving every child individual attention, clear milestones, and proud completion certification.',
    points: ['Small 1:6 batch attention', 'Regular parent updates', 'Offline & live online access'],
    color: '#7C5CFF',
    darkColor: '#5636D6',
    bgSoft: '#F1EDFF',
  },
];

export interface FeatureSymbol {
  id: string;
  symbolText: string;
  icon: 'music' | 'users' | 'globe' | 'trophy' | 'heart' | 'badge';
  shortLabel: string;
  title: string;
  description: string;
  highlight: string;
  bullets: string[];
  color: string;
  darkColor: string;
  bgSoft: string;
}

export const FEATURE_SYMBOLS: FeatureSymbol[] = [
  {
    id: 'multisensory',
    symbolText: 'Aa',
    icon: 'music',
    shortLabel: 'Sound Play',
    title: 'Multi-Sensory Phonics',
    description:
      'Kids hear, see, trace, and act out every letter sound through songs, stories, and hands-on games — so reading clicks naturally.',
    highlight: 'No rote learning',
    bullets: ['Action & rhyme blending', 'Visual flashcards & stories', 'Spelling made playful'],
    color: '#FF5D5D',
    darkColor: '#D93B3B',
    bgSoft: '#FFF0F0',
  },
  {
    id: 'small-batch',
    symbolText: '1:6',
    icon: 'users',
    shortLabel: 'Tiny Batches',
    title: 'Small, Caring Batches',
    description:
      'Offline and online groups stay delightfully small so every child gets warm eye contact, patience, and plenty of speaking turns.',
    highlight: 'Individual attention',
    bullets: ['Confidence for shy readers', 'Paced to each child', 'Regular check-in updates'],
    color: '#18B8A4',
    darkColor: '#0E8E7E',
    bgSoft: '#E6FAF7',
  },
  {
    id: 'hybrid',
    symbolText: 'Hi!',
    icon: 'globe',
    shortLabel: 'Live & Class',
    title: 'Online & Offline Flexibility',
    description:
      'Join us right in Rajakilpakkam near Hansa Garden, or hop into live interactive online classes from the comfort of home.',
    highlight: 'Learn anywhere',
    bullets: ['Cozy Chennai classroom', 'Live engaging video sessions', 'Structured syllabus'],
    color: '#3B8BFF',
    darkColor: '#1E64CC',
    bgSoft: '#EAF3FF',
  },
  {
    id: 'evaluations',
    symbolText: 'A+',
    icon: 'trophy',
    shortLabel: 'Milestones',
    title: 'Regular Happy Milestones',
    description:
      'Gentle evaluations celebrate every new blend, sentence, and math trick so parents clearly see real growth week after week.',
    highlight: 'Visible progress',
    bullets: ['Fun mini reading checks', 'Parent feedback loops', 'Confidence celebrations'],
    color: '#FFB020',
    darkColor: '#C98200',
    bgSoft: '#FFF7E0',
  },
  {
    id: 'experience',
    symbolText: '14+',
    icon: 'heart',
    shortLabel: '14+ Years',
    title: 'Award-Winning Guidance',
    description:
      'Led by Ms. N. Sangeetha with 14+ years of teaching and KG Awards recognition in phonics, skill development & Vedic maths.',
    highlight: '240+ families',
    bullets: ['M.Tech (CSE) educator', 'Certified phonics specialist', 'Warm kid-first patience'],
    color: '#7C5CFF',
    darkColor: '#5636D6',
    bgSoft: '#F1EDFF',
  },
  {
    id: 'certificate',
    symbolText: 'OK',
    icon: 'badge',
    shortLabel: 'Certified',
    title: 'Completion Certification',
    description:
      'Every young graduate earns a proud Phonics Passionate certificate celebrating reading fluency, speaking, and problem-solving.',
    highlight: 'Proud milestone',
    bullets: ['Phonics level certificates', 'Spoken English readiness', 'Keepsake achievement'],
    color: '#FF6FB5',
    darkColor: '#CE4588',
    bgSoft: '#FFF0F7',
  },
];

export interface CourseItem {
  id: string;
  symbol: string;
  icon: 'book-open' | 'message' | 'puzzle' | 'calculator';
  title: string;
  academicYears: string[];
  eligibility: string;
  duration: string;
  modeTag: string;
  tagline: string;
  description: string;
  highlights: string[];
  color: string;
  darkColor: string;
  bgSoft: string;
}

export const COURSES: CourseItem[] = [
  {
    id: 'phonics',
    symbol: 'Abc',
    icon: 'book-open',
    title: 'Phonics Foundations',
    academicYears: ['2026–27 Open', '2027–28 Pre-Enroll'],
    eligibility: 'Ages 3.5 – 8 yrs (Pre-KG to Grade 3)',
    duration: '6 – 9 Months · 2 or 3 days/week',
    modeTag: 'Offline & Online',
    tagline: 'From first letter sounds to fearless storybook reading.',
    description:
      'A joyful, structured multi-sensory phonics journey covering letter-sound mastery, blending, decoding tricky words, spelling rules, and expressive pronunciation.',
    highlights: [
      'Letter-sound recognition & blending',
      'Reading fluency & spelling confidence',
      'Clear pronunciation & dictation fun',
      'Stories, songs & activity sheets',
    ],
    color: '#FF5D5D',
    darkColor: '#D63D3D',
    bgSoft: '#FFF1F1',
  },
  {
    id: 'english',
    symbol: 'Hey!',
    icon: 'message',
    title: 'English Conversation & Grammar',
    academicYears: ['2026–27 Open', '2027–28 Open'],
    eligibility: 'Ages 5 – 12 yrs (UKG to Grade 6)',
    duration: '4 – 6 Months per level',
    modeTag: 'Offline & Online',
    tagline: 'Speak smoothly, frame clear sentences, shine on stage.',
    description:
      'Interactive speaking games and crystal-clear grammar fundamentals that help children express ideas naturally in school, conversations, and storytelling.',
    highlights: [
      'Everyday spoken English fluency',
      'Sentence framing & grammar clarity',
      'Vocabulary building through play',
      'Presentation & speaking confidence',
    ],
    color: '#18B8A4',
    darkColor: '#0E8C7C',
    bgSoft: '#E6FAF7',
  },
  {
    id: 'skills',
    symbol: 'IQ',
    icon: 'puzzle',
    title: 'Skill Development',
    academicYears: ['2026–27 Open', 'Summer Camp 2027'],
    eligibility: 'Ages 4 – 10 yrs',
    duration: '3 – 6 Months · Flexible batches',
    modeTag: 'Interactive Batches',
    tagline: 'Curiosity, focus, creativity, and independent habits.',
    description:
      'Creative early-childhood activities designed to strengthen listening, memory, logical thinking, and classroom confidence alongside core academics.',
    highlights: [
      'Active listening & focus games',
      'Creative expression & storytelling',
      'Independent thinking steps',
      'Personalized encouragement',
    ],
    color: '#FFB020',
    darkColor: '#C48000',
    bgSoft: '#FFF7E0',
  },
  {
    id: 'vedic',
    symbol: '123',
    icon: 'calculator',
    title: 'Vedic Maths Training',
    academicYears: ['2026–27 Open', '2027–28 Open'],
    eligibility: 'Ages 7 – 14 yrs (Grade 2 to Grade 9)',
    duration: '6 Months · Level 1 & Level 2',
    modeTag: 'Offline & Online',
    tagline: 'Turn tricky calculations into lightning-fast mental tricks.',
    description:
      'Fun, pattern-based Vedic Maths techniques that boost analytical thinking, number confidence, calculation speed, and a genuine love for maths.',
    highlights: [
      'Smart mental calculation shortcuts',
      'Sharper analytical & logical skills',
      'Faster, calmer exam readiness',
      'Hands-on puzzle practice',
    ],
    color: '#7C5CFF',
    darkColor: '#5636D6',
    bgSoft: '#F1EDFF',
  },
  {
    id: 'cuemath',
    symbol: 'Cue',
    icon: 'calculator',
    title: 'Cue Maths',
    academicYears: ['2026–27 Open', '2027–28 Open'],
    eligibility: 'Ages 6 – 15 yrs (Grade 1 to Grade 10)',
    duration: 'Ongoing · 2 – 3 sessions/week',
    modeTag: 'Offline & Online',
    tagline: 'Think visually, understand deeply, solve with confidence.',
    description:
      'Concept-first maths learning powered by visual reasoning, puzzles, and interactive problem solving — building strong fundamentals beyond memorising formulas.',
    highlights: [
      'Visual concept-based understanding',
      'Logical puzzles & critical thinking',
      'School syllabus & Olympiad support',
      'Personalized pace & practice',
    ],
    color: '#3B8BFF',
    darkColor: '#1E64CC',
    bgSoft: '#EAF3FF',
  },
];

export interface DepartmentItem {
  id: string;
  symbol: string;
  name: string;
  lead: string;
  focus: string;
  color: string;
}

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'dept-literacy',
    symbol: 'Aa',
    name: 'Early Literacy & Phonics',
    lead: 'Foundation Wing',
    focus: '42 core letter sounds, digraphs, blending, decoding, and independent early reading.',
    color: '#FF5D5D',
  },
  {
    id: 'dept-comm',
    symbol: 'Hi',
    name: 'Communication & Grammar',
    lead: 'Language Wing',
    focus: 'Spoken fluency, structured sentence framing, storytelling, and stage readiness.',
    color: '#18B8A4',
  },
  {
    id: 'dept-skills',
    symbol: 'EX',
    name: 'Skill Development',
    lead: 'Holistic Wing',
    focus: 'Focus drills, memory boosters, handwriting habits, and creative confidence labs.',
    color: '#FFB020',
  },
  {
    id: 'dept-maths',
    symbol: '123',
    name: 'Vedic Mathematics',
    lead: 'Numeracy Wing',
    focus: 'Mental math sutras, rapid multiplication, logical puzzles, and exam speed.',
    color: '#7C5CFF',
  },
];

export interface FacultyMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  qualification: string;
  experience: string;
  color: string;
}

export const FACULTY: FacultyMember[] = [
  {
    id: 'f1',
    initials: 'NS',
    name: 'Ms. N. Sangeetha',
    role: 'Founder & Lead Educator',
    qualification: 'M.Tech (CSE) · Certified Phonics & Vedic Maths Trainer',
    experience: '14+ yrs experience · KG Awards Winner',
    color: '#7C5CFF',
  },
  {
    id: 'f2',
    initials: 'PL',
    name: 'Phonics Mentor',
    role: 'Early Reading Specialist',
    qualification: 'Early Childhood Educator · Multi-sensory Trainer',
    experience: 'Small-batch reading & sound practice',
    color: '#FF5D5D',
  },
  {
    id: 'f3',
    initials: 'SE',
    name: 'Spoken English Faculty',
    role: 'Communication & Grammar Mentor',
    qualification: 'English Fluency & Activity Facilitator',
    experience: 'Storytelling, grammar & stage games',
    color: '#18B8A4',
  },
  {
    id: 'f4',
    initials: 'VM',
    name: 'Vedic Maths Faculty',
    role: 'Mental Arithmetic Trainer',
    qualification: 'Certified Vedic Maths Instructor',
    experience: 'Speed tricks & Olympiad readiness',
    color: '#FFB020',
  },
];

export interface AdmissionStep {
  step: string;
  title: string;
  detail: string;
  color: string;
}

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    step: '01',
    title: 'Send Enquiry',
    detail: 'Fill the quick form or tap WhatsApp with your child’s age and preferred course.',
    color: '#FF5D5D',
  },
  {
    step: '02',
    title: 'Free Trial Class',
    detail: 'Attend a friendly 30-minute intro session (offline in Chennai or live online).',
    color: '#FFB020',
  },
  {
    step: '03',
    title: 'Level Check',
    detail: 'A gentle, smile-filled check helps us place your child in the right batch size.',
    color: '#18B8A4',
  },
  {
    step: '04',
    title: 'Enroll & Begin',
    detail: 'Bring one passport photo & basic student details. Welcome to class!',
    color: '#7C5CFF',
  },
];

export interface FacilityItem {
  id: string;
  symbol: string;
  title: string;
  status: string;
  detail: string;
  color: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'lib',
    symbol: 'Bk',
    title: 'Reading Library',
    status: 'Available',
    detail: 'Curated phonics storybooks, sight-word decks, and graded readers for every level.',
    color: '#FF5D5D',
  },
  {
    id: 'lab',
    symbol: 'Lb',
    title: 'Activity & Audio Lab',
    status: 'Available',
    detail: 'Hands-on flashcard stations, tracing boards, and interactive audio-visual aids.',
    color: '#3B8BFF',
  },
  {
    id: 'play',
    symbol: 'Gm',
    title: 'Movement & Games',
    status: 'Indoor Zone',
    detail: 'Safe indoor learning games and action-based phonics play (day academy format).',
    color: '#18B8A4',
  },
  {
    id: 'hostel',
    symbol: 'Dy',
    title: 'Day Academy / Hostel',
    status: 'Day Classes Only',
    detail: 'No residential hostel — safe supervised day batches plus live online home access.',
    color: '#FFB020',
  },
];

export interface GalleryItem {
  id: string;
  category: 'Classroom' | 'Events' | 'Activities';
  title: string;
  subtitle: string;
  glyph: string;
  image?: string;
  imagePosition?: string;
  bgFrom: string;
  bgTo: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    category: 'Classroom',
    title: 'Cozy Phonics Circle',
    subtitle: 'Small-batch story reading at Rajakilpakkam',
    glyph: 'Aa',
    image: '/images/phonics-circle.jpg',
    imagePosition: 'center',
    bgFrom: '#FF5D5D',
    bgTo: '#FF8A65',
  },
  {
    id: 'g2',
    category: 'Events',
    title: 'KG Awards Honour',
    subtitle: 'Outstanding Educator recognition ceremony',
    glyph: 'KG',
    image: '/images/kg-awards.jpg',
    imagePosition: 'center top',
    bgFrom: '#7C5CFF',
    bgTo: '#A78BFA',
  },
  {
    id: 'g3',
    category: 'Activities',
    title: 'Sound Blending Games',
    subtitle: 'Hands-on wooden letter tiles & rhymes',
    glyph: 'Abc',
    image: '/images/sound-blending.jpg',
    imagePosition: 'center',
    bgFrom: '#18B8A4',
    bgTo: '#4DD0C1',
  },
  {
    id: 'g4',
    category: 'Classroom',
    title: 'Vedic Maths Challenge',
    subtitle: 'Fun mental calculation rounds for kids',
    glyph: '123',
    image: '/images/vedic-maths.jpg',
    imagePosition: 'center',
    bgFrom: '#3B8BFF',
    bgTo: '#60A5FA',
  },
  {
    id: 'g5',
    category: 'Events',
    title: 'Certificate Day',
    subtitle: 'Celebrating proud young graduates',
    glyph: 'OK',
    image: '/images/certificate-day.jpg',
    imagePosition: 'center top',
    bgFrom: '#FFB020',
    bgTo: '#FCD34D',
  },
  {
    id: 'g6',
    category: 'Activities',
    title: 'Storytelling Corner',
    subtitle: 'Building confident spoken English on stage',
    glyph: 'Hi!',
    image: '/images/storytelling-corner.jpg',
    imagePosition: 'center top',
    bgFrom: '#FF6FB5',
    bgTo: '#F472B6',
  },
];

export interface NewsItem {
  id: string;
  date: string;
  tag: string;
  title: string;
  summary: string;
  color: string;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'n1',
    date: 'Academic Year 2026–27',
    tag: 'Admissions',
    title: 'New Phonics & Spoken English Batches Open',
    summary:
      'Weekday evening and weekend morning slots are open for both offline Rajakilpakkam and live online batches.',
    color: '#FF5D5D',
  },
  {
    id: 'n2',
    date: 'Upcoming Event',
    tag: 'Workshop',
    title: 'Free Parent Intro: Helping Kids Read Early',
    summary:
      'Learn simple home reading habits and preview our multi-sensory phonics toolkit with Ms. N. Sangeetha.',
    color: '#18B8A4',
  },
  {
    id: 'n3',
    date: 'Achievement',
    tag: 'Award',
    title: 'KG Awards Recognition & 240+ 5-Star Reviews',
    summary:
      'Thank you to every parent family for trusting Phonics Passionate with your child’s early learning journey.',
    color: '#7C5CFF',
  },
];

export interface SoundTile {
  letter: string;
  soundCue: string;
  word: string;
  emoji: string;
  sentence: string;
  color: string;
  darkColor: string;
}

export const SOUND_TILES: SoundTile[] = [
  {
    letter: 'S',
    soundCue: '/s/',
    word: 'Sun',
    emoji: '☀️',
    sentence: 'S is for Sun. Look at the bright smiling sun.',
    color: '#FFB020',
    darkColor: '#C48000',
  },
  {
    letter: 'A',
    soundCue: '/æ/',
    word: 'Apple',
    emoji: '🍎',
    sentence: 'A is for Apple. A sweet crunchy red apple.',
    color: '#FF5D5D',
    darkColor: '#D63D3D',
  },
  {
    letter: 'T',
    soundCue: '/t/',
    word: 'Tiger',
    emoji: '🐯',
    sentence: 'T is for Tiger. A brave friendly little tiger.',
    color: '#18B8A4',
    darkColor: '#0E8C7C',
  },
  {
    letter: 'P',
    soundCue: '/p/',
    word: 'Popcorn',
    emoji: '🍿',
    sentence: 'P is for Popcorn. Warm yummy movie popcorn.',
    color: '#7C5CFF',
    darkColor: '#5636D6',
  },
  {
    letter: 'I',
    soundCue: '/ɪ/',
    word: 'Igloo',
    emoji: '🧊',
    sentence: 'I is for Igloo. A cozy little snow igloo.',
    color: '#3B8BFF',
    darkColor: '#1E64CC',
  },
  {
    letter: 'N',
    soundCue: '/n/',
    word: 'Nest',
    emoji: '🪺',
    sentence: 'N is for Nest. A soft warm bird nest.',
    color: '#FF6FB5',
    darkColor: '#CE4588',
  },
];

export interface ParentReview {
  id: string;
  quote: string;
  parentLabel: string;
  focusTag: string;
  color: string;
}

export const PARENT_REVIEWS: ParentReview[] = [
  {
    id: 'r1',
    quote:
      'Interactive phonics sessions helped my child recognize letter sounds quickly and start reading unfamiliar words with genuine confidence.',
    parentLabel: 'Happy Parent · Phonics Program',
    focusTag: 'Reading Fluency',
    color: '#FF5D5D',
  },
  {
    id: 'r2',
    quote:
      'Small batch sizes and patient, personalized attention make every class feel safe and cheerful — even shy learners open up and speak clearly.',
    parentLabel: 'Parent Review · Spoken English',
    focusTag: 'Small Batches',
    color: '#18B8A4',
  },
  {
    id: 'r3',
    quote:
      'Structured lessons, regular evaluations, and fun Vedic Maths techniques turned learning into something our kids genuinely look forward to.',
    parentLabel: 'Parent Review · Vedic Maths & Skills',
    focusTag: 'Structured Growth',
    color: '#7C5CFF',
  },
];
