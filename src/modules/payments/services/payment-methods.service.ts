import { http } from '@/services/http'
import type { IPaymentMethodConfig } from '@/modules/payments/types/payment-method.types'
import type { TPaymentMethodFormValues } from '@/modules/payments/schemas/payment-method.schema'

export const paymentMethodsService = {
  async list(): Promise<IPaymentMethodConfig[]> {
    const { data } = await http.get<IPaymentMethodConfig[]>('/payments/methods')
    return data
  },

  async create(values: TPaymentMethodFormValues): Promise<IPaymentMethodConfig> {
    const { data } = await http.post<IPaymentMethodConfig>('/payments/methods', values)
    return data
  },

  async update(id: string, values: TPaymentMethodFormValues): Promise<IPaymentMethodConfig> {
    const { data } = await http.put<IPaymentMethodConfig>(`/payments/methods/${id}`, values)
    return data
  },

  async toggleEnabled(id: string, enabled: boolean): Promise<void> {
    await http.post(`/payments/methods/${id}/toggle`, { enabled })
  },
}
