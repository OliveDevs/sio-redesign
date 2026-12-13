// All data here is made up. Nothing comes from a real student record.

// The demo runs on the real date, so the home page shows what a student would see today.
export const TODAY = new Date()

export const student = {
  first: 'Diana',
  preferred: 'Diana',
  last: 'Caballero',
  andrewId: 'dcaballero',
  email: 'dcaballero@andrew.cmu.edu',
  studentId: '••••• 4821',
  cardId: '••• 7730',
  phone: '(412) 555-0148',
  birthdate: 'March 9',
  college: 'College of Engineering',
  major: 'Electrical and Computer Engineering',
  secondMajor: 'Biomedical Engineering',
  minor: 'None',
  classYear: 'Junior',
  expectedGraduation: 'May 2028',
  advisor: 'Dr. Lena Marsh',
  pronouns: 'she/her',
  pronunciation: 'dee-AH-nah kah-bah-YEH-roh',
}

export type Day = 'M' | 'T' | 'W' | 'R' | 'F'
export const dayNames: Record<Day, string> = { M: 'Monday', T: 'Tuesday', W: 'Wednesday', R: 'Thursday', F: 'Friday' }

export type Meeting = { kind: 'Lecture' | 'Recitation' | 'Lab'; section: string; days: Day[]; start: string; end: string; room: string }

export type Course = {
  code: string
  title: string
  units: number
  instructor: string
  meetings: Meeting[]
  mode?: 'In person' | 'Remote' | 'Hybrid'
}

export type FinalExam = { date: string; time: string; room: string }
export const fall2026: (Course & { midterm: string; finalExam?: FinalExam | null; finalPaper?: { date: string; time: string } })[] = [
  {
    code: '18-213', title: 'Introduction to Computer Systems', units: 12, instructor: 'Paul Hendricks',
    meetings: [
      { kind: 'Lecture', section: '1', days: ['T', 'R'], start: '12:30', end: '13:50', room: 'Gates Hillman 4401' },
      { kind: 'Recitation', section: 'E', days: ['M'], start: '14:00', end: '14:50', room: 'Wean Hall 5403' },
    ],
    midterm: 'B', finalExam: { date: '2026-12-08', time: '8:30 AM', room: 'Posner Hall 152' }, mode: 'In person',
  },
  {
    code: '18-290', title: 'Signals and Systems', units: 12, instructor: 'Meera Iyer',
    meetings: [
      { kind: 'Lecture', section: '1', days: ['M', 'W', 'F'], start: '10:00', end: '10:50', room: 'Hamerschlag B103' },
      { kind: 'Recitation', section: 'B', days: ['R'], start: '15:30', end: '16:20', room: 'Scaife Hall 125' },
    ],
    midterm: 'A', finalExam: { date: '2026-12-10', time: '1:00 PM', room: 'Doherty Hall 2315' }, mode: 'In person',
  },
  {
    code: '21-241', title: 'Matrices and Linear Transformations', units: 11, instructor: 'Tomas Varga',
    meetings: [
      { kind: 'Lecture', section: '2', days: ['T', 'R'], start: '09:30', end: '10:50', room: 'Doherty Hall A302' },
      { kind: 'Recitation', section: 'K', days: ['W'], start: '13:00', end: '13:50', room: 'Baker Hall 235A' },
    ],
    midterm: 'A', finalExam: { date: '2026-12-07', time: '5:30 PM', room: 'McConomy Auditorium' }, mode: 'In person',
  },
  {
    code: '79-104', title: 'Global Histories', units: 9, instructor: 'Ruth Abernathy',
    meetings: [{ kind: 'Lecture', section: 'C', days: ['M', 'W', 'F'], start: '11:00', end: '11:50', room: 'Baker Hall A51' }],
    midterm: 'A', finalExam: null, finalPaper: { date: '2026-12-11', time: '11:59 PM' }, mode: 'In person',
  },
]

