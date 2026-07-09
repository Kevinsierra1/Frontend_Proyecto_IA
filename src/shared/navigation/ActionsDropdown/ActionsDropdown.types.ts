import type * as React from 'react'

export interface ActionsDropdownAction {
  label: string
  icon?: React.ComponentType<{ className?: string }>
  onClick: () => void
  variant?: 'default' | 'destructive'
  disabled?: boolean
  /** Renders a separator above this action, useful to set destructive actions apart. */
  separatorBefore?: boolean
}

export interface ActionsDropdownProps {
  actions: ActionsDropdownAction[]
  /** Accessible label for the default "…" trigger button. Defaults to "Más acciones". */
  label?: string
  align?: 'start' | 'center' | 'end'
  /** Overrides the default icon-button trigger with a custom element (rendered via `asChild`). */
  trigger?: React.ReactNode
  disabled?: boolean
}
