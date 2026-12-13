import type { Day } from './data'

export const supportTopics = ['Learning & classes', 'Everyday essentials', 'Tools & benefits', 'People & guidance'] as const
export type SupportTopic = typeof supportTopics[number]
export type SupportResource = { id: string; topic: SupportTopic; need: string; service: string; description: string; access: string; action: string; href?: string; to?: string; keywords: string }

// Public guidance reviewed 2026-12-04. No student eligibility is inferred.
export const supportResources: SupportResource[] = [
  { id: 'tutoring', topic: 'Learning & classes', need: 'Tutoring', service: 'Student Academic Success Center', description: 'Peer tutoring, drop-in tutoring and supplemental instruction for supported courses.', access: 'Courses and times vary.', action: 'View tutoring options', href: 'https://www.cmu.edu/student-success/', keywords: 'tutor homework exam study si help class' },
  { id: 'coaching', topic: 'Learning & classes', need: 'Time management and study skills', service: 'Success Coaching', description: 'Coaching on time management, study habits and organization.', access: 'Available to undergraduate and graduate students.', action: 'View coaching', href: 'https://www.cmu.edu/student-success/programs/coaching.html', keywords: 'overwhelmed behind procrastination planning calendar organize accountability' },
  { id: 'course-help', topic: 'Learning & classes', need: 'Contacting course staff', service: 'My classes', description: 'Staff, office hours and course tools for each class.', access: 'Course details in this demo are examples.', action: 'Open my classes', to: '/classes', keywords: 'professor ta office hours syllabus gradescope piazza canvas' },
  { id: 'pantry', topic: 'Everyday essentials', need: 'Food and personal supplies', service: 'CMU Pantry', description: 'Supplemental groceries and personal hygiene items.', access: 'Free for undergraduate and graduate students. See the pantry site for hours and registration.', action: 'View pantry information', href: 'https://www.cmu.edu/student-affairs/resources/cmu-pantry/', keywords: 'free groceries food meals toiletries supplies money budget' },
  { id: 'financial-help', topic: 'Everyday essentials', need: 'Paying for college', service: 'The HUB and financial aid', description: 'Review your financial aid or contact The HUB.', access: 'Funding and eligibility depend on the program.', action: 'View financial aid', to: '/finances/aid', keywords: 'tuition money bill loan scholarship grant financial aid funding' },
  { id: 'software', topic: 'Tools & benefits', need: 'Software', service: 'Software at CMU', description: 'Software licensed by the university for students. Check here before buying software.', access: 'Some titles are free. Others have eligibility limits or fees.', action: 'Browse software', href: 'https://www.cmu.edu/computing/software/index.html', keywords: 'free benefits discount software apps license microsoft adobe matlab' },
  { id: 'equipment', topic: 'Tools & benefits', need: 'Borrowing equipment', service: 'University Libraries technology lending', description: 'Devices, calculators, chargers and other equipment available to borrow.', access: 'Availability and loan terms vary. CMU ID required.', action: 'View equipment lending', href: 'https://www.library.cmu.edu/services/techlending', keywords: 'laptop ipad calculator cable charger headphones borrow gear equipment free' },
  { id: 'accommodations', topic: 'People & guidance', need: 'Accommodations', service: 'Disability Resources', description: 'How to request accommodations and contact the office.', access: 'Eligibility and documentation requirements are on the official site.', action: 'Visit Disability Resources', href: 'https://www.cmu.edu/disability-resources/', keywords: 'disability access accommodations exam support' },
  { id: 'advisor', topic: 'People & guidance', need: 'Advising and general questions', service: 'Your advisor and The HUB', description: 'Help with academic planning, enrollment and billing.', access: 'Contacts in this demo are fictional. Use the official directory.', action: 'View contacts', to: '/help/contacts', keywords: 'advisor person confused contact lost hub guidance help' },
  { id: 'start-here', topic: 'People & guidance', need: 'Not sure where to go', service: 'CMU support directory', description: 'Academic, personal and campus support, listed in CMU\'s official guide.', access: 'Contact details and services are on the official page.', action: 'View the guide', href: 'https://www.cmu.edu/student-success/other-resources/need-advice/where-to-go-for-help.html', keywords: 'wellbeing counseling caps support health overwhelmed unsure' },
]

// Proposed common faculty publishing format. Null means not supplied, never inferred.
export type CourseEssentials = {
  courseCode: string
  term: string
  publishedAt: string | null
  syllabusUrl: string | null
  contact: { label: string; email: string } | null
  tools: { label: string; url: string }[]
  officeHours: { host: string; day: Day; start: string; end: string; location: string; instructions: string; date: string }[]
  helpInstructions: string | null
  submissionPolicy: string | null
}

export const demoEssentials: CourseEssentials = {
  courseCode: '18-213', term: 'Fall 2026', publishedAt: '2026-12-01', syllabusUrl: null,
  contact: { label: 'Course team (example)', email: 'course-team@example.edu' }, tools: [],
  officeHours: [{ host: 'Course TA (example)', day: 'M', start: '15:00', end: '16:00', location: 'Wean Hall 5403 (example)', instructions: 'Drop-in. Bring a specific question and what you have tried. This session is fictional.', date: '2026-12-07' }],
  helpInstructions: 'Bring a specific question and what you have tried to office hours. If you cannot attend, contact the course staff about another time.', submissionPolicy: null,
}

export function essentialsFor(code: string): CourseEssentials {
  return code === demoEssentials.courseCode ? demoEssentials : { courseCode: code, term: 'Fall 2026', publishedAt: null, syllabusUrl: null, contact: null, tools: [], officeHours: [], helpInstructions: null, submissionPolicy: null }
}
