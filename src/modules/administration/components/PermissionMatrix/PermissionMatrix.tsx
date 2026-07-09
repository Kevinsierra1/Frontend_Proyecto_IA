import { Checkbox } from '@/components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { PERMISSION_ACTIONS, PERMISSION_ACTION_LABEL, PERMISSION_MODULES } from '@/modules/administration/constants/admin.constants'
import { type EPermissionAction, type TPermissionsMap } from '@/modules/administration/types/role.types'
import { cn } from '@/lib/utils'

export interface PermissionMatrixProps {
  permissions: TPermissionsMap
  onChange: (permissions: TPermissionsMap) => void
  disabled?: boolean
  className?: string
}

/** Módulo × Acción permission grid for a role (CDS-001: PermissionMatrix, FDS-009 §7). */
export function PermissionMatrix({ permissions, onChange, disabled, className }: PermissionMatrixProps) {
  const isGranted = (moduleKey: string, action: EPermissionAction) =>
    (permissions[moduleKey] ?? []).includes(action)

  const toggleCell = (moduleKey: string, action: EPermissionAction) => {
    const current = permissions[moduleKey] ?? []
    const next = current.includes(action) ? current.filter((item) => item !== action) : [...current, action]
    onChange({ ...permissions, [moduleKey]: next })
  }

  const toggleRow = (moduleKey: string) => {
    const allGranted = PERMISSION_ACTIONS.every((action) => isGranted(moduleKey, action))
    onChange({ ...permissions, [moduleKey]: allGranted ? [] : [...PERMISSION_ACTIONS] })
  }

  const toggleColumn = (action: EPermissionAction) => {
    const allGranted = PERMISSION_MODULES.every((module) => isGranted(module.key, action))
    const next: TPermissionsMap = { ...permissions }
    for (const module of PERMISSION_MODULES) {
      const current = next[module.key] ?? []
      next[module.key] = allGranted
        ? current.filter((item) => item !== action)
        : current.includes(action)
          ? current
          : [...current, action]
    }
    onChange(next)
  }

  return (
    <div className={cn('overflow-x-auto rounded-card border', className)}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Módulo</TableHead>
            {PERMISSION_ACTIONS.map((action) => (
              <TableHead key={action} className="text-center">
                <button
                  type="button"
                  disabled={disabled}
                  className="text-xs font-medium text-muted-foreground hover:text-foreground disabled:pointer-events-none"
                  onClick={() => toggleColumn(action)}
                >
                  {PERMISSION_ACTION_LABEL[action]}
                </button>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {PERMISSION_MODULES.map((module) => (
            <TableRow key={module.key}>
              <TableCell>
                <button
                  type="button"
                  disabled={disabled}
                  className="text-sm font-medium text-foreground hover:underline disabled:pointer-events-none"
                  onClick={() => toggleRow(module.key)}
                >
                  {module.label}
                </button>
              </TableCell>
              {PERMISSION_ACTIONS.map((action) => (
                <TableCell key={action} className="text-center">
                  <Checkbox
                    checked={isGranted(module.key, action)}
                    disabled={disabled}
                    onCheckedChange={() => toggleCell(module.key, action)}
                    aria-label={`${PERMISSION_ACTION_LABEL[action]} en ${module.label}`}
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
