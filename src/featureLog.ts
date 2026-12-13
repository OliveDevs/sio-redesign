// Keep the public demo's change log in one place. "Prototype" means it uses sample data.
export type FeatureEntry = { title: string; description: string; to?: string; status: 'Prototype' | 'Planned' }

export const featureLog: FeatureEntry[] = [
  { title: 'Redesigned home page', description: 'Shows today\'s classes, links to My classes and Support and benefits, and account reminders.', to: '/', status: 'Prototype' },
  { title: 'Course pages', description: 'Office hours, course links and help for each class in one format.', to: '/classes', status: 'Prototype' },
  { title: 'Support and benefits search', description: 'University resources, searchable by need.', to: '/help/support', status: 'Prototype' },
  { title: 'Seat and waitlist counts', description: 'Course search results show open seats and waitlist counts.', to: '/schedule/courses', status: 'Prototype' },
  { title: 'Stellic links in planning', description: 'The schedule planner links to Stellic for degree requirements.', to: '/schedule/plan', status: 'Prototype' },
  { title: 'Campus photo', description: 'The home page shows a photograph of the CMU campus.', to: '/', status: 'Prototype' },
  { title: 'Simplified home page styling', description: 'One accent color replaces the stripe decorations on the home page.', to: '/', status: 'Prototype' },
  { title: 'Housing redesign', description: 'Separate mockup for resident, applicant and off-campus tasks, with maintenance requests and links to official Housing pages.', to: '/campus/housing', status: 'Prototype' },
  { title: 'SIO page audit', description: 'Navigation and key tasks checked against the signed-in SIO. No student records were published.', to: '/help/links', status: 'Prototype' },
  { title: 'Plaid Cash and ID card services', description: 'Plaid Cash balance, activity, card replacement and card controls on one page.', to: '/campus/id-card', status: 'Planned' },
  { title: 'Advisor contacts and appointments', description: 'Advisor contacts and appointment links shown with course planning.', to: '/help/contacts', status: 'Planned' },
  { title: 'Live student and course data', description: 'Requires a university-approved integration with SIO and course systems.', status: 'Planned' },
  { title: 'Course staff publishing', description: 'Instructors and staff publish office hours and course information in a shared format.', status: 'Planned' },
  { title: 'Combined deadlines', description: 'Course assignments and university dates in one list, with links to each source.', status: 'Planned' },
  { title: 'Course suggestions from Stellic', description: 'Remaining requirements and eligible courses, using approved Stellic data.', status: 'Planned' },
]
