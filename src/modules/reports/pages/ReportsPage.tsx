import * as React from 'react'
import { Download } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ChartCard } from '@/shared/charts/ChartCard'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { DateRangePicker } from '@/shared/inputs/DateRangePicker'
import { Content, PageHeader } from '@/shared/layout'
import { REPORT_LABEL_COLUMN, REPORT_TYPE_LABEL, REPORT_TYPE_OPTIONS } from '@/modules/reports/constants/reports.constants'
import { useExportReport, useReport } from '@/modules/reports/hooks'
import { EReportType } from '@/modules/reports/types/report.types'
import { formatCurrencyCOP } from '@/utils/currency'

export function ReportsPage() {
  const [type, setType] = React.useState<EReportType>(EReportType.SALES_BY_DATE)
  const [dateRange, setDateRange] = React.useState<{ from: Date | null; to: Date | null }>({ from: null, to: null })

  const params = {
    type,
    dateFrom: dateRange.from ? dateRange.from.toISOString() : null,
    dateTo: dateRange.to ? dateRange.to.toISOString() : null,
  }

  const { data, isLoading } = useReport(params)
  const exportReport = useExportReport()
  const rows = data?.rows ?? []
  const hasQuantity = rows.some((row) => row.quantity !== null)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reportes"
        description="Genera reportes rápidos de ventas exportables a Excel y PDF."
      />

      <Content>
        <div className="flex flex-wrap items-center gap-3 rounded-card border bg-card p-4">
          <Select value={type} onValueChange={(value) => setType(value as EReportType)}>
            <SelectTrigger className="w-56">
              <SelectValue placeholder="Tipo de reporte" />
            </SelectTrigger>
            <SelectContent>
              {REPORT_TYPE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <DateRangePicker value={dateRange} onChange={setDateRange} placeholder="Rango de fechas" />

          <Button
            variant="outline"
            leftIcon={<Download className="size-4" />}
            loading={exportReport.isPending}
            onClick={() => exportReport.mutate(params)}
            className="ml-auto"
          >
            Exportar
          </Button>
        </div>

        <ChartCard title={REPORT_TYPE_LABEL[type]} description="Total por período" height={300} loading={isLoading}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} width={32} />
              <Tooltip
                formatter={(value) => formatCurrencyCOP(Number(value ?? 0))}
                contentStyle={{ borderRadius: 12, borderColor: 'var(--color-border)', fontSize: 13 }}
              />
              <Bar dataKey="total" name="Total" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="rounded-card border bg-card">
          {!isLoading && rows.length === 0 ? (
            <EmptyState
              className="border-none"
              title="Sin datos para este reporte."
              description="Ajusta el rango de fechas o intenta con otro tipo de reporte."
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{REPORT_LABEL_COLUMN[type]}</TableHead>
                  {hasQuantity && <TableHead>Cantidad</TableHead>}
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.label}>
                    <TableCell className="font-medium text-foreground">{row.label}</TableCell>
                    {hasQuantity && <TableCell>{row.quantity ?? '—'}</TableCell>}
                    <TableCell className="text-right">{formatCurrencyCOP(row.total)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </Content>
    </div>
  )
}
