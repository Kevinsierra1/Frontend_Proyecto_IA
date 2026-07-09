import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'

export interface RadioGroupFieldOption {
  value: string
  label: string
  disabled?: boolean
}

export interface RadioGroupFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  helperText?: string
  options: RadioGroupFieldOption[]
  orientation?: 'vertical' | 'horizontal'
  disabled?: boolean
  className?: string
}

export function RadioGroupField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helperText,
  options,
  orientation = 'vertical',
  disabled,
  className,
}: RadioGroupFieldProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl>
            <RadioGroup
              value={field.value}
              onValueChange={field.onChange}
              disabled={disabled}
              className={orientation === 'horizontal' ? 'flex flex-row flex-wrap gap-4' : 'gap-2'}
            >
              {options.map((option) => {
                const id = `${field.name}-${option.value}`
                return (
                  <div key={option.value} className="flex items-center gap-2">
                    <RadioGroupItem value={option.value} id={id} disabled={option.disabled} />
                    <Label htmlFor={id} className="font-normal">
                      {option.label}
                    </Label>
                  </div>
                )
              })}
            </RadioGroup>
          </FormControl>
          {helperText && <FormDescription>{helperText}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
