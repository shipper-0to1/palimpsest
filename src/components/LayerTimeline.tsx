import { useStore } from '../store/useStore'

function formatTime(ts: number): string {
  return new Date(ts).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function LayerTimeline() {
  const documents = useStore((s) => s.documents)
  const activeId = useStore((s) => s.activeId)
  const inspectLayerId = useStore((s) => s.inspectLayerId)
  const setInspectLayer = useStore((s) => s.setInspectLayer)
  const showArchaeology = useStore((s) => s.showArchaeology)
  const setShowArchaeology = useStore((s) => s.setShowArchaeology)

  const doc = documents.find((d) => d.id === activeId)
  if (!doc) return null

  const layers = doc.layers

  return (
    <div className="flex h-full w-56 shrink-0 flex-col border-l border-[#2c261f] bg-[#14110e]">
      <div className="flex items-center justify-between px-3 py-3">
        <span className="text-[11px] font-medium uppercase tracking-wider text-[#6b5e4f]">
          Layers
        </span>
        <button
          type="button"
          onClick={() => setShowArchaeology(!showArchaeology)}
          className={`rounded px-2 py-0.5 text-[11px] transition ${
            showArchaeology
              ? 'bg-[#2c261f] text-[#c4a574]'
              : 'text-[#6b5e4f] hover:text-[#a89a88]'
          }`}
        >
          {showArchaeology ? 'Hide stack' : 'Stack view'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {layers.length === 0 ? (
          <p className="px-2 py-4 text-center text-xs text-[#5a4d3e]">
            No layers yet.
            <br />
            Write, then pause.
          </p>
        ) : (
          <ul className="space-y-1">
            {[...layers].reverse().map((layer, revIdx) => {
              const idx = layers.length - 1 - revIdx
              const active = inspectLayerId === layer.id
              const preview = layer.text.trim().split(/\n/)[0] ?? ''
              const sign = layer.deltaChars >= 0 ? '+' : ''
              return (
                <li key={layer.id}>
                  <button
                    type="button"
                    onClick={() => setInspectLayer(active ? null : layer.id)}
                    className={`w-full rounded-md px-2.5 py-2 text-left transition ${
                      active
                        ? 'bg-[#2c261f] ring-1 ring-[#c4a574]/40'
                        : 'hover:bg-[#1f1b16]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] text-[#6b5e4f]">
                        #{idx + 1}
                      </span>
                      <span
                        className={`text-[10px] tabular-nums ${
                          layer.deltaChars >= 0 ? 'text-[#7a9a6a]' : 'text-[#9a6a6a]'
                        }`}
                      >
                        {sign}
                        {layer.deltaChars}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate font-serif text-[13px] text-[#a89a88]">
                      {preview || '\u2205 empty'}
                    </div>
                    <div className="mt-0.5 text-[10px] text-[#5a4d3e]">
                      {formatTime(layer.createdAt)}
                    </div>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
