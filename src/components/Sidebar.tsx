import { FilePlus, Trash2, Layers } from 'lucide-react'
import { useStore } from '../store/useStore'

function relativeTime(ts: number): string {
  const s = Math.floor((Date.now() - ts) / 1000)
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  if (s < 86400 * 7) return `${Math.floor(s / 86400)}d ago`
  return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function Sidebar() {
  const documents = useStore((s) => s.documents)
  const activeId = useStore((s) => s.activeId)
  const createDocument = useStore((s) => s.createDocument)
  const selectDocument = useStore((s) => s.selectDocument)
  const deleteDocument = useStore((s) => s.deleteDocument)

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-[#2c261f] bg-[#14110e]">
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#c4a574]" strokeWidth={1.5} />
          <span className="font-serif text-lg tracking-wide text-[#e8d5b0]">
            Palimpsest
          </span>
        </div>
        <button
          type="button"
          onClick={createDocument}
          className="rounded-md p-1.5 text-[#6b5e4f] transition hover:bg-[#2c261f] hover:text-[#e8d5b0]"
          title="New document"
        >
          <FilePlus className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {documents.length === 0 && (
          <p className="px-2 py-6 text-center text-sm text-[#6b5e4f]">
            No documents yet.
            <br />
            Start writing.
          </p>
        )}
        <ul className="space-y-0.5">
          {documents.map((doc) => {
            const active = doc.id === activeId
            return (
              <li key={doc.id} className="group relative">
                <button
                  type="button"
                  onClick={() => selectDocument(doc.id)}
                  className={`w-full rounded-md px-3 py-2.5 text-left transition ${
                    active
                      ? 'bg-[#2c261f] text-[#f4efe6]'
                      : 'text-[#a89a88] hover:bg-[#1f1b16] hover:text-[#e8d5b0]'
                  }`}
                >
                  <div className="truncate font-serif text-[15px] leading-snug">
                    {doc.title}
                  </div>
                  <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#6b5e4f]">
                    <span>{doc.layers.length} layer{doc.layers.length === 1 ? '' : 's'}</span>
                    <span>·</span>
                    <span>{relativeTime(doc.updatedAt)}</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    if (confirm('Delete this document and all its layers?')) {
                      deleteDocument(doc.id)
                    }
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#6b5e4f] opacity-0 transition hover:bg-[#3d342a] hover:text-[#c4a574] group-hover:opacity-100"
                  title="Delete"
                >
                  <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="border-t border-[#2c261f] px-4 py-3">
        <p className="text-[11px] leading-relaxed text-[#5a4d3e]">
          Nothing is erased. Pause to leave a layer. Peel back time.
        </p>
      </div>
    </aside>
  )
}
