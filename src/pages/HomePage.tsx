import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Crown,
  Gamepad2,
  Lock,
  Radio,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { useCommunity } from '../context/CommunityContext'
import { SmartImage } from '../components/SmartImage'
import { DiscordIcon, LighthouseIcon } from '../components/Icons'
import { LUMINARA_SERVER } from '../data/luminara'

const ESSENCE_PILLARS = [
  {
    icon: Gamepad2,
    tag: 'PAN Y CIRCUS',
    title: 'Partidas & Eventos',
    description:
      'Desde salas intensas de Among Us con Chat de Proximidad hasta noches de Roblox, Drawful, Cine, Karaoke y los veredictos imposibles de El Tribunal.',
    accent: 'from-cyan-400/20 to-sky-500/5 border-cyan-400/25 text-cyan-300',
  },
  {
    icon: ShieldCheck,
    tag: 'ACCESO CUIDADO',
    title: 'Ambiente Exclusivo',
    description:
      'Nuestro Discord es privado y solo por invitación directa del Alto Mando. Protegemos el buen humor, el chismesito sano y la confianza de nuestra tripulación.',
    accent: 'from-purple-400/20 to-fuchsia-500/5 border-purple-400/25 text-purple-300',
  },
  {
    icon: Server,
    tag: 'LUMINARA MC',
    title: 'Servidores Propios',
    description:
      'No dependemos de salas públicas: contamos con nuestro propio servidor Minecraft Survival Crossplay 24/7 centrado en la luz y la construcción en comunidad.',
    accent: 'from-amber-400/20 to-yellow-500/5 border-amber-400/25 text-amber-300',
  },
]

const COMMUNITY_VIBES = [
  { label: 'El Tribunal', note: 'Juicios de emergencia en voz' },
  { label: 'Chismesito', note: 'Charlas nocturnas sin filtro tóxico' },
  { label: 'Pan y Circus', note: 'Noches de caos y risas' },
  { label: 'El Faro', note: 'Reconstrucción en Luminara MC' },
]

