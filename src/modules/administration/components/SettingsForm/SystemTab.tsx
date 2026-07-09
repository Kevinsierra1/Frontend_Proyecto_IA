import type { Control } from 'react-hook-form'

import type { TSettingsFormValues } from '@/modules/administration/schemas/settings.schema'
import { NumberField, SelectField } from '@/shared/forms/fields'

export interface SystemTabProps {
  control: Control<TSettingsFormValues>
}

const LOGGING_LEVEL_OPTIONS = [
  { value: 'error', label: 'Solo errores' },
  { value: 'warning', label: 'Advertencias' },
  { value: 'info', label: 'Información' },
  { value: 'debug', label: 'Detallado (debug)' },
]

/** Tab 5 — Sistema (FDS-009 §8). */
export function SystemTab({ control }: SystemTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <NumberField
        control={control}
        name="system.sessionTimeoutMinutes"
        label="Tiempo de expiración de sesión (min)"
        min={1}
        required
      />
      <NumberField
        control={control}
        name="system.recordsPerPage"
        label="Registros por página"
        min={5}
        max={100}
        required
      />
      <SelectField
        control={control}
        name="system.loggingLevel"
        label="Nivel de logging"
        options={LOGGING_LEVEL_OPTIONS}
        required
      />
    </div>
  )
}
