import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  BarChart3, Building2, CalendarDays, CircleHelp, FileText, House, Landmark, Menu, Moon, PanelLeftClose, PanelLeftOpen, Search, Sun, UserRound, X, type LucideIcon,
} from 'lucide-react'
import { allPages, sectionFor, sections } from '../nav'
import { otherSites, student } from '../data'
import { useStore } from '../store'

type Theme = 'light' | 'dark'

const icons: Record<string, LucideIcon> = {
  schedule: CalendarDays,
  academics: BarChart3,
  finances: Landmark,
  documents: FileText,
  campus: Building2,
  me: UserRound,
  help: CircleHelp,
}

export const initials = `${student.first[0]}${student.last[0]}`

function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('sio-theme') as Theme | null
      if (saved) return saved
    } catch { /* storage unavailable */ }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('sio-theme', theme) } catch { /* storage unavailable */ }
  }, [theme])
  return [theme, () => setTheme(t => (t === 'light' ? 'dark' : 'light'))]
}

// Desktop sidebar can shrink to an icon rail. The choice is kept between visits.
function useNavCollapsed(): [boolean, () => void] {
  const [collapsed, setCollapsed] = useState(() => {
    try { return localStorage.getItem('sio-nav') === 'collapsed' } catch { return false }
  })
  useEffect(() => {
    try { localStorage.setItem('sio-nav', collapsed ? 'collapsed' : 'open') } catch { /* storage unavailable */ }
  }, [collapsed])
  return [collapsed, () => setCollapsed(c => !c)]
}

