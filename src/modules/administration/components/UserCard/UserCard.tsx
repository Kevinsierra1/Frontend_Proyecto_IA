import { Link } from 'react-router'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { USER_STATUS_LABEL, USER_STATUS_VARIANT } from '@/modules/administration/constants/admin.constants'
import type { IUserListItem } from '@/modules/administration/types/user.types'

export interface UserCardProps {
  user: IUserListItem
}

function getInitials(fullName: string): string {
  return fullName
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

/** Mobile/responsive fallback for the users table (CDS-001: UserCard). */
export function UserCard({ user }: UserCardProps) {
  return (
    <Link to={`/admin/users/${user.id}`}>
      <Card className="gap-3 py-4 transition-shadow duration-150 hover:shadow-dropdown">
        <CardContent className="flex gap-3 px-4">
          <Avatar>
            <AvatarFallback>{getInitials(user.fullName)}</AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{user.fullName}</p>
                <p className="truncate text-xs text-muted-foreground">@{user.username}</p>
              </div>
              <Badge variant={USER_STATUS_VARIANT[user.status]}>{USER_STATUS_LABEL[user.status]}</Badge>
            </div>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-muted-foreground">{user.roleName}</span>
              <span className="text-[11px] text-muted-foreground">
                {user.lastLoginAt
                  ? `Último acceso: ${format(new Date(user.lastLoginAt), 'd MMM yyyy', { locale: es })}`
                  : 'Sin accesos'}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
