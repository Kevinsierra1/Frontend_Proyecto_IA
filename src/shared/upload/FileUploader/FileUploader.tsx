import * as React from 'react'
import { AlertCircle, CheckCircle2, File as FileIcon, Upload, X } from 'lucide-react'

import { Progress } from '@/components/ui/progress'
import { formatBytes } from '@/utils/format-bytes'
import { cn } from '@/lib/utils'
import type { FileUploaderProps } from './FileUploader.types'

/**
 * Drag & drop file uploader with preview, per-file progress and removal
 * (CDS-001: FileUploader). Purely presentational: the caller decides how
 * files are actually uploaded and keeps `files` in sync via `onFilesAdded`
 * / status updates.
 */
export function FileUploader({
  files,
  onFilesAdded,
  onRemove,
  accept,
  multiple = true,
  maxSizeMB,
  disabled,
  helperText,
  className,
}: FileUploaderProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = React.useState(false)

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || disabled) return
    const incoming = Array.from(fileList).filter(
      (file) => !maxSizeMB || file.size <= maxSizeMB * 1024 * 1024,
    )
    if (incoming.length > 0) {
      onFilesAdded(incoming)
    }
  }

  return (
    <div className={cn('space-y-3', className)}>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click()
        }}
        onDragOver={(event) => {
          event.preventDefault()
          if (!disabled) setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setIsDragging(false)
          handleFiles(event.dataTransfer.files)
        }}
        aria-disabled={disabled}
        className={cn(
          'flex flex-col items-center justify-center gap-2 rounded-card border-2 border-dashed px-6 py-10 text-center transition-colors duration-150',
          isDragging ? 'border-ring bg-accent' : 'border-border hover:bg-accent/50',
          disabled && 'pointer-events-none opacity-50',
        )}
      >
        <Upload className="size-6 text-muted-foreground" aria-hidden="true" />
        <p className="text-sm font-medium text-foreground">
          Arrastra archivos aquí o <span className="text-primary underline">selecciónalos</span>
        </p>
        {helperText && <p className="text-xs text-muted-foreground">{helperText}</p>}
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="sr-only"
          onChange={(event) => {
            handleFiles(event.target.files)
            event.target.value = ''
          }}
        />
      </div>

      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-input border bg-card px-3 py-2"
            >
              {item.previewUrl ? (
                <img
                  src={item.previewUrl}
                  alt={item.name}
                  className="size-10 shrink-0 rounded-sm object-cover"
                />
              ) : (
                <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-muted text-muted-foreground">
                  <FileIcon className="size-4" />
                </div>
              )}

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">{formatBytes(item.size)}</p>
                {item.status === 'uploading' && (
                  <Progress value={item.progress ?? 0} className="mt-1 h-1.5" />
                )}
                {item.status === 'error' && item.errorMessage && (
                  <p className="mt-1 text-xs text-destructive">{item.errorMessage}</p>
                )}
              </div>

              {item.status === 'success' && (
                <CheckCircle2 className="size-4 shrink-0 text-success" aria-hidden="true" />
              )}
              {item.status === 'error' && (
                <AlertCircle className="size-4 shrink-0 text-destructive" aria-hidden="true" />
              )}

              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="shrink-0 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label={`Quitar ${item.name}`}
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
