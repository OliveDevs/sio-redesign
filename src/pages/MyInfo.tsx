import { useState } from 'react'
import { addresses, emergencyContacts, student, type Contact } from '../data'
import { useStore } from '../store'
import { Facts, Page, Section, Status } from '../components/ui'

export function Personal() {
  const { preferredName, set } = useStore()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(preferredName || student.first)
  const [saved, setSaved] = useState(false)
  const shown = preferredName || student.first
  return (
    <Page
      title="Personal information"
      intro="Your preferred name shows on class rosters, your ID card and across SIO. To change your legal name, bring a court order or updated government ID to The HUB."
    >
      {editing ? (
        <form className="form" style={{ marginBottom: 24 }} onSubmit={e => {
          e.preventDefault()
          const v = draft.trim()
          set({ preferredName: v === student.first ? '' : v })
          setEditing(false); setSaved(true)
        }}>
          <div className="field">
            <label htmlFor="pref">Preferred first name</label>
            <input id="pref" className="input" value={draft} onChange={e => setDraft(e.target.value)} />
            <span className="hint">Leave it as your legal first name to use that everywhere.</span>
          </div>
          <div className="nowrap"><button className="button" disabled={!draft.trim()}>Save</button> <button type="button" className="text-button" style={{ marginLeft: 12 }} onClick={() => { setEditing(false); setDraft(shown) }}>Cancel</button></div>
        </form>
      ) : (
        <p style={{ marginBottom: 24 }}><button className="button button-quiet" onClick={() => { setEditing(true); setSaved(false) }}>Edit preferred name</button></p>
      )}
      {saved && <p className="flash" role="status" style={{ marginBottom: 16 }}>Saved. Class rosters update overnight.</p>}
      <Facts items={[
        ['Legal name', `${student.first} ${student.last}`],
        ['Preferred name', `${shown} ${student.last}`],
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
  const [note, setNote] = useState(false)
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
          <div><button type="button" className="button button-quiet" onClick={() => setNote(true)}>Record your name</button>{note && <p className="muted small" role="status" style={{ marginTop: 8 }}>Recording is off in this demo. In the real SIO you'd hold a button and say your name.</p>}</div>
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
          <select id="g" className="input" defaultValue="Prefer not to answer">{['Woman', 'Man', 'Non-binary', 'Another identity', 'Prefer not to answer'].map(x => <option key={x}>{x}</option>)}</select>
        </div>
        <div className="field">
          <span className="label">Race and ethnicity</span>
          <span className="hint">Choose any that apply</span>
          {['American Indian or Alaska Native', 'Asian', 'Black or African American', 'Hispanic or Latino', 'Middle Eastern or North African', 'Native Hawaiian or Pacific Islander', 'White', 'Prefer not to answer'].map(x => (
            <label key={x} className="choice"><input type="checkbox" defaultChecked={x === 'Prefer not to answer'} /> {x}</label>
          ))}
        </div>
        <div className="field">
          <label htmlFor="first">First in your family to go to college?</label>
          <select id="first" className="input" defaultValue="Prefer not to answer"><option>Yes</option><option>No</option><option>Prefer not to answer</option></select>
        </div>
        <div><button className="button">Save</button></div>
        {saved && <p className="flash" role="status">Saved.</p>}
      </form>
    </Page>
  )
}

export function Family() {
  const { contactsConfirmed, contactsAdded, set } = useStore()
  const [adding, setAdding] = useState(false)
  const [f, setF] = useState({ name: '', relation: '', phone: '', email: '', emergency: true, proxy: false })
  const all: Contact[] = [...emergencyContacts, ...contactsAdded]
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!f.name.trim() || !f.phone.trim()) return
    set({ contactsAdded: [...contactsAdded, { ...f, name: f.name.trim(), relation: f.relation.trim() || 'Contact' }], contactsConfirmed: false })
    setF({ name: '', relation: '', phone: '', email: '', emergency: true, proxy: false }); setAdding(false)
  }
  const field = (id: string, label: string, key: 'name' | 'relation' | 'phone' | 'email', hint?: string) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className="input" value={f[key]} onChange={e => setF({ ...f, [key]: e.target.value })} />
      {hint && <span className="hint">{hint}</span>}
    </div>
  )
  return (
    <Page
      title="Family and emergency contacts"
      intro="Who we call in an emergency, and who can talk to The HUB about your account. Confirm these once a year."
      actions={<>
        {!adding && <button className="button button-quiet" onClick={() => setAdding(true)}>Add a contact</button>}
        {!contactsConfirmed && <button className="button" onClick={() => set({ contactsConfirmed: true })}>Confirm contacts</button>}
      </>}
    >
      {adding && (
        <Section title="New contact">
          <form className="form" onSubmit={submit}>
            {field('c-name', 'Name', 'name')}
            {field('c-rel', 'Relationship', 'relation', 'Like mother, roommate or guardian')}
            {field('c-phone', 'Phone', 'phone')}
            {field('c-email', 'Email', 'email')}
            <label className="choice"><input type="checkbox" checked={f.emergency} onChange={e => setF({ ...f, emergency: e.target.checked })} /> Call in an emergency</label>
            <label className="choice"><input type="checkbox" checked={f.proxy} onChange={e => setF({ ...f, proxy: e.target.checked })} /> Can talk to The HUB about my bill</label>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="button">Save contact</button>
              <button type="button" className="button button-quiet" onClick={() => setAdding(false)}>Cancel</button>
            </div>
          </form>
        </Section>
      )}
      {contactsConfirmed
        ? <p className="flash" role="status" style={{ marginBottom: 16 }}>Confirmed for 2026–27.</p>
        : <p className="muted" style={{ marginBottom: 16 }}>Not confirmed for 2026–27 yet. Check that the phone numbers below still work.</p>}
      <ul className="rows">
        {all.map(c => (
          <li key={c.name} className="row">
            <div className="row-main">
              <div className="row-title">{c.name}</div>
              <div className="muted small">{[c.relation, c.phone, c.email].filter(Boolean).join(', ')}</div>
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
  const { permanentAddr, offCampusAddr, set } = useStore()
  const [edit, setEdit] = useState<null | 'off' | 'perm'>(null)
  const [line1, setLine1] = useState('')
  const [city, setCity] = useState('')
  const open = (which: 'off' | 'perm') => {
    const cur = which === 'perm' ? (permanentAddr ?? { line1: a.permanent.line1, city: a.permanent.city }) : (offCampusAddr ?? { line1: '', city: '' })
    setLine1(cur.line1); setCity(cur.city); setEdit(which)
  }
  const save = (e: React.FormEvent) => {
    e.preventDefault()
    if (!line1.trim() || !city.trim()) return
    set(edit === 'perm' ? { permanentAddr: { line1: line1.trim(), city: city.trim() } } : { offCampusAddr: { line1: line1.trim(), city: city.trim() } })
    setEdit(null)
  }
  const form = (
    <form className="form" onSubmit={save}>
      <div className="field"><label htmlFor="a-1">Street address</label><input id="a-1" className="input" value={line1} onChange={e => setLine1(e.target.value)} /></div>
      <div className="field"><label htmlFor="a-2">City, state and ZIP</label><input id="a-2" className="input" value={city} onChange={e => setCity(e.target.value)} /></div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button className="button">Save address</button>
        <button type="button" className="button button-quiet" onClick={() => setEdit(null)}>Cancel</button>
      </div>
    </form>
  )
  const perm = permanentAddr ?? { line1: a.permanent.line1, city: a.permanent.city }
  return (
    <Page title="Addresses" intro="Your campus room, mailbox and home address all in one place.">
      <Section title="On campus">
        <Facts items={[['Room', <>{a.campus.line1}<br />{a.campus.line2}<br />{a.campus.city}</>], ['Mail and packages', a.campus.mail]]} />
      </Section>
      <Section title="Off campus" aside={edit !== 'off' && <button className="text-button" onClick={() => open('off')}>{offCampusAddr ? 'Edit' : 'Add'}<span className="visually-hidden"> off-campus address</span></button>}>
        {edit === 'off' ? form : offCampusAddr
          ? <Facts items={[['Address', <>{offCampusAddr.line1}<br />{offCampusAddr.city}</>]]} />
          : <p className="muted">You live on campus, so there's nothing here. Add an address if you move off campus.</p>}
      </Section>
      <Section title="Permanent" aside={edit !== 'perm' && <button className="text-button" onClick={() => open('perm')}>Edit<span className="visually-hidden"> permanent address</span></button>}>
        {edit === 'perm' ? form : <Facts items={[['Home', <>{perm.line1}<br />{perm.city}</>], ['Used for', 'Tax forms and anything mailed over breaks']]} />}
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
