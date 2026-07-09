import type { Control } from 'react-hook-form'

import type { TSettingsFormValues } from '@/modules/administration/schemas/settings.schema'
import { NumberField, SwitchField } from '@/shared/forms/fields'

export interface InventoryTabProps {
  control: Control<TSettingsFormValues>
}

/** Tab 4 — Inventario (FDS-009 §8). */
export function InventoryTab({ control }: InventoryTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <NumberField control={control} name="inventory.globalMinStock" label="Stock mínimo global" min={0} required />
      <SwitchField
        control={control}
        name="inventory.expirationAlerts"
        label="Alertas de vencimiento"
        helperText="Notifica cuando un lote esté por vencer."
      />
      <SwitchField
        control={control}
        name="inventory.strictAdjustmentApproval"
        label="Requerir aprobación para ajustes"
        helperText="Los ajustes de inventario deberán ser aprobados antes de aplicarse."
        className="sm:col-span-2"
      />
    </div>
  )
}
