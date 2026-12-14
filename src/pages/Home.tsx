import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, SlidersHorizontal, Sparkles } from 'lucide-react'
import { fall2026, keyDates, spring2027, spring2027Waitlist, student, TODAY, type Course, type Day } from '../data'
import { featureLog } from '../featureLog'
import { useStore } from '../store'
import { PINNABLE, useCustomize, type HomeSection } from '../customize'
import CustomizePanel from '../components/CustomizePanel'
import { amountDue, dayList, daysUntil, minutes, money, relDay, shortDate, time, todayIso } from '../utils'
import { myFinals } from './Finals'

// Term dates the home page plans around. Made up, like the rest of the demo.
const FALL_START = '2026-08-31'
const FALL_LAST_CLASS = '2026-12-04'
const FINALS_END = '2026-12-14'
const SPRING_START = '2027-01-19'
const SPRING_LAST_CLASS = '2027-04-30'
const BILL_DUE = '2027-01-04'

// Offices students actually go to. Names and links checked on cmu.edu, Dec 14, 2026.
const SUPPORT = [
  { name: 'Disability Resources', detail: 'Accommodations for classes and exams', href: 'https://www.cmu.edu/disability-resources/' },
  { name: 'Counseling and Psychological Services', detail: 'Counseling and mental health support', href: 'https://www.cmu.edu/counseling/index.html' },
  { name: 'University Health Services', detail: 'Medical appointments and nurse advice', href: 'https://www.cmu.edu/health-services/' },
  { name: 'Student Academic Success Center', detail: 'Tutoring and success coaching', href: 'https://www.cmu.edu/student-success/' },
  { name: 'The HUB', detail: 'Billing, financial aid, registration and records', href: 'https://www.cmu.edu/hub/' },
  { name: 'Career and Professional Development Center', detail: 'Jobs, internships and resume help', href: 'https://www.cmu.edu/career/' },
  { name: 'CMU Pantry', detail: 'Free groceries and toiletries', href: 'https://www.cmu.edu/student-affairs/resources/cmu-pantry/' },
  { name: 'Where to go for help', detail: "CMU's full list of student support", href: 'https://www.cmu.edu/student-success/other-resources/need-advice/where-to-go-for-help.html' },
]

const PHOTO = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Carnegie_Mellon_Hamerschlag_Hall_and_Scott_Hall.jpg/1280px-Carnegie_Mellon_Hamerschlag_Hall_and_Scott_Hall.jpg'
const PHOTO_PAGE = 'https://commons.wikimedia.org/wiki/File:Carnegie_Mellon_Hamerschlag_Hall_and_Scott_Hall.jpg'

const classesOn = (courses: Course[]) => {
  const day = (['', 'M', 'T', 'W', 'R', 'F', ''] as (Day | '')[])[TODAY.getDay()]
  return courses.flatMap(c => c.meetings.filter(m => day && m.days.includes(day)).map(m => ({ course: c, meeting: m })))
    .sort((a, b) => minutes(a.meeting.start) - minutes(b.meeting.start))
}

