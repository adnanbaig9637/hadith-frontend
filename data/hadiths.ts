export interface Hadith {
  id: string;
  arabicText: string;
  transliteration: string;
  translation: string;
  source: string;
  collection: string;
  authenticity: 'sahih' | 'hasan' | 'daif';
  reference: string;
  topic: string;
  narrator: string;
  chainOfNarration: string[];
  scholarComments: {
    scholar: string;
    comment: string;
  }[];
  relatedHadiths: string[];
}

export const hadiths: Hadith[] = [
  {
    id: 'h1',
    arabicText: 'إن الرفق لم يكن في شيء إلا زانه، ولا نزع من شيء إلا شانه',
    transliteration: 'Inna al-rifq lam yakun fi shay\'in illa zaanahu, wa la nuzida min shay\'in illa shaanahu',
    translation: 'Gentleness is not found in anything except that it beautifies it, and it is not removed from anything except that it makes it ugly.',
    source: 'Sahih Muslim',
    collection: 'Muslim',
    authenticity: 'sahih',
    reference: 'Muslim 2594',
    topic: 'Character & Ethics',
    narrator: 'Aisha',
    chainOfNarration: ['Aisha', 'the Mother of the Believers', 'Prophet Muhammad (PBUH)'],
    scholarComments: [
      {
        scholar: 'An-Nawawi',
        comment: 'This hadith emphasizes the universal benefit of gentle approach in all dealings and interactions.',
      },
    ],
    relatedHadiths: ['h2', 'h5'],
  },
  {
    id: 'h2',
    arabicText: 'من يرحم لا يرحم إلا الرحماء',
    transliteration: 'Man yarham la yarham illa ar-rahmaa',
    translation: 'He who is merciful will be shown mercy by Allah, so be merciful to those on earth.',
    source: 'Sunan At-Tirmidhi',
    collection: 'At-Tirmidhi',
    authenticity: 'hasan',
    reference: 'At-Tirmidhi 1924',
    topic: 'Character & Ethics',
    narrator: 'Abdullah ibn Amr',
    chainOfNarration: ['Abdullah ibn Amr', 'The Companion', 'Prophet Muhammad (PBUH)'],
    scholarComments: [
      {
        scholar: 'At-Tirmidhi',
        comment: 'A beautiful hadith that encourages mercy as a fundamental Islamic value.',
      },
    ],
    relatedHadiths: ['h1', 'h3'],
  },
  {
    id: 'h3',
    arabicText: 'خير الناس أنفعهم للناس',
    transliteration: 'Khayrul-nas anfauhum lin-nas',
    translation: 'The best of people are those who are most beneficial to others.',
    source: 'Sunan Ibn Majah',
    collection: 'Ibn Majah',
    authenticity: 'hasan',
    reference: 'Ibn Majah 4106',
    topic: 'Character & Ethics',
    narrator: 'Abu Darda',
    chainOfNarration: ['Abu Darda', 'The Companion', 'Prophet Muhammad (PBUH)'],
    scholarComments: [
      {
        scholar: 'Al-Albani',
        comment: 'An important principle in Islamic ethics about social responsibility.',
      },
    ],
    relatedHadiths: ['h2', 'h4'],
  },
  {
    id: 'h4',
    arabicText: 'الراحمون يرحمهم الرحمن، ارحموا من في الأرض يرحمكم من في السماء',
    transliteration: 'Ar-rahimun yarhamuhum ar-Rahman, irhamu man fi al-ard yarhamkum man fi as-sama',
    translation: 'The Merciful will be shown mercy by the Entirely Merciful. Be merciful to those on earth and the One in the heavens will have mercy upon you.',
    source: 'Sunan At-Tirmidhi',
    collection: 'At-Tirmidhi',
    authenticity: 'hasan',
    reference: 'At-Tirmidhi 1924',
    topic: 'Character & Ethics',
    narrator: 'Abdullah ibn Amr',
    chainOfNarration: ['Abdullah ibn Amr', 'The Companion', 'Prophet Muhammad (PBUH)'],
    scholarComments: [
      {
        scholar: 'An-Nawawi',
        comment: 'This hadith establishes a direct connection between earthly mercy and divine mercy.',
      },
    ],
    relatedHadiths: ['h2', 'h1'],
  },
  {
    id: 'h5',
    arabicText: 'من لم يشكر الناس لم يشكر الله',
    transliteration: 'Man lam yashhur an-nas lam yashkur Allah',
    translation: 'Whoever is not grateful to people is not grateful to Allah.',
    source: 'Sunan At-Tirmidhi',
    collection: 'At-Tirmidhi',
    authenticity: 'hasan',
    reference: 'At-Tirmidhi 1954',
    topic: 'Character & Ethics',
    narrator: 'Abu Hurairah',
    chainOfNarration: ['Abu Hurairah', 'The Companion', 'Prophet Muhammad (PBUH)'],
    scholarComments: [
      {
        scholar: 'Al-Bajuri',
        comment: 'Gratitude to people is a reflection of gratitude to Allah Most High.',
      },
    ],
    relatedHadiths: ['h3', 'h6'],
  },
  {
    id: 'h6',
    arabicText: 'اطلبوا العلم ولو بالصين',
    transliteration: 'Utlubu al-ilm wa law bi as-sin',
    translation: 'Seek knowledge even if it is in China.',
    source: 'Related by various scholars',
    collection: 'Miscellaneous',
    authenticity: 'daif',
    reference: 'Attributed to Prophet Muhammad (PBUH)',
    topic: 'Knowledge & Learning',
    narrator: 'Various companions',
    chainOfNarration: ['Companions of the Prophet', 'Prophet Muhammad (PBUH)'],
    scholarComments: [
      {
        scholar: 'Al-Albani',
        comment: 'Though the chain is weak, the message about seeking knowledge widely is well-established in Islamic principles.',
      },
    ],
    relatedHadiths: ['h3', 'h5'],
  },
];

export const hadithOfTheDay: Hadith = hadiths[0];

export const getHadithById = (id: string): Hadith | undefined => {
  return hadiths.find((h) => h.id === id);
};

export const getHadithsByTopic = (topic: string): Hadith[] => {
  return hadiths.filter((h) => h.topic === topic);
};
