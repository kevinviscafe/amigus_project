import { useLocation } from 'react-router-dom'

const STARS = [
  { top: '6%', left: '12%', size: 2, delay: '0s' },
  { top: '14%', left: '34%', size: 3, delay: '1.1s' },
  { top: '9%', left: '68%', size: 2, delay: '2.4s' },
  { top: '18%', left: '88%', size: 3, delay: '0.6s' },
  { top: '28%', left: '19%', size: 2, delay: '3.2s' },
  { top: '32%', left: '52%', size: 2, delay: '1.7s' },
  { top: '40%', left: '78%', size: 3, delay: '2.9s' },
  { top: '48%', left: '8%', size: 2, delay: '0.9s' },
  { top: '57%', left: '29%', size: 2, delay: '3.6s' },
  { top: '63%', left: '64%', size: 3, delay: '1.3s' },
  { top: '71%', left: '91%', size: 2, delay: '2.1s' },
  { top: '80%', left: '16%', size: 3, delay: '0.4s' },
  { top: '86%', left: '44%', size: 2, delay: '2.8s' },
  { top: '92%', left: '74%', size: 2, delay: '1.5s' },
]

export function SpaceBackdrop() {
  const { pathname } = useLocation()
  const isLuminara = pathname.startsWith('/luminara')

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-colors duration-700 ${
        isLuminara ? 'bg-[#080705]' : 'bg-[#070B14]'
      }`}
    >
      {isLuminara ? (
        <>
          {/* Luminara MC: Golden Beacon Ray + Warm Sanctuary */}
          <div className="bg-luminara-grid absolute inset-0 opacity-60" />
          <div className="animate-beacon-pulse absolute -top-32 left-1/2 h-[540px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(250,204,21,0.22),rgba(217,119,6,0.08)_45%,transparent_72%)] blur-2xl" />
          <div className="absolute top-0 left-1/2 h-[420px] w-[2px] -translate-x-1/2 bg-gradient-to-b from-amber-100/45 via-amber-300/15 to-transparent" />
          <div className="absolute right-[-10%] bottom-[-12%] h-[420px] w-[420px] rounded-full bg-amber-500/10 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-8%] h-[360px] w-[360px] rounded-full bg-yellow-200/5 blur-3xl" />

          {/* Floating lantern embers */}
          {STARS.slice(0, 8).map((ember, idx) => (
            <span
              key={idx}
              className="animate-ember absolute rounded-full bg-amber-300/80 shadow-[0_0_10px_rgba(251,191,36,0.9)]"
              style={{
                top: ember.top,
                left: ember.left,
                width: `${ember.size + 1}px`,
                height: `${ember.size + 1}px`,
                animationDelay: ember.delay,
              }}
            />
          ))}
        </>
      ) : (
        <>
          {/* AmigUs Cosmic Station Backdrop */}
          <div className="bg-space-grid absolute inset-0 opacity-65" />
          <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-cyan-500/12 blur-[120px]" />
          <div className="absolute top-1/4 right-[-8%] h-[460px] w-[460px] rounded-full bg-purple-600/14 blur-[120px]" />
          <div className="absolute bottom-[-12%] left-[-8%] h-[420px] w-[420px] rounded-full bg-rose-500/10 blur-[120px]" />

          {/* Twinkling Starfield */}
          {STARS.map((star, idx) => (
            <span
              key={idx}
              className="animate-twinkle absolute rounded-full bg-slate-100"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
              }}
            />
          ))}
        </>
      )}
    </div>
  )
}
