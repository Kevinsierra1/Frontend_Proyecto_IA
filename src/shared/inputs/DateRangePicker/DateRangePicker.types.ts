export interface TDateRange {
  from: Date | null
  to: Date | null
}

export interface DateRangePickerProps {
  value: TDateRange
  onChange: (range: TDateRange) => void
  placeholder?: string
  disabled?: boolean
  minDate?: Date
  maxDate?: Date
  numberOfMonths?: number
  className?: string
}
