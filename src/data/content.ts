import demiahHeadshot from '../assets/board/Demiah-headshot.jpg'
import delvinHeadshot from '../assets/board/Delvin-headshot.jpg'
import jamonHeadshot from '../assets/board/Jamon-headshot.jpg'
import timHeadshot from '../assets/board/Tim-headshot.jpg'

export const CONTACT_EMAIL = 'everyboythrives@gmail.com'
export const SOCIAL_HANDLE = '@everyboythrives'
export const MOTTO = 'Blazing Trails. Creating Legends.'

export const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    icon: 'facebook',
    url: 'https://www.facebook.com/people/Every-Boy-Thrives/61597649820711/',
  },
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/everyboythrives' },
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/company/every-boy-thrives' },
  { name: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/@EveryBoyThrives' },
] as const

export const ENROLL_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfXoJZIZKVbnIM5cv18KoksBa-0yBnL5Bx0JjBoQzQOeEaUcg/viewform'
export const MENTOR_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfXoJZIZKVbnIM5cv18KoksBa-0yBnL5Bx0JjBoQzQOeEaUcg/viewform'
export const VOLUNTEER_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfXoJZIZKVbnIM5cv18KoksBa-0yBnL5Bx0JjBoQzQOeEaUcg/viewform'
export const DONATE_URL = 'https://www.zeffy.com/en-US/donation-form/donate-to-thriving-young-boys'

export const REGISTRATION_FEE_NOTE =
  'Registration details, including any program fee, are included in the registration form.'

