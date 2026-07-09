import { ECustomerDocumentType, ECustomerStatus } from '@/modules/customers/types/customer.types'

export const CUSTOMER_DOCUMENT_TYPE_LABEL: Record<ECustomerDocumentType, string> = {
  [ECustomerDocumentType.CC]: 'Cédula de ciudadanía',
  [ECustomerDocumentType.CE]: 'Cédula de extranjería',
  [ECustomerDocumentType.NIT]: 'NIT',
  [ECustomerDocumentType.PASSPORT]: 'Pasaporte',
}

export const CUSTOMER_DOCUMENT_TYPE_OPTIONS = Object.values(ECustomerDocumentType).map((value) => ({
  value,
  label: CUSTOMER_DOCUMENT_TYPE_LABEL[value],
}))

export const CUSTOMER_STATUS_LABEL: Record<ECustomerStatus, string> = {
  [ECustomerStatus.ACTIVE]: 'Activo',
  [ECustomerStatus.INACTIVE]: 'Inactivo',
}

export const CUSTOMER_STATUS_VARIANT: Record<ECustomerStatus, 'success' | 'neutral'> = {
  [ECustomerStatus.ACTIVE]: 'success',
  [ECustomerStatus.INACTIVE]: 'neutral',
}

export const CUSTOMER_STATUS_OPTIONS = Object.values(ECustomerStatus).map((value) => ({
  value,
  label: CUSTOMER_STATUS_LABEL[value],
}))

export const DEFAULT_CUSTOMERS_PAGE_SIZE = 10
