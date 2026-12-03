import { Snowflake } from 'lucide-react'

/**
 * Cambia esta constante a `false` (o elimina <ChristmasTouches /> de App.tsx / HomePage.tsx)
 * para quitar todos los toques navideños de forma inmediata después de las fiestas.
 */
export const CHRISTMAS_THEME_ENABLED = true

const SNOWFLAKES = [
  { left: '4%', size: 3, duration: '11s', delay: '0s', opacity: 0.45 },
  { left: '9%', size: 2, duration: '14s', delay: '2.5s', opacity: 0.3 },
  { left: '15%', size: 4, duration: '12s', delay: '1.2s', opacity: 0.5 },
  { left: '21%', size: 2, duration: '15s', delay: '4.1s', opacity: 0.35 },
  { left: '27%', size: 3, duration: '10.5s', delay: '0.8s', opacity: 0.45 },
  { left: '33%', size: 2, duration: '13.5s', delay: '3.2s', opacity: 0.3 },
  { left: '39%', size: 4, duration: '12.5s', delay: '5.5s', opacity: 0.45 },
  { left: '46%', size: 3, duration: '11.5s', delay: '1.9s', opacity: 0.4 },
  { left: '52%', size: 2, duration: '14.5s', delay: '6.0s', opacity: 0.3 },
  { left: '58%', size: 3, duration: '10.8s', delay: '2.2s', opacity: 0.45 },
  { left: '64%', size: 4, duration: '13s', delay: '0.4s', opacity: 0.5 },
  { left: '70%', size: 2, duration: '15.5s', delay: '4.8s', opacity: 0.35 },
  { left: '76%', size: 3, duration: '11.2s', delay: '1.5s', opacity: 0.4 },
  { left: '82%', size: 4, duration: '12.8s', delay: '3.7s', opacity: 0.45 },
  { left: '88%', size: 2, duration: '14.2s', delay: '0.9s', opacity: 0.3 },
  { left: '94%', size: 3, duration: '11.8s', delay: '5.1s', opacity: 0.45 },
]

const FAIRY_LIGHTS = [
  'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.9)]',
  'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]',
  'bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]',
  'bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]',
]

export function SnowfallOverlay() {
  if (!CHRISTMAS_THEME_ENABLED) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="animate-snowfall absolute -top-4 rounded-full bg-white"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
    </div>
  )
}

export function ChristmasLightsBar() {
  if (!CHRISTMAS_THEME_ENABLED) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-6 top-0 z-20 flex items-center justify-between overflow-hidden"
    >
      {Array.from({ length: 18 }).map((_, idx) => (
        <span
          key={idx}
          className={`h-1.5 w-1.5 rounded-full opacity-80 animate-twinkle ${
            FAIRY_LIGHTS[idx % FAIRY_LIGHTS.length]
          }`}
          style={{ animationDelay: `${(idx * 0.35).toFixed(2)}s` }}
        />
      ))}
    </div>
  )
}

export function ChristmasBadge() {
  if (!CHRISTMAS_THEME_ENABLED) return null

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/35 bg-gradient-to-r from-rose-500/15 via-emerald-500/10 to-amber-400/15 px-3 py-1 font-mono-tech text-[11px] font-semibold text-rose-200">
      <Snowflake className="h-3 w-3 text-cyan-200" />
      EDICIÓN NAVIDEÑA
    </span>
  )
}
