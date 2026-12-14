import { useMemo, useState, type CSSProperties } from 'react'
import { CalendarPlus, Check } from 'lucide-react'
import { fall2026 } from '../data'
import { courses } from '../catalog'
import { date, daysUntil, downloadIcs, relDay, type CalEvent } from '../utils'
import { colorFor, Page, Section } from '../components/ui'

const FIRST = '2026-12-07'
const DAYS = 7
const SLOTS = ['8:30 AM', '1:00 PM', '5:30 PM']
const ROOMS = ['Wean Hall 7500', 'Doherty Hall 2315', 'Porter Hall 100', 'Baker Hall A51', 'Gates Hillman 4401', 'Scaife Hall 125', 'Posner Hall 152', 'McConomy Auditorium', 'Hamerschlag B103', 'Tepper Quad 1403']

const dayIso = (i: number) => {
  const d = new Date(`${FIRST}T12:00:00`)
  d.setDate(d.getDate() + i)
  return d.toISOString().slice(0, 10)
}

export type FinalItem = { code: string; title: string; date: string; time: string; room: string; kind: 'exam' | 'paper'; color: string }

export function myFinals(): FinalItem[] {
  const items: FinalItem[] = []
  fall2026.forEach((c, i) => {
    if (c.finalExam) items.push({ code: c.code, title: c.title, ...c.finalExam, kind: 'exam', color: colorFor(i) })
    else if (c.finalPaper) items.push({ code: c.code, title: c.title, date: c.finalPaper.date, time: c.finalPaper.time, room: 'Submit on Canvas', kind: 'paper', color: colorFor(i) })
  })
  return items.sort((a, b) => a.date.localeCompare(b.date))
}

const toEvent = (f: FinalItem): CalEvent => ({
  title: f.kind === 'exam' ? `${f.code} final exam` : `${f.code} final paper due`,
  date: f.date, time: f.time, minutes: f.kind === 'exam' ? 180 : 15, location: f.room, note: f.title,
})

