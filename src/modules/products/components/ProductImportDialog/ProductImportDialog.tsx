import * as React from 'react'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Modal } from '@/shared/dialogs/Modal'
import { FileUploader, type FileUploaderItem } from '@/shared/upload/FileUploader'
import { useImportProducts } from '@/modules/products/hooks'

export interface ProductImportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Two-step import: pick a file, then review the success/error summary before closing (FADS-002 §16). */
export function ProductImportDialog({ open, onOpenChange }: ProductImportDialogProps) {
  const importProducts = useImportProducts()
  const [file, setFile] = React.useState<FileUploaderItem | null>(null)

  const handleClose = (nextOpen: boolean) => {
    if (!nextOpen) {
      setFile(null)
      importProducts.reset()
    }
    onOpenChange(nextOpen)
  }

  const handleFilesAdded = (files: File[]) => {
    const picked = files[0]
    if (!picked) return
    setFile({ id: picked.name, name: picked.name, size: picked.size, status: 'uploading', progress: 0 })
    importProducts.mutate(picked, {
      onSuccess: (result) => {
        setFile({
          id: picked.name,
          name: picked.name,
          size: picked.size,
          status: result.errorCount > 0 ? 'error' : 'success',
        })
      },
      onError: () => {
        setFile({
          id: picked.name,
          name: picked.name,
          size: picked.size,
          status: 'error',
          errorMessage: 'No fue posible procesar el archivo.',
        })
      },
    })
  }

  const result = importProducts.data

  return (
    <Modal
      open={open}
      onOpenChange={handleClose}
      title="Importar productos"
      description="Sube un archivo .xlsx o .csv con la plantilla de productos."
      footer={<Button onClick={() => handleClose(false)}>Cerrar</Button>}
    >
      <div className="space-y-4">
        <FileUploader
          files={file ? [file] : []}
          onFilesAdded={handleFilesAdded}
          onRemove={() => {
            setFile(null)
            importProducts.reset()
          }}
          accept=".xlsx,.csv"
          multiple={false}
          helperText="Formatos soportados: .xlsx, .csv"
        />

        {result && (
          <Alert variant={result.errorCount > 0 ? 'warning' : 'success'}>
            {result.errorCount > 0 ? (
              <AlertCircle className="text-warning" />
            ) : (
              <CheckCircle2 className="text-success" />
            )}
            <AlertTitle>
              {result.successCount} de {result.totalRows} productos importados
            </AlertTitle>
            {result.errors.length > 0 && (
              <AlertDescription>
                <ul className="list-disc space-y-0.5 pl-4">
                  {result.errors.slice(0, 5).map((error) => (
                    <li key={error.row}>
                      Fila {error.row}: {error.message}
                    </li>
                  ))}
                </ul>
              </AlertDescription>
            )}
          </Alert>
        )}
      </div>
    </Modal>
  )
}
