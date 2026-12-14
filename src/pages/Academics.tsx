import { useState } from 'react'
import { Link } from 'react-router-dom'
import { enrollment, gradeHistory, student, transcriptOrders, transferCredit, vouchers } from '../data'
import { cumulativeQpa, downloadSample, qpaHistory, termQpa, unitsEarned, units } from '../utils'
import { useStore } from '../store'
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
      intro={`Cumulative QPA ${cumulativeQpa().toFixed(2)}. ${unitsEarned()} units earned at Carnegie Mellon. AP and transfer credit is listed separately.`}
      actions={<>
        <button className="button button-quiet" onClick={() => window.print()}>Print</button>
        <button className="button button-quiet" onClick={() => downloadSample('Unofficial record', new Date().toISOString().slice(0, 10))}>Unofficial record (PDF)</button>
      </>}
      notes={[
        { q: 'Final grade posting', a: <p>Fall 2026 final grades are posted Dec 21. Midterm grades are removed once final grades post. Undergraduate plus and minus grades are given at midterm only.</p> },
        { q: 'QPA calculation', a: <p>Each grade has a point value (A 4, B 3, C 2, D 1, R 0), multiplied by the course units. Pass/no pass courses and AP credit count toward units earned but are not factored into QPA.</p> },
        { q: 'Vouchers', a: <><p>Vouchers available: {vouchers.available}. A voucher allows you to drop a course or change it to pass/no pass after the deadline.</p>{vouchers.used.map(v => <p key={v.code}>Used {v.date}: {v.code}, {v.action.toLowerCase()} ({v.term}).</p>)}</> },
        { q: 'Spring 2020 grades', a: <p>If a spring 2020 grade was blank or changed after Jan 24, 2021, email the University Registrar's Office to elect pass/no pass.</p> },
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
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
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
            <p className="muted small" style={{ marginTop: 12 }}>AP and transfer credit counts toward your degree. It has no grade and is not factored into QPA.</p>
          </div>
        ) : (
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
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
                    <td className="num">{c.grade ?? <span className="muted">Posted Dec 21</span>}</td>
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

      <Section title="QPA over time" aside={<span className="muted small"><span style={{ color: 'var(--red-ink)' }}>Solid</span>: semester. Dashed: cumulative.</span>}>
        <Chart points={hist.map(h => ({ label: h.short, a: h.semester, b: h.cumulative }))} />
      </Section>
    </Page>
  )
}

export function Enrollment() {
  return (
    <Page>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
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
      <p className="muted" style={{ marginTop: 20 }}>Full time is 36 units or more. For an official letter, request an <Link to="/academics/verification">enrollment verification</Link>.</p>
    </Page>
  )
}

export function Verification() {
  const [sent, setSent] = useState(false)
  return (
    <Page
      intro="Enrollment verification letters are free and are usually issued within a minute."
      notes={[
        { q: 'Who issues the letters', a: <p>Carnegie Mellon uses the National Student Clearinghouse. Letters can be sent to you or directly to an insurer, employer or lender.</p> },
        { q: 'Future semesters', a: <p>You can request a letter for a future semester once you are registered. Until classes start, the letter states that you are registered rather than enrolled.</p> },
      ]}
    >
      {sent ? (
        <p className="flash">Request submitted. The letter will be emailed to {student.email}.</p>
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
            <label className="choice"><input type="radio" name="kind" /> Good student discount, for auto insurance</label>
          </div>
          <div className="field">
            <label htmlFor="v-to">Send to</label>
            <input id="v-to" className="input" defaultValue={student.email} />
            <span className="hint">Your Andrew email or the requester's email</span>
          </div>
          <div><button className="button">Request letter</button></div>
        </form>
      )}
    </Page>
  )
}

export function Transcripts() {
  const { transcriptOrders: placed, set } = useStore()
  const [ordering, setOrdering] = useState(false)
  const [to, setTo] = useState('')
  const [type, setType] = useState('Electronic')
  const orders = [...placed, ...transcriptOrders]
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!to.trim()) return
    const d = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    set({ transcriptOrders: [{ date: d, to: to.trim(), type, status: type === 'Electronic' ? 'Sending today' : 'Printing, 3 to 5 days' }, ...placed] })
    setOrdering(false); setTo('')
  }
  return (
    <Page
      intro="Electronic transcripts are delivered the same day."
      actions={!ordering && <button className="button" onClick={() => setOrdering(true)}>Order a transcript</button>}
      notes={[
        { q: 'Cost', a: <p>Electronic transcripts are free. Printed transcripts have a mailing fee based on the destination.</p> },
        { q: 'Holds', a: <p>You have no holds. Holds for unpaid balances or missing documents are listed here.</p> },
        { q: 'Unofficial transcript', a: <p>Download your unofficial record from <Link to="/academics/grades">Grades and QPA</Link>. It is free and available immediately.</p> },
      ]}
    >
      {ordering && (
        <Section title="New order">
          <form className="form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="t-to">Send to</label>
              <input id="t-to" className="input" value={to} onChange={e => setTo(e.target.value)} placeholder="School, employer or your own email" />
            </div>
            <div className="field">
              <label htmlFor="t-type">Type</label>
              <select id="t-type" className="input" value={type} onChange={e => setType(e.target.value)}><option>Electronic</option><option>Printed, mailed</option></select>
              <span className="hint">Electronic is free. Printed copies have a mailing fee.</span>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="button">Place order</button>
              <button type="button" className="button button-quiet" onClick={() => setOrdering(false)}>Cancel</button>
            </div>
          </form>
        </Section>
      )}
      <Section title="Past orders">
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
          <table>
            <thead><tr><th>Ordered</th><th>Sent to</th><th>Type</th><th>Status</th></tr></thead>
            <tbody>
              {orders.map((o, i) => (
                <tr key={o.date + o.to + i}>
                  <td className="nowrap">{o.date}</td>
                  <td>{o.to}</td>
                  <td>{o.type}</td>
                  <td><Status tone={o.status.startsWith('Delivered') ? 'good' : 'wait'}>{o.status}</Status></td>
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
      intro={`Expected graduation: ${student.expectedGraduation}. Review your diploma name before your final semester.`}
      notes={[
        { q: 'Degree requirements', a: <p>See the <External href="https://academicaudit.andrew.cmu.edu/">Stellic degree audit</External> or contact your advisor, {student.advisor}.</p> },
        { q: 'Applying to graduate', a: <p>No application is needed. Carnegie Mellon adds you to the graduation list. Confirm your diploma name and mailing address by March 1 of your final year.</p> },
      ]}
    >
      <Facts items={[
        ['Degree', `Bachelor of Science in ${student.major} and ${student.secondMajor}`],
        ['College', student.college],
        ['Expected graduation', student.expectedGraduation],
        ['Name on diploma', `${student.first} ${student.last}`],
        ['Diploma mailing address', 'Not set. Can be added starting in your final semester.'],
        ['Commencement', 'Sunday, May 14, 2028'],
      ]} />
    </Page>
  )
}
