import * as React from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Combobox } from '@/shared/inputs/Combobox'
import { useDebounce } from '@/shared/hooks'
import { usePOSProducts } from '@/modules/sales/hooks'
import { computeQuoteTotals, type TQuoteFormValues } from '@/modules/sales/schemas/quote.schema'
import { formatCurrencyCOP } from '@/utils/currency'

export interface ItemRowProps {
  index: number
  onRemove: () => void
}

export function ItemRow({ index, onRemove }: ItemRowProps) {
  const { control, setValue } = useFormContext<TQuoteFormValues>()
  const [search, setSearch] = React.useState('')
  const debouncedSearch = useDebounce(search, 300)
  const { data: productOptions = [], isFetching: isLoading } = usePOSProducts(debouncedSearch)
  const item = useWatch({ control, name: `items.${index}` })

  const subtotal = item ? computeQuoteTotals([item]).total : 0

  return (
    <div className="grid grid-cols-12 items-start gap-2 border-b py-3 last:border-b-0">
      <div className="col-span-4">
        <Combobox
          options={productOptions.map((option) => ({
            value: option.id,
            label: `${option.name} (${option.sku})`,
          }))}
          value={item?.productId || null}
          onChange={(productId) => {
            const option = productOptions.find((candidate) => candidate.id === productId)
            setValue(`items.${index}.productId`, productId ?? '')
            setValue(`items.${index}.productName`, option?.name ?? '')
            if (option) {
              setValue(`items.${index}.unitPrice`, option.price)
              setValue(`items.${index}.ivaRate`, option.ivaRate)
            }
          }}
          onSearchChange={setSearch}
          loading={isLoading}
          placeholder="Producto"
          searchPlaceholder="Buscar por nombre o SKU..."
        />
      </div>

      <Input
        className="col-span-1"
        type="number"
        min={1}
        inputMode="numeric"
        aria-label="Cantidad"
        value={item?.quantity ?? 1}
        onChange={(event) => setValue(`items.${index}.quantity`, Number(event.target.value) || 0)}
      />

      <Input
        className="col-span-2"
        type="number"
        min={0}
        inputMode="numeric"
        aria-label="Precio unitario"
        value={item?.unitPrice ?? 0}
        onChange={(event) => setValue(`items.${index}.unitPrice`, Number(event.target.value) || 0)}
      />

      <Input
        className="col-span-1"
        type="number"
        min={0}
        max={100}
        inputMode="numeric"
        aria-label="Descuento"
        value={item?.discount ?? 0}
        onChange={(event) => setValue(`items.${index}.discount`, Number(event.target.value) || 0)}
      />

      <Input
        className="col-span-1"
        type="number"
        min={0}
        max={100}
        inputMode="numeric"
        aria-label="IVA"
        value={item?.ivaRate ?? 0}
        onChange={(event) => setValue(`items.${index}.ivaRate`, Number(event.target.value) || 0)}
      />

      <div className="col-span-2 flex h-10 items-center justify-end text-sm font-medium text-foreground">
        {formatCurrencyCOP(subtotal)}
      </div>

      <div className="col-span-1 flex justify-end">
        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={onRemove}>
          <Trash2 className="size-4" />
        </Button>
      </div>
    </div>
  )
}
