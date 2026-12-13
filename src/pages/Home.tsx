import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Compass, Sparkles } from 'lucide-react'
import { fall2026, student, TODAY, type Day } from '../data'
import { featureLog } from '../featureLog'
import { useStore } from '../store'
import { amountDue, greeting, minutes, money, shortDate, time } from '../utils'

export default function Home() {
  const { paid, contactsConfirmed, preferredName } = useStore()
  useEffect(() => { document.title = 'Home | SIO' }, [])
  const day = (['', 'M', 'T', 'W', 'R', 'F', ''] as (Day | '')[])[TODAY.getDay()]
  const todayClasses = fall2026.flatMap(c => c.meetings.filter(m => day && m.days.includes(day)).map(m => ({ course: c, meeting: m }))).sort((a, b) => minutes(a.meeting.start) - minutes(b.meeting.start))
  const springDue = amountDue('Spring 2027') - paid
  const tasks = [
    springDue > 0 && { title: 'Pay your spring bill', detail: `${money(springDue, false)} is due ${shortDate('2027-01-04')}.`, to: '/finances' },
    !contactsConfirmed && { title: 'Confirm your emergency contacts', detail: 'Required once a year.', to: '/me/family' },
  ].filter(Boolean) as { title: string; detail: string; to: string }[]

  return <div className="student-home">
    <header className="home-head">
      <div>
        <p className="home-date">{TODAY.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        <h1>{greeting()}, {preferredName || student.first}</h1>
      </div>
      <figure className="home-photo">
        <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Carnegie_Mellon_Hamerschlag_Hall_and_Scott_Hall.jpg/1280px-Carnegie_Mellon_Hamerschlag_Hall_and_Scott_Hall.jpg" alt="" />
        <figcaption><a href="https://commons.wikimedia.org/wiki/File:Carnegie_Mellon_Hamerschlag_Hall_and_Scott_Hall.jpg" target="_blank" rel="noreferrer">Photo: Dllu, CC BY-SA 4.0</a></figcaption>
      </figure>
    </header>
    <section className="home-attention" aria-labelledby="attention-heading">
      <h2 id="attention-heading">{tasks.length ? 'To do' : 'Nothing needs your attention right now'}</h2>
      {tasks.length > 0 && <ul>{tasks.map(t => <li key={t.to}><Link to={t.to}><span><strong>{t.title}</strong><small>{t.detail}</small></span><ArrowRight size={18} /></Link></li>)}</ul>}
    </section>
    <section className="hub-today" aria-labelledby="today-heading">
      <div className="section-head"><div><h2 id="today-heading">Today's classes</h2><p className="muted small">Fall 2026</p></div><Link to="/schedule" className="link-arrow">Full schedule <ArrowRight size={16} /></Link></div>
      {todayClasses.length ? <ul className="today-agenda">{todayClasses.map(({ course: c, meeting: m }) => <li key={c.code + m.section}>
        <div className="agenda-time"><strong>{time(m.start)}</strong><span>{time(m.end)}</span></div>
        <Link to={`/classes/${c.code}`} className="agenda-course"><span className="course-code">{c.code}, {m.kind}</span><strong>{c.title}</strong><span className="muted small">{m.room}</span></Link>
        <Link to={`/classes/${c.code}`} className="agenda-help">Course page <ArrowRight size={16} /></Link>
      </li>)}</ul> : <p className="hub-empty">No classes today. <Link to="/classes">My classes</Link></p>}
    </section>
    <div className="hub-paths">
      <Link to="/classes" className="hub-path"><BookOpen size={24} /><span><strong>My classes</strong><small>Course links, office hours and help</small></span><ArrowRight size={20} /></Link>
      <Link to="/help/support" className="hub-path"><Compass size={24} /><span><strong>Support and benefits</strong><small>Tutoring, food and other services</small></span><ArrowRight size={20} /></Link>
    </div>
    <nav className="hub-admin" aria-label="Other pages"><span>Other pages:</span><Link to="/schedule/registration">Registration</Link><Link to="/finances">Finances</Link><Link to="/documents">Documents</Link><Link to="/help/links">All resources</Link></nav>
    <details className="feature-log"><summary><span className="feature-log-icon"><Sparkles size={17} /></span><span><strong>Changes in this concept</strong><small>{featureLog.filter(f => f.status === 'Prototype').length} prototypes, {featureLog.filter(f => f.status === 'Planned').length} planned</small></span><span className="feature-log-action">See list <ArrowRight size={16} /></span></summary><div className="feature-log-body"><p>This is a design concept with made-up student and course data. Prototype means it works in this demo. Planned means it would need a connection to CMU's systems.</p><ul>{featureLog.map(f => <li key={f.title}><span className={`feature-status ${f.status === 'Planned' ? 'is-planned' : ''}`}>{f.status}</span><span><strong>{f.to && f.to !== '/' ? <Link to={f.to}>{f.title}</Link> : f.title}</strong><small>{f.description}</small></span></li>)}</ul></div></details>
  </div>
}
