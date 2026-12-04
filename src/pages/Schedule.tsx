import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { catalog, droppedCourses, fall2026, waitlistHistory, type Course } from '../data'
import { findCourse, useStore } from '../store'
import { conflicts, date, dayList, time, units } from '../utils'
import { CourseName, External, Page, Section, Status, WeekGrid } from '../components/ui'

const MAX_UNITS = 54

function MeetingLines({ c }: { c: Course }) {
  return (
    <>
      {c.meetings.map(m => (
        <div key={m.kind + m.section}>
          <span className="nowrap">{dayList(m.days)}</span>{' '}
          <span className="nowrap muted">{time(m.start)} to {time(m.end)}</span>
          <div className="muted small">{m.kind} {m.section}, {m.room}</div>
        </div>
      ))}
    </>
  )
}

function TermToggle({ term, setTerm }: { term: string; setTerm: (t: string) => void }) {
  return (
    <div className="segmented" role="group" aria-label="Semester">
      {['Fall 2026', 'Spring 2027'].map(t => (
        <button key={t} aria-pressed={term === t} onClick={() => setTerm(t)}>{t}</button>
      ))}
    </div>
  )
}

export function MySchedule() {
  const { registered } = useStore()
  const [term, setTerm] = useState('Fall 2026')
  const courses: Course[] = term === 'Fall 2026' ? fall2026 : registered.map(findCourse)
  return (
    <Page
      intro="Where and when each class meets, who teaches it, and when the final is."
      actions={<TermToggle term={term} setTerm={setTerm} />}
    >
      {courses.length > 0 ? <WeekGrid courses={courses} /> : <p className="muted">You aren't registered for anything in {term} yet. <Link to="/schedule/registration">Go to registration</Link>.</p>}

      <Section title="Classes">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Course</th><th>Meets</th><th className="hide-sm">Instructor</th><th className="num">Units</th></tr></thead>
            <tbody>
              {courses.map(c => (
                <tr key={c.code}>
                  <td><CourseName code={c.code} title={c.title} /></td>
                  <td><MeetingLines c={c} /></td>
                  <td className="hide-sm">{c.instructor}</td>
                  <td className="num">{c.units}</td>
                </tr>
              ))}
            </tbody>
            <tfoot><tr><td colSpan={2}>Total</td><td className="hide-sm" /><td className="num">{units(courses)}</td></tr></tfoot>
          </table>
        </div>
      </Section>

      {term === 'Fall 2026' && (
        <Section title="Final exams">
          <ul className="rows">
            {fall2026.map(c => (
              <li key={c.code} className="row">
                <div className="row-main">
                  <div className="row-title">{c.title}</div>
                  <div className="muted small">{c.finalExam ? c.finalExam.room : 'No final exam'}</div>
                </div>
                {c.finalExam && <div className="num">{date(c.finalExam.date, { weekday: 'short', month: 'short', day: 'numeric' })}<div className="muted small">{c.finalExam.time}</div></div>}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </Page>
  )
}

export function Plan() {
  const { planned, registered, set } = useStore()
  const [q, setQ] = useState('')
  const courses = planned.map(findCourse)
  const clashes = conflicts(courses)
  const clashing = new Set(clashes.flatMap(c => [c.a.code, c.b.code]))

  const matches = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return []
    return catalog.filter(c => !planned.includes(c.code) && `${c.code} ${c.code.replace('-', '')} ${c.title}`.toLowerCase().includes(t)).slice(0, 6)
  }, [q, planned])

  return (
    <Page
      title="Plan a spring schedule"
      intro="Try out combinations before you register. Nothing here signs you up for a class."
      notes={[
        { q: 'How registration works', a: <p>Plan your schedule, review it with your advisor, check your registration time, then register. Your time is on the <Link to="/schedule/registration">registration page</Link>.</p> },
        { q: 'Check what a course is like first', a: <p>Read <External href="https://www.cmu.edu/hub/fce/">Faculty Course Evaluations</External> to see past students' ratings and hours per week.</p> },
        { q: 'Summer courses', a: <p>Pick "Summer 1/All" as the semester. It covers both summer minis: Mini-5 is the first six weeks and Mini-6 the second.</p> },
      ]}
    >
      <div className="field" style={{ maxWidth: 520, position: 'relative' }}>
        <label htmlFor="plan-q">Add a course</label>
        <input id="plan-q" className="input" placeholder="Course number or name, like 18-447 or architecture" value={q} onChange={e => setQ(e.target.value)} />
        {q && (
          <ul className="rows well" style={{ marginTop: 8, padding: '12px 20px' }}>
            {matches.length === 0 && <li className="row muted">No spring courses match “{q}”.</li>}
            {matches.map(c => (
              <li key={c.code} className="row">
                <div className="row-main"><CourseName code={c.code} title={c.title} /></div>
                <button className="text-button nowrap" onClick={() => { set({ planned: [...planned, c.code] }); setQ('') }}>Add to plan</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Section title="Your plan" aside={<span className="muted">{units(courses)} of {MAX_UNITS} units</span>}>
        {courses.length === 0 ? <p className="muted">Your plan is empty. Search for a course above to start.</p> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Course</th><th>Meets</th><th>Status</th><th className="num">Units</th><th /></tr></thead>
              <tbody>
                {courses.map(c => (
                  <tr key={c.code}>
                    <td><CourseName code={c.code} title={c.title} /></td>
                    <td><MeetingLines c={c} /></td>
                    <td>
                      {registered.includes(c.code) ? <Status tone="good">Registered</Status>
                        : clashing.has(c.code) ? <Status tone="due">Time conflict</Status>
                        : <Status tone="plain">Not registered</Status>}
                    </td>
                    <td className="num">{c.units}</td>
                    <td className="num"><button className="text-button" onClick={() => set({ planned: planned.filter(p => p !== c.code) })}>Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {clashes.length > 0 && <p style={{ marginTop: 16 }}>{clashes.length} time {clashes.length === 1 ? 'conflict' : 'conflicts'} in this plan. <Link to="/schedule/conflicts">See where they overlap</Link>.</p>}
      </Section>

      {courses.length > 0 && <Section title="Week view"><WeekGrid courses={courses} /></Section>}
    </Page>
  )
}

export function Registration() {
  const { registered, waitlist, planned, set } = useStore()
  const [confirm, setConfirm] = useState<string | null>(null)
  const [flash, setFlash] = useState('')
  const courses = registered.map(findCourse)
  const total = units(courses)
  const ready = planned.filter(p => !registered.includes(p) && !waitlist.some(w => w.code === p)).map(findCourse)

  const register = (c: Course) => {
    if (total + c.units > MAX_UNITS) return setFlash(`${c.code} would put you at ${total + c.units} units. The limit is ${MAX_UNITS}.`)
    const clash = conflicts([...courses, c]).find(x => x.a.code === c.code || x.b.code === c.code)
    if (clash) return setFlash(`${c.code} overlaps ${clash.a.code === c.code ? clash.b.code : clash.a.code}. Drop one or pick another section.`)
    set({ registered: [...registered, c.code] })
    setFlash(`Registered for ${c.title}.`)
  }

  return (
    <Page
      title="Spring 2027 registration"
      intro="Registration is open until the add deadline on Jan 25. Changes save right away."
      notes={[
        { q: 'Adding, dropping and withdrawing', a: <><p>Add, drop and withdrawal deadlines are on the <External href="https://www.cmu.edu/hub/calendar/index.html">academic calendar</External>. Students who are full time after the add period are expected to stay at 36 units or more. To go below that, meet with your advisor and associate dean first.</p><p>Vouchers can't be used to drop below full time.</p></> },
        { q: 'How waitlists work', a: <p>You can be on up to five waitlists, and on only one section of the same course. Leave enough units free to take the course if a seat opens.</p> },
        { q: 'Academic integrity cases', a: <p>If you have a pending or documented academic integrity violation in a course, you can't drop it or switch it to pass/no pass, even with a voucher.</p> },
        { q: 'Please don\'t automate requests', a: <p>Scripts that flood the registration system get logged, and you'll lose access until registration ends.</p> },
        { q: 'Delivery modes', a: <p>Each class shows whether it meets in person, remotely or both on <Link to="/schedule">My schedule</Link>.</p> },
      ]}
    >
      <div className="cols-3">
        <div><div className="muted">Your registration time</div><div className="big" style={{ fontSize: 28 }}>Opened Nov 16</div><div className="muted small">9:00 AM</div></div>
        <div><div className="muted">Units registered</div><div className="big" style={{ fontSize: 28 }}>{total} of {MAX_UNITS}</div><div className="meter"><div style={{ width: `${(total / MAX_UNITS) * 100}%` }} /></div></div>
        <div><div className="muted">Holds</div><div className="big" style={{ fontSize: 28 }}>None</div><div className="muted small">Nothing is blocking registration</div></div>
      </div>

      {flash && <p className="flash" role="status">{flash}</p>}

      <Section title="Registered">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Course</th><th>Meets</th><th className="num">Units</th><th /></tr></thead>
            <tbody>
              {courses.map(c => (
                <tr key={c.code}>
                  <td><CourseName code={c.code} title={c.title} section={c.meetings[0].section} /></td>
                  <td><MeetingLines c={c} /></td>
                  <td className="num">{c.units}</td>
                  <td className="num">
                    {confirm === c.code ? (
                      <span className="nowrap">
                        <button className="text-button" onClick={() => { set({ registered: registered.filter(r => r !== c.code) }); setConfirm(null); setFlash(`Dropped ${c.title}.`) }}>Yes, drop it</button>
                        {'  '}<button className="text-button" style={{ color: 'var(--muted)', marginLeft: 12 }} onClick={() => setConfirm(null)}>Keep</button>
                      </span>
                    ) : <button className="text-button" onClick={() => setConfirm(c.code)}>Drop</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Waitlisted">
        {waitlist.length === 0 ? <p className="muted">You're not on any waitlists.</p> : (
          <ul className="rows">
            {waitlist.map(w => (
              <li key={w.code} className="row">
                <div className="row-main">
                  <CourseName code={w.code} title={w.title} section={w.section} />
                </div>
                <div className="num">
                  <Status tone="wait">Position {w.position} of {w.of}</Status>
                  <div><button className="text-button small" onClick={() => { set({ waitlist: waitlist.filter(x => x.code !== w.code) }); setFlash(`Left the waitlist for ${w.title}.`) }}>Leave waitlist</button></div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Section>

      {ready.length > 0 && (
        <Section title="From your plan" aside={<Link to="/schedule/plan">Edit plan</Link>}>
          <ul className="rows">
            {ready.map(c => (
              <li key={c.code} className="row">
                <div className="row-main"><CourseName code={c.code} title={c.title} /><div className="muted small">{c.units} units</div></div>
                <button className="button" onClick={() => register(c)}>Register</button>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </Page>
  )
}

export function Conflicts() {
  const { planned } = useStore()
  const clashes = conflicts(planned.map(findCourse))
  return (
    <Page intro="Classes in your spring plan that meet at the same time.">
      {clashes.length === 0 ? (
        <p>No conflicts. Everything in your <Link to="/schedule/plan">plan</Link> fits together.</p>
      ) : (
        <ul className="rows">
          {clashes.map((c, i) => (
            <li key={i} className="row">
              <div className="row-main">
                <div className="row-title">{c.a.title} and {c.b.title}</div>
                <div className="muted small">{c.a.code} and {c.b.code} both meet {dayList(c.days)} at {c.at}</div>
              </div>
              <Link to="/schedule/plan" className="nowrap">Fix in plan</Link>
            </li>
          ))}
        </ul>
      )}
      <p className="muted" style={{ marginTop: 24 }}>Some instructors allow overlaps, for example a recitation you'll attend at another time. You'll need their written permission to register.</p>
    </Page>
  )
}

export function WaitlistHistory() {
  return (
    <Page intro="Every waitlist you've joined and how it ended.">
      <div className="table-wrap">
        <table>
          <thead><tr><th>Course</th><th>Semester</th><th>Outcome</th></tr></thead>
          <tbody>
            {waitlistHistory.map(w => (
              <tr key={w.term + w.code}>
                <td><CourseName code={w.code} title={w.title} /></td>
                <td className="nowrap">{w.term}</td>
                <td><Status tone={w.outcome.startsWith('Registered') ? 'good' : w.outcome.startsWith('Waiting') ? 'wait' : 'plain'}>{w.outcome}</Status></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Page>
  )
}

export function Dropped() {
  return (
    <Page intro="Courses you registered for and later dropped. Drops before the deadline don't appear on your transcript.">
      <div className="table-wrap">
        <table>
          <thead><tr><th>Course</th><th>Semester</th><th>Dropped</th><th className="num">Units</th></tr></thead>
          <tbody>
            {droppedCourses.map(d => (
              <tr key={d.code}>
                <td><CourseName code={d.code} title={d.title} /></td>
                <td className="nowrap">{d.term}</td>
                <td>{d.date}<div className="muted small">{d.how}</div></td>
                <td className="num">{d.units}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Page>
  )
}
