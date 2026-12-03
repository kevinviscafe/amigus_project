export const LUMINARA_SERVER = {
  name: 'Luminara MC',
  ip: 'miamigc.zentexnode.com',
  bedrockPort: '25066',
  statusApiUrl: 'https://api.mcsrvstat.us/3/miamigc.zentexnode.com',
  edition: 'Java & Bedrock Crossplay',
} as const

export interface LuminaraLoreChapter {
  roman: string
  title: string
  subtitle: string
  text: string
}

export const LUMINARA_LORE: LuminaraLoreChapter[] = [
  {
    roman: 'I',
    title: 'La Caída de la Luz',
    subtitle: 'Cuando la penumbra cubrió las tierras antiguas',
    text: 'Hubo un tiempo en que los reinos brillaban en armonía, hasta que la discordia fragmentó el resplandor original. Las aldeas quedaron silenciosas, los caminos se cubrieron de niebla y el mundo aguardó a quienes tuvieran el corazón para volver a encenderlo.',
  },
  {
    roman: 'II',
    title: 'El Despertar de El Faro',
    subtitle: 'El corazón dorado de Luminara',
    text: 'En el centro del valle resurgió El Faro: una columna de luz dorada y blanca capaz de mantener a raya las sombras. Su llama no depende de la magia antigua, sino de la cooperación, el comercio justo y las obras levantadas en comunidad.',
  },
  {
    roman: 'III',
    title: 'El Deber de los Habitantes',
    subtitle: 'Ser la luz del nuevo mundo',
    text: 'Cada viajero que cruza hacia Luminara asume una promesa sencilla: construir en paz, ayudar al vecino, honrar su oficio y expandir las linternas más allá del horizonte. Aquí no competimos por destruir; nos unimos para devolverle la luz al mundo.',
  },
]

export interface LuminaraFeature {
  id: string
  title: string
  command?: string
  description: string
}

export const LUMINARA_FEATURES: LuminaraFeature[] = [
  {
    id: 'crossplay',
    title: 'Crossplay Java & Bedrock',
    description:
      'Juega desde PC (Java), consolas o dispositivos móviles (Bedrock) en el mismo mundo persistente sin divisiones.',
  },
  {
    id: 'trabajos',
    title: 'Oficios y Progresión',
    command: '/trabajos',
    description:
      'Elige tu vocación como minero, constructor, agricultor, leñador o explorador y obtén recompensas por tu aporte al reino.',
  },
  {
    id: 'economia',
    title: 'Economía Comunitaria',
    description:
      'Sistema económico equilibrado con mercado entre jugadores, tiendas de aldea y proyectos colectivos financiados por la comunidad.',
  },
  {
    id: 'protecciones',
    title: 'Protecciones de Terreno',
    description:
      'Asegura tus bases, granjas y cofres con protecciones sencillas para construir con tranquilidad total y cero griefing.',
  },
  {
    id: 'voz',
    title: 'Voz por Proximidad',
    description:
      'Conversa de forma natural al cruzarte con otros habitantes en la plaza, una mina o durante una expedición nocturna.',
  },
  {
    id: 'paz',
    title: 'Reconstrucción Pacífica',
    description:
      'Un entorno colaborativo pensado para relajarse, diseñar aldeas temáticas, compartir recursos y celebrar eventos bajo El Faro.',
  },
]

export interface LuminaraGalleryItem {
  id: string
  title: string
  caption: string
  src: string
  tag: string
}

export const LUMINARA_GALLERY: LuminaraGalleryItem[] = [
  {
    id: 'faro',
    title: 'El Faro de Luminara',
    caption: 'La torre central que guía a cada viajero desde cualquier punto del horizonte.',
    src: '/images/luminara/faro.png',
    tag: 'Monumento Central',
  },
  {
    id: 'spawn',
    title: 'Plaza del Spawn',
    caption: 'Punto de encuentro, tablón de misiones, mercado inicial y bienvenida para nuevos habitantes.',
    src: '/images/luminara/spawn.png',
    tag: 'Zona Segura',
  },
  {
    id: 'aldea',
    title: 'Aldeas & Proyectos',
    caption: 'Caminos iluminados, granjas comunitarias y construcciones levantadas entre amigos.',
    src: '/images/luminara/aldea.png',
    tag: 'Comunidad',
  },
  {
    id: 'noche',
    title: 'Noches Bajo las Linternas',
    caption: 'Cuando cae la noche en Luminara, cada farol encendido recuerda que nadie construye solo.',
    src: '/images/luminara/noche.png',
    tag: 'Atmósfera',
  },
]
