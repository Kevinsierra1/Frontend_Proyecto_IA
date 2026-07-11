import { EProductStatus } from '@/modules/products/types/product.types'

export const PRODUCT_STATUS_LABEL: Record<EProductStatus, string> = {
  [EProductStatus.ACTIVE]: 'Activo',
  [EProductStatus.INACTIVE]: 'Inactivo',
}

export const PRODUCT_STATUS_OPTIONS = Object.values(EProductStatus).map((value) => ({
  value,
  label: PRODUCT_STATUS_LABEL[value],
}))

export const DEFAULT_PRODUCT_PAGE_SIZE = 10
