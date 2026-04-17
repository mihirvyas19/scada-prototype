import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="h-11 bg-[#060d1a] border-b border-white/[0.07] flex items-center px-4 gap-3 flex-shrink-0 relative">


      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="w-8 h-8 rounded-md border border-white/10 flex items-center justify-center cursor-pointer hover:bg-white/5"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <line x1="2" y1="4" x2="12" y2="4" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" strokeLinecap="round"/>
          <line x1="2" y1="7" x2="12" y2="7" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" strokeLinecap="round"/>
          <line x1="2" y1="10" x2="12" y2="10" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      </button>

 
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded bg-[#1d9e7a] flex items-center justify-center">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <rect x="1" y="3" width="8" height="2.5" rx="1" fill="white" opacity="0.9"/>
            <rect x="1" y="6" width="8" height="1.5" rx="0.75" fill="white" opacity="0.6"/>
          </svg>
        </div>
        <span className="text-xs font-medium text-white font-mono tracking-wider">
          SCADA COMPOSER
        </span>
      </div>

      <div className="w-px h-5 bg-white/[0.08]" />
      <span className="text-xs text-white/30">Prototype Layout</span>

      <div className="ml-auto flex items-center gap-2">
        <button className="text-[11px] px-3 py-1 rounded border border-white/10 text-white/40 hover:bg-white/5">
          Undo
        </button>
        <button className="text-[11px] px-3 py-1 rounded border border-white/10 text-white/40 hover:bg-white/5">
          Redo
        </button>
        <div className="w-px h-4 bg-white/[0.08]" />
        <button className="text-[11px] px-3 py-1 rounded bg-[#1d9e7a]/15 border border-[#1d9e7a]/35 text-[#1d9e7a]">
          Preview
        </button>
        <button className="text-[11px] px-3 py-1 rounded bg-[#38bdf8]/10 border border-[#38bdf8]/25 text-[#38bdf8]">
          Save
        </button>
      </div>

      {menuOpen && (
        <div className="absolute top-11 left-0 w-52 bg-[#0a1428] border-r border-b border-white/[0.08] z-50 py-2">
          {[
            { label: 'New Layout', shortcut: '' },
            { label: 'Open Layout', shortcut: '' },
            { label: 'Save', shortcut: 'Ctrl+S' },
            { label: 'Export JSON', shortcut: '' },
            { label: 'Import JSON', shortcut: '' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setMenuOpen(false)}
              className="w-full px-4 py-2 text-left text-xs text-white/60 hover:bg-white/5 flex justify-between"
            >
              <span>{item.label}</span>
              {item.shortcut && (
                <span className="text-white/20">{item.shortcut}</span>
              )}
            </button>
          ))}
          <div className="h-px bg-white/[0.07] my-1" />
          <button
            onClick={() => setMenuOpen(false)}
            className="w-full px-4 py-2 text-left text-xs text-white/60 hover:bg-white/5"
          >
            Preferences
          </button>
        </div>
      )}
    </div>
  )
}