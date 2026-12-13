import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { contacts, documents, otherSites } from '../data'
import { date, downloadSample } from '../utils'
import { External, Notes, Page } from '../components/ui'
import { resourceCategories, resourceCategory } from '../resources'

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
  const [tab, setTab] = useState<'documents' | 'requests'>('documents')
  return (
    <Page intro="Find a document you've received, or request an official record.">
      <div className="segmented document-tabs" role="group" aria-label="Document view">
        <button aria-pressed={tab === 'documents'} onClick={() => setTab('documents')}>My documents</button>
        <button aria-pressed={tab === 'requests'} onClick={() => setTab('requests')}>Request a document</button>
      </div>
      {tab === 'requests' ? <div className="request-list">
        <Link to="/academics/transcripts"><strong>Order a transcript →</strong><span className="muted">Request a record of your courses and grades.</span></Link>
        <Link to="/academics/verification"><strong>Get enrollment verification →</strong><span className="muted">Request a letter confirming your enrollment.</span></Link>
        <Link to="/help/forms"><strong>Find a form →</strong><span className="muted">Browse petitions, academic requests and HUB forms.</span></Link>
      </div> : <>
      <p className="muted small">Demo documents. Downloads contain a clearly marked sample text file, not an official record.</p>
      <ul className="rows">
        {documents.map(d => (
          <li key={d.name} className="row">
            <div className="row-main">
              <div className="row-title">{d.name}</div>
              <div className="muted small">{date(d.date)}, PDF, {d.size}</div>
            </div>
            <button className="text-button" onClick={() => {
              downloadSample(d.name, d.date)
            }}>Download sample<span className="visually-hidden">: {d.name}</span></button>
          </li>
        ))}
      </ul>
      </>}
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
  const [about, setAbout] = useState('Something is broken')
  const [text, setText] = useState('')
  // This is a concept, so feedback goes to the project's public issue tracker, not to CMU.
  const issueUrl = `https://github.com/OliveDevs/sio-redesign/issues/new?title=${encodeURIComponent(about)}&body=${encodeURIComponent(text)}`
  return (
    <Page title="Send feedback" intro="This redesign is a student concept, so feedback goes to its project page on GitHub rather than to CMU. For help with your real SIO account, contact The HUB.">
      <form className="form" onSubmit={e => { e.preventDefault(); if (text.trim()) window.open(issueUrl, '_blank', 'noopener') }}>
        <div className="field">
          <label htmlFor="about">About</label>
          <select id="about" className="input" value={about} onChange={e => setAbout(e.target.value)}><option>Something is broken</option><option>Something is confusing</option><option>An idea</option><option>A question</option></select>
        </div>
        <div className="field">
          <label htmlFor="msg">Message</label>
          <textarea id="msg" className="input" rows={6} value={text} onChange={e => setText(e.target.value)} />
        </div>
        <p className="muted small">Your message opens on GitHub, where you can review it before posting. Posts there are public.</p>
        <div><button className="button" disabled={!text.trim()}>Continue on GitHub</button></div>
      </form>
    </Page>
  )
}

export function Links() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All resources')
  const filtered = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
    return otherSites.filter(s => (category === 'All resources' || resourceCategory(s.label) === category) && terms.every(t => `${s.label} ${resourceCategory(s.label)} ${s.href}`.toLowerCase().includes(t)))
  }, [query, category])
  return (
    <Page title="Resource directory" intro="Every CMU resource from the original SIO, organized by what you need." bare>
      <div className="card resource-controls">
        <div className="field"><label htmlFor="resource-search">Find a resource</label><input id="resource-search" type="search" className="input" value={query} onChange={e => setQuery(e.target.value)} placeholder="Try Canvas, housing, financial aid…" /></div>
        <div className="field"><label htmlFor="resource-category">Category</label><select id="resource-category" className="input" value={category} onChange={e => setCategory(e.target.value)}><option>All resources</option>{resourceCategories.map(c => <option key={c}>{c}</option>)}</select></div>
      </div>
      <p className="muted small" role="status">Showing {filtered.length} of {otherSites.length} resources. Each one opens in a new tab.</p>
      {filtered.length === 0 ? <div className="card"><p>No resources match your search.</p><button className="text-button" onClick={() => { setQuery(''); setCategory('All resources') }}>Clear filters</button></div> : <div className="resource-grid">
        {resourceCategories.map(c => {
          const sites = filtered.filter(s => resourceCategory(s.label) === c)
          return sites.length > 0 && <section className="card" key={c} aria-label={c}><h2>{c}</h2><ul className="resource-list">{sites.map(s => <li key={s.label}><External href={s.href}>{s.label}<span aria-hidden> ↗</span></External></li>)}</ul></section>
        })}
      </div>}
      <div className="resource-support"><span>Not sure where to start?</span><Link to="/help/contacts">Find your advisor or HUB contact →</Link><Link to="/help/forms">Browse forms →</Link></div>
    </Page>
  )
}

