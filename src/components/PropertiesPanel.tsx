import type { SelectedItem } from '../App'

const DETAILS: Record<string, { status: string; model: string; ports: { label: string; color: string; connected: boolean }[] }> = {
  chiller: {
    status: 'Running',
    model: 'chiller.glb',
    ports: [
      { label: 'Evap Inlet', color: '#38bdf8', connected: true },
      { label: 'Evap Outlet', color: '#93c5fd', connected: true },
      { label: 'Cond Inlet', color: '#4ade80', connected: false },
      { label: 'Cond Outlet', color: '#86efac', connected: false },
    ]
  },
  pump: {
    status: 'Running',
    model: 'pump.glb',
    ports: [
      { label: 'Inlet', color: '#38bdf8', connected: true },
      { label: 'Outlet', color: '#93c5fd', connected: false },
    ]
  },
  coolingTower: {
    status: 'Running',
    model: 'cooling-tower.glb',
    ports: [
      { label: 'Water Inlet', color: '#fbbf24', connected: false },
      { label: 'Water Outlet', color: '#a78bfa', connected: false },
    ]
  },
  valve: {
    status: 'Open',
    model: 'valve.glb',
    ports: [
      { label: 'Inlet', color: '#38bdf8', connected: false },
      { label: 'Outlet', color: '#93c5fd', connected: false },
    ]
  },
}

interface Props {
  selected: SelectedItem
}

export default function PropertiesPanel({ selected }: Props) {
  const detail = selected ? DETAILS[selected.type] : null

  return (
    <div className="w-48 border-l border-white/[0.07] bg-[#0a1020] flex flex-col flex-shrink-0">
      {!selected ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[11px] text-white/20 text-center px-4">
            Click a component to see properties
          </p>
        </div>
      ) : (
        <>
          <div className="px-3 py-3 border-b border-white/[0.07]">
            <div className="text-[13px] font-medium text-white">{selected.label}</div>
            <div className="text-[10px] text-white/30 mt-0.5">Selected component</div>
          </div>

          <div className="px-3 py-2 border-b border-white/[0.07]">
            <div className="text-[10px] text-white/30 mb-1">Label</div>
            <div className="text-[12px] font-medium text-white">{selected.label}</div>
          </div>

          <div className="px-3 py-2 border-b border-white/[0.07]">
            <div className="text-[10px] text-white/30 mb-1">Status</div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#22c55e]" />
              <div className="text-[12px] font-medium text-[#22c55e]">
                {detail?.status}
              </div>
            </div>
          </div>

          <div className="px-3 py-2 border-b border-white/[0.07]">
            <div className="text-[10px] text-white/30 mb-1">3D Model</div>
            <div className="text-[11px] text-white/30">{detail?.model}</div>
          </div>

          <div className="px-3 py-2">
            <div className="text-[10px] text-white/30 mb-2">Ports</div>
            {detail?.ports.map((port) => (
              <div key={port.label} className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: port.color }} />
                <div className="text-[11px] text-white/50">{port.label}</div>
                <div className="ml-auto text-[10px]" style={{ color: port.connected ? '#22c55e' : 'rgba(255,255,255,0.2)' }}>
                  {port.connected ? '●' : '○'}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto px-3 pb-3 border-t border-white/[0.07] pt-3">
            <button className="w-full text-[11px] py-1.5 rounded-lg border border-white/10 text-white/40 hover:bg-white/5">
              Delete component
            </button>
          </div>
        </>
      )}
    </div>
  )
}