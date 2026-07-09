export interface FileUploaderItem {
  id: string
  name: string
  size: number
  previewUrl?: string
  /** 0-100. Leave `undefined` once the upload has finished. */
  progress?: number
  status?: 'uploading' | 'success' | 'error'
  errorMessage?: string
}

export interface FileUploaderProps {
  /** Controlled list of files with their current upload state. */
  files: FileUploaderItem[]
  /** Called with the raw `File`s picked or dropped; the caller owns starting the upload and updating `files`. */
  onFilesAdded: (files: File[]) => void
  onRemove: (id: string) => void
  accept?: string
  multiple?: boolean
  maxSizeMB?: number
  disabled?: boolean
  helperText?: string
  className?: string
}
