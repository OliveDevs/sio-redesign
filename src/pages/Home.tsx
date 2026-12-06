import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { dining, documents, fall2026, keyDates, student, TODAY, type Day } from '../data'
import { featureLog } from '../featureLog'
import { sections } from '../nav'
import { useStore } from '../store'
import { amountDue, minutes, money, shortDate, time } from '../utils'

const SPRING = 'Spring 2027'
const DUE = '2027-01-04'

export default function Home() {
  const { paid, contactsConfirmed } = useStore()
  useEffect(() => { document.title = 'Home | SIO' }, [])

  const hour = TODAY.getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
  const day = (['', 'M', 'T', 'W', 'R', 'F', ''] as (Day | '')[])[TODAY.getDay()]
  const todayClasses = fall2026
    .flatMap(c => c.meetings.filter(m => day && m.days.includes(day)).map(m => ({ course: c, meeting: m })))
    .sort((a, b) => minutes(a.meeting.start) - minutes(b.meeting.start))
  const due = Math.max(amountDue(SPRING) - paid, 0)

  const needs = [
    due > 0 && { title: `Spring bill: ${money(due)}`, detail: `Due ${shortDate(DUE)}`, action: 'Pay', to: '/finances/pay' },
    !contactsConfirmed && { title: 'Confirm your emergency contacts', detail: 'Takes a minute', action: 'Review', to: '/me/family' },
  ].filter(Boolean) as { title: string; detail: string; action: string; to: string }[]

  const todayIso = TODAY.toISOString().slice(0, 10)
  const upcoming = keyDates.filter(k => k.mine && (k.end ?? k.date) >= todayIso && k.date > todayIso).slice(0, 4)

  const gradesPosted = keyDates.find(k => k.label === 'Final grades posted')
  const finalsStart = keyDates.find(k => k.label === 'Final exams')
  const fact: Record<string, string> = {
    schedule: todayClasses.length ? `${todayClasses.length} classes today` : 'No classes today',
    academics: gradesPosted ? `Final grades post ${shortDate(gradesPosted.date)}` : 'Grades and degree progress',
    finances: due > 0 ? `${money(due)} due ${shortDate(DUE)}` : 'Paid in full',
    documents: `${documents.length} documents ready`,
    campus: `${dining.blocksLeft} dining blocks left`,
    me: contactsConfirmed ? 'Contacts confirmed' : 'Contacts need a look',
    help: 'Tutoring, essentials and who to call',
  }
  const where = [...sections]
  void finalsStart

  return <div className="campus-home">
    <header className="home-greet">
      <p className="home-date">{TODAY.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      <h1>{greeting}, {student.first}</h1>
    </header>

    <section className="home-block" aria-labelledby="needs-h">
      <h2 id="needs-h">Needs you</h2>
      {needs.length ? <ul className="needs">{needs.map(n => <li key={n.to}>
        <span><strong>{n.title}</strong><small>{n.detail}</small></span>
        <Link className="button" to={n.to}>{n.action}</Link>
      </li>)}</ul> : <p className="muted">You're all caught up.</p>}
    </section>

    <section className="home-block" aria-labelledby="today-h">
      <div className="section-head"><h2 id="today-h">Today</h2><Link to="/schedule" className="link-arrow">Full schedule <ArrowRight size={16} /></Link></div>
      {todayClasses.length ? <ul className="today">{todayClasses.map(({ course: c, meeting: m }) => <li key={c.code + m.section}>
        <span className="today-time">{time(m.start)}</span>
        <Link to={`/classes/${c.code}`} className="today-course"><strong>{c.title}</strong><small>{c.code} {m.kind} in {m.room}</small></Link>
      </li>)}</ul> : <p className="muted">No classes today. <Link to="/classes">Open your classes</Link></p>}
    </section>

    <nav className="tiles" aria-label="Sections">
      {where.map(s => <Link key={s.id} to={s.path} className="tile" data-s={s.id}>
        <strong>{s.label}</strong>
        <span>{fact[s.id]}</span>
      </Link>)}
    </nav>

    {upcoming.length > 0 && <section className="home-block" aria-labelledby="soon-h">
      <div className="section-head"><h2 id="soon-h">Coming up</h2><Link to="/schedule/dates" className="link-arrow">All dates <ArrowRight size={16} /></Link></div>
      <ul className="soon">{upcoming.map(k => <li key={k.label}><span className="soon-date">{shortDate(k.date)}</span><span>{k.label}</span></li>)}</ul>
    </section>}

    <details className="feature-log"><summary><span className="feature-log-icon"><Sparkles size={17} /></span><span><strong>New in this mockup</strong><small>{featureLog.filter(f => f.status === 'Prototype').length} prototypes, {featureLog.filter(f => f.status === 'Planned').length} planned</small></span><span className="feature-log-action">See changes <ArrowRight size={16} /></span></summary><div className="feature-log-body"><p>This is a design concept with fictional student and course data. Prototype means you can try it here. Planned needs a real CMU integration.</p><ul>{featureLog.map(f => <li key={f.title}><span className={`feature-status ${f.status === 'Planned' ? 'is-planned' : ''}`}>{f.status}</span><span><strong>{f.to && f.to !== '/' ? <Link to={f.to}>{f.title}</Link> : f.title}</strong><small>{f.description}</small></span></li>)}</ul></div></details>
  </div>
}
