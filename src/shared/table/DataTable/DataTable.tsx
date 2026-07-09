import * as React from 'react'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
  type Updater,
  type VisibilityState,
} from '@tanstack/react-table'
import { Inbox } from 'lucide-react'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { EmptyState, type EmptyStateProps } from '@/shared/components/feedback/EmptyState'
import { TableSkeleton } from '@/shared/components/feedback/Skeletons'
import { useDebounce } from '@/shared/hooks'
import { cn } from '@/lib/utils'
import { DataTablePagination } from './DataTablePagination'
import { DataTableToolbar } from './DataTableToolbar'
import { exportRowsToCsv } from './export-to-csv'

export interface DataTableServerPagination {
  /** 0-based current page index. */
  pageIndex: number
  pageSize: number
  pageCount: number
  totalCount: number
  onPageIndexChange: (pageIndex: number) => void
  onPageSizeChange: (pageSize: number) => void
}

export interface DataTableProps<TData extends object, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  isLoading?: boolean
  searchPlaceholder?: string
  filters?: React.ReactNode
  bulkActions?: React.ReactNode
  enableRowSelection?: boolean
  onRowSelectionChange?: (rows: TData[]) => void
  exportFileName?: string
  pageSize?: number
  pageSizeOptions?: number[]
  emptyState?: Partial<EmptyStateProps>
  onRowClick?: (row: TData) => void
  getRowId?: (row: TData, index: number) => string
  /** Extra class names for a given row, e.g. to highlight an expiring lot or an overdue invoice. */
  getRowClassName?: (row: TData) => string | undefined
  className?: string
  /**
   * Pass when `data` is a single page fetched from the server. Disables
   * client-side pagination and defers page/size changes to the callbacks.
   */
  serverPagination?: DataTableServerPagination
  /**
   * Pass when filtering happens server-side. Disables client-side global
   * filtering — `data` is assumed to already match the search — and calls
   * `onSearchChange` with the debounced query instead.
   */
  manualFiltering?: boolean
  onSearchChange?: (value: string) => void
  initialSearchValue?: string
}

export function DataTable<TData extends object, TValue>({
  columns,
  data,
  isLoading = false,
  searchPlaceholder,
  filters,
  bulkActions,
  enableRowSelection = false,
  onRowSelectionChange,
  exportFileName,
  pageSize = 10,
  pageSizeOptions,
  emptyState,
  onRowClick,
  getRowId,
  getRowClassName,
  className,
  serverPagination,
  manualFiltering = false,
  onSearchChange,
  initialSearchValue = '',
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})
  const [search, setSearch] = React.useState(initialSearchValue)
  const debouncedSearch = useDebounce(search, 250)

  const onSearchChangeRef = React.useRef(onSearchChange)
  React.useEffect(() => {
    onSearchChangeRef.current = onSearchChange
  })

  const isFirstSearchRender = React.useRef(true)
  React.useEffect(() => {
    if (!manualFiltering) return
    if (isFirstSearchRender.current) {
      isFirstSearchRender.current = false
      return
    }
    onSearchChangeRef.current?.(debouncedSearch)
  }, [debouncedSearch, manualFiltering])

  const handlePaginationChange = (updater: Updater<PaginationState>) => {
    if (!serverPagination) return
    const current: PaginationState = {
      pageIndex: serverPagination.pageIndex,
      pageSize: serverPagination.pageSize,
    }
    const next = typeof updater === 'function' ? updater(current) : updater

    if (next.pageSize !== current.pageSize) {
      serverPagination.onPageSizeChange(next.pageSize)
    } else if (next.pageIndex !== current.pageIndex) {
      serverPagination.onPageIndexChange(next.pageIndex)
    }
  }

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter: manualFiltering ? undefined : debouncedSearch,
      ...(serverPagination && {
        pagination: { pageIndex: serverPagination.pageIndex, pageSize: serverPagination.pageSize },
      }),
    },
    getRowId,
    enableRowSelection,
    manualPagination: Boolean(serverPagination),
    pageCount: serverPagination?.pageCount,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setSearch,
    onPaginationChange: serverPagination ? handlePaginationChange : undefined,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: manualFiltering ? undefined : getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: serverPagination ? undefined : getPaginationRowModel(),
    initialState: {
      pagination: { pageSize },
    },
  })

  React.useEffect(() => {
    if (!onRowSelectionChange) return
    onRowSelectionChange(table.getFilteredSelectedRowModel().rows.map((row) => row.original))
  }, [rowSelection, onRowSelectionChange, table])

  const handleExport = exportFileName
    ? () => exportRowsToCsv(table.getFilteredRowModel().rows.map((row) => row.original), exportFileName)
    : undefined

  const columnCount = columns.length

  return (
    <div className={cn('space-y-4', className)}>
      <DataTableToolbar
        table={table}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder={searchPlaceholder}
        filters={filters}
        onExport={handleExport}
        bulkActions={bulkActions}
      />

      <div className="rounded-card border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} style={{ width: header.getSize() }}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableSkeleton rows={pageSize} columns={columnCount} />
            ) : table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                  className={cn(onRowClick && 'cursor-pointer', getRowClassName?.(row.original))}
                  onClick={() => onRowClick?.(row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={columnCount} className="p-0">
                  <EmptyState
                    icon={<Inbox className="size-6" aria-hidden="true" />}
                    title={emptyState?.title ?? 'No se encontraron registros.'}
                    description={emptyState?.description}
                    action={emptyState?.action}
                    className="border-none"
                  />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <DataTablePagination
        table={table}
        pageSizeOptions={pageSizeOptions}
        totalCount={serverPagination?.totalCount}
      />
    </div>
  )
}
