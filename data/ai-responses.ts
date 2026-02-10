import { Hadith } from './hadiths'

export interface AIResponse {
  id: string
  query: string
  quickAnswer: string
  relevanceScore: number
  primaryHadiths: Hadith[]
  scholarlyCommentary: ScholaryComment[]
  relatedHadiths: Hadith[]
  practicalApplications: string[]
  faqs: FAQ[]
  generatedAt: Date
}

export interface ScholaryComment {
  scholar: string
  period: 'classical' | 'modern'
  text: string
  source?: string
}

export interface FAQ {
  question: string
  answer: string
  category: string
}

export const suggestedQuestions = [
  "What did Prophet Muhammad say about kindness to parents?",
  "How should Muslims treat their neighbors according to Hadith?",
  "What are the virtues of seeking knowledge in Islam?",
  "What does Islam teach about honesty in business?",
  "How should one prepare for prayer according to Hadith?",
  "What is the Islamic stance on patience during hardship?",
  "What does the Prophet teach about visiting the sick?",
  "How should Muslims respond to anger according to Hadith?",
]

export const inspirationalQuotes = [
  "The quest for knowledge is a sacred journey...",
  "Every authentic word of the Prophet guides towards wisdom...",
  "Understanding Hadith opens the doors of the heart...",
  "In scholarly pursuit, we follow the path of the righteous...",
  "The wisdom of the ancients illuminates our present...",
]

// Mock AI response example
export const mockAIResponse: AIResponse = {
  id: 'ai-resp-001',
  query: 'What did Prophet Muhammad say about kindness to parents?',
  quickAnswer: 'The Prophet emphasized that being kind to parents is a paramount duty in Islam. He placed kindness to parents as one of the greatest good deeds, second only to believing in Allah and establishing prayer. Parents have rights upon their children, and serving them with respect and compassion is a fundamental Islamic teaching.',
  relevanceScore: 98,
  primaryHadiths: [
    {
      id: 'hadith-001',
      arabicText: 'قال رسول الله صلى الله عليه وسلم: أفضل الأعمال الإيمان بالله وورسوله، ثم برّ الوالدين',
      transliteration: 'Qāla Rasūlu Allāh ṣallā Allāhu alayhi wa sallam: Afḍalu al-aʿmāl al-īmān bi-Allāh wa rasūlih, thumma birru al-wālidayn',
      translation: 'The Messenger of Allah said: The best of deeds are belief in Allah and His Messenger, then kindness to parents.',
      source: 'Sahih Muslim',
      authenticityGrade: 'Sahih (Authentic)',
      collectionId: 'muslim',
      narratorChain: ['Muslim ibn al-Hajjaj', 'Abdullah ibn Umar'],
      hadithNumber: '85',
      topic: 'Kindness to Parents',
      scholarComments: 'This hadith establishes the high status of honoring parents in Islamic ethics.',
    },
  ],
  scholarlyCommentary: [
    {
      scholar: 'Ibn al-Qayyim al-Jawziyya',
      period: 'classical',
      text: 'Kindness to parents is not merely an obligation, but a gateway to understanding the rights of all creatures. The one who honors their parents finds their heart opened to compassion.',
      source: 'Miftah Dar al-Saaadah',
    },
    {
      scholar: 'Dr. Abdullah al-Ansari',
      period: 'modern',
      text: 'In contemporary society, caring for elderly parents takes new forms. Modern scholars affirm that providing financial support, ensuring medical care, and maintaining emotional connection all fall under birr al-walidayn.',
    },
  ],
  relatedHadiths: [],
  practicalApplications: [
    'Greet your parents warmly when you meet them',
    'Never speak harshly to your parents, especially in old age',
    'Help them with household tasks and provide financial support when needed',
    'Make dua (supplication) for them regularly',
    'Seek their blessing and approval in important life decisions',
  ],
  faqs: [
    {
      question: 'What if my parents ask me to do something against Islamic teachings?',
      answer: 'You must obey Allah first. Respect and kindness remain, but disobedience to Allah cannot be justified. Handle this situation with wisdom and compassion.',
      category: 'Boundaries',
    },
  ],
  generatedAt: new Date().toISOString() as unknown as Date,
}
