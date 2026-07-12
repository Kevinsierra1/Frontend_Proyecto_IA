import { create } from 'zustand'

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
 * Deliberately NOT persisted (no sessionStorage) — a persisted transcript survived plain page
 * reloads, so reloading `/tienda` (or opening it fresh) kept showing the previous visitor's
 * conversation and, worse, reused their `sessionId`: the chatbot's own session state
 * (selected product, purchase step) is keyed only by `sessionId` and is never customer-scoped, so a
 * reused id let a new visitor inherit — and could have let them confirm — someone else's in-progress
 * purchase. In-memory state still survives client-side navigation between `/tienda/*` pages (no
 * module reload happens), which is the only continuity actually wanted.
 */
export const useChatStore = create<ChatState>()((set, get) => ({
  sessionId: crypto.randomUUID(),
  isOpen: false,
  messages: [],
  setOpen: (open) => set({ isOpen: open }),
  addMessage: (message) => set({ messages: [...get().messages, { ...message, id: crypto.randomUUID() }] }),
  resetConversation: () => set({ sessionId: crypto.randomUUID(), messages: [] }),
}))
