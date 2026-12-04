import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { allPages, sectionFor, sections } from '../nav'
import { otherSites, student } from '../data'
import { useStore } from '../store'

type Theme = 'light' | 'dark'

function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('sio-theme') as Theme | null
      if (saved) return saved
    } catch { /* ignore */ }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('sio-theme', theme) } catch { /* ignore */ }
  }, [theme])
  return [theme, () => setTheme(t => (t === 'light' ? 'dark' : 'light'))]
}

export default function Shell({ children }: { children: ReactNode }) {
  const [theme, toggleTheme] = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()
  const current = sectionFor(pathname)
  const { reset } = useStore()

  useEffect(() => { setMenuOpen(false); window.scrollTo(0, 0) }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(o => !o) }
      if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) { e.preventDefault(); setSearchOpen(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="topbar">
        <Link to="/" className="wordmark"><span className="wordmark-sio">SIO</span></Link>
        <div style={{ display: 'flex', gap: 16 }}>
          <button className="text-button" onClick={() => setSearchOpen(true)}>Search</button>
          <button className="text-button" aria-expanded={menuOpen} onClick={() => setMenuOpen(o => !o)}>{menuOpen ? 'Close' : 'Menu'}</button>
        </div>
      </div>
      <div className="shell">
        <nav className={`nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main">
          <Link to="/" className="wordmark">
            <span className="wordmark-sio">SIO</span>
            <span className="wordmark-cmu">Carnegie Mellon student information</span>
          </Link>
          <button className="search-trigger" onClick={() => setSearchOpen(true)}>
            <span>Search SIO</span>
            <kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
          </button>
          <ul className="nav-list">
            <li><NavLink to="/" end className="nav-link">Home</NavLink></li>
            {sections.map(s => {
              const open = current?.id === s.id
              return (
                <li key={s.id}>
                  <NavLink to={s.path} end className={`nav-link ${open ? 'is-open' : ''}`}>{s.label}</NavLink>
                  {open && (
                    <ul className="nav-sub">
                      {s.pages.map(p => (
                        <li key={p.path}><NavLink to={p.path} end className="nav-sublink">{p.title}</NavLink></li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="nav-foot">
            <span className="who">{student.first} {student.last}</span>
            <span>{student.andrewId}</span>
            <button className="text-button" onClick={toggleTheme}>{theme === 'light' ? 'Dark mode' : 'Light mode'}</button>
            <button className="text-button" onClick={reset}>Reset demo</button>
          </div>
        </nav>
        <main id="main" className="main">
          {children}
          <footer className="site-foot">
            This is an unofficial redesign concept. Every name, grade and dollar amount is made up. It is not affiliated with Carnegie Mellon University.
          </footer>
        </main>
      </div>
      {searchOpen && <CommandMenu onClose={() => setSearchOpen(false)} />}
    </>
  )
}

type Item = { label: string; hint: string; to?: string; href?: string; keywords: string }

function CommandMenu({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const navigate = useNavigate()
  const input = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const items: Item[] = useMemo(() => [
    { label: 'Home', hint: 'Overview', to: '/', keywords: 'dashboard start' },
    ...allPages.map(p => ({ label: p.title, hint: p.section.label, to: p.path, keywords: `${p.section.label} ${p.keywords ?? ''}` })),
    ...otherSites.map(s => ({ label: s.label, hint: 'Opens another CMU site', href: s.href, keywords: 'link external' })),
  ], [])

  const results = useMemo(() => {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean)
    if (!terms.length) return items.slice(0, 12)
    return items
      .map(it => {
        const hay = `${it.label} ${it.keywords}`.toLowerCase()
        if (!terms.every(t => hay.includes(t))) return null
        const score = it.label.toLowerCase().startsWith(terms[0]) ? 0 : it.label.toLowerCase().includes(terms[0]) ? 1 : 2
        return { it, score }
      })
      .filter((x): x is { it: Item; score: number } => !!x)
      .sort((a, b) => a.score - b.score)
      .map(x => x.it)
  }, [q, items])

  useEffect(() => { input.current?.focus() }, [])
  useEffect(() => { setSel(0) }, [q])
  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [sel])

  const go = (it: Item) => {
    onClose()
    if (it.to) navigate(it.to)
    else if (it.href) window.open(it.href, '_blank', 'noopener')
  }

  return (
    <div className="cmd-backdrop" onMouseDown={onClose}>
      <div className="cmd" role="dialog" aria-modal="true" aria-label="Search SIO" onMouseDown={e => e.stopPropagation()}>
        <input
          ref={input}
          value={q}
          placeholder="Jump to grades, a payment, your room…"
          aria-label="Search pages"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmd-results"
          onChange={e => setQ(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Escape') onClose()
            if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(s + 1, results.length - 1)) }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(s - 1, 0)) }
            if (e.key === 'Enter' && results[sel]) go(results[sel])
          }}
        />
        {results.length === 0 ? (
          <p className="empty">Nothing matches “{q}”. Try a word like tuition, room or transcript.</p>
        ) : (
          <ul id="cmd-results" role="listbox" ref={listRef}>
            {results.map((it, i) => (
              <li key={it.label + it.hint} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)}>
                <a
                  href={it.href ?? '#' + it.to}
                  onClick={e => { e.preventDefault(); go(it) }}
                >
                  <span>{it.label}</span>
                  <span className="muted small">{it.hint}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
