import { useState } from 'react'
import { Link } from 'react-router-dom'
import { contacts, documents, otherSites, student } from '../data'
import { date } from '../utils'
import { External, Notes, Page } from '../components/ui'

export function Contacts() {
  return (
    <Page intro="People and offices to reach for the things in SIO.">
      <ul className="rows">
        {contacts.map(c => (
          <li key={c.who} className="row">
            <div className="row-main">
              <div className="row-title">{c.who}</div>
              <div>{c.name}</div>
              <div className="muted small">{c.detail}</div>
            </div>
            <div className="num">
              <div><a href={`mailto:${c.email}`}>{c.email}</a></div>
              <div className="muted small">{c.phone}</div>
            </div>
          </li>
        ))}
      </ul>
    </Page>
  )
}

export function Documents() {
  return (
    <Page intro="Letters, bills and tax forms we've sent you, newest first.">
      <ul className="rows">
        {documents.map(d => (
          <li key={d.name} className="row">
            <div className="row-main">
              <div className="row-title">{d.name}</div>
              <div className="muted small">{date(d.date)}, PDF, {d.size}</div>
            </div>
            <a href="#" onClick={e => { e.preventDefault(); alert('In the real SIO this downloads the PDF.') }}>Download</a>
          </li>
        ))}
      </ul>
    </Page>
  )
}

export function Faq() {
  return (
    <Page title="Questions" intro="Answers to what students ask The HUB most.">
      <Notes title="Registration and grades" items={[
        { q: 'When can I register?', a: <p>Your registration time is on the <Link to="/schedule/registration">registration page</Link>. Times are set by class year and units completed.</p> },
        { q: 'How do I get off a waitlist?', a: <p>You're moved off automatically if a seat opens and you have room for the units. Instructors can also add you directly.</p> },
        { q: 'Where is my unofficial transcript?', a: <p>On <Link to="/academics/grades">Grades and QPA</Link>. Download it as a PDF.</p> },
      ]} />
      <Notes title="Money" items={[
        { q: 'When is my bill due?', a: <p>Fall bills are due in mid-August and spring bills in early January. Your exact date is on <Link to="/finances">Balance</Link>.</p> },
        { q: 'Can my parents pay?', a: <p>Yes. Add them as a contact who can discuss billing on <Link to="/me/family">Family and emergency contacts</Link>, and they can pay from their own bank account.</p> },
        { q: 'When do refunds arrive?', a: <p>Within a few business days of aid being paid to your account, as a deposit to your refund bank account.</p> },
      ]} />
      <Notes title="Using SIO" items={[
        { q: 'Finding a page fast', a: <p>Press Ctrl K, or Command K on a Mac, from anywhere and type what you're looking for.</p> },
        { q: 'Signing out', a: <p>SIO signs you out after 30 minutes of inactivity. Close the browser on shared computers.</p> },
      ]} />
    </Page>
  )
}

export function Feedback() {
  const [sent, setSent] = useState(false)
  const [text, setText] = useState('')
  return (
    <Page title="Send feedback" intro="Tell the SIO team what's confusing, broken or missing. A person reads every message.">
      {sent ? (
        <p className="flash" role="status">Sent. If you asked a question, a reply will go to {student.email}.</p>
      ) : (
        <form className="form" onSubmit={e => { e.preventDefault(); if (text.trim()) setSent(true) }}>
          <div className="field">
            <label htmlFor="about">About</label>
            <select id="about" className="input"><option>Something is broken</option><option>Something is confusing</option><option>An idea</option><option>A question</option></select>
          </div>
          <div className="field">
            <label htmlFor="msg">Message</label>
            <textarea id="msg" className="input" rows={6} value={text} onChange={e => setText(e.target.value)} />
          </div>
          <div><button className="button" disabled={!text.trim()}>Send feedback</button></div>
        </form>
      )}
    </Page>
  )
}

export function Links() {
  return (
    <Page title="Other CMU sites" intro="Sites outside SIO that students use often. Each opens in a new tab.">
      <ul className="shortcuts">
        {otherSites.map(s => <li key={s.label}><External href={s.href}>{s.label}</External></li>)}
      </ul>
    </Page>
  )
}
