const COMPONENTS = [
  { type: 'chiller', label: 'Chiller', sub: 'Centrifugal', color: '#1d9e7a', bg: '#e1f5ee' },
  { type: 'pump', label: 'Pump', sub: 'Primary', color: '#378add', bg: '#e6f1fb' },
  { type: 'coolingTower', label: 'Cooling Tower', sub: 'Induced draft', color: '#639922', bg: '#eaf3de' },
  { type: 'valve', label: 'Valve', sub: 'Motorized', color: '#ba7517', bg: '#faeeda' },
  { type: 'thermometer', label: 'Thermometer', sub: 'Digital', color: '#a32d2d', bg: '#fcebeb' },
]

export default function Sidebar() {
  return (
    <div className="w-44 border-r border-white/[0.07] bg-[#0a1020] flex flex-col flex-shrink-0">
      <div className="px-3 pt-3 pb-1 text-[10px] text-white/30 tracking-wider">
        EQUIPMENT
      </div>

      {COMPONENTS.map((comp) => (
        <div
          key={comp.type}
          className="mx-2 my-1 px-2 py-2 border border-white/[0.07] rounded-lg bg-[#0d1525] flex items-center gap-2 cursor-grab hover:border-white/20 hover:bg-[#111b30] transition-colors"
        >
          <div
            className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
            style={{ background: comp.bg }}
          >
            <div
              className="w-3 h-3 rounded-sm"
              style={{ background: comp.color }}
            />
          </div>
          <div>
            <div className="text-[11px] font-medium text-white/80">
              {comp.label}
            </div>
            <div className="text-[9px] text-white/30">{comp.sub}</div>
          </div>
        </div>
      ))}

      <div className="px-3 pt-3 pb-1 text-[10px] text-white/30 tracking-wider mt-auto">
        PIPES
      </div>
      <div className="mx-2 mb-3 px-2 py-2 border border-white/[0.07] rounded-lg bg-[#0d1525] flex items-center gap-2 cursor-grab hover:border-white/20 transition-colors">
        <div className="w-6 h-6 rounded bg-[#e6f1fb] flex items-center justify-center flex-shrink-0">
          <div className="w-4 h-0.5 bg-[#378add] rounded-full" />
        </div>
        <div>
          <div className="text-[11px] font-medium text-white/80">CHW Pipe</div>
          <div className="text-[9px] text-white/30">Chilled water</div>
        </div>
      </div>
    </div>
  )
}