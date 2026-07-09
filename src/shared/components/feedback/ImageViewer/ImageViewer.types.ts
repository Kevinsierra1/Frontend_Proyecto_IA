export interface ImageViewerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  src: string
  alt: string
  className?: string
}
