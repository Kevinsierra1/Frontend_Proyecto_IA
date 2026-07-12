export interface IChatSendPayload {
  sessionId: string
  message: string
}

export interface IChatSendResponse {
  response: string
  state: string
  invoiceNumber: string | null
  saleOrigin: string | null
  requiresLogin: boolean
}

export type ChatMessageRole = 'customer' | 'assistant'

export interface IChatMessage {
  id: string
  role: ChatMessageRole
  text: string
  invoiceNumber?: string | null
  requiresLogin?: boolean
}
