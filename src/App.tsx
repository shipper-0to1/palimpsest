import { useEffect } from 'react'
import { Sidebar } from './components/Sidebar'
import { Editor } from './components/Editor'
import { LayerTimeline } from './components/LayerTimeline'
import { useStore } from './store/useStore'

export default function App() {
  const init = useStore((s) => s.init)

  useEffect(() => {
    init()
  }, [init])

  return (
    <div className="flex h-full min-h-0 bg-[#1a1612]">
      <Sidebar />
      <Editor />
      <LayerTimeline />
    </div>
  )
}
