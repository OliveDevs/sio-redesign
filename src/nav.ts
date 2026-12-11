// Every page in SIO, grouped the way students think about them.
// The old SIO path is kept so each new page can be traced back to the original.

export type PageInfo = { path: string; title: string; old: string; keywords?: string; group?: string }
export type Section = { id: string; label: string; path: string; pages: PageInfo[] }

export const sections: Section[] = [
  {
    id: 'schedule', label: 'Classes & schedule', path: '/classes', pages: [
      { path: '/classes', title: 'My classes', old: 'New course essentials hub', keywords: 'office hours professor ta syllabus course links canvas gradescope piazza help' },
      { path: '/schedule', title: 'My schedule', old: '/sio/mpa/semesterschedule', keywords: 'classes rooms instructors week calendar' },
      { path: '/schedule/finals', title: 'Final exams', old: 'Final exam schedule PDF', keywords: 'finals exam room time' },
      { path: '/schedule/courses', title: 'Find courses', old: 'Schedule of Classes (enr-apps SOCServlet)', keywords: 'schedule of classes search catalog sections seats fce' },
      { path: '/schedule/plan', title: 'Plan a schedule', old: '/sio/#schedule-plan', keywords: 'planner add course' },
      { path: '/schedule/registration', title: 'Registration', old: '/sio/#schedule-registration', keywords: 'register add drop waitlist time' },
      { path: '/schedule/dates', title: 'Important dates', old: 'Academic calendar PDF', keywords: 'academic calendar deadlines spring break' },
      { path: '/schedule/conflicts', title: 'Time conflicts', old: '/sio/mpa/schedule/courseconflicts', keywords: 'overlap' },
      { path: '/schedule/waitlist', title: 'Waitlist history', old: '/sio/mpa/schedule/waitlisthistory' },
      { path: '/schedule/dropped', title: 'Dropped courses', old: '/sio/#schedule-drops', keywords: 'withdraw drop' },
    ],
  },  {
    id: 'academics', label: 'Academics', path: '/academics/grades', pages: [
      { path: '/academics/grades', title: 'Grades and QPA', old: '/sio/mpa/grades/home', keywords: 'gpa transcript midterm final ap transfer voucher' },
      { path: '/academics/progress', title: 'Degree progress', old: 'Stellic degree audit (summary)', keywords: 'requirements audit stellic major' },
      { path: '/academics/enrollment', title: 'Enrollment status', old: '/sio/mpa/grades/enrollmentstatus', keywords: 'full time part time units' },
      { path: '/academics/verification', title: 'Enrollment verification', old: '/sio/mpa/grades/verifications', keywords: 'proof letter insurance clearinghouse' },
      { path: '/academics/transcripts', title: 'Transcripts', old: '/sio/mpa/grades/transcripts', keywords: 'official order request' },
      { path: '/academics/graduation', title: 'Graduation and diploma', old: '/sio/mpa/academicinfo/graduationanddiploma', keywords: 'commencement diploma name' },
    ],
  },  {
    id: 'finances', label: 'Finances & aid', path: '/finances', pages: [
      { path: '/finances', group: 'Student account', title: 'Balance', old: '/sio/#finances-home', keywords: 'finances home amount due bill tuition' },
      { path: '/finances/invoices', group: 'Student account', title: 'Invoices', old: '/sio/#finances-invoices', keywords: 'bill statement' },
      { path: '/finances/activity', group: 'Student account', title: 'Account activity', old: '/sio/mpa/finances/accountactivity', keywords: 'charges transactions' },
      { path: '/finances/pay', group: 'Payments & banking', title: 'Make a payment', old: '/sio/#finances-paynow', keywords: 'pay now bank bill tuition card' },
      { path: '/finances/bank-accounts', group: 'Payments & banking', title: 'Bank accounts', old: '/sio/mpa/finances/bankaccounts', keywords: 'refund direct deposit' },
      { path: '/finances/bank-activity', group: 'Payments & banking', title: 'Bank account activity', old: '/sio/#finances-bankaccountactivity', keywords: 'refunds payments' },
      { path: '/finances/aid', group: 'Financial aid', title: 'Financial aid', old: 'fao.andrew.cmu.edu (My Student Aid)', keywords: 'grant scholarship award' },
      { path: '/finances/aid-permissions', group: 'Financial aid', title: 'Aid permissions', old: '/sio/#finances-titleIVAuth', keywords: 'title iv authorization' },
      { path: '/finances/loans', group: 'Financial aid', title: 'Federal loans', old: '/sio/#finances-federalloansummary', keywords: 'loan summary subsidized' },
      { path: '/finances/1098-t', group: 'Tax documents', title: '1098-T tax form', old: '/sio/mpa/finances/irstuitionstatement', keywords: 'irs tuition statement tax' },
      { path: '/finances/earnings', group: 'Tax documents', title: 'Student job earnings', old: '/sio/#finances-taxableearnings', keywords: 'taxable w-2 work' },
    ],
  },  {
    id: 'documents', label: 'Documents & requests', path: '/documents', pages: [
      { path: '/documents', title: 'Documents & requests', old: '/sio/mpa/documents', keywords: 'pdf download invoice letter transcript verification request' },
    ],
  },
  {
    id: 'campus', label: 'Campus life', path: '/campus', pages: [
      { path: '/campus', title: 'Overview', old: '/sio/mpa/campuslife/home' },
      { path: '/campus/housing', title: 'Housing', old: '/sio/mpa/campuslife/housing', keywords: 'room dorm residence roommate' },
      { path: '/campus/dining', title: 'Meal plan', old: '/sio/mpa/campuslife/dining', keywords: 'dining blocks dinextra food' },
      { path: '/campus/id-card', title: 'ID card', old: '/sio/mpa/campuslife/idcard', keywords: 'lost card mobile id' },
      { path: '/campus/health-insurance', title: 'Health insurance', old: '/sio/mpa/campuslife/healthinsurance', keywords: 'waiver shipi' },
    ],
  },  {
    id: 'me', label: 'My information', path: '/me', pages: [
      { path: '/me', title: 'Personal information', old: '/sio/mpa/myinfo/personalinfo', keywords: 'name email phone' },
      { path: '/me/pronunciation', title: 'Name pronunciation and pronouns', old: '/sio/mpa/myinfo/pronunciation' },
      { path: '/me/identity', title: 'Student identity', old: '/sio/mpa/myinfo/studentidentity', keywords: 'gender ethnicity' },
      { path: '/me/family', title: 'Family and emergency contacts', old: '/sio/mpa/myinfo/familyfriends', keywords: 'friends parents proxy' },
      { path: '/me/addresses', title: 'Addresses', old: '/sio/mpa/myinfo/campusaddress, offcampusresidence, permanentaddress', keywords: 'campus off campus permanent mail' },
      { path: '/me/ids', title: 'Student ID and card number', old: '/sio/mpa/myinfo/studentidcard' },
    ],
  },  {
    id: 'help', label: 'Support & benefits', path: '/help/support', pages: [
      { path: '/help/support', title: 'Find support & benefits', old: 'New needs-based student support finder', keywords: 'tutoring coaching organization groceries pantry food software borrow equipment disability accommodations help benefits' },
      { path: '/help/links', title: 'Resource directory', old: 'SIO footer quick links', keywords: 'canvas calendar catalog stellic other cmu sites resources links' },
      { path: '/help/contacts', title: 'Contacts', old: '/sio/mpa/importantcontacts', keywords: 'advisor hub phone' },
      { path: '/help/forms', title: 'Forms', old: 'HUB Forms and Documents page', keywords: 'pdf petition leave withdrawal audit pass no pass release' },
      { path: '/help/faq', title: 'Questions', old: '/sio/mpa/faqs', keywords: 'faq help' },
      { path: '/help/feedback', title: 'Send feedback', old: '/sio/mpa/feedback' },
    ],
  },]

export const allPages = sections.flatMap(s => s.pages.map(p => ({ ...p, section: s })))

export const sectionFor = (pathname: string) =>
  sections.find(s => s.pages.some(p => p.path === pathname) || (s.id === 'schedule' && pathname.startsWith('/classes/')))

export const pageFor = (pathname: string) => allPages.find(p => p.path === pathname)

