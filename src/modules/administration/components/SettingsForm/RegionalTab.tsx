import type { Control } from 'react-hook-form'

import type { TSettingsFormValues } from '@/modules/administration/schemas/settings.schema'
import { SelectField } from '@/shared/forms/fields'

export interface RegionalTabProps {
  control: Control<TSettingsFormValues>
}

const CURRENCY_OPTIONS = [
  { value: 'COP', label: 'Peso colombiano (COP)' },
  { value: 'USD', label: 'Dólar estadounidense (USD)' },
]

const TIMEZONE_OPTIONS = [
  { value: 'America/Bogota', label: 'América/Bogotá (UTC-5)' },
  { value: 'America/Mexico_City', label: 'América/Ciudad de México (UTC-6)' },
  { value: 'America/New_York', label: 'América/Nueva York (UTC-5/-4)' },
]

const LANGUAGE_OPTIONS = [
  { value: 'es', label: 'Español' },
  { value: 'en', label: 'Inglés' },
]

const DATE_FORMAT_OPTIONS = [
  { value: 'dd/MM/yyyy', label: 'DD/MM/AAAA' },
  { value: 'MM/dd/yyyy', label: 'MM/DD/AAAA' },
  { value: 'yyyy-MM-dd', label: 'AAAA-MM-DD' },
]

/** Tab 2 — Regional (FDS-009 §8). */
export function RegionalTab({ control }: RegionalTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <SelectField control={control} name="regional.currency" label="Moneda" options={CURRENCY_OPTIONS} required />
      <SelectField control={control} name="regional.timezone" label="Zona horaria" options={TIMEZONE_OPTIONS} required />
      <SelectField control={control} name="regional.language" label="Idioma" options={LANGUAGE_OPTIONS} required />
      <SelectField
        control={control}
        name="regional.dateFormat"
        label="Formato de fecha"
        options={DATE_FORMAT_OPTIONS}
        required
      />
    </div>
  )
}
