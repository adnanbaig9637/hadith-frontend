export interface Topic {
  id: string;
  title: string;
  arabicTitle: string;
  icon: string;
  hadithCount: number;
  description: string;
  subtopics: string[];
}

export const topics: Topic[] = [
  {
    id: 't1',
    title: 'Iman & Belief',
    arabicTitle: 'الإيمان والعقيدة',
    icon: 'heart',
    hadithCount: 847,
    description: 'Islamic faith, belief in Allah, the prophets, and the unseen.',
    subtopics: ['Tawheed', 'Divine Attributes', 'Belief in the Unseen', 'Islamic Creed'],
  },
  {
    id: 't2',
    title: 'Worship & Prayer',
    arabicTitle: 'العبادة والصلاة',
    icon: 'hands',
    hadithCount: 1203,
    description: 'Salah, supplication, remembrance of Allah, and acts of worship.',
    subtopics: ['Salah', 'Dua', 'Dhikr', 'Ritual Purity'],
  },
  {
    id: 't3',
    title: 'Fasting & Ramadan',
    arabicTitle: 'الصيام ورمضان',
    icon: 'moon',
    hadithCount: 564,
    description: 'Guidance on fasting, the month of Ramadan, and spiritual discipline.',
    subtopics: ['Fasting Etiquette', 'Night Prayer', 'Ramadan Benefits', 'Zakat al-Fitr'],
  },
  {
    id: 't4',
    title: 'Charity & Zakat',
    arabicTitle: 'الصدقة والزكاة',
    icon: 'gift',
    hadithCount: 432,
    description: 'Obligatory and voluntary charity, zakat, and social responsibility.',
    subtopics: ['Zakat Pillar', 'Voluntary Charity', 'Recipients of Charity', 'Spiritual Rewards'],
  },
  {
    id: 't5',
    title: 'Hajj & Umrah',
    arabicTitle: 'الحج والعمرة',
    icon: 'map-pin',
    hadithCount: 389,
    description: 'The pilgrimage to the Holy Kaaba and the spiritual journey.',
    subtopics: ['Hajj Rituals', 'Umrah', 'Sacred Months', 'Ihram'],
  },
  {
    id: 't6',
    title: 'Character & Ethics',
    arabicTitle: 'الأخلاق والآداب',
    icon: 'users',
    hadithCount: 1567,
    description: 'Islamic virtues, moral conduct, and righteous behavior.',
    subtopics: ['Honesty', 'Kindness', 'Patience', 'Humility', 'Justice'],
  },
  {
    id: 't7',
    title: 'Family & Relationships',
    arabicTitle: 'الأسرة والعلاقات',
    icon: 'heart',
    hadithCount: 923,
    description: 'Rights and responsibilities in family, marriage, and kinship.',
    subtopics: ['Marriage', 'Children\'s Rights', 'Parents\' Rights', 'Marital Relations'],
  },
  {
    id: 't8',
    title: 'Social Interactions',
    arabicTitle: 'التفاعلات الاجتماعية',
    icon: 'users',
    hadithCount: 756,
    description: 'Community conduct, neighborly rights, and social etiquette.',
    subtopics: ['Neighborly Rights', 'Greetings', 'Visiting the Sick', 'Funerals'],
  },
  {
    id: 't9',
    title: 'Business & Finance',
    arabicTitle: 'العمل والمال',
    icon: 'briefcase',
    hadithCount: 634,
    description: 'Islamic principles in commerce, trade, and financial dealings.',
    subtopics: ['Contracts', 'Riba (Interest)', 'Trade Ethics', 'Honest Dealings'],
  },
  {
    id: 't10',
    title: 'Knowledge & Learning',
    arabicTitle: 'العلم والتعلم',
    icon: 'lightbulb',
    hadithCount: 812,
    description: 'Seeking knowledge, teaching, and Islamic scholarship.',
    subtopics: ['Merit of Knowledge', 'Teaching Others', 'Humility in Learning', 'Quranic Studies'],
  },
];

export const getTopicById = (id: string): Topic | undefined => {
  return topics.find((t) => t.id === id);
};
