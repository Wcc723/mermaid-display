function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function getSvgDimensions(svgString: string): { width: number; height: number } {
  const parser = new DOMParser()
  const doc = parser.parseFromString(svgString, 'image/svg+xml')
  const svgEl = doc.querySelector('svg')
  if (!svgEl) throw new Error('Invalid SVG')

  const width = svgEl.getAttribute('width')
    ? parseFloat(svgEl.getAttribute('width')!)
    : svgEl.viewBox.baseVal.width || 800
  const height = svgEl.getAttribute('height')
    ? parseFloat(svgEl.getAttribute('height')!)
    : svgEl.viewBox.baseVal.height || 600

  return { width, height }
}

export function useExport() {
  function downloadSvg(svgString: string, filename = 'diagram.svg') {
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' })
    downloadBlob(blob, filename)
  }

  async function generatePngDataUrl(svgString: string, scale = 2): Promise<string> {
    const { width, height } = getSvgDimensions(svgString)

    const canvas = document.createElement('canvas')
    canvas.width = width * scale
    canvas.height = height * scale
    const ctx = canvas.getContext('2d')!
    ctx.scale(scale, scale)

    const img = new Image()
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(svgBlob)

    return new Promise<string>((resolve, reject) => {
      img.onload = () => {
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, width, height)
        ctx.drawImage(img, 0, 0, width, height)
        URL.revokeObjectURL(url)
        resolve(canvas.toDataURL('image/png'))
      }
      img.onerror = () => {
        URL.revokeObjectURL(url)
        reject(new Error('Failed to load SVG'))
      }
      img.src = url
    })
  }

  async function downloadPng(dataUrl: string, filename = 'diagram.png') {
    const res = await fetch(dataUrl)
    const blob = await res.blob()
    downloadBlob(blob, filename)
  }

  async function copyImageToClipboard(dataUrl: string) {
    const res = await fetch(dataUrl)
    const blob = await res.blob()
    await navigator.clipboard.write([
      new ClipboardItem({ 'image/png': blob }),
    ])
  }

  async function copyTextToClipboard(text: string) {
    await navigator.clipboard.writeText(text)
  }

  return { downloadSvg, generatePngDataUrl, downloadPng, copyImageToClipboard, copyTextToClipboard }
}
