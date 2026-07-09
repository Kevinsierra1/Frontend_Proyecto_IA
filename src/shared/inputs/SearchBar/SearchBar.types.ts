export interface SearchBarProps {
  /** Current search value (controlled). */
  value: string
  /** Called with the debounced value every time it settles. */
  onChange: (value: string) => void
  /** Placeholder text. Defaults to "Buscar...". */
  placeholder?: string
  /** Debounce delay in milliseconds before `onChange` fires. Defaults to 300. */
  debounceMs?: number
  /** Disables the input. */
  disabled?: boolean
  /** Autofocus on mount. */
  autoFocus?: boolean
  /** Extra class names for the wrapper. */
  className?: string
  /** Accessible label for screen readers when no visible label is rendered. */
  'aria-label'?: string
}
