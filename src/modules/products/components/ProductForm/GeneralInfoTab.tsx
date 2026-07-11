import type { Control } from 'react-hook-form'

import type { TProductFormValues } from '@/modules/products/schemas/product.schema'
import { TextField, TextareaField } from '@/shared/forms/fields'

export interface GeneralInfoTabProps {
  control: Control<TProductFormValues>
  /** SKU is immutable once a product exists — the backend's Update endpoint doesn't accept it. */
  skuLocked?: boolean
}

/** Tab 1 — Información General. Código de barras y estado no van aquí: los códigos de barras son un
 * sub-recurso propio del producto (varios por producto, gestionados desde el detalle) y el estado
 * solo cambia con las acciones Activar/Desactivar, no con este formulario. */
export function GeneralInfoTab({ control, skuLocked }: GeneralInfoTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <TextField control={control} name="name" label="Nombre" placeholder="Jack Daniel's 750 ml" required />
      <TextField
        control={control}
        name="sku"
        label="SKU"
        placeholder="JD-750"
        required
        disabled={skuLocked}
        helperText={skuLocked ? 'El SKU no se puede modificar después de crear el producto.' : undefined}
      />
      <TextareaField
        control={control}
        name="description"
        label="Descripción"
        placeholder="Notas comerciales sobre el producto"
        className="sm:col-span-2"
        rows={4}
        maxLength={1000}
      />
    </div>
  )
}
