import { ETaxType } from '@/modules/taxes/types/tax.types'

export const TAX_TYPE_LABEL: Record<ETaxType, string> = {
  [ETaxType.VAT]: 'IVA',
  [ETaxType.CONSUMPTION_TAX]: 'Impuesto al consumo',
  [ETaxType.RETENTION]: 'Retención',
  [ETaxType.OTHER]: 'Otro',
}

export const TAX_TYPE_OPTIONS = Object.values(ETaxType).map((value) => ({
  value,
  label: TAX_TYPE_LABEL[value],
}))
