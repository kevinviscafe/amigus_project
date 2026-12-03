import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check,
  ChefHat,
  Copy,
  Crown,
  Lock,
  MessageSquareHeart,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react'
import { useCommunity } from '../context/CommunityContext'
import { DiscordIcon, JesterHatIcon } from './Icons'

export function InviteModal() {
  const { isInviteModalOpen, highlightedFounderId, closeInviteModal, founders } = useCommunity()
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    if (!isInviteModalOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeInviteModal()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isInviteModalOpen, closeInviteModal])

  if (!isInviteModalOpen) return null

  const handleCopyTag = async (id: string, tag: string) => {
    try {
      await navigator.clipboard.writeText(tag)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000)
    } catch {
      // Fallback copy if clipboard API is unavailable
      const el = document.createElement('textarea')
      el.value = tag
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="invite-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={closeInviteModal}
      />

      {/* Dialog Panel */}
      <div className="glass-panel relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-cyan-400/25 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:p-8">
        <button
          type="button"
          onClick={closeInviteModal}
          aria-label="Cerrar ventana"
          className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* Header */}
        <div className="flex items-start gap-4 pr-10">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/35 bg-indigo-500/20 text-indigo-200 shadow-lg shadow-indigo-500/15">
            <DiscordIcon className="h-6 w-6" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/15 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-rose-200">
              <Lock className="h-3 w-3" />
              ACCESO PRIVADO · SOLO POR INVITACIÓN
            </span>
            <h2
              id="invite-modal-title"
              className="font-display mt-2 text-2xl font-bold text-white"
            >
              Solicitar Acceso al Discord de AmigUs
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-300">
              No tenemos enlace público abierto porque cuidamos el buen ambiente, el chismesito
              sano y la confianza entre amigos. Para entrar, solo necesitas el aval de un Monarca o
              Admin.
            </p>
          </div>
        </div>

        {/* 3 steps */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
            <span className="font-mono-tech text-xs font-bold text-cyan-300">PASO 01</span>
            <p className="mt-1 text-sm font-semibold text-white">Elige a un contacto</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Copia el usuario de Discord de cualquiera de nuestros 6 integrantes del Alto Mando.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
            <span className="font-mono-tech text-xs font-bold text-purple-300">PASO 02</span>
            <p className="mt-1 text-sm font-semibold text-white">Preséntate por MD</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Cuéntanos quién te recomendó, qué juegos te gustan o si vienes a explorar Luminara MC.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
            <span className="font-mono-tech text-xs font-bold text-amber-300">PASO 03</span>
            <p className="mt-1 text-sm font-semibold text-white">Recibe tu pase</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              El Alto Mando te enviará tu invitación personal directa para abordar la nave.
            </p>
          </div>
        </div>

        {/* Direct contacts list */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display flex items-center gap-2 text-sm font-semibold text-white">
              <Users className="h-4 w-4 text-cyan-300" />
              Contactos del Alto Mando (clic para copiar tag)
            </h3>
            <span className="font-mono-tech text-[11px] text-slate-400">6 admins disponibles</span>
          </div>

          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {founders.map((founder) => {
              const isHighlighted = highlightedFounderId === founder.id
              const isCopied = copiedId === founder.id
              return (
                <button
                  key={founder.id}
                  type="button"
                  onClick={() => handleCopyTag(founder.id, founder.discordTag)}
                  className={`group flex cursor-pointer items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition ${
                    isHighlighted
                      ? 'border-cyan-400/60 bg-cyan-500/15 shadow-lg shadow-cyan-500/10'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.07]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                        founder.tier === 'monarca'
                          ? 'border-amber-300/35 bg-gradient-to-br from-amber-400/20 to-purple-500/25 text-amber-200'
                          : founder.tier === 'masterchef'
                            ? 'border-amber-400/35 bg-amber-500/20 text-amber-300'
                            : 'border-cyan-400/35 bg-gradient-to-br from-cyan-400/20 to-pink-500/25 text-cyan-200'
                      }`}
                    >
                      {founder.tier === 'monarca' && <Crown className="h-4 w-4" />}
                      {founder.tier === 'masterchef' && <ChefHat className="h-4 w-4" />}
                      {founder.tier === 'bufon' && <JesterHatIcon className="h-4 w-4" />}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">{founder.name}</p>
                      <p className="font-mono-tech truncate text-xs text-cyan-300/90">
                        {founder.discordTag}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`ml-2 inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                      isCopied
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-white/5 text-slate-300 group-hover:bg-white/10 group-hover:text-white'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copiar
                      </>
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Footer note & link */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5 text-xs text-emerald-100/90">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
            <span>
              Regla de oro de la nave: respeto mutuo, cero toxicidad y muchas ganas de pasarla bien
              en El Tribunal y Luminara MC.
            </span>
          </div>
          <Link
            to="/fundadores"
            onClick={closeInviteModal}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/20 bg-slate-950/60 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-900"
          >
            <MessageSquareHeart className="h-3.5 w-3.5 text-purple-300" />
            Ver fichas del Alto Mando
          </Link>
        </div>
      </div>
    </div>
  )
}
