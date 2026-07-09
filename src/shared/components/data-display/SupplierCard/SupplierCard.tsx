import { Building2 } from 'lucide-react'
import { Link } from 'react-router'

import { Badge, type badgeVariants } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import type { VariantProps } from 'class-variance-authority'

export interface SupplierCardProps {
  /** When provided, the card links to the supplier's detail page. */
  id?: string
  name: string
  nit?: string
  contactName?: string
  phone?: string
  /** Optional status badge, e.g. from the Suppliers module's list. */
  status?: { label: string; variant: VariantProps<typeof badgeVariants>['variant'] }
  purchaseCount?: number
  className?: string
}

/** Compact supplier summary (CDS-001: SupplierCard) — used both as a static summary (e.g. inside a purchase order's detail) and, when `id` is set, as the Suppliers module's mobile table-row fallback. */
export function SupplierCard({ id, name, nit, contactName, phone, status, purchaseCount, className }: SupplierCardProps) {
  const content = (
    <Card className={className}>
      <CardContent className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Building2 className="size-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="truncate text-sm font-medium text-foreground">{name}</p>
            {status && <Badge variant={status.variant}>{status.label}</Badge>}
          </div>
          <p className="truncate text-xs text-muted-foreground">
            {[nit, contactName, phone].filter(Boolean).join(' · ') || 'Sin información adicional'}
          </p>
          {purchaseCount !== undefined && (
            <p className="pt-1 text-xs text-muted-foreground">
              Compras: <span className="font-medium text-foreground">{purchaseCount}</span>
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )

  return id ? <Link to={`/suppliers/${id}`}>{content}</Link> : content
}
