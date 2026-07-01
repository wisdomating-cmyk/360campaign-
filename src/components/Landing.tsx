'use client'

import { AssessmentType, DIMS } from '@/data/assessment'

interface LandingProps {
  onStart: (type: AssessmentType) => void
}

export function Landing({ onStart }: LandingProps) {
  return (
    <div>
      {/* Hero */}
      <div className="text-center pt-16 pb-8 px-6 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-[#1C1C22] border border-[rgba(201,168,76,0.25)] rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.1em] text-[#C9A84C] mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
          Free Assessment · 2026 Edition
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-normal text-white leading-tight mb-3">
          How ready is your brand<br />
          for <em className="italic text-[#E2C46A]">what&apos;s next?</em>
        </h1>
        <p className="text-[15px] text-[#B8B2A4] leading-relaxed max-w-md mx-auto mt-4">
          A 12-dimension diagnostic that scores your brand across every axis that matters — and delivers an AI-powered action plan tailored to exactly where you are.
        </p>
      </div>

      {/* Version cards */}
      <div className="max-w-3xl mx-auto px-6 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
          <VersionCard
            tag="Quick check · 12 questions"
            tagColor="cobalt"
            title="Brand Health Check"
            description="For founders and marketing leads who need fast clarity on where to focus first."
            features={['12 questions · ~10 minutes', 'Score out of 100', '3 priority actions', 'AI-generated verdict']}
            checkColor="cobalt"
            onClick={() => onStart('quick')}
            topBorder="cobalt"
          />
          <VersionCard
            tag="Full audit · 24 questions"
            tagColor="gold"
            title="Brand Readiness Audit"
            description="For teams preparing for major campaigns, launches, or investor conversations."
            features={['24 questions · ~20 minutes', '12 weighted dimensions', 'Full breakdown + roadmap', 'Deep AI-generated analysis']}
            checkColor="gold"
            onClick={() => onStart('full')}
            topBorder="gold"
          />
        </div>

        {/* Stats */}
        <div className="flex border border-white/8 rounded-xl overflow-hidden max-w-md mx-auto mb-8">
          {[
            { num: '12', label: 'Dimensions' },
            { num: '100', label: 'Point scale' },
            { num: '24', label: 'Questions' },
            { num: 'Free', label: 'Always' },
          ].map((s, i, arr) => (
            <div
              key={s.label}
              className={`flex-1 py-4 text-center ${i < arr.length - 1 ? 'border-r border-white/8' : ''}`}
            >
              <div className="text-xl font-medium text-[#C9A84C] leading-none mb-1">{s.num}</div>
              <div className="text-[10px] text-[#B8B2A4] uppercase tracking-[0.08em]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Dimensions preview */}
        <div className="bg-[#1C1C22] border border-white/8 rounded-2xl p-6 max-w-3xl mx-auto mb-6">
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#B8B2A4] mb-4">
            What the full audit measures — 12 dimensions
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6">
            {DIMS.map((d) => (
              <div key={d.id} className="flex items-center gap-2 text-xs text-[#B8B2A4]">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: d.color }}
                />
                {d.label} · {Math.round(d.weight * 100)}%
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-[11px] text-[rgba(240,235,224,0.35)]">
          Confidential · No account required · Results shown instantly
        </p>
      </div>
    </div>
  )
}

// ── Version Card ─────────────────────────────────────────────

interface VersionCardProps {
  tag: string
  tagColor: 'cobalt' | 'gold'
  title: string
  description: string
  features: string[]
  checkColor: 'cobalt' | 'gold'
  onClick: () => void
  topBorder: 'cobalt' | 'gold'
}

function VersionCard({ tag, tagColor, title, description, features, checkColor, onClick, topBorder }: VersionCardProps) {
  return (
    <button
      onClick={onClick}
      className="version-card group text-left bg-[#1C1C22] border border-white/8 rounded-2xl p-6 cursor-pointer relative overflow-hidden hover:-translate-y-0.5"
      style={{
        transition: 'border-color 0.2s, transform 0.15s',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        el.style.borderColor = topBorder === 'cobalt' ? 'rgba(47,85,240,0.4)' : 'rgba(201,168,76,0.4)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ background: topBorder === 'cobalt' ? '#2F55F0' : '#C9A84C' }}
      />
      <div
        className="text-[10px] uppercase tracking-[0.12em] font-medium mb-2.5"
        style={{ color: tagColor === 'cobalt' ? '#2F55F0' : '#C9A84C' }}
      >
        {tag}
      </div>
      <h3 className="text-base font-medium text-white mb-1.5">{title}</h3>
      <p className="text-xs text-[#B8B2A4] leading-relaxed mb-3">{description}</p>
      <ul className="space-y-1">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-1.5 text-[11px] text-[#B8B2A4]">
            <span
              className="font-semibold flex-shrink-0"
              style={{ color: checkColor === 'cobalt' ? '#2F55F0' : '#C9A84C' }}
            >
              ✓
            </span>
            {f}
          </li>
        ))}
      </ul>
    </button>
  )
}
