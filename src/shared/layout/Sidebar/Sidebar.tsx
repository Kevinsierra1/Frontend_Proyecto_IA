import * as React from 'react'
import { NavLink, useLocation } from 'react-router'
import { GlassWater, PanelLeftClose, PanelLeftOpen, Search, Star } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { ALL_NAV_LEAVES, NAV_SECTIONS, findActiveNavTo } from '@/shared/navigation/nav-config'
import { useSidebarStore } from '@/shared/store/sidebar.store'
import { cn } from '@/lib/utils'

export function Sidebar() {
  const location = useLocation()
  const activeTo = findActiveNavTo(location.pathname)
  const collapsed = useSidebarStore((state) => state.collapsed)
  const toggleCollapsed = useSidebarStore((state) => state.toggleCollapsed)
  const favorites = useSidebarStore((state) => state.favorites)
  const recentModules = useSidebarStore((state) => state.recentModules)
  const toggleFavorite = useSidebarStore((state) => state.toggleFavorite)
  const pushRecentModule = useSidebarStore((state) => state.pushRecentModule)
  const [query, setQuery] = React.useState('')

  const filteredSections = query
    ? NAV_SECTIONS.map((section) => ({
        ...section,
        children: section.children?.filter((child) =>
          child.label.toLowerCase().includes(query.toLowerCase()),
        ),
      })).filter(
        (section) =>
          section.label.toLowerCase().includes(query.toLowerCase()) ||
          (section.children && section.children.length > 0),
      )
    : NAV_SECTIONS

  const favoriteLeaves = ALL_NAV_LEAVES.filter((leaf) => favorites.includes(leaf.id))
  const recentLeaves = recentModules
    .map((id) => ALL_NAV_LEAVES.find((leaf) => leaf.id === id))
    .filter((leaf): leaf is (typeof ALL_NAV_LEAVES)[number] => Boolean(leaf))

  return (
    <aside
      className={cn(
        'sticky top-0 flex h-svh shrink-0 flex-col bg-sidebar text-sidebar-foreground transition-[width] duration-200',
        collapsed ? 'w-20' : 'w-70',
      )}
    >
      <div className="flex h-16 shrink-0 items-center gap-2 border-b border-sidebar-border px-4">
        <GlassWater className="size-6 shrink-0 text-sidebar-primary" aria-hidden="true" />
        {!collapsed && (
          <span className="truncate text-sm font-semibold tracking-tight">SmartLiquor ERP</span>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="ml-auto size-7 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          onClick={toggleCollapsed}
          aria-label={collapsed ? 'Expandir menú' : 'Colapsar menú'}
        >
          {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
        </Button>
      </div>

      {!collapsed && (
        <div className="border-b border-sidebar-border p-3">
          <div className="relative">
            <Search className="absolute inset-y-0 left-2.5 my-auto size-3.5 text-sidebar-foreground/50" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar módulo..."
              className="h-8 border-sidebar-border bg-sidebar-accent/40 pl-8 text-xs text-sidebar-foreground placeholder:text-sidebar-foreground/50 focus-visible:ring-sidebar-ring"
            />
          </div>
        </div>
      )}

      <nav className="flex-1 space-y-4 overflow-y-auto px-2 py-3">
        {!collapsed && favoriteLeaves.length > 0 && (
          <SidebarGroup label="Favoritos">
            {favoriteLeaves.map((leaf) => (
              <SidebarLink
                key={leaf.id}
                to={leaf.to}
                label={leaf.label}
                icon={leaf.icon}
                collapsed={collapsed}
                active={leaf.to === activeTo}
                onNavigate={() => pushRecentModule(leaf.id)}
              />
            ))}
          </SidebarGroup>
        )}

        {!collapsed && recentLeaves.length > 0 && (
          <SidebarGroup label="Recientes">
            {recentLeaves.map((leaf) => (
              <SidebarLink
                key={leaf.id}
                to={leaf.to}
                label={leaf.label}
                icon={leaf.icon}
                collapsed={collapsed}
                active={leaf.to === activeTo}
                onNavigate={() => pushRecentModule(leaf.id)}
              />
            ))}
          </SidebarGroup>
        )}

        {filteredSections.map((section) => (
          <div key={section.id}>
            {section.to ? (
              <SidebarLink
                to={section.to}
                label={section.label}
                icon={section.icon}
                collapsed={collapsed}
                active={section.to === activeTo}
                onNavigate={() => pushRecentModule(section.id)}
                onToggleFavorite={() => toggleFavorite(section.id)}
                isFavorite={favorites.includes(section.id)}
              />
            ) : (
              <SidebarGroup label={section.label} icon={section.icon} collapsed={collapsed}>
                {section.children?.map((child) => (
                  <SidebarLink
                    key={child.id}
                    to={child.to}
                    label={child.label}
                    icon={collapsed ? section.icon : undefined}
                    collapsed={collapsed}
                    nested
                    active={child.to === activeTo}
                    onNavigate={() => pushRecentModule(child.id)}
                    onToggleFavorite={() => toggleFavorite(child.id)}
                    isFavorite={favorites.includes(child.id)}
                  />
                ))}
              </SidebarGroup>
            )}
          </div>
        ))}
      </nav>
    </aside>
  )
}

interface SidebarGroupProps {
  label: string
  icon?: React.ComponentType<{ className?: string }>
  collapsed?: boolean
  children: React.ReactNode
}

function SidebarGroup({ label, icon: Icon, collapsed, children }: SidebarGroupProps) {
  if (collapsed) {
    return <div className="space-y-1">{children}</div>
  }

  return (
    <div>
      <div className="flex items-center gap-2 px-2 py-1.5 text-xs font-medium tracking-wide text-sidebar-foreground/50 uppercase">
        {Icon && <Icon className="size-3.5" />}
        {label}
      </div>
      <div className="space-y-0.5">{children}</div>
    </div>
  )
}

interface SidebarLinkProps {
  to: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
  collapsed?: boolean
  nested?: boolean
  active?: boolean
  isFavorite?: boolean
  onNavigate?: () => void
  onToggleFavorite?: () => void
}

function SidebarLink({
  to,
  label,
  icon: Icon,
  collapsed,
  nested,
  active,
  isFavorite,
  onNavigate,
  onToggleFavorite,
}: SidebarLinkProps) {
  const link = (
    <NavLink
      to={to}
      onClick={onNavigate}
      className={cn(
        'group flex items-center gap-2.5 rounded-btn px-2.5 py-2 text-sm font-medium transition-colors duration-150',
        'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
        active ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-sidebar-foreground/80',
        nested && !collapsed && 'ml-1 pl-6',
        collapsed && 'justify-center px-0',
      )}
    >
      {Icon && <Icon className="size-4 shrink-0" />}
      {!collapsed && <span className="flex-1 truncate">{label}</span>}
      {!collapsed && onToggleFavorite && (
        <button
          type="button"
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            onToggleFavorite()
          }}
          className={cn(
            'opacity-0 transition-opacity group-hover:opacity-100',
            isFavorite && 'opacity-100',
          )}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Marcar como favorito'}
        >
          <Star className={cn('size-3.5', isFavorite && 'fill-premium text-premium')} />
        </button>
      )}
    </NavLink>
  )

  if (!collapsed) {
    return link
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}
