import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

// How a student has set up their home page. Kept in this browser only.
export type HomeSection = 'todo' | 'classes' | 'dates' | 'pins' | 'support'
export type Accent = 'red' | 'teal' | 'blue' | 'green'

export const SECTION_LABELS: Record<HomeSection, string> = {
  todo: 'To do',
  classes: 'Classes',
  dates: 'Coming up',
  pins: 'Pinned pages',
  support: 'Support',
}

// Accents come from Carnegie Mellon's Tartan palette, darkened where needed so text stays readable.
export const ACCENTS: { id: Accent; label: string; swatch: string }[] = [
  { id: 'red', label: 'Carnegie Red', swatch: '#c41230' },
  { id: 'teal', label: 'Teal Thread', swatch: '#00706f' },
  { id: 'blue', label: 'Blue Thread', swatch: '#043673' },
  { id: 'green', label: 'Green Thread', swatch: '#13703a' },
]

export const COURSE_COLORS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'] as const
export const COURSE_COLOR_NAMES: Record<string, string> = { c1: 'Purple', c2: 'Blue', c3: 'Orange', c4: 'Green', c5: 'Pink', c6: 'Olive' }

// Pages a student can pin to their home page.
export const PINNABLE: { path: string; title: string }[] = [
  { path: '/academics/grades', title: 'Grades and QPA' },
  { path: '/schedule/registration', title: 'Registration' },
  { path: '/schedule/plan', title: 'Plan a schedule' },
  { path: '/finances', title: 'Balance' },
  { path: '/finances/pay', title: 'Make a payment' },
  { path: '/finances/aid', title: 'Financial aid' },
  { path: '/academics/progress', title: 'Degree progress' },
  { path: '/academics/transcripts', title: 'Transcripts' },
  { path: '/campus/dining', title: 'Meal plan' },
  { path: '/campus/id-card', title: 'ID card' },
  { path: '/documents', title: 'Documents & requests' },
]

export type HomePrefs = {
  order: HomeSection[]
  hidden: HomeSection[]
  pins: string[]
  accent: Accent
  courseColors: Record<string, string>
}

export const DEFAULT_PREFS: HomePrefs = {
  order: ['todo', 'classes', 'dates', 'pins', 'support'],
  hidden: ['pins'],
  pins: ['/academics/grades', '/schedule/registration', '/finances/pay'],
  accent: 'red',
  courseColors: {},
}

const KEY = 'sio-home'

function load(): HomePrefs {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return DEFAULT_PREFS
    const saved = { ...DEFAULT_PREFS, ...JSON.parse(raw) } as HomePrefs
    // Keep the order valid if sections were added or removed since it was saved.
    const known = DEFAULT_PREFS.order
    saved.order = [...saved.order.filter(s => known.includes(s)), ...known.filter(s => !saved.order.includes(s))]
    return saved
  } catch {
    return DEFAULT_PREFS
  }
}

type Ctx = {
  prefs: HomePrefs
  update: (patch: Partial<HomePrefs>) => void
  reset: () => void
  courseColor: (code: string, index: number) => string
}
const CustomizeCtx = createContext<Ctx | null>(null)

export function CustomizeProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<HomePrefs>(load)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(prefs)) } catch { /* storage unavailable */ }
    document.documentElement.dataset.accent = prefs.accent
  }, [prefs])
  const value: Ctx = {
    prefs,
    update: patch => setPrefs(p => ({ ...p, ...patch })),
    reset: () => setPrefs(DEFAULT_PREFS),
    courseColor: (code, index) => prefs.courseColors[code] ?? COURSE_COLORS[index % COURSE_COLORS.length],
  }
  return <CustomizeCtx.Provider value={value}>{children}</CustomizeCtx.Provider>
}

export function useCustomize() {
  const ctx = useContext(CustomizeCtx)
  if (!ctx) throw new Error('useCustomize must be used inside CustomizeProvider')
  return ctx
}
