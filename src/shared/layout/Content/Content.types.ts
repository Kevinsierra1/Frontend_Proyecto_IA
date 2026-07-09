import type * as React from 'react'

export interface ContentProps {
  /** Filter bar rendered between the page header and the main content. */
  filters?: React.ReactNode
  /** Rendered after `children`, typically a `DataTablePagination` for custom (non-`DataTable`) lists. */
  pagination?: React.ReactNode
  children: React.ReactNode
  className?: string
}
