import type { Layer } from '../lib/types'

interface Props {
  layers: Layer[]
  depth: number
  className?: string
}

/** Renders the last N layers as stacked translucent ghosts behind the editor */
export function GhostLayers({ layers, depth, className = '' }: Props) {
  if (depth <= 0 || layers.length === 0) return null

  const visible = layers.slice(-depth - 1, -1).reverse()

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      {visible.map((layer, i) => {
        const opacity = Math.max(0.06, 0.22 - i * 0.05)
        const offset = (i + 1) * 1.5
        return (
          <div
            key={layer.id}
            className="ghost-layer absolute inset-0 text-[#c4a574]"
            style={{
              opacity,
              transform: `translate(${offset}px, ${offset}px)`,
            }}
          >
            {layer.text || ' '}
          </div>
        )
      })}
    </div>
  )
}
