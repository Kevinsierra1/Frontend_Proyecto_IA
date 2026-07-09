import * as React from 'react'
import { Eye } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Modal } from '@/shared/dialogs/Modal'
import { DateRangePicker } from '@/shared/inputs/DateRangePicker'
import { Content, PageHeader } from '@/shared/layout'
import { useMediaQuery } from '@/shared/hooks'
import { DataTable } from '@/shared/table/DataTable'
import { AuditTimeline } from '@/modules/administration/components'
import { AUDIT_RESULT_OPTIONS, PERMISSION_MODULES } from '@/modules/administration/constants/admin.constants'
import { useAuditLog, useAuditQueryParams } from '@/modules/administration/hooks'
import type { EAuditResult, IAuditLogEntry } from '@/modules/administration/types/audit.types'
import { buildAuditColumns } from './audit-columns'

const ALL_VALUE = 'all'

export function AuditLogPage() {
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const { params, setParams } = useAuditQueryParams()
  const { data, isLoading } = useAuditLog(params)

  const [entryToView, setEntryToView] = React.useState<IAuditLogEntry | null>(null)

  const columns = buildAuditColumns({
    renderActions: (entry) => (
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Ver detalle de ${entry.action}`}
        onClick={() => setEntryToView(entry)}
      >
        <Eye className="size-4" />
      </Button>
    ),
  })

  return (
    <div className="space-y-6">
      <PageHeader title="Auditoría" description="Historial de acciones realizadas en el sistema." />

      <Content>
        {isDesktop ? (
          <DataTable
            columns={columns}
            data={data?.data ?? []}
            isLoading={isLoading}
            manualFiltering
            initialSearchValue={params.search}
            onSearchChange={(search) => setParams({ search })}
            searchPlaceholder="Buscar por usuario o acción..."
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
                <Select
                  value={params.module ?? ALL_VALUE}
                  onValueChange={(value) => setParams({ module: value === ALL_VALUE ? null : value })}
                >
                  <SelectTrigger className="w-44">
                    <SelectValue placeholder="Módulo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ALL_VALUE}>Todos los módulos</SelectItem>
                    {PERMISSION_MODULES.map((module) => (
                      <SelectItem key={module.key} value={module.key}>
                        {module.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select
                  value={params.result ?? ALL_VALUE}
                  onValueChange={(value) => setParams({ result: value === ALL_VALUE ? null : (value as EAuditResult) })}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Resultado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ALL_VALUE}>Todos</SelectItem>
                    {AUDIT_RESULT_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </>
            }
            emptyState={{ title: 'Sin actividad registrada para estos filtros.' }}
            serverPagination={{
              pageIndex: params.page - 1,
              pageSize: params.pageSize,
              pageCount: data?.meta?.totalPages ?? 0,
              totalCount: data?.meta?.total ?? 0,
              onPageIndexChange: (pageIndex) => setParams({ page: pageIndex + 1 }),
              onPageSizeChange: (pageSize) => setParams({ pageSize, page: 1 }),
            }}
          />
        ) : (
          <AuditTimeline events={data?.data ?? []} />
        )}
      </Content>

      <Modal
        open={Boolean(entryToView)}
        onOpenChange={(open) => !open && setEntryToView(null)}
        title="Detalle de auditoría"
        description={entryToView ? `${entryToView.action} · ${entryToView.userName}` : undefined}
      >
        <pre className="max-h-96 overflow-auto rounded-input bg-muted p-3 text-xs whitespace-pre-wrap text-foreground">
          {entryToView?.detail ?? 'Sin detalle adicional registrado.'}
        </pre>
      </Modal>
    </div>
  )
}
