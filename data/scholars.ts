export interface Scholar {
  id: string;
  name: string;
  arabicName: string;
  qualification: string;
  expertise: string[];
  languages: string[];
  avatar: string;
  responseTime: string;
  verified: boolean;
  bio: string;
  specialization: string;
}

export const scholars: Scholar[] = [
  {
    id: 's1',
    name: 'Dr. Ahmed Al-Aziz',
    arabicName: 'د. أحمد العزيز',
    qualification: 'PhD in Islamic Studies, Al-Azhar University',
    expertise: ['Tafsir', 'Hadith Sciences', 'Islamic Law', 'Islamic Philosophy'],
    languages: ['Arabic', 'English', 'French'],
    avatar: '/placeholder-user.jpg',
    responseTime: '2-4 hours',
    verified: true,
    bio: 'Over 20 years of teaching experience in Islamic sciences with a focus on Quranic interpretation and hadith authentication.',
    specialization: 'Quranic Studies & Hadith',
  },
  {
    id: 's2',
    name: 'Sheikh Muhammad Al-Jaber',
    arabicName: 'الشيخ محمد الجابر',
    qualification: 'Master in Fiqh, Islamic University of Madinah',
    expertise: ['Fiqh', 'Islamic Law', 'Legal Rulings', 'Comparative Law'],
    languages: ['Arabic', 'English', 'Urdu'],
    avatar: '/placeholder-user.jpg',
    responseTime: '1-3 hours',
    verified: true,
    bio: 'Specialist in Islamic jurisprudence across different schools of thought with practical application expertise.',
    specialization: 'Islamic Jurisprudence',
  },
  {
    id: 's3',
    name: 'Dr. Fatima Al-Rashid',
    arabicName: 'د. فاطمة الراشد',
    qualification: 'PhD in Islamic Education, Cairo University',
    expertise: ['Islamic Education', 'Islamic Ethics', 'Women\'s Rights in Islam', 'Family Law'],
    languages: ['Arabic', 'English', 'Spanish'],
    avatar: '/placeholder-user.jpg',
    responseTime: '3-5 hours',
    verified: true,
    bio: 'Leading expert in Islamic education and ethics with focus on contemporary Islamic issues and women in Islam.',
    specialization: 'Islamic Ethics & Education',
  },
  {
    id: 's4',
    name: 'Prof. Hassan Al-Kareem',
    arabicName: 'أ.د. حسن الكريم',
    qualification: 'Professor of Hadith, Islamic University of Medina',
    expertise: ['Hadith Authentication', 'Hadith Sciences', 'Narrator Biography', 'Islamic History'],
    languages: ['Arabic', 'English'],
    avatar: '/placeholder-user.jpg',
    responseTime: '4-6 hours',
    verified: true,
    bio: 'Distinguished expert in hadith sciences with hundreds of research papers on hadith authentication methods.',
    specialization: 'Hadith Sciences',
  },
  {
    id: 's5',
    name: 'Dr. Layla Al-Noor',
    arabicName: 'د. ليلى النور',
    qualification: 'Master in Islamic Studies, University of Al-Azhar',
    expertise: ['Islamic Spirituality', 'Sufism', 'Islamic Mysticism', 'Quranic Reflections'],
    languages: ['Arabic', 'English', 'German'],
    avatar: '/placeholder-user.jpg',
    responseTime: '2-4 hours',
    verified: true,
    bio: 'Specialist in Islamic spirituality and the spiritual dimensions of Islamic teachings with published works on Sufi philosophy.',
    specialization: 'Islamic Spirituality',
  },
];

export const getScholarById = (id: string): Scholar | undefined => {
  return scholars.find((s) => s.id === id);
};
