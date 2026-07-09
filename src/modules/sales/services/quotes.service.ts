import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type { TQuoteFormValues } from '@/modules/sales/schemas/quote.schema'
import type { IQuote, IQuoteFilters, IQuoteListItem } from '@/modules/sales/types/quote.types'

export interface IListParams {
  page: number
  pageSize: number
}

export type TListQuotesParams = IListParams & IQuoteFilters

export const quotesService = {
  async list(params: TListQuotesParams): Promise<IPaginatedResponse<IQuoteListItem>> {
    const { data } = await http.get<IPaginatedResponse<IQuoteListItem>>('/quotes', { params })
    return data
  },

  async getById(id: string): Promise<IQuote> {
    const { data } = await http.get<IQuote>(`/quotes/${id}`)
    return data
  },

  async create(values: TQuoteFormValues): Promise<IQuote> {
    const { data } = await http.post<IQuote>('/quotes', values)
    return data
  },

  async convertToSale(id: string): Promise<{ saleId: string }> {
    const { data } = await http.post<{ saleId: string }>(`/quotes/${id}/convert`)
    return data
  },

  async voidQuote(id: string): Promise<void> {
    await http.post(`/quotes/${id}/void`)
  },
}
