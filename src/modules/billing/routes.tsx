import type { RouteObject } from 'react-router'

export const billingRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { InvoicesListPage } = await import('./pages/InvoicesListPage')
      return { Component: InvoicesListPage }
    },
  },
  {
    path: 'invoices',
    lazy: async () => {
      const { InvoicesListPage } = await import('./pages/InvoicesListPage')
      return { Component: InvoicesListPage }
    },
  },
  {
    path: 'invoices/:id',
    lazy: async () => {
      const { InvoiceDetailPage } = await import('./pages/InvoiceDetailPage')
      return { Component: InvoiceDetailPage }
    },
  },
  {
    path: 'credit-notes',
    lazy: async () => {
      const { CreditNotesListPage } = await import('./pages/CreditNotesListPage')
      return { Component: CreditNotesListPage }
    },
  },
  {
    path: 'credit-notes/:id',
    lazy: async () => {
      const { CreditNoteDetailPage } = await import('./pages/CreditNoteDetailPage')
      return { Component: CreditNoteDetailPage }
    },
  },
  {
    path: 'debit-notes',
    lazy: async () => {
      const { DebitNotesListPage } = await import('./pages/DebitNotesListPage')
      return { Component: DebitNotesListPage }
    },
  },
  {
    path: 'debit-notes/:id',
    lazy: async () => {
      const { DebitNoteDetailPage } = await import('./pages/DebitNoteDetailPage')
      return { Component: DebitNoteDetailPage }
    },
  },
]
