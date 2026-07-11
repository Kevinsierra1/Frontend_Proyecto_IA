import * as React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Modal } from '@/shared/dialogs/Modal'
import { Combobox } from '@/shared/inputs/Combobox'
import { MoneyField, RadioGroupField, SelectField } from '@/shared/forms/fields'
import {
  ADJUSTMENT_FORM_DEFAULT_VALUES,
  ADJUSTMENT_REASON_OPTIONS,
  adjustmentSchema,
  type TAdjustmentFormValues,
} from '@/modules/inventory/schemas/adjustment.schema'
import { useCreateAdjustment, useLocationOptions, useProductOptions } from '@/modules/inventory/hooks'
import { EAdjustmentType } from '@/modules/inventory/types/inventory.types'

export interface AdjustmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Pre-selects a product, e.g. when opened from the Existencias table's "Ajustar" action. */
  initialProductId?: string
}

/** Ajuste de inventario form. No lot selection and no live stock preview here — neither has a real
 * backend source: increasing always creates a brand-new lot, decreasing always consumes FIFO
 * automatically, and there's no cheap per-warehouse "current stock" lookup available from this
 * dialog's product search (`GET /products/options` only returns id/name/sku). */
export function AdjustmentDialog({ open, onOpenChange, initialProductId }: AdjustmentDialogProps) {
  const [productSearch, setProductSearch] = React.useState('')
  const { data: productOptions = [], isLoading: loadingProducts } = useProductOptions(productSearch)
  const { data: warehouseOptions = [], isLoading: loadingWarehouses } = useLocationOptions()
  const createAdjustment = useCreateAdjustment()

  const form = useForm<TAdjustmentFormValues>({
    resolver: zodResolver(adjustmentSchema),
    defaultValues: { ...ADJUSTMENT_FORM_DEFAULT_VALUES, productId: initialProductId ?? '' },
  })

  const type = useWatch({ control: form.control, name: 'type' })

  React.useEffect(() => {
    if (!open) {
      form.reset({ ...ADJUSTMENT_FORM_DEFAULT_VALUES, productId: initialProductId ?? '' })
      setProductSearch('')
    }
  }, [open, initialProductId, form])

  // Only one warehouse configured (the common case for this store) — auto-select it so the user
  // doesn't have to pick from a dropdown with a single option.
  React.useEffect(() => {
    const onlyWarehouse = warehouseOptions.length === 1 ? warehouseOptions[0] : undefined
    if (onlyWarehouse && !form.getValues('warehouseId')) {
      form.setValue('warehouseId', onlyWarehouse.id)
    }
  }, [warehouseOptions, form])

  const onSubmit = (values: TAdjustmentFormValues) => {
    createAdjustment.mutate(values, { onSuccess: () => onOpenChange(false) })
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Nuevo ajuste de inventario"
      description="Selecciona el producto y registra el motivo del ajuste."
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={createAdjustment.isPending}>
            Cancelar
          </Button>
          <Button onClick={form.handleSubmit(onSubmit)} loading={createAdjustment.isPending}>
            Confirmar ajuste
          </Button>
        </>
      }
    >
      <Form {...form}>
        <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="productId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Producto <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Combobox
                    options={productOptions.map((option) => ({
                      value: option.id,
                      label: `${option.name} (${option.sku})`,
                    }))}
                    value={field.value || null}
                    onChange={(value) => field.onChange(value ?? '')}
                    onSearchChange={setProductSearch}
                    loading={loadingProducts}
                    placeholder="Busca un producto"
                    searchPlaceholder="Buscar por nombre o SKU..."
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <SelectField
            control={form.control}
            name="warehouseId"
            label="Bodega"
            required
            disabled={loadingWarehouses}
            options={warehouseOptions.map((warehouse) => ({ value: warehouse.id, label: warehouse.name }))}
          />

          <RadioGroupField
            control={form.control}
            name="type"
            label="Tipo de ajuste"
            orientation="horizontal"
            options={[
              { value: EAdjustmentType.INCREASE, label: 'Incrementar' },
              { value: EAdjustmentType.DECREASE, label: 'Disminuir' },
            ]}
          />

          <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cantidad</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={1}
                    inputMode="numeric"
                    value={field.value}
                    onChange={(event) => field.onChange(Number(event.target.value) || 0)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {type === EAdjustmentType.INCREASE && (
            <MoneyField
              control={form.control}
              name="unitCost"
              label="Costo unitario"
              helperText="Costo del nuevo lote que se creará con esta cantidad."
              required
            />
          )}

          <SelectField
            control={form.control}
            name="reason"
            label="Motivo"
            required
            options={ADJUSTMENT_REASON_OPTIONS}
          />
        </form>
      </Form>
    </Modal>
  )
}
