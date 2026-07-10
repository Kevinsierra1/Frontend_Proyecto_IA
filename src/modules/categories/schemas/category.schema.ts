import { z } from 'zod'

export const categorySchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.').max(100),
  description: z.string().max(300).nullable(),
  parentCategoryId: z.string().nullable(),
})

export type TCategoryFormValues = z.infer<typeof categorySchema>

export const CATEGORY_FORM_DEFAULT_VALUES: TCategoryFormValues = {
  name: '',
  description: null,
  parentCategoryId: null,
}
