import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { DEFAULT_FOUNDERS, type Founder } from '../data/founders'

const STORAGE_KEY = 'amigus_founder_discord_tags_v1'

interface CommunityContextValue {
  isInviteModalOpen: boolean
  highlightedFounderId: string | null
  openInviteModal: (founderId?: string) => void
  closeInviteModal: () => void
  founders: Founder[]
  updateFounderTag: (id: string, discordTag: string) => void
  resetFounderTags: () => void
  hasCustomTags: boolean
}

const CommunityContext = createContext<CommunityContextValue | null>(null)

function loadSavedTags(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return typeof parsed === 'object' && parsed !== null ? parsed : {}
  } catch {
    return {}
  }
}

export function CommunityProvider({ children }: { children: ReactNode }) {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false)
  const [highlightedFounderId, setHighlightedFounderId] = useState<string | null>(null)
  const [customTags, setCustomTags] = useState<Record<string, string>>(() => loadSavedTags())

  useEffect(() => {
    try {
      if (Object.keys(customTags).length === 0) {
        window.localStorage.removeItem(STORAGE_KEY)
      } else {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customTags))
      }
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [customTags])

  const founders = useMemo(
    () =>
      DEFAULT_FOUNDERS.map((founder) => ({
        ...founder,
        discordTag: customTags[founder.id] ?? founder.discordTag,
      })),
    [customTags]
  )

  const openInviteModal = (founderId?: string) => {
    setHighlightedFounderId(founderId ?? null)
    setIsInviteModalOpen(true)
  }

  const closeInviteModal = () => {
    setIsInviteModalOpen(false)
    setHighlightedFounderId(null)
  }

  const updateFounderTag = (id: string, discordTag: string) => {
    const cleaned = discordTag.trim()
    setCustomTags((prev) => {
      const next = { ...prev }
      const original = DEFAULT_FOUNDERS.find((f) => f.id === id)?.discordTag
      if (!cleaned || cleaned === original) {
        delete next[id]
      } else {
        next[id] = cleaned.startsWith('@') ? cleaned : `@${cleaned}`
      }
      return next
    })
  }

  const resetFounderTags = () => {
    setCustomTags({})
  }

  return (
    <CommunityContext.Provider
      value={{
        isInviteModalOpen,
        highlightedFounderId,
        openInviteModal,
        closeInviteModal,
        founders,
        updateFounderTag,
        resetFounderTags,
        hasCustomTags: Object.keys(customTags).length > 0,
      }}
    >
      {children}
    </CommunityContext.Provider>
  )
}

export function useCommunity() {
  const ctx = useContext(CommunityContext)
  if (!ctx) {
    throw new Error('useCommunity debe usarse dentro de CommunityProvider')
  }
  return ctx
}
