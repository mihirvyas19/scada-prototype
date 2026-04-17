import Sidebar from './components/Sidebar'
import EditorCanvas from './components/EditorCanvas'
import PropertiesPanel from './components/PropertiesPanel'
import Navbar from './components/Navbar'
import { useState } from 'react'

export type SelectedItem = {
  id: string
  type: 'chiller' | 'pump' | 'coolingTower' | 'valve'
  label: string
} | null

function App() {
  const [selected, setSelected] = useState<SelectedItem>(null)

  return (
    <div className="w-screen h-screen flex flex-col bg-[#080e1c] text-white overflow-hidden">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <EditorCanvas selected={selected} onSelect={setSelected} />
        <PropertiesPanel selected={selected} />
      </div>
    </div>
  )
}

export default App