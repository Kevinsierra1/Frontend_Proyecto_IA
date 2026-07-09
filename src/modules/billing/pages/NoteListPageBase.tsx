import * as React from 'react'
import { useNavigate } from 'react-router'
import { Eye, XCircle } from 'lucide-react'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ConfirmDialog } from '@/shared/dialogs'
import { Combobox } from '@/shared/inputs/Combobox'
import { DateRangePicker } from '@/shared/inputs/DateRangePicker'
import { Content, PageHeader } from '@/shared/layout'
import { ActionsDropdown, type ActionsDropdownAction } from '@/shared/navigation/ActionsDropdown'
import { DataTable } from '@/shared/table/DataTable'
import { useBillingCustomerOptions, useNoteQueryParams } from '@/modules/billing/hooks'
import { NOTE_STATUS_OPTIONS } from '@/modules/billing/constants/billing.constants'
import { ENoteStatus, type INoteListItem } from '@/modules/billing/types/note.types'
import type { IPaginatedResponse } from '@/types/api.types'
import { buildNotesColumns } from './notes-columns'

const ALL_VALUE = 'all'

export interface NoteListPageBaseProps {
  title: string
  description: string
  basePath: string
  emptyTitle: string
  useNotes: (params: ReturnType<typeof useNoteQueryParams>['params']) => {
    data: IPaginatedResponse<INoteListItem> | undefined
    isLoading: boolean
  }
  useVoidNote: () => {
    mutate: (id: string, options?: { onSuccess?: () => void }) => void
    isPending: boolean
  }
  voidConfirmTitle: (note: INoteListItem) => string
}

/** Shared list page for credit notes and debit notes — identical UX, only labels/hooks/route differ. */
export function NoteListPageBase({
  title,
  description,
  basePath,
  emptyTitle,
  useNotes,
  useVoidNote,
  voidConfirmTitle,
}: NoteListPageBaseProps) {
  const navigate = useNavigate()
  const { params, setParams } = useNoteQueryParams()
  const { data, isLoading } = useNotes(params)

  const [customerSearch, setCustomerSearch] = React.useState('')
  const { data: customerOptions = [], isLoading: loadingCustomers } = useBillingCustomerOptions(customerSearch)

  const voidNote = useVoidNote()
  const [noteToVoid, setNoteToVoid] = React.useState<INoteListItem | null>(null)

  const buildActions = (note: INoteListItem): ActionsDropdownAction[] => [
    { label: 'Ver detalle', icon: Eye, onClick: () => void navigate(`${basePath}/${note.id}`) },
    {
      label: 'Anular',
      icon: XCircle,
      variant: 'destructive',
      separatorBefore: true,
      disabled: note.status === ENoteStatus.VOIDED,
      onClick: () => setNoteToVoid(note),
    },
  ]

  const columns = buildNotesColumns({ basePath, renderActions: (note) => <ActionsDropdown actions={buildActions(note)} /> })

  return (
    <div className="space-y-6">
      <PageHeader title={title} description={description} />

      <Content>
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          isLoading={isLoading}
          manualFiltering
          initialSearchValue={params.search}
          onSearchChange={(search) => setParams({ search })}
          searchPlaceholder="Buscar por número..."
          filters={
            <>
              <DateRangePicker
                value={{ from: params.dateFrom ? new Date(params.dateFrom) : null, to: params.dateTo ? new Date(params.dateTo) : null }}
                onChange={(range) =>
                  setParams({
                    dateFrom: range.from ? range.from.toISOString() : null,
                    dateTo: range.to ? range.to.toISOString() : null,
                  })
                }
                placeholder="Rango de fechas"
              />
              <Combobox
                options={customerOptions.map((option) => ({ value: option.id, label: option.name }))}
                value={params.customerId}
                onChange={(customerId) => setParams({ customerId })}
                onSearchChange={setCustomerSearch}
                loading={loadingCustomers}
                placeholder="Cliente"
                triggerClassName="w-48"
              />
              <Select
                value={params.status ?? ALL_VALUE}
                onValueChange={(value) => setParams({ status: value === ALL_VALUE ? null : (value as ENoteStatus) })}
              >
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_VALUE}>Todos los estados</SelectItem>
                  {NOTE_STATUS_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </>
          }
          onRowClick={(note) => navigate(`${basePath}/${note.id}`)}
          emptyState={{ title: emptyTitle }}
          serverPagination={{
            pageIndex: params.page - 1,
            pageSize: params.pageSize,
            pageCount: data?.meta?.totalPages ?? 0,
            totalCount: data?.meta?.total ?? 0,
            onPageIndexChange: (pageIndex) => setParams({ page: pageIndex + 1 }),
            onPageSizeChange: (pageSize) => setParams({ pageSize, page: 1 }),
          }}
        />
      </Content>

      <ConfirmDialog
        open={Boolean(noteToVoid)}
        onOpenChange={(open) => !open && setNoteToVoid(null)}
        title={noteToVoid ? voidConfirmTitle(noteToVoid) : ''}
        description="Esta acción no se puede deshacer."
        confirmLabel="Anular"
        loading={voidNote.isPending}
        onConfirm={() => {
          if (!noteToVoid) return
          voidNote.mutate(noteToVoid.id, { onSuccess: () => setNoteToVoid(null) })
        }}
      />
    </div>
  )
}
