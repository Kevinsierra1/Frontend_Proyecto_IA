import { EPurchaseOrderStatus, EReturnStatus } from '@/modules/purchases/types/purchase.types'

export const PURCHASE_ORDER_STATUS_LABEL: Record<EPurchaseOrderStatus, string> = {
  [EPurchaseOrderStatus.DRAFT]: 'Borrador',
  [EPurchaseOrderStatus.PENDING]: 'Pendiente',
  [EPurchaseOrderStatus.APPROVED]: 'Aprobada',
  [EPurchaseOrderStatus.PARTIALLY_RECEIVED]: 'Parcialmente recibida',
  [EPurchaseOrderStatus.RECEIVED]: 'Recibida',
  [EPurchaseOrderStatus.CANCELLED]: 'Cancelada',
}

export const PURCHASE_ORDER_STATUS_OPTIONS = Object.values(EPurchaseOrderStatus).map((value) => ({
  value,
  label: PURCHASE_ORDER_STATUS_LABEL[value],
}))

export const PURCHASE_ORDER_STATUS_VARIANT: Record<
  EPurchaseOrderStatus,
  'neutral' | 'warning' | 'success' | 'info' | 'danger'
> = {
  [EPurchaseOrderStatus.DRAFT]: 'neutral',
  [EPurchaseOrderStatus.PENDING]: 'warning',
  [EPurchaseOrderStatus.APPROVED]: 'info',
  [EPurchaseOrderStatus.PARTIALLY_RECEIVED]: 'warning',
  [EPurchaseOrderStatus.RECEIVED]: 'success',
  [EPurchaseOrderStatus.CANCELLED]: 'danger',
}

export const RETURN_STATUS_LABEL: Record<EReturnStatus, string> = {
  [EReturnStatus.PENDING]: 'Pendiente',
  [EReturnStatus.APPROVED]: 'Aprobada',
  [EReturnStatus.REJECTED]: 'Rechazada',
}

export const RETURN_STATUS_VARIANT: Record<EReturnStatus, 'warning' | 'success' | 'danger'> = {
  [EReturnStatus.PENDING]: 'warning',
  [EReturnStatus.APPROVED]: 'success',
  [EReturnStatus.REJECTED]: 'danger',
}

export const DEFAULT_PURCHASES_PAGE_SIZE = 10
