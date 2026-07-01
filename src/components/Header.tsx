'use client'

interface HeaderProps {
  onLogoClick: () => void
}

export function Header({ onLogoClick }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-6 border-b border-white/8"
      style={{ background: 'rgba(10,10,12,0.9)', backdropFilter: 'blur(12px)' }}>
      <button
        onClick={onLogoClick}
        className="flex items-center gap-2.5 text-sm font-medium text-[#F0EBE0] hover:text-white transition-colors"
      >
        <div className="w-7 h-7 rounded-md bg-[#1A3FD4] flex items-center justify-center text-[11px] font-semibold text-white">
          NM
        </div>
        <span>Ngage Media Global</span>
      </button>
      <span className="text-[11px] text-[#B8B2A4] uppercase tracking-[0.08em]">
        Brand Readiness Index
      </span>
    </header>
  )
}
