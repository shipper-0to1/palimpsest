import { useCallback, useEffect, useRef } from 'react'
import { useStore } from '../store/useStore'
import { GhostLayers } from './GhostLayers'

const COMMIT_IDLE_MS = 2800

export function Editor() {
  const documents = useStore((s) => s.documents)
  const activeId = useStore((s) => s.activeId)
  const ghostDepth = useStore((s) => s.ghostDepth)
  const setDraft = useStore((s) => s.setDraft)
  const commitLayer = useStore((s) => s.commitLayer)
  const inspectLayerId = useStore((s) => s.inspectLayerId)
  const showArchaeology = useStore((s) => s.showArchaeology)
  const setGhostDepth = useStore((s) => s.setGhostDepth)

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const doc = documents.find((d) => d.id === activeId)

  const scheduleCommit = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      commitLayer()
    }, COMMIT_IDLE_MS)
  }, [commitLayer])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  useEffect(() => {
    if (doc && !inspectLayerId && !showArchaeology) {
      textareaRef.current?.focus()
    }
  }, [activeId, inspectLayerId, showArchaeology])

  if (!doc) {
    return (
      <div className="flex flex-1 items-center justify-center text-[#5a4d3e]">
        <p className="font-serif text-xl">Create a document to begin.</p>
      </div>
    )
  }

  if (showArchaeology) {
    return (
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="border-b border-[#2c261f] px-8 py-3">
          <h2 className="font-serif text-lg text-[#c4a574]">Archaeology</h2>
          <p className="text-xs text-[#6b5e4f]">
            All layers of “{doc.title}”, oldest at the bottom.
          </p>
        </div>
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {doc.layers.length === 0 ? (
            <p className="text-[#5a4d3e]">No layers yet.</p>
          ) : (
            <div className="mx-auto max-w-2xl space-y-8">
              {[...doc.layers].reverse().map((layer, revIdx) => {
                const idx = doc.layers.length - 1 - revIdx
                return (
                  <article
                    key={layer.id}
                    className="animate-fade-in border-l-2 border-[#3d342a] pl-5"
                    style={{ opacity: 0.45 + (revIdx === 0 ? 0.4 : 0) }}
                  >
                    <header className="mb-2 flex items-baseline gap-3 text-[11px] text-[#6b5e4f]">
                      <span className="font-medium text-[#c4a574]">Layer {idx + 1}</span>
                      <span>
                        {new Date(layer.createdAt).toLocaleString()}
                      </span>
                    </header>
                    <pre className="whitespace-pre-wrap font-serif text-lg leading-relaxed text-[#d4c4a8]">
                      {layer.text || '\u2205'}
                    </pre>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </div>
    )
  }

  if (inspectLayerId) {
    const layer = doc.layers.find((l) => l.id === inspectLayerId)
    if (!layer) return null
    const idx = doc.layers.findIndex((l) => l.id === inspectLayerId)
    return (
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="border-b border-[#2c261f] px-8 py-3">
          <h2 className="font-serif text-lg text-[#c4a574]">
            Layer {idx + 1}
          </h2>
          <p className="text-xs text-[#6b5e4f]">
            {new Date(layer.createdAt).toLocaleString()} · read-only
          </p>
        </div>
        <div className="flex-1 overflow-y-auto px-8 py-8">
          <pre className="mx-auto max-w-2xl whitespace-pre-wrap font-serif text-xl leading-relaxed text-[#e8d5b0]">
            {layer.text || '\u2205 empty layer'}
          </pre>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#2c261f] px-6 py-2.5">
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-serif text-lg text-[#e8d5b0]">
            {doc.title}
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-[11px] text-[#6b5e4f]">
            <span>Ghosts</span>
            <input
              type="range"
              min={0}
              max={5}
              value={ghostDepth}
              onChange={(e) => setGhostDepth(Number(e.target.value))}
              className="h-1 w-20 accent-[#c4a574]"
            />
            <span className="w-3 tabular-nums">{ghostDepth}</span>
          </label>
          <span className="text-[11px] text-[#5a4d3e]">
            {doc.layers.length} layer{doc.layers.length === 1 ? '' : 's'}
          </span>
        </div>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <div className="absolute inset-0 overflow-y-auto">
          <div className="relative mx-auto min-h-full max-w-2xl px-8 py-10">
            <GhostLayers layers={doc.layers} depth={ghostDepth} />
            <textarea
              ref={textareaRef}
              value={doc.draft}
              onChange={(e) => {
                setDraft(e.target.value)
                scheduleCommit()
              }}
              onBlur={() => commitLayer()}
              placeholder="Write. Pause. Leave a ghost."
              spellCheck
              className="writing-surface relative z-10 min-h-[60vh] w-full resize-none border-0 bg-transparent text-[#f4efe6] placeholder:text-[#4a4036]"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
