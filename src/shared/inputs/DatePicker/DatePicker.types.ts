export type TDatePickerMode = 'date' | 'datetime'

export interface DatePickerProps {
  value: Date | null
  onChange: (date: Date | null) => void
  /** `date` shows only a calendar; `datetime` adds a time field. Defaults to `date`. */
  mode?: TDatePickerMode
  placeholder?: string
  disabled?: boolean
  minDate?: Date
  maxDate?: Date
  className?: string
}
