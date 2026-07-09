import type { Control } from 'react-hook-form'

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import type { TProductFormValues } from '@/modules/products/schemas/product.schema'

export interface InventoryTabProps {
  control: Control<TProductFormValues>
}

/** Tab 4 — Inventario (FDS-003 §6). */
export function InventoryTab({ control }: InventoryTabProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <StockField control={control} name="minStock" label="Stock mínimo" />
        <StockField control={control} name="maxStock" label="Stock máximo" />
      </div>

      <div className="space-y-3">
        <SwitchRow
          control={control}
          name="tracksLots"
          label="Controla lotes"
          helperText="Permite asociar existencias a lotes específicos."
        />
        <SwitchRow
          control={control}
          name="tracksExpiration"
          label="Controla vencimiento"
          helperText="Requiere que el producto controle lotes."
        />
        <SwitchRow
          control={control}
          name="allowsFractioning"
          label="Permite fraccionamiento"
          helperText="El producto puede venderse en unidades parciales."
        />
      </div>
    </div>
  )
}

interface StockFieldProps {
  control: Control<TProductFormValues>
  name: 'minStock' | 'maxStock'
  label: string
}

function StockField({ control, name, label }: StockFieldProps) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              value={field.value}
              onChange={(event) => field.onChange(event.target.value === '' ? 0 : Number(event.target.value))}
              onBlur={field.onBlur}
              name={field.name}
              ref={field.ref}
            />
          </FormControl>
          <FormDescription>Unidades</FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

interface SwitchRowProps {
  control: Control<TProductFormValues>
  name: 'tracksLots' | 'tracksExpiration' | 'allowsFractioning'
  label: string
  helperText?: string
}

function SwitchRow({ control, name, label, helperText }: SwitchRowProps) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex flex-row items-center justify-between rounded-input border p-3">
          <div className="space-y-0.5">
            <FormLabel>{label}</FormLabel>
            {helperText && <FormDescription>{helperText}</FormDescription>}
          </div>
          <FormControl>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
          </FormControl>
        </FormItem>
      )}
    />
  )
}
