import { z } from 'zod'

export const presentationSchema = z.object({
  name: z.string().min(1, 'El nombre es obligatorio.').max(100),
  volumeMilliliters: z.number().gt(0, 'El volumen debe ser mayor a 0.'),
  equivalentUnits: z.number().gt(0, 'Las unidades equivalentes deben ser mayores a 0.'),
})

export type TPresentationFormValues = z.infer<typeof presentationSchema>

export const PRESENTATION_FORM_DEFAULT_VALUES: TPresentationFormValues = {
  name: '',
  volumeMilliliters: 0,
  equivalentUnits: 0,
}
