import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { droppedCourses, fall2026, waitlistHistory, type Course } from '../data'
import { courses as searchCourses, searchCourse, toCourse } from '../catalog'
import { findCourse, useStore } from '../store'
import { conflicts, date, dayList, time, units } from '../utils'
import { CourseName, Page, Section, Status, WeekGrid } from '../components/ui'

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
      actions={<TermToggle term={term} setTerm={setTerm} />}
    >
      {courses.length > 0 ? <WeekGrid courses={courses} /> : <p className="muted">You are not registered for any {term} courses. <Link to="/schedule/registration">Registration</Link></p>}

      <Section title="Classes">
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
          <table className="stack-sm">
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
            {[...fall2026]
              .sort((a, b) => (a.finalExam?.date ?? a.finalPaper?.date ?? '9999').localeCompare(b.finalExam?.date ?? b.finalPaper?.date ?? '9999'))
              .map(c => {
                const due = c.finalExam ?? c.finalPaper
                return (
                  <li key={c.code} className="row">
                    <div className="row-main">
                      <div className="row-title">{c.title}</div>
                      <div className="muted small">{c.finalExam ? c.finalExam.room : c.finalPaper ? 'Final paper, submit on Canvas' : 'No final exam'}</div>
                    </div>
                    {due && <div className="num">{date(due.date, { weekday: 'short', month: 'short', day: 'numeric' })}<div className="muted small">{due.time}</div></div>}
                  </li>
                )
              })}
          </ul>
        </Section>
      )}
    </Page>
  )
}

const keyCode = (k: string) => k.split('|')[0]

