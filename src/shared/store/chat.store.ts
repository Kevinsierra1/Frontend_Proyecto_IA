import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import type { IChatMessage } from '@/modules/storefront/types/chat.types'

interface ChatState {
  sessionId: string
  isOpen: boolean
  messages: IChatMessage[]
  setOpen: (open: boolean) => void
  addMessage: (message: Omit<IChatMessage, 'id'>) => void
  resetConversation: () => void
}

/**
 * Persisted to sessionStorage (not localStorage): the chatbot's own sessions expire after
 * `SESSION_TTL_SECONDS` (30 min) server-side, so tying the client-side transcript to the tab's
 * lifetime — not surviving a browser restart — matches that lifetime more closely.
 */
export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      sessionId: crypto.randomUUID(),
      isOpen: false,
      messages: [],
      setOpen: (open) => set({ isOpen: open }),
      addMessage: (message) =>
        set({ messages: [...get().messages, { ...message, id: crypto.randomUUID() }] }),
      resetConversation: () => set({ sessionId: crypto.randomUUID(), messages: [] }),
    }),
    {
      name: 'smartliquor-storefront-chat',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
)
