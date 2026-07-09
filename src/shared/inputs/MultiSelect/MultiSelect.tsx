import * as React from 'react'
import { Check, ChevronsUpDown, Loader2, X } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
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
import type { MultiSelectProps } from './MultiSelect.types'

/**
 * Multi-select with search, chips and optional async lookup. Selected
 * options are shown as removable chips inside the trigger, matching the
 * CDS-001 Select spec (Multiple, Search, Chips, Eliminación rápida).
 */
export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = 'Selecciona opciones',
  searchPlaceholder = 'Buscar...',
  emptyText = 'Sin resultados.',
  onSearchChange,
  loading = false,
  disabled,
  maxVisibleChips = 3,
  className,
  triggerClassName,
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(false)
  const selectedOptions = options.filter((option) => value.includes(option.value))
  const visibleChips = selectedOptions.slice(0, maxVisibleChips)
  const overflowCount = selectedOptions.length - visibleChips.length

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

  const toggleValue = (optionValue: string) => {
    onChange(
      value.includes(optionValue)
        ? value.filter((item) => item !== optionValue)
        : [...value, optionValue],
    )
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn('h-auto min-h-10 w-full justify-between font-normal', triggerClassName)}
        >
          <span className="flex flex-1 flex-wrap items-center gap-1.5 py-0.5">
            {selectedOptions.length === 0 && <span className="text-muted-foreground">{placeholder}</span>}
            {visibleChips.map((option) => (
              <Badge
                key={option.value}
                variant="neutral"
                className="gap-1 pr-1"
                onClick={(event) => event.stopPropagation()}
              >
                {option.label}
                <span
                  role="button"
                  tabIndex={-1}
                  onClick={(event) => {
                    event.stopPropagation()
                    toggleValue(option.value)
                  }}
                  className="rounded-full p-0.5 hover:bg-muted-foreground/20"
                  aria-label={`Quitar ${option.label}`}
                >
                  <X className="size-3" />
                </span>
              </Badge>
            ))}
            {overflowCount > 0 && <Badge variant="neutral">+{overflowCount}</Badge>}
          </span>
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
                    {items.map((option) => {
                      const isSelected = value.includes(option.value)
                      return (
                        <CommandItem
                          key={option.value}
                          value={option.label}
                          disabled={option.disabled}
                          onSelect={() => toggleValue(option.value)}
                        >
                          <Check className={cn('size-4', isSelected ? 'opacity-100' : 'opacity-0')} />
                          {option.label}
                        </CommandItem>
                      )
                    })}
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