export const mailto = (subject: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`

export const ENROLL_MAILTO = mailto('Register a Student - Every Boy Thrives')
export const MENTOR_MAILTO = mailto('Become a Mentor - Every Boy Thrives')
export const VOLUNTEER_MAILTO = mailto('Volunteer - Every Boy Thrives')
export const PARTNER_MAILTO = mailto('Community Partnership - Every Boy Thrives')
export const SPONSOR_MAILTO = mailto('Sponsor an Experience - Every Boy Thrives')
export const DONATE_MAILTO = mailto('Donation - Every Boy Thrives')

export interface BoardMember {
  name: string
  role: string
  photo: string
}

export const boardMembers: BoardMember[] = [
  { name: 'Demiah Hawkins', role: 'Chair', photo: demiahHeadshot },
  { name: 'Delvin Dennis', role: 'Vice Chair', photo: delvinHeadshot },
  { name: 'Tim Bazile', role: 'Secretary', photo: timHeadshot },
  { name: 'Jamon Paschall', role: 'Treasurer', photo: jamonHeadshot },
]

export interface Pillar {
  title: string
  description: string
  icon: 'mentorship' | 'leadership' | 'lifeskills' | 'community'
}

export const pillars: Pillar[] = [
  { title: 'Mentorship', description: 'Positive relationships with caring adults.', icon: 'mentorship' },
  { title: 'Leadership', description: 'Building confidence, character, and decision-making skills.', icon: 'leadership' },
  { title: 'Life Skills', description: 'Preparing young boys for real-world independence and success.', icon: 'lifeskills' },
  { title: 'Community', description: 'Service, connection, and opportunities beyond the classroom.', icon: 'community' },
]

export interface Step {
  title: string
  description: string
}

export const experienceSteps: Step[] = [
  { title: 'Join', description: 'Students and families complete a short interest and enrollment process.' },
  { title: 'Connect', description: 'Youth participate in orientation and are connected with mentors, programs, and experiences that fit their interests and goals.' },
  { title: 'Grow', description: 'Mentors provide encouragement, guidance, accountability, and exposure to new opportunities.' },
  { title: 'Build Legacy', description: 'Youth develop the confidence, skills, and relationships needed to move toward their future.' },
]

export const activities: string[] = [
  'Leadership Development',
  'Personal Growth & Goal Setting',
  'Financial Literacy & Money Management',
  'Real-World Life Skills',
  'Community Service Opportunities',
  'College & Career Exploration',
]

export interface SafetyItem {
  title: string
  icon: 'shield' | 'training' | 'standards' | 'support'
}

export const safetyItems: SafetyItem[] = [
  { title: 'Background Screening', icon: 'shield' },
  { title: 'Mentor Training', icon: 'training' },
  { title: 'Youth Safety Standards', icon: 'standards' },
  { title: 'Ongoing Program Support', icon: 'support' },
]

export interface ImpactStat {
  label: string
  value: string | null
}

export const impactStats: ImpactStat[] = [
  { label: 'Youth enrolled', value: 'TBA' },
  { label: 'Mentors recruited', value: 'TBA' },
  { label: 'Community partners', value: 'TBA' },
]

export interface WayToHelp {
  title: string
  to: string
}

export const waysToHelp: WayToHelp[] = [
  { title: 'Become a Mentor', to: '/get-involved/mentor' },
  { title: 'Volunteer', to: '/get-involved/volunteer' },
  { title: 'Become a Community Partner', to: '/get-involved/partner' },
  { title: 'Sponsor an Experience', to: '/get-involved/partner' },
  { title: 'Donate', to: '/donate' },
]

export interface FocusArea {
  title: string
  topics: string[]
}

export const focusAreas: FocusArea[] = [
  {
    title: 'Personal Development & Identity',
    topics: ['Self-confidence', 'Goal-setting', 'Growth mindset', 'Emotional intelligence', 'Identity & self-expression'],
  },
  {
    title: 'Social Skills & Healthy Relationships',
    topics: ['Communication skills', 'Conflict resolution', 'Friendship building', 'Respect & boundaries', 'Bullying & peer pressure'],
  },
  {
    title: 'Academic & Career Readiness',
    topics: ['Study habits', 'Career exploration', 'Financial literacy', 'Resume building & interviewing', 'Leadership development'],
  },
  {
    title: 'Life Skills & Personal Responsibility',
    topics: ['Decision-making', 'Accountability', 'Digital citizenship', 'Health & wellness', 'Self-advocacy'],
  },
  {
    title: 'Character & Values',
    topics: ['Integrity & honesty', 'Respect & kindness', 'Service & volunteerism', 'Resilience'],
  },
  {
    title: 'Future Planning & Real-World Prep',
    topics: ['College readiness', 'Career pathways', 'Entrepreneurship', 'Life after high school'],
  },
]

export const monthlyThemes: string[] = [
  'Identity, Confidence & Self-Worth',
  'Emotional Intelligence & Self-Management',
  'Communication & Social Skills',
  'Healthy Relationships & Boundaries',
  'Academic Success & Study Skills',
  'Leadership Development',
  'Financial Literacy & Real-World Money Skills',
  'Life Skills & Personal Responsibility',
  'College, Career & Future Planning',
  'Health, Wellness & Self-Care',
  'Community Service & Leadership in Action',
  'Celebration, Reflection & Future Goals',
]

export interface DonationLevel {
  amount: string
  impact: string
}

export const donationLevels: DonationLevel[] = [
  { amount: '$25', impact: 'Provides program materials for a participant.' },
  { amount: '$50', impact: 'Supports a youth leadership workshop.' },
  { amount: '$100', impact: 'Helps fund mentoring and educational enrichment activities.' },
  { amount: '$250', impact: 'Supports community engagement and service projects.' },
  { amount: '$500+', impact: 'Helps expand programs and create new opportunities for youth development.' },
]

export interface FAQ {
  question: string
  answer: string
}

export const faqs: FAQ[] = [
  {
    question: 'Who is Every Boy Thrives for?',
    answer: 'Every Boy Thrives serves young men in grades 9 through 12 who want positive role models, leadership experiences, and practical tools for school, relationships, and life.',
  },
  {
    question: 'What happens after I enroll my child?',
    answer: 'Families complete a short interest and enrollment process. Youth then attend an orientation and are connected with mentors, programs, and experiences that fit their interests and goals.',
  },
  {
    question: 'How are mentors selected?',
    answer: 'Every mentor completes background screening, training, program expectations, communication guidelines, and youth-safety standards before being approved to serve.',
  },
  {
    question: 'What kinds of activities do students participate in?',
    answer: 'Beyond one-on-one mentoring, students take part in leadership workshops, college tours, career exploration, financial literacy, community service, entrepreneurship, technology, sports and recreation, and cultural experiences.',
  },
  {
    question: 'How do I get in touch with questions?',
    answer: `Email us at ${CONTACT_EMAIL} and a member of our team will follow up with you directly.`,
  },
]
