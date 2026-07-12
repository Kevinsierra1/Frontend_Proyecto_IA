import { storefrontHttp } from '@/services/storefrontHttp'
import type { IChatSendPayload, IChatSendResponse } from '@/modules/storefront/types/chat.types'

export const chatService = {
  async sendMessage(payload: IChatSendPayload): Promise<IChatSendResponse> {
    const { data } = await storefrontHttp.post<IChatSendResponse>('/storefront/chat', payload)
    return data
  },
}
