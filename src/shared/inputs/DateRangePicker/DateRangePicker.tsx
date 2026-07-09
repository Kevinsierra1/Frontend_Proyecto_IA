import * as React from 'react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { CalendarIcon } from 'lucide-react'
import type { DateRange } from 'react-day-picker'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import type { DateRangePickerProps } from './DateRangePicker.types'

/**
 * Date range picker built on Calendar + Popover, for filters like
 * "ventas últimos 30 días" or reporting windows. See `DatePicker` for a
 * single-date variant.
 */
export function DateRangePicker({
  value,
  onChange,
  placeholder = 'Selecciona un rango',
  disabled,
  minDate,
  maxDate,
  numberOfMonths = 2,
  className,
}: DateRangePickerProps) {
  const [open, setOpen] = React.useState(false)

  const selected: DateRange | undefined = value.from
    ? { from: value.from, to: value.to ?? undefined }
    : undefined

  const label =
    value.from && value.to
      ? `${format(value.from, 'd MMM yyyy', { locale: es })} – ${format(value.to, 'd MMM yyyy', { locale: es })}`
      : value.from
        ? format(value.from, 'd MMM yyyy', { locale: es })
        : placeholder

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled}
          className={cn(
            'w-full justify-start font-normal',
            !value.from && 'text-muted-foreground',
            className,
          )}
        >
          <CalendarIcon className="size-4" />
          <span className="truncate">{label}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          selected={selected}
          onSelect={(range) => onChange({ from: range?.from ?? null, to: range?.to ?? null })}
          disabled={(date) => Boolean((minDate && date < minDate) || (maxDate && date > maxDate))}
          numberOfMonths={numberOfMonths}
          locale={es}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  )
}
