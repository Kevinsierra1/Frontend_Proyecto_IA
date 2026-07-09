import { z } from 'zod'

import { ELiquorType, EProductStatus } from '@/modules/products/types/product.types'

const galleryImageSchema = z.object({
  id: z.string(),
  url: z.string(),
  position: z.number(),
})

export const productSchema = z
  .object({
    // Información General
    name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.').max(150),
    sku: z.string().min(1, 'El SKU es obligatorio.').max(50),
    barcode: z.string().max(50).nullable(),
    description: z.string().max(1000).nullable(),
    status: z.enum(EProductStatus),

    // Clasificación
    categoryId: z.string().min(1, 'Selecciona una categoría.'),
    brandId: z.string().min(1, 'Selecciona una marca.'),
    liquorType: z.enum(ELiquorType),
    presentationId: z.string().min(1, 'Selecciona una presentación.'),
    unitId: z.string().min(1, 'Selecciona una unidad.'),

    // Comercial
    purchasePrice: z.number().min(0, 'El precio de compra no puede ser negativo.'),
    salePrice: z.number().min(1, 'El precio de venta es obligatorio.'),
    ivaRate: z.number().min(0, 'El IVA no puede ser negativo.').max(100, 'El IVA no puede superar 100%.'),
    maxDiscount: z
      .number()
      .min(0, 'El descuento no puede ser negativo.')
      .max(100, 'El descuento no puede superar 100%.'),

    // Inventario
    minStock: z.number().min(0, 'El stock mínimo no puede ser negativo.'),
    maxStock: z.number().min(0, 'El stock máximo no puede ser negativo.'),
    tracksLots: z.boolean(),
    tracksExpiration: z.boolean(),
    allowsFractioning: z.boolean(),

    // Multimedia
    mainImageUrl: z.string().nullable(),
    gallery: z.array(galleryImageSchema),
  })
  .refine((data) => data.salePrice >= data.purchasePrice, {
    message: 'El precio de venta debe ser mayor o igual al precio de compra.',
    path: ['salePrice'],
  })
  .refine((data) => data.maxStock >= data.minStock, {
    message: 'El stock máximo debe ser mayor o igual al stock mínimo.',
    path: ['maxStock'],
  })
  .refine((data) => !data.tracksExpiration || data.tracksLots, {
    message: 'El control de vencimiento requiere activar el control de lotes.',
    path: ['tracksExpiration'],
  })

export type TProductFormValues = z.infer<typeof productSchema>

export const PRODUCT_FORM_DEFAULT_VALUES: TProductFormValues = {
  name: '',
  sku: '',
  barcode: null,
  description: null,
  status: EProductStatus.ACTIVE,
  categoryId: '',
  brandId: '',
  liquorType: ELiquorType.WHISKY,
  presentationId: '',
  unitId: '',
  purchasePrice: 0,
  salePrice: 0,
  ivaRate: 19,
  maxDiscount: 0,
  minStock: 0,
  maxStock: 0,
  tracksLots: false,
  tracksExpiration: false,
  allowsFractioning: false,
  mainImageUrl: null,
  gallery: [],
}
