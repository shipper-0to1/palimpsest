export interface Layer {
  id: string
  text: string
  createdAt: number
  /** Characters added vs previous layer (approx) */
  deltaChars: number
}

export interface Document {
  id: string
  title: string
  layers: Layer[]
  /** Current working text (may differ from top layer until committed) */
  draft: string
  updatedAt: number
  createdAt: number
}

export function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

export function defaultTitle(text: string): string {
  const line = text.trim().split(/\n/)[0] ?? ''
  const cleaned = line.replace(/^#+\s*/, '').trim()
  if (!cleaned) return 'Untitled'
  return cleaned.length > 48 ? cleaned.slice(0, 45) + '\u2026' : cleaned
}
