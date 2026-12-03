import { useCallback, useEffect, useState } from 'react'
import {
  AlertTriangle,
  Briefcase,
  Check,
  Coins,
  Copy,
  Globe,
  HeartHandshake,
  Mic,
  RefreshCw,
  Shield,
  Sparkles,
  Users,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react'
import {
  LUMINARA_FEATURES,
  LUMINARA_GALLERY,
  LUMINARA_LORE,
  LUMINARA_SERVER,
  type LuminaraGalleryItem,
} from '../data/luminara'
import { SmartImage } from '../components/SmartImage'
import { LighthouseIcon } from '../components/Icons'
import { useCommunity } from '../context/CommunityContext'

interface McSrvStatResponse {
  online: boolean
  ip?: string
  port?: number
  version?: string
  software?: string
  players?: {
    online: number
    max: number
  }
  motd?: {
    clean?: string[]
  }
}

type FetchStatus = 'loading' | 'success' | 'error'

const FEATURE_ICONS: Record<string, typeof Globe> = {
  crossplay: Globe,
  trabajos: Briefcase,
  economia: Coins,
  protecciones: Shield,
  voz: Mic,
  paz: HeartHandshake,
}

export function LuminaraPage() {
  const { openInviteModal } = useCommunity()
  const [copiedKey, setCopiedKey] = useState<'ip' | 'port' | null>(null)
  const [fetchStatus, setFetchStatus] = useState<FetchStatus>('loading')
  const [serverData, setServerData] = useState<McSrvStatResponse | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<string | null>(null)
  const [lightboxItem, setLightboxItem] = useState<LuminaraGalleryItem | null>(null)

  const checkServerStatus = useCallback(async () => {
    setFetchStatus('loading')
    setErrorMessage(null)

    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 8500)

    try {
      const response = await fetch(LUMINARA_SERVER.statusApiUrl, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) {
        throw new Error(`La API respondió con estado ${response.status}`)
      }

      const data = (await response.json()) as McSrvStatResponse
      setServerData(data)
      setFetchStatus('success')
      setLastUpdated(
        new Date().toLocaleTimeString('es-ES', {
          hour: '2-digit',
          minute: '2-digit',
        })
      )
    } catch (err) {
      setFetchStatus('error')
      if (err instanceof DOMException && err.name === 'AbortError') {
        setErrorMessage('La consulta tardó más de lo habitual. Puedes reintentar o conectar directo.')
      } else {
        setErrorMessage('No fue posible verificar el estado en vivo en este momento.')
      }
    } finally {
      window.clearTimeout(timeoutId)
    }
  }, [])

  useEffect(() => {
    void checkServerStatus()
  }, [checkServerStatus])

  useEffect(() => {
    if (!lightboxItem) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxItem])

  const copyValue = async (key: 'ip' | 'port', value: string) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const el = document.createElement('textarea')
      el.value = value
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopiedKey(key)
    window.setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 2200)
  }

  const isOnline = fetchStatus === 'success' && Boolean(serverData?.online)

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12">
      {/* HERO & CONNECTION CONSOLE */}
      <section className="glass-luminara relative overflow-hidden rounded-3xl p-7 shadow-[0_24px_90px_rgba(0,0,0,0.7)] sm:p-10 lg:p-14">
        <div className="pointer-events-none absolute -top-28 left-1/2 h-80 w-96 -translate-x-1/2 rounded-full bg-amber-300/20 blur-3xl" />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Lore Title & Intro */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-400/10 px-3.5 py-1.5 font-mono-tech text-xs font-semibold text-amber-200">
              <LighthouseIcon className="h-4 w-4" />
              EL FARO &amp; LA LUZ · SURVIVAL CROSSPLAY
            </div>

            <h1 className="font-lore mt-5 text-4xl font-bold tracking-wider text-amber-50 sm:text-5xl lg:text-6xl">
              LUMINARA{' '}
              <span className="bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
                MC
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
              El servidor oficial de Minecraft de <strong className="text-amber-100">AmigUs</strong>
              . Un refugio dedicado a la luz, la reconstrucción pacífica y la comunidad, donde cada
              construcción y cada oficio ayudan a mantener encendido{' '}
              <span className="text-amber-200">El Faro</span>.
            </p>

            {/* Quick Connection Bar */}
            <div className="mt-7 rounded-2xl border border-amber-300/25 bg-black/55 p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-amber-300/85 uppercase">
                    IP JAVA &amp; BEDROCK
                  </span>
                  <p className="font-mono-tech mt-0.5 text-lg font-bold break-all text-white sm:text-xl">
                    {LUMINARA_SERVER.ip}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => copyValue('ip', LUMINARA_SERVER.ip)}
                  className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                    copiedKey === 'ip'
                      ? 'bg-emerald-400 text-stone-950'
                      : 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 text-stone-950 shadow-lg shadow-amber-500/20 hover:brightness-110'
                  }`}
                >
                  {copiedKey === 'ip' ? (
                    <>
                      <Check className="h-4 w-4" />
                      IP Copiada
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copiar IP
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-amber-200/10 pt-3.5 text-xs">
                <div className="flex items-center gap-2 text-stone-300">
                  <span className="rounded-md border border-amber-300/25 bg-amber-400/10 px-2 py-0.5 font-mono-tech font-semibold text-amber-200">
                    Bedrock Port: {LUMINARA_SERVER.bedrockPort}
                  </span>
                  <span className="text-stone-400">· Java usa el puerto por defecto</span>
                </div>

                <button
                  type="button"
                  onClick={() => copyValue('port', LUMINARA_SERVER.bedrockPort)}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono-tech text-xs font-semibold text-amber-200 transition hover:text-white"
                >
                  {copiedKey === 'port' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                      <span className="text-emerald-300">Puerto copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copiar puerto
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* LIVE SERVER STATUS PANEL */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-amber-300/25 bg-gradient-to-b from-stone-950/90 to-black/90 p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  <h2 className="font-display text-sm font-bold tracking-wider text-amber-100 uppercase">
                    Estado del Servidor
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => void checkServerStatus()}
                  disabled={fetchStatus === 'loading'}
                  aria-label="Actualizar estado del servidor"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-300/20 bg-amber-400/10 px-2.5 py-1 text-xs font-semibold text-amber-200 transition hover:bg-amber-400/20 disabled:opacity-50"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${fetchStatus === 'loading' ? 'animate-spin' : ''}`}
                  />
                  Actualizar
                </button>
              </div>

              {/* Status Indicator */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                {fetchStatus === 'loading' && (
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 animate-ping rounded-full bg-amber-300" />
                    <div>
                      <p className="font-display text-base font-bold text-amber-100">
                        Consultando El Faro...
                      </p>
                      <p className="text-xs text-stone-400">
                        Conectando con api.mcsrvstat.us/3
                      </p>
                    </div>
                  </div>
                )}

                {fetchStatus === 'success' && isOnline && (
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="relative flex h-3.5 w-3.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-emerald-400" />
                      </span>
                      <div>
                        <p className="font-display text-lg font-bold text-emerald-300">
                          ONLINE · Luz Activa
                        </p>
                        <p className="text-xs text-stone-400">
                          {serverData?.version
                            ? `Versión ${serverData.version}`
                            : 'Listo para recibir viajeros'}
                        </p>
                      </div>
                    </div>
                    <Wifi className="h-5 w-5 text-emerald-300" />
                  </div>
                )}

                {fetchStatus === 'success' && !isOnline && (
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="h-3.5 w-3.5 rounded-full bg-rose-400" />
                      <div>
                        <p className="font-display text-lg font-bold text-rose-300">
                          OFFLINE · En Mantenimiento
                        </p>
                        <p className="text-xs text-stone-400">
                          El servidor está en pausa o reiniciándose. Revisa avisos en Discord.
                        </p>
                      </div>
                    </div>
                    <WifiOff className="h-5 w-5 text-rose-300" />
                  </div>
                )}

                {fetchStatus === 'error' && (
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                    <div>
                      <p className="font-display text-base font-bold text-amber-200">
                        Consulta temporalmente no disponible
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-stone-400">
                        {errorMessage}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Players & Telemetry */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-black/50 p-3.5">
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-stone-400">
                    <Users className="h-3.5 w-3.5 text-amber-300" />
                    Habitantes
                  </span>
                  <p className="font-mono-tech mt-1 text-xl font-bold text-white">
                    {fetchStatus === 'success' && isOnline && serverData?.players
                      ? `${serverData.players.online} / ${serverData.players.max}`
                      : fetchStatus === 'loading'
                        ? '...'
                        : '0 / —'}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/50 p-3.5">
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-stone-400">
                    <Globe className="h-3.5 w-3.5 text-amber-300" />
                    Plataformas
                  </span>
                  <p className="font-display mt-1 text-base font-bold text-amber-100">
                    Java + Bedrock
                  </p>
                </div>
              </div>

              {/* Optional MOTD */}
              {fetchStatus === 'success' &&
                isOnline &&
                serverData?.motd?.clean &&
                serverData.motd.clean.length > 0 && (
                  <div className="mt-4 rounded-xl border border-amber-300/15 bg-amber-400/[0.06] px-3.5 py-2.5">
                    <p className="font-mono-tech text-[10px] tracking-wider text-amber-300/80 uppercase">
                      Mensaje del Servidor (MOTD)
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-amber-50/90">
                      {serverData.motd.clean.join(' · ')}
                    </p>
                  </div>
                )}

              <div className="mt-4 flex items-center justify-between text-[11px] text-stone-500">
                <span className="font-mono-tech">API: mcsrvstat.us/3</span>
                <span>{lastUpdated ? `Actualizado ${lastUpdated}` : 'En tiempo real'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LORE SECTION */}
      <section className="mt-20">
        <div className="text-center">
          <span className="font-mono-tech text-xs font-semibold tracking-widest text-amber-300 uppercase">
            CRÓNICAS DEL REINO
          </span>
          <h2 className="font-lore mt-2 text-3xl font-bold text-amber-50 sm:text-4xl">
            La Historia de El Faro y La Luz
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-stone-400">
            Luminara no es un servidor de guerras ni caos: es una historia compartida sobre volver a
            encender lo que se había apagado.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {LUMINARA_LORE.map((chapter) => (
            <article
              key={chapter.roman}
              className="glass-luminara relative overflow-hidden rounded-3xl p-6 transition hover:border-amber-300/40"
            >
              <span className="font-lore text-4xl font-bold text-amber-300/25">
                {chapter.roman}
              </span>
              <h3 className="font-lore mt-2 text-xl font-bold text-amber-100">{chapter.title}</h3>
              <p className="mt-1 text-xs font-medium text-amber-300/80">{chapter.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-stone-300">{chapter.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* KEY FEATURES */}
      <section className="mt-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tech text-xs font-semibold tracking-widest text-amber-300 uppercase">
              PILARES DE JUEGO
            </span>
            <h2 className="font-lore mt-2 text-3xl font-bold text-amber-50 sm:text-4xl">
              Características de Luminara MC
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openInviteModal()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-amber-300/30 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-400/20"
          >
            ¿Necesitas acceso al Discord de Luminara?
          </button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LUMINARA_FEATURES.map((feature) => {
            const Icon = FEATURE_ICONS[feature.id] ?? Sparkles
            return (
              <div
                key={feature.id}
                className="glass-luminara group rounded-3xl p-6 transition hover:-translate-y-0.5 hover:border-amber-300/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-400/10 text-amber-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  {feature.command && (
                    <code className="rounded-lg border border-amber-300/30 bg-black/60 px-2.5 py-1 font-mono-tech text-xs font-semibold text-amber-300">
                      {feature.command}
                    </code>
                  )}
                </div>
                <h3 className="font-display mt-4 text-lg font-bold text-amber-50">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* GALLERY */}
      <section className="mt-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tech text-xs font-semibold tracking-widest text-amber-300 uppercase">
              POSTALES DEL REINO
            </span>
            <h2 className="font-lore mt-2 text-3xl font-bold text-amber-50 sm:text-4xl">
              Galería de Luminara
            </h2>
          </div>
          <p className="font-mono-tech text-xs text-stone-400">
            Sube tus capturas en public/images/luminara/
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {LUMINARA_GALLERY.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="glass-luminara group cursor-pointer overflow-hidden rounded-3xl text-left transition hover:-translate-y-1 hover:border-amber-300/45"
            >
              <div className="relative h-56 overflow-hidden sm:h-64">
                <SmartImage
                  src={item.src}
                  alt={item.title}
                  variant="luminara"
                  luminaraId={item.id}
                  label={item.title}
                  className="h-full w-full transition duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full border border-amber-300/35 bg-black/70 px-3 py-1 font-mono-tech text-[10px] font-semibold tracking-wider text-amber-200 uppercase backdrop-blur-md">
                  {item.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-lore text-lg font-bold text-amber-100">{item.title}</h3>
                <p className="mt-1 text-sm text-stone-300">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* GALLERY LIGHTBOX */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            onClick={() => setLightboxItem(null)}
          />
          <div className="glass-luminara relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-amber-300/35">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Cerrar vista previa"
              className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-black/70 text-amber-100 transition hover:bg-black"
            >
              <X className="h-4.5 w-4.5" />
            </button>
            <SmartImage
              src={lightboxItem.src}
              alt={lightboxItem.title}
              variant="luminara"
              luminaraId={lightboxItem.id}
              label={lightboxItem.title}
              className="aspect-video w-full"
            />
            <div className="p-6">
              <span className="font-mono-tech text-xs text-amber-300">{lightboxItem.tag}</span>
              <h3 className="font-lore mt-1 text-2xl font-bold text-amber-50">
                {lightboxItem.title}
              </h3>
              <p className="mt-1.5 text-sm text-stone-300">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
