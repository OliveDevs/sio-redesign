import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BookOpen, CalendarPlus } from 'lucide-react'
import { dayNames, fall2026 } from '../data'
import { essentialsFor, supportResources, supportTopics, type SupportTopic } from '../studentHub'
import { dayList, downloadIcs, minutes, time } from '../utils'
import { External, Page } from '../components/ui'

export function Support() {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState<SupportTopic | 'All areas'>('All areas')
  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
    return supportResources.filter(r => (topic === 'All areas' || r.topic === topic) && terms.every(t => `${r.need} ${r.service} ${r.description} ${r.keywords}`.toLowerCase().includes(t)))
  }, [query, topic])
  return <Page title="Support & benefits" bare>
    <div className="support-finder">
      <div className="field"><label htmlFor="support-search">Search support resources</label><input className="input" type="search" id="support-search" placeholder="For example, tutoring, groceries, software" value={query} onChange={e => { setQuery(e.target.value); setTopic('All areas') }} /></div>
      <div className="field"><label htmlFor="support-topic">Area</label><select className="input" id="support-topic" value={topic} onChange={e => setTopic(e.target.value as SupportTopic | 'All areas')}><option>All areas</option>{supportTopics.map(t => <option key={t}>{t}</option>)}</select></div>
    </div>
    <p className="muted small" role="status">Showing {results.length} {results.length === 1 ? 'resource' : 'resources'}.</p>
    <div className="support-results">{results.map(r => <article className="support-result" key={r.id}>
      <h2>{r.need}</h2><p>{r.description}</p>
      <p className="muted small"><strong>{r.service}</strong><br />{r.access}</p>
      {r.to ? <Link to={r.to} className="link-arrow">{r.action}<ArrowRight size={16} /></Link> : <External href={r.href!}>{r.action} <ArrowUpRight size={16} /></External>}
    </article>)}</div>
    {results.length === 0 && <div className="hub-empty"><p>No resources match your search.</p><button className="text-button" onClick={() => { setQuery(''); setTopic('All areas') }}>Clear search</button></div>}
    <div className="support-next"><h2>Other resources</h2><p>CMU's student support guide lists offices and services by topic.</p><External href="https://www.cmu.edu/student-success/other-resources/need-advice/where-to-go-for-help.html">Student support guide</External><Link to="/help/links">Resource directory</Link></div>
    <p className="muted small">Information reviewed Dec 4, 2026. See the official pages for current availability, eligibility and instructions.</p>
  </Page>
}

export function MyClasses() {
  return <Page title="My classes" bare actions={<Link to="/schedule" className="button button-quiet">View schedule</Link>}>
    <p className="muted small">Fall 2026. Course and staff information is sample data.</p>
    <div className="my-class-list">{fall2026.map(c => <Link className="my-class" to={`/classes/${c.code}`} key={c.code}><BookOpen size={23} /><span><span className="course-code">{c.code}, {c.units} units</span><strong>{c.title}</strong><small>{c.instructor}</small></span><span className="class-open">Open class <ArrowRight size={18} /></span></Link>)}</div>
    <div className="support-next"><h2>Academic support</h2><p>Tutoring, coaching and study skills support.</p><Link to="/help/support">Support and benefits</Link></div>
  </Page>
}

export function ClassDetail() {
  const { code } = useParams()
  const course = fall2026.find(c => c.code === code)
  if (!course) return <Page title="Class not found" intro="This class is not in the demo schedule."><Link to="/classes">Back to my classes</Link></Page>
  const essentials = essentialsFor(course.code)
  return <Page title={course.title} intro={`${course.code}, Fall 2026, ${course.units} units`} bare actions={<Link to="/classes" className="button button-quiet">All my classes</Link>}>
    <p className="course-demo-note">Sample course page. Staff, meetings and office hours are fictional. External links go to real CMU pages.</p>
    <div className="class-workspace">
      <section className="course-panel"><h2>Course information</h2><dl className="course-facts"><div><dt>Instructor</dt><dd>{course.instructor}</dd></div><div><dt>Meetings</dt><dd>{course.meetings.map(m => <p key={m.kind + m.section}>{dayList(m.days)}, {time(m.start)} to {time(m.end)}<br /><span className="muted small">{m.kind}, {m.room}</span></p>)}</dd></div><div><dt>Syllabus</dt><dd>{essentials.syllabusUrl ? <External href={essentials.syllabusUrl}>Open syllabus</External> : <span className="muted">Not available in this demo.</span>}</dd></div></dl>
        <h3>Course tools</h3>{essentials.tools.length ? <ul className="shortcuts">{essentials.tools.map(t => <li key={t.url}><External href={t.url}>{t.label}</External></li>)}</ul> : <><p className="muted small">No course links in this demo.</p><External href="https://www.cmu.edu/canvas/">Canvas</External></>}
      </section>
      <section className="course-panel"><h2>Office hours and course staff</h2>{essentials.officeHours.length ? essentials.officeHours.map(h => <div className="office-session" key={h.host + h.date}><h3>{h.host}</h3><p>{dayNames[h.day]}, {time(h.start)} to {time(h.end)}</p><p className="muted small">{h.location}</p><p>{h.instructions}</p><button className="button button-quiet" onClick={() => downloadIcs(`sample-${course.code}-office-hours.ics`, [{ title: `SAMPLE ONLY: ${course.code} office hours`, date: h.date, time: time(h.start), minutes: minutes(h.end) - minutes(h.start), location: h.location, note: 'Fictional example session for the SIO redesign. Not an actual office hour.' }])}><CalendarPlus size={16} />Add to calendar</button></div>) : <p className="muted">Office hours are not listed here. See the syllabus or Canvas.</p>}
        {essentials.contact && <p className="muted small">Example contact: {essentials.contact.email}</p>}
      </section>
      <section className="course-panel"><h2>Getting help</h2><p>{essentials.helpInstructions ?? 'Follow the course staff\'s instructions in the syllabus or on Canvas. Tutoring is available through the Student Academic Success Center.'}</p><div className="course-help-links"><External href="https://www.cmu.edu/student-success/">Tutoring</External><External href="https://www.cmu.edu/student-success/programs/coaching.html">Success coaching</External><Link to="/help/support">All support resources</Link></div></section>
      <section className="course-panel"><h2>Assignments and announcements</h2><p className="muted">Coursework is not connected in this demo. See Canvas or the course tools for assignments and announcements.</p>{essentials.submissionPolicy && <p>{essentials.submissionPolicy}</p>}<Link to="/schedule/finals">Final exam schedule</Link></section>
    </div>
  </Page>
}
