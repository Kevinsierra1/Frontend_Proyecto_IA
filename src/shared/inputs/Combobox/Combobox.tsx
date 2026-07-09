import * as React from 'react'
import { Check, ChevronsUpDown, Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import type { ComboboxProps } from './Combobox.types'

/**
 * Single-select dropdown with search, grouping and optional async lookup.
 * Prefer the plain `Select` for short, static option lists — reach for
 * `Combobox` when the list is long, searchable, grouped, or fetched
 * asynchronously (products, customers, suppliers, ...).
 */
export function Combobox({
  options,
  value,
  onChange,
  placeholder = 'Selecciona una opción',
  searchPlaceholder = 'Buscar...',
  emptyText = 'Sin resultados.',
  onSearchChange,
  loading = false,
  disabled,
  className,
  triggerClassName,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const selected = options.find((option) => option.value === value)

  const groups = React.useMemo(() => {
    const order: string[] = []
    const map = new Map<string, typeof options>()
    for (const option of options) {
      const key = option.group ?? ''
      if (!map.has(key)) {
        map.set(key, [])
        order.push(key)
      }
      map.get(key)?.push(option)
    }
    return order.map((key) => ({ heading: key, items: map.get(key) ?? [] }))
  }, [options])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn('w-full justify-between font-normal', !selected && 'text-muted-foreground', triggerClassName)}
        >
          <span className="truncate">{selected?.label ?? placeholder}</span>
          <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className={cn('w-(--radix-popover-trigger-width) p-0', className)} align="start">
        <Command shouldFilter={!onSearchChange}>
          <CommandInput
            placeholder={searchPlaceholder}
            onValueChange={(query) => onSearchChange?.(query)}
          />
          <CommandList>
            {loading ? (
              <div className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin" />
                Buscando...
              </div>
            ) : (
              <>
                <CommandEmpty>{emptyText}</CommandEmpty>
                {groups.map(({ heading, items }) => (
                  <CommandGroup key={heading || 'default'} heading={heading || undefined}>
                    {items.map((option) => (
                      <CommandItem
                        key={option.value}
                        value={option.label}
                        disabled={option.disabled}
                        onSelect={() => {
                          onChange(option.value === value ? null : option.value)
                          setOpen(false)
                        }}
                      >
                        <Check
                          className={cn('size-4', option.value === value ? 'opacity-100' : 'opacity-0')}
                        />
                        {option.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ))}
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
