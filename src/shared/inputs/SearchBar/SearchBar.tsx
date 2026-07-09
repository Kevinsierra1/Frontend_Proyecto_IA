import * as React from 'react'
import { Search, X } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { useDebounce } from '@/shared/hooks'
import { cn } from '@/lib/utils'
import type { SearchBarProps } from './SearchBar.types'

/**
 * Standalone debounced search input, reused across all entity listings
 * (Productos, Clientes, Proveedores, Usuarios, ...). Unlike `DataTable`'s
 * built-in toolbar search, this component is meant to be dropped anywhere
 * a text search is needed and wired to an external query/filter.
 */
export function SearchBar({
  value,
  onChange,
  placeholder = 'Buscar...',
  debounceMs = 300,
  disabled,
  autoFocus,
  className,
  'aria-label': ariaLabel,
}: SearchBarProps) {
  const [draft, setDraft] = React.useState(value)
  const debouncedDraft = useDebounce(draft, debounceMs)

  const onChangeRef = React.useRef(onChange)
  React.useEffect(() => {
    onChangeRef.current = onChange
  })

  React.useEffect(() => {
    setDraft(value)
  }, [value])

  const isFirstRender = React.useRef(true)
  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    onChangeRef.current(debouncedDraft)
  }, [debouncedDraft])

  return (
    <div className={cn('relative', className)}>
      <Search className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-muted-foreground" />
      <Input
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        aria-label={ariaLabel ?? placeholder}
        className="pr-9 pl-9"
      />
      {draft && (
        <button
          type="button"
          onClick={() => setDraft('')}
          className="absolute inset-y-0 right-3 my-auto text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Limpiar búsqueda"
        >
          <X className="size-3.5" />
        </button>
      )}
    </div>
  )
}