export const spring2027: Course[] = [
  {
    code: '18-341', title: 'Logic Design and Verification', units: 12, instructor: 'Owen Whitlock',
    meetings: [{ kind: 'Lecture', section: 'A', days: ['M', 'W'], start: '14:00', end: '15:20', room: 'Hamerschlag 1107' }],
  },
  {
    code: '18-310', title: 'Fundamentals of Semiconductor Devices', units: 12, instructor: 'Sofia Lindqvist',
    meetings: [
      { kind: 'Lecture', section: '1', days: ['T', 'R'], start: '11:00', end: '12:20', room: 'Wean Hall 7500' },
      { kind: 'Recitation', section: 'A', days: ['F'], start: '11:00', end: '11:50', room: 'Hamerschlag 1112' },
    ],
  },
  {
    code: '21-260', title: 'Differential Equations', units: 9, instructor: 'Marcus Ferreira',
    meetings: [{ kind: 'Lecture', section: '1', days: ['M', 'W', 'F'], start: '09:00', end: '09:50', room: 'Doherty Hall 1212' }],
  },
  {
    code: '70-311', title: 'Organizational Behavior', units: 9, instructor: 'Hannah Park',
    meetings: [{ kind: 'Lecture', section: 'B', days: ['T', 'R'], start: '14:00', end: '15:20', room: 'Tepper Quad 1403' }],
  },
]

export const spring2027Waitlist = [
  { code: '05-391', title: 'Designing Human-Centered Software', units: 12, section: 'A', position: 3, of: 18 },
]

export const REQUIRED_UNITS = 380 // ECE + BME double major, made up for the demo

// Courses that can be added in the planner
export const catalog: Course[] = [
  ...spring2027,
  {
    code: '05-391', title: 'Designing Human-Centered Software', units: 12, instructor: 'Leah Okonjo',
    meetings: [{ kind: 'Lecture', section: 'A', days: ['T', 'R'], start: '14:00', end: '15:20', room: 'Newell-Simon 3002' }],
  },
  {
    code: '18-461', title: 'Introduction to Machine Learning for Engineers', units: 12, instructor: 'Arjun Mehta',
    meetings: [{ kind: 'Lecture', section: '1', days: ['M', 'W'], start: '12:30', end: '13:50', room: 'Hamerschlag B131' }],
  },
  {
    code: '18-447', title: 'Introduction to Computer Architecture', units: 12, instructor: 'Daniel Strauss',
    meetings: [{ kind: 'Lecture', section: 'A', days: ['M', 'W'], start: '14:00', end: '15:20', room: 'Wean Hall 7500' }],
  },
  {
    code: '15-281', title: 'Artificial Intelligence: Representation and Problem Solving', units: 12, instructor: 'Nora Castillo',
    meetings: [{ kind: 'Lecture', section: '1', days: ['T', 'R'], start: '11:00', end: '12:20', room: 'Gates Hillman 4401' }],
  },
  {
    code: '60-223', title: 'Introduction to Physical Computing', units: 10, instructor: 'Felix Moreau',
    meetings: [{ kind: 'Lecture', section: 'A', days: ['T', 'R'], start: '08:00', end: '09:50', room: 'Hunt Library A10' }],
  },
  {
    code: '57-173', title: 'Survey of Western Music History', units: 9, instructor: 'Clara Benson',
    meetings: [{ kind: 'Lecture', section: 'A', days: ['M', 'W', 'F'], start: '13:00', end: '13:50', room: 'College of Fine Arts 157' }],
  },
  {
    code: '85-211', title: 'Cognitive Psychology', units: 9, instructor: 'Isaac Rowe',
    meetings: [{ kind: 'Lecture', section: '1', days: ['M', 'W'], start: '15:30', end: '16:50', room: 'Baker Hall A51' }],
  },
]

// Grade history. QPA is computed in grades.ts
export type Grade = 'A' | 'B' | 'C' | 'D' | 'R' | 'P' | 'N' | 'W'
export type TermGrades = { term: string; short: string; courses: { code: string; title: string; units: number; grade: Grade | null; midterm?: string }[] }

