import type { IListInvoicesParams } from './invoices.service'
import type { IListNotesParams } from './notes.service'

export const invoicesKeys = {
  all: ['billing', 'invoices'] as const,
  lists: () => [...invoicesKeys.all, 'list'] as const,
  list: (params: IListInvoicesParams) => [...invoicesKeys.lists(), params] as const,
  details: () => [...invoicesKeys.all, 'detail'] as const,
  detail: (id: string) => [...invoicesKeys.details(), id] as const,
}

export const creditNotesKeys = {
  all: ['billing', 'credit-notes'] as const,
  lists: () => [...creditNotesKeys.all, 'list'] as const,
  list: (params: IListNotesParams) => [...creditNotesKeys.lists(), params] as const,
  details: () => [...creditNotesKeys.all, 'detail'] as const,
  detail: (id: string) => [...creditNotesKeys.details(), id] as const,
}

export const debitNotesKeys = {
  all: ['billing', 'debit-notes'] as const,
  lists: () => [...debitNotesKeys.all, 'list'] as const,
  list: (params: IListNotesParams) => [...debitNotesKeys.lists(), params] as const,
  details: () => [...debitNotesKeys.all, 'detail'] as const,
  detail: (id: string) => [...debitNotesKeys.details(), id] as const,
}
