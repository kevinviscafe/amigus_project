import { Mic, Sparkles } from 'lucide-react'
import { SmartImage } from '../components/SmartImage'
import { CrewmateIcon, LighthouseIcon } from '../components/Icons'
import { ChristmasLightsBar } from '../components/ChristmasTouches'

export function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-8 sm:px-6 sm:pt-12">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-[#0C1326]/90 to-[#140F2A]/85 p-5 shadow-[0_24px_80px_rgba(2,6,23,0.65)] sm:p-10 lg:p-14">
        <ChristmasLightsBar />
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-500/15 blur-3xl" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Copy Column */}
          <div className="min-w-0 lg:col-span-7">
            <h1 className="font-display text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Bienvenido a{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-purple-400 bg-clip-text text-transparent">
                AmigUs
              </span>
              , tu nuevo espacio para compartir y jugar.
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
              Si quieres pasar el tiempo, divertirte, pasarla bien, y conocer personas este es tu
              lugar ideal, dale la oportunidad a esta hermosa comunidad.
            </p>
          </div>

          {/* Visual Logo Showcase */}
          <div className="min-w-0 lg:col-span-5">
            <div className="animate-float-slow relative mx-auto max-w-sm sm:max-w-md">
              {/* Glow frame */}
              <div className="pointer-events-none absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-cyan-400/40 via-purple-500/30 to-rose-400/35 opacity-75 blur-lg" />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-slate-950/90 p-2.5 shadow-2xl">
                <div className="flex items-center justify-between px-2.5 pb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  </div>
                  <span className="font-mono-tech text-[10px] tracking-wider text-slate-400">
                    AMIGUS // COMUNIDAD OFICIAL
                  </span>
                </div>

                <SmartImage
                  src="/images/logo-amigus.jpg"
                  alt="Logo oficial de la comunidad AmigUs"
                  variant="logo"
                  className="aspect-square w-full rounded-2xl border border-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JUEGOS PRINCIPALES */}
      <section className="mt-12 sm:mt-16">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">
              ¿Qué jugamos en AmigUs?
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Nuestras noches giran en torno a dos experiencias principales pensadas para reír,
            socializar y pasarla increíble en grupo.
          </p>
        </div>

        <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-2">
          {/* Among Us + Chat de Proximidad */}
          <article className="glass-panel relative overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/35 sm:p-8">
            <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-rose-500/12 blur-3xl" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-400/30 bg-gradient-to-br from-rose-500/20 to-cyan-500/15 text-rose-300 sm:h-13 sm:w-13">
                <CrewmateIcon className="h-7 w-7" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono-tech text-[11px] font-semibold text-cyan-200">
                <Mic className="h-3.5 w-3.5" />
                CHAT DE PROXIMIDAD
              </span>
            </div>

            <h3 className="font-display mt-5 text-xl font-bold text-white sm:text-2xl">
              Among Us{' '}
              <span className="block text-sm font-medium text-cyan-300 sm:inline sm:text-base">
                (con Chat de Proximidad)
              </span>
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Partidas privadas donde el <strong className="text-white">chat de proximidad</strong>{' '}
              lleva la experiencia a otro nivel: escucha solo a quienes están cerca de ti en el
              mapa, arma alianzas en los pasillos, grita si ves al impostor y defiende tu inocencia
              en nuestras reuniones.
            </p>
          </article>

          {/* Minecraft: Luminara */}
          <article className="glass-luminara relative overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-300/40 sm:p-8">
            <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-amber-400/15 blur-3xl" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/35 bg-gradient-to-br from-amber-400/20 to-yellow-600/15 text-amber-200 sm:h-13 sm:w-13">
                <LighthouseIcon className="h-7 w-7" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/10 px-3 py-1 font-mono-tech text-[11px] font-semibold text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                SERVIDOR PROPIO
              </span>
            </div>

            <h3 className="font-lore mt-5 text-xl font-bold tracking-wide text-amber-50 sm:text-2xl">
              Minecraft · <span className="text-amber-300">Luminara</span>
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">
              Nuestro servidor propio <strong className="text-amber-200">Survival Crossplay</strong>{' '}
              (Java &amp; Bedrock) disponible 24/7. Construye junto a la comunidad alrededor de El
              Faro, progresa con oficios, comercia en la economía del reino y conversa con voz por
              proximidad.
            </p>
          </article>
        </div>
      </section>
    </div>
  )
}
