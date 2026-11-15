export interface Certification {
  title: string
  category: string
  issuer?: string
  date?: string
  credentialId?: string
  verificationUrl?: string
}

export const certifications: Certification[] = [
  { title: 'Google AI Professional Certificate', category: 'Artificial Intelligence' },
  { title: 'Google AI Essentials', category: 'Artificial Intelligence' },
  { title: 'AI Automation', category: 'AI Automation' },
  { title: 'Cyber Security', category: 'Cybersecurity' },
  { title: 'Performance Marketer', category: 'Digital Marketing' },
  { title: 'AI for Content Creation', category: 'AI for Content Creation' },
  { title: 'AI for Data Analysis', category: 'AI for Data Analysis' },
  { title: 'Polytechnic Diploma & Graduation', category: 'Education' },
]

export const certificationCategories = [
  'Artificial Intelligence',
  'AI Automation',
  'Cybersecurity',
  'AI for Data Analysis',
  'AI for Content Creation',
  'Google AI Professional Certificate',
  'Google AI Essentials',
  'Performance Marketing',
  'Prompt Engineering',
  'Software and Technology',
  'Digital Marketing',
]