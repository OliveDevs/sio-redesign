import type { Day } from './data'

export const supportTopics = ['Learning & classes', 'Everyday essentials', 'Tools & benefits', 'People & guidance'] as const
export type SupportTopic = typeof supportTopics[number]
export type SupportResource = { id: string; topic: SupportTopic; need: string; service: string; description: string; access: string; action: string; href?: string; to?: string; keywords: string }

// Public guidance reviewed 2026-12-04. No student eligibility is inferred.
export const supportResources: SupportResource[] = [
  { id: 'tutoring', topic: 'Learning & classes', need: 'I’m stuck in a class', service: 'Student Academic Success Center', description: 'Find peer tutoring, drop-in help and supplemental instruction for supported courses.', access: 'Course coverage and times vary.', action: 'See tutoring options', href: 'https://www.cmu.edu/student-success/', keywords: 'tutor homework exam study si help class' },
  { id: 'coaching', topic: 'Learning & classes', need: 'I need help getting organized', service: 'Success Coaching', description: 'Work on time management, study habits and an organization system that works for you.', access: 'Undergraduate and graduate student options.', action: 'Explore coaching', href: 'https://www.cmu.edu/student-success/programs/coaching.html', keywords: 'overwhelmed behind procrastination planning calendar organize accountability' },
  { id: 'course-help', topic: 'Learning & classes', need: 'I want to reach my course team', service: 'My classes', description: 'Open a class to find its staff, office hours and course tools in one consistent place.', access: 'Course details in this prototype are examples.', action: 'Open my classes', to: '/classes', keywords: 'professor ta office hours syllabus gradescope piazza canvas' },
  { id: 'pantry', topic: 'Everyday essentials', need: 'I need food or everyday supplies', service: 'CMU Pantry', description: 'A supplemental food resource with groceries and personal hygiene items.', access: 'No cost for undergraduate and graduate students. Check current visit and registration instructions.', action: 'Plan a pantry visit', href: 'https://www.cmu.edu/student-affairs/resources/cmu-pantry/', keywords: 'free groceries food meals toiletries supplies money budget' },
  { id: 'financial-help', topic: 'Everyday essentials', need: 'I need help with college costs', service: 'The HUB & financial aid', description: 'Start with your aid information, or contact The HUB about your situation.', access: 'Funding and eligibility depend on the program.', action: 'View financial aid', to: '/finances/aid', keywords: 'tuition money bill loan scholarship grant financial aid funding' },
  { id: 'software', topic: 'Tools & benefits', need: 'I need software for a class or project', service: 'Software at CMU', description: 'Find university software licenses before buying a tool yourself.', access: 'Some titles have no cost; others have eligibility limits or fees.', action: 'Browse software', href: 'https://www.cmu.edu/computing/software/index.html', keywords: 'free benefits discount software apps license microsoft adobe matlab' },
  { id: 'equipment', topic: 'Tools & benefits', need: 'I need to borrow equipment', service: 'University Libraries technology lending', description: 'Look for devices, calculators, chargers and other equipment you can borrow.', access: 'Availability and loan terms vary. CMU ID required.', action: 'Explore equipment lending', href: 'https://www.library.cmu.edu/services/techlending', keywords: 'laptop ipad calculator cable charger headphones borrow gear equipment free' },
  { id: 'accommodations', topic: 'People & guidance', need: 'I need accommodations', service: 'Disability Resources', description: 'Find the process for requesting accommodations and connecting with the office.', access: 'See the official process for eligibility and documentation.', action: 'Visit Disability Resources', href: 'https://www.cmu.edu/disability-resources/', keywords: 'disability access accommodations exam support' },
  { id: 'advisor', topic: 'People & guidance', need: 'I need someone to help me figure this out', service: 'Your advisor & The HUB', description: 'Find a person to help with academic planning, enrollment or billing questions.', access: 'Prototype contacts are fictional; use the official directory for real assistance.', action: 'Find contacts', to: '/help/contacts', keywords: 'advisor person confused contact lost hub guidance help' },
  { id: 'start-here', topic: 'People & guidance', need: 'I’m not sure what kind of help I need', service: 'CMU support directory', description: 'Explore academic, personal and campus support through CMU’s official guide.', access: 'Contact details and services are on the official page.', action: 'Find a starting point', href: 'https://www.cmu.edu/student-success/other-resources/need-advice/where-to-go-for-help.html', keywords: 'wellbeing counseling caps support health overwhelmed unsure' },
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
  officeHours: [{ host: 'Course TA · example session', day: 'M', start: '15:00', end: '16:00', location: 'Example location · Wean Hall 5403', instructions: 'Drop in with a question or something you have tried. This session is fictional.', date: '2026-12-07' }],
  helpInstructions: 'Start with a specific question or a small example. Bring what you have tried to office hours. If the time does not work, ask the course team about another option.', submissionPolicy: null,
}

export function essentialsFor(code: string): CourseEssentials {
  return code === demoEssentials.courseCode ? demoEssentials : { courseCode: code, term: 'Fall 2026', publishedAt: null, syllabusUrl: null, contact: null, tools: [], officeHours: [], helpInstructions: null, submissionPolicy: null }
}
