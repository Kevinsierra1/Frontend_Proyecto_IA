import * as React from 'react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { CalendarIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import type { DatePickerProps } from './DatePicker.types'

function setTimeOnDate(date: Date, time: string): Date {
  const [hours, minutes] = time.split(':').map(Number)
  const next = new Date(date)
  next.setHours(hours || 0, minutes || 0, 0, 0)
  return next
}

/**
 * Single date picker built on Calendar + Popover. Set `mode="datetime"` to
 * add a time field alongside the calendar, matching the CDS-001 DatePicker
 * spec (Fecha / Hora / Fecha y Hora). Use `DateRangePicker` for ranges.
 */
export function DatePicker({
  value,
  onChange,
  mode = 'date',
  placeholder = 'Selecciona una fecha',
  disabled,
  minDate,
  maxDate,
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)

  const label = value
    ? format(value, mode === 'datetime' ? "d 'de' MMMM, yyyy HH:mm" : "d 'de' MMMM, yyyy", {
        locale: es,
      })
    : placeholder

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled}
          className={cn('w-full justify-start font-normal', !value && 'text-muted-foreground', className)}
        >
          <CalendarIcon className="size-4" />
          <span className="truncate">{label}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value ?? undefined}
          onSelect={(date) => {
            if (!date) {
              onChange(null)
              return
            }
            onChange(mode === 'datetime' && value ? setTimeOnDate(date, format(value, 'HH:mm')) : date)
            if (mode === 'date') {
              setOpen(false)
            }
          }}
          disabled={(date) => Boolean((minDate && date < minDate) || (maxDate && date > maxDate))}
          locale={es}
          autoFocus
        />
        {mode === 'datetime' && value && (
          <div className="flex items-center gap-2 border-t p-3">
            <Input
              type="time"
              value={format(value, 'HH:mm')}
              onChange={(event) => onChange(setTimeOnDate(value, event.target.value))}
              className="h-9"
            />
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
