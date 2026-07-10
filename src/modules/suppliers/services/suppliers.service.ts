import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type {
  ISupplier,
  ISupplierFilters,
  ISupplierHistoryEvent,
  ISupplierListItem,
  ISupplierOption,
  ISupplierPurchaseSummary,
  ISupplierStats,
  ISupplierSuppliedProduct,
} from '@/modules/suppliers/types/supplier.types'
import type { TSupplierFormValues } from '@/modules/suppliers/schemas/supplier.schema'

export interface IListSuppliersParams extends ISupplierFilters {
  page: number
  pageSize: number
}

export const suppliersService = {
  async list(params: IListSuppliersParams): Promise<IPaginatedResponse<ISupplierListItem>> {
    const { data } = await http.get<IPaginatedResponse<ISupplierListItem>>('/suppliers', { params })
    return data
  },

  async getById(id: string): Promise<ISupplier> {
    const { data } = await http.get<ISupplier>(`/suppliers/${id}`)
    return data
  },

  async create(values: TSupplierFormValues): Promise<ISupplier> {
    const { data: created } = await http.post<ISupplier>('/suppliers', {
      taxId: values.nit,
      businessName: values.name,
      commercialName: null,
      email: values.email,
      phone: values.phone,
      website: null,
      paymentTerms: values.paymentTerms,
      deliveryTime: values.deliveryTime,
      notes: values.notes,
    })

    if (values.contactName) {
      await http.post(`/suppliers/${created.id}/contacts`, {
        fullName: values.contactName,
        position: null,
        email: values.email,
        phone: values.phone,
      })
    }

    if (values.country && values.city && values.address) {
      await http.post(`/suppliers/${created.id}/addresses`, {
        country: values.country,
        department: values.department,
        city: values.city,
        addressLine: values.address,
        postalCode: null,
      })
    }

    if (!values.contactName && !(values.country && values.city && values.address)) {
      return created
    }

    return this.getById(created.id)
  },

  async update(id: string, values: TSupplierFormValues): Promise<ISupplier> {
    const { data } = await http.put<ISupplier>(`/suppliers/${id}`, {
      businessName: values.name,
      commercialName: null,
      email: values.email,
      phone: values.phone,
      website: null,
      paymentTerms: values.paymentTerms,
      deliveryTime: values.deliveryTime,
      notes: values.notes,
    })
    return data
  },

  async deactivate(id: string): Promise<void> {
    await http.post(`/suppliers/${id}/deactivate`)
  },

  async searchOptions(search: string): Promise<ISupplierOption[]> {
    const { data } = await http.get<ISupplierOption[]>('/suppliers/options', { params: { search } })
    return data
  },

  async getStats(id: string): Promise<ISupplierStats> {
    const { data } = await http.get<ISupplierStats>(`/suppliers/${id}/stats`)
    return data
  },

  async getPurchases(id: string): Promise<ISupplierPurchaseSummary[]> {
    const { data } = await http.get<ISupplierPurchaseSummary[]>(`/suppliers/${id}/purchases`)
    return data
  },

  async getSuppliedProducts(id: string): Promise<ISupplierSuppliedProduct[]> {
    const { data } = await http.get<ISupplierSuppliedProduct[]>(`/suppliers/${id}/products`)
    return data
  },

  async getHistory(id: string): Promise<ISupplierHistoryEvent[]> {
    const { data } = await http.get<ISupplierHistoryEvent[]>(`/suppliers/${id}/history`)
    return data
  },
}
