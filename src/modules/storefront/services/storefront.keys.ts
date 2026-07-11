export const storefrontKeys = {
  products: (search?: string) => ['storefront', 'products', search ?? ''] as const,
  product: (id: string) => ['storefront', 'product', id] as const,
  categories: ['storefront', 'categories'] as const,
  paymentMethods: ['storefront', 'payment-methods'] as const,
  myOrders: (page: number, pageSize: number) => ['storefront', 'orders', page, pageSize] as const,
}
