import { useState } from 'react'
import { Link } from 'react-router-dom'
import { accountActivity, anticipatedAid, bankAccounts, bankActivity, earnings, form1098T, invoices, loans } from '../data'
import { useStore } from '../store'
import { amountDue, date, daysUntil, money, shortDate, downloadSample } from '../utils'
import { External, Facts, Page, Section, Status } from '../components/ui'

const SPRING = 'Spring 2027'
const DUE = '2027-01-04'

export function Balance() {
  const { paid } = useStore()
  const due = Math.max(amountDue(SPRING) - paid, 0)
  const charges = accountActivity.filter(t => t.term === SPRING)
  const aid = anticipatedAid.filter(a => a.term === SPRING)
  const chargeTotal = charges.reduce((a, t) => a + t.amount, 0)

  return (
    <Page
      title="Balance"
      intro="What you owe for spring 2027, after the aid you've been awarded."
      notes={[
        { q: 'What is pending aid?', a: <p>Aid that's been awarded but not paid into your account yet. It's subtracted from what you owe so you only pay the difference. It usually arrives about ten days before classes start.</p> },
        { q: 'Can I pay in installments?', a: <p>Yes. The monthly payment plan splits each semester into four or five payments. Sign up before the bill is due through <External href="https://www.cmu.edu/sfs/">Student Financial Services</External>.</p> },
        { q: 'What happens if I pay late?', a: <p>A late fee is added and a hold can block registration and transcripts until the balance is paid.</p> },
      ]}
    >
      <div className="well" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
        <div>
          <div className="muted">Due {date(DUE)}{due > 0 ? `, in ${daysUntil(DUE)} days` : ''}</div>
          <div className="big">{money(due)}</div>
          {paid > 0 && <div className="muted small">You paid {money(paid)} in this demo</div>}
        </div>
        {due > 0 ? <Link className="button" to="/finances/pay">Make a payment</Link> : <Status tone="good">Paid in full</Status>}
      </div>

      <Section title={`How ${SPRING} adds up`}>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
          <table>
            <tbody>
              {charges.map(t => <tr key={t.description}><td>{t.description}</td><td className="num">{money(t.amount)}</td></tr>)}
              <tr><td className="course-title">Charges</td><td className="num course-title">{money(chargeTotal)}</td></tr>
              {aid.map(a => <tr key={a.description}><td>{a.description} <span className="muted small">pending</span></td><td className="num">{money(-a.amount)}</td></tr>)}
              {paid > 0 && <tr><td>Payments</td><td className="num">{money(-paid)}</td></tr>}
            </tbody>
            <tfoot><tr><td>You owe</td><td className="num">{money(due)}</td></tr></tfoot>
          </table>
        </div>
      </Section>

      <Section title="Fall 2026">
        <p>Paid in full. <Link to="/finances/activity">See every charge and payment</Link>.</p>
      </Section>
    </Page>
  )
}

export function Pay() {
  const { paid, set } = useStore()
  const due = Math.max(amountDue(SPRING) - paid, 0)
  const [amount, setAmount] = useState(due.toFixed(2))
  const [account, setAccount] = useState(bankAccounts[0].id)
  const [step, setStep] = useState<'form' | 'review' | 'done'>('form')
  const value = Number(amount)
  const valid = value > 0 && value <= due
  const acct = bankAccounts.find(a => a.id === account)!

  if (due === 0 && step !== 'done') {
    return <Page title="Make a payment" intro="Nothing is due right now."><Link to="/finances">Back to balance</Link></Page>
  }

  return (
    <Page title="Make a payment" intro="Payments come straight from a bank account you've added. There's no fee.">
      {step === 'form' && (
        <form className="form" onSubmit={e => { e.preventDefault(); if (valid) setStep('review') }}>
          <div className="field">
            <label htmlFor="amt">Amount</label>
            <input id="amt" className="input" inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value.replace(/[^\d.]/g, ''))} />
            <span className="hint">{money(due)} is due {shortDate(DUE)}. You can pay part of it now.</span>
            {!valid && amount !== '' && <span className="small" style={{ color: 'var(--red-ink)' }}>Enter an amount between $0.01 and {money(due)}.</span>}
          </div>
          <div className="field">
            <span className="label">From</span>
            {bankAccounts.map(a => (
              <label key={a.id} className="choice">
                <input type="radio" name="acct" checked={account === a.id} onChange={() => setAccount(a.id)} />
                <span>{a.name} ending in {a.last4}<span className="muted small" style={{ display: 'block' }}>{a.owner}</span></span>
              </label>
            ))}
            <span className="hint"><Link to="/finances/bank-accounts">Manage bank accounts</Link></span>
          </div>
          <div><button className="button" disabled={!valid}>Review payment</button></div>
        </form>
      )}
      {step === 'review' && (
        <div className="form">
          <Facts items={[['Amount', money(value)], ['From', `${acct.name} ending in ${acct.last4}`], ['Applied to', `${SPRING} bill`], ['Withdrawn', 'In 1 to 2 business days']]} />
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="button" onClick={() => { set({ paid: paid + value }); setStep('done') }}>Pay {money(value)}</button>
            <button className="button button-quiet" onClick={() => setStep('form')}>Change</button>
          </div>
        </div>
      )}
      {step === 'done' && (
        <div className="form">
          <p className="flash" role="status">Payment of {money(value)} scheduled.</p>
          <p>It will show on your account today and leave your bank in 1 to 2 business days. This is a demo, so no money moved.</p>
          <div><Link to="/finances">Back to balance</Link></div>
        </div>
      )}
    </Page>
  )
}

