export type FounderTier = 'monarca' | 'masterchef' | 'bufon'

export interface Founder {
  id: string
  code: string
  name: string
  role: string
  tier: FounderTier
  avatar: string
  discordTag: string
  quote: string
  specialty: string
  initials: string
  accentFrom: string
  accentTo: string
}

/**
 * Configura aquí los tags permanentes de Discord del Alto Mando
 * antes de desplegar tu repositorio en GitHub / ZentexNode.
 * Los administradores también pueden previsualizar ediciones en vivo desde /fundadores.
 */
export const DEFAULT_FOUNDERS: Founder[] = [
  {
    id: 'lia',
    code: 'MNR-01',
    name: 'Lia',
    role: 'Monarca',
    tier: 'monarca',
    avatar: '/images/fundadores/lia.png',
    discordTag: '@lia.amigus',
    quote:
      'La corona no se impone, se gana cuidando a la tripulación... y ganando las votaciones en El Tribunal.',
    specialty: 'Dirección Real · Armonía de la Corte',
    initials: 'LI',
    accentFrom: '#F59E0B',
    accentTo: '#A855F7',
  },
  {
    id: 'kevin',
    code: 'MNR-02',
    name: 'Kevin',
    role: 'Monarca',
    tier: 'monarca',
    avatar: '/images/fundadores/kevin.png',
    discordTag: '@kevin.amigus',
    quote:
      'Si el servidor corre fino, el Faro brilla y nadie está expulsando inocentes por error, entonces fue una buena noche.',
    specialty: 'Arquitectura · Sistemas & Luminara MC',
    initials: 'KV',
    accentFrom: '#FBBF24',
    accentTo: '#9333EA',
  },
  {
    id: 'thiago',
    code: 'MNR-03',
    name: 'Thiago',
    role: 'Monarca',
    tier: 'monarca',
    avatar: '/images/fundadores/thiago.png',
    discordTag: '@thiago.amigus',
    quote:
      'En AmigUs entramos por una partida rápida y terminamos haciendo historia hasta las 3 de la mañana.',
    specialty: 'Estrategia · Eventos & Convivencia',
    initials: 'TH',
    accentFrom: '#F59E0B',
    accentTo: '#7C3AED',
  },
  {
    id: 'erick',
    code: 'MNR-04',
    name: 'Erick',
    role: 'Monarca',
    tier: 'monarca',
    avatar: '/images/fundadores/erick.png',
    discordTag: '@erick.amigus',
    quote:
      'Veredicto del Alto Mando: cero dramas tóxicos, cien por ciento chismesito sano y lealtad entre amigos.',
    specialty: 'Orden del Reino · El Tribunal',
    initials: 'ER',
    accentFrom: '#FCD34D',
    accentTo: '#A855F7',
  },
  {
    id: 'luis',
    code: 'CHEF-05',
    name: 'Luis / Alex',
    role: 'Lord MasterChef (Admin)',
    tier: 'masterchef',
    avatar: '/images/fundadores/luis.png',
    discordTag: '@luis.masterchef',
    quote:
      'Aquí nadie juega con el estómago vacío: mantengo encendido el fogón real para servir los mejores banquetes del reino.',
    specialty: 'Banquete Real · Sazón & Logística',
    initials: 'LA',
    accentFrom: '#F59E0B',
    accentTo: '#EA580C',
  },
  {
    id: 'meru',
    code: 'JST-06',
    name: 'Meru',
    role: 'El Bufón (Admin)',
    tier: 'bufon',
    avatar: '/images/fundadores/meru.png',
    discordTag: '@meru.bufon',
    quote:
      'Especialista certificado en caos controlado, remates inesperados y romper el hielo en menos de cinco segundos.',
    specialty: 'Caos Controlado · Humor & Pan y Circus',
    initials: 'MR',
    accentFrom: '#22D3EE',
    accentTo: '#EC4899',
  },
]
