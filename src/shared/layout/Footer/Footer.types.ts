import type * as React from 'react'

export interface FooterProps {
  /** Rendered on the right, e.g. build/version info or support links. */
  actions?: React.ReactNode
  className?: string
}