export const gradeHistory: TermGrades[] = [
  {
    term: 'Fall 2024', short: 'F24', courses: [
      { code: '15-112', title: 'Fundamentals of Programming and Computer Science', units: 12, grade: 'A' },
      { code: '21-120', title: 'Differential and Integral Calculus', units: 10, grade: 'A' },
      { code: '33-141', title: 'Physics I for Engineering Students', units: 12, grade: 'B' },
      { code: '76-101', title: 'Interpretation and Argument', units: 9, grade: 'A' },
      { code: '99-101', title: 'Computing @ Carnegie Mellon', units: 3, grade: 'P' },
    ],
  },
  {
    term: 'Spring 2025', short: 'S25', courses: [
      { code: '18-100', title: 'Introduction to Electrical and Computer Engineering', units: 12, grade: 'A' },
      { code: '15-122', title: 'Principles of Imperative Computation', units: 12, grade: 'B' },
      { code: '21-122', title: 'Integration and Approximation', units: 10, grade: 'B' },
      { code: '33-142', title: 'Physics II for Engineering and Physics Students', units: 12, grade: 'B' },
      { code: '80-100', title: 'Introduction to Philosophy', units: 9, grade: 'P' },
    ],
  },
  {
    term: 'Fall 2025', short: 'F25', courses: [
      { code: '18-220', title: 'Electronic Devices and Analog Circuits', units: 12, grade: 'B' },
      { code: '18-240', title: 'Structure and Design of Digital Systems', units: 12, grade: 'A' },
      { code: '21-259', title: 'Calculus in Three Dimensions', units: 10, grade: 'A' },
      { code: '15-151', title: 'Mathematical Foundations for Computer Science', units: 12, grade: 'B' },
    ],
  },
  {
    term: 'Spring 2026', short: 'S26', courses: [
      { code: '18-202', title: 'Mathematical Foundations of Electrical Engineering', units: 12, grade: 'A' },
      { code: '18-349', title: 'Introduction to Embedded Systems', units: 12, grade: 'B' },
      { code: '36-217', title: 'Probability Theory and Random Processes', units: 9, grade: 'A' },
      { code: '85-211', title: 'Cognitive Psychology', units: 9, grade: 'A' },
    ],
  },
  {
    term: 'Fall 2026', short: 'F26', courses: fall2026.map(c => ({ code: c.code, title: c.title, units: c.units, grade: null, midterm: c.midterm })),
  },
]

export const transferCredit = [
  { source: 'AP Chemistry', score: '5', code: '09-105', title: 'Introduction to Modern Chemistry I', units: 10 },
  { source: 'AP Statistics', score: '4', code: '36-200', title: 'Reasoning with Data', units: 9 },
]

export const vouchers = { available: 1, used: [{ term: 'Spring 2025', code: '80-100', action: 'Changed to pass/no pass', date: 'Mar 19, 2025' }] }

export const waitlistHistory = [
  { term: 'Spring 2027', code: '05-391', title: 'Designing Human-Centered Software', outcome: 'Waiting, position 3 of 18' },
  { term: 'Fall 2026', code: '18-290', title: 'Signals and Systems', outcome: 'Registered on Aug 24' },
  { term: 'Fall 2025', code: '15-151', title: 'Mathematical Foundations for Computer Science', outcome: 'Registered on Apr 14' },
  { term: 'Spring 2025', code: '57-173', title: 'Survey of Western Music History', outcome: 'Removed when the add period ended' },
]

export const droppedCourses = [
  { term: 'Fall 2025', code: '39-210', title: 'Experiential Learning I', units: 1, date: 'Sep 12, 2025', how: 'Dropped before the add deadline' },
  { term: 'Spring 2025', code: '73-102', title: 'Principles of Microeconomics', units: 9, date: 'Feb 3, 2025', how: 'Dropped before the add deadline' },
]

export const enrollment = [
  { term: 'Spring 2027', status: 'Registered', units: 42, level: 'Full time' },
  { term: 'Fall 2026', status: 'Enrolled', units: 44, level: 'Full time' },
  { term: 'Spring 2026', status: 'Completed', units: 42, level: 'Full time' },
  { term: 'Fall 2025', status: 'Completed', units: 46, level: 'Full time' },
  { term: 'Spring 2025', status: 'Completed', units: 55, level: 'Full time' },
  { term: 'Fall 2024', status: 'Completed', units: 46, level: 'Full time' },
]

export type KeyDate = { date: string; end?: string; label: string; kind: 'academic' | 'money' | 'campus'; mine: boolean; note?: string }

