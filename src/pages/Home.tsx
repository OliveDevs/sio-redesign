import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Compass, Sparkles } from 'lucide-react'
import { fall2026, student, TODAY, type Day } from '../data'
import { featureLog } from '../featureLog'
import { useStore } from '../store'
import { amountDue, minutes, shortDate, time } from '../utils'

export default function Home() {
  const { paid, contactsConfirmed } = useStore()
  useEffect(() => { document.title = 'Your student hub | SIO' }, [])
  const day = (['', 'M', 'T', 'W', 'R', 'F', ''] as (Day | '')[])[TODAY.getDay()]
  const todayClasses = fall2026.flatMap(c => c.meetings.filter(m => day && m.days.includes(day)).map(m => ({ course: c, meeting: m }))).sort((a, b) => minutes(a.meeting.start) - minutes(b.meeting.start))
  const tasks = [
    !contactsConfirmed && { title: 'Review your emergency contacts', detail: 'Keep the right people on file.', to: '/me/family' },
    amountDue('Spring 2027') - paid > 0 && { title: 'Review your spring bill', detail: `Payment is due ${shortDate('2027-01-04')}.`, to: '/finances' },
  ].filter(Boolean) as { title: string; detail: string; to: string }[]

  return <div className="student-home">
    <header className="hub-welcome">
      <div className="hub-photo" aria-hidden="true"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Carnegie_Mellon_Hamerschlag_Hall_and_Scott_Hall.jpg/1280px-Carnegie_Mellon_Hamerschlag_Hall_and_Scott_Hall.jpg" alt="" /></div>
      <div className="hub-welcome-inner">
        <span className="hub-identity">Carnegie Mellon University <span aria-hidden="true">/</span> Student Information Online</span>
        <span className="home-date">{TODAY.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
        <h1>Welcome to SIO<span className="hub-period">.</span></h1>
        <p>Good to see you, {student.first}. What do you need today?</p>
      </div>
      <a className="hub-photo-credit" href="https://commons.wikimedia.org/wiki/File:Carnegie_Mellon_Hamerschlag_Hall_and_Scott_Hall.jpg" target="_blank" rel="noreferrer">Campus photo: Dllu · CC BY-SA 4.0 · cropped</a>
    </header>
    <div className="hub-paths">
      <Link to="/classes" className="hub-path"><BookOpen size={24} /><span><strong>My classes</strong><small>Class links, office hours & course help</small></span><ArrowRight size={20} /></Link>
      <Link to="/help/support" className="hub-path"><Compass size={24} /><span><strong>Support & benefits</strong><small>Tutoring, everyday essentials & more</small></span><ArrowRight size={20} /></Link>
    </div>
    <section className="hub-today" aria-labelledby="today-heading">
      <div className="section-head"><div><h2 id="today-heading">Today’s classes</h2><p className="muted small">Fall 2026 · Sample schedule</p></div><Link to="/schedule" className="link-arrow">Full schedule <ArrowRight size={16} /></Link></div>
      {todayClasses.length ? <ul className="today-agenda">{todayClasses.map(({ course: c, meeting: m }) => <li key={c.code + m.section}>
        <div className="agenda-time"><strong>{time(m.start)}</strong><span>{time(m.end)}</span></div>
        <Link to={`/classes/${c.code}`} className="agenda-course"><span className="course-code">{c.code} · {m.kind}</span><strong>{c.title}</strong><span className="muted small">{m.room}</span></Link>
        <Link to={`/classes/${c.code}`} className="agenda-help">Course & help <ArrowRight size={16} /></Link>
      </li>)}</ul> : <p className="hub-empty">No classes on your schedule today. <Link to="/classes">Open your classes →</Link></p>}
    </section>
    {tasks.length > 0 && <details className="hub-review"><summary><span>{tasks.length} items to review</span><span className="muted small">Account & personal information</span></summary><ul>{tasks.map(t => <li key={t.to}><Link to={t.to}><strong>{t.title}</strong><span>{t.detail}</span><ArrowRight size={16} /></Link></li>)}</ul></details>}
    <nav className="hub-admin" aria-label="Common student tasks"><span>Looking for something else?</span><Link to="/schedule/registration">Registration</Link><Link to="/finances">Finances</Link><Link to="/documents">Documents</Link><Link to="/help/links">All resources →</Link></nav>
    <details className="feature-log"><summary><span className="feature-log-icon"><Sparkles size={17} /></span><span><strong>New in this mockup</strong><small>Our feature tracker · {featureLog.filter(f => f.status === 'Prototype').length} prototypes, {featureLog.filter(f => f.status === 'Planned').length} planned</small></span><span className="feature-log-action">See changes <ArrowRight size={16} /></span></summary><div className="feature-log-body"><p>This is a design concept with fictional student and course data. “Prototype” means you can explore it here; “Planned” needs a real CMU integration.</p><ul>{featureLog.map(f => <li key={f.title}><span className={`feature-status ${f.status === 'Planned' ? 'is-planned' : ''}`}>{f.status}</span><span><strong>{f.to && f.to !== '/' ? <Link to={f.to}>{f.title}</Link> : f.title}</strong><small>{f.description}</small></span></li>)}</ul></div></details>
  </div>
}
