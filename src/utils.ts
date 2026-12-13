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

const todayNoon = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate(), 12)
export const todayIso = () => `${TODAY.getFullYear()}-${String(TODAY.getMonth() + 1).padStart(2, '0')}-${String(TODAY.getDate()).padStart(2, '0')}`
export const daysUntil = (iso: string) => Math.round((parseDate(iso).getTime() - todayNoon.getTime()) / 86400000)
export const relDay = (iso: string) => {
  const n = daysUntil(iso)
  if (n === 0) return 'today'
  if (n === 1) return 'tomorrow'
  if (n === -1) return 'yesterday'
  return n > 0 ? `in ${n} days` : `${-n} days ago`
}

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

// Calendar files (.ics) that open in Apple, Google or Outlook calendar
export type CalEvent = { title: string; date: string; time?: string; minutes?: number; end?: string; location?: string; note?: string }

function icsStamp(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`
}

function parseTime(t: string) {
  const [, h, m, ap] = t.match(/(\d+):?(\d+)?\s*(AM|PM)/i) ?? []
  let hh = Number(h) % 12
  if (/pm/i.test(ap)) hh += 12
  return [hh, Number(m ?? 0)]
}

export function downloadIcs(filename: string, events: CalEvent[]) {
  const esc = (s: string) => s.replace(/[,;]/g, m => '\\' + m).replace(/\n/g, '\\n')
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SIO redesign//EN']
  events.forEach((e, i) => {
    lines.push('BEGIN:VEVENT', `UID:${e.date}-${i}-${e.title.replace(/\W/g, '')}@sio-redesign`, `DTSTAMP:${icsStamp(new Date())}`)
    if (e.time) {
      const [h, m] = parseTime(e.time)
      const start = new Date(`${e.date}T00:00:00`)
      start.setHours(h, m)
      const end = new Date(start.getTime() + (e.minutes ?? 180) * 60000)
      lines.push(`DTSTART:${icsStamp(start)}`, `DTEND:${icsStamp(end)}`)
    } else {
      const next = (iso: string) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10).replace(/-/g, '') }
      lines.push(`DTSTART;VALUE=DATE:${e.date.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${next(e.end ?? e.date)}`)
    }
    lines.push(`SUMMARY:${esc(e.title)}`)
    if (e.location) lines.push(`LOCATION:${esc(e.location)}`)
    if (e.note) lines.push(`DESCRIPTION:${esc(e.note)}`)
    lines.push('END:VEVENT')
  })
  lines.push('END:VCALENDAR')
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function downloadSample(name: string, issued: string) {
  const blob = new Blob([`SIO REDESIGN - SAMPLE ONLY\n\n${name}\nIssued: ${issued}\n\nThis is a fictional demonstration file, not a CMU document or official record.\n`], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `sample-${name.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.txt`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
