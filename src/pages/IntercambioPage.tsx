import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Gift,
  KeyRound,
  RefreshCw,
  Settings,
  Shuffle,
  Trash2,
  Users,
  X,
} from 'lucide-react'
import { ChristmasLightsBar } from '../components/ChristmasTouches'
import { SmartImage } from '../components/SmartImage'

interface SavedTicket {
  nombre: string
  token: string
}

interface AdminParticipant {
  nombre: string
  token: string
}

const STORAGE_KEY = 'amigus_intercambio_ticket'

export function IntercambioPage() {
  const [estado, setEstado] = useState<'ABIERTO' | 'SORTEADO'>('ABIERTO')
  const [participantes, setParticipantes] = useState<string[]>([])
  const [loadingEstado, setLoadingEstado] = useState(true)

  // Registration form
  const [nombre, setNombre] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  // Local saved ticket
  const [savedTicket, setSavedTicket] = useState<SavedTicket | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as SavedTicket) : null
    } catch {
      return null
    }
  })
  const [copiedMyLink, setCopiedMyLink] = useState(false)

  // Organizer modal state
  const [isAdminOpen, setIsAdminOpen] = useState(false)
  const [pinInput, setPinInput] = useState('')
  const [unlockedPin, setUnlockedPin] = useState<string | null>(null)
  const [adminParticipants, setAdminParticipants] = useState<AdminParticipant[]>([])
  const [adminError, setAdminError] = useState<string | null>(null)
  const [adminMessage, setAdminMessage] = useState<string | null>(null)
  const [adminBusy, setAdminBusy] = useState(false)
  const [copiedToken, setCopiedToken] = useState<string | null>(null)

  const fetchEstado = async () => {
    try {
      const res = await fetch('/api/intercambio/estado')
      if (!res.ok) throw new Error('No se pudo cargar el estado')
      const data = await res.json()
      const lista: string[] = Array.isArray(data.participantes) ? data.participantes : []
      setEstado(data.estado)
      setParticipantes(lista)
      setSavedTicket((current) => {
        if (!current) return null
        const stillExists = lista.some(
          (p) => p.toLowerCase() === current.nombre.toLowerCase()
        )
        if (!stillExists) {
          localStorage.removeItem(STORAGE_KEY)
          return null
        }
        return current
      })
    } catch {
      // Keep current state if transient error
    } finally {
      setLoadingEstado(false)
    }
  }

  useEffect(() => {
    fetchEstado()
  }, [])

  const copyText = async (text: string, onDone: () => void) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const el = document.createElement('textarea')
      el.value = text
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    onDone()
  }

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault()
    setFormError(null)
    if (!nombre.trim()) {
      setFormError('Escribe tu nick de Minecraft o Discord para inscribirte.')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/intercambio/registrar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre.trim(), deseos: '' }),
      })
      const data = await res.json()
      if (!res.ok) {
        setFormError(data.error || 'No se pudo completar el registro.')
        return
      }

      const ticket: SavedTicket = { nombre: data.nombre, token: data.token }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ticket))
      setSavedTicket(ticket)
      setNombre('')
      await fetchEstado()
    } catch {
      setFormError('Error de conexión con el servidor.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleClearLocalTicket = () => {
    localStorage.removeItem(STORAGE_KEY)
    setSavedTicket(null)
  }

  const loadAdminData = async (pinToUse: string) => {
    setAdminError(null)
    setAdminBusy(true)
    try {
      const res = await fetch('/api/intercambio/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pinToUse }),
      })
      const data = await res.json()
      if (!res.ok) {
        setAdminError(data.error || 'PIN incorrecto.')
        setUnlockedPin(null)
        return
      }
      setUnlockedPin(pinToUse)
      setEstado(data.estado)
      setAdminParticipants(data.participantes || [])
    } catch {
      setAdminError('Error de conexión con el servidor.')
    } finally {
      setAdminBusy(false)
    }
  }

  const handleUnlockAdmin = async (e: FormEvent) => {
    e.preventDefault()
    setAdminMessage(null)
    await loadAdminData(pinInput)
  }

  const handleDeleteParticipant = async (targetName: string) => {
    if (!unlockedPin) return
    setAdminError(null)
    setAdminMessage(null)
    setAdminBusy(true)
    try {
      const res = await fetch(`/api/intercambio/participante/${encodeURIComponent(targetName)}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: unlockedPin }),
      })
      const data = await res.json()
      if (!res.ok) {
        setAdminError(data.error || 'No se pudo eliminar.')
        return
      }
      setAdminMessage(`Se eliminó a "${targetName}".`)
      await Promise.all([loadAdminData(unlockedPin), fetchEstado()])
    } catch {
      setAdminError('Error al eliminar participante.')
    } finally {
      setAdminBusy(false)
    }
  }

  const handleSortear = async () => {
    if (!unlockedPin) return
    setAdminError(null)
    setAdminMessage(null)
    setAdminBusy(true)
    try {
      const res = await fetch('/api/intercambio/sortear', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: unlockedPin }),
      })
      const data = await res.json()
      if (!res.ok) {
        setAdminError(data.error || 'No se pudo realizar el sorteo.')
        return
      }
      setAdminMessage(`¡Sorteo realizado con éxito entre ${data.total} participantes!`)
      await Promise.all([loadAdminData(unlockedPin), fetchEstado()])
    } catch {
      setAdminError('Error al realizar el sorteo.')
    } finally {
      setAdminBusy(false)
    }
  }

  const handleReiniciar = async () => {
    if (!unlockedPin) return
    setAdminError(null)
    setAdminMessage(null)
    setAdminBusy(true)
    try {
      const res = await fetch('/api/intercambio/reiniciar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: unlockedPin }),
      })
      const data = await res.json()
      if (!res.ok) {
        setAdminError(data.error || 'No se pudo reiniciar.')
        return
      }
      localStorage.removeItem(STORAGE_KEY)
      setSavedTicket(null)
      setAdminMessage('Evento reiniciado. Listo para nuevas inscripciones.')
      await Promise.all([loadAdminData(unlockedPin), fetchEstado()])
    } catch {
      setAdminError('Error al reiniciar el evento.')
    } finally {
      setAdminBusy(false)
    }
  }

  const personalUrl = savedTicket
    ? `${window.location.origin}/intercambio/${savedTicket.token}`
    : ''

  return (
    <div className="mx-auto max-w-5xl px-4 pt-6 pb-20 sm:px-6 sm:pt-12">
      {/* HEADER HERO: LUMINARA MC NAVIDAD */}
      <section className="glass-luminara relative overflow-hidden rounded-3xl p-5 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-10">
        <ChristmasLightsBar />
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <h1 className="font-lore text-3xl font-bold tracking-wide text-amber-50 sm:text-5xl">
              Juego del Ángel ·{' '}
              <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-rose-300 bg-clip-text text-transparent">
                Luminara
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-300 sm:mt-4 sm:text-base">
              ¡La Navidad llega alrededor de <strong className="text-amber-200">El Faro</strong>!
              Apúntate con tu nick de Minecraft para participar en el intercambio de regalos dentro
              de nuestro servidor <strong className="text-white">Luminara</strong>, guarda tu
              enlace secreto y sorprende a tu amigo secreto bajo las luces del reino.
            </p>
          </div>

          {/* Christmas Minecraft Image: El Faro y Castillo (sin texto debajo) */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-amber-300/30 bg-black/50 p-1.5 shadow-2xl">
              <SmartImage
                src="/images/luminara/luminara-navidad.jpg"
                alt="El Faro de Luminara MC y castillo navideño en Minecraft"
                variant="luminara"
                luminaraId="faro"
                label="Navidad en Luminara MC"
                showPathHint={false}
                className="aspect-video w-full rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SAVED TICKET HIGHLIGHT CARD */}
      {savedTicket && (
        <section className="mt-6 sm:mt-8">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-400/35 bg-gradient-to-br from-emerald-950/50 via-stone-950/90 to-amber-950/40 p-5 shadow-xl sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-white sm:text-2xl">
                  Tu Enlace Secreto Personal ({savedTicket.nombre})
                </h2>
                <p className="mt-1 text-xs text-stone-300 sm:text-sm">
                  Guárdalo bien y no lo compartas con nadie: aquí descubrirás a qué habitante de
                  Luminara MC te tocó regalarle.
                </p>
              </div>

              <button
                type="button"
                onClick={handleClearLocalTicket}
                className="self-start text-xs text-stone-400 underline decoration-stone-600 underline-offset-4 transition hover:text-stone-200"
              >
                Registrar otro jugador aquí
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-white/15 bg-black/70 px-4 py-3 font-mono-tech text-xs text-amber-200 sm:text-sm">
                <span className="block truncate">{personalUrl}</span>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    copyText(personalUrl, () => {
                      setCopiedMyLink(true)
                      window.setTimeout(() => setCopiedMyLink(false), 2000)
                    })
                  }
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-amber-300 px-5 py-3 text-sm font-bold text-stone-950 shadow-lg transition hover:brightness-110 sm:w-auto"
                >
                  {copiedMyLink ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copiedMyLink ? 'Enlace copiado' : 'Copiar mi enlace'}
                </button>

                <Link
                  to={`/intercambio/${savedTicket.token}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-amber-300/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15 sm:w-auto"
                >
                  <ExternalLink className="h-4 w-4 text-amber-300" />
                  Abrir mi boleto
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* MAIN GRID: FORM + PARTICIPANTS LIST */}
      <div className="mt-6 grid gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-12">
        {/* Registration Form */}
        <section className="min-w-0 lg:col-span-7">
          <div className="glass-luminara rounded-3xl p-5 sm:p-8">
            <h2 className="font-lore text-xl font-bold text-amber-50 sm:text-2xl">
              {estado === 'ABIERTO' ? 'Inscribirme al Intercambio' : 'Inscripciones Cerradas'}
            </h2>
            <p className="mt-1.5 text-sm text-stone-300">
              {estado === 'ABIERTO'
                ? 'Sin cuentas ni contraseñas. Solo ingresa tu nick para recibir tu enlace secreto y preparar tu regalo en Luminara MC.'
                : 'El sorteo ya fue realizado. Si ya te habías inscrito, entra usando tu enlace secreto personal.'}
            </p>

            {estado === 'ABIERTO' ? (
              <form onSubmit={handleRegister} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="intercambio-nombre"
                    className="block text-sm font-semibold text-amber-100"
                  >
                    Tu Nombre / Nick en Minecraft <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="intercambio-nombre"
                    type="text"
                    maxLength={40}
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Kevin, Danno, LaJefa..."
                    className="mt-2 w-full rounded-2xl border border-amber-300/20 bg-black/60 px-4 py-3 text-sm text-white placeholder-stone-500 transition outline-none focus:border-amber-300/60 focus:ring-2 focus:ring-amber-400/20"
                  />
                </div>

                {formError && (
                  <div className="flex items-center gap-2 rounded-2xl border border-rose-400/35 bg-rose-500/15 px-4 py-3 text-xs text-rose-200">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 px-6 py-3.5 text-sm font-bold text-stone-950 shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Gift className="h-4.5 w-4.5" />
                  {submitting ? 'Generando enlace secreto...' : 'Registrarme y obtener mi enlace'}
                </button>
              </form>
            ) : (
              <div className="mt-6 rounded-2xl border border-amber-300/25 bg-amber-400/10 p-5 text-sm text-amber-100">
                El sorteo ya se llevó a cabo. Si perdiste tu enlace secreto, pídeselo al
                organizador del evento para que te lo reenvíe.
              </div>
            )}
          </div>
        </section>

        {/* Public Participants List */}
        <section className="min-w-0 lg:col-span-5">
          <div className="glass-luminara flex h-full flex-col rounded-3xl p-5 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/25 bg-amber-400/10 text-amber-300">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-lore text-lg font-bold text-amber-50">Participantes</h2>
                  <p className="text-xs text-stone-400">Jugadores inscritos en Luminara</p>
                </div>
              </div>
              <span className="rounded-full border border-amber-300/25 bg-black/40 px-3 py-1 font-mono-tech text-xs font-semibold text-amber-200">
                {participantes.length}
              </span>
            </div>

            {loadingEstado ? (
              <div className="mt-6 space-y-2.5">
                <div className="h-10 animate-pulse rounded-xl bg-white/5" />
                <div className="h-10 animate-pulse rounded-xl bg-white/5" />
              </div>
            ) : participantes.length === 0 ? (
              <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-amber-300/15 bg-black/35 p-6 text-center">
                <Gift className="h-8 w-8 text-amber-300/60" />
                <p className="mt-2 text-sm font-medium text-stone-300">
                  Aún no hay jugadores inscritos
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  ¡Sé el primero en apuntarte al Juego del Ángel de Luminara MC!
                </p>
              </div>
            ) : (
              <ul className="mt-5 space-y-2">
                {participantes.map((name, idx) => (
                  <li
                    key={name}
                    className="flex items-center justify-between gap-2 rounded-xl border border-amber-300/15 bg-black/45 px-3.5 py-2.5 text-sm text-amber-50"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 font-medium">
                      <span className="shrink-0 font-mono-tech text-xs text-amber-300/70">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate">{name}</span>
                    </span>
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400/80" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      {/* DISCREET ORGANIZER BUTTON */}
      <button
        type="button"
        onClick={() => setIsAdminOpen(true)}
        className="fixed right-4 bottom-4 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full border border-amber-300/20 bg-stone-950/90 px-4 py-2.5 text-xs font-semibold text-amber-100 shadow-xl backdrop-blur-md transition hover:border-amber-300/50 hover:text-white sm:right-5 sm:bottom-5"
      >
        <Settings className="h-3.5 w-3.5 text-amber-300" />
        Organizador
      </button>

      {/* ORGANIZER MODAL */}
      {isAdminOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="organizer-modal-title"
        >
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={() => setIsAdminOpen(false)}
          />

          <div className="glass-luminara relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-amber-300/25 p-5 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setIsAdminOpen(false)}
              aria-label="Cerrar panel de organizador"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-stone-300 transition hover:bg-white/15 hover:text-white"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="flex items-center gap-3 pr-10">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-400/15 text-amber-200">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <h2 id="organizer-modal-title" className="font-lore text-xl font-bold text-amber-50">
                  Panel del Organizador
                </h2>
                <p className="text-xs text-stone-400">
                  Gestiona inscritos y lanza el sorteo sin ver a quién le tocó cada quien.
                </p>
              </div>
            </div>

            {!unlockedPin ? (
              <form onSubmit={handleUnlockAdmin} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="admin-pin" className="block text-sm font-semibold text-amber-100">
                    PIN de Organizador
                  </label>
                  <input
                    id="admin-pin"
                    type="password"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Ingresa el PIN de organizador"
                    className="mt-2 w-full rounded-2xl border border-amber-300/20 bg-black/70 px-4 py-3 text-sm text-white placeholder-stone-500 outline-none focus:border-amber-300/60"
                  />
                </div>

                {adminError && (
                  <div className="rounded-xl border border-rose-400/35 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-200">
                    {adminError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={adminBusy}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 px-5 py-3 text-sm font-bold text-stone-950 transition hover:brightness-110 disabled:opacity-60"
                >
                  Desbloquear Panel
                </button>
              </form>
            ) : (
              <div className="mt-6 space-y-5">
                {adminError && (
                  <div className="rounded-xl border border-rose-400/35 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-200">
                    {adminError}
                  </div>
                )}
                {adminMessage && (
                  <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-2.5 text-xs text-emerald-200">
                    {adminMessage}
                  </div>
                )}

                {/* Backup links & delete controls */}
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">
                      Enlaces de respaldo ({adminParticipants.length})
                    </h3>
                    <span className="font-mono-tech text-[11px] text-stone-400">
                      Estado: {estado}
                    </span>
                  </div>

                  {adminParticipants.length === 0 ? (
                    <p className="mt-3 rounded-xl border border-white/10 bg-black/45 p-4 text-center text-xs text-stone-400">
                      No hay participantes registrados todavía.
                    </p>
                  ) : (
                    <ul className="mt-3 max-h-60 space-y-2 overflow-y-auto pr-1">
                      {adminParticipants.map((p) => {
                        const url = `${window.location.origin}/intercambio/${p.token}`
                        const isCopied = copiedToken === p.token
                        return (
                          <li
                            key={p.token}
                            className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/55 px-3 py-2"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-white">{p.nombre}</p>
                              <p className="truncate font-mono-tech text-[11px] text-stone-400">
                                /intercambio/{p.token}
                              </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  copyText(url, () => {
                                    setCopiedToken(p.token)
                                    window.setTimeout(
                                      () => setCopiedToken((c) => (c === p.token ? null : c)),
                                      2000
                                    )
                                  })
                                }
                                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-amber-200 transition hover:bg-white/10"
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="h-3 w-3 text-emerald-300" />
                                    Copiado
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" />
                                    Copiar
                                  </>
                                )}
                              </button>

                              {estado === 'ABIERTO' && (
                                <button
                                  type="button"
                                  disabled={adminBusy}
                                  onClick={() => handleDeleteParticipant(p.nombre)}
                                  title={`Eliminar a ${p.nombre}`}
                                  className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-rose-400/25 bg-rose-500/10 p-1.5 text-rose-300 transition hover:bg-rose-500/25 disabled:opacity-50"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row">
                  {estado === 'ABIERTO' && (
                    <button
                      type="button"
                      disabled={adminBusy || adminParticipants.length < 2}
                      onClick={handleSortear}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 px-4 py-3 text-sm font-bold text-stone-950 shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Shuffle className="h-4 w-4" />
                      Lanzar Sorteo al Azar
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={adminBusy}
                    onClick={handleReiniciar}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-rose-400/35 bg-rose-500/15 px-4 py-3 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/25 disabled:opacity-50"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Reiniciar Evento
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