// The week of finals as seven columns. Used here and on the home page.
export function FinalsWeek({ compact = false }: { compact?: boolean }) {
  const finals = myFinals()
  const all = Array.from({ length: DAYS }, (_, i) => dayIso(i))
  const busy = all.filter(iso => finals.some(f => f.date === iso))
  const free = all.filter(iso => !busy.includes(iso)).map(iso => { const d = new Date(`${iso}T12:00:00`); return `${d.toLocaleDateString('en-US', { weekday: 'short' })} ${d.getDate()}` })
  const shownDays = compact ? busy : all
  return (
    <>
    <div className={`finals-week ${compact ? 'is-compact' : ''}`} style={compact ? ({ '--cols': busy.length } as CSSProperties) : undefined}>
      {shownDays.map(iso => {
        const today = finals.filter(f => f.date === iso)
        const d = new Date(`${iso}T12:00:00`)
        return (
          <div key={iso} className={`finals-day ${today.length ? '' : 'is-free'}`}>
            <div className="finals-date">
              <span>{d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
              <strong>{d.getDate()}</strong>
            </div>
            {today.length === 0 && <div className="muted small">Free</div>}
            {today.map(f => (
              <div key={f.code} className={`final ${f.color}`}>
                <strong>{f.code}</strong>
                <span>{f.kind === 'paper' ? `Paper due ${f.time}` : f.time}</span>
                <span>{f.room}</span>
              </div>
            ))}
          </div>
        )
      })}
    </div>
    {compact && free.length > 0 && <p className="muted small" style={{ marginTop: 12 }}>No finals {free.join(', ').replace(/, ([^,]*)$/, ' or $1')}.</p>}
    </>
  )
}

function allFinals() {
  // Made-up slots for every course, standing in for the 16-page PDF
  const rows = courses.map((c, i) => ({
    code: c.code, title: c.title,
    date: dayIso([0, 1, 3, 4, 5, 2, 6][i % 7]),
    time: SLOTS[(i * 5) % 3],
    room: ROOMS[(i * 3) % ROOMS.length],
  }))
  myFinals().filter(f => f.kind === 'exam').forEach(f => {
    // cross-listed courses (like 15-213 and 18-213) share one exam
    const same = rows.filter(x => x.code === f.code || x.title === f.title)
    same.forEach(r => Object.assign(r, { date: f.date, time: f.time, room: f.room }))
    if (!rows.some(x => x.code === f.code)) rows.push({ code: f.code, title: f.title, date: f.date, time: f.time, room: f.room })
  })
  return rows.sort((a, b) => a.code.localeCompare(b.code))
}

export default function Finals() {
  const finals = myFinals()
  const exams = finals.filter(f => f.kind === 'exam')
  const [q, setQ] = useState('')
  const everyone = useMemo(allFinals, [])
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase().replace('-', '')
    if (!t) return everyone.slice(0, 8)
    return everyone.filter(r => `${r.code.replace('-', '')} ${r.title}`.toLowerCase().includes(t))
  }, [q, everyone])

  const overlaps = exams.some((a, i) => exams.some((b, j) => i !== j && a.date === b.date && a.time === b.time))
  const maxPerDay = Math.max(...exams.map(a => exams.filter(b => b.date === a.date).length))
  const next = exams.find(e => daysUntil(e.date) >= 0)

  return (
    <Page
      title="Final exams"
      intro={`Fall final exams are Dec 7 to 13. ${next ? `Your next exam is ${relDay(next.date)}.` : 'Your finals are done.'}`}
      actions={<button className="button" onClick={() => downloadIcs('fall-2026-finals.ics', finals.map(toEvent))}><CalendarPlus size={18} />Add all to calendar</button>}
      notes={[
        { q: 'Exam conflicts', a: <p>If two finals are scheduled at the same time, contact both instructors as soon as possible. One will move you to the make-up exam day, Monday, Dec 14.</p> },
        { q: 'Exam accommodations', a: <p>Students testing with Disability Resources must book finals in the Disability Resources portal at least one week in advance. Your room and time may differ from those listed here.</p> },
        { q: 'Room changes', a: <p>Rooms are confirmed the week before finals. If your room changes, this page is updated and you will receive an email.</p> },
      ]}
    >
      <FinalsWeek />

      <div className="checks" style={{ marginTop: 20 }}>
        <span><Check size={18} />{overlaps ? 'Two of your exams overlap' : 'None of your exams overlap'}</span>
        <span><Check size={18} />{maxPerDay > 1 ? `Up to ${maxPerDay} exams on one day` : 'No more than one exam per day'}</span>
      </div>

      <Section title="Your finals">
        <ul className="rows">
          {finals.map(f => (
            <li key={f.code} className="row">
              <div className="row-main">
                <div className="row-title"><span className={`swatch ${f.color}`} />{f.title}</div>
                <div className="muted small">{f.code}, {f.room}</div>
              </div>
              <div className="num">
                <div>{date(f.date, { weekday: 'short', month: 'short', day: 'numeric' })}, {f.time}</div>
                <button className="text-button small" onClick={() => downloadIcs(`${f.code}-final.ics`, [toEvent(f)])}>Add to calendar</button>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="All final exams">
        <div className="field" style={{ maxWidth: 440, marginBottom: 16 }}>
          <label htmlFor="fq" className="visually-hidden">Course number or name</label>
          <input id="fq" className="input" placeholder="Course number or name, e.g. 15-213" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        {shown.length === 0 ? <p className="muted">No final exam found for "{q}". Some courses have a final paper or project instead.</p> : (
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
            <table>
              <thead><tr><th>Course</th><th>When</th><th className="hide-sm">Room</th></tr></thead>
              <tbody>
                {shown.map(r => (
                  <tr key={r.code}>
                    <td><div className="course-title">{r.title}</div><div className="course-code">{r.code}</div></td>
                    <td className="nowrap">{date(r.date, { weekday: 'short', month: 'short', day: 'numeric' })}<div className="muted small">{r.time}</div></td>
                    <td className="hide-sm">{r.room}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {!q && <p className="muted small" style={{ marginTop: 12 }}>Showing 8 of {everyone.length}. Search by course number or name.</p>}
      </Section>
    </Page>
  )
}
