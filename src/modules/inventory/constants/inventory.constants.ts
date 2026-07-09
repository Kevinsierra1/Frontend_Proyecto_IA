import {
  EAdjustmentStatus,
  ELotStatus,
  EMovementType,
  EStockStatus,
} from '@/modules/inventory/types/inventory.types'

export const STOCK_STATUS_LABEL: Record<EStockStatus, string> = {
  [EStockStatus.NORMAL]: 'Normal',
  [EStockStatus.LOW]: 'Stock bajo',
  [EStockStatus.CRITICAL]: 'Crítico',
  [EStockStatus.OUT]: 'Agotado',
}

export const STOCK_STATUS_OPTIONS = Object.values(EStockStatus).map((value) => ({
  value,
  label: STOCK_STATUS_LABEL[value],
}))

export const MOVEMENT_TYPE_LABEL: Record<EMovementType, string> = {
  [EMovementType.PURCHASE]: 'Compra',
  [EMovementType.SALE]: 'Venta',
  [EMovementType.ADJUSTMENT]: 'Ajuste',
  [EMovementType.RETURN]: 'Devolución',
  [EMovementType.TRANSFER]: 'Traslado',
  [EMovementType.WASTE]: 'Merma',
  [EMovementType.CORRECTION]: 'Corrección',
}

export const MOVEMENT_TYPE_OPTIONS = Object.values(EMovementType).map((value) => ({
  value,
  label: MOVEMENT_TYPE_LABEL[value],
}))

export const LOT_STATUS_LABEL: Record<ELotStatus, string> = {
  [ELotStatus.ACTIVE]: 'Vigente',
  [ELotStatus.EXPIRING]: 'Por vencer',
  [ELotStatus.EXPIRED]: 'Vencido',
}

export const ADJUSTMENT_STATUS_LABEL: Record<EAdjustmentStatus, string> = {
  [EAdjustmentStatus.PENDING]: 'Pendiente',
  [EAdjustmentStatus.APPROVED]: 'Aprobado',
  [EAdjustmentStatus.REJECTED]: 'Rechazado',
}

export const LOT_EXPIRATION_WARNING_DAYS = 30

export const DEFAULT_INVENTORY_PAGE_SIZE = 10
