import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard,
  Package,
  Warehouse,
  ShoppingCart,
  Receipt,
  Users,
  Truck,
  Wallet,
  BarChart3,
  Shield,
} from 'lucide-react'

export interface NavLeaf {
  id: string
  label: string
  to: string
}

export interface NavSection {
  id: string
  label: string
  icon: LucideIcon
  to?: string
  children?: NavLeaf[]
}

export const NAV_SECTIONS: NavSection[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    to: '/',
  },
  {
    id: 'catalog',
    label: 'Catálogo',
    icon: Package,
    children: [
      { id: 'products', label: 'Productos', to: '/catalog/products' },
      { id: 'categories', label: 'Categorías', to: '/catalog/categories' },
      { id: 'brands', label: 'Marcas', to: '/catalog/brands' },
      { id: 'presentations', label: 'Presentaciones', to: '/catalog/presentations' },
      { id: 'units', label: 'Unidades', to: '/catalog/units' },
      { id: 'taxes', label: 'Impuestos', to: '/catalog/taxes' },
    ],
  },
  {
    id: 'inventory',
    label: 'Inventario',
    icon: Warehouse,
    children: [
      { id: 'stock', label: 'Existencias', to: '/inventory/stock' },
      { id: 'lots', label: 'Lotes', to: '/inventory/lots' },
      { id: 'adjustments', label: 'Ajustes', to: '/inventory/adjustments' },
      { id: 'movements', label: 'Movimientos', to: '/inventory/movements' },
      { id: 'kardex', label: 'Kardex', to: '/inventory/kardex' },
      { id: 'locations', label: 'Ubicaciones', to: '/inventory/locations' },
    ],
  },
  {
    id: 'purchases',
    label: 'Compras',
    icon: Truck,
    children: [
      { id: 'purchase-orders', label: 'Órdenes', to: '/purchases/orders' },
      { id: 'receptions', label: 'Recepciones', to: '/purchases/receptions' },
      { id: 'purchase-returns', label: 'Devoluciones', to: '/purchases/returns' },
    ],
  },
  {
    id: 'sales',
    label: 'Ventas',
    icon: ShoppingCart,
    children: [
      { id: 'pos', label: 'POS', to: '/sales/pos' },
      { id: 'sales-list', label: 'Ventas', to: '/sales' },
      { id: 'quotes', label: 'Cotizaciones', to: '/sales/quotes' },
    ],
  },
  {
    id: 'customers',
    label: 'Clientes',
    icon: Users,
    to: '/customers',
  },
  {
    id: 'suppliers',
    label: 'Proveedores',
    icon: Truck,
    to: '/suppliers',
  },
  {
    id: 'billing',
    label: 'Facturación',
    icon: Receipt,
    children: [
      { id: 'invoices', label: 'Facturas', to: '/billing/invoices' },
      { id: 'credit-notes', label: 'Notas Crédito', to: '/billing/credit-notes' },
      { id: 'debit-notes', label: 'Notas Débito', to: '/billing/debit-notes' },
    ],
  },
  {
    id: 'payments',
    label: 'Pagos',
    icon: Wallet,
    children: [
      { id: 'payment-methods', label: 'Métodos', to: '/payments/methods' },
      { id: 'collections', label: 'Recaudos', to: '/payments/collections' },
    ],
  },
  {
    id: 'reports',
    label: 'Reportes',
    icon: BarChart3,
    to: '/reports',
  },
  {
    id: 'administration',
    label: 'Administración',
    icon: Shield,
    children: [
      { id: 'users', label: 'Usuarios', to: '/admin/users' },
      { id: 'roles', label: 'Roles', to: '/admin/roles' },
      { id: 'permissions', label: 'Permisos', to: '/admin/permissions' },
      { id: 'audit', label: 'Auditoría', to: '/admin/audit' },
      { id: 'settings', label: 'Configuración', to: '/admin/settings' },
    ],
  },
]

export const ALL_NAV_LEAVES: (NavLeaf & { icon: LucideIcon })[] = NAV_SECTIONS.flatMap((section) =>
  section.children
    ? section.children.map((child) => ({ ...child, icon: section.icon }))
    : section.to
      ? [{ id: section.id, label: section.label, to: section.to, icon: section.icon }]
      : [],
)

/**
 * Picks the single nav leaf that should render as active for a given
 * pathname, using longest-prefix-match instead of NavLink's default
 * "any ancestor prefix matches" rule. This matters when one leaf's `to` is
 * itself a prefix of a sibling's (e.g. `/sales` vs `/sales/quotes`): without
 * this, both would light up while viewing `/sales/quotes`.
 */
export function findActiveNavTo(pathname: string, leaves: NavLeaf[] = ALL_NAV_LEAVES): string | null {
  let best: string | null = null

  for (const leaf of leaves) {
    const isMatch = leaf.to === '/' ? pathname === '/' : pathname === leaf.to || pathname.startsWith(`${leaf.to}/`)
    if (isMatch && (!best || leaf.to.length > best.length)) {
      best = leaf.to
    }
  }

  return best
}

/** Maps a section's first URL segment (e.g. `catalog`) to its sidebar group label, for the breadcrumb. */
export const SECTION_SEGMENT_LABELS: Record<string, string> = Object.fromEntries(
  NAV_SECTIONS.filter((section) => section.children).map((section) => [
    section.children?.[0]?.to.split('/').filter(Boolean)[0] ?? section.id,
    section.label,
  ]),
)
