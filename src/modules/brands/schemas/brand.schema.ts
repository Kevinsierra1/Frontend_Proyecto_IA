import { z } from 'zod'

export const brandSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.').max(100),
  country: z.string().max(100).nullable(),
  description: z.string().max(300).nullable(),
})

export type TBrandFormValues = z.infer<typeof brandSchema>

export const BRAND_FORM_DEFAULT_VALUES: TBrandFormValues = {
  name: '',
  country: null,
  description: null,
}
