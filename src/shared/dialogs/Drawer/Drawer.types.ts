import type * as React from 'react'

export interface DrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  footer?: React.ReactNode
  /** Side used on desktop. On mobile the drawer always slides up from the bottom. Defaults to `right`. */
  side?: 'left' | 'right'
  children: React.ReactNode
  className?: string
}
