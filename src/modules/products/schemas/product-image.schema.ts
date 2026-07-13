import { z } from 'zod'

export const productImageSchema = z.object({
  url: z.string().min(1, 'La URL es obligatoria.').url('Debe ser una URL válida.').max(2048),
  displayOrder: z.number().int().min(0),
})

export type TProductImageFormValues = z.infer<typeof productImageSchema>

export const PRODUCT_IMAGE_FORM_DEFAULT_VALUES: TProductImageFormValues = {
  url: '',
  displayOrder: 0,
}
