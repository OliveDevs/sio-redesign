import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { spring2027, spring2027Waitlist, type Contact } from './data'
import { courseFromKey } from './catalog'

// Demo state. Stored in localStorage so changes survive a reload; "Reset demo" clears it.
type State = {
  planned: string[]                 // course codes in the spring plan
  registered: string[]              // spring 2027 registered course codes
  waitlist: typeof spring2027Waitlist
  paid: number                      // payments made in the demo
  aidNonTuition: boolean
  aidKeepCredit: boolean
  pronouns: string
  preferredName: string
  pronunciation: string
  contactsConfirmed: boolean
  transcriptOrders: { date: string; to: string; type: string; status: string }[]
  cardLost: boolean
  contactsAdded: Contact[]
  permanentAddr: { line1: string; city: string } | null
  offCampusAddr: { line1: string; city: string } | null
}

const initial: State = {
  planned: ['18-341', '18-310', '21-260', '70-311', '05-391'],
  registered: spring2027.map(c => c.code),
  waitlist: spring2027Waitlist,
  paid: 0,
  aidNonTuition: true,
  aidKeepCredit: false,
  pronouns: 'she/her',
  preferredName: '',              // empty means use the legal first name
  pronunciation: 'dee-AH-nah kah-bah-YEH-roh',
  contactsConfirmed: false,
  transcriptOrders: [],
  cardLost: false,
  contactsAdded: [],
  permanentAddr: null,
  offCampusAddr: null,
}

const KEY = 'sio-redesign-demo'

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...initial, ...JSON.parse(raw) } : initial
  } catch {
    return initial
  }
}

type Ctx = State & { set: (patch: Partial<State>) => void; reset: () => void }
const StoreCtx = createContext<Ctx | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage unavailable */ }
  }, [state])
  const value: Ctx = {
    ...state,
    set: patch => setState(s => ({ ...s, ...patch })),
    reset: () => setState(initial),
  }
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

export const useStore = () => {
  const ctx = useContext(StoreCtx)
  if (!ctx) throw new Error('useStore needs StoreProvider')
  return ctx
}

export const findCourse = (key: string) => courseFromKey(key)
