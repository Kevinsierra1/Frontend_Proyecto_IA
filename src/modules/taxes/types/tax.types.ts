export const ETaxType = {
  VAT: 'VAT',
  CONSUMPTION_TAX: 'ConsumptionTax',
  RETENTION: 'Retention',
  OTHER: 'Other',
} as const
export type ETaxType = (typeof ETaxType)[keyof typeof ETaxType]

export interface ITax {
  id: string
  name: string
  taxType: ETaxType
  rate: number
  isActive: boolean
}
