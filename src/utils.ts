import { accountActivity, anticipatedAid, gradeHistory, TODAY, type Course, type Day, type Grade } from './data'

export const money = (n: number, cents = true) =>
  (n < 0 ? '−' : '') +
  '$' +
  Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 })

export const parseDate = (iso: string) => new Date(iso + 'T12:00:00')

export const date = (iso: string, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }) =>
  parseDate(iso).toLocaleDateString('en-US', opts)

export const shortDate = (iso: string) => date(iso, { month: 'short', day: 'numeric' })
export const weekday = (iso: string) => date(iso, { weekday: 'long', month: 'long', day: 'numeric' })

export const daysUntil = (iso: string) => Math.round((parseDate(iso).getTime() - TODAY.getTime()) / 86400000)

export const time = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const h12 = ((h + 11) % 12) + 1
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, '0')} ${suffix}`
}

export const minutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export const dayList = (days: Day[]) => {
  const names: Record<Day, string> = { M: 'Mon', T: 'Tue', W: 'Wed', R: 'Thu', F: 'Fri' }
  return days.map(d => names[d]).join(', ')
}

export const units = (cs: { units: number }[]) => cs.reduce((a, c) => a + c.units, 0)

// QPA
const points: Partial<Record<Grade, number>> = { A: 4, B: 3, C: 2, D: 1, R: 0 }

export function termQpa(courses: { units: number; grade: Grade | null }[]) {
  let qp = 0
  let factorable = 0
  for (const c of courses) {
    if (c.grade && c.grade in points) {
      qp += points[c.grade]! * c.units
      factorable += c.units
    }
  }
  return { qp, factorable, qpa: factorable ? qp / factorable : null }
}

export function qpaHistory() {
  let qp = 0
  let fu = 0
  return gradeHistory
    .filter(t => t.courses.some(c => c.grade))
    .map(t => {
      const s = termQpa(t.courses)
      qp += s.qp
      fu += s.factorable
      return { term: t.term, short: t.short, semester: s.qpa ?? 0, cumulative: qp / fu, units: units(t.courses) }
    })
}

export const cumulativeQpa = () => {
  const h = qpaHistory()
  return h[h.length - 1].cumulative
}

export const unitsEarned = () =>
  gradeHistory.reduce((a, t) => a + t.courses.filter(c => c.grade && c.grade !== 'R' && c.grade !== 'N' && c.grade !== 'W').reduce((b, c) => b + c.units, 0), 0)

// Balances
export function termBalance(term: string) {
  return accountActivity.filter(t => t.term === term).reduce((a, t) => a + t.amount, 0)
}

export function amountDue(term: string) {
  const aid = anticipatedAid.filter(a => a.term === term).reduce((a, x) => a + x.amount, 0)
  return termBalance(term) - aid
}

// Schedule conflicts, one entry per pair of courses
export function conflicts(courses: Course[]) {
  const found: { a: Course; b: Course; days: Day[]; at: string }[] = []
  for (let i = 0; i < courses.length; i++)
    for (let j = i + 1; j < courses.length; j++) {
      const days: Day[] = []
      let at = ''
      for (const ma of courses[i].meetings)
        for (const mb of courses[j].meetings)
          for (const d of ma.days)
            if (mb.days.includes(d) && minutes(ma.start) < minutes(mb.end) && minutes(mb.start) < minutes(ma.end)) {
              if (!days.includes(d)) days.push(d)
              at = time(minutes(ma.start) > minutes(mb.start) ? ma.start : mb.start)
            }
      if (days.length) found.push({ a: courses[i], b: courses[j], days, at })
    }
  return found
}

export const greeting = () => {
  const h = TODAY.getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}
