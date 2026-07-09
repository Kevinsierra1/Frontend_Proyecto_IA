import { ESupplierStatus } from '@/modules/suppliers/types/supplier.types'

export const SUPPLIER_STATUS_LABEL: Record<ESupplierStatus, string> = {
  [ESupplierStatus.ACTIVE]: 'Activo',
  [ESupplierStatus.INACTIVE]: 'Inactivo',
}

export const SUPPLIER_STATUS_VARIANT: Record<ESupplierStatus, 'success' | 'neutral'> = {
  [ESupplierStatus.ACTIVE]: 'success',
  [ESupplierStatus.INACTIVE]: 'neutral',
}

export const SUPPLIER_STATUS_OPTIONS = Object.values(ESupplierStatus).map((value) => ({
  value,
  label: SUPPLIER_STATUS_LABEL[value],
}))

export const DEFAULT_SUPPLIERS_PAGE_SIZE = 10
