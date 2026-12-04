// Spring 2027 course search data. Course numbers and titles follow CMU's public catalog style,
// but instructors, seats, rooms and course evaluation numbers are all made up.
import { catalog as planCatalog, type Course, type Day, type Meeting } from './data'

export type Section = {
  id: string
  instructor: string
  meetings: Meeting[]
  seats: number      // taken
  cap: number
  waitlist: number
  mode: 'In person' | 'Remote' | 'Hybrid'
}

export type SearchCourse = {
  code: string
  title: string
  dept: string
  units: number
  desc: string
  hours: number      // average hours a week from course evaluations
  rating: number     // overall course rating out of 5
  sections: Section[]
}

export const departments: Record<string, string> = {
  '03': 'Biological Sciences', '05': 'Human-Computer Interaction', '09': 'Chemistry', '15': 'Computer Science',
  '18': 'Electrical and Computer Engineering', '21': 'Mathematical Sciences', '24': 'Mechanical Engineering',
  '33': 'Physics', '36': 'Statistics and Data Science', '39': 'Engineering Interdisciplinary', '42': 'Biomedical Engineering',
  '57': 'Music', '60': 'Art', '70': 'Business Administration', '76': 'English', '79': 'History', '80': 'Philosophy',
  '82': 'Modern Languages', '85': 'Psychology',
}

// "MW 14:00-15:20 Hamerschlag B103" -> Meeting
function m(kind: Meeting['kind'], section: string, spec: string): Meeting {
  const [days, times, ...room] = spec.split(' ')
  const [start, end] = times.split('-')
  return { kind, section, days: days.split('') as Day[], start, end, room: room.join(' ') }
}

type Raw = [code: string, title: string, units: number, hours: number, rating: number, desc: string, sections: Section[]]

const S = (id: string, instructor: string, seats: number, cap: number, meetings: Meeting[], waitlist = 0, mode: Section['mode'] = 'In person'): Section =>
  ({ id, instructor, seats, cap, waitlist, mode, meetings })

