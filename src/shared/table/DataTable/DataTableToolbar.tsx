import type * as React from 'react'
import type { Table } from '@tanstack/react-table'
import { Download, Search, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DataTableViewOptions } from './DataTableViewOptions'

export interface DataTableToolbarProps<TData> {
  table: Table<TData>
  searchValue: string
  onSearchChange: (value: string) => void
  searchPlaceholder?: string
  filters?: React.ReactNode
  onExport?: () => void
  bulkActions?: React.ReactNode
}

export function DataTableToolbar<TData>({
  table,
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Buscar...',
  filters,
  onExport,
  bulkActions,
}: DataTableToolbarProps<TData>) {
  const selectedCount = table.getFilteredSelectedRowModel().rows.length

  if (selectedCount > 0 && bulkActions) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-input border bg-muted/40 px-3 py-2">
        <p className="text-sm font-medium text-foreground">{selectedCount} seleccionado(s)</p>
        <div className="flex items-center gap-2">{bulkActions}</div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-wrap items-center gap-2">
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute inset-y-0 left-2.5 my-auto size-4 text-muted-foreground" />
          <Input
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={searchPlaceholder}
            className="h-9 pl-8"
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute inset-y-0 right-2.5 my-auto text-muted-foreground hover:text-foreground"
              aria-label="Limpiar búsqueda"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
        {filters}
      </div>

      <div className="flex items-center gap-2">
        {onExport && (
          <Button variant="outline" size="sm" leftIcon={<Download className="size-3.5" />} onClick={onExport}>
            Exportar
          </Button>
        )}
        <DataTableViewOptions table={table} />
      </div>
    </div>
  )
}
