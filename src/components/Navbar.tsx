import { NavLink } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { useCommunity } from '../context/CommunityContext'
import { CrewmateIcon } from './Icons'

export function Navbar() {
  const { openInviteModal } = useCommunity()

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-slate-400/15 bg-[#0A1020]/92 px-4 py-2.5 shadow-[0_8px_32px_rgba(2,6,23,0.65)] backdrop-blur-xl transition-all duration-500 sm:px-5"
      >
        {/* Brand */}
        <NavLink to="/" className="group flex items-center gap-3 focus:outline-none">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-purple-500/25 text-cyan-200 transition-transform duration-300 group-hover:scale-105">
            <CrewmateIcon className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="font-display flex items-center gap-2 text-base font-bold tracking-wide text-white sm:text-lg">
              AmigUs
              <span className="hidden rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-cyan-300 uppercase sm:inline-flex">
                Comunidad Privada
              </span>
            </span>
            <span className="block text-[11px] text-slate-400">
              Among Us · Luminara MC
            </span>
          </div>
        </NavLink>

        {/* CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openInviteModal()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110 sm:px-4 sm:text-sm"
          >
            <Lock className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Solicitar Acceso</span>
            <span className="sm:hidden">Acceso</span>
          </button>
        </div>
      </nav>
    </header>
  )
}
