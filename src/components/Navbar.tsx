import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Gift, Home, Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '../data/navigation'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const visibleItems = NAV_ITEMS.filter((item) => item.visible)

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl border border-slate-400/15 bg-[#0A1020]/92 px-3.5 py-2.5 shadow-[0_8px_32px_rgba(2,6,23,0.65)] backdrop-blur-xl transition-all duration-500 sm:px-5"
      >
        {/* Brand */}
        <NavLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex min-w-0 items-center gap-2.5 focus:outline-none sm:gap-3"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-cyan-400/30 bg-slate-950 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
            <img
              src="/images/logo-amigus.jpg"
              alt="Logo de AmigUs"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <span className="font-display flex items-center gap-2 text-base font-bold tracking-wide text-white sm:text-lg">
              AmigUs
            </span>
            <span className="hidden truncate text-[11px] text-slate-400 sm:block">
              Comunidad de Discord
            </span>
          </div>
        </NavLink>

        {/* Desktop nav links */}
        {visibleItems.length > 1 && (
          <div className="hidden items-center gap-1 md:flex">
            {visibleItems.map((item) => {
              const isGift = item.to === '/intercambio'
              const Icon = isGift ? Gift : Home
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `group flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${isActive
                      ? isGift
                        ? 'border border-amber-300/35 bg-amber-400/15 text-amber-100 shadow-inner shadow-amber-400/10'
                        : 'border border-cyan-400/30 bg-cyan-400/15 text-white shadow-inner shadow-cyan-400/10'
                      : 'border border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <Icon
                    className={`h-4 w-4 transition-colors ${isGift ? 'text-amber-300' : 'text-slate-400 group-hover:text-cyan-300'
                      }`}
                  />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </div>
        )}

        {/* Mobile menu toggle */}
        {visibleItems.length > 1 && (
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        )}
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && visibleItems.length > 1 && (
        <div className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-2.5 md:hidden">
          <div className="flex flex-col gap-1">
            {visibleItems.map((item) => {
              const isGift = item.to === '/intercambio'
              const Icon = isGift ? Gift : Home
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${isActive
                      ? 'bg-white/10 text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <Icon className={`h-4 w-4 ${isGift ? 'text-amber-300' : 'text-cyan-300'}`} />
                  {item.label}
                </NavLink>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
