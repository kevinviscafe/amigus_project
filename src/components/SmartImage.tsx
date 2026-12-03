import { useState } from 'react'
import {
  Camera,
  ChefHat,
  Crown,
  Gamepad2,
  Mic,
  Sparkles,
  Tv,
  Blocks,
} from 'lucide-react'
import { CrewmateIcon, JesterHatIcon, LighthouseIcon } from './Icons'

type ImageVariant = 'logo' | 'founder' | 'luminara' | 'game'

interface SmartImageProps {
  src: string
  alt: string
  className?: string
  variant: ImageVariant
  label?: string
  initials?: string
  accentFrom?: string
  accentTo?: string
  founderTier?: 'monarca' | 'masterchef' | 'bufon'
  gameId?: string
  luminaraId?: string
  showPathHint?: boolean
}

export function SmartImage({
  src,
  alt,
  className = '',
  variant,
  label,
  initials,
  accentFrom = '#38BDF8',
  accentTo = '#A855F7',
  founderTier,
  gameId,
  luminaraId,
  showPathHint = true,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  if (!hasError) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        {!isLoaded && (
          <div className="absolute inset-0 animate-pulse bg-slate-900/80" />
        )}
        <img
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    )
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden select-none ${className}`}
      role="img"
      aria-label={alt}
    >
      {variant === 'logo' && (
        <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#131C38] to-[#1D123A] p-6">
          {/* Decorative orbital rings */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.28),transparent_55%),radial-gradient(circle_at_75%_75%,rgba(168,85,247,0.26),transparent_55%)]" />
          <div className="pointer-events-none absolute h-56 w-56 rounded-full border border-cyan-400/20" />
          <div className="pointer-events-none absolute h-72 w-72 rounded-full border border-dashed border-violet-400/15" />

          {/* Lobby crewmate trio */}
          <div className="relative z-10 flex items-end gap-3">
            <div className="flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl border border-rose-400/30 bg-rose-500/15 text-rose-300 shadow-lg shadow-rose-500/10">
              <CrewmateIcon className="h-10 w-10" />
            </div>
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-cyan-300/40 bg-gradient-to-br from-cyan-500/25 via-indigo-500/25 to-purple-500/25 text-cyan-200 shadow-2xl shadow-cyan-500/20">
              <CrewmateIcon className="h-14 w-14" />
            </div>
            <div className="flex h-16 w-16 rotate-6 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-500/15 text-amber-300 shadow-lg shadow-amber-500/10">
              <CrewmateIcon className="h-10 w-10" />
            </div>
          </div>

          <div className="relative z-10 mt-5 text-center">
            <p className="font-display text-xl font-bold tracking-wider text-white">
              LOBBY AMIGUS
            </p>
            <p className="mt-1 text-xs text-slate-300/80">
              Espacio para nuestra foto clásica en Among Us
            </p>
          </div>

          {showPathHint && (
            <span className="relative z-10 mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/70 px-3 py-1 font-mono-tech text-[11px] text-cyan-300/90">
              <Camera className="h-3 w-3" />
              {src}
            </span>
          )}
        </div>
      )}

      {variant === 'founder' && (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden"
          style={{
            background: `radial-gradient(circle at 30% 20%, ${accentFrom}38, transparent 60%), radial-gradient(circle at 80% 85%, ${accentTo}35, transparent 60%), linear-gradient(145deg, #0D1324 0%, #090D18 100%)`,
          }}
        >
          <div className="pointer-events-none absolute inset-0 bg-space-grid opacity-50" />
          <div
            className="relative z-10 flex h-full w-full items-center justify-center rounded-2xl"
            style={{
              background: `linear-gradient(135deg, ${accentFrom}2A 0%, ${accentTo}35 100%)`,
            }}
          >
            <span className="font-display text-3xl font-bold tracking-wider text-white drop-shadow">
              {initials || 'AM'}
            </span>
            <div className="absolute right-1.5 bottom-1.5 flex h-7 w-7 items-center justify-center rounded-lg border border-white/20 bg-slate-950/90 text-white shadow-lg">
              {founderTier === 'monarca' && <Crown className="h-3.5 w-3.5 text-amber-300" />}
              {founderTier === 'masterchef' && <ChefHat className="h-3.5 w-3.5 text-amber-400" />}
              {founderTier === 'bufon' && <JesterHatIcon className="h-3.5 w-3.5 text-cyan-300" />}
            </div>
          </div>

          {showPathHint && (
            <span className="absolute bottom-2.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-slate-950/75 px-2.5 py-0.5 font-mono-tech text-[10px] text-slate-300/80">
              {src.replace('/images/', '')}
            </span>
          )}
        </div>
      )}

      {variant === 'luminara' && (
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#17130B] via-[#110E08] to-[#080705] p-6">
          {/* Beacon beam */}
          <div className="pointer-events-none absolute -top-12 left-1/2 h-64 w-44 -translate-x-1/2 bg-gradient-to-b from-amber-300/35 via-amber-400/12 to-transparent blur-2xl" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-amber-500/15 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-luminara-grid opacity-70" />

          {/* Stylized horizon blocks */}
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 flex items-end justify-center gap-1 opacity-25">
            <div className="h-8 w-10 bg-amber-200/30" />
            <div className="h-14 w-12 bg-amber-300/25" />
            <div className="h-24 w-10 bg-amber-200/35" />
            <div className="h-12 w-14 bg-amber-300/20" />
            <div className="h-16 w-10 bg-amber-200/30" />
            <div className="h-9 w-12 bg-amber-300/25" />
          </div>

          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/35 bg-amber-400/10 text-amber-200 shadow-lg shadow-amber-500/15">
            {luminaraId === 'faro' ? (
              <LighthouseIcon className="h-8 w-8" />
            ) : (
              <Sparkles className="h-7 w-7" />
            )}
          </div>
          <p className="relative z-10 mt-3 font-lore text-sm font-semibold tracking-wider text-amber-100">
            {label || alt}
          </p>
          {showPathHint && (
            <span className="relative z-10 mt-2 inline-flex items-center gap-1.5 rounded-full border border-amber-300/20 bg-black/55 px-2.5 py-0.5 font-mono-tech text-[10px] text-amber-200/80">
              <Camera className="h-3 w-3" />
              {src}
            </span>
          )}
        </div>
      )}

      {variant === 'game' && (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-5"
          style={{
            background: `radial-gradient(circle at 25% 25%, ${accentFrom}35, transparent 58%), radial-gradient(circle at 80% 80%, ${accentTo}2D, transparent 58%), linear-gradient(135deg, #0D1426 0%, #090E1B 100%)`,
          }}
        >
          <div className="pointer-events-none absolute inset-0 bg-space-grid opacity-45" />
          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-slate-950/65 text-white shadow-xl">
            {gameId === 'among-us' && <CrewmateIcon className="h-8 w-8 text-rose-300" />}
            {gameId === 'minecraft-luminara' && (
              <LighthouseIcon className="h-8 w-8 text-amber-300" />
            )}
            {gameId === 'roblox' && <Blocks className="h-7 w-7 text-cyan-300" />}
            {gameId === 'party-games' && <Gamepad2 className="h-7 w-7 text-violet-300" />}
            {gameId === 'cine-karaoke' && <Tv className="h-7 w-7 text-emerald-300" />}
            {!gameId && <Mic className="h-7 w-7 text-cyan-300" />}
          </div>
          <p className="relative z-10 mt-3 font-display text-sm font-semibold tracking-wide text-white/95">
            {label || alt}
          </p>
          {showPathHint && (
            <span className="relative z-10 mt-1.5 rounded-full border border-white/10 bg-slate-950/70 px-2.5 py-0.5 font-mono-tech text-[10px] text-slate-300/80">
              {src}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
