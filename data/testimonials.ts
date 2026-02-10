export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 'tst1',
    name: 'Amina Hassan',
    role: 'Islamic Student',
    content: 'AI Hadiths has transformed how I study Islamic texts. The detailed explanations and multiple perspectives help me understand hadiths in their proper context.',
    avatar: '/placeholder-user.jpg',
    rating: 5,
  },
  {
    id: 'tst2',
    name: 'Ibrahim Khan',
    role: 'Imam & Community Leader',
    content: 'An invaluable resource for my community education programs. The platform is comprehensive, well-organized, and maintains scholarly rigor.',
    avatar: '/placeholder-user.jpg',
    rating: 5,
  },
  {
    id: 'tst3',
    name: 'Zainab Al-Rashid',
    role: 'Islamic Teacher',
    content: 'The audio features and adjustable text size make it accessible for all my students. The authentication grades help me teach the reliability of sources.',
    avatar: '/placeholder-user.jpg',
    rating: 5,
  },
  {
    id: 'tst4',
    name: 'Omar Al-Hassan',
    role: 'Hadith Researcher',
    content: 'Finally, a platform that respects the complexity of hadith studies while making it accessible. The chain of narration visualization is excellent.',
    avatar: '/placeholder-user.jpg',
    rating: 5,
  },
];
