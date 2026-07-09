import { Link } from 'react-router'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { INVOICE_STATUS_LABEL, INVOICE_STATUS_VARIANT } from '@/modules/billing/constants/billing.constants'
import type { IInvoiceListItem } from '@/modules/billing/types/invoice.types'
import { formatCurrencyCOP } from '@/utils/currency'

export interface InvoiceCardProps {
  invoice: IInvoiceListItem
}

/** Mobile/responsive fallback for the invoices table (CDS-001/FADS-003: InvoiceCard). */
export function InvoiceCard({ invoice }: InvoiceCardProps) {
  return (
    <Link to={`/billing/invoices/${invoice.id}`}>
      <Card className="gap-2 py-4 transition-shadow duration-150 hover:shadow-dropdown">
        <CardContent className="space-y-1.5 px-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{invoice.number}</p>
              <p className="text-xs text-muted-foreground">
                {format(new Date(invoice.date), 'd MMM yyyy', { locale: es })}
              </p>
            </div>
            <Badge variant={INVOICE_STATUS_VARIANT[invoice.status]}>{INVOICE_STATUS_LABEL[invoice.status]}</Badge>
          </div>
          <p className="truncate text-xs text-muted-foreground">{invoice.customerName}</p>
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-muted-foreground">Venta {invoice.saleNumber}</span>
            <span className="text-sm font-semibold text-foreground">{formatCurrencyCOP(invoice.total)}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
