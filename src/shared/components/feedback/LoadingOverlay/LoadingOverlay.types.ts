export interface LoadingOverlayProps {
  show: boolean
  message?: string
  /** Covers the viewport when `true` (default); covers the nearest `relative` ancestor otherwise. */
  fullScreen?: boolean
  className?: string
}
