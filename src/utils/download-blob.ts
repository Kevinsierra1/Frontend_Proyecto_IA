export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  // Some browsers (notably Firefox) only fire the download for an anchor attached to the DOM, and
  // revoking the object URL synchronously right after click() can race the browser's own download
  // initiation on larger files — both silently no-op the download with no visible error.
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
