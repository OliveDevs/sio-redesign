import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUp, X } from 'lucide-react'
import { spring2027 } from '../data'
import { ACCENTS, COURSE_COLORS, COURSE_COLOR_NAMES, PINNABLE, SECTION_LABELS, useCustomize, type HomeSection } from '../customize'

// Side panel where a student sets up their home page. Every change applies right away.
export default function CustomizePanel({ onClose }: { onClose: () => void }) {
  const { prefs, update, reset, courseColor } = useCustomize()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const toggleSection = (s: HomeSection) =>
    update({ hidden: prefs.hidden.includes(s) ? prefs.hidden.filter(h => h !== s) : [...prefs.hidden, s] })

  const move = (i: number, by: number) => {
    const order = [...prefs.order]
    const j = i + by
    if (j < 0 || j >= order.length) return
    ;[order[i], order[j]] = [order[j], order[i]]
    update({ order })
  }

  const togglePin = (path: string) => {
    const pins = prefs.pins.includes(path) ? prefs.pins.filter(p => p !== path) : [...prefs.pins, path]
    // Picking a page shows the pinned section if it was off.
    update({ pins, hidden: pins.length && !prefs.pins.includes(path) ? prefs.hidden.filter(h => h !== 'pins') : prefs.hidden })
  }

  // Next term's classes, since those are the ones students look at most.
  const courses = spring2027.map((c, i) => ({ c, i, term: 'Spring 2027' }))

  return <>
    <div className="customize-scrim" onClick={onClose} />
    <aside className="customize-panel" role="dialog" aria-modal="true" aria-labelledby="customize-heading">
      <div className="customize-head">
        <h2 id="customize-heading">Customize home</h2>
        <button ref={closeRef} className="icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button>
      </div>
      <p className="muted small">Changes save in this browser and show right away.</p>

      <section className="customize-group" aria-labelledby="cz-sections">
        <h3 id="cz-sections">Sections</h3>
        <ul className="customize-list">
          {prefs.order.map((s, i) => <li key={s}>
            <label><input type="checkbox" checked={!prefs.hidden.includes(s)} onChange={() => toggleSection(s)} />{SECTION_LABELS[s]}</label>
            <span className="customize-move">
              <button className="icon-button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${SECTION_LABELS[s]} up`}><ArrowUp size={16} /></button>
              <button className="icon-button" onClick={() => move(i, 1)} disabled={i === prefs.order.length - 1} aria-label={`Move ${SECTION_LABELS[s]} down`}><ArrowDown size={16} /></button>
            </span>
          </li>)}
        </ul>
      </section>

      <section className="customize-group" aria-labelledby="cz-pins">
        <h3 id="cz-pins">Pinned pages</h3>
        <p className="muted small">Pages you open a lot, one click from home.</p>
        <ul className="customize-checks">
          {PINNABLE.map(p => <li key={p.path}><label><input type="checkbox" checked={prefs.pins.includes(p.path)} onChange={() => togglePin(p.path)} />{p.title}</label></li>)}
        </ul>
      </section>

      <section className="customize-group" aria-labelledby="cz-colors">
        <h3 id="cz-colors">Course colors</h3>
        <p className="muted small">Spring 2027 classes. Used on your home page and in your week schedule.</p>
        <ul className="customize-courses">
          {courses.map(({ c, i, term }) => {
            const current = courseColor(c.code, i)
            return <li key={term + c.code}>
              <span><strong>{c.code}</strong> {c.title}</span>
              <span className="customize-swatches" role="radiogroup" aria-label={`Color for ${c.code}`}>
                {COURSE_COLORS.map(k => <button key={k} role="radio" aria-checked={current === k} aria-label={COURSE_COLOR_NAMES[k]}
                  className={`customize-swatch swatch-${k} ${current === k ? 'is-on' : ''}`}
                  onClick={() => update({ courseColors: { ...prefs.courseColors, [c.code]: k } })} />)}
              </span>
            </li>
          })}
        </ul>
      </section>

      <section className="customize-group" aria-labelledby="cz-accent">
        <h3 id="cz-accent">Accent color</h3>
        <div className="customize-accents" role="radiogroup" aria-labelledby="cz-accent">
          {ACCENTS.map(a => <button key={a.id} role="radio" aria-checked={prefs.accent === a.id}
            className={`customize-accent ${prefs.accent === a.id ? 'is-on' : ''}`} onClick={() => update({ accent: a.id })}>
            <span className="customize-dot" style={{ background: a.swatch }} />{a.label}
          </button>)}
        </div>
      </section>

      <button className="text-button customize-reset" onClick={reset}>Reset to default</button>
    </aside>
  </>
}
