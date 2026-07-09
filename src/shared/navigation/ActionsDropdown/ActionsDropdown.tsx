import { Fragment } from 'react'
import { MoreHorizontal } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { ActionsDropdownProps } from './ActionsDropdown.types'

/**
 * Generic "…" actions menu reused for row actions, card actions, context
 * menus and user menus (CDS-001 Dropdown spec). Pass `trigger` to replace
 * the default icon button, e.g. with an avatar for a user menu.
 */
export function ActionsDropdown({
  actions,
  label = 'Más acciones',
  align = 'end',
  trigger,
  disabled,
}: ActionsDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={disabled}>
        {trigger ?? (
          <Button variant="ghost" size="icon" aria-label={label} className="size-8">
            <MoreHorizontal className="size-4" />
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="w-48">
        {actions.map((action) => (
          <Fragment key={action.label}>
            {action.separatorBefore && <DropdownMenuSeparator />}
            <DropdownMenuItem
              variant={action.variant}
              disabled={action.disabled}
              onSelect={() => action.onClick()}
            >
              {action.icon && <action.icon className="size-4" />}
              {action.label}
            </DropdownMenuItem>
          </Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
