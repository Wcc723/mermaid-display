import type { MermaidConfig } from 'mermaid'

let mermaidInstance: typeof import('mermaid').default | null = null
let renderCounter = 0

async function getMermaid() {
  if (!mermaidInstance) {
    const mod = await import('mermaid')
    mermaidInstance = mod.default
    mermaidInstance.initialize({
      startOnLoad: false,
      theme: 'default',
      securityLevel: 'loose',
    } satisfies MermaidConfig)
  }
  return mermaidInstance
}

export function useMermaidRenderer() {
  async function render(code: string): Promise<{ svg: string }> {
    const mermaid = await getMermaid()
    const id = `mermaid-${++renderCounter}`
    const { svg } = await mermaid.render(id, code)
    return { svg }
  }

  return { render }
}
