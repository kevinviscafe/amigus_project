import { useState } from 'react'
import {
  Check,
  ChefHat,
  Copy,
  Crown,
  Edit3,
  MessageSquarePlus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import { useCommunity } from '../context/CommunityContext'
import type { Founder, FounderTier } from '../data/founders'
import { SmartImage } from '../components/SmartImage'
import { DiscordIcon, JesterHatIcon } from '../components/Icons'

const TIER_STYLES: Record<
  FounderTier,
  {
    cardBorder: string
    badgeBg: string
    topBar: string
    glow: string
    label: string
  }
> = {
  monarca: {
    cardBorder: 'border-amber-300/25 hover:border-purple-400/50',
    badgeBg:
      'border-amber-300/40 bg-gradient-to-r from-amber-400/20 via-yellow-300/15 to-purple-500/25 text-amber-100',
    topBar: 'from-amber-400 via-yellow-300 to-purple-500',
    glow: 'from-amber-400/20 via-purple-500/15 to-transparent',
    label: 'Corona Real · Dorado-Púrpura',
  },
  masterchef: {
    cardBorder: 'border-amber-400/30 hover:border-orange-400/55',
    badgeBg:
      'border-amber-400/40 bg-gradient-to-r from-amber-400/20 via-orange-400/20 to-yellow-500/20 text-amber-100',
    topBar: 'from-amber-300 via-amber-500 to-orange-500',
    glow: 'from-amber-400/20 via-orange-500/15 to-transparent',
    label: 'Fogón Real · Ámbar-Miel',
  },
  bufon: {
    cardBorder: 'border-cyan-400/30 hover:border-fuchsia-400/55',
    badgeBg:
      'border-cyan-400/40 bg-gradient-to-r from-cyan-400/20 via-fuchsia-500/20 to-pink-500/25 text-cyan-100',
    topBar: 'from-cyan-400 via-fuchsia-400 to-pink-500',
    glow: 'from-cyan-400/20 via-fuchsia-500/15 to-transparent',
    label: 'Corte del Caos · Cian-Magenta',
  },
}

function RoleIcon({ tier, className = 'h-4 w-4' }: { tier: FounderTier; className?: string }) {
  if (tier === 'monarca') return <Crown className={`${className} text-amber-300`} />
  if (tier === 'masterchef') return <ChefHat className={`${className} text-amber-300`} />
  return <JesterHatIcon className={`${className} text-cyan-300`} />
}

function FounderCard({ founder }: { founder: Founder }) {
  const { updateFounderTag, openInviteModal } = useCommunity()
  const [isEditing, setIsEditing] = useState(false)
  const [draftTag, setDraftTag] = useState(founder.discordTag)
  const [copied, setCopied] = useState(false)

  const theme = TIER_STYLES[founder.tier]

  const handleSave = () => {
    updateFounderTag(founder.id, draftTag)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setDraftTag(founder.discordTag)
    setIsEditing(false)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(founder.discordTag)
    } catch {
      const el = document.createElement('textarea')
      el.value = founder.discordTag
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <article
      className={`glass-panel group relative flex flex-col overflow-hidden rounded-3xl border transition duration-300 hover:-translate-y-1 ${theme.cardBorder}`}
    >
      {/* Top gradient identity bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${theme.topBar}`} />

      {/* Subtle corner glow */}
      <div
        className={`pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-gradient-to-br blur-2xl ${theme.glow}`}
      />

      <div className="relative z-10 flex flex-1 flex-col p-6">
        {/* Crewmate dossier header */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech rounded-lg border border-white/10 bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-slate-300">
            ID // {founder.code}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-emerald-300/90">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            INVITADOR OFICIAL
          </span>
        </div>

        {/* Avatar + Name + Role Badge */}
        <div className="mt-5 flex items-center gap-4">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/15 shadow-xl">
            <SmartImage
              src={founder.avatar}
              alt={`${founder.name} — ${founder.role}`}
              variant="founder"
              founderTier={founder.tier}
              initials={founder.initials}
              accentFrom={founder.accentFrom}
              accentTo={founder.accentTo}
              showPathHint={false}
              className="h-full w-full"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-display truncate text-2xl font-bold text-white">{founder.name}</h2>

            <div
              className={`mt-2 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold shadow-sm ${theme.badgeBg}`}
            >
              <RoleIcon tier={founder.tier} className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{founder.role}</span>
            </div>

            <p className="mt-2 text-xs text-slate-400">{founder.specialty}</p>
          </div>
        </div>

        {/* Quote */}
        <blockquote className="mt-5 flex-1 rounded-2xl border border-white/10 bg-slate-950/55 p-4 text-sm leading-relaxed text-slate-200 italic">
          “{founder.quote}”
        </blockquote>

        {/* Editable Discord Tag Box */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              <DiscordIcon className="h-3.5 w-3.5 text-indigo-300" />
              Tag de Discord
            </span>

            {!isEditing && (
              <button
                type="button"
                onClick={() => {
                  setDraftTag(founder.discordTag)
                  setIsEditing(true)
                }}
                aria-label={`Editar tag de Discord de ${founder.name}`}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <Edit3 className="h-3 w-3" />
                Editar
              </button>
            )}
          </div>

          {isEditing ? (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSave()
              }}
              className="mt-2 flex items-center gap-2"
            >
              <input
                type="text"
                value={draftTag}
                onChange={(e) => setDraftTag(e.target.value)}
                placeholder="@usuario_discord"
                autoFocus
                aria-label={`Nuevo tag de Discord para ${founder.name}`}
                className="font-mono-tech min-w-0 flex-1 rounded-xl border border-cyan-400/50 bg-slate-950 px-3 py-1.5 text-sm text-white focus:ring-2 focus:ring-cyan-400/30 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Guardar tag"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-emerald-400 text-slate-950 transition hover:brightness-110"
              >
                <Check className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleCancel}
                aria-label="Cancelar edición"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="font-mono-tech truncate text-sm font-semibold text-cyan-200">
                {founder.discordTag}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  copied
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-white/5 text-slate-200 hover:bg-white/15 hover:text-white'
                }`}
              >
                {copied ? (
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
              </button>
            </div>
          )}
        </div>

        {/* Request invite action */}
        <button
          type="button"
          onClick={() => openInviteModal(founder.id)}
          className="mt-3.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/35 hover:bg-cyan-400/10 hover:text-white"
        >
          <MessageSquarePlus className="h-3.5 w-3.5 text-cyan-300" />
          Pedir invitación a {founder.name}
        </button>
      </div>
    </article>
  )
}

export function FoundersPage() {
  const { founders, resetFounderTags, hasCustomTags } = useCommunity()

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-8 sm:px-6 sm:pt-12">
      {/* Header */}
      <section className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-10">
        <div className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full bg-amber-400/12 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 -bottom-20 h-64 w-64 rounded-full bg-purple-500/15 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-gradient-to-r from-amber-400/15 to-purple-500/20 px-3.5 py-1 font-mono-tech text-xs font-semibold text-amber-100">
              <Crown className="h-3.5 w-3.5 text-amber-300" />
              CONCILIO DE AMIGUS · EXPEDIENTES DE TRIPULACIÓN
            </span>

            <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              El Alto Mando{' '}
              <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-purple-400 bg-clip-text text-transparent">
                &amp; Concilio
              </span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Conoce a los 6 administradores principales que guían la nave, mantienen el orden en{' '}
              <span className="text-white">El Tribunal</span>, encienden los fogones del banquete y
              desatan el humor de la corte. Escríbele por Discord a cualquiera de ellos para pedir
              tu invitación privada.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {hasCustomTags && (
              <button
                type="button"
                onClick={resetFounderTags}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-amber-300/30 bg-amber-400/10 px-3.5 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-400/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restaurar tags por defecto
              </button>
            )}
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2 text-xs text-slate-300">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              <span>4 Monarcas · 2 Admins de la Corte</span>
            </div>
          </div>
        </div>

        {/* Role Legend */}
        <div className="relative z-10 mt-7 flex flex-wrap gap-2.5 border-t border-white/10 pt-5 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-gradient-to-r from-amber-400/15 to-purple-500/20 px-3 py-1 font-medium text-amber-100">
            <Crown className="h-3.5 w-3.5 text-amber-300" />
            Monarcas (Dorado-Púrpura)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 font-medium text-amber-100">
            <ChefHat className="h-3.5 w-3.5 text-amber-300" />
            Lord MasterChef (Ámbar-Miel)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-gradient-to-r from-cyan-500/15 to-pink-500/20 px-3 py-1 font-medium text-cyan-100">
            <JesterHatIcon className="h-3.5 w-3.5 text-cyan-300" />
            El Bufón (Cian-Magenta)
          </span>
        </div>
      </section>

      {/* 6 Founders Cards */}
      <section className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {founders.map((founder) => (
          <FounderCard key={founder.id} founder={founder} />
        ))}
      </section>

      {/* Admin Tip for permanent Discord tags */}
      <section className="mt-12">
        <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-5 text-xs leading-relaxed text-slate-400 sm:flex sm:items-center sm:justify-between sm:gap-4">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
            <p>
              <strong className="text-slate-200">Tip para administradores:</strong> Puedes editar
              cualquier tag en vivo desde cada tarjeta (se guarda en tu navegador y se sincroniza
              con el modal de acceso). Para dejarlos permanentes en producción para todos, edita{' '}
              <code className="font-mono-tech text-cyan-300">src/data/founders.ts</code> antes de
              subir a GitHub.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
