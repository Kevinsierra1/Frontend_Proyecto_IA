import type { Control } from 'react-hook-form'

import type { TProductFormValues } from '@/modules/products/schemas/product.schema'
import { MoneyField } from '@/shared/forms/fields'

export interface CommercialTabProps {
  control: Control<TProductFormValues>
}

/** Tab 3 — Comercial: precio de venta. Costo/margen, IVA por producto y descuento máximo se
 * eliminaron de este formulario porque no existen en el dominio: el IVA siempre se calcula con la
 * tasa global de Configuración (la misma que usan Ventas/POS), y el costo real se registra por
 * compra (FIFO), no como un valor fijo por producto — el margen real ya se muestra, calculado de
 * verdad, en el resumen del detalle del producto. */
export function CommercialTab({ control }: CommercialTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <MoneyField control={control} name="price" label="Precio de venta" required />
    </div>
  )
}
