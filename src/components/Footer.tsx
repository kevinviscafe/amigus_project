import { Link, useLocation } from 'react-router-dom'
import { Lock, ShieldCheck } from 'lucide-react'
import { useCommunity } from '../context/CommunityContext'
import { LUMINARA_SERVER } from '../data/luminara'
import { CrewmateIcon, LighthouseIcon } from './Icons'

export function Footer() {
  const { openInviteModal } = useCommunity()
  const { pathname } = useLocation()
  const isLuminara = pathname.startsWith('/luminara')

  return (
    <footer
      className={`mt-20 border-t transition-colors ${
        isLuminara
          ? 'border-amber-300/15 bg-black/45'
          : 'border-white/10 bg-slate-950/60'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand summary */}
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                  isLuminara
                    ? 'border-amber-300/30 bg-amber-400/15 text-amber-200'
                    : 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300'
                }`}
              >
                {isLuminara ? (
                  <LighthouseIcon className="h-5 w-5" />
                ) : (
                  <CrewmateIcon className="h-5 w-5" />
                )}
              </span>
              <span className="font-display text-lg font-bold tracking-wide text-white">
                AmigUs
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Nacimos en un lobby de Among Us entre risas y sospechas; hoy somos una comunidad
              privada multigaming con humor propio, noches de Pan y Circus y nuestro mundo en
              Luminara MC.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-xs font-semibold tracking-widest text-slate-300 uppercase">
              Secciones de la Nave
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/" className="transition hover:text-cyan-300">
                  Inicio — Base Espacial
                </Link>
              </li>
              <li>
                <Link to="/juegos" className="transition hover:text-cyan-300">
                  Pan y Circus — Catálogo de Juegos
                </Link>
              </li>
              <li>
                <Link to="/luminara" className="transition hover:text-amber-300">
                  Luminara MC — Portal del Faro
                </Link>
              </li>
              <li>
                <Link to="/fundadores" className="transition hover:text-purple-300">
                  El Alto Mando — Concilio & Admins
                </Link>
              </li>
            </ul>
          </div>

          {/* Access & Luminara quick info */}
          <div className="flex flex-col justify-between gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                <ShieldCheck className="h-4 w-4" />
                <span>Discord Privado por Invitación</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Sin enlace público abierto. Pide tu pase directamente a un Monarca o Admin del
                Alto Mando.
              </p>
              <button
                type="button"
                onClick={() => openInviteModal()}
                className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
              >
                <Lock className="h-3.5 w-3.5" />
                Cómo solicitar acceso
              </button>
            </div>
            <p className="font-mono-tech text-xs text-slate-500">
              Luminara MC · <span className="text-amber-300/80">{LUMINARA_SERVER.ip}</span> ·
              Bedrock :{LUMINARA_SERVER.bedrockPort}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Comunidad AmigUs · El Tribunal, Chismesito & Pan y Circus.</p>
          <p className="font-mono-tech text-[11px] text-slate-500">
            LISTO PARA ZENTEXNODE · SURVIVAL CROSSPLAY
          </p>
        </div>
      </div>
    </footer>
  )
}