const raw: Raw[] = [
  ['18-341', 'Logic Design and Verification', 12, 12.4, 4.1, 'Design and verify digital systems with SystemVerilog, testbenches and formal methods.', [
    S('A', 'Owen Whitlock', 61, 64, [m('Lecture', 'A', 'MW 14:00-15:20 Hamerschlag 1107')]),
  ]],
  ['18-310', 'Fundamentals of Semiconductor Devices', 12, 10.8, 3.9, 'How diodes, transistors and solar cells work, from band theory to device models.', [
    S('1', 'Sofia Lindqvist', 40, 60, [m('Lecture', '1', 'TR 11:00-12:20 Wean Hall 7500'), m('Recitation', 'A', 'F 11:00-11:50 Hamerschlag 1112')]),
    S('2', 'Sofia Lindqvist', 22, 30, [m('Lecture', '1', 'TR 11:00-12:20 Wean Hall 7500'), m('Recitation', 'B', 'F 13:00-13:50 Hamerschlag 1112')]),
  ]],
  ['18-447', 'Introduction to Computer Architecture', 12, 15.2, 4.3, 'Pipelining, caches, out-of-order execution and memory systems. Build a processor in teams.', [
    S('A', 'Daniel Strauss', 118, 120, [m('Lecture', 'A', 'MW 14:00-15:20 Wean Hall 7500'), m('Recitation', 'A', 'F 14:00-14:50 Hamerschlag B131')], 9),
  ]],
  ['18-461', 'Introduction to Machine Learning for Engineers', 12, 11.6, 4.0, 'Regression, classification, neural networks and the math behind them, with engineering datasets.', [
    S('1', 'Arjun Mehta', 140, 160, [m('Lecture', '1', 'MW 12:30-13:50 Hamerschlag B131')]),
  ]],
  ['18-349', 'Introduction to Embedded Systems', 12, 14.1, 4.2, 'Program microcontrollers in C and assembly: interrupts, timers, drivers and a small real-time OS.', [
    S('1', 'Ines Calder', 72, 72, [m('Lecture', '1', 'TR 13:00-14:20 Scaife Hall 125')], 14),
  ]],
  ['18-370', 'Fundamentals of Control', 12, 9.4, 3.8, 'Feedback, stability and controller design for continuous and discrete systems.', [
    S('A', 'Ruth Abernathy', 33, 50, [m('Lecture', 'A', 'TR 09:30-10:50 Hamerschlag 1112')]),
  ]],
  ['18-491', 'Fundamentals of Signal Processing', 12, 10.2, 4.4, 'Sampling, the DFT, filter design and spectral analysis, with labs in Python.', [
    S('A', 'Meera Iyer', 45, 55, [m('Lecture', 'A', 'MW 10:00-11:20 Scaife Hall 219')]),
  ]],
  ['18-500', 'ECE Design Experience', 12, 16.8, 4.0, 'Capstone. Teams scope, build and demo a full hardware and software system.', [
    S('A', 'Owen Whitlock', 88, 96, [m('Lecture', 'A', 'MW 16:00-17:50 Hamerschlag B103')]),
  ]],
  ['42-302', 'Biomedical Engineering Systems Modeling and Analysis', 9, 9.1, 3.7, 'Model physiological systems with differential equations and fit models to data.', [
    S('A', 'Grace Whitfield', 39, 45, [m('Lecture', 'A', 'MWF 10:00-10:50 Doherty Hall 1212')]),
  ]],
  ['42-401', 'Foundation of BME Design', 6, 6.5, 4.2, 'User needs, specifications and prototyping for medical devices.', [
    S('A', 'Lucas Brandt', 40, 40, [m('Lecture', 'A', 'TR 15:30-16:50 Scott Hall 5201')], 6),
  ]],
  ['42-444', 'Medical Devices', 9, 7.8, 4.5, 'How medical devices are designed, tested and approved, with case studies from industry.', [
    S('A', 'Lucas Brandt', 28, 40, [m('Lecture', 'A', 'MW 15:30-16:50 Scott Hall 5201')]),
  ]],
  ['42-630', 'Introduction to Neuroscience for Engineers', 12, 10.4, 4.6, 'Neurons, circuits and neural signals, and how engineers record and stimulate them.', [
    S('A', 'Priya Raman', 51, 60, [m('Lecture', 'A', 'TR 12:30-13:50 Gates Hillman 4215')]),
  ]],
  ['42-611', 'Engineering Biomaterials', 12, 8.9, 3.9, 'Materials used in implants and devices, and how the body responds to them.', [
    S('A', 'Grace Whitfield', 18, 35, [m('Lecture', 'A', 'MW 09:00-10:20 Scott Hall 5201')]),
  ]],
  ['15-281', 'Artificial Intelligence: Representation and Problem Solving', 12, 11.9, 4.2, 'Search, logic, probabilistic reasoning, planning and reinforcement learning.', [
    S('1', 'Nora Castillo', 250, 260, [m('Lecture', '1', 'TR 11:00-12:20 Gates Hillman 4401')]),
  ]],
  ['15-213', 'Introduction to Computer Systems', 12, 14.6, 4.3, 'How programs run: data representation, assembly, memory, processes, networking and concurrency.', [
    S('1', 'Paul Hendricks', 300, 300, [m('Lecture', '1', 'TR 12:30-13:50 Gates Hillman 4401')], 22),
  ]],
  ['15-388', 'Practical Data Science', 9, 8.7, 4.1, 'Collect, clean, analyze and visualize real data with Python.', [
    S('A', 'Zoe Hartman', 190, 200, [m('Lecture', 'A', 'MW 15:30-16:50 Doherty Hall 2315')]),
  ]],
  ['05-391', 'Designing Human-Centered Software', 12, 9.6, 4.4, 'Contextual inquiry, prototyping and usability testing, in teams with real clients.', [
    S('A', 'Leah Okonjo', 48, 48, [m('Lecture', 'A', 'TR 14:00-15:20 Newell-Simon 3002')], 18),
    S('B', 'Leah Okonjo', 40, 48, [m('Lecture', 'B', 'MW 12:30-13:50 Newell-Simon 3002')]),
  ]],
  ['05-418', 'Design Educational Games', 12, 9.1, 4.3, 'Design, build and test games that teach.', [
    S('A', 'Simone Achebe', 20, 30, [m('Lecture', 'A', 'TR 15:30-16:50 Newell-Simon 3002')]),
  ]],
  ['21-260', 'Differential Equations', 9, 7.2, 3.6, 'First and second order equations, systems, Laplace transforms and applications.', [
    S('1', 'Marcus Ferreira', 110, 140, [m('Lecture', '1', 'MWF 09:00-09:50 Doherty Hall 1212')]),
    S('2', 'Alicia Romero', 95, 140, [m('Lecture', '2', 'MWF 13:00-13:50 Doherty Hall 1212')]),
  ]],
  ['21-268', 'Multidimensional Calculus', 11, 9.8, 3.9, 'Calculus of several variables with an emphasis on proof.', [
    S('1', 'Tomas Varga', 70, 90, [m('Lecture', '1', 'MWF 10:00-10:50 Wean Hall 7500')]),
  ]],
  ['36-226', 'Introduction to Statistical Inference', 9, 8.4, 3.8, 'Estimation, confidence intervals, hypothesis tests and regression.', [
    S('A', 'Helen Marsh', 85, 120, [m('Lecture', 'A', 'TR 09:30-10:50 Porter Hall 100')]),
  ]],
  ['33-228', 'Electronics I', 10, 8.1, 4.0, 'Circuits, op amps and transistors, with weekly labs.', [
    S('A', 'Victor Nash', 30, 32, [m('Lecture', 'A', 'MW 13:00-14:20 Wean Hall 7316')]),
  ]],
  ['24-271', 'Engineering Computation', 12, 10.3, 3.7, 'Numerical methods for engineers in MATLAB and Python.', [
    S('A', 'Rafael Ortiz', 66, 80, [m('Lecture', 'A', 'TR 08:00-09:20 Scaife Hall 125')]),
  ]],
  ['03-151', 'Honors Modern Biology', 10, 7.6, 4.0, 'Cell and molecular biology for students in science and engineering.', [
    S('A', 'Naomi Feld', 140, 180, [m('Lecture', 'A', 'MWF 11:00-11:50 Doherty Hall 2210')]),
  ]],
  ['09-217', 'Organic Chemistry I', 9, 9.9, 3.6, 'Structure, bonding and reactions of carbon compounds.', [
    S('A', 'Owen Pratt', 160, 200, [m('Lecture', 'A', 'MWF 09:00-09:50 Doherty Hall 2315')]),
  ]],
  ['39-250', 'Mechatronic Design', 12, 13.0, 4.5, 'Build robots that sense and move, from motors and sensors to control code.', [
    S('A', 'Felix Moreau', 36, 36, [m('Lecture', 'A', 'TR 15:30-17:20 Hamerschlag 1206')], 11),
  ]],
  ['60-223', 'Introduction to Physical Computing', 10, 9.7, 4.7, 'Make interactive objects with Arduino, sensors and fabrication tools.', [
    S('A', 'Felix Moreau', 18, 18, [m('Lecture', 'A', 'TR 08:00-09:50 Hunt Library A10')], 7),
    S('B', 'Jun Takeda', 14, 18, [m('Lecture', 'B', 'MW 18:00-19:50 Hunt Library A10')]),
  ]],
  ['70-311', 'Organizational Behavior', 9, 5.8, 4.0, 'How people and teams work inside organizations.', [
    S('B', 'Hannah Park', 52, 60, [m('Lecture', 'B', 'TR 14:00-15:20 Tepper Quad 1403')]),
  ]],
  ['70-415', 'Introduction to Entrepreneurship for Engineers', 9, 6.4, 4.4, 'Find a problem worth solving and pitch a business around it.', [
    S('A', 'Julian Brooks', 41, 45, [m('Lecture', 'A', 'MW 18:30-19:50 Tepper Quad 2000')]),
  ]],
  ['76-270', 'Writing for the Professions', 9, 6.1, 4.2, 'Memos, proposals and reports for workplace readers.', [
    S('C', 'Amelia Grant', 20, 22, [m('Lecture', 'C', 'TR 10:00-11:20 Baker Hall 235A')]),
  ]],
  ['79-104', 'Global Histories', 9, 5.5, 4.1, 'World history through migration, trade and empire.', [
    S('D', 'Ruth Abernathy', 30, 40, [m('Lecture', 'D', 'MWF 12:00-12:50 Baker Hall A51')]),
  ]],
  ['80-150', 'Nature of Reason', 9, 5.9, 4.0, 'Logic and argument, from syllogisms to proofs.', [
    S('A', 'Ezra Lyons', 88, 120, [m('Lecture', 'A', 'TR 09:30-10:50 Baker Hall A51')]),
  ]],
  ['82-171', 'Elementary Japanese I', 12, 8.3, 4.6, 'Speaking, reading and writing for beginners.', [
    S('A', 'Aiko Mori', 19, 20, [m('Lecture', 'A', 'MTWR 10:00-10:50 Baker Hall 140')]),
  ]],
  ['82-142', 'Elementary Spanish II', 12, 7.4, 4.5, 'Builds on Elementary Spanish I with conversation and culture.', [
    S('B', 'Lucia Vargas', 16, 20, [m('Lecture', 'B', 'MTWR 11:00-11:50 Posner Hall 343')]),
  ]],
  ['85-211', 'Cognitive Psychology', 9, 5.7, 4.3, 'Memory, attention, language and decision making.', [
    S('1', 'Isaac Rowe', 150, 160, [m('Lecture', '1', 'MW 15:30-16:50 Baker Hall A51')]),
  ]],
  ['57-173', 'Survey of Western Music History', 9, 5.2, 4.1, 'Western music from the Middle Ages to the present.', [
    S('A', 'Clara Benson', 70, 90, [m('Lecture', 'A', 'MWF 13:00-13:50 College of Fine Arts 157')]),
  ]],
]

export const courses: SearchCourse[] = raw.map(([code, title, units, hours, rating, desc, sections]) => ({
  code, title, units, hours, rating, desc, sections, dept: code.slice(0, 2),
}))

export const toCourse = (c: SearchCourse, sectionId?: string): Course => {
  const s = c.sections.find(x => x.id === sectionId) ?? c.sections[0]
  return { code: c.code, title: c.title, units: c.units, instructor: s.instructor, meetings: s.meetings, mode: s.mode }
}

export const searchCourse = (code: string) => courses.find(c => c.code === code)

// A plan entry is "18-447" or "18-447|A"
export function courseFromKey(key: string): Course {
  const [code, section] = key.split('|')
  const sc = searchCourse(code)
  if (sc && section) return toCourse(sc, section)
  return planCatalog.find(c => c.code === code) ?? (sc ? toCourse(sc) : planCatalog[0])
}

export const seatState = (s: Section) =>
  s.seats < s.cap ? { tone: 'good' as const, text: `${s.cap - s.seats} of ${s.cap} seats open` }
    : { tone: 'wait' as const, text: `Full, ${s.waitlist} on the waitlist` }
