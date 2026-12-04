export interface NavItemConfig {
  to: string
  label: string
  end?: boolean
  visible: boolean
}

export const NAV_ITEMS: NavItemConfig[] = [
  { to: '/', label: 'Inicio', end: true, visible: true },
  // Cambia visible a `false` cuando termine diciembre para ocultar el evento del menú
  { to: '/intercambio', label: 'Juego del Ángel', end: false, visible: true },
]
