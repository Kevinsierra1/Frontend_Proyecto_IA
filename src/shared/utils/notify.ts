import { toast, type ExternalToast } from 'sonner'

/**
 * Single entry point for toast notifications (CDS-001: Notification).
 * Wraps sonner so every module uses the same four variants instead of
 * calling `toast` directly with inconsistent options.
 */
export const notify = {
  success: (message: string, options?: ExternalToast) => toast.success(message, options),
  error: (message: string, options?: ExternalToast) => toast.error(message, options),
  warning: (message: string, options?: ExternalToast) => toast.warning(message, options),
  info: (message: string, options?: ExternalToast) => toast.info(message, options),
  dismiss: (id?: string | number) => toast.dismiss(id),
}