// Loosely based on the public 2026–27 calendar, but treat every date as made up.
export const keyDates: KeyDate[] = [
  { date: '2026-11-16', end: '2026-11-20', label: 'Spring registration week', kind: 'academic', mine: false },
  { date: '2026-12-04', label: 'Last day of fall classes', kind: 'academic', mine: true },
  { date: '2026-12-07', end: '2026-12-13', label: 'Final exams', kind: 'academic', mine: true, note: 'You have 3 finals and 1 final paper.' },
  { date: '2026-12-10', label: 'Sign up to stay in housing over break', kind: 'campus', mine: true },
  { date: '2026-12-14', label: 'Make-up exam day', kind: 'academic', mine: false, note: 'Only if your instructor moves your final here.' },
  { date: '2026-12-21', label: 'Final grades posted', kind: 'academic', mine: true },
  { date: '2027-01-04', label: 'Spring bill due', kind: 'money', mine: true },
  { date: '2027-01-15', label: 'Residence halls reopen', kind: 'campus', mine: true },
  { date: '2027-01-19', label: 'Spring classes begin', kind: 'academic', mine: true },
  { date: '2027-02-01', label: 'Last day to add spring courses', kind: 'academic', mine: true },
  { date: '2027-03-01', label: 'Last day to drop a course without a W', kind: 'academic', mine: true },
  { date: '2027-03-08', end: '2027-03-12', label: 'Spring break', kind: 'academic', mine: true },
  { date: '2027-04-05', label: 'Last day for pass/no pass or withdrawal', kind: 'academic', mine: true },
  { date: '2027-04-12', end: '2027-04-16', label: 'Fall 2027 registration week', kind: 'academic', mine: true },
  { date: '2027-04-30', label: 'Last day of spring classes', kind: 'academic', mine: true },
  { date: '2027-05-03', end: '2027-05-09', label: 'Spring final exams', kind: 'academic', mine: true },
  { date: '2027-05-16', label: 'Commencement', kind: 'academic', mine: false },
]

// Finances
export type Txn = { date: string; term: string; description: string; amount: number; kind: 'charge' | 'aid' | 'payment' | 'refund' }

export const accountActivity: Txn[] = [
  { date: '2026-07-15', term: 'Fall 2026', description: 'Tuition', amount: 34790, kind: 'charge' },
  { date: '2026-07-15', term: 'Fall 2026', description: 'Technology fee', amount: 225, kind: 'charge' },
  { date: '2026-07-15', term: 'Fall 2026', description: 'Student activities fee', amount: 154, kind: 'charge' },
  { date: '2026-07-15', term: 'Fall 2026', description: 'Port Authority transit fee', amount: 90, kind: 'charge' },
  { date: '2026-07-15', term: 'Fall 2026', description: 'Housing, Morewood Gardens double', amount: 5690, kind: 'charge' },
  { date: '2026-07-15', term: 'Fall 2026', description: 'Dining, Block 175 plan', amount: 3350, kind: 'charge' },
  { date: '2026-08-10', term: 'Fall 2026', description: 'Payment from PNC checking', amount: -18049, kind: 'payment' },
  { date: '2026-08-20', term: 'Fall 2026', description: 'Carnegie Mellon Grant', amount: -22000, kind: 'aid' },
  { date: '2026-08-20', term: 'Fall 2026', description: 'Federal Direct Subsidized Loan', amount: -1750, kind: 'aid' },
  { date: '2026-08-20', term: 'Fall 2026', description: 'Pittsburgh Foundation Scholarship', amount: -2500, kind: 'aid' },
  { date: '2026-12-01', term: 'Spring 2027', description: 'Tuition', amount: 34790, kind: 'charge' },
  { date: '2026-12-01', term: 'Spring 2027', description: 'Technology fee', amount: 225, kind: 'charge' },
  { date: '2026-12-01', term: 'Spring 2027', description: 'Student activities fee', amount: 154, kind: 'charge' },
  { date: '2026-12-01', term: 'Spring 2027', description: 'Port Authority transit fee', amount: 90, kind: 'charge' },
  { date: '2026-12-01', term: 'Spring 2027', description: 'Housing, Morewood Gardens double', amount: 5690, kind: 'charge' },
  { date: '2026-12-01', term: 'Spring 2027', description: 'Dining, Block 175 plan', amount: 3350, kind: 'charge' },
]

export const anticipatedAid = [
  { term: 'Spring 2027', description: 'Carnegie Mellon Grant', amount: 22000 },
  { term: 'Spring 2027', description: 'Federal Direct Subsidized Loan', amount: 1750 },
  { term: 'Spring 2027', description: 'Pittsburgh Foundation Scholarship', amount: 2500 },
]

