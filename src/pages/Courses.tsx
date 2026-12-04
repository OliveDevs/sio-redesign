import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, Search, Star } from 'lucide-react'
import { courses, departments, seatState, toCourse, type SearchCourse } from '../catalog'
import type { Day } from '../data'
import { findCourse, useStore } from '../store'
import { conflicts, dayList, minutes, time } from '../utils'
import { Page, Status } from '../components/ui'

const DAY_KEYS: Day[] = ['M', 'T', 'W', 'R', 'F']
const DAY_SHORT: Record<Day, string> = { M: 'Mon', T: 'Tue', W: 'Wed', R: 'Thu', F: 'Fri' }
type Sort = 'number' | 'rating' | 'hours'

export default function Courses() {
  const { planned, registered, set } = useStore()
  const [q, setQ] = useState('')
  const [dept, setDept] = useState('')
  const [unitsF, setUnitsF] = useState('')
  const [timeF, setTimeF] = useState('')
  const [days, setDays] = useState<Day[]>([])
  const [openOnly, setOpenOnly] = useState(false)
  const [fits, setFits] = useState(false)
  const [sort, setSort] = useState<Sort>('number')
  const [limit, setLimit] = useState(10)

  const mine = registered.map(findCourse)
  const plannedCodes = planned.map(k => k.split('|')[0])

  const clashWith = (c: SearchCourse, sectionId: string) => {
    const course = toCourse(c, sectionId)
    const hit = conflicts([...mine.filter(m => m.code !== c.code), course]).find(x => x.a.code === c.code || x.b.code === c.code)
    return hit ? (hit.a.code === c.code ? hit.b.code : hit.a.code) : null
  }

  const results = useMemo(() => {
    const t = q.trim().toLowerCase()
    const tNum = t.replace('-', '')
    const list = courses.filter(c => {
      if (t && !`${c.code} ${c.code.replace('-', '')} ${c.title} ${c.desc} ${c.sections.map(s => s.instructor).join(' ')}`.toLowerCase().includes(t) && !c.code.replace('-', '').startsWith(tNum)) return false
      if (dept && c.dept !== dept) return false
      if (unitsF === 'small' && c.units > 9) return false
      if (unitsF === 'full' && c.units < 10) return false
      const okSections = c.sections.filter(s => {
        if (openOnly && s.seats >= s.cap) return false
        if (days.length && !s.meetings.every(m => m.days.every(d => days.includes(d)))) return false
        if (timeF) {
          const start = Math.min(...s.meetings.map(m => minutes(m.start)))
          if (timeF === 'morning' && start >= 12 * 60) return false
          if (timeF === 'afternoon' && (start < 12 * 60 || start >= 17 * 60)) return false
          if (timeF === 'evening' && start < 17 * 60) return false
        }
        if (fits && clashWith(c, s.id)) return false
        return true
      })
      return okSections.length > 0
    })
    return list.sort((a, b) => sort === 'rating' ? b.rating - a.rating : sort === 'hours' ? a.hours - b.hours : a.code.localeCompare(b.code))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, dept, unitsF, timeF, days, openOnly, fits, sort, registered])

  const toggleDay = (d: Day) => setDays(ds => ds.includes(d) ? ds.filter(x => x !== d) : [...ds, d])
  const clear = () => { setQ(''); setDept(''); setUnitsF(''); setTimeF(''); setDays([]); setOpenOnly(false); setFits(false) }
  const filtered = q || dept || unitsF || timeF || days.length || openOnly || fits

  return (
    <Page
      title="Find courses"
      intro="Every spring 2027 course, with open seats and what past students said about the workload."
      actions={<Link to="/schedule/plan" className="button button-quiet">Your plan ({planned.length})</Link>}
      bare
    >
      <div className="card">
        <div className="search-big">
          <Search size={20} />
          <input aria-label="Search courses" placeholder="Search by number, name, topic or instructor" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <div className="filters">
          <select className="input" aria-label="Department" value={dept} onChange={e => setDept(e.target.value)}>
            <option value="">All departments</option>
            {Object.entries(departments).sort((a, b) => a[1].localeCompare(b[1])).map(([k, v]) => <option key={k} value={k}>{v} ({k})</option>)}
          </select>
          <select className="input" aria-label="Units" value={unitsF} onChange={e => setUnitsF(e.target.value)}>
            <option value="">Any units</option>
            <option value="small">9 units or fewer</option>
            <option value="full">10 units or more</option>
          </select>
          <select className="input" aria-label="Time of day" value={timeF} onChange={e => setTimeF(e.target.value)}>
            <option value="">Any time</option>
            <option value="morning">Starts before noon</option>
            <option value="afternoon">Starts noon to 5 PM</option>
            <option value="evening">Starts after 5 PM</option>
          </select>
          <select className="input" aria-label="Sort" value={sort} onChange={e => setSort(e.target.value as Sort)}>
            <option value="number">Sort by course number</option>
            <option value="rating">Highest rated first</option>
            <option value="hours">Lightest workload first</option>
          </select>
        </div>
        <div className="filters-row">
          <div className="day-toggle" role="group" aria-label="Only meets on these days">
            <span className="muted small">Only on</span>
            {DAY_KEYS.map(d => <button key={d} aria-pressed={days.includes(d)} onClick={() => toggleDay(d)}>{DAY_SHORT[d]}</button>)}
          </div>
          <label className="choice"><input type="checkbox" checked={openOnly} onChange={e => setOpenOnly(e.target.checked)} />Has open seats</label>
          <label className="choice"><input type="checkbox" checked={fits} onChange={e => setFits(e.target.checked)} />Fits my spring schedule</label>
          {filtered && <button className="text-button" onClick={clear}>Clear filters</button>}
        </div>
      </div>

      <p className="muted" aria-live="polite">{results.length} {results.length === 1 ? 'course' : 'courses'}</p>
      <div className="course-planning-note"><div><strong>Choosing what to take next?</strong><p>Check your remaining degree requirements and future terms in Stellic, then compare sections and build a schedule here. Registration happens in SIO.</p></div><a href="https://academicaudit.andrew.cmu.edu/" target="_blank" rel="noreferrer">Open Stellic <ArrowUpRight size={16} /></a></div>

      {results.length === 0 && (
        <div className="card"><p>Nothing matches these filters. Try fewer days or <button className="text-button" onClick={clear}>clear them all</button>.</p></div>
      )}

      {results.slice(0, limit).map(c => (
        <article key={c.code} className="card course-card">
          <div className="course-card-head">
            <div>
              <h2 className="course-card-title">{c.title}</h2>
              <div className="muted small">{c.code}, {departments[c.dept]}, {c.units} units</div>
            </div>
            <div className="fce" title="Averages from past Faculty Course Evaluations">
              <span><Clock size={16} />{c.hours} hrs a week</span>
              <span><Star size={16} />{c.rating.toFixed(1)} of 5</span>
            </div>
          </div>
          <p className="course-desc">{c.desc}</p>
          <div className="course-availability" aria-label={`Section availability for ${c.code}`}>
            <strong>At a glance</strong>
            {c.sections.map(s => <span key={s.id} className={s.seats < s.cap ? 'availability-open' : 'availability-wait'}>Section {s.id}: {s.seats < s.cap ? `${s.cap - s.seats} seats open` : `full · waitlist ${s.waitlist}`}</span>)}
          </div>
          <ul className="rows sections">
            {c.sections.map(s => {
              const seat = seatState(s)
              const key = `${c.code}|${s.id}`
              const inPlan = planned.includes(key) || (s === c.sections[0] && planned.includes(c.code))
              const clash = clashWith(c, s.id)
              return (
                <li key={s.id} className="row">
                  <div className="row-main">
                    <div><strong>Section {s.id}</strong> <span className="muted">with {s.instructor}</span></div>
                    {s.meetings.map(m => (
                      <div key={m.kind + m.section} className="small">{dayList(m.days)} {time(m.start)} to {time(m.end)}<span className="muted">, {m.kind.toLowerCase()}, {m.room}</span></div>
                    ))}
                  </div>
                  <div className="num section-side">
                    <Status tone={seat.tone}>{seat.text}</Status>
                    {clash && <div className="small" style={{ color: 'var(--red-ink)' }}>Overlaps {clash}</div>}
                    {inPlan
                      ? <span className="muted small">In your plan</span>
                      : plannedCodes.includes(c.code)
                        ? <button className="text-button small" onClick={() => set({ planned: [...planned.filter(p => p.split('|')[0] !== c.code), key] })}>Switch to this section</button>
                        : <button className="text-button small" onClick={() => set({ planned: [...planned, key] })}>Add to plan</button>}
                  </div>
                </li>
              )
            })}
          </ul>
        </article>
      ))}
      {results.length > limit && (
        <button className="button button-quiet" style={{ alignSelf: 'center', background: 'var(--card)' }} onClick={() => setLimit(l => l + 10)}>
          Show more ({results.length - limit} left)
        </button>
      )}
    </Page>
  )
}

