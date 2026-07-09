import type * as React from 'react'

export type TModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

export interface ModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  footer?: React.ReactNode
  size?: TModalSize
  /** Closes the modal when clicking the overlay. Defaults to `true`. */
  closeOnOverlay?: boolean
  /** Closes the modal when pressing Escape. Defaults to `true`. */
  closeOnEscape?: boolean
  /** Blocks interaction and shows a spinner over the content while `true`. */
  loading?: boolean
  children: React.ReactNode
  className?: string
}
