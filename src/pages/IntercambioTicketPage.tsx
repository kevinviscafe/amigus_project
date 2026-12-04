import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Clock,
  Copy,
  EyeOff,
  Gift,
  MailOpen,
} from 'lucide-react'
import { ChristmasLightsBar } from '../components/ChristmasTouches'
import { LighthouseIcon } from '../components/Icons'

interface BoletoResponse {
  estado: 'ABIERTO' | 'SORTEADO'
  participante: {
    nombre: string
  }
  asignadoA?: {
    nombre: string
  }
}

export function IntercambioTicketPage() {
  const { token } = useParams<{ token: string }>()
  const [data, setData] = useState<BoletoResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isRevealed, setIsRevealed] = useState(false)
  const [copiedUrl, setCopiedUrl] = useState(false)

  useEffect(() => {
    let active = true
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`/api/intercambio/boleto/${encodeURIComponent(token || '')}`)
        const json = await res.json()
        if (!res.ok) {
          if (active) setError(json.error || 'Boleto no encontrado.')
          return
        }
        if (active) setData(json as BoletoResponse)
      } catch {
        if (active) setError('No se pudo conectar con el servidor.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [token])

  const handleCopyUrl = async () => {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const el = document.createElement('textarea')
      el.value = url
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopiedUrl(true)
    window.setTimeout(() => setCopiedUrl(false), 2000)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 pb-16 sm:px-6 sm:pt-12">
      <Link
        to="/intercambio"
        className="inline-flex items-center gap-2 rounded-xl border border-amber-300/20 bg-black/40 px-3.5 py-2 text-xs font-semibold text-amber-100 transition hover:bg-black/60 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Volver al Juego del Ángel · Luminara MC
      </Link>

      <section className="glass-luminara relative mt-6 overflow-hidden rounded-3xl p-5 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-10">
        <ChristmasLightsBar />
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-rose-500/10 blur-3xl" />

        <div className="relative z-10">
          {loading ? (
            <div className="flex flex-col items-center py-12 text-center">
              <Gift className="h-10 w-10 animate-bounce text-amber-300" />
              <p className="mt-4 text-sm text-stone-300">Cargando tu boleto secreto...</p>
            </div>
          ) : error || !data ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-400/30 bg-rose-500/15 text-rose-300">
                <AlertTriangle className="h-7 w-7" />
              </div>
              <h1 className="font-lore mt-4 text-2xl font-bold text-amber-50">
                Enlace Inválido o Expirado
              </h1>
              <p className="mt-2 max-w-md text-sm text-stone-300">
                {error || 'No encontramos ningún participante con este código secreto.'}
              </p>
              <Link
                to="/intercambio"
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 px-5 py-3 text-sm font-bold text-stone-950"
              >
                Ir a inscribirme
              </Link>
            </div>
          ) : data.estado === 'ABIERTO' ? (
            /* WAITING SCREEN BEFORE DRAW */
            <div className="flex flex-col items-center py-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-300/35 bg-amber-400/15 text-amber-200">
                <Clock className="h-8 w-8" />
              </div>

              <h1 className="font-lore mt-5 text-2xl font-bold text-amber-50 sm:text-3xl">
                ¡Hola, <span className="text-amber-300">{data.participante.nombre}</span>!
              </h1>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-stone-300 sm:text-base">
                Tu lugar en el <strong className="text-amber-200">Juego del Ángel de Luminara MC</strong>{' '}
                está confirmado, pero el sorteo aún no se realiza. Guarda este enlace secreto y
                vuelve cuando el organizador avise en Discord.
              </p>

              <button
                type="button"
                onClick={handleCopyUrl}
                className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25 sm:w-auto"
              >
                {copiedUrl ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copiedUrl ? '¡Enlace guardado en portapapeles!' : 'Copiar este enlace secreto'}
              </button>
            </div>
          ) : (
            /* SORTEADO: INTERACTIVE ENVELOPE / GIFT REVEAL */
            <div className="flex flex-col items-center py-4 text-center">
              <p className="font-mono-tech text-xs tracking-wider text-amber-300 uppercase">
                BOLETO SECRETO DE {data.participante.nombre}
              </p>

              {!isRevealed ? (
                <div className="mt-6 w-full max-w-md">
                  <button
                    type="button"
                    onClick={() => setIsRevealed(true)}
                    className="group relative flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border border-amber-300/40 bg-gradient-to-br from-amber-500/20 via-rose-500/15 to-emerald-500/20 p-6 shadow-2xl transition duration-300 hover:scale-[1.02] hover:border-amber-300/70 sm:p-10"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-amber-300/40 bg-black/70 text-amber-300 shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 sm:h-20 sm:w-20">
                      <Gift className="h-8 w-8 sm:h-10 sm:w-10" />
                    </div>
                    <h1 className="font-lore mt-5 text-xl font-bold text-amber-50 sm:text-2xl">
                      ¡El sorteo ya está listo!
                    </h1>
                    <p className="mt-2 text-sm text-stone-300">
                      Asegúrate de que nadie esté viendo tu pantalla y toca para descubrir a quién
                      le harás su regalo en Luminara MC.
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 px-5 py-3 text-sm font-bold text-stone-950 shadow-lg sm:px-6">
                      <MailOpen className="h-4 w-4" />
                      Abrir mi Regalo Secreto
                    </span>
                  </button>
                </div>
              ) : (
                <div className="mt-6 w-full max-w-lg rounded-3xl border border-amber-300/40 bg-gradient-to-br from-amber-500/15 via-black/85 to-emerald-500/15 p-6 shadow-2xl sm:p-8">
                  <p className="font-mono-tech text-xs font-semibold tracking-wider text-amber-200 uppercase">
                    Tu amigo secreto en Luminara es
                  </p>

                  <h1 className="font-lore mt-3 break-words bg-gradient-to-r from-amber-200 via-yellow-100 to-emerald-200 bg-clip-text text-3xl font-bold text-transparent sm:text-5xl">
                    {data.asignadoA?.nombre}
                  </h1>

                  <div className="mt-6 rounded-2xl border border-amber-300/20 bg-black/65 p-4 text-left sm:p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-300 uppercase">
                      <LighthouseIcon className="h-4 w-4 shrink-0" />
                      Entrega en Luminara MC
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-stone-300">
                      Prepara un cofre, ítem especial, construcción o detalle dentro de nuestro
                      servidor <strong className="text-amber-200">Luminara MC</strong> para
                      sorprender a <strong className="text-white">{data.asignadoA?.nombre}</strong>{' '}
                      esta Navidad.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsRevealed(false)}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-stone-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                    Ocultar resultado
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