export default function Shell({ children }: { children: ReactNode }) {
  const [theme, toggleTheme] = useTheme()
  const [navCollapsed, toggleNav] = useNavCollapsed()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()
  const current = sectionFor(pathname)
  const { reset, preferredName } = useStore()

  useEffect(() => { setMenuOpen(false); setSearchOpen(false); window.scrollTo(0, 0) }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(o => !o) }
      if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) { e.preventDefault(); setSearchOpen(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
  const main = sections

  const navItem = (s: typeof sections[number]) => {
    const Icon = icons[s.id]
    const open = current?.id === s.id
    return (
      <li key={s.id}>
        <NavLink to={s.path} end className={`nav-link ${open ? 'is-open' : ''}`} title={navCollapsed ? s.label : undefined}>
          <Icon size={20} /><span className="nav-label">{s.label}</span>
        </NavLink>
        {open && s.pages.length > 1 && (
          <ul className="nav-sub">
            {s.pages.map((p, i) => <li key={p.path}>
              {p.group && p.group !== s.pages[i - 1]?.group && <span className="nav-group">{p.group}</span>}
              <NavLink to={p.path} end className="nav-sublink">{p.title}</NavLink>
            </li>)}
          </ul>
        )}
      </li>
    )
  }

  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <div className={`shell ${navCollapsed ? 'nav-collapsed' : ''}`}>
        <div className="nav-col">
        <nav className={`nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main">
          <div className="nav-inner">
            <Link to="/" className="cmu" aria-label="SIO home">
              <span className="cmu-mark" aria-hidden />
              <span className="cmu-name">Carnegie Mellon<br />University</span>
            </Link>
            <div className="sio">
              <div className="sio-big">SIO</div>
              <div className="sio-small">Student Information Online</div>
            </div>
            <ul className="nav-list">
              <li>
                <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'is-open' : ''}`} title={navCollapsed ? 'Home' : undefined}><House size={20} /><span className="nav-label">Home</span></NavLink>
              </li>
              {main.map(navItem)}
            </ul>
            <div className="nav-foot">
              <Link to="/me" className="me-card" title={navCollapsed ? 'My information' : undefined}>
                <span className="avatar">{initials}</span>
                <span className="me-text" style={{ flex: 1, minWidth: 0 }}>
                  <span className="me-name" style={{ display: 'block' }}>{preferredName || student.first} {student.last}</span>
                  <span className="me-role">Undergraduate, {student.classYear.toLowerCase()}</span>
                </span>
              </Link>
              <button className="text-button small nav-reset" style={{ padding: '0 12px' }} onClick={reset}>Reset demo</button>
            </div>
          </div>
        </nav>
        </div>

        <div className="main">
          <header className="topbar">
            <button className="nav-toggle" onClick={toggleNav} aria-label={navCollapsed ? 'Show menu' : 'Hide menu'} aria-expanded={!navCollapsed} title={navCollapsed ? 'Show menu' : 'Hide menu'}>
              {navCollapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
            </button>
            <Link to="/" className="topbar-brand"><span className="cmu-mark" aria-hidden />SIO</Link>
            <div className="topbar-right">
              <button className="search" onClick={() => setSearchOpen(true)} aria-label="Search SIO">
                <Search size={18} />
                <span>Search SIO</span>
                <kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
              </button>
              <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                <span className="theme-label">{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
              </button>
              <Link to="/me" className="avatar avatar-sm" aria-label="My information" style={{ color: '#fff', textDecoration: 'none' }}>{initials}</Link>
              <button className="menu-button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(o => !o)}>
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </header>
          <main id="content" className="content">{children}</main>
          <footer className="site-foot">
            <div className="footer-links"><Link to="/help/links">All resources</Link><Link to="/help/contacts">Help & contacts</Link><Link to="/help/feedback">Feedback</Link><a href="https://www.cmu.edu/hub/privacy/index.html" target="_blank" rel="noreferrer">Privacy & FERPA</a><a href="https://www.cmu.edu/legal/" target="_blank" rel="noreferrer">Legal information</a></div>
            Unofficial redesign concept with made-up data. Not affiliated with Carnegie Mellon University.
          </footer>
        </div>
      </div>
      {searchOpen && <CommandMenu onClose={() => setSearchOpen(false)} />}
    </>
  )
}

type Item = { label: string; hint: string; to?: string; href?: string; keywords: string }

const stopWords = new Set(['my', 'the', 'a', 'an', 'to', 'for', 'of', 'i', 'how', 'do', 'where', 'is', 'can', 'and', 'in', 'on'])

// Words students type that don't appear in page titles.
const synonyms: Record<string, string[]> = {
  bill: ['balance', 'pay', 'invoice', 'tuition'],
  bills: ['balance', 'pay', 'invoice', 'tuition'],
  owe: ['balance', 'pay'],
  money: ['balance', 'pay', 'aid'],
  tuition: ['balance', 'invoice'],
  class: ['course', 'classes'],
  classes: ['course', 'class'],
  course: ['class'],
  exam: ['final', 'exams'],
  exams: ['final', 'exam'],
  dorm: ['housing', 'room'],
  room: ['housing'],
  id: ['card'],
  name: ['information', 'personal'],
  address: ['information', 'personal'],
  gpa: ['grades'],
  scholarship: ['aid'],
  loan: ['aid'],
  register: ['registration'],
  sign: ['registration'],
  transcript: ['transcripts'],
}

function CommandMenu({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const navigate = useNavigate()
  const input = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const items: Item[] = useMemo(() => [
    { label: 'Home', hint: 'SIO', to: '/', keywords: 'home dashboard start' },
    ...allPages.map(p => ({ label: p.title, hint: p.section.label, to: p.path, keywords: `${p.section.label} ${p.keywords ?? ''}` })),
    ...otherSites.map(s => ({ label: s.label, hint: 'Opens another CMU site', href: s.href, keywords: 'link external' })),
  ], [])

  const results = useMemo(() => {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(t => t && !stopWords.has(t))
    if (!terms.length) return q.trim() ? [] : items.slice(0, 12)
    return items
      .map(it => {
        const hay = `${it.label} ${it.keywords}`.toLowerCase()
        const l = it.label.toLowerCase()
        // A term counts if it, or a word students use for the same thing, appears.
        const hits = terms.filter(t => [t, ...(synonyms[t] ?? [])].some(w => hay.includes(w)))
        if (!hits.length) return null
        const inLabel = terms.some(t => l.includes(t))
        return { it, score: (terms.length - hits.length) * 10 + (l.startsWith(terms[0]) ? 0 : inLabel ? 1 : 2) }
      })
      .filter((x): x is { it: Item; score: number } => !!x)
      .sort((a, b) => a.score - b.score)
      .map(x => x.it)
      .slice(0, 12)
  }, [q, items])

  useEffect(() => { input.current?.focus() }, [])
  useEffect(() => { setSel(0) }, [q])
  useEffect(() => { listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }) }, [sel])

  const go = (it: Item) => {
    onClose()
    if (it.to) navigate(it.to)
    else if (it.href) window.open(it.href, '_blank', 'noopener')
  }

  return (
    <div className="cmd-backdrop" onMouseDown={onClose}>
      <div className="cmd" role="dialog" aria-modal="true" aria-label="Search SIO" onMouseDown={e => e.stopPropagation()}>
        <div className="cmd-input">
          <Search size={20} />
          <input
            ref={input}
            value={q}
            placeholder="Search SIO"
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
        </div>
        {results.length === 0 ? (
          <p className="empty">No results for "{q}".</p>
        ) : (
          <ul id="cmd-results" role="listbox" ref={listRef}>
            {results.map((it, i) => (
              <li key={it.label + it.hint} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)}>
                <a href={it.href ?? '#' + it.to} onClick={e => { e.preventDefault(); go(it) }}>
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

