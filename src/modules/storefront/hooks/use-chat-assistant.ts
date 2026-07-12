import { useMutation } from '@tanstack/react-query'

import { chatService } from '@/modules/storefront/services/chat.service'
import { useChatStore } from '@/shared/store/chat.store'

export function useChatAssistant() {
  const sessionId = useChatStore((state) => state.sessionId)
  const addMessage = useChatStore((state) => state.addMessage)

  const mutation = useMutation({
    mutationFn: (message: string) => chatService.sendMessage({ sessionId, message }),
    onSuccess: (result) => {
      addMessage({
        role: 'assistant',
        text: result.response,
        invoiceNumber: result.invoiceNumber,
        requiresLogin: result.requiresLogin,
      })
    },
    onError: () => {
      addMessage({
        role: 'assistant',
        text: 'No pude conectar con el asistente en este momento. Intenta de nuevo en unos segundos.',
      })
    },
    meta: { silent: true },
  })

  const sendMessage = (message: string) => {
    const trimmed = message.trim()
    if (!trimmed) return
    addMessage({ role: 'customer', text: trimmed })
    mutation.mutate(trimmed)
  }

  return { sendMessage, isSending: mutation.isPending }
}
