function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function prepareSvgForExport(svgString: string): { svg: string; width: number; height: number } {
  const parser = new DOMParser()
  const doc = parser.parseFromString(svgString, 'image/svg+xml')
  const svgEl = doc.querySelector('svg')
  if (!svgEl) throw new Error('Invalid SVG')

  // Mermaid SVG 常用 style="max-width: 300px" 而非 width/height 屬性
  // 優先順序：viewBox → style max-width → width/height 屬性 → fallback
  let width = 0
  let height = 0

  const viewBox = svgEl.getAttribute('viewBox')
  if (viewBox) {
    const parts = viewBox.split(/[\s,]+/)
    width = parseFloat(parts[2] ?? '0')
    height = parseFloat(parts[3] ?? '0')
  }

  if (!width || !height) {
    // 嘗試從 style 取得 max-width
    const style = svgEl.getAttribute('style') ?? ''
    const maxWidthMatch = style.match(/max-width:\s*([\d.]+)px/)
    if (maxWidthMatch) width = parseFloat(maxWidthMatch[1]!)

    // 嘗試 width/height 屬性
    if (!width) {
      const w = svgEl.getAttribute('width')
      if (w) width = parseFloat(w)
    }
    if (!height) {
      const h = svgEl.getAttribute('height')
      if (h) height = parseFloat(h)
    }
  }

  width = width || 800
  height = height || 600

  // 設定明確的 width/height 屬性，確保 Image 渲染正確尺寸
  svgEl.setAttribute('width', String(width))
  svgEl.setAttribute('height', String(height))
  // 移除可能干擾的 style
  const existingStyle = svgEl.getAttribute('style') ?? ''
  svgEl.setAttribute(
    'style',
    existingStyle.replace(/max-width:\s*[\d.]+px;?/g, '').trim(),
  )

  const serializer = new XMLSerializer()
  const cleanSvg = serializer.serializeToString(svgEl)

  return { svg: cleanSvg, width, height }
}

export function useExport() {
  function downloadSvg(svgString: string, filename = 'diagram.svg') {
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' })
    downloadBlob(blob, filename)
  }

  async function generatePngDataUrl(svgString: string, scale = 2): Promise<string> {
    const { svg, width, height } = prepareSvgForExport(svgString)

    const canvas = document.createElement('canvas')
    canvas.width = width * scale
    canvas.height = height * scale
    const ctx = canvas.getContext('2d')!
    ctx.scale(scale, scale)

    const img = new Image()
    img.width = width
    img.height = height
    const base64 = btoa(unescape(encodeURIComponent(svg)))
    const dataUri = `data:image/svg+xml;base64,${base64}`

    return new Promise<string>((resolve, reject) => {
      img.onload = () => {
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, width, height)
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/png'))
      }
      img.onerror = () => {
        reject(new Error('Failed to load SVG'))
      }
      img.src = dataUri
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
