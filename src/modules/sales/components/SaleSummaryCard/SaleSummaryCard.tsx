import { Link } from 'react-router'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { PAYMENT_METHOD_LABEL, SALE_STATUS_LABEL, SALE_STATUS_VARIANT } from '@/modules/sales/constants/sale.constants'
import type { ISaleListItem } from '@/modules/sales/types/sale.types'
import { formatCurrencyCOP } from '@/utils/currency'

export interface SaleSummaryCardProps {
  sale: ISaleListItem
}

/** Mobile/responsive fallback for the sales history table (FADS-003 §SaleSummaryCard). */
export function SaleSummaryCard({ sale }: SaleSummaryCardProps) {
  return (
    <Link to={`/sales/${sale.id}`}>
      <Card className="gap-2 py-4 transition-shadow duration-150 hover:shadow-dropdown">
        <CardContent className="space-y-1.5 px-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{sale.number}</p>
              <p className="text-xs text-muted-foreground">
                {format(new Date(sale.date), "d MMM yyyy, HH:mm", { locale: es })}
              </p>
            </div>
            <Badge variant={SALE_STATUS_VARIANT[sale.status]}>{SALE_STATUS_LABEL[sale.status]}</Badge>
          </div>
          <p className="truncate text-xs text-muted-foreground">{sale.customerName}</p>
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-muted-foreground">{PAYMENT_METHOD_LABEL[sale.paymentMethod]}</span>
            <span className="text-sm font-semibold text-foreground">{formatCurrencyCOP(sale.total)}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