export default function Home() {
  const { paid, contactsConfirmed, preferredName } = useStore()
  const { prefs, courseColor } = useCustomize()
  const [customizing, setCustomizing] = useState(false)
  useEffect(() => { document.title = 'Home | SIO' }, [])
  // Each class gets a colored edge in the student's chosen course color.
  const edge = (code: string, list: Course[]) => ({ '--course': `var(--${courseColor(code, Math.max(0, list.findIndex(c => c.code === code)))}-ink)` }) as CSSProperties
  const name = preferredName || student.first
  const today = todayIso()

  // What part of the year it is decides what "today" means for a student.
  const finalsLeft = myFinals().filter(f => daysUntil(f.date) >= 0)
  const inFall = today >= FALL_START && today <= FALL_LAST_CLASS
  const inSpring = today >= SPRING_START && today <= SPRING_LAST_CLASS
  const inFinals = today > FALL_LAST_CLASS && today <= FINALS_END && finalsLeft.length > 0
  const beforeSpring = !inFall && !inSpring && !inFinals && today < SPRING_START
  const todayClasses = inFall ? classesOn(fall2026) : inSpring ? classesOn(spring2027) : []

  const dayOrder = 'MTWRF'
  const springByDay = [...spring2027].sort((a, b) => dayOrder.indexOf(a.meetings[0].days[0]) - dayOrder.indexOf(b.meetings[0].days[0]) || minutes(a.meetings[0].start) - minutes(b.meetings[0].start))
  const springDue = amountDue('Spring 2027') - paid
  const tasks = [
    springDue > 0 && { title: 'Pay your spring bill', detail: `${money(springDue, false)} ${daysUntil(BILL_DUE) >= 0 ? 'is' : 'was'} due ${shortDate(BILL_DUE)}.`, to: '/finances' },
    !contactsConfirmed && { title: 'Confirm your emergency contacts', detail: 'Required once a year.', to: '/me/family' },
  ].filter(Boolean) as { title: string; detail: string; to: string }[]

  const upcoming = keyDates
    .filter(d => d.mine && daysUntil(d.date) >= 0)
    .filter(d => !(d.kind === 'money' && springDue > 0))
    .filter(d => !(beforeSpring && d.date === SPRING_START))
    .filter(d => !(inFinals && d.label === 'Final exams'))
    .slice(0, 6)

  const status = inFinals ? `${finalsLeft.length} final${finalsLeft.length > 1 ? 's' : ''} left. Good luck.`
    : beforeSpring ? `Fall is done. Spring classes start ${shortDate(SPRING_START)}.`
    : todayClasses.length ? `You have ${todayClasses.length} class${todayClasses.length > 1 ? 'es' : ''} today.`
    : 'No classes today.'


  const pinned = PINNABLE.filter(p => prefs.pins.includes(p.path))
  const shown = prefs.order.filter(id => !prefs.hidden.includes(id))
  // Classes and Coming up sit side by side when they're next to each other.
  const ci = shown.indexOf('classes'), di = shown.indexOf('dates')
  const paired = ci >= 0 && di >= 0 && Math.abs(ci - di) === 1
  const wideDates = di >= 0 && !paired
  const block: Record<HomeSection, ReactNode> = {
    todo: <>
    <section className="home-attention" aria-labelledby="attention-heading">
      <h2 id="attention-heading">{tasks.length ? 'To do' : 'Nothing needs your attention'}</h2>
      {tasks.length > 0 && <ul>{tasks.map(t => <li key={t.to}><Link to={t.to}><span><strong>{t.title}</strong><small>{t.detail}</small></span><ArrowRight size={18} /></Link></li>)}</ul>}
      <p className="home-holds">No holds on your account.</p>
    </section>
    </>,
    classes: <>
      <section className="hub-today" aria-labelledby="today-heading">
        {inFinals ? <>
          <div className="section-head"><div><h2 id="today-heading">Finals left</h2><p className="muted small">Fall final exams run Dec 7 to 13</p></div><Link to="/schedule/finals" className="link-arrow">All finals <ArrowRight size={16} /></Link></div>
          <ul className="today-agenda">{finalsLeft.map(f => <li key={f.code}>
            <div className="agenda-time"><strong>{shortDate(f.date)}</strong><span>{f.time}</span></div>
            <Link to={`/classes/${f.code}`} className="agenda-course" style={edge(f.code, fall2026)}><span className="course-code">{f.code}, {f.kind === 'exam' ? 'final exam' : 'final paper due'}</span><strong>{f.title}</strong><span className="muted small">{f.room}</span></Link>
          </li>)}</ul>
        </> : beforeSpring ? <>
          <div className="section-head"><div><h2 id="today-heading">Your spring classes</h2><p className="muted small">Classes start {shortDate(SPRING_START)}, {relDay(SPRING_START)}</p></div><Link to="/schedule" className="link-arrow">Full schedule <ArrowRight size={16} /></Link></div>
          <ul className="today-agenda">{springByDay.map(c => { const m = c.meetings[0]; return <li key={c.code}>
            <div className="agenda-time"><strong>{dayList(m.days)}</strong><span>{time(m.start)}</span></div>
            <Link to={`/classes/${c.code}`} className="agenda-course" style={edge(c.code, spring2027)}><span className="course-code">{c.code}</span><strong>{c.title}</strong><span className="muted small">{m.room}</span></Link>
          </li> })}</ul>
          {spring2027Waitlist.map(w => <p key={w.code} className="home-waitlist">You're number {w.position} on the waitlist for {w.code} {w.title}. <Link to="/schedule/registration">Registration</Link></p>)}
        </> : <>
          <div className="section-head"><div><h2 id="today-heading">Today's classes</h2><p className="muted small">{inSpring ? 'Spring 2027' : 'Fall 2026'}</p></div><Link to="/schedule" className="link-arrow">Full schedule <ArrowRight size={16} /></Link></div>
          {todayClasses.length ? <ul className="today-agenda">{todayClasses.map(({ course: c, meeting: m }) => <li key={c.code + m.section}>
            <div className="agenda-time"><strong>{time(m.start)}</strong><span>{time(m.end)}</span></div>
            <Link to={`/classes/${c.code}`} className="agenda-course" style={edge(c.code, inSpring ? spring2027 : fall2026)}><span className="course-code">{c.code}, {m.kind}</span><strong>{c.title}</strong><span className="muted small">{m.room}</span></Link>
          </li>)}</ul> : <p className="hub-empty">No classes today.</p>}
        </>}
      </section>
    </>,
    dates: <>
      <aside className={`home-dates ${wideDates ? 'is-wide' : ''}`} aria-labelledby="dates-heading">
        <h2 id="dates-heading">Coming up</h2>
        {upcoming.length ? <ul>{upcoming.map(d => <li key={d.label}><strong>{d.label}</strong><span>{d.end ? `${shortDate(d.date)} to ${d.end.slice(0, 7) === d.date.slice(0, 7) ? Number(d.end.slice(8)) : shortDate(d.end)}` : shortDate(d.date)}, {relDay(d.date)}</span></li>)}</ul> : <p className="muted">Nothing in the next few weeks.</p>}
        <Link to="/schedule/dates" className="link-arrow">All dates <ArrowRight size={16} /></Link>
      </aside>
    </>,
    pins: <>
      <section className="home-pins" aria-labelledby="pins-heading">
        <h2 id="pins-heading">Pinned pages</h2>
        {pinned.length ? <ul>{pinned.map(p => <li key={p.path}><Link to={p.path}>{p.title}<ArrowRight size={16} /></Link></li>)}</ul>
          : <p className="muted">Pick pages to pin under Customize.</p>}
      </section>
    </>,
    support: <>
    <section className="home-support" aria-labelledby="support-heading">
      <div className="section-head"><h2 id="support-heading">Support</h2><Link to="/help/support" className="link-arrow">All support and benefits <ArrowRight size={16} /></Link></div>
      <ul>{SUPPORT.map(o => <li key={o.name}><a href={o.href} target="_blank" rel="noreferrer"><strong>{o.name}<ArrowUpRight size={15} aria-hidden="true" /></strong><span>{o.detail}</span><span className="visually-hidden"> (opens cmu.edu)</span></a></li>)}</ul>
      <p className="home-crisis">Need to talk to someone now? Call Counseling and Psychological Services at <a href="tel:+14122682922">412-268-2922</a>, any time of day.</p>
    </section>
    </>,
  }
  const blocks: ReactNode[] = []
  shown.forEach((id, i) => {
    if (paired && (id === 'classes' || id === 'dates')) {
      if (i === Math.min(ci, di)) blocks.push(<div className={`home-main ${di < ci ? 'dates-first' : ''}`} key="main">{block[shown[i]]}{block[shown[i + 1]]}</div>)
      return
    }
    blocks.push(<div key={id} className="home-block">{block[id]}</div>)
  })

  return <div className="student-home">
    <header className="hub-welcome">
      <div className="hub-photo" aria-hidden="true"><img src={PHOTO} alt="" /></div>
      <div className="hub-welcome-inner">
        <span className="hub-identity">Carnegie Mellon University <span aria-hidden="true">/</span> Student Information Online</span>
        <span className="home-date">{TODAY.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
        <h1>Welcome to SIO</h1>
        <p>Hi {name}. {status}</p>
      </div>
      <button className="home-customize" onClick={() => setCustomizing(true)}><SlidersHorizontal size={16} />Customize</button>
      <a className="hub-photo-credit" href={PHOTO_PAGE} target="_blank" rel="noreferrer">Campus photo: Dllu, CC BY-SA 4.0, cropped</a>
    </header>

    {blocks}

    {customizing && <CustomizePanel onClose={() => setCustomizing(false)} />}

    <details className="feature-log"><summary><span className="feature-log-icon"><Sparkles size={17} /></span><span><strong>Changes in this concept</strong><small>{featureLog.filter(f => f.status === 'Prototype').length} prototypes, {featureLog.filter(f => f.status === 'Planned').length} planned</small></span><span className="feature-log-action">See list <ArrowRight size={16} /></span></summary><div className="feature-log-body"><p>This is a design concept with made-up student and course data. Prototype means it works in this demo. Planned means it would need a connection to CMU's systems.</p><ul>{featureLog.map(f => <li key={f.title}><span className={`feature-status ${f.status === 'Planned' ? 'is-planned' : ''}`}>{f.status}</span><span><strong>{f.to && f.to !== '/' ? <Link to={f.to}>{f.title}</Link> : f.title}</strong><small>{f.description}</small></span></li>)}</ul></div></details>
  </div>
}
