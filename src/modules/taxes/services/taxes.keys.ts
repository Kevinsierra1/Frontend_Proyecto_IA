export const taxesKeys = {
  all: ['taxes'] as const,
  lists: () => [...taxesKeys.all, 'list'] as const,
}
