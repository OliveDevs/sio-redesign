import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { dining, housing, idCard, insurance } from '../data'
import { money } from '../utils'
import { External, Facts, Page, Section, Status } from '../components/ui'

export function CampusHome() {
  const h = housing[0]
  return (
    <Page title="Campus life" intro="Where you live, what you eat and the card that gets you in.">
      <ul className="rows">
        <li className="row">
          <div className="row-main"><div className="row-title"><Link to="/campus/housing">Housing</Link></div><div className="muted small">{h.building} {h.room}, {h.type.toLowerCase()} with {h.roommate}</div></div>
          <Status tone="good">Assigned for spring</Status>
        </li>
        <li className="row">
          <div className="row-main"><div className="row-title"><Link to="/campus/dining">Meal plan</Link></div><div className="muted small">{dining.plan}, {dining.blocksLeft} blocks and {money(dining.dineXtraLeft)} DineXtra left</div></div>
          <Status tone="wait">Running low</Status>
        </li>
        <li className="row">
          <div className="row-main"><div className="row-title"><Link to="/campus/id-card">ID card</Link></div><div className="muted small">Mobile ID set up on your phone</div></div>
          <Status tone="good">{idCard.status}</Status>
        </li>
        <li className="row">
          <div className="row-main"><div className="row-title"><Link to="/campus/health-insurance">Health insurance</Link></div><div className="muted small">Covered by a family plan</div></div>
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
      intro="Explore assignments and the next housing step. The assignments below are fictional sample data."
      notes={[
        { q: 'Requesting a room change', a: <p>Check current eligibility and instructions with <External href="https://www.cmu.edu/housing/resident-services/assignments.html">Housing and Residential Education</External>. Availability and dates can change.</p> },
      ]}
    >
      <Section title="What do you need to do?">
        <p>Our separate <External href="https://olivedevs.github.io/housing-redesign/">Housing redesign mockup</External> organizes resident, applicant and off-campus tasks, including maintenance, room selection, waitlists, rates and accommodations.</p>
        <p className="muted small">This mockup does not read your CMU housing record or submit requests. Use the <External href="https://www.cmu.edu/housing/">official Housing site</External> for current policies and actions.</p>
      </Section>
      {housing.map(h => (
        <Section key={h.term} title={`${h.term} · sample assignment`}>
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
      intro={`You're on the ${dining.plan} plan for fall. Leftover blocks don't carry over to spring, but DineXtra does.`}
      notes={[
        { q: 'Changing your plan for spring', a: <p>You can switch plans until the end of the first week of classes on the <External href="https://www.cmu.edu/dining/">dining services</External> site.</p> },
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
      intro="Your card opens buildings, pays for meals and gets you on Pittsburgh Regional Transit for free."
      actions={!cardLost && !confirming && <button className="button button-quiet" onClick={() => setConfirming(true)}>Report lost card</button>}
      notes={[
        { q: 'Replacing a card', a: <p>Report it lost first so nobody else can use it. Then get a new one at the <External href="https://www.cmu.edu/idplus/">ID card office</External> in the Cohon University Center. Replacements cost $25.</p> },
      ]}
    >
      {confirming && (
        <div className="confirm" role="alertdialog" aria-labelledby="lost-h" style={{ marginBottom: 20 }}>
          <p id="lost-h"><strong>Turn off this card now?</strong> It stops working right away. Mobile ID keeps working. You can pick up a $25 replacement at the Cohon University Center.</p>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="button" onClick={() => { set({ cardLost: true }); setConfirming(false) }}>Turn off card</button>
            <button className="button button-quiet" onClick={() => setConfirming(false)}>Keep card</button>
          </div>
        </div>
      )}
      <Facts items={[
        ['Status', cardLost ? <Status tone="due">Reported lost, turned off</Status> : <Status tone="good">{idCard.status}</Status>],
        ['Issued', idCard.issued],
        ['Mobile ID', idCard.mobileId ? 'Set up on your phone' : 'Not set up'],
        ['Access', cardLost ? 'Pick up a replacement at the ID card office in the Cohon University Center' : idCard.building],
      ]} />
    </Page>
  )
}

export function Insurance() {
  return (
    <Page
      title="Health insurance"
      intro="Every student needs health insurance. You can use the university plan or waive it if you're already covered."
      notes={[
        { q: 'Losing your other coverage', a: <p>If your family plan ends, you can enroll in the university plan within 30 days. Contact University Health Services.</p> },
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

