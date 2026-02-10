export interface LearningPath {
  id: string;
  title: string;
  description: string;
  hadiths: string[];
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface VideoLecture {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  topic: string;
  videoUrl: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  arabicTerm: string;
  definition: string;
  category: string;
}

export const learningPaths: LearningPath[] = [
  {
    id: 'path1',
    title: 'Hadith Fundamentals',
    description: 'Learn the basics of hadith sciences, authentication, and interpretation.',
    hadiths: ['h1', 'h2', 'h3'],
    duration: '4 weeks',
    difficulty: 'beginner',
  },
  {
    id: 'path2',
    title: 'Islamic Ethics & Character',
    description: 'Explore hadiths and teachings on Islamic morality and personal development.',
    hadiths: ['h1', 'h4', 'h5'],
    duration: '6 weeks',
    difficulty: 'intermediate',
  },
  {
    id: 'path3',
    title: 'Advanced Hadith Sciences',
    description: 'Deep dive into hadith authentication methodologies and scholarly analysis.',
    hadiths: ['h2', 'h3', 'h6'],
    duration: '8 weeks',
    difficulty: 'advanced',
  },
];

export const videoLectures: VideoLecture[] = [
  {
    id: 'v1',
    title: 'Understanding Hadith Sciences',
    instructor: 'Dr. Ahmed Al-Aziz',
    duration: '45 minutes',
    topic: 'Hadith Sciences',
    videoUrl: '#',
  },
  {
    id: 'v2',
    title: 'Islamic Ethics and Virtues',
    instructor: 'Dr. Fatima Al-Rashid',
    duration: '52 minutes',
    topic: 'Islamic Ethics',
    videoUrl: '#',
  },
  {
    id: 'v3',
    title: 'The Chain of Narration (Isnad)',
    instructor: 'Prof. Hassan Al-Kareem',
    duration: '38 minutes',
    topic: 'Hadith Sciences',
    videoUrl: '#',
  },
];

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'g1',
    term: 'Hadith',
    arabicTerm: 'حديث',
    definition: 'A report of the sayings, doings, or approvals of Prophet Muhammad (PBUH).',
    category: 'General',
  },
  {
    id: 'g2',
    term: 'Sahih',
    arabicTerm: 'صحيح',
    definition: 'Authentic; a hadith with a strong and unbroken chain of narration.',
    category: 'Authentication',
  },
  {
    id: 'g3',
    term: 'Isnad',
    arabicTerm: 'إسناد',
    definition: 'The chain of narrators in a hadith, vital for authentication.',
    category: 'Hadith Sciences',
  },
  {
    id: 'g4',
    term: 'Sahabah',
    arabicTerm: 'صحابة',
    definition: 'The Companions of Prophet Muhammad who transmitted his teachings.',
    category: 'Islamic History',
  },
  {
    id: 'g5',
    term: 'Dain',
    arabicTerm: 'ضعيف',
    definition: 'Weak; a hadith with defects in its chain or narrators.',
    category: 'Authentication',
  },
  {
    id: 'g6',
    term: 'Hasan',
    arabicTerm: 'حسن',
    definition: 'Good; a hadith that is acceptable but not as strong as Sahih.',
    category: 'Authentication',
  },
];
