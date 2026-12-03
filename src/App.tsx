import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CommunityProvider } from './context/CommunityContext'
import { SpaceBackdrop } from './components/SpaceBackdrop'
import { SnowfallOverlay } from './components/ChristmasTouches'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { InviteModal } from './components/InviteModal'
import { HomePage } from './pages/HomePage'

const PAGE_TITLE = 'AmigUs | Comunidad Multigaming & Luminara MC'

function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    document.title = PAGE_TITLE
  }, [pathname])

  return null
}

function AppShell() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <RouteEffects />
      <SpaceBackdrop />
      <SnowfallOverlay />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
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
