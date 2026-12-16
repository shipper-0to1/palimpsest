import { create } from 'zustand'
import {
  createId,
  defaultTitle,
  type Document,
  type Layer,
} from '../lib/types'
import {
  loadActiveId,
  loadDocuments,
  saveActiveId,
  saveDocuments,
} from '../lib/storage'

interface State {
  documents: Document[]
  activeId: string | null
  /** How many ghost layers to show under the draft (0 = none) */
  ghostDepth: number
  /** When true, show all historical layers stacked */
  showArchaeology: boolean
  /** Selected historical layer for inspection */
  inspectLayerId: string | null

  init: () => void
  createDocument: () => void
  selectDocument: (id: string) => void
  deleteDocument: (id: string) => void
  setDraft: (text: string) => void
  commitLayer: () => void
  setGhostDepth: (n: number) => void
  setShowArchaeology: (v: boolean) => void
  setInspectLayer: (id: string | null) => void
  renameDocument: (id: string, title: string) => void
}

function seedDocuments(): Document[] {
  const now = Date.now()
  const layers: Layer[] = [
    {
      id: createId(),
      text: 'I keep rewriting the same sentence.',
      createdAt: now - 1000 * 60 * 40,
      deltaChars: 34,
    },
    {
      id: createId(),
      text: 'I keep rewriting the same sentence,\nas if the right arrangement will finally hold.',
      createdAt: now - 1000 * 60 * 25,
      deltaChars: 48,
    },
    {
      id: createId(),
      text: 'I keep rewriting the same sentence,\nas if the right arrangement will finally hold.\n\nBut the earlier versions are still there —\nfainter, patient, waiting under the ink.',
      createdAt: now - 1000 * 60 * 8,
      deltaChars: 72,
    },
  ]
  const draft = layers[layers.length - 1]!.text
  return [
    {
      id: createId(),
      title: 'On rewriting',
      layers,
      draft,
      createdAt: now - 1000 * 60 * 45,
      updatedAt: now - 1000 * 60 * 8,
    },
  ]
}

function persist(docs: Document[], activeId: string | null) {
  saveDocuments(docs)
  saveActiveId(activeId)
}

export const useStore = create<State>((set, get) => ({
  documents: [],
  activeId: null,
  ghostDepth: 2,
  showArchaeology: false,
  inspectLayerId: null,

  init: () => {
    let docs = loadDocuments()
    let activeId = loadActiveId()
    if (docs.length === 0) {
      docs = seedDocuments()
      activeId = docs[0]!.id
      persist(docs, activeId)
    } else if (!activeId || !docs.find((d) => d.id === activeId)) {
      activeId = docs[0]?.id ?? null
      saveActiveId(activeId)
    }
    set({ documents: docs, activeId })
  },

  createDocument: () => {
    const now = Date.now()
    const doc: Document = {
      id: createId(),
      title: 'Untitled',
      layers: [],
      draft: '',
      createdAt: now,
      updatedAt: now,
    }
    const docs = [doc, ...get().documents]
    persist(docs, doc.id)
    set({
      documents: docs,
      activeId: doc.id,
      inspectLayerId: null,
      showArchaeology: false,
    })
  },

  selectDocument: (id) => {
    saveActiveId(id)
    set({ activeId: id, inspectLayerId: null, showArchaeology: false })
  },

  deleteDocument: (id) => {
    const docs = get().documents.filter((d) => d.id !== id)
    let activeId = get().activeId
    if (activeId === id) activeId = docs[0]?.id ?? null
    persist(docs, activeId)
    set({ documents: docs, activeId, inspectLayerId: null })
  },

  setDraft: (text) => {
    const { documents, activeId } = get()
    if (!activeId) return
    const docs = documents.map((d) => {
      if (d.id !== activeId) return d
      return {
        ...d,
        draft: text,
        title: d.layers.length === 0 ? defaultTitle(text) : d.title,
        updatedAt: Date.now(),
      }
    })
    persist(docs, activeId)
    set({ documents: docs })
  },

  commitLayer: () => {
    const { documents, activeId } = get()
    if (!activeId) return
    const docs = documents.map((d) => {
      if (d.id !== activeId) return d
      const prev = d.layers[d.layers.length - 1]?.text ?? ''
      if (d.draft === prev) return d
      const layer: Layer = {
        id: createId(),
        text: d.draft,
        createdAt: Date.now(),
        deltaChars: d.draft.length - prev.length,
      }
      return {
        ...d,
        layers: [...d.layers, layer],
        title: defaultTitle(d.draft) || d.title,
        updatedAt: Date.now(),
      }
    })
    persist(docs, activeId)
    set({ documents: docs })
  },

  setGhostDepth: (n) => set({ ghostDepth: Math.max(0, Math.min(8, n)) }),
  setShowArchaeology: (v) => set({ showArchaeology: v, inspectLayerId: null }),
  setInspectLayer: (id) => set({ inspectLayerId: id }),

  renameDocument: (id, title) => {
    const docs = get().documents.map((d) =>
      d.id === id ? { ...d, title: title.trim() || 'Untitled', updatedAt: Date.now() } : d,
    )
    persist(docs, get().activeId)
    set({ documents: docs })
  },
}))
