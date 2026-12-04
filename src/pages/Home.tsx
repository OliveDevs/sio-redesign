import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, BadgeCheck, CalendarPlus, ChevronRight, CreditCard, FileCheck2, FileText, HeartPulse,
  House, IdCard, Search, TriangleAlert, Users, Utensils, Wallet,
} from 'lucide-react'
import { dining, emergencyContacts, fall2026, housing, idCard, insurance, keyDates, REQUIRED_UNITS, student, transferCredit, TODAY } from '../data'
import { FinalsWeek, myFinals } from './Finals'
import { findCourse, useStore } from '../store'
import { amountDue, cumulativeQpa, dayList, daysUntil, greeting, money, parseDate, shortDate, time, unitsEarned, units } from '../utils'
import { colorFor, WeekGrid } from '../components/ui'

export default function Home() {
  const { registered, waitlist, paid, contactsConfirmed } = useStore()
  const finalsSoon = daysUntil(myFinals()[0].date) <= 10
  const [view, setView] = useState<'finals' | 'week' | 'list'>(finalsSoon ? 'finals' : 'week')
  useEffect(() => { document.title = 'Overview | SIO' }, [])

  const due = Math.max(amountDue('Spring 2027') - paid, 0)
  const fallUnits = units(fall2026)
  const springUnits = units(registered.map(findCourse))
  const earned = unitsEarned() + units(transferCredit)
  const upcoming = keyDates.filter(d => d.mine && daysUntil(d.date) > 0).slice(0, 3)

  // Monday of this week, for the day numbers in the schedule header
  const monday = new Date(TODAY)
  monday.setDate(TODAY.getDate() - ((TODAY.getDay() + 6) % 7))
  const dates = [0, 1, 2, 3, 4].map(i => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i).getDate())
  const todayIndex = (TODAY.getDay() + 6) % 7

  const attention = [
    !contactsConfirmed && { text: 'Confirm your emergency contacts for 2026–27', to: '/me/family', action: 'Confirm contacts' },
    due > 0 && { text: `Pay your spring bill of ${money(due)} by ${shortDate('2027-01-04')}`, to: '/finances/pay', action: 'Pay now' },
  ].filter(Boolean) as { text: string; to: string; action: string }[]

  return (
    <div className="page">
      <div className="home-hello">
        <span className="home-date">{TODAY.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
        <h1>{greeting()}, {student.first}</h1>
        <p className="muted" style={{ fontSize: 16 }}>Last day of fall classes. Finals start Monday.</p>
      </div>

      <div className="stack">
        {attention.length > 0 && (
          <section className="attention" aria-label="Needs your attention">
            <TriangleAlert size={28} className="attention-icon" />
            <div className="attention-text">
              <div className="attention-title">{attention.length === 1 ? 'One thing needs your attention' : `${attention.length} things need your attention`}</div>
              <ul className="attention-items">
                {attention.map((a, i) => (
                  <li key={a.text}>{a.text}{i > 0 && <Link to={a.to} style={{ marginLeft: 10, fontWeight: 700 }}>{a.action}</Link>}</li>
                ))}
              </ul>
            </div>
            <Link to={attention[0].to} className="button">{attention[0].action}<ArrowRight size={16} /></Link>
          </section>
        )}

        <div className="stats">
          <div className="card stat">
            <div>
              <div className="label">Enrollment</div>
              <div className="stat-value"><span className="dot" />Full time</div>
              <div className="muted small">Fall 2026, {fallUnits} units</div>
            </div>
            <Link to="/academics/enrollment" className="link-arrow">Details<ArrowRight size={16} /></Link>
          </div>
          <div className="card stat">
            <div>
              <div className="label">Student account</div>
              <div className="stat-value">{money(due)}</div>
              <div className="muted small">{due > 0 ? `Due ${shortDate('2027-01-04')}` : 'Nothing due'}</div>
            </div>
            <Link to="/finances" className="link-arrow">View account<ArrowRight size={16} /></Link>
          </div>
          <div className="card stat">
            <div>
              <div className="label">Spring registration</div>
              <div className="stat-value"><BadgeCheck size={22} color="var(--green)" />Registered</div>
              <div className="muted small">{springUnits} units{waitlist.length ? `, ${waitlist.length} waitlist` : ''}</div>
            </div>
            <Link to="/schedule/registration" className="link-arrow">Review<ArrowRight size={16} /></Link>
          </div>
        </div>

        <div className="home-grid">
          <section className="card" aria-labelledby="sched-h">
            <div className="card-head">
              <h2 id="sched-h">{view === 'finals' ? 'Your finals' : 'Your schedule'}</h2>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <div className="segmented" role="group" aria-label="Schedule view">
                  {finalsSoon && <button aria-pressed={view === 'finals'} onClick={() => setView('finals')}>Finals</button>}
                  <button aria-pressed={view === 'week'} onClick={() => setView('week')}>Week</button>
                  <button aria-pressed={view === 'list'} onClick={() => setView('list')}>List</button>
                </div>
                <Link to={view === 'finals' ? '/schedule/finals' : '/schedule'} className="link-arrow hide-sm">{view === 'finals' ? 'All finals' : 'Full schedule'}<ArrowRight size={16} /></Link>
              </div>
            </div>
            {view === 'finals' ? (
              <FinalsWeek compact />
            ) : view === 'week' ? (
              <WeekGrid courses={fall2026} dates={dates} today={todayIndex} />
            ) : (
              <ul className="rows">
                {fall2026.map((c, i) => (
                  <li key={c.code} className="row" style={{ alignItems: 'flex-start' }}>
                    <div className="row-main">
                      <div className="row-title"><span className={`swatch ${colorFor(i)}`} />{c.title}</div>
                      <div className="muted small">{c.code}, {c.instructor}</div>
                    </div>
                    <div className="num small">
                      {c.meetings.map(m => <div key={m.kind + m.section}>{dayList(m.days)} {time(m.start)}<span className="muted">, {m.room}</span></div>)}
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <div className="card-head" style={{ margin: '16px 0 0' }}>
              <span className="muted">{fallUnits} units this semester</span>
              <Link to="/schedule/registration" className="link-arrow">Manage courses<ArrowRight size={16} /></Link>
            </div>
          </section>

          <div className="stack">
            <section className="card" aria-labelledby="up-h">
              <div className="card-head"><h2 id="up-h">Coming up</h2></div>
              <ul className="rows">
                {upcoming.map(d => {
                  const dt = parseDate(d.date)
                  return (
                    <li key={d.label} className="row upcoming" style={{ justifyContent: 'flex-start' }}>
                      <span className="date-chip">
                        <small>{dt.toLocaleDateString('en-US', { month: 'short' })}</small>
                        <strong>{dt.getDate()}</strong>
                      </span>
                      <span>
                        <span className="row-title" style={{ display: 'block' }}>{d.label}</span>
                        <span className="muted small">In {daysUntil(d.date)} days</span>
                      </span>
                    </li>
                  )
                })}
              </ul>
              <Link className="button button-quiet" style={{ width: '100%', marginTop: 16 }} to="/schedule/dates">
                All important dates<ArrowRight size={16} />
              </Link>
            </section>

            <section className="card" aria-labelledby="qa-h">
              <div className="card-head"><h2 id="qa-h">Quick actions</h2></div>
              <ul className="actions">
                <li><Link to="/schedule/courses"><Search size={20} /><span>Find courses</span><ChevronRight size={18} /></Link></li>
                <li><Link to="/schedule/plan"><CalendarPlus size={20} /><span>Plan next semester</span><ChevronRight size={18} /></Link></li>
                <li><Link to="/finances/pay"><CreditCard size={20} /><span>Make a payment</span><ChevronRight size={18} /></Link></li>
                <li><Link to="/academics/transcripts"><FileText size={20} /><span>Order a transcript</span><ChevronRight size={18} /></Link></li>
                <li><Link to="/finances/aid"><Wallet size={20} /><span>View financial aid</span><ChevronRight size={18} /></Link></li>
                <li><Link to="/academics/verification"><FileCheck2 size={20} /><span>Get an enrollment letter</span><ChevronRight size={18} /></Link></li>
              </ul>
            </section>
          </div>
        </div>

        <div className="home-resources" aria-label="Frequently used resources">
          <strong>Useful links</strong>
          <a href="https://www.cmu.edu/canvas/" target="_blank" rel="noreferrer">Canvas ↗</a>
          <Link to="/schedule/finals">Final exams</Link>
          <Link to="/schedule/dates">Important dates</Link>
          <Link to="/help/links">All resources →</Link>
        </div>

        <div className="home-grid-even">
          <section className="card" aria-labelledby="prog-h">
            <div className="card-head">
              <h2 id="prog-h">Academic progress</h2>
              <Link className="link-arrow" to="/academics/progress">See requirements<ArrowRight size={16} /></Link>
            </div>
            <div className="progress-stats">
              <div><div className="label">Units toward your degree</div><div className="big">{earned} <span className="muted" style={{ fontSize: 18, fontWeight: 600 }}>of {REQUIRED_UNITS}</span></div></div>
              <div><div className="label">Cumulative QPA</div><div className="big">{cumulativeQpa().toFixed(2)}</div></div>
              <div><div className="label">Expected graduation</div><div className="big">{student.expectedGraduation}</div></div>
            </div>
            <div className="progress" role="img" aria-label={`${earned} units earned and ${fallUnits} in progress, of ${REQUIRED_UNITS}`}>
              <div className="done" style={{ width: `${(earned / REQUIRED_UNITS) * 100}%` }} />
              <div className="now" style={{ width: `${(fallUnits / REQUIRED_UNITS) * 100}%` }} />
            </div>
            <div className="legend">
              <span><i />Earned</span>
              <span><i className="now" />In progress this fall</span>
              <span><i className="left" />{REQUIRED_UNITS - earned - fallUnits} still to go</span>
            </div>
          </section>

          <section className="card" aria-labelledby="ess-h">
            <div className="card-head"><h2 id="ess-h">Campus essentials</h2></div>
            <div className="essentials">
              <Link to="/campus/housing" className="essential"><House size={20} /><span><strong>Housing</strong><small>{housing[0].building} {housing[0].room}</small></span></Link>
              <Link to="/campus/dining" className="essential"><Utensils size={20} /><span><strong>Meal plan</strong><small>{dining.blocksLeft} blocks left</small></span></Link>
              <Link to="/campus/id-card" className="essential"><IdCard size={20} /><span><strong>ID card</strong><small>{idCard.status}, mobile ID on</small></span></Link>
              <Link to="/campus/health-insurance" className="essential"><HeartPulse size={20} /><span><strong>Health insurance</strong><small>{insurance.status}</small></span></Link>
              <Link to="/me/family" className="essential" style={{ gridColumn: '1 / -1' }}><Users size={20} /><span><strong>Family access</strong><small>{emergencyContacts.length} contacts, {emergencyContacts.filter(c => c.proxy).length} can discuss billing</small></span></Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