export function HomePage() {
  const { openInviteModal } = useCommunity()

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-8 sm:px-6 sm:pt-12">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-[#0C1326]/90 to-[#140F2A]/85 p-6 shadow-[0_24px_80px_rgba(2,6,23,0.65)] sm:p-10 lg:p-14">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-500/15 blur-3xl" />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Copy Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 font-mono-tech text-xs font-medium text-cyan-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
              SECTOR PRIVADO · TRIPULACIÓN AMIGUS
            </div>

            <h1 className="font-display mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Nacimos en un lobby de{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-purple-400 bg-clip-text text-transparent">
                Among Us
              </span>
              , creamos nuestro propio universo.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              <strong className="font-semibold text-white">AmigUs</strong> es nuestra comunidad
              privada multigaming en Discord: un refugio de amigos unido por partidas intensas,
              juicios legendarios en <span className="text-rose-300">El Tribunal</span>, veladas de{' '}
              <span className="text-purple-300">Chismesito</span> y noches de{' '}
              <span className="text-cyan-300">Pan y Circus</span>.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openInviteModal()}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_10px_30px_rgba(56,189,248,0.3)] transition hover:scale-[1.02] hover:brightness-110 active:scale-[0.99] sm:text-base"
              >
                <DiscordIcon className="h-5 w-5" />
                Solicitar Acceso al Discord
              </button>

              <Link
                to="/juegos"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10 sm:text-base"
              >
                <Gamepad2 className="h-4.5 w-4.5 text-cyan-300" />
                Explorar Pan y Circus
              </Link>
            </div>

            {/* Quick Lore Chips */}
            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {COMMUNITY_VIBES.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/10 bg-slate-950/50 px-3 py-2.5"
                >
                  <p className="font-display text-xs font-bold text-white">{item.label}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-400">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Logo Showcase */}
          <div className="lg:col-span-5">
            <div className="animate-float-slow relative mx-auto max-w-md">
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
                    CAM-01 // LOBBY DE ORIGEN
                  </span>
                </div>

                <SmartImage
                  src="/images/logo-amigus.png"
                  alt="Logo oficial de AmigUs en el lobby de Among Us"
                  variant="logo"
                  className="aspect-square w-full rounded-2xl border border-white/10"
                />

                <div className="mt-2.5 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Lock className="h-3.5 w-3.5 text-cyan-300" />
                    <span>Acceso solo por invitación</span>
                  </div>
                  <Link
                    to="/fundadores"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-purple-300 transition hover:text-purple-200"
                  >
                    <Crown className="h-3.5 w-3.5" />
                    Alto Mando
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NUESTRA ESENCIA */}
      <section className="mt-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tech text-xs font-semibold tracking-widest text-cyan-300 uppercase">
              ADN DE LA TRIPULACIÓN
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
              Nuestra Esencia
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Más que un servidor más de Discord: un punto de encuentro donde siempre hay alguien para
            jugar, reírse en llamada o construir un nuevo proyecto.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ESSENCE_PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article
                key={pillar.title}
                className="glass-panel group relative overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border bg-gradient-to-br ${pillar.accent}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-400">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-xl font-bold text-white">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {pillar.description}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      {/* LUMINARA MC HIGHLIGHT BANNER */}
      <section className="mt-20">
        <div className="glass-luminara relative overflow-hidden rounded-3xl p-7 shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:p-10 lg:p-12">
          {/* Golden lighthouse light sweep */}
          <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-amber-300/50 to-transparent" />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-400/10 px-3.5 py-1 font-mono-tech text-xs font-semibold text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                SERVIDOR PROPIO · MINECRAFT SURVIVAL CROSSPLAY
              </div>

              <h2 className="font-lore mt-4 text-3xl font-bold tracking-wide text-amber-50 sm:text-4xl">
                Descubre <span className="text-amber-300">Luminara MC</span>
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-300 sm:text-base">
                Tras la caída de la luz, <strong className="text-amber-200">El Faro</strong> volvió
                a encenderse. Únete a nuestro mundo Survival pacífico con crossplay Java &amp;
                Bedrock, oficios con <code className="font-mono-tech text-amber-300">/trabajos</code>
                , economía comunitaria, protecciones y voz por proximidad.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/luminara"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 px-6 py-3 text-sm font-bold text-stone-950 shadow-lg shadow-amber-500/25 transition hover:scale-[1.02] hover:brightness-105"
                >
                  <LighthouseIcon className="h-4.5 w-4.5" />
                  Entrar al Portal de Luminara MC
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="inline-flex items-center gap-2 rounded-2xl border border-amber-300/25 bg-black/50 px-4 py-3 font-mono-tech text-xs text-amber-100">
                  <Radio className="h-3.5 w-3.5 text-amber-300" />
                  <span>{LUMINARA_SERVER.ip}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-amber-300/20 bg-black/50 p-5">
                <p className="font-lore text-xs font-semibold tracking-widest text-amber-300 uppercase">
                  Resumen del Reino
                </p>
                <ul className="mt-3.5 space-y-2.5 text-sm text-stone-200">
                  <li className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-stone-400">Ediciones</span>
                    <span className="font-semibold text-amber-100">Java &amp; Bedrock</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-stone-400">Puerto Bedrock</span>
                    <span className="font-mono-tech font-semibold text-amber-300">
                      {LUMINARA_SERVER.bedrockPort}
                    </span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-stone-400">Enfoque</span>
                    <span className="font-semibold text-amber-100">Luz &amp; Comunidad</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK COUNCIL TEASER */}
      <section className="mt-16">
        <div className="glass-panel flex flex-col items-start justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-purple-400/30 bg-gradient-to-br from-amber-400/20 to-purple-500/25 text-amber-200">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                ¿Quieres conocer a quienes mantienen la nave a flote?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Conoce a nuestros 4 Monarcas, a Lord MasterChef y a El Bufón en las fichas oficiales
                del Alto Mando y copia su Discord para pedir acceso.
              </p>
            </div>
          </div>

          <Link
            to="/fundadores"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl border border-purple-400/35 bg-purple-500/15 px-5 py-3 text-sm font-semibold text-purple-100 transition hover:bg-purple-500/25"
          >
            <Crown className="h-4 w-4 text-amber-300" />
            Ver El Alto Mando
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
