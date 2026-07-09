export interface ICompanySettings {
  name: string
  nit: string
  address: string | null
  phone: string | null
  email: string | null
  logoUrl: string | null
}

export interface IRegionalSettings {
  currency: string
  timezone: string
  language: string
  dateFormat: string
}

export interface ISalesSettings {
  defaultIvaRate: number
  maxDiscount: number
  defaultCustomerName: string
  invoiceNumberingPrefix: string
}

export interface IInventorySettings {
  globalMinStock: number
  expirationAlerts: boolean
  strictAdjustmentApproval: boolean
}

export interface ISystemSettings {
  sessionTimeoutMinutes: number
  recordsPerPage: number
  loggingLevel: string
}

export interface ISettings {
  company: ICompanySettings
  regional: IRegionalSettings
  sales: ISalesSettings
  inventory: IInventorySettings
  system: ISystemSettings
}
