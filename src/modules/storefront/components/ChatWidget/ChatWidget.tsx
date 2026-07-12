import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { MessageCircle, Send, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { useChatAssistant } from '@/modules/storefront/hooks'
import { useChatStore } from '@/shared/store/chat.store'
import { useCustomerAuthStore } from '@/shared/store/customerAuth.store'

export function ChatWidget() {
  const isOpen = useChatStore((state) => state.isOpen)
  const setOpen = useChatStore((state) => state.setOpen)
  const messages = useChatStore((state) => state.messages)
  const isAuthenticated = useCustomerAuthStore((state) => state.isAuthenticated)
  const { sendMessage, isSending } = useChatAssistant()

  const [draft, setDraft] = useState('')
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!listRef.current) return
    listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, isSending])

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!draft.trim() || isSending) return
    sendMessage(draft)
    setDraft('')
  }

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-3 sm:right-6">
      {isOpen && (
        <div className="flex h-[28rem] w-[calc(100vw-2rem)] max-w-96 flex-col overflow-hidden rounded-card border bg-card shadow-card">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-foreground">Asistente SmartLiquor</p>
              <p className="text-xs text-muted-foreground">Pregunta por productos, stock o compra aquí</p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Cerrar chat"
              onClick={() => setOpen(false)}
            >
              <X className="size-4" />
            </Button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
            {messages.length === 0 && (
              <p className="rounded-2xl bg-muted px-3 py-2 text-sm text-muted-foreground">
                ¡Hola! Soy el asistente de SmartLiquor. Puedo ayudarte a buscar productos, revisar
                disponibilidad y completar tu compra. ¿En qué te ayudo?
              </p>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={cn('flex flex-col', message.role === 'customer' ? 'items-end' : 'items-start')}
              >
                <div
                  className={cn(
                    'max-w-[85%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap',
                    message.role === 'customer'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground',
                  )}
                >
                  {message.text}
                </div>
                {message.invoiceNumber && (
                  <span className="mt-1 rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                    Factura generada: {message.invoiceNumber}
                  </span>
                )}
                {message.requiresLogin && !isAuthenticated && (
                  <Button asChild size="sm" variant="outline" className="mt-1" onClick={() => setOpen(false)}>
                    <Link to="/tienda/login">Iniciar sesión</Link>
                  </Button>
                )}
              </div>
            ))}

            {isSending && (
              <div className="flex items-start">
                <div className="flex items-center gap-1 rounded-2xl bg-muted px-3 py-2">
                  <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t p-3">
            <Input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Escribe tu mensaje..."
              aria-label="Mensaje para el asistente"
              disabled={isSending}
            />
            <Button type="submit" size="icon" aria-label="Enviar mensaje" disabled={isSending || !draft.trim()}>
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      )}

      <Button
        type="button"
        size="icon"
        rounded
        aria-label={isOpen ? 'Cerrar chat' : 'Abrir chat con el asistente'}
        className="size-14 shadow-card"
        onClick={() => setOpen(!isOpen)}
      >
        {isOpen ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </Button>
    </div>
  )
}
