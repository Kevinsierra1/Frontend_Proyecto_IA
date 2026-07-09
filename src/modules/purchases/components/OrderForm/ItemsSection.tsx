import { useFieldArray, useFormContext } from 'react-hook-form'
import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { createEmptyLineItem, type TPurchaseOrderFormValues } from '@/modules/purchases/schemas/purchase-order.schema'
import { ItemRow } from './ItemRow'

/** Sección 2 — Productos: tabla editable con autocompletado (FDS-005 §5). */
export function ItemsSection() {
  const { control } = useFormContext<TPurchaseOrderFormValues>()
  const { fields, append, remove } = useFieldArray({ control, name: 'items' })

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">Productos</p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          leftIcon={<Plus className="size-3.5" />}
          onClick={() => append(createEmptyLineItem())}
        >
          Agregar producto
        </Button>
      </div>

      {fields.length === 0 ? (
        <EmptyState
          title="Sin productos agregados"
          description="Agrega al menos un producto para crear la orden."
        />
      ) : (
        <div>
          <div className="grid grid-cols-12 gap-2 border-b pb-2 text-xs font-medium text-muted-foreground">
            <span className="col-span-4">Producto</span>
            <span className="col-span-1">Cant.</span>
            <span className="col-span-2">Precio unit.</span>
            <span className="col-span-1">Desc. %</span>
            <span className="col-span-1">IVA %</span>
            <span className="col-span-2 text-right">Subtotal</span>
            <span className="col-span-1" />
          </div>
          {fields.map((field, index) => (
            <ItemRow key={field.id} index={index} onRemove={() => remove(index)} />
          ))}
        </div>
      )}
    </div>
  )
}
