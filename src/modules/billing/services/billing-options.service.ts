import { http } from '@/services/http'

export interface IBillingCustomerOption {
  id: string
  name: string
  document: string
}

export const billingOptionsService = {
  async searchCustomers(search: string): Promise<IBillingCustomerOption[]> {
    const { data } = await http.get<IBillingCustomerOption[]>('/customers/options', { params: { search } })
    return data
  },
}