export function Invoices() {
  return (
    <Page intro="A new invoice is posted each semester, about a month before it's due.">
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
        <table className="cards">
          <thead><tr><th>Semester</th><th>Posted</th><th>Due</th><th>Status</th><th /></tr></thead>
          <tbody>
            {invoices.map(i => (
              <tr key={i.id}>
                <td className="course-title">{i.term}</td>
                <td className="nowrap" data-label="Posted">{date(i.issued)}</td>
                <td className="nowrap" data-label="Due">{date(i.due)}</td>
                <td data-label="Status"><Status tone={i.status === 'Open' ? 'due' : 'good'}>{i.status}</Status></td>
                <td className="num"><button className="text-button" onClick={() => downloadSample(`${i.term} invoice`, i.issued)}>Download sample<span className="visually-hidden">: {i.term} invoice</span></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Page>
  )
}

export function Activity() {
  const terms = [...new Set(accountActivity.map(t => t.term))].reverse()
  return (
    <Page intro="Every charge, aid payment and payment on your student account.">
      {terms.map(term => {
        const rows = accountActivity.filter(t => t.term === term)
        const bal = rows.reduce((a, t) => a + t.amount, 0)
        return (
          <Section key={term} title={term} aside={<span className="muted">{bal > 0 ? `Charges ${money(bal)} before pending aid` : `Balance ${money(bal)}`}</span>}>
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
              <table>
                <thead><tr><th>Date</th><th>Description</th><th className="num">Amount</th></tr></thead>
                <tbody>
                  {rows.map((t, i) => (
                    <tr key={i}>
                      <td className="nowrap">{shortDate(t.date)}</td>
                      <td>{t.description}{t.kind !== 'charge' && <span className="muted small"> {t.kind === 'aid' ? 'aid' : t.kind}</span>}</td>
                      <td className="num">{money(t.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        )
      })}
    </Page>
  )
}

export function BankAccounts() {
  return (
    <Page
      intro="Accounts you can pay from, and the one where refunds are deposited."
      notes={[
        { q: 'Adding an account', a: <p>Adding accounts is turned off in this demo. In the real SIO you enter the routing and account number, and the account can be used the next business day.</p> },
        { q: 'Why set a refund account?', a: <p>If aid is more than your charges, the extra is deposited there instead of mailed as a check.</p> },
      ]}
    >
      <ul className="rows">
        {bankAccounts.map(a => (
          <li key={a.id} className="row">
            <div className="row-main">
              <div className="row-title">{a.name} ending in {a.last4}</div>
              <div className="muted small">Owned by {a.owner}, added {a.added}</div>
            </div>
            <div className="num">{a.usedFor.join(' and ')}</div>
          </li>
        ))}
      </ul>
    </Page>
  )
}

export function BankActivity() {
  return (
    <Page intro="Money that moved between your bank accounts and Carnegie Mellon.">
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
        <table>
          <thead><tr><th>Date</th><th>Description</th><th>Status</th><th className="num">Amount</th></tr></thead>
          <tbody>
            {bankActivity.map((b, i) => (
              <tr key={i}>
                <td className="nowrap">{date(b.date)}</td>
                <td>{b.description}<div className="muted small">{b.account}</div></td>
                <td><Status tone="good">{b.status}</Status></td>
                <td className="num">{b.amount > 0 ? '+' + money(b.amount) : money(b.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Page>
  )
}

export function Aid() {
  const total = anticipatedAid.reduce((a, x) => a + x.amount, 0)
  return (
    <Page
      title="Financial aid"
      intro="Your 2026–27 award. To accept loans, upload documents or appeal, use My Student Aid."
      actions={<External href="https://fao.andrew.cmu.edu/forms.html">Open My Student Aid</External>}
    >
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
        <table>
          <thead><tr><th>Award</th><th className="num">Fall</th><th className="num">Spring</th><th className="num">Year</th></tr></thead>
          <tbody>
            {anticipatedAid.map(a => (
              <tr key={a.description}><td>{a.description}</td><td className="num">{money(a.amount)}</td><td className="num">{money(a.amount)}</td><td className="num">{money(a.amount * 2)}</td></tr>
            ))}
          </tbody>
          <tfoot><tr><td>Total</td><td className="num">{money(total)}</td><td className="num">{money(total)}</td><td className="num">{money(total * 2)}</td></tr></tfoot>
        </table>
      </div>
      <p className="muted" style={{ marginTop: 20 }}>Fall aid has been paid to your account. Spring aid is pending and already subtracted from your <Link to="/finances">balance</Link>.</p>
    </Page>
  )
}

export function AidPermissions() {
  const { aidNonTuition, aidKeepCredit, set } = useStore()
  const [saved, setSaved] = useState(false)
  return (
    <Page intro="Federal rules say we need your OK before federal aid can pay for anything besides tuition and fees, or be held on your account.">
      <form className="form" onSubmit={e => { e.preventDefault(); setSaved(true) }}>
        <label className="choice">
          <input type="checkbox" checked={aidNonTuition} onChange={e => { set({ aidNonTuition: e.target.checked }); setSaved(false) }} />
          <span><strong>Let federal aid pay for housing, dining and other charges</strong><span className="muted" style={{ display: 'block' }}>Without this, you'd pay those charges yourself even if aid is left over.</span></span>
        </label>
        <label className="choice">
          <input type="checkbox" checked={aidKeepCredit} onChange={e => { set({ aidKeepCredit: e.target.checked }); setSaved(false) }} />
          <span><strong>Keep extra aid on my account for next semester</strong><span className="muted" style={{ display: 'block' }}>Otherwise any extra is refunded to your bank account.</span></span>
        </label>
        <div><button className="button">Save permissions</button></div>
        {saved && <p className="flash" role="status">Permissions saved.</p>}
      </form>
    </Page>
  )
}

export function Loans() {
  const total = loans.reduce((a, l) => a + l.amount, 0)
  return (
    <Page
      title="Federal loans"
      intro={`You've borrowed ${money(total, false)} in federal loans so far. Repayment starts six months after you graduate or drop below half time.`}
      notes={[
        { q: 'How much can I borrow in total?', a: <p>Dependent undergraduates can borrow up to $31,000 in federal Direct Loans, with no more than $23,000 subsidized.</p> },
        { q: 'Where do I see interest and payments?', a: <p>Your loan servicer, MOHELA, has your interest, payment schedule and balance. You can also see every federal loan on <External href="https://studentaid.gov">StudentAid.gov</External>.</p> },
      ]}
    >
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
        <table>
          <thead><tr><th>Year</th><th>Loan</th><th>Servicer</th><th className="num">Amount</th></tr></thead>
          <tbody>
            {loans.map(l => (
              <tr key={l.year}><td className="nowrap">{l.year}</td><td>{l.type}{l.note && <div className="muted small">{l.note}</div>}</td><td>{l.servicer}</td><td className="num">{money(l.amount, false)}</td></tr>
            ))}
          </tbody>
          <tfoot><tr><td colSpan={3}>Total borrowed</td><td className="num">{money(total, false)}</td></tr></tfoot>
        </table>
      </div>
      <Section title="Toward the limit">
        <div className="muted">{money(total, false)} of $23,000 subsidized</div>
        <div className="meter" style={{ maxWidth: 520 }}><div style={{ width: `${(total / 23000) * 100}%` }} /></div>
      </Section>
    </Page>
  )
}

export function Form1098T() {
  return (
    <Page
      title="1098-T tax form"
      intro="Shows what you paid in tuition each year, so you or your parents can claim education tax credits."
      notes={[
        { q: 'Why don\'t the numbers match my bill?', a: <p>The form counts payments received in the calendar year, not by semester. A spring bill paid in December lands on the earlier year's form.</p> },
        { q: 'Who claims the credit?', a: <p>Whoever claims you as a dependent. Ask a tax professional if you're unsure. Carnegie Mellon can't give tax advice.</p> },
      ]}
    >
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
        <table className="cards">
          <thead><tr><th>Tax year</th><th className="num">Tuition paid (box 1)</th><th className="num">Scholarships and grants (box 5)</th><th /></tr></thead>
          <tbody>
            {form1098T.map(f => (
              <tr key={f.year}>
                <td className="course-title">{f.year}<div className="muted small" style={{ fontWeight: 400 }}>Posted {f.available}</div></td>
                <td className="num" data-label="Tuition paid (box 1)">{money(f.box1, false)}</td>
                <td className="num" data-label="Scholarships and grants (box 5)">{money(f.box5, false)}</td>
                <td className="num"><button className="text-button" onClick={() => downloadSample(`${f.year} 1098-T tuition statement`, f.available)}>Download sample<span className="visually-hidden">: {f.year} 1098-T</span></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ marginTop: 20 }}>The 2026 form will be posted by Jan 31, 2027.</p>
    </Page>
  )
}

export function Earnings() {
  return (
    <Page title="Student job earnings" intro="Pay from on-campus jobs, for your tax return. Your W-2 has the official numbers.">
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
        <table>
          <thead><tr><th>Year</th><th>Job</th><th className="num">Gross pay</th><th className="num">Tax withheld</th></tr></thead>
          <tbody>
            {earnings.map(e => (
              <tr key={e.year}><td className="course-title">{e.year}</td><td>{e.employer}</td><td className="num">{money(e.gross)}</td><td className="num">{money(e.withheld)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ marginTop: 20 }}>Download W-2s from Workday. They're posted by Jan 31.</p>
    </Page>
  )
}
