import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useLocationOptions } from '@/modules/inventory/hooks'

export interface WarehouseSelectorProps {
  value: string | null
  onChange: (value: string | null) => void
  placeholder?: string
  className?: string
}

const ALL_VALUE = 'all'

/** Location/warehouse picker reused across inventory filters and forms (CDS-001: WarehouseSelector). */
export function WarehouseSelector({
  value,
  onChange,
  placeholder = 'Ubicación',
  className,
}: WarehouseSelectorProps) {
  const { data: locations = [], isLoading } = useLocationOptions()

  return (
    <Select
      value={value ?? ALL_VALUE}
      onValueChange={(next) => onChange(next === ALL_VALUE ? null : next)}
      disabled={isLoading}
    >
      <SelectTrigger className={className}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL_VALUE}>Todas las ubicaciones</SelectItem>
        {locations.map((location) => (
          <SelectItem key={location.id} value={location.id}>
            {location.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