export const invoices = [
  { id: 'INV-270114', term: 'Spring 2027', issued: '2026-12-01', due: '2027-01-04', status: 'Open' as const },
  { id: 'INV-260712', term: 'Fall 2026', issued: '2026-07-15', due: '2026-08-12', status: 'Paid' as const },
  { id: 'INV-251201', term: 'Spring 2026', issued: '2025-12-01', due: '2026-01-05', status: 'Paid' as const },
  { id: 'INV-250714', term: 'Fall 2025', issued: '2025-07-14', due: '2025-08-13', status: 'Paid' as const },
]

export const bankAccounts = [
  { id: 'pnc', name: 'PNC Bank checking', last4: '4417', owner: 'Diana Caballero', usedFor: ['Payments', 'Refunds'], added: 'Jul 2, 2024' },
  { id: 'cu', name: 'Clearview FCU savings', last4: '0932', owner: 'Elena Caballero', usedFor: ['Payments'], added: 'Aug 1, 2025' },
]

export const bankActivity = [
  { date: '2026-08-10', account: 'PNC Bank checking ••4417', description: 'Fall 2026 payment', amount: -18049, status: 'Cleared' },
  { date: '2026-01-04', account: 'PNC Bank checking ••4417', description: 'Spring 2026 payment', amount: -17240, status: 'Cleared' },
  { date: '2025-09-15', account: 'PNC Bank checking ••4417', description: 'Refund of credit balance', amount: 412.5, status: 'Deposited' },
  { date: '2025-08-12', account: 'Clearview FCU savings ••0932', description: 'Fall 2025 payment', amount: -17690, status: 'Cleared' },
]

export const loans = [
  { year: '2024–25', type: 'Federal Direct Subsidized', amount: 3500, servicer: 'MOHELA' },
  { year: '2025–26', type: 'Federal Direct Subsidized', amount: 4500, servicer: 'MOHELA' },
  { year: '2026–27', type: 'Federal Direct Subsidized', amount: 3500, servicer: 'MOHELA', note: 'Fall disbursed, spring scheduled' },
]

export const form1098T = [
  { year: 2025, box1: 36880, box5: 51000, available: 'Jan 30, 2026' },
  { year: 2024, box1: 17690, box5: 25500, available: 'Jan 31, 2025' },
]

export const earnings = [
  { year: 2025, employer: 'University Libraries, Hunt Library circulation desk', gross: 3210.75, withheld: 48.16 },
  { year: 2024, employer: 'University Libraries, Hunt Library circulation desk', gross: 1388.0, withheld: 0 },
]

// Campus life
export const housing = [
  { term: 'Spring 2027', building: 'Morewood Gardens', room: 'E-412', type: 'Double', roommate: 'Priya Natarajan', moveIn: 'Jan 8, 2027' },
  { term: 'Fall 2026', building: 'Morewood Gardens', room: 'E-412', type: 'Double', roommate: 'Priya Natarajan', moveIn: 'Aug 21, 2026' },
]

export const dining = { plan: 'Block 175', blocksTotal: 175, blocksLeft: 23, dineXtra: 500, dineXtraLeft: 61.4, flex: 0 }

export const idCard = { status: 'Active', issued: 'Aug 22, 2024', photoOnFile: true, mobileId: true, building: 'Card works at your residence hall and Gates Hillman Center after hours' }

export const insurance = { status: 'Waived', detail: 'You waived the Student Health Insurance Plan for 2026–27 and showed proof of coverage through a family plan.', decided: 'Aug 2, 2026', deadline: 'Waivers for 2027–28 open in July 2027' }

export type Contact = { name: string; relation: string; phone: string; email: string; emergency: boolean; proxy: boolean }
export const emergencyContacts: Contact[] = [
  { name: 'Elena Caballero', relation: 'Mother', phone: '(305) 555-0192', email: 'elena.caballero@example.com', emergency: true, proxy: true },
  { name: 'Marco Caballero', relation: 'Father', phone: '(305) 555-0177', email: 'm.caballero@example.com', emergency: true, proxy: false },
]

export const addresses = {
  campus: { line1: 'Morewood Gardens E-412', line2: '1060 Morewood Avenue', city: 'Pittsburgh, PA 15213', mail: 'SMC 1234, 5032 Forbes Avenue, Pittsburgh, PA 15213' },
  permanent: { line1: '1200 Example Avenue', line2: '', city: 'Miami, FL 33101', mail: '' },
}

