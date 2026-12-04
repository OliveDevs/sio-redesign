import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarPlus, Search } from 'lucide-react'
import { gradeHistory, keyDates, REQUIRED_UNITS, transferCredit, type KeyDate } from '../data'
import { daysUntil, downloadIcs, parseDate, unitsEarned, units } from '../utils'
import { External, Page, Section, Status } from '../components/ui'

/* Important dates: the academic calendar PDF, filtered to what applies to you */

const kindLabel: Record<KeyDate['kind'], string> = { academic: 'Classes and exams', money: 'Money', campus: 'Campus life' }

export function Dates() {
  const [mineOnly, setMineOnly] = useState(true)
  const [showPast, setShowPast] = useState(false)
  const list = keyDates.filter(d => (!mineOnly || d.mine) && (showPast || daysUntil(d.end ?? d.date) >= 0))
  const months = [...new Set(list.map(d => d.date.slice(0, 7)))]

  const range = (d: KeyDate) => {
    const a = parseDate(d.date)
    if (!d.end) return a.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    const b = parseDate(d.end)
    return `${a.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} to ${b.toLocaleDateString('en-US', a.getMonth() === b.getMonth() ? { day: 'numeric' } : { month: 'short', day: 'numeric' })}`
  }

  return (
    <Page
      title="Important dates"
      intro="Deadlines and breaks for this year. By default you only see the ones that apply to you."
      actions={<>
        <div className="segmented" role="group" aria-label="Which dates">
          <button aria-pressed={mineOnly} onClick={() => setMineOnly(true)}>Mine</button>
          <button aria-pressed={!mineOnly} onClick={() => setMineOnly(false)}>Everything</button>
        </div>
        <button className="button" onClick={() => downloadIcs('important-dates.ics', list.map(d => ({ title: d.label, date: d.date, end: d.end, note: d.note })))}><CalendarPlus size={18} />Add to my calendar</button>
      </>}
      notes={[
        { q: 'Where these dates come from', a: <p>The University Registrar's academic calendar. Your college or program can add its own deadlines, so check with your advisor too.</p> },
        { q: 'Keep your calendar in sync', a: <p>"Add to my calendar" downloads the dates once. To get updates automatically, subscribe to the <External href="https://www.cmu.edu/hub/calendar/index.html">official calendar feed</External>.</p> },
      ]}
    >
      {months.map(mo => (
        <section key={mo} className="month">
          <h2>{parseDate(`${mo}-01`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h2>
          <ul className="rows">
            {list.filter(d => d.date.startsWith(mo)).map(d => {
              const left = daysUntil(d.date)
              const past = daysUntil(d.end ?? d.date) < 0
              return (
                <li key={d.label} className="row" style={{ opacity: past ? 0.55 : 1 }}>
                  <div className="row-main" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <span className="date-when">{range(d)}</span>
                    <span>
                      <span className="row-title" style={{ display: 'block' }}>{d.label}</span>
                      <span className="muted small">{kindLabel[d.kind]}{d.note ? `. ${d.note}` : ''}</span>
                    </span>
                  </div>
                  <span className="muted small nowrap">{past ? 'Done' : left <= 0 ? 'Now' : `In ${left} days`}</span>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
      <p style={{ marginTop: 24 }}><button className="text-button" onClick={() => setShowPast(p => !p)}>{showPast ? 'Hide past dates' : 'Show past dates'}</button></p>
    </Page>
  )
}

/* Degree progress: a summary of the Stellic audit */

type Req = { code?: string; title: string; units: number; status: 'done' | 'now' | 'planned' | 'todo'; note?: string }
type Group = { name: string; reqs: Req[] }

const statusFor = (code: string): Req['status'] => {
  for (const t of gradeHistory) {
    const c = t.courses.find(x => x.code === code)
    if (c) return c.grade ? 'done' : 'now'
  }
  return transferCredit.some(x => x.code === code) ? 'done' : 'todo'
}

const groups: Group[] = [
  { name: 'Math and science', reqs: [
    { code: '21-120', title: 'Differential and Integral Calculus', units: 10, status: statusFor('21-120') },
    { code: '21-122', title: 'Integration and Approximation', units: 10, status: statusFor('21-122') },
    { code: '21-259', title: 'Calculus in Three Dimensions', units: 10, status: statusFor('21-259') },
    { code: '21-241', title: 'Matrices and Linear Transformations', units: 11, status: statusFor('21-241') },
    { code: '21-260', title: 'Differential Equations', units: 9, status: 'planned', note: 'Spring 2027' },
    { code: '33-141', title: 'Physics I for Engineering Students', units: 12, status: statusFor('33-141') },
    { code: '33-142', title: 'Physics II for Engineering and Physics Students', units: 12, status: statusFor('33-142') },
    { code: '09-105', title: 'Introduction to Modern Chemistry I', units: 10, status: statusFor('09-105'), note: 'AP credit' },
    { code: '03-151', title: 'Honors Modern Biology', units: 10, status: 'todo' },
  ] },
  { name: 'Computing', reqs: [
    { code: '15-112', title: 'Fundamentals of Programming and Computer Science', units: 12, status: statusFor('15-112') },
    { code: '15-122', title: 'Principles of Imperative Computation', units: 12, status: statusFor('15-122') },
    { code: '15-151', title: 'Mathematical Foundations for Computer Science', units: 12, status: statusFor('15-151') },
  ] },
  { name: 'Electrical and Computer Engineering', reqs: [
    { code: '18-100', title: 'Introduction to Electrical and Computer Engineering', units: 12, status: statusFor('18-100') },
    { code: '18-202', title: 'Mathematical Foundations of Electrical Engineering', units: 12, status: statusFor('18-202') },
    { code: '18-220', title: 'Electronic Devices and Analog Circuits', units: 12, status: statusFor('18-220') },
    { code: '18-240', title: 'Structure and Design of Digital Systems', units: 12, status: statusFor('18-240') },
    { code: '18-213', title: 'Introduction to Computer Systems', units: 12, status: statusFor('18-213') },
    { code: '18-290', title: 'Signals and Systems', units: 12, status: statusFor('18-290') },
    { code: '18-349', title: 'Introduction to Embedded Systems', units: 12, status: statusFor('18-349'), note: 'Area course' },
    { code: '18-341', title: 'Logic Design and Verification', units: 12, status: 'planned', note: 'Spring 2027, area course' },
    { code: '18-310', title: 'Fundamentals of Semiconductor Devices', units: 12, status: 'planned', note: 'Spring 2027, area course' },
    { title: 'Depth course', units: 12, status: 'todo', note: 'Any 400-level ECE course in your area' },
    { code: '18-500', title: 'ECE Design Experience', units: 12, status: 'todo', note: 'Capstone, senior year' },
  ] },
  { name: 'Biomedical Engineering', reqs: [
    { code: '42-101', title: 'Introduction to Biomedical Engineering', units: 12, status: 'todo' },
    { code: '42-202', title: 'Physiology', units: 9, status: 'todo' },
    { code: '42-203', title: 'Biomedical Engineering Laboratory', units: 9, status: 'todo' },
    { code: '42-302', title: 'Biomedical Engineering Systems Modeling and Analysis', units: 9, status: 'todo' },
    { code: '42-401', title: 'Foundation of BME Design', units: 6, status: 'todo' },
    { title: 'BME elective', units: 9, status: 'todo', note: 'Like 42-630 or 42-444' },
  ] },
  { name: 'General education', reqs: [
    { code: '76-101', title: 'Interpretation and Argument', units: 9, status: statusFor('76-101') },
    { code: '80-100', title: 'Introduction to Philosophy', units: 9, status: statusFor('80-100') },
    { code: '79-104', title: 'Global Histories', units: 9, status: statusFor('79-104') },
    { code: '70-311', title: 'Organizational Behavior', units: 9, status: 'planned', note: 'Spring 2027' },
    { title: 'Humanities or arts elective', units: 9, status: 'todo' },
  ] },
]

const statusText: Record<Req['status'], [string, 'good' | 'wait' | 'plain' | 'due']> = {
  done: ['Done', 'good'], now: ['In progress', 'wait'], planned: ['Planned', 'plain'], todo: ['Still needed', 'plain'],
}

export function Progress() {
  const earned = unitsEarned() + units(transferCredit)
  const inProgress = units(gradeHistory[gradeHistory.length - 1].courses)
  const left = groups.flatMap(g => g.reqs).filter(r => r.status === 'todo')

  return (
    <Page
      title="Degree progress"
      intro="Where you stand on the ECE and BME double major. This is a summary. Stellic has the full audit."
      actions={<a className="button button-quiet" href="https://academicaudit.andrew.cmu.edu/" target="_blank" rel="noreferrer">Open Stellic<ArrowUpRight size={16} /></a>}
      notes={[
        { q: 'Something looks wrong', a: <p>Transfer credit, substitutions and double-counted courses sometimes take a few weeks to show up. Ask your advisor to check your audit.</p> },
        { q: 'Planning further ahead', a: <p>Use <Link to="/schedule/courses">Find courses</Link> to see what's offered, then add it to your plan.</p> },
      ]}
    >
      <div className="progress-stats">
        <div><div className="label">Units earned</div><div className="big">{earned} <span className="muted" style={{ fontSize: 18, fontWeight: 600 }}>of {REQUIRED_UNITS}</span></div></div>
        <div><div className="label">This semester</div><div className="big">{inProgress}</div></div>
        <div><div className="label">Requirements left</div><div className="big">{left.length}</div></div>
      </div>
      <div className="progress" role="img" aria-label={`${earned} of ${REQUIRED_UNITS} units earned`}>
        <div className="done" style={{ width: `${(earned / REQUIRED_UNITS) * 100}%` }} />
        <div className="now" style={{ width: `${(inProgress / REQUIRED_UNITS) * 100}%` }} />
      </div>

      {groups.map(g => {
        const done = g.reqs.filter(r => r.status === 'done').length
        return (
          <Section key={g.name} title={g.name} aside={<span className="muted">{done} of {g.reqs.length} done</span>}>
            <ul className="rows">
              {g.reqs.map(r => (
                <li key={r.title} className="row">
                  <div className="row-main">
                    <div className="row-title">{r.title}</div>
                    <div className="muted small">{[r.code, `${r.units} units`, r.note].filter(Boolean).join(', ')}</div>
                  </div>
                  <Status tone={statusText[r.status][1]}>{statusText[r.status][0]}</Status>
                </li>
              ))}
            </ul>
          </Section>
        )
      })}
    </Page>
  )
}

/* Forms: the HUB forms page, rewritten around what you're trying to do */

type Form = { task: string; form: string; what: string; signs: string; when: string; to?: string }
const formGroups: { name: string; forms: Form[] }[] = [
  { name: 'Courses', forms: [
    { task: 'Add a course or switch sections after the deadline', form: 'Course Add, Switch Section or Change Units Request', what: 'Adds you to a course, moves you to another section, or changes units on a variable-unit course after the add deadline.', signs: 'The instructor and your advisor', when: 'After Feb 1. Before that, use Registration.' },
    { task: 'Sit in on a course without a grade', form: 'Course Audit Request', what: 'Lets you attend a course and get an "O" on your transcript instead of a grade.', signs: 'The instructor and your advisor', when: 'By the add deadline, Feb 1' },
    { task: 'Take a course pass/no pass', form: 'Pass/No Pass Approval', what: 'Switches a course to pass/no pass so it doesn\'t affect your QPA.', signs: 'Your advisor', when: 'By Apr 5' },
    { task: 'Withdraw from one course', form: 'Course Withdrawal Request', what: 'Removes you from a course after the drop deadline. A W shows on your transcript.', signs: 'Your advisor', when: 'By Apr 5' },
    { task: 'Take a class at Pitt or another Pittsburgh school', form: 'PCHE Cross-Registration', what: 'Registers you for a course at a partner school as part of your CMU tuition.', signs: 'Your advisor and the other school', when: 'Before that school\'s add deadline' },
    { task: 'Fix an add or drop after the semester ended', form: 'Retroactive Add/Drop Petition', what: 'Asks to change your registration for a past semester, for example a course you attended but were never added to.', signs: 'Your advisor and associate dean', when: 'As soon as you notice' },
  ] },
  { name: 'Leaving and coming back', forms: [
    { task: 'Take a leave of absence', form: 'Leave of Absence', what: 'Pauses your enrollment for a semester or more. Talk to your advisor first about money and housing.', signs: 'Your advisor and associate dean', when: 'Before the semester starts if you can' },
    { task: 'Come back from a leave', form: 'Return from Leave of Absence', what: 'Tells the university you\'re returning so you can register.', signs: 'Your associate dean', when: 'Before registration for the semester you return' },
    { task: 'Withdraw from Carnegie Mellon', form: 'Withdrawal', what: 'Ends your enrollment. Tuition refunds depend on the date.', signs: 'Your associate dean', when: 'Any time' },
  ] },
  { name: 'Your records and privacy', forms: [
    { task: 'Let a parent or someone else talk to us about your records', form: 'Consent to Release Information', what: 'Gives someone permission to discuss your records with The HUB. For billing only, use Family and emergency contacts instead.', signs: 'You', when: 'Any time', to: '/me/family' },
    { task: 'Hide your info from the public directory', form: 'Directory Information Restriction', what: 'Keeps your name, email and other directory info private.', signs: 'You', when: 'Any time' },
    { task: 'See what\'s in your student record', form: 'Request to Review Record', what: 'Asks to see your education records, as FERPA allows.', signs: 'You', when: 'Any time' },
    { task: 'Update your citizenship status', form: 'Citizenship Status Change', what: 'Updates your record after a change in citizenship.', signs: 'You, with proof of status', when: 'Any time' },
    { task: 'Get your diploma authenticated', form: 'Diploma Authentication', what: 'Certifies a copy of your diploma, often for jobs or school abroad.', signs: 'You', when: 'After you graduate' },
    { task: 'Get a letter proving you\'re enrolled', form: 'No form needed', what: 'Request it on the enrollment verification page and it arrives in about a minute.', signs: 'Nobody', when: 'Any time', to: '/academics/verification' },
  ] },
]

export function Forms() {
  const [q, setQ] = useState('')
  const [msg, setMsg] = useState('')
  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase()
    return formGroups.map(g => ({ ...g, forms: g.forms.filter(f => !t || `${f.task} ${f.form} ${f.what}`.toLowerCase().includes(t)) })).filter(g => g.forms.length)
  }, [q])

  return (
    <Page
      title="Forms"
      intro="Find the form by what you need to do. Each one says who signs it and when it's due, and you can fill it out here instead of saving a PDF."
      notes={[
        { q: 'Where do forms go after I submit?', a: <p>Straight to The HUB with the signatures attached. You'll get an email when it's processed, usually within three business days.</p> },
        { q: 'Don\'t see your form?', a: <p>Doctoral and financial forms are on the <External href="https://www.cmu.edu/hub/forms.html">HUB forms page</External>, or email thehub@andrew.cmu.edu.</p> },
      ]}
    >
      <div className="search-big" style={{ marginBottom: 8 }}>
        <Search size={20} />
        <input aria-label="Search forms" placeholder="What do you need to do? Try withdraw, pass/no pass or leave" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      {msg && <p className="flash" role="status">{msg}</p>}
      {filtered.length === 0 && <p className="muted" style={{ marginTop: 16 }}>No form matches “{q}”. Email thehub@andrew.cmu.edu and they'll point you to the right one.</p>}
      {filtered.map(g => (
        <Section key={g.name} title={g.name}>
          {g.forms.map(f => (
            <details key={f.task}>
              <summary>{f.task}</summary>
              <div className="note-body">
                <p>{f.what}</p>
                <dl className="facts" style={{ gridTemplateColumns: '120px 1fr', gap: '6px 16px' }}>
                  <dt>Form</dt><dd>{f.form}</dd>
                  <dt>Who signs</dt><dd>{f.signs}</dd>
                  <dt>When</dt><dd>{f.when}</dd>
                </dl>
                <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                  {f.to
                    ? <Link className="button" to={f.to}>Go there</Link>
                    : <button className="button" onClick={() => setMsg(`"${f.form}" would open here as an online form. Filling forms out is turned off in this demo.`)}>Fill out online</button>}
                </div>
              </div>
            </details>
          ))}
        </Section>
      ))}
    </Page>
  )
}

