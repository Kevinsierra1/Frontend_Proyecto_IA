import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { DatePicker } from '@/shared/inputs/DatePicker'
import type { TDatePickerMode } from '@/shared/inputs/DatePicker'

export interface DateFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  helperText?: string
  placeholder?: string
  mode?: TDatePickerMode
  required?: boolean
  disabled?: boolean
  minDate?: Date
  maxDate?: Date
  className?: string
}

export function DateField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helperText,
  placeholder,
  mode,
  required,
  disabled,
  minDate,
  maxDate,
  className,
}: DateFieldProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          {label && (
            <FormLabel>
              {label}
              {required && <span aria-hidden="true" className="text-destructive">*</span>}
            </FormLabel>
          )}
          <FormControl>
            <DatePicker
              value={field.value ?? null}
              onChange={field.onChange}
              placeholder={placeholder}
              mode={mode}
              disabled={disabled}
              minDate={minDate}
              maxDate={maxDate}
            />
          </FormControl>
          {helperText && <FormDescription>{helperText}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
