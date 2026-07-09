import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Textarea } from '@/components/ui/textarea'

export interface TextareaFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  placeholder?: string
  helperText?: string
  required?: boolean
  disabled?: boolean
  maxLength?: number
  rows?: number
  className?: string
}

export function TextareaField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  helperText,
  required,
  disabled,
  maxLength,
  rows = 4,
  className,
}: TextareaFieldProps<TFieldValues>) {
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
            <Textarea
              {...field}
              value={field.value ?? ''}
              placeholder={placeholder}
              disabled={disabled}
              maxLength={maxLength}
              rows={rows}
            />
          </FormControl>
          <div className="flex items-center justify-between">
            {helperText && <FormDescription>{helperText}</FormDescription>}
            {maxLength && (
              <span className="ml-auto text-xs text-muted-foreground">
                {(field.value as string | undefined)?.length ?? 0}/{maxLength}
              </span>
            )}
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
