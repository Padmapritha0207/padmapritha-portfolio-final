/**
 * Central Certificate Registry (Image-Based)
 *
 * To add a new certificate:
 * 1. Drop the image (.png, .jpg, .jpeg, or .webp) inside public/certificates/<category-folder>/
 * 2. Add one object to the `certificates` array below.
 * The UI automatically updates filters, cards, search, thumbnails, and viewer modal.
 */

export const certificateCategories = [
  'All',
  'AI / ML',
  'Programming',
  'Cloud',
  'Salesforce',
  'Cybersecurity',
  'Hackathons',
  'Other',
];

export const certificates = [
  {
    id: 'nit-trichy-aiml',
    title: 'AI & Machine Learning Workshop',
    issuer: 'NIT Trichy — National Institute of Technology, Tiruchirappalli',
    date: '',
    category: 'AI / ML',
    credentialId: '',
    file: '/certificates/ai/NIT_Trichy.jpeg',
    thumbnail: '/certificates/ai/NIT_Trichy.jpeg',
    verificationUrl: '',
    summary: 'Hands-on AI & Machine Learning workshop hosted at NIT Trichy.',
  },
  {
    id: 'ms-linkedin-genai',
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft and LinkedIn',
    date: '',
    category: 'AI / ML',
    credentialId: '',
    file: '/certificates/ai/generative-ai-microsoft-linkedin.png',
    thumbnail: '/certificates/ai/generative-ai-microsoft-linkedin.png',
    verificationUrl: '',
    summary: 'Foundations of generative AI concepts, ethics, and applied workflows.',
  },
  {
    id: 'salesforce-agentblazer',
    title: 'Agentblazer Champion',
    issuer: 'Salesforce Trailhead',
    date: '',
    category: 'Salesforce',
    credentialId: '',
    file: '/certificates/salesforce/agentblazer-champion.png',
    thumbnail: '/certificates/salesforce/agentblazer-champion.png',
    verificationUrl: '',
    summary: 'Achieved Champion status through advanced Salesforce Agentforce and AI agent learning paths.',
  },
  {
    id: 'mongodb-students',
    title: 'MongoDB Basics for Students',
    issuer: 'MongoDB University',
    date: '',
    category: 'Other',
    credentialId: '',
    file: '/certificates/other/MongoDB.png',
    thumbnail: '/certificates/other/MongoDB.png',
    verificationUrl: '',
    summary: 'Core NoSQL document database design and querying fundamentals.',
  },
];
