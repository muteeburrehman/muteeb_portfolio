import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { AdPageFooter, AdPageHeader } from './components/AdPageChrome'
import { AgentLauncher } from './components/AgentLauncher'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { PageErrorBoundary } from './components/PageErrorBoundary'
import { SERVICES } from './data/services'
import { applyHead } from './lib/head'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { DataDeletionPage } from './pages/DataDeletionPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { ServicePage } from './pages/ServicePage'
import { TaxDemoPage } from './pages/TaxDemoPage'
import { TaxIntakePage } from './pages/TaxIntakePage'

const ConsultationPage = lazy(() =>
  import('./pages/ConsultationPage').then((m) => ({ default: m.ConsultationPage })),
)
const CancelBookingPage = lazy(() =>
  import('./pages/CancelBookingPage').then((m) => ({ default: m.CancelBookingPage })),
)
// Loaded on demand: the admin pages bring their own stylesheets.
const AdminLoginPage = lazy(() => import('./admin').then((m) => ({ default: m.AdminLoginPage })))
const AdminDashboardPage = lazy(() =>
  import('./admin').then((m) => ({ default: m.AdminDashboardPage })),
)

/** Ad landing pages get a short header and footer. */
const AD_PAGES = ['/tax-intake', '/tax-demo']

function SiteLayout() {
  const { pathname } = useLocation()
  const isAdPage = AD_PAGES.includes(pathname.replace(/\/$/, ''))
  return (
    <div className="site">
      <a href="#main" className="skip">Skip to main content</a>
      {isAdPage ? <AdPageHeader /> : <Navbar />}
      <main id="main" tabIndex={-1}>
        <PageErrorBoundary key={pathname}>
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </PageErrorBoundary>
      </main>
      {isAdPage ? <AdPageFooter /> : <Footer />}
      <AgentLauncher />
    </div>
  )
}

function AdminLayout() {
  return (
    <main className="site-main site-main--admin">
      <Suspense fallback={null}>
        <Outlet />
      </Suspense>
    </main>
  )
}

function App() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  useEffect(() => applyHead(pathname), [pathname])

  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ConsultationPage kind="contact" />} />
        <Route path="/book" element={<ConsultationPage kind="book" />} />
        <Route path="/book/cancel" element={<CancelBookingPage />} />
        <Route path="/tax-intake" element={<TaxIntakePage />} />
        <Route path="/tax-demo" element={<TaxDemoPage />} />
        <Route path="/case-study/pitprize" element={<CaseStudyPage id="pitprize" />} />
        <Route path="/case-study/marblesemen" element={<CaseStudyPage id="marblesemen" />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/data-deletion" element={<DataDeletionPage />} />
        {SERVICES.map((service) => (
          <Route key={service.path} path={service.path} element={<ServicePage service={service} />} />
        ))}
        <Route path="/agency-solutions" element={<Navigate to="/cjis-booking" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route element={<AdminLayout />}>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
      </Route>
    </Routes>
  )
}

export default App
