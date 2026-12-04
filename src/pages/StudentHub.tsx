import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BookOpen, CalendarPlus } from 'lucide-react'
import { dayNames, fall2026 } from '../data'
import { essentialsFor, supportResources, supportTopics, type SupportTopic } from '../studentHub'
import { dayList, downloadIcs, minutes, time } from '../utils'
import { External, Page } from '../components/ui'

export function Support() {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState<SupportTopic | 'All areas'>('Learning & classes')
  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
    return supportResources.filter(r => (topic === 'All areas' || r.topic === topic) && terms.every(t => `${r.need} ${r.service} ${r.description} ${r.keywords}`.toLowerCase().includes(t)))
  }, [query, topic])
  return <Page title="Support & benefits" intro="Start with what you need. You don’t have to know which office to ask." bare>
    <div className="support-finder">
      <div className="field"><label htmlFor="support-search">What could use a little help?</label><input className="input" type="search" id="support-search" placeholder="Try getting organized, groceries, software…" value={query} onChange={e => { setQuery(e.target.value); setTopic('All areas') }} /></div>
      <div className="field"><label htmlFor="support-topic">Explore an area</label><select className="input" id="support-topic" value={topic} onChange={e => setTopic(e.target.value as SupportTopic | 'All areas')}><option>All areas</option>{supportTopics.map(t => <option key={t}>{t}</option>)}</select></div>
    </div>
    <p className="muted small" role="status">{results.length} starting {results.length === 1 ? 'point' : 'points'} · Explore options at your own pace.</p>
    <div className="support-results">{results.map(r => <article className="support-result" key={r.id}>
      <span className="hub-eyebrow">{r.topic}</span><h2>{r.need}</h2><p>{r.description}</p>
      <p className="muted small"><strong>{r.service}</strong><br />{r.access}</p>
      {r.to ? <Link to={r.to} className="link-arrow">{r.action}<ArrowRight size={16} /></Link> : <External href={r.href!}>{r.action} <ArrowUpRight size={16} /></External>}
    </article>)}</div>
    {results.length === 0 && <div className="hub-empty"><p>No matching resources yet.</p><button className="text-button" onClick={() => { setQuery(''); setTopic('All areas') }}>Show all areas</button></div>}
    <div className="support-next"><h2>Still not sure where to start?</h2><p>CMU’s support guide can help you find a person or service.</p><External href="https://www.cmu.edu/student-success/other-resources/need-advice/where-to-go-for-help.html">Open the official guide ↗</External><Link to="/help/links">Browse all university resources →</Link></div>
    <p className="muted small">Public resource information reviewed December 4, 2026. Check the official pages for current availability, eligibility and instructions.</p>
  </Page>
}

export function MyClasses() {
  return <Page title="My classes" intro="The same place for every class: course links, office hours and ways to get help." bare actions={<Link to="/schedule" className="button button-quiet">View schedule</Link>}>
    <p className="muted small">Fall 2026 · All course and staff information is fictional sample data.</p>
    <div className="my-class-list">{fall2026.map(c => <Link className="my-class" to={`/classes/${c.code}`} key={c.code}><BookOpen size={23} /><span><span className="course-code">{c.code} · {c.units} units</span><strong>{c.title}</strong><small>{c.instructor}</small></span><span className="class-open">Open class <ArrowRight size={18} /></span></Link>)}</div>
    <div className="support-next"><h2>Need help across your classes?</h2><p>Find tutoring or support with planning and study habits.</p><Link to="/help/support">Explore academic support →</Link></div>
  </Page>
}

export function ClassDetail() {
  const { code } = useParams()
  const course = fall2026.find(c => c.code === code)
  if (!course) return <Page title="Class not found" intro="This class isn’t part of the demo schedule."><Link to="/classes">Back to my classes</Link></Page>
  const essentials = essentialsFor(course.code)
  return <Page title={course.title} intro={`${course.code} · Fall 2026 · ${course.units} units`} bare actions={<Link to="/classes" className="button button-quiet">All my classes</Link>}>
    <p className="course-demo-note">Sample course page. Staff, meetings and office hours are fictional. External resource links lead to real CMU services.</p>
    <div className="class-workspace">
      <section className="course-panel"><h2>Class essentials</h2><dl className="course-facts"><div><dt>Instructor</dt><dd>{course.instructor}</dd></div><div><dt>Meetings</dt><dd>{course.meetings.map(m => <p key={m.kind + m.section}>{dayList(m.days)} · {time(m.start)}–{time(m.end)}<br /><span className="muted small">{m.kind} · {m.room}</span></p>)}</dd></div><div><dt>Syllabus</dt><dd>{essentials.syllabusUrl ? <External href={essentials.syllabusUrl}>Open syllabus</External> : <span className="muted">Not published in this demo.</span>}</dd></div></dl>
        <h3>Class tools</h3>{essentials.tools.length ? <ul className="shortcuts">{essentials.tools.map(t => <li key={t.url}><External href={t.url}>{t.label}</External></li>)}</ul> : <><p className="muted small">Course-specific links haven’t been published in this demo.</p><External href="https://www.cmu.edu/canvas/">Open Canvas homepage ↗</External></>}
      </section>
      <section className="course-panel"><h2>Office hours & course team</h2>{essentials.officeHours.length ? essentials.officeHours.map(h => <div className="office-session" key={h.host + h.date}><h3>{h.host}</h3><p>{dayNames[h.day]} · {time(h.start)}–{time(h.end)}</p><p className="muted small">{h.location}</p><p>{h.instructions}</p><button className="button button-quiet" onClick={() => downloadIcs(`sample-${course.code}-office-hours.ics`, [{ title: `SAMPLE ONLY: ${course.code} office hours`, date: h.date, time: time(h.start), minutes: minutes(h.end) - minutes(h.start), location: h.location, note: 'Fictional example session for the SIO redesign. Not an actual office hour.' }])}><CalendarPlus size={16} />Add example session to calendar</button></div>) : <p className="muted">Office hours haven’t been published here. Check your syllabus or Canvas; this doesn’t mean the course has no office hours.</p>}
        {essentials.contact && <p className="muted small">Example contact: {essentials.contact.email}</p>}
      </section>
      <section className="course-panel"><h2>When you need help</h2><p>{essentials.helpInstructions ?? 'Start with the course team’s instructions in your syllabus or Canvas. Campus academic support is another place to start.'}</p><div className="course-help-links"><External href="https://www.cmu.edu/student-success/">Check tutoring options ↗</External><External href="https://www.cmu.edu/student-success/programs/coaching.html">Get help with organization ↗</External><Link to="/help/support">Explore all support →</Link></div></section>
      <section className="course-panel"><h2>Deadlines & class updates</h2><p className="muted">Coursework isn’t connected in this prototype. Check Canvas or the course’s published tools for current assignments and announcements.</p>{essentials.submissionPolicy && <p>{essentials.submissionPolicy}</p>}<Link to="/schedule/finals">View the sample final exam schedule →</Link></section>
    </div>
  </Page>
}
