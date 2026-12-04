export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-slate-950/60 transition-colors">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-cyan-400/25 bg-slate-950">
                <img
                  src="/images/logo-amigus.jpg"
                  alt="Logo de AmigUs"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-display text-lg font-bold tracking-wide text-white">
                AmigUs
              </span>
            </div>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              Si quieres pasar el tiempo, divertirte, pasarla bien, y conocer personas este es tu
              lugar ideal, dale la oportunidad a esta hermosa comunidad.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Comunidad AmigUs · Among Us &amp; Luminara MC.</p>
          <p className="text-slate-400">
            Sitio creado por <span className="font-semibold text-cyan-300">Kevinsan</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
