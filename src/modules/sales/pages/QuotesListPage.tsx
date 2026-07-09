import * as React from 'react'
import { useNavigate } from 'react-router'
import { Eye, Plus, RefreshCw, XCircle } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ConfirmDialog } from '@/shared/dialogs'
import { Content, PageHeader } from '@/shared/layout'
import { ActionsDropdown, type ActionsDropdownAction } from '@/shared/navigation/ActionsDropdown'
import { DataTable } from '@/shared/table/DataTable'
import { QUOTE_STATUS_OPTIONS } from '@/modules/sales/constants/sale.constants'
import { useConvertQuoteToSale, useQuoteQueryParams, useQuotes, useVoidQuote } from '@/modules/sales/hooks'
import { EQuoteStatus, type IQuoteListItem } from '@/modules/sales/types/quote.types'
import { buildQuotesColumns } from './quotes-columns'

const ALL_VALUE = 'all'

export function QuotesListPage() {
  const navigate = useNavigate()
  const { params, setParams } = useQuoteQueryParams()
  const { data, isLoading } = useQuotes(params)

  const convertToSale = useConvertQuoteToSale()
  const voidQuote = useVoidQuote()
  const [quoteToVoid, setQuoteToVoid] = React.useState<IQuoteListItem | null>(null)

  const buildActions = (quote: IQuoteListItem): ActionsDropdownAction[] => [
    { label: 'Ver detalle', icon: Eye, onClick: () => void navigate(`/sales/quotes/${quote.id}`) },
    {
      label: 'Convertir en venta',
      icon: RefreshCw,
      disabled: quote.status !== EQuoteStatus.ACCEPTED && quote.status !== EQuoteStatus.SENT,
      onClick: () => convertToSale.mutate(quote.id),
    },
    {
      label: 'Anular',
      icon: XCircle,
      variant: 'destructive',
      separatorBefore: true,
      disabled: (
        [EQuoteStatus.REJECTED, EQuoteStatus.EXPIRED] as EQuoteStatus[]
      ).includes(quote.status),
      onClick: () => setQuoteToVoid(quote),
    },
  ]

  const columns = buildQuotesColumns({ renderActions: (quote) => <ActionsDropdown actions={buildActions(quote)} /> })

  return (
    <div className="space-y-6">
      <PageHeader
        title="Cotizaciones"
        description="Crea y da seguimiento a las cotizaciones enviadas a tus clientes."
        actions={
          <Button leftIcon={<Plus className="size-4" />} onClick={() => navigate('/sales/quotes/new')}>
            Nueva cotización
          </Button>
        }
      />

      <Content>
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          isLoading={isLoading}
          manualFiltering
          initialSearchValue={params.search}
          onSearchChange={(search) => setParams({ search })}
          searchPlaceholder="Buscar por número o cliente..."
          filters={
            <Select
              value={params.status ?? ALL_VALUE}
              onValueChange={(value) => setParams({ status: value === ALL_VALUE ? null : (value as EQuoteStatus) })}
            >
              <SelectTrigger className="w-44">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL_VALUE}>Todos los estados</SelectItem>
                {QUOTE_STATUS_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          }
          onRowClick={(quote) => navigate(`/sales/quotes/${quote.id}`)}
          emptyState={{
            title: 'Aún no existen cotizaciones.',
            description: 'Crea la primera cotización para un cliente.',
            action: <Button onClick={() => navigate('/sales/quotes/new')}>Crear primera cotización</Button>,
          }}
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
        open={Boolean(quoteToVoid)}
        onOpenChange={(open) => !open && setQuoteToVoid(null)}
        title={`¿Anular la cotización "${quoteToVoid?.number}"?`}
        description="Esta acción no se puede deshacer."
        confirmLabel="Anular cotización"
        loading={voidQuote.isPending}
        onConfirm={() => {
          if (!quoteToVoid) return
          voidQuote.mutate(quoteToVoid.id, { onSuccess: () => setQuoteToVoid(null) })
        }}
      />
    </div>
  )
}