export function Plan() {
  const { planned, registered, set } = useStore()
  const [q, setQ] = useState('')
  const rows = planned.map(k => ({ key: k, c: findCourse(k), sc: searchCourse(keyCode(k)) }))
  const courses = rows.map(r => r.c)
  const clashes = conflicts(courses)
  const clashing = new Set(clashes.flatMap(c => [c.a.code, c.b.code]))
  const plannedCodes = planned.map(keyCode)
  const regCodes = registered.map(keyCode)

  const matches = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return []
    return searchCourses.filter(c => !plannedCodes.includes(c.code) && `${c.code} ${c.code.replace('-', '')} ${c.title}`.toLowerCase().includes(t)).slice(0, 6)
  }, [q, plannedCodes])

  const hours = rows.reduce((a, r) => a + (r.sc?.hours ?? 0), 0)

  return (
    <Page
      title="Plan a spring schedule"
      intro="Adding a course to your plan does not register you for it."
      actions={<><a href="https://academicaudit.andrew.cmu.edu/" target="_blank" rel="noreferrer" className="button button-quiet">Stellic degree audit<span className="visually-hidden"> (opens in a new tab)</span></a><Link to="/schedule/courses" className="button button-quiet">Browse all courses</Link></>}
      notes={[
        { q: 'Registration steps', a: <p>Plan your schedule, review it with your advisor, then register at your registration time. Your time is on the <Link to="/schedule/registration">registration page</Link>.</p> },
        { q: 'Hours and ratings', a: <p>Hours per week and ratings are averages from past Faculty Course Evaluations for the course.</p> },
        { q: 'Summer courses', a: <p>Select "Summer 1/All" as the semester. It includes both summer minis. Mini-5 is the first six weeks and Mini-6 is the second.</p> },
      ]}
    >
      <p className="planning-context">Check remaining requirements in Stellic, and review your plan with your advisor before registering. This demo does not read your Stellic plan.</p>
      <div className="field" style={{ maxWidth: 560 }}>
        <label htmlFor="plan-q">Add a course</label>
        <input id="plan-q" className="input" placeholder="Course number or name, e.g. 18-447 or architecture" value={q} onChange={e => setQ(e.target.value)} />
        {q && (
          <ul className="rows well" style={{ marginTop: 8, padding: '14px 18px' }}>
            {matches.length === 0 && <li className="row muted">No spring courses match "{q}".</li>}
            {matches.map(c => (
              <li key={c.code} className="row">
                <div className="row-main"><CourseName code={c.code} title={c.title} /></div>
                <button className="text-button nowrap" onClick={() => { set({ planned: [...planned, c.code] }); setQ('') }}>Add to plan</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Section title="Your plan" aside={<span className="muted">{units(courses)} of {MAX_UNITS} units, about {Math.round(hours)} hrs per week</span>}>
        {rows.length === 0 ? <p className="muted">No courses in your plan. Add a course above or <Link to="/schedule/courses">browse courses</Link>.</p> : (
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
            <table className="stack-sm plan-table">
              <thead><tr><th>Course</th><th>Meets</th><th className="hide-sm">FCE averages</th><th>Status</th><th className="num">Units</th><th /></tr></thead>
              <tbody>
                {rows.map(({ key, c, sc }) => (
                  <tr key={key}>
                    <td><CourseName code={c.code} title={c.title} section={c.meetings[0].section} /></td>
                    <td><MeetingLines c={c} /></td>
                    <td className="hide-sm">{sc ? <>{sc.hours} hrs per week<div className="muted small">Rated {sc.rating.toFixed(1)} of 5</div></> : <span className="muted">No data</span>}</td>
                    <td>
                      {regCodes.includes(c.code) ? <Status tone="good">Registered</Status>
                        : clashing.has(c.code) ? <Status tone="due">Time conflict</Status>
                        : <Status tone="plain">Not registered</Status>}
                    </td>
                    <td className="num">{c.units}</td>
                    <td className="num"><button className="text-button" onClick={() => set({ planned: planned.filter(p => p !== key) })}>Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {clashes.length > 0 && <p style={{ marginTop: 16 }}>{clashes.length} time {clashes.length === 1 ? 'conflict' : 'conflicts'} in this plan. <Link to="/schedule/conflicts">View conflicts</Link>.</p>}
      </Section>

      {courses.length > 0 && <Section title="Week view"><WeekGrid courses={courses} /></Section>}
    </Page>
  )
}

export function Registration() {
  const { registered, waitlist, planned, set } = useStore()
  const [confirm, setConfirm] = useState<string | null>(null)
  const [flash, setFlash] = useState('')
  const [addCode, setAddCode] = useState('')
  const [addSection, setAddSection] = useState('')
  const rows = registered.map(k => ({ key: k, c: findCourse(k) }))
  const courses = rows.map(r => r.c)
  const total = units(courses)
  const regCodes = registered.map(keyCode)
  const ready = planned.filter(p => !regCodes.includes(keyCode(p)) && !waitlist.some(w => w.code === keyCode(p))).map(k => ({ key: k, c: findCourse(k) }))

  const register = (key: string, c: Course) => {
    if (total + c.units > MAX_UNITS) { setFlash(`Adding ${c.code} would bring you to ${total + c.units} units. The limit is ${MAX_UNITS}.`); return false }
    const clash = conflicts([...courses, c]).find(x => x.a.code === c.code || x.b.code === c.code)
    if (clash) { setFlash(`${c.code} conflicts with ${clash.a.code === c.code ? clash.b.code : clash.a.code}. Drop one course or choose another section.`); return false }
    set({ registered: [...registered, key] })
    setFlash(`Registered for ${c.title}.`)
    return true
  }

  // Add any course by number, not only ones already in the plan.
  const wanted = searchCourses.find(c => c.code.replace('-', '') === addCode.trim().replace('-', ''))
  const wantedSection = wanted?.sections.find(s => s.id === addSection) ?? wanted?.sections[0]
  const addByNumber = () => {
    if (!wanted || !wantedSection) return setFlash(`No Spring 2027 course matches "${addCode.trim()}". Check the course number in Find courses.`)
    if (regCodes.includes(wanted.code)) return setFlash(`You are already registered for ${wanted.code}.`)
    if (wantedSection.seats >= wantedSection.cap) {
      if (waitlist.some(w => w.code === wanted.code)) return setFlash(`You are already on the waitlist for ${wanted.code}.`)
      if (waitlist.length >= 5) return setFlash('You are on the maximum of five waitlists.')
      set({ waitlist: [...waitlist, { code: wanted.code, title: wanted.title, units: wanted.units, section: wantedSection.id, position: wantedSection.waitlist + 1, of: wantedSection.waitlist + 1 }] })
      setAddCode('')
      return setFlash(`Section ${wantedSection.id} of ${wanted.code} is full. You are on the waitlist at position ${wantedSection.waitlist + 1}.`)
    }
    if (register(`${wanted.code}|${wantedSection.id}`, toCourse(wanted, wantedSection.id))) setAddCode('')
  }

  return (
    <Page
      title="Spring 2027 registration"
      intro="Registration is open until the add deadline, Feb 1. Changes take effect immediately."
      notes={[
        { q: 'Adding, dropping and withdrawing', a: <><p>Add, drop and withdrawal deadlines are on <Link to="/schedule/dates">Important dates</Link>. Students who are full time after the add period are expected to remain at 36 units or more. To go below 36 units, meet with your advisor and associate dean first.</p><p>Vouchers cannot be used to drop below full time.</p></> },
        { q: 'Waitlists', a: <p>You can be on up to five waitlists, and on only one section of a course. Leave enough units available to add the course if a seat opens.</p> },
        { q: 'Academic integrity cases', a: <p>If you have a pending or documented academic integrity violation in a course, you cannot drop the course or change it to pass/no pass, even with a voucher.</p> },
        { q: 'Automated requests', a: <p>Scripts that flood the registration system are logged. Students using them lose access until registration ends.</p> },
      ]}
    >
      <div className="cols-3">
        <div><div className="label">Your registration time</div><div className="big" style={{ fontSize: 24 }}>Opened Nov 16</div><div className="muted small">9:00 AM</div></div>
        <div><div className="label">Units registered</div><div className="big" style={{ fontSize: 24 }}>{total} of {MAX_UNITS}</div><div className="meter"><div style={{ width: `${(total / MAX_UNITS) * 100}%` }} /></div></div>
        <div><div className="label">Holds</div><div className="big" style={{ fontSize: 24 }}>None</div><div className="muted small">No registration holds</div></div>
      </div>

      {flash && <p className="flash" role="status" style={{ marginTop: 20 }}>{flash}</p>}

      <Section title="Add a course">
        <form className="add-course" onSubmit={e => { e.preventDefault(); addByNumber() }}>
          <div className="field">
            <label htmlFor="add-code">Course number</label>
            <input id="add-code" className="input" placeholder="18-447" value={addCode} onChange={e => { setAddCode(e.target.value); setAddSection('') }} />
          </div>
          {wanted && wanted.sections.length > 1 && (
            <div className="field">
              <label htmlFor="add-section">Section</label>
              <select id="add-section" className="input" value={wantedSection?.id} onChange={e => setAddSection(e.target.value)}>
                {wanted.sections.map(s => <option key={s.id} value={s.id}>{s.id}: {s.meetings.map(m => `${dayList(m.days)} ${time(m.start)}`).join(', ')}{s.seats >= s.cap ? ' (full)' : ''}</option>)}
              </select>
            </div>
          )}
          <button className="button" disabled={!addCode.trim()}>{wantedSection && wantedSection.seats >= wantedSection.cap ? 'Join waitlist' : 'Register'}</button>
        </form>
        {wanted && <p className="muted small" style={{ marginTop: 8 }}>{wanted.title}, {wanted.units} units</p>}
        <p className="muted small" style={{ marginTop: 8 }}>Look up course numbers in <Link to="/schedule/courses">Find courses</Link>.</p>
      </Section>

      <Section title="Registered">
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
          <table>
            <thead><tr><th>Course</th><th>Meets</th><th className="num">Units</th><th /></tr></thead>
            <tbody>
              {rows.map(({ key, c }) => (
                <tr key={key}>
                  <td><CourseName code={c.code} title={c.title} section={c.meetings[0].section} /></td>
                  <td><MeetingLines c={c} /></td>
                  <td className="num">{c.units}</td>
                  <td className="num">
                    {confirm === key ? (
                      <span className="nowrap">
                        <button className="text-button" onClick={() => { set({ registered: registered.filter(r => r !== key) }); setConfirm(null); setFlash(`Dropped ${c.title}.`) }}>Confirm drop</button>
                        <button className="text-button" style={{ color: 'var(--muted)', marginLeft: 12 }} onClick={() => setConfirm(null)}>Cancel</button>
                      </span>
                    ) : <button className="text-button" onClick={() => setConfirm(key)}>Drop</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Waitlisted">
        {waitlist.length === 0 ? <p className="muted">You are not on any waitlists.</p> : (
          <ul className="rows">
            {waitlist.map(w => (
              <li key={w.code} className="row">
                <div className="row-main"><CourseName code={w.code} title={w.title} section={w.section} /></div>
                <div className="num">
                  <Status tone="wait">Position {w.position} of {w.of}</Status>
                  <div>{confirm === 'wl:' + w.code ? (
                    <span className="nowrap">
                      <button className="text-button small" onClick={() => { set({ waitlist: waitlist.filter(x => x.code !== w.code) }); setConfirm(null); setFlash(`Removed from the waitlist for ${w.title}.`) }}>Confirm</button>
                      <button className="text-button small" style={{ color: 'var(--muted)', marginLeft: 12 }} onClick={() => setConfirm(null)}>Cancel</button>
                    </span>
                  ) : <button className="text-button small" onClick={() => setConfirm('wl:' + w.code)}>Leave waitlist</button>}</div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Section>

      {ready.length > 0 && (
        <Section title="From your plan" aside={<Link to="/schedule/plan">Edit plan</Link>}>
          <ul className="rows">
            {ready.map(({ key, c }) => (
              <li key={key} className="row">
                <div className="row-main"><CourseName code={c.code} title={c.title} section={c.meetings[0].section} /><div className="muted small">{c.units} units</div></div>
                <button className="button" onClick={() => register(key, c)}>Register</button>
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
    <Page>
      {clashes.length === 0 ? (
        <p>No time conflicts in your spring <Link to="/schedule/plan">plan</Link>.</p>
      ) : (
        <ul className="rows">
          {clashes.map((c, i) => (
            <li key={i} className="row">
              <div className="row-main">
                <div className="row-title">{c.a.title} and {c.b.title}</div>
                <div className="muted small">{c.a.code} and {c.b.code} both meet {dayList(c.days)} at {c.at}</div>
              </div>
              <Link to="/schedule/plan" className="nowrap">Edit plan</Link>
            </li>
          ))}
        </ul>
      )}
      <p className="muted" style={{ marginTop: 24 }}>Some instructors allow overlaps, such as a recitation attended at another time. Written permission from the instructor is required to register.</p>
    </Page>
  )
}

export function WaitlistHistory() {
  return (
    <Page>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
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
    <Page intro="Courses dropped before the deadline do not appear on your transcript.">
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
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

