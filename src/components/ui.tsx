import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { pageFor } from '../nav'
import type { Course, Day } from '../data'
import { minutes, time } from '../utils'

export function Page({ title, intro, actions, children, notes }: {
  title?: string
  intro?: ReactNode
  actions?: ReactNode
  children: ReactNode
  notes?: { q: string; a: ReactNode }[]
}) {
  const { pathname } = useLocation()
  const heading = title ?? pageFor(pathname)?.title ?? ''
  useEffect(() => { document.title = `${heading} | SIO` }, [heading])
  return (
    <div className="page">
      <header className="page-head">
        <h1>{heading}</h1>
        {intro && <p>{intro}</p>}
        {actions && <div className="page-actions">{actions}</div>}
      </header>
      {children}
      {notes && notes.length > 0 && <Notes items={notes} />}
    </div>
  )
}

export function Section({ title, aside, children }: { title?: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="section">
      {(title || aside) && (
        <div className="section-head">
          {title && <h2>{title}</h2>}
          {aside}
        </div>
      )}
      {children}
    </section>
  )
}

export function Notes({ items, title = 'Good to know' }: { items: { q: string; a: ReactNode }[]; title?: string }) {
  return (
    <section className="notes">
      <h2>{title}</h2>
      {items.map(n => (
        <details key={n.q}>
          <summary>{n.q}</summary>
          <div className="note-body">{n.a}</div>
        </details>
      ))}
    </section>
  )
}

export function Status({ tone, children }: { tone: 'good' | 'wait' | 'due' | 'plain'; children: ReactNode }) {
  return <span className={`status status-${tone}`}>{children}</span>
}

export function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="facts">
      {items.map(([k, v]) => (
        <div key={k} style={{ display: 'contents' }}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export function CourseName({ code, title, section }: { code: string; title: string; section?: string }) {
  return (
    <>
      <div className="course-title">{title}</div>
      <div className="course-code">{code}{section ? `, section ${section}` : ''}</div>
    </>
  )
}

export function External({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer">{children}<span className="visually-hidden"> (opens in a new tab)</span></a>
}

const DAYS: Day[] = ['M', 'T', 'W', 'R', 'F']
const DAY_LABEL: Record<Day, string> = { M: 'Mon', T: 'Tue', W: 'Wed', R: 'Thu', F: 'Fri' }

export function WeekGrid({ courses }: { courses: Course[] }) {
  const all = courses.flatMap(c => c.meetings)
  const start = Math.floor(Math.min(...all.map(m => minutes(m.start))) / 60) * 60
  const end = Math.ceil(Math.max(...all.map(m => minutes(m.end))) / 60) * 60
  const pxPerMin = 0.9
  const height = (end - start) * pxPerMin
  const hours: number[] = []
  for (let t = start; t <= end; t += 60) hours.push(t)
  const top = (t: number) => (t - start) * pxPerMin

  return (
    <div className="week" role="table" aria-label="Weekly class schedule">
      <div />
      {DAYS.map(d => <div key={d} className="week-day" role="columnheader">{DAY_LABEL[d]}</div>)}
      <div className="week-hours" style={{ height }} aria-hidden>
        {hours.map(h => (
          <span key={h} className="week-hour" style={{ top: top(h) }}>{time(`${Math.floor(h / 60)}:00`)}</span>
        ))}
      </div>
      {DAYS.map(d => (
        <div key={d} className="week-col" style={{ height }} role="cell">
          {hours.map(h => <div key={h} className="week-line" style={{ top: top(h) }} />)}
          {courses.flatMap(c =>
            c.meetings.filter(m => m.days.includes(d)).map(m => (
              <div
                key={c.code + m.section + d}
                className={`block ${m.kind === 'Lecture' ? '' : 'block-rec'}`}
                style={{ top: top(minutes(m.start)), height: (minutes(m.end) - minutes(m.start)) * pxPerMin }}
                title={`${c.title}, ${m.kind}, ${time(m.start)} to ${time(m.end)}, ${m.room}`}
              >
                <strong>{c.code}</strong>
                <span className="hide-sm">{m.kind === 'Lecture' ? m.room : `${m.kind}, ${m.room}`}</span>
              </div>
            )),
          )}
        </div>
      ))}
    </div>
  )
}

export function Chart({ points }: { points: { label: string; a: number; b: number }[] }) {
  const w = 980, h = 260, padL = 36, padB = 28, padT = 12
  const x = (i: number) => padL + (i * (w - padL - 12)) / Math.max(points.length - 1, 1)
  const y = (v: number) => padT + (1 - (v - 2) / 2) * (h - padB - padT)
  const line = (k: 'a' | 'b') => points.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p[k])}`).join(' ')
  return (
    <svg className="chart" viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Semester and cumulative QPA by term">
      {[2, 3, 4].map(v => (
        <g key={v}>
          <line x1={padL} x2={w - 12} y1={y(v)} y2={y(v)} stroke="var(--line)" />
          <text x={0} y={y(v) + 4}>{v.toFixed(1)}</text>
        </g>
      ))}
      <path d={line('b')} fill="none" stroke="var(--muted)" strokeWidth={2} strokeDasharray="5 5" />
      <path d={line('a')} fill="none" stroke="var(--red)" strokeWidth={2.5} />
      {points.map((p, i) => (
        <g key={p.label}>
          <circle cx={x(i)} cy={y(p.a)} r={4} fill="var(--red)" />
          <text x={x(i)} y={h - 6} textAnchor="middle">{p.label}</text>
        </g>
      ))}
    </svg>
  )
}
