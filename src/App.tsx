import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CommunityProvider } from './context/CommunityContext'
import { SpaceBackdrop } from './components/SpaceBackdrop'
import { SnowfallOverlay } from './components/ChristmasTouches'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { IntercambioPage } from './pages/IntercambioPage'
import { IntercambioTicketPage } from './pages/IntercambioTicketPage'

const ROUTE_TITLES: Record<string, string> = {
  '/': 'AmigUs | Comunidad Multigaming & Luminara MC',
  '/intercambio': 'Juego del Ángel · Intercambio de Regalos | AmigUs',
}

function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    if (pathname.startsWith('/intercambio/')) {
      document.title = 'Tu Boleto Secreto · Juego del Ángel | AmigUs'
    } else {
      document.title = ROUTE_TITLES[pathname] ?? ROUTE_TITLES['/']
    }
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
          <Route path="/intercambio" element={<IntercambioPage />} />
          <Route path="/intercambio/:token" element={<IntercambioTicketPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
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
