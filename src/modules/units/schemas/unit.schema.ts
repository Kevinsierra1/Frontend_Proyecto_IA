import { z } from 'zod'

export const unitSchema = z.object({
  name: z.string().min(1, 'El nombre es obligatorio.').max(50),
})

export type TUnitFormValues = z.infer<typeof unitSchema>

export const UNIT_FORM_DEFAULT_VALUES: TUnitFormValues = {
  name: '',
}
