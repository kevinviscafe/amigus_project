import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CommunityProvider } from './context/CommunityContext'
import { SpaceBackdrop } from './components/SpaceBackdrop'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { InviteModal } from './components/InviteModal'
import { HomePage } from './pages/HomePage'
import { GamesPage } from './pages/GamesPage'
import { LuminaraPage } from './pages/LuminaraPage'
import { FoundersPage } from './pages/FoundersPage'

const ROUTE_TITLES: Record<string, string> = {
  '/': 'AmigUs | Comunidad Multigaming & Luminara MC',
  '/juegos': 'Pan y Circus · Juegos | AmigUs',
  '/luminara': 'Luminara MC · El Faro y La Luz | AmigUs',
  '/fundadores': 'El Alto Mando · Concilio | AmigUs',
}

function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    document.title = ROUTE_TITLES[pathname] ?? ROUTE_TITLES['/']
  }, [pathname])

  return null
}

function AppShell() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <RouteEffects />
      <SpaceBackdrop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/juegos" element={<GamesPage />} />
          <Route path="/luminara" element={<LuminaraPage />} />
          <Route path="/fundadores" element={<FoundersPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <InviteModal />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CommunityProvider>
        <AppShell />
      </CommunityProvider>
    </BrowserRouter>
  )
}
