import type { Document } from './types'

const KEY = 'palimpsest:documents'
const ACTIVE_KEY = 'palimpsest:active'

export function loadDocuments(): Document[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    return JSON.parse(raw) as Document[]
  } catch {
    return []
  }
}

export function saveDocuments(docs: Document[]): void {
  localStorage.setItem(KEY, JSON.stringify(docs))
}

export function loadActiveId(): string | null {
  return localStorage.getItem(ACTIVE_KEY)
}

export function saveActiveId(id: string | null): void {
  if (id) localStorage.setItem(ACTIVE_KEY, id)
  else localStorage.removeItem(ACTIVE_KEY)
}
