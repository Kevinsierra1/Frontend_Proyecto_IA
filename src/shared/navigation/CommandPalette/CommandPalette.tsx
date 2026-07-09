import * as React from 'react'
import { useNavigate } from 'react-router'

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { ALL_NAV_LEAVES } from '@/shared/navigation/nav-config'
import { useSidebarStore } from '@/shared/store/sidebar.store'

export interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const navigate = useNavigate()
  const pushRecentModule = useSidebarStore((state) => state.pushRecentModule)

  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        onOpenChange(!open)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onOpenChange])

  const handleSelect = (id: string, to: string) => {
    onOpenChange(false)
    pushRecentModule(id)
    void navigate(to)
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Buscar módulo, producto, cliente..." />
      <CommandList>
        <CommandEmpty>No se encontraron resultados.</CommandEmpty>
        <CommandGroup heading="Módulos">
          {ALL_NAV_LEAVES.map((leaf) => (
            <CommandItem key={leaf.id} value={leaf.label} onSelect={() => handleSelect(leaf.id, leaf.to)}>
              <leaf.icon className="size-4" aria-hidden="true" />
              {leaf.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
