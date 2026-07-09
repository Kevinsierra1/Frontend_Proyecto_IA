import { ELiquorType, EProductStatus } from '@/modules/products/types/product.types'

export const PRODUCT_STATUS_LABEL: Record<EProductStatus, string> = {
  [EProductStatus.ACTIVE]: 'Activo',
  [EProductStatus.INACTIVE]: 'Inactivo',
}

export const PRODUCT_STATUS_OPTIONS = Object.values(EProductStatus).map((value) => ({
  value,
  label: PRODUCT_STATUS_LABEL[value],
}))

export const LIQUOR_TYPE_LABEL: Record<ELiquorType, string> = {
  [ELiquorType.WHISKY]: 'Whisky',
  [ELiquorType.RON]: 'Ron',
  [ELiquorType.VODKA]: 'Vodka',
  [ELiquorType.GINEBRA]: 'Ginebra',
  [ELiquorType.TEQUILA]: 'Tequila',
  [ELiquorType.VINO]: 'Vino',
  [ELiquorType.CERVEZA]: 'Cerveza',
  [ELiquorType.AGUARDIENTE]: 'Aguardiente',
  [ELiquorType.BRANDY]: 'Brandy',
  [ELiquorType.LICOR]: 'Licor',
  [ELiquorType.OTRO]: 'Otro',
}

export const LIQUOR_TYPE_OPTIONS = Object.values(ELiquorType).map((value) => ({
  value,
  label: LIQUOR_TYPE_LABEL[value],
}))

export const PRODUCT_STOCK_FILTER_OPTIONS = [
  { value: 'all', label: 'Todos' },
  { value: 'critical', label: 'Stock crítico' },
  { value: 'out', label: 'Agotado' },
] as const

export const DEFAULT_PRODUCT_PAGE_SIZE = 10
