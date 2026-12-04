import { useState } from 'react'
import { addresses, emergencyContacts, student } from '../data'
import { useStore } from '../store'
import { Facts, Page, Section, Status } from '../components/ui'

export function Personal() {
  return (
    <Page
      title="Personal information"
      intro="To change your legal name, bring a court order or updated government ID to The HUB. Your preferred name can be changed any time."
    >
      <Facts items={[
        ['Legal name', `${student.first} ${student.middle} ${student.last}`],
        ['Preferred name', `${student.preferred} ${student.last}`],
        ['Andrew ID', student.andrewId],
        ['Email', student.email],
        ['Mobile phone', student.phone],
        ['Birthday', student.birthdate],
        ['College', student.college],
        ['Majors', `${student.major} and ${student.secondMajor}`],
        ['Class', student.classYear],
        ['Advisor', student.advisor],
      ]} />
    </Page>
  )
}

export function Pronunciation() {
  const { pronouns, pronunciation, set } = useStore()
  const [p, setP] = useState(pronouns)
  const [say, setSay] = useState(pronunciation)
  const [saved, setSaved] = useState(false)
  return (
    <Page intro="Instructors see these on class rosters, so they can say your name right from day one.">
      <form className="form" onSubmit={e => { e.preventDefault(); set({ pronouns: p, pronunciation: say }); setSaved(true) }}>
        <div className="field">
          <label htmlFor="say">How to say your name</label>
          <input id="say" className="input" value={say} onChange={e => { setSay(e.target.value); setSaved(false) }} />
          <span className="hint">Spell it the way it sounds, like dee-AH-nah kah-bah-YEH-roh</span>
        </div>
        <div className="field">
          <span className="label">Recording</span>
          <div><button type="button" className="button button-quiet" onClick={() => alert('Recording is turned off in this demo.')}>Record your name</button></div>
        </div>
        <div className="field">
          <label htmlFor="pro">Pronouns</label>
          <select id="pro" className="input" value={p} onChange={e => { setP(e.target.value); setSaved(false) }}>
            {['she/her', 'he/him', 'they/them', 'she/they', 'he/they', 'Use my name', "Don't show pronouns"].map(x => <option key={x}>{x}</option>)}
          </select>
        </div>
        <div><button className="button">Save</button></div>
        {saved && <p className="flash" role="status">Saved. Rosters update overnight.</p>}
      </form>
    </Page>
  )
}

export function Identity() {
  const [saved, setSaved] = useState(false)
  return (
    <Page intro="Optional. Used only for federal reporting and to support student programs. It never appears on your transcript.">
      <form className="form" onSubmit={e => { e.preventDefault(); setSaved(true) }}>
        <div className="field">
          <label htmlFor="g">Gender identity</label>
          <select id="g" className="input" defaultValue="Woman">{['Woman', 'Man', 'Non-binary', 'Another identity', 'Prefer not to answer'].map(x => <option key={x}>{x}</option>)}</select>
        </div>
        <div className="field">
          <span className="label">Race and ethnicity</span>
          <span className="hint">Choose any that apply</span>
          {['American Indian or Alaska Native', 'Asian', 'Black or African American', 'Hispanic or Latino', 'Middle Eastern or North African', 'Native Hawaiian or Pacific Islander', 'White', 'Prefer not to answer'].map(x => (
            <label key={x} className="choice"><input type="checkbox" defaultChecked={x === 'Black or African American'} /> {x}</label>
          ))}
        </div>
        <div className="field">
          <label htmlFor="first">First in your family to go to college?</label>
          <select id="first" className="input" defaultValue="No"><option>Yes</option><option>No</option><option>Prefer not to answer</option></select>
        </div>
        <div><button className="button">Save</button></div>
        {saved && <p className="flash" role="status">Saved.</p>}
      </form>
    </Page>
  )
}

export function Family() {
  const { contactsConfirmed, set } = useStore()
  return (
    <Page
      title="Family and emergency contacts"
      intro="Who we call in an emergency, and who can talk to The HUB about your account. Confirm these once a year."
      actions={<>
        <button className="button button-quiet" onClick={() => alert('Adding contacts is turned off in this demo.')}>Add a contact</button>
        {!contactsConfirmed && <button className="button" onClick={() => set({ contactsConfirmed: true })}>Confirm contacts</button>}
      </>}
    >
      {contactsConfirmed
        ? <p className="flash" role="status" style={{ marginBottom: 16 }}>Confirmed for 2026–27.</p>
        : <p className="muted" style={{ marginBottom: 16 }}>Not confirmed for 2026–27 yet. Check that the phone numbers below still work.</p>}
      <ul className="rows">
        {emergencyContacts.map(c => (
          <li key={c.name} className="row">
            <div className="row-main">
              <div className="row-title">{c.name}</div>
              <div className="muted small">{c.relation}, {c.phone}, {c.email}</div>
            </div>
            <div className="num">
              {c.emergency && <div><Status tone="good">Emergency contact</Status></div>}
              {c.proxy && <div><Status tone="plain">Can discuss billing</Status></div>}
            </div>
          </li>
        ))}
      </ul>
      <p className="muted" style={{ marginTop: 24, maxWidth: '62ch' }}>A contact who can discuss billing still can't see your grades. Grades stay private under FERPA unless you give separate written permission.</p>
    </Page>
  )
}

export function Addresses() {
  const a = addresses
  return (
    <Page title="Addresses" intro="Your campus room, mailbox and home address all in one place.">
      <Section title="On campus">
        <Facts items={[['Room', <>{a.campus.line1}<br />{a.campus.line2}<br />{a.campus.city}</>], ['Mail and packages', a.campus.mail]]} />
      </Section>
      <Section title="Off campus" aside={<button className="text-button" onClick={() => alert('Editing is turned off in this demo.')}>Add</button>}>
        <p className="muted">You live on campus, so there's nothing here. Add an address if you move off campus.</p>
      </Section>
      <Section title="Permanent" aside={<button className="text-button" onClick={() => alert('Editing is turned off in this demo.')}>Edit</button>}>
        <Facts items={[['Home', <>{a.permanent.line1}<br />{a.permanent.city}</>], ['Used for', 'Tax forms and anything mailed over breaks']]} />
      </Section>
    </Page>
  )
}

export function Ids() {
  const [show, setShow] = useState(false)
  return (
    <Page title="Student ID and card number" intro="Your student ID number goes on forms. Your card ID is printed on your ID card and used to set up mobile ID.">
      <Facts items={[
        ['Student ID', show ? '0000 4821' : student.studentId],
        ['Card ID', show ? '0004 7730' : student.cardId],
        ['Andrew ID', student.andrewId],
      ]} />
      <p style={{ marginTop: 20 }}><button className="text-button" onClick={() => setShow(s => !s)}>{show ? 'Hide numbers' : 'Show full numbers'}</button></p>
    </Page>
  )
}
