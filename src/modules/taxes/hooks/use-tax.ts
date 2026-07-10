import { useTaxes } from './use-taxes'

/**
 * The backend has no `GET /taxes/{id}` endpoint — only `GetAll`. Deriving a
 * single tax from the already-fetched (and cached) list avoids adding a
 * backend endpoint just for this edit page.
 */
export function useTax(id: string | undefined) {
  const { data, isLoading } = useTaxes()
  return { data: data?.find((tax) => tax.id === id), isLoading }
}
