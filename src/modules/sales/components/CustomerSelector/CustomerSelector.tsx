import { Check, Loader2, Sparkles, UserPlus, UserRound } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useCustomerOptions } from '@/modules/sales/hooks'
import { DEFAULT_CUSTOMER_LABEL } from '@/modules/sales/constants/sale.constants'
import type { ICustomerOption } from '@/modules/sales/types/sale.types'
import { cn } from '@/lib/utils'

export interface CustomerSelectorProps {
  customer: ICustomerOption | null
  onChange: (customer: ICustomerOption | null) => void
  onCreateNew?: () => void
  /** Controls the search popover, e.g. so the POS page can open it via the F4 shortcut. Falls back to internal state when omitted. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}

/**
 * Customer picker for the POS (FDS-006 §7). Defaults to "Cliente de
 * contado" and shows the selected customer's document and loyalty points.
 */
export function CustomerSelector({
  customer,
  onChange,
  onCreateNew,
  open: controlledOpen,
  onOpenChange,
  className,
}: CustomerSelectorProps) {
  const [internalOpen, setInternalOpen] = useState(false)
  const open = controlledOpen ?? internalOpen
  const setOpen = onOpenChange ?? setInternalOpen
  const [search, setSearch] = useState('')
  const { data: customers = [], isLoading } = useCustomerOptions(search)

  return (
    <div className={cn('flex items-center gap-3 rounded-card border bg-card p-3 shadow-card', className)}>
      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <UserRound className="size-4" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{customer?.name ?? DEFAULT_CUSTOMER_LABEL}</p>
        <p className="truncate text-xs text-muted-foreground">
          {customer ? customer.document : 'Sin documento'}
          {customer && customer.loyaltyPoints > 0 && (
            <span className="ml-2 inline-flex items-center gap-0.5 text-premium">
              <Sparkles className="size-3" /> {customer.loyaltyPoints} pts
            </span>
          )}
        </p>
      </div>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button type="button" variant="outline" size="sm">
            Cambiar
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-72 p-0" align="end">
          <Command shouldFilter={false}>
            <CommandInput placeholder="Buscar cliente por nombre o documento..." onValueChange={setSearch} />
            <CommandList>
              {isLoading ? (
                <div className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" />
                  Buscando...
                </div>
              ) : (
                <>
                  <CommandEmpty>Sin resultados.</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      value="__default__"
                      onSelect={() => {
                        onChange(null)
                        setOpen(false)
                      }}
                    >
                      <Check className={cn('size-4', customer === null ? 'opacity-100' : 'opacity-0')} />
                      {DEFAULT_CUSTOMER_LABEL}
                    </CommandItem>
                    {customers.map((option) => (
                      <CommandItem
                        key={option.id}
                        value={option.name}
                        onSelect={() => {
                          onChange(option)
                          setOpen(false)
                        }}
                      >
                        <Check className={cn('size-4', customer?.id === option.id ? 'opacity-100' : 'opacity-0')} />
                        <span className="truncate">{option.name}</span>
                        <span className="ml-auto text-xs text-muted-foreground">{option.document}</span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
          {onCreateNew && (
            <div className="border-t p-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="w-full justify-start gap-2"
                onClick={() => {
                  setOpen(false)
                  onCreateNew()
                }}
              >
                <UserPlus className="size-4" />
                Crear cliente rápido
              </Button>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  )
}
