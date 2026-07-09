import { User } from 'lucide-react'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { CUSTOMER_STATUS_LABEL, CUSTOMER_STATUS_VARIANT } from '@/modules/customers/constants/customer.constants'
import type { ICustomerListItem } from '@/modules/customers/types/customer.types'

export interface CustomerCardProps {
  customer: ICustomerListItem
}

/** Mobile/responsive fallback for the customers table (FADS-003: CustomerCard). */
export function CustomerCard({ customer }: CustomerCardProps) {
  return (
    <Link to={`/customers/${customer.id}`}>
      <Card className="gap-3 py-4 transition-shadow duration-150 hover:shadow-dropdown">
        <CardContent className="flex gap-3 px-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <User className="size-5" />
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{customer.fullName}</p>
                <p className="text-xs text-muted-foreground">{customer.document}</p>
              </div>
              <Badge variant={CUSTOMER_STATUS_VARIANT[customer.status]}>
                {CUSTOMER_STATUS_LABEL[customer.status]}
              </Badge>
            </div>
            <p className="truncate text-xs text-muted-foreground">
              {customer.phone ?? 'Sin teléfono'} · {customer.city ?? 'Sin ciudad'}
            </p>
            <p className="pt-1 text-xs text-muted-foreground">
              Compras: <span className="font-medium text-foreground">{customer.purchaseCount}</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
