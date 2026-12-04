import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { dining, fall2026, keyDates, student } from '../data'
import { useStore, findCourse } from '../store'
import { amountDue, date, daysUntil, greeting, money, shortDate, units, weekday } from '../utils'
import { Section } from '../components/ui'

export default function Home() {
  const { registered, waitlist, paid } = useStore()
  useEffect(() => { document.title = 'SIO' }, [])

  const due = Math.max(amountDue('Spring 2027') - paid, 0)
  const springUnits = units(registered.map(findCourse))
  const finals = fall2026.filter(c => c.finalExam).sort((a, b) => a.finalExam!.date.localeCompare(b.finalExam!.date))
  const first = finals[0]
  const upcoming = keyDates.filter(d => daysUntil(d.date) > 0).slice(0, 4)

  const todo = [
    due > 0 && {
      title: `Pay your spring bill of ${money(due)}`,
      detail: `Due ${shortDate('2027-01-04')}, in ${daysUntil('2027-01-04')} days`,
      to: '/finances/pay', action: 'Pay now',
    },
    ...waitlist.map(w => ({
      title: `You're ${ordinal(w.position)} on the waitlist for ${w.title}`,
      detail: `${w.code}. Keep ${w.units} units free in case a seat opens.`,
      to: '/schedule/registration', action: 'See registration',
    })),
    {
      title: `${dining.blocksLeft} meal blocks left`,
      detail: 'Blocks reset when spring starts, so use them during finals',
      to: '/campus/dining', action: 'Meal plan',
    },
  ].filter(Boolean) as { title: string; detail: string; to: string; action: string }[]

  return (
    <div className="page">
      <div className="home-hello">
        <h1>{greeting()}, {student.first}</h1>
        <p className="lede">
          Fall classes ended today. Finals start {weekday(first.finalExam!.date).split(',')[0]} with {first.title}.
          {' '}{due > 0 ? `Your spring bill of ${money(due, false)} is due ${shortDate('2027-01-04')}.` : 'Your spring bill is paid.'}
          {' '}You're registered for {springUnits} units next semester.
        </p>
      </div>

      <div className="cols">
        <Section title="Needs you">
          <div className="well">
            <ul className="rows">
              {todo.map(t => (
                <li key={t.title} className="row">
                  <div className="row-main">
                    <div className="row-title">{t.title}</div>
                    <div className="muted small">{t.detail}</div>
                  </div>
                  <Link to={t.to} className="nowrap">{t.action}</Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section title="Your finals" aside={<Link to="/schedule">Full schedule</Link>}>
          <ul className="rows">
            {finals.map(c => (
              <li key={c.code} className="row">
                <div className="row-main">
                  <div className="row-title">{c.title}</div>
                  <div className="muted small">{c.finalExam!.room}</div>
                </div>
                <div className="num">
                  <div>{date(c.finalExam!.date, { weekday: 'short', month: 'short', day: 'numeric' })}</div>
                  <div className="muted small">{c.finalExam!.time}</div>
                </div>
              </li>
            ))}
            {fall2026.filter(c => !c.finalExam).map(c => (
              <li key={c.code} className="row">
                <div className="row-main">
                  <div className="row-title">{c.title}</div>
                  <div className="muted small">No final exam</div>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <div className="cols" style={{ marginTop: 64 }}>
        <Section title="Coming up">
          <ul className="rows">
            {upcoming.map(d => (
              <li key={d.label} className="row">
                <span>{d.label}</span>
                <span className="muted nowrap">{shortDate(d.date)}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Go to">
          <ul className="shortcuts" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            <li><Link to="/academics/grades">Grades and QPA<span>Midterms are in</span></Link></li>
            <li><Link to="/schedule/registration">Registration<span>Spring 2027</span></Link></li>
            <li><Link to="/finances">Balance<span>Charges, aid, invoices</span></Link></li>
            <li><Link to="/academics/transcripts">Transcripts<span>Order an official copy</span></Link></li>
            <li><Link to="/campus/housing">Housing<span>Morewood Gardens E-412</span></Link></li>
            <li><Link to="/me">My info<span>Name, addresses, contacts</span></Link></li>
          </ul>
        </Section>
      </div>
    </div>
  )
}

function ordinal(n: number) {
  const s = ['th', 'st', 'nd', 'rd'], v = n % 100
  return n + (s[(v - 20) % 10] || s[v] || s[0])
}
