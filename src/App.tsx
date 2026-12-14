import type { ComponentType } from 'react'
import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import Shell from './components/Shell'
import { Page } from './components/ui'
import { StoreProvider } from './store'
import { CustomizeProvider } from './customize'
import Home from './pages/Home'
import * as A from './pages/Academics'
import * as S from './pages/Schedule'
import * as F from './pages/Finances'
import * as C from './pages/Campus'
import * as M from './pages/MyInfo'
import * as H from './pages/Help'
import Finals from './pages/Finals'
import Courses from './pages/Courses'
import * as X from './pages/More'
import { Support, MyClasses, ClassDetail } from './pages/StudentHub'

const routes: Record<string, ComponentType> = {
  '/help/support': Support,
  '/classes': MyClasses,
  '/classes/:code': ClassDetail,
  '/academics/grades': A.Grades,
  '/academics/enrollment': A.Enrollment,
  '/academics/verification': A.Verification,
  '/academics/transcripts': A.Transcripts,
  '/academics/graduation': A.Graduation,
  '/schedule': S.MySchedule,
  '/schedule/finals': Finals,
  '/schedule/courses': Courses,
  '/schedule/dates': X.Dates,
  '/academics/progress': X.Progress,
  '/help/forms': X.Forms,
  '/schedule/plan': S.Plan,
  '/schedule/registration': S.Registration,
  '/schedule/conflicts': S.Conflicts,
  '/schedule/waitlist': S.WaitlistHistory,
  '/schedule/dropped': S.Dropped,
  '/finances': F.Balance,
  '/finances/pay': F.Pay,
  '/finances/invoices': F.Invoices,
  '/finances/activity': F.Activity,
  '/finances/bank-accounts': F.BankAccounts,
  '/finances/bank-activity': F.BankActivity,
  '/finances/aid': F.Aid,
  '/finances/aid-permissions': F.AidPermissions,
  '/finances/loans': F.Loans,
  '/finances/1098-t': F.Form1098T,
  '/finances/earnings': F.Earnings,
  '/campus': C.CampusHome,
  '/campus/housing': C.Housing,
  '/campus/dining': C.Dining,
  '/campus/id-card': C.IdCard,
  '/campus/health-insurance': C.Insurance,
  '/me': M.Personal,
  '/me/pronunciation': M.Pronunciation,
  '/me/identity': M.Identity,
  '/me/family': M.Family,
  '/me/addresses': M.Addresses,
  '/me/ids': M.Ids,
  '/help/contacts': H.Contacts,
  '/documents': H.Documents,
  '/help/faq': H.Faq,
  '/help/feedback': H.Feedback,
  '/help/links': H.Links,
}

function NotFound() {
  return (
    <Page title="Page not found" intro="That address isn't part of SIO. Search with Ctrl K, or go back home.">
      <Link to="/">Go to home</Link>
    </Page>
  )
}

export default function App() {
  return (
    <StoreProvider>
    <CustomizeProvider>
      <HashRouter>
        <Shell>
          <Routes>
            <Route path="/" element={<Home />} />
            {Object.entries(routes).map(([path, C]) => <Route key={path} path={path} element={<C />} />)}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Shell>
      </HashRouter>
    </CustomizeProvider>
    </StoreProvider>
  )
}

