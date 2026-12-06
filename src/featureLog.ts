// Keep the public demo's change log in one place. "Prototype" means it uses sample data.
export type FeatureEntry = { title: string; description: string; to?: string; status: 'Prototype' | 'Planned' }

export const featureLog: FeatureEntry[] = [
  { title: 'Student-first home', description: 'Today’s classes, two clear starting points, and account reminders tucked away.', to: '/', status: 'Prototype' },
  { title: 'Course essentials', description: 'A consistent place for office hours, course links, and getting help.', to: '/classes', status: 'Prototype' },
  { title: 'Support & benefits finder', description: 'Browse university resources by what you need.', to: '/help/support', status: 'Prototype' },
  { title: 'Waitlists at a glance', description: 'See seats and waitlist counts on the course search results.', to: '/schedule/courses', status: 'Prototype' },
  { title: 'Stellic planning handoff', description: 'Review degree requirements in Stellic, then compare schedules in SIO.', to: '/schedule/plan', status: 'Prototype' },
  { title: 'Campus welcome', description: 'A real CMU campus photograph anchors the redesigned homepage.', to: '/', status: 'Prototype' },
  { title: 'Cleaner campus styling', description: 'A single crisp university accent replaces the repeated stripe decorations on the homepage.', to: '/', status: 'Prototype' },
  { title: 'Live student and course data', description: 'Requires university-approved integration with SIO and course systems.', status: 'Planned' },
  { title: 'Course-team publishing', description: 'Professors and staff publish office hours and essentials in a shared format.', status: 'Planned' },
  { title: 'One deadlines view', description: 'Bring course assignments and university dates together with source links.', status: 'Planned' },
  { title: 'Degree-aware course suggestions', description: 'Use approved Stellic data to show remaining requirements and eligible courses.', status: 'Planned' },
]
