import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Calendar,
  Flame,
  Gamepad2,
  Lock,
  Mic,
  Sparkles,
  Users,
} from 'lucide-react'
import {
  GAME_CATEGORIES,
  GAMES_CATALOG,
  type GameCategory,
  type GameEntry,
} from '../data/games'
import { useCommunity } from '../context/CommunityContext'
import { SmartImage } from '../components/SmartImage'

const ACCENT_MAP: Record<
  GameEntry['accent'],
  {
    from: string
    to: string
    badge: string
    borderHover: string
  }
> = {
  rose: {
    from: '#F43F5E',
    to: '#A855F7',
    badge: 'border-rose-400/35 bg-rose-500/15 text-rose-200',
    borderHover: 'hover:border-rose-400/45',
  },
  gold: {
    from: '#F59E0B',
    to: '#FEF08A',
    badge: 'border-amber-300/35 bg-amber-400/15 text-amber-200',
    borderHover: 'hover:border-amber-300/45',
  },
  cyan: {
    from: '#22D3EE',
    to: '#3B82F6',
    badge: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
    borderHover: 'hover:border-cyan-400/45',
  },
  violet: {
    from: '#A855F7',
    to: '#EC4899',
    badge: 'border-purple-400/35 bg-purple-500/15 text-purple-200',
    borderHover: 'hover:border-purple-400/45',
  },
  emerald: {
    from: '#10B981',
    to: '#06B6D4',
    badge: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
    borderHover: 'hover:border-emerald-400/45',
  },
}

export function GamesPage() {
  const [selectedCategory, setSelectedCategory] = useState<GameCategory>('Todos')
  const { openInviteModal } = useCommunity()

  const filteredGames =
    selectedCategory === 'Todos'
      ? GAMES_CATALOG
      : GAMES_CATALOG.filter((game) => game.categories.includes(selectedCategory))

  const getCategoryCount = (cat: GameCategory) =>
    cat === 'Todos'
      ? GAMES_CATALOG.length
      : GAMES_CATALOG.filter((g) => g.categories.includes(cat)).length

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-8 sm:px-6 sm:pt-12">
      {/* Header */}
      <section className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-10">
        <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-rose-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/4 h-56 w-56 rounded-full bg-cyan-500/12 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/15 px-3.5 py-1 font-mono-tech text-xs font-semibold text-rose-200">
              <Flame className="h-3.5 w-3.5" />
              CATÁLOGO OFICIAL · PAN Y CIRCUS
            </span>
            <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Nuestros Juegos &amp; Noches de{' '}
              <span className="bg-gradient-to-r from-rose-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                Pan y Circus
              </span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Desde salas de <strong className="text-white">Among Us con Chat de Proximidad</strong>{' '}
              y supervivencia en <strong className="text-amber-200">Luminara MC</strong>, hasta
              maratones de party games, cine, karaoke y las sesiones más caóticas del Discord.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3">
              <p className="font-mono-tech text-[11px] text-slate-400">ACTIVIDADES PRINCIPALES</p>
              <p className="font-display text-2xl font-bold text-white">
                {GAMES_CATALOG.length}{' '}
                <span className="text-sm font-normal text-cyan-300">fijos en rotación</span>
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="relative z-10 mt-8 flex flex-wrap items-center gap-2 border-t border-white/10 pt-6"
          role="tablist"
          aria-label="Filtrar juegos por categoría"
        >
          {GAME_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category
            const count = getCategoryCount(category)
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                    : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono-tech text-[11px] ${
                    isActive ? 'bg-slate-950/20 text-slate-950' : 'bg-white/10 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Cards Grid */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        {filteredGames.map((game) => {
          const style = ACCENT_MAP[game.accent]
          const isAmongUs = game.id === 'among-us'
          return (
            <article
              key={game.id}
              className={`glass-panel group flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 ${style.borderHover} ${
                isAmongUs && selectedCategory === 'Todos' ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
              }`}
            >
              {/* Artwork */}
              <div
                className={`relative overflow-hidden ${
                  isAmongUs && selectedCategory === 'Todos'
                    ? 'min-h-[240px] lg:col-span-5'
                    : 'h-52'
                }`}
              >
                <SmartImage
                  src={game.image}
                  alt={game.title}
                  variant="game"
                  gameId={game.id}
                  label={game.title}
                  accentFrom={style.from}
                  accentTo={style.to}
                  className="h-full w-full transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-tech text-[11px] font-semibold backdrop-blur-md ${style.badge}`}
                  >
                    {isAmongUs ? <Mic className="h-3 w-3" /> : <Sparkles className="h-3 w-3" />}
                    {game.badge}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div
                className={`flex flex-1 flex-col justify-between p-6 ${
                  isAmongUs && selectedCategory === 'Todos' ? 'lg:col-span-7 lg:p-7' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {game.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold tracking-wider text-slate-300 uppercase"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-display mt-3 text-2xl font-bold text-white">{game.title}</h2>
                  <p className="mt-0.5 text-sm font-medium text-cyan-300/90">{game.subtitle}</p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{game.description}</p>

                  {/* Highlight Callout */}
                  <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3 text-xs leading-relaxed text-slate-200">
                    <span className="font-semibold text-white">Sello AmigUs: </span>
                    {game.highlight}
                  </div>

                  {/* Meta row */}
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-cyan-300" />
                      {game.players}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-purple-300" />
                      {game.schedule}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {game.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card footer CTA */}
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  {game.internalLink ? (
                    <Link
                      to={game.internalLink.to}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-4 py-2 text-xs font-bold text-stone-950 transition hover:brightness-110"
                    >
                      {game.internalLink.label}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openInviteModal()}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      Únete a la próxima sala
                    </button>
                  )}

                  <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-slate-500">
                    <Gamepad2 className="h-3.5 w-3.5" />
                    AMIGUS HUB
                  </span>
                </div>
              </div>
            </article>
          )
        })}
      </section>
    </div>
  )
}
