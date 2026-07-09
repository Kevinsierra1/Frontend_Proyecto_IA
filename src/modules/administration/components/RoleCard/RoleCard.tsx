import { ShieldCheck, Users } from 'lucide-react'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { ROLE_STATUS_LABEL, ROLE_STATUS_VARIANT } from '@/modules/administration/constants/admin.constants'
import type { IRoleListItem } from '@/modules/administration/types/role.types'

export interface RoleCardProps {
  role: IRoleListItem
}

/** Mobile/responsive fallback for the roles table (CDS-001: RoleCard). */
export function RoleCard({ role }: RoleCardProps) {
  return (
    <Link to={`/admin/roles/${role.id}/edit`}>
      <Card className="gap-2 py-4 transition-shadow duration-150 hover:shadow-dropdown">
        <CardContent className="space-y-2 px-4">
          <div className="flex items-start justify-between gap-2">
            <p className="truncate text-sm font-medium text-foreground">{role.name}</p>
            <Badge variant={ROLE_STATUS_VARIANT[role.status]}>{ROLE_STATUS_LABEL[role.status]}</Badge>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="size-3.5" /> {role.userCount} usuarios
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="size-3.5" /> {role.permissionCount} permisos
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
