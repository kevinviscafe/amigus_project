export type GameCategory = 'Todos' | 'Party' | 'Survival' | 'Competitivo' | 'Eventos'

export interface GameEntry {
  id: string
  title: string
  subtitle: string
  categories: Exclude<GameCategory, 'Todos'>[]
  image: string
  badge: string
  players: string
  schedule: string
  highlight: string
  description: string
  tags: string[]
  accent: 'cyan' | 'gold' | 'rose' | 'violet' | 'emerald'
  internalLink?: {
    to: string
    label: string
  }
}

export const GAME_CATEGORIES: GameCategory[] = [
  'Todos',
  'Party',
  'Survival',
  'Competitivo',
  'Eventos',
]

export const GAMES_CATALOG: GameEntry[] = [
  {
    id: 'among-us',
    title: 'Among Us',
    subtitle: 'Donde nació la leyenda de AmigUs',
    categories: ['Party', 'Competitivo'],
    image: '/images/juegos/among-us.png',
    badge: 'Chat de Proximidad',
    players: '8 – 15 tripulantes',
    schedule: 'Noches clásicas y especiales',
    highlight: 'Salas privadas con Chat de Proximidad, roles custom y debates intensos en El Tribunal.',
    description:
      'Nuestro punto de origen. Jugamos salas privadas con voz por proximidad donde escuchar un paso sospechoso en Electricidad cambia todo el rumbo de la partida. Entre alianzas dudosas y juicios legendarios en El Tribunal, nadie está completamente a salvo.',
    tags: ['Chat de Proximidad', 'El Tribunal', 'Roles Custom', 'Sospecha Máxima'],
    accent: 'rose',
  },
  {
    id: 'minecraft-luminara',
    title: 'Minecraft — Luminara MC',
    subtitle: 'Nuestro servidor Survival Crossplay oficial',
    categories: ['Survival'],
    image: '/images/juegos/minecraft.png',
    badge: 'Servidor Propio 24/7',
    players: 'Java & Bedrock',
    schedule: 'Abierto 24/7',
    highlight: 'Reconstrucción pacífica alrededor de El Faro, oficios (/trabajos), economía, protecciones y voz por proximidad.',
    description:
      'El hogar cúbico de AmigUs. Un mundo Survival enfocado en la luz, la cooperación y proyectos comunitarios sin estrés. Ya juegues desde PC, consola o móvil, puedes construir tu legado junto al resto de habitantes de Luminara.',
    tags: ['Crossplay', '/trabajos', 'Protecciones', 'Voz por Proximidad'],
    accent: 'gold',
    internalLink: {
      to: '/luminara',
      label: 'Explorar Luminara MC',
    },
  },
  {
    id: 'roblox',
    title: 'Roblox',
    subtitle: 'Minijuegos, terror cooperativo y puro descontrol',
    categories: ['Party', 'Survival', 'Competitivo'],
    image: '/images/juegos/roblox.png',
    badge: 'Caos Multigénero',
    players: '4 – 16 jugadores',
    schedule: 'Sesiones espontáneas',
    highlight: 'Desde carreras de obbys y duelos competitivos hasta mapas de terror donde todos gritan al mismo tiempo.',
    description:
      'Cuando el grupo busca variedad instantánea sin complicaciones, saltamos a Roblox. Pasamos de sobrevivir juntos a monstruos en cooperativo a traicionarnos en el último salto de una carrera imposible.',
    tags: ['Cooperativo', 'Terror & Risas', 'Minijuegos', 'Competitivo Casual'],
    accent: 'cyan',
  },
  {
    id: 'party-games',
    title: 'Drawful & Party Games',
    subtitle: 'Fábrica oficial de memes internos',
    categories: ['Party', 'Eventos'],
    image: '/images/juegos/party-games.png',
    badge: 'Pan y Circus',
    players: '4 – 12 jugadores',
    schedule: 'Fines de semana de Pan y Circus',
    highlight: 'Drawful, Gartic Phone, Jackbox y trivias disparatadas con cero piedad para los dibujos mal hechos.',
    description:
      'No necesitas ser artista ni tener reflejos de esports: solo creatividad cuestionable y ganas de reírte sin parar. La mayoría de los stickers y frases legendarias del Discord salieron de estas noches.',
    tags: ['Drawful', 'Gartic Phone', 'Jackbox', 'Humor Interno'],
    accent: 'violet',
  },
  {
    id: 'cine-karaoke',
    title: 'Noches de Cine, Karaoke & Chismesito',
    subtitle: 'El lado más relajado de nuestra comunidad',
    categories: ['Eventos'],
    image: '/images/juegos/cine-karaoke.png',
    badge: 'Evento Comunitario',
    players: 'Sala abierta del Discord',
    schedule: 'Veladas programadas',
    highlight: 'Películas comentadas en vivo, micrófono abierto de Karaoke y sesiones oficiales de Chismesito nocturno.',
    description:
      'Porque no todo es apretar botones: nos reunimos en voz para ver pelis, series, cantar a todo pulmón sin juzgar afinación y ponernos al día con el chismesito de la semana mientras cae la noche.',
    tags: ['Watch Party', 'Karaoke', 'Chismesito', 'Ambiente Chill'],
    accent: 'emerald',
  },
]
