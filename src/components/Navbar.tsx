import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Crown, Gamepad2, Home, Lock, Menu, Sparkles, X } from 'lucide-react'
import { useCommunity } from '../context/CommunityContext'
import { CrewmateIcon, LighthouseIcon } from './Icons'

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', icon: Home, end: true },
  { to: '/juegos', label: 'Pan y Circus', icon: Gamepad2, end: false },
  { to: '/luminara', label: 'Luminara MC', icon: LighthouseIcon, end: false },
  { to: '/fundadores', label: 'Alto Mando', icon: Crown, end: false },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { openInviteModal } = useCommunity()
  const { pathname } = useLocation()
  const isLuminara = pathname.startsWith('/luminara')

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <nav
        aria-label="Navegación principal"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 backdrop-blur-xl transition-all duration-500 sm:px-5 ${
          isLuminara
            ? 'border border-amber-300/20 bg-[#110E09]/92 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
            : 'border border-slate-400/15 bg-[#0A1020]/92 shadow-[0_8px_32px_rgba(2,6,23,0.65)]'
        }`}
      >
        {/* Brand */}
        <NavLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
              isLuminara
                ? 'border-amber-300/35 bg-gradient-to-br from-amber-400/20 to-yellow-600/20 text-amber-200'
                : 'border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-purple-500/25 text-cyan-200'
            }`}
          >
            {isLuminara ? (
              <LighthouseIcon className="h-5 w-5" />
            ) : (
              <CrewmateIcon className="h-5 w-5" />
            )}
          </div>
          <div className="leading-tight">
            <span className="font-display flex items-center gap-2 text-base font-bold tracking-wide text-white sm:text-lg">
              AmigUs
              <span
                className={`hidden rounded-full px-2 py-0.5 font-mono-tech text-[10px] font-semibold uppercase sm:inline-flex ${
                  isLuminara
                    ? 'border border-amber-300/30 bg-amber-400/10 text-amber-200'
                    : 'border border-cyan-400/25 bg-cyan-400/10 text-cyan-300'
                }`}
              >
                {isLuminara ? 'Luminara MC' : 'Comunidad Privada'}
              </span>
            </span>
            <span className="block text-[11px] text-slate-400">
              {isLuminara ? 'El Faro & La Luz' : 'El Tribunal · Chismesito · Pan y Circus'}
            </span>
          </div>
        </NavLink>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isLuminaraItem = item.to === '/luminara'
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `group flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? isLuminaraItem
                        ? 'border border-amber-300/35 bg-amber-400/15 text-amber-100 shadow-inner shadow-amber-400/10'
                        : 'border border-cyan-400/30 bg-cyan-400/15 text-white shadow-inner shadow-cyan-400/10'
                      : 'border border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <Icon
                  className={`h-4 w-4 transition-colors ${
                    isLuminaraItem ? 'text-amber-300' : 'text-slate-400 group-hover:text-cyan-300'
                  }`}
                />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </div>

        {/* CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openInviteModal()}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:px-4 sm:text-sm ${
              isLuminara
                ? 'bg-gradient-to-r from-amber-400 to-yellow-300 text-stone-950 shadow-lg shadow-amber-500/20 hover:brightness-110'
                : 'bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-slate-950 shadow-lg shadow-cyan-500/20 hover:brightness-110'
            }`}
          >
            <Lock className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Solicitar Acceso</span>
            <span className="sm:hidden">Acceso</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className={`mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden ${
            isLuminara ? 'glass-luminara' : 'glass-panel'
          }`}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-cyan-300" />
                    {item.label}
                  </span>
                  {item.to === '/luminara' && (
                    <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  )}
                </NavLink>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
