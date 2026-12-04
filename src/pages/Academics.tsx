import { useState } from 'react'
import { Link } from 'react-router-dom'
import { enrollment, gradeHistory, student, transcriptOrders, transferCredit, vouchers } from '../data'
import { cumulativeQpa, qpaHistory, termQpa, unitsEarned, units } from '../utils'
import { Chart, External, Facts, Page, Section, Status } from '../components/ui'

export function Grades() {
  const terms = [...gradeHistory].reverse()
  const [term, setTerm] = useState(terms[0].term)
  const [showTransfer, setShowTransfer] = useState(false)
  const t = gradeHistory.find(x => x.term === term)!
  const hist = qpaHistory()
  const s = termQpa(t.courses)
  const isCurrent = t.courses.every(c => c.grade === null)
  const row = hist.find(h => h.term === term)

  return (
    <Page
      intro={`Cumulative QPA ${cumulativeQpa().toFixed(2)} across ${unitsEarned()} units earned.`}
      actions={<>
        <button className="button button-quiet" onClick={() => window.print()}>Print</button>
        <button className="button button-quiet" onClick={() => alert('In the real SIO this downloads your unofficial record as a PDF.')}>Unofficial record (PDF)</button>
      </>}
      notes={[
        { q: 'When do final grades show up?', a: <p>Fall final grades are posted Dec 21. Midterm grades disappear once finals are in. Undergraduates only see plus and minus grades at midterm.</p> },
        { q: 'How is QPA calculated?', a: <p>Each grade is worth points (A is 4, B is 3, C is 2, D is 1, R is 0), multiplied by the course's units. Pass/no pass courses and AP credit count toward units but not toward QPA.</p> },
        { q: 'Vouchers', a: <><p>You have {vouchers.available} voucher left. A voucher lets you drop a course or switch it to pass/no pass after the deadline.</p>{vouchers.used.map(v => <p key={v.code}>Used {v.date}: {v.code}, {v.action.toLowerCase()} ({v.term}).</p>)}</> },
        { q: 'Missing a spring 2020 grade?', a: <p>If a spring 2020 grade was blank or changed after Jan 24, 2021, email the University Registrar's Office to elect pass/no pass.</p> },
      ]}
    >
      <Section
        title={showTransfer ? 'AP and transfer credit' : term}
        aside={
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            {!showTransfer && (
              <select className="input" style={{ width: 'auto' }} value={term} onChange={e => setTerm(e.target.value)} aria-label="Semester">
                {terms.map(x => <option key={x.term}>{x.term}</option>)}
              </select>
            )}
            <button className="text-button nowrap" onClick={() => setShowTransfer(v => !v)}>{showTransfer ? 'Back to semesters' : 'AP and transfer credit'}</button>
          </div>
        }
      >
        {showTransfer ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Counts as</th><th>From</th><th className="num">Units</th></tr></thead>
              <tbody>
                {transferCredit.map(c => (
                  <tr key={c.code}>
                    <td><div className="course-title">{c.title}</div><div className="course-code">{c.code}</div></td>
                    <td>{c.source}, score {c.score}</td>
                    <td className="num">{c.units}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="muted small" style={{ marginTop: 12 }}>These count toward your degree but have no grade and don't affect QPA.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Course</th><th className="num">Units</th>{isCurrent ? <th className="num">Midterm</th> : null}<th className="num">Final</th></tr>
              </thead>
              <tbody>
                {t.courses.map(c => (
                  <tr key={c.code}>
                    <td><div className="course-title">{c.title}</div><div className="course-code">{c.code}</div></td>
                    <td className="num">{c.units}</td>
                    {isCurrent ? <td className="num">{c.midterm}</td> : null}
                    <td className="num">{c.grade ?? <span className="muted">Dec 21</span>}</td>
                  </tr>
                ))}
              </tbody>
              {!isCurrent && row && (
                <tfoot>
                  <tr>
                    <td>Semester QPA {s.qpa?.toFixed(2)}<span className="muted" style={{ fontWeight: 400 }}>, cumulative {row.cumulative.toFixed(2)}</span></td>
                    <td className="num">{units(t.courses)}</td>
                    <td className="num" />
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        )}
      </Section>

      <Section title="QPA over time" aside={<span className="muted small"><span style={{ color: 'var(--red)' }}>Solid</span> is each semester, dashed is cumulative</span>}>
        <Chart points={hist.map(h => ({ label: h.short, a: h.semester, b: h.cumulative }))} />
      </Section>
    </Page>
  )
}

export function Enrollment() {
  return (
    <Page intro="Whether you count as enrolled full time, by semester. Insurance companies and loan servicers ask for this.">
      <div className="table-wrap">
        <table>
          <thead><tr><th>Semester</th><th>Status</th><th>Load</th><th className="num">Units</th></tr></thead>
          <tbody>
            {enrollment.map(e => (
              <tr key={e.term}>
                <td className="course-title">{e.term}</td>
                <td><Status tone={e.status === 'Completed' ? 'plain' : 'good'}>{e.status}</Status></td>
                <td>{e.level}</td>
                <td className="num">{e.units}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ marginTop: 20 }}>Full time means 36 units or more. Need proof? <Link to="/academics/verification">Get an enrollment verification</Link>.</p>
    </Page>
  )
}

export function Verification() {
  const [sent, setSent] = useState(false)
  return (
    <Page
      intro="An official letter that confirms you're enrolled. Free, and usually ready within a minute."
      notes={[
        { q: 'Who provides these letters?', a: <p>Carnegie Mellon uses the National Student Clearinghouse. Letters can be sent to you or straight to an insurer, employer or lender.</p> },
        { q: 'Can I get a letter for a future semester?', a: <p>Yes, once you're registered. The letter will say you're registered rather than enrolled until classes start.</p> },
      ]}
    >
      {sent ? (
        <p className="flash">Request sent. The letter will be emailed to {student.email}.</p>
      ) : (
        <form className="form" onSubmit={e => { e.preventDefault(); setSent(true) }}>
          <div className="field">
            <label htmlFor="v-term">Semester</label>
            <select id="v-term" className="input"><option>Fall 2026, current</option><option>Spring 2027, registered</option><option>All semesters</option></select>
          </div>
          <div className="field">
            <span className="label">What it should show</span>
            <label className="choice"><input type="radio" name="kind" defaultChecked /> Enrollment status only</label>
            <label className="choice"><input type="radio" name="kind" /> Enrollment status and expected graduation date</label>
            <label className="choice"><input type="radio" name="kind" /> Good student discount (for car insurance)</label>
          </div>
          <div className="field">
            <label htmlFor="v-to">Send to</label>
            <input id="v-to" className="input" defaultValue={student.email} />
            <span className="hint">Your Andrew email, or the email of whoever asked for it</span>
          </div>
          <div><button className="button">Request letter</button></div>
        </form>
      )}
    </Page>
  )
}

export function Transcripts() {
  return (
    <Page
      intro="Order an official transcript for a job, internship or grad school. Electronic copies arrive the same day."
      actions={<button className="button" onClick={() => alert('In the real SIO this opens the transcript ordering service.')}>Order a transcript</button>}
      notes={[
        { q: 'How much does it cost?', a: <p>Electronic transcripts are free. Printed copies have a mailing fee that depends on where they go.</p> },
        { q: 'Is there anything blocking my transcript?', a: <p>No. Holds from unpaid balances or missing paperwork would show here.</p> },
        { q: 'I just need to see my grades', a: <p>Use <Link to="/academics/grades">Grades and QPA</Link> and download the unofficial record. It's free and instant.</p> },
      ]}
    >
      <Section title="Past orders">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Ordered</th><th>Sent to</th><th>Type</th><th>Status</th></tr></thead>
            <tbody>
              {transcriptOrders.map(o => (
                <tr key={o.date}>
                  <td className="nowrap">{o.date}</td>
                  <td>{o.to}</td>
                  <td>{o.type}</td>
                  <td><Status tone="good">{o.status}</Status></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </Page>
  )
}

export function Graduation() {
  return (
    <Page
      intro={`You're on track to graduate in ${student.expectedGraduation}. Check how your name will look on the diploma before your final semester.`}
      notes={[
        { q: 'How do I check my degree requirements?', a: <p>Use the <External href="https://academicaudit.andrew.cmu.edu/">Stellic degree audit</External> or talk with your advisor, {student.advisor}.</p> },
        { q: 'When do I apply to graduate?', a: <p>Carnegie Mellon adds you to the graduation list automatically. You only need to confirm your diploma name and mailing address by March 1 of your final year.</p> },
      ]}
    >
      <Facts items={[
        ['Degree', `Bachelor of Science in ${student.major}`],
        ['Minor', student.minor],
        ['College', student.college],
        ['Expected graduation', student.expectedGraduation],
        ['Name on diploma', `${student.first} ${student.middle} ${student.last}`],
        ['Diploma mailing address', 'Not set yet. You can add one starting in your final semester.'],
        ['Commencement', 'Sunday, May 14, 2028'],
      ]} />
    </Page>
  )
}
