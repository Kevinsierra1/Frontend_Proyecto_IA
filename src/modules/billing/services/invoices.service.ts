import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type { IInvoice, IInvoiceFilters, IInvoiceListItem } from '@/modules/billing/types/invoice.types'
import type { TResendInvoiceFormValues } from '@/modules/billing/schemas/resend-invoice.schema'

export interface IListInvoicesParams extends IInvoiceFilters {
  page: number
  pageSize: number
}

export const invoicesService = {
  async list(params: IListInvoicesParams): Promise<IPaginatedResponse<IInvoiceListItem>> {
    const { data } = await http.get<IPaginatedResponse<IInvoiceListItem>>('/billing/invoices', { params })
    return data
  },

  async getById(id: string): Promise<IInvoice> {
    const { data } = await http.get<IInvoice>(`/billing/invoices/${id}`)
    return data
  },

  async void(id: string): Promise<void> {
    await http.post(`/billing/invoices/${id}/void`)
  },

  async resend(id: string, values: TResendInvoiceFormValues): Promise<void> {
    await http.post(`/billing/invoices/${id}/resend`, values)
  },

  async downloadPdf(id: string): Promise<Blob> {
    const { data } = await http.get<Blob>(`/billing/invoices/${id}/pdf`, { responseType: 'blob' })
    return data
  },
}
