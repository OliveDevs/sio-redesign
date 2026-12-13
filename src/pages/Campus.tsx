import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { dining, housing, idCard, insurance } from '../data'
import { money } from '../utils'
import { External, Facts, Page, Section, Status } from '../components/ui'

export function CampusHome() {
  const h = housing[0]
  return (
    <Page title="Campus life">
      <ul className="rows">
        <li className="row">
          <div className="row-main"><div className="row-title"><Link to="/campus/housing">Housing</Link></div><div className="muted small">{h.building} {h.room}, {h.type.toLowerCase()} with {h.roommate}</div></div>
          <Status tone="good">Assigned for spring</Status>
        </li>
        <li className="row">
          <div className="row-main"><div className="row-title"><Link to="/campus/dining">Meal plan</Link></div><div className="muted small">{dining.plan}, {dining.blocksLeft} blocks and {money(dining.dineXtraLeft)} DineXtra left</div></div>
          <Status tone="wait">Low balance</Status>
        </li>
        <li className="row">
          <div className="row-main"><div className="row-title"><Link to="/campus/id-card">ID card</Link></div><div className="muted small">Mobile ID active</div></div>
          <Status tone="good">{idCard.status}</Status>
        </li>
        <li className="row">
          <div className="row-main"><div className="row-title"><Link to="/campus/health-insurance">Health insurance</Link></div><div className="muted small">Covered by family plan</div></div>
          <Status tone="plain">{insurance.status}</Status>
        </li>
      </ul>
    </Page>
  )
}

export function Housing() {
  return (
    <Page
      title="Housing"
      intro="Assignments on this page are sample data."
      notes={[
        { q: 'Room changes', a: <p>Eligibility and instructions are on the <External href="https://www.cmu.edu/housing/resident-services/assignments.html">Housing and Residential Education</External> site. Dates and availability are subject to change.</p> },
      ]}
    >
      <Section title="Housing redesign">
        <p>A separate <External href="https://olivedevs.github.io/housing-redesign/">Housing redesign mockup</External> covers resident, applicant and off-campus tasks: maintenance, room selection, waitlists, rates and accommodations.</p>
        <p className="muted small">The mockup does not connect to your housing record or submit requests. Use the <External href="https://www.cmu.edu/housing/">official Housing site</External> for current policies.</p>
      </Section>
      {housing.map(h => (
        <Section key={h.term} title={`${h.term} assignment (sample)`}>
          <Facts items={[['Building', h.building], ['Room', `${h.room}, ${h.type.toLowerCase()}`], ['Roommate', h.roommate], ['Move in', h.moveIn]]} />
        </Section>
      ))}
    </Page>
  )
}

export function Dining() {
  const used = dining.blocksTotal - dining.blocksLeft
  return (
    <Page
      title="Meal plan"
      intro={`Fall plan: ${dining.plan}. Unused blocks expire at the end of the semester. DineXtra carries over to spring.`}
      notes={[
        { q: 'Changing your spring plan', a: <p>Plans can be changed through the end of the first week of classes on the <External href="https://www.cmu.edu/dining/">Dining Services</External> site.</p> },
      ]}
    >
      <div className="cols">
        <div>
          <div className="muted">Meal blocks</div>
          <div className="big">{dining.blocksLeft} left</div>
          <div className="meter"><div style={{ width: `${(used / dining.blocksTotal) * 100}%` }} /></div>
          <div className="muted small" style={{ marginTop: 6 }}>{used} of {dining.blocksTotal} used</div>
        </div>
        <div>
          <div className="muted">DineXtra</div>
          <div className="big">{money(dining.dineXtraLeft)}</div>
          <div className="meter"><div style={{ width: `${((dining.dineXtra - dining.dineXtraLeft) / dining.dineXtra) * 100}%` }} /></div>
          <div className="muted small" style={{ marginTop: 6 }}>{money(dining.dineXtra - dining.dineXtraLeft)} of {money(dining.dineXtra, false)} spent</div>
        </div>
      </div>
    </Page>
  )
}

export function IdCard() {
  const { cardLost, set } = useStore()
  const [confirming, setConfirming] = useState(false)
  return (
    <Page
      title="ID card"
      actions={!cardLost && !confirming && <button className="button button-quiet" onClick={() => setConfirming(true)}>Report lost card</button>}
      notes={[
        { q: 'Replacing a card', a: <p>Report the card lost first so it cannot be used. Replacements are $25 at the <External href="https://www.cmu.edu/idplus/">ID Card Office</External> in the Cohon University Center.</p> },
      ]}
    >
      {confirming && (
        <div className="confirm" role="alertdialog" aria-labelledby="lost-h" style={{ marginBottom: 20 }}>
          <p id="lost-h"><strong>Deactivate this card?</strong> The card stops working immediately. Mobile ID is not affected. Replacements are $25 at the Cohon University Center.</p>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="button" onClick={() => { set({ cardLost: true }); setConfirming(false) }}>Deactivate card</button>
            <button className="button button-quiet" onClick={() => setConfirming(false)}>Cancel</button>
          </div>
        </div>
      )}
      <Facts items={[
        ['Status', cardLost ? <Status tone="due">Reported lost, deactivated</Status> : <Status tone="good">{idCard.status}</Status>],
        ['Issued', idCard.issued],
        ['Mobile ID', idCard.mobileId ? 'Set up on your phone' : 'Not set up'],
        ['Access', cardLost ? 'None. Replacements are issued at the ID Card Office, Cohon University Center.' : idCard.building],
      ]} />
    </Page>
  )
}

export function Insurance() {
  return (
    <Page
      title="Health insurance"
      intro="All students must have health insurance. Students with other coverage can waive the university plan."
      notes={[
        { q: 'Loss of other coverage', a: <p>If your family plan ends, you can enroll in the university plan within 30 days. Contact University Health Services.</p> },
      ]}
    >
      <Facts items={[
        ['Status', <Status tone="plain">{insurance.status}</Status>],
        ['Details', insurance.detail],
        ['Decided', insurance.decided],
        ['Next year', insurance.deadline],
      ]} />
    </Page>
  )
}

