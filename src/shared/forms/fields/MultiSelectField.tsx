import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { MultiSelect } from '@/shared/inputs/MultiSelect'
import type { MultiSelectOption } from '@/shared/inputs/MultiSelect'

export interface MultiSelectFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  helperText?: string
  options: MultiSelectOption[]
  placeholder?: string
  required?: boolean
  disabled?: boolean
  loading?: boolean
  onSearchChange?: (query: string) => void
  className?: string
}

export function MultiSelectField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helperText,
  options,
  placeholder,
  required,
  disabled,
  loading,
  onSearchChange,
  className,
}: MultiSelectFieldProps<TFieldValues>) {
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
            <MultiSelect
              options={options}
              value={field.value ?? []}
              onChange={field.onChange}
              placeholder={placeholder}
              disabled={disabled}
              loading={loading}
              onSearchChange={onSearchChange}
            />
          </FormControl>
          {helperText && <FormDescription>{helperText}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
