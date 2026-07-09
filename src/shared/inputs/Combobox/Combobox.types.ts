export interface ComboboxOption {
  value: string
  label: string
  disabled?: boolean
  /** Optional group heading. Options sharing the same group are rendered together. */
  group?: string
}

export interface ComboboxProps {
  options: ComboboxOption[]
  /** Selected option value, or `null` when nothing is selected. */
  value: string | null
  onChange: (value: string | null) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  /**
   * Fired with the current search text. Use it to trigger an async lookup
   * (e.g. a TanStack Query call) and update `options` accordingly.
   */
  onSearchChange?: (query: string) => void
  /** Shows a loading indicator inside the list, e.g. while an async search resolves. */
  loading?: boolean
  disabled?: boolean
  className?: string
  triggerClassName?: string
}
