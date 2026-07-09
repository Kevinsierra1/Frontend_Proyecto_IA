export interface MultiSelectOption {
  value: string
  label: string
  disabled?: boolean
  group?: string
}

export interface MultiSelectProps {
  options: MultiSelectOption[]
  value: string[]
  onChange: (value: string[]) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  onSearchChange?: (query: string) => void
  loading?: boolean
  disabled?: boolean
  /** Maximum number of chips rendered before collapsing into a "+N" badge. */
  maxVisibleChips?: number
  className?: string
  triggerClassName?: string
}