export const contacts = [
  { who: 'Academic advisor', name: 'Dr. Lena Marsh', detail: 'Electrical and Computer Engineering', email: 'lmarsh@example.edu', phone: '412-268-0000' },
  { who: 'ECE undergraduate office', name: 'Hamerschlag Hall A200', detail: 'Degree questions, petitions, course approvals', email: 'ece-ugrad@example.edu', phone: '412-268-0001' },
  { who: 'The HUB', name: 'Warner Hall, first floor', detail: 'Billing, financial aid, registration and transcripts', email: 'thehub@example.edu', phone: '412-268-8186' },
  { who: 'Housing services', name: 'Morewood Gardens E-tower', detail: 'Room changes, maintenance, move-in', email: 'housing@example.edu', phone: '412-268-2139' },
  { who: 'Dining services', name: 'Cohon University Center', detail: 'Meal plans and DineXtra', email: 'dining@example.edu', phone: '412-268-2140' },
  { who: 'Disability Resources', name: 'Cohon University Center 105', detail: 'Accommodations and exam scheduling', email: 'access@example.edu', phone: '412-268-6121' },
]

export const documents = [
  { name: 'Spring 2027 invoice', date: '2026-12-01', size: '84 KB' },
  { name: 'Fall 2026 enrollment verification', date: '2026-09-18', size: '61 KB' },
  { name: '2025 1098-T tuition statement', date: '2026-01-30', size: '112 KB' },
  { name: 'Fall 2026 invoice', date: '2026-07-15', size: '82 KB' },
  { name: 'Housing agreement 2026–27', date: '2026-04-02', size: '230 KB' },
  { name: '2024 1098-T tuition statement', date: '2025-01-31', size: '109 KB' },
]

export const transcriptOrders = [
  { date: 'Oct 3, 2026', to: 'Summer internship application, Medtronic', type: 'Electronic', status: 'Delivered Oct 3' },
  { date: 'Feb 14, 2026', to: 'Diana Caballero (personal copy)', type: 'Electronic', status: 'Delivered Feb 14' },
]

export const otherSites = [
  { label: 'Academic calendar', href: 'https://www.cmu.edu/hub/calendar/index.html' },
  { label: 'Canvas', href: 'https://www.cmu.edu/canvas/' },
  { label: 'CMU directory', href: 'https://www.cmu.edu/directory-contact/index.html' },
  { label: 'Consumer information', href: 'https://www.cmu.edu/hub/consumer-information/index.html' },
  { label: 'Dining services', href: 'https://www.cmu.edu/dining/' },
  { label: 'Final exam schedule', href: 'https://www.cmu.edu/hub/docs/final-exams.pdf' },
  { label: 'Housing and Residential Education', href: 'https://www.cmu.edu/housing/' },
  { label: 'HUB forms and documents', href: 'https://www.cmu.edu/hub/forms.html' },
  { label: 'ID cards', href: 'https://www.cmu.edu/idplus/' },
  { label: 'My Plaid Student', href: 'https://www.cmu.edu/hub/MyPlaidStudent/index.html' },
  { label: 'Office of International Education', href: 'https://www.cmu.edu/oie/' },
  { label: 'Schedule of classes', href: 'https://enr-apps.as.cmu.edu/open/SOC/SOCServlet' },
  { label: 'Stellic degree audit', href: 'https://academicaudit.andrew.cmu.edu/' },
  { label: 'Student Affairs', href: 'https://www.cmu.edu/student-affairs/' },
  { label: 'Student Financial Services', href: 'https://www.cmu.edu/sfs/' },
  { label: 'Student privacy and FERPA', href: 'https://www.cmu.edu/hub/privacy/index.html' },
  { label: 'Summer studies', href: 'https://coursecatalog.web.cmu.edu/' },
  { label: 'Undergraduate catalog', href: 'https://coursecatalog.web.cmu.edu/' },
  { label: 'University Health Services', href: 'https://www.cmu.edu/health-services/' },
  { label: 'University policies', href: 'https://www.cmu.edu/policies/' },
  { label: 'University Registrar', href: 'https://www.cmu.edu/hub/registrar/index.html' },
  { label: 'Faculty course evaluations', href: 'https://www.cmu.edu/hub/fce/' },
]

