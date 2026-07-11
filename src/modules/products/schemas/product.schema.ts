import { z } from 'zod'

/** Matches the backend's real Create/Update contract exactly (`CreateProductCommand`/
 * `UpdateProductCommand`) — SKU is immutable once created, Status is only changed via the dedicated
 * activate/deactivate actions, and Presentaciones/imágenes/códigos de barra are managed as separate
 * per-product sub-resources on the product detail page, not inline here. */
export const productSchema = z.object({
  // Información General
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.').max(150),
  sku: z.string().min(1, 'El SKU es obligatorio.').max(50),
  description: z.string().max(1000).nullable(),

  // Clasificación
  categoryId: z.string().min(1, 'Selecciona una categoría.'),
  brandId: z.string().min(1, 'Selecciona una marca.'),
  unitId: z.string().min(1, 'Selecciona una unidad.'),
  alcoholPercentage: z
    .number()
    .min(0, 'El grado alcohólico no puede ser negativo.')
    .max(100, 'El grado alcohólico no puede superar 100%.')
    .nullable(),
  volumeMilliliters: z.number().min(1, 'El volumen debe ser mayor que cero.').nullable(),

  // Comercial
  price: z.number().min(0, 'El precio no puede ser negativo.'),
})

export type TProductFormValues = z.infer<typeof productSchema>

export const PRODUCT_FORM_DEFAULT_VALUES: TProductFormValues = {
  name: '',
  sku: '',
  description: null,
  categoryId: '',
  brandId: '',
  unitId: '',
  alcoholPercentage: null,
  volumeMilliliters: null,
  price: 0,
}
